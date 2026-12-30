/*! mp4-muxer 5.2.2
MIT License

Copyright (c) 2023 Vanilagy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
var e=Object.defineProperty,t=(e,t)=>()=>(e&&(t=e(e=0)),t),n=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r},r=``+new URL(`assets/island_tree_01-lontano-CJw1Skmr.bin`,import.meta.url).href,i=``+new URL(`assets/island_tree_01-vicino-BVL1AiDP.bin`,import.meta.url).href,a=``+new URL(`assets/island_tree_02-lontano-Ir7afKO8.bin`,import.meta.url).href,o=``+new URL(`assets/island_tree_02-vicino-CdhLv4xq.bin`,import.meta.url).href,s=[{title:`La linea dal tee`,intro:`Cerca il centro e lascia spazio al wedge.`,shots:[[`Driver`,-4,`Parti a sinistra e rientra al centro.`,[-211,-61]],[`Pitching wedge`,0,`Vola oltre la sabbia e punta al centro.`]]},{title:`Oltre il bunker`,intro:`Un ferro alto per superare la sabbia.`,shots:[[`Ferro 9`,0,`Punta al centro oltre il bunker frontale.`]]},{title:`La curva a sinistra`,intro:`Tee da verificare. Gioca verso la curva.`,shots:[[`Legno 5`,4,`Segui il fairway senza tagliare la curva.`,[167,-79]],[`Pitching wedge`,1.6,`Lascia il bunker a destra della linea.`]]},{title:`Il corridoio centrale`,intro:`Apri la visuale sul lato destro del green.`,shots:[[`Driver`,0,`Mira al centro del corridoio.`,[220,-3]],[`Ferro 9`,-2,`Rientra al centro oltre il bunker sinistro.`]]},{title:`Fra tre bunker`,intro:`Punta al cuore del green tra le difese.`,shots:[[`Rescue`,-2.5,`Parti appena a sinistra e chiudi al centro.`]]},{title:`In tre al green`,intro:`Due appoggi in pista, poi un wedge alto.`,shots:[[`Driver`,4,`Evita le conche a destra.`,[-210,63]],[`Ferro 7`,-2,`Lascia il lago a sinistra e resta in pista.`,[-348,88]],[`Approach`,0,`Supera i bunker senza andare lungo.`]]},{title:`Oltre il lago`,intro:`Supera l’acqua e prepara il colpo al green.`,shots:[[`Legno 5`,3.5,`Mira al tratto largo oltre il lago.`,[185,9]],[`Pitching wedge`,-1.8,`Lascia il bunker a sinistra e cerca il centro.`]]},{title:`Il varco sul fosso`,intro:`Cerca la zona ampia oltre il passaggio.`,shots:[[`Legno 5`,0,`Punta al fairway oltre il fosso.`,[-183,27]],[`Ferro 9`,2.4,`Rientra verso il centro tra le due conche.`]]},{title:`La curva sul lago`,intro:`Due colpi al green. Il primo oltre l’acqua.`,shots:[[`Legno 5`,-6,`Parti a sinistra e rientra in fairway.`,[185,-7.7]],[`Pitching wedge`,2.4,`Parti a destra e rientra al centro green.`]]}],c=1e3,l=1001,u=1002,d=1003,f=1004,p=1005,m=1006,h=1007,g=1008,_=1009,v=1010,y=1011,b=1012,x=1013,S=1014,C=1015,w=1016,T=1017,E=1018,D=1020,O=35902,k=35899,A=1021,j=1022,ee=1023,M=1026,te=1027,N=1028,ne=1029,re=1030,ie=1031,ae=1033,P=33776,oe=33777,se=33778,ce=33779,F=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,De=37816,Oe=37817,ke=37818,Ae=37819,je=37820,Me=37821,Ne=36492,I=36494,Pe=36495,Fe=36283,Ie=36284,L=36285,Le=36286,R=2300,Re=2301,ze=2302,Be=2303,Ve=2400,He=2401,Ue=2402,We=3200,Ge=3201,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=2e3;function $e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var et={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<`u`&&(et.Float16Array=Float16Array);function tt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function rt(){let e=nt(`canvas`);return e.style.display=`block`,e}var it={},at=null;function ot(...e){let t=`THREE.`+e.shift();at?at(`log`,t,...e):console.log(t,...e)}function st(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=st(e);let t=`THREE.`+e.shift();if(at)at(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=st(e);let t=`THREE.`+e.shift();if(at)at(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ct(...e){let t=e.join(` `);t in it||(it[t]=!0,z(...e))}function lt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ft=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pt=1234567,mt=Math.PI/180,ht=180/Math.PI;function gt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]+`-`+ft[t&255]+ft[t>>8&255]+`-`+ft[t>>16&15|64]+ft[t>>24&255]+`-`+ft[n&63|128]+ft[n>>8&255]+`-`+ft[n>>16&255]+ft[n>>24&255]+ft[r&255]+ft[r>>8&255]+ft[r>>16&255]+ft[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function _t(e,t){return(e%t+t)%t}function vt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function yt(e,t,n){return e===t?0:(n-e)/(t-e)}function bt(e,t,n){return(1-n)*e+n*t}function xt(e,t,n,r){return bt(e,t,1-Math.exp(-n*r))}function St(e,t=1){return t-Math.abs(_t(e,t*2)-t)}function Ct(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function wt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Tt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Et(e,t){return e+Math.random()*(t-e)}function Dt(e){return e*(.5-Math.random())}function Ot(e){e!==void 0&&(pt=e);let t=pt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kt(e){return e*mt}function At(e){return e*ht}function jt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Mt(e){return 2**Math.ceil(Math.log2(e))}function Nt(e){return 2**Math.floor(Math.log2(e))}function Pt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ft(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function It(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Lt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Rt={DEG2RAD:mt,RAD2DEG:ht,generateUUID:gt,clamp:V,euclideanModulo:_t,mapLinear:vt,inverseLerp:yt,lerp:bt,damp:xt,pingpong:St,smoothstep:Ct,smootherstep:wt,randInt:Tt,randFloat:Et,randFloatSpread:Dt,seededRandom:Ot,degToRad:kt,radToDeg:At,isPowerOfTwo:jt,ceilPowerOfTwo:Mt,floorPowerOfTwo:Nt,setQuaternionFromProperEuler:Pt,normalize:Lt,denormalize:It},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bt.copy(this).projectOnVector(e),this.sub(Bt)}reflect(e){return this.sub(Bt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bt=new U,Vt=new zt,Ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ut.makeScale(e,t)),this}rotate(e){return ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ut.makeRotation(-e)),this}translate(e,t){return ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ut.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ut=new Ht,Wt=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gt=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kt(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Jt(e.r),e.g=Jt(e.g),e.b=Jt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Yt(e.r),e.g=Yt(e.g),e.b=Yt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:Wt,fromXYZ:Gt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Wt,fromXYZ:Gt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var qt=Kt();function Jt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Yt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Xt,Zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xt===void 0&&(Xt=nt(`canvas`)),Xt.width=e.width,Xt.height=e.height;let t=Xt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Jt(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Jt(t[e]/255)*255):t[e]=Jt(t[e]);return{data:t,width:e.width,height:e.height}}else return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Qt=0,$t=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,`id`,{value:Qt++}),this.uuid=gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(en(r[t].image)):e.push(en(r[t]))}else e=en(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function en(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var tn=0,nn=new U,rn=class e extends dt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=l,i=l,a=m,o=g,s=ee,c=_,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,`id`,{value:tn++}),this.uuid=gt(),this.name=``,this.source=new $t(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nn).x}get height(){return this.source.getSize(nn).y}get depth(){return this.source.getSize(nn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){z(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case c:e.x-=Math.floor(e.x);break;case l:e.x=e.x<0?0:1;break;case u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case c:e.y-=Math.floor(e.y);break;case l:e.y=e.y<0?0:1;break;case u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=300,rn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},on=class extends dt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new $t(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sn=class extends on{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cn=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ln=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},un=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dn.setFromMatrixColumn(e,0).length(),i=1/dn.setFromMatrixColumn(e,1).length(),a=1/dn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pn,e,mn)}lookAt(e,t,n){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),hn.crossVectors(n,_n),hn.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),hn.crossVectors(n,_n)),hn.normalize(),gn.crossVectors(_n,hn),r[0]=hn.x,r[4]=gn.x,r[8]=_n.x,r[1]=hn.y,r[5]=gn.y,r[9]=_n.y,r[2]=hn.z,r[6]=gn.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dn.set(r[0],r[1],r[2]).length(),o=dn.set(r[4],r[5],r[6]).length(),s=dn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fn.copy(this);let c=1/a,l=1/o,u=1/s;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=l,fn.elements[5]*=l,fn.elements[6]*=l,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dn=new U,fn=new un,pn=new U(0,0,0),mn=new U(1,1,1),hn=new U,gn=new U,_n=new U,vn=new un,yn=new zt,bn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yn.setFromEuler(this),this.setFromQuaternion(yn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER=`XYZ`;var xn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Sn=0,Cn=new U,wn=new zt,Tn=new un,En=new U,Dn=new U,On=new U,kn=new zt,An=new U(1,0,0),jn=new U(0,1,0),Mn=new U(0,0,1),Nn={type:`added`},Pn={type:`removed`},Fn={type:`childadded`,child:null},In={type:`childremoved`,child:null},Ln=!0,Rn=!0,zn=class e extends dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,`id`,{value:Sn++}),this.uuid=gt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new bn,r=new zt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new un},normalMatrix:{value:new Ht}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=Ln,this.matrixWorldAutoUpdate=Rn,this.matrixWorldNeedsUpdate=!1,this.layers=new xn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.multiply(wn),this}rotateOnWorldAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.premultiply(wn),this}rotateX(e){return this.rotateOnAxis(An,e)}rotateY(e){return this.rotateOnAxis(jn,e)}rotateZ(e){return this.rotateOnAxis(Mn,e)}translateOnAxis(e,t){return Cn.copy(e).applyQuaternion(this.quaternion),this.position.add(Cn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(An,e)}translateY(e){return this.translateOnAxis(jn,e)}translateZ(e){return this.translateOnAxis(Mn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?En.copy(e):En.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Dn,En,this.up):Tn.lookAt(En,Dn,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),wn.setFromRotationMatrix(Tn),this.quaternion.premultiply(wn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pn),In.child=e,this.dispatchEvent(In),In.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,e,On),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,kn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ln}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ln=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Rn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Rn=e}};zn.DEFAULT_UP=new U(0,1,0);var Bn=class extends zn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vn={type:`move`},Hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position),s=.02,l=.005;c.inputState.pinching&&o>s+l?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=s-l&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Un={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Kn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qt.workingColorSpace){if(e=_t(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kn(i,r,e+1/3),this.g=Kn(i,r,e),this.b=Kn(i,r,e-1/3)}return qt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=Un[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}copyLinearToSRGB(e){return this.r=Yt(e.r),this.g=Yt(e.g),this.b=Yt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return qt.workingToColorSpace(qn.copy(this),e),Math.round(V(qn.r*255,0,255))*65536+Math.round(V(qn.g*255,0,255))*256+Math.round(V(qn.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.workingToColorSpace(qn.copy(this),t);let n=qn.r,r=qn.g,i=qn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=qt.workingColorSpace){return qt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Ke){qt.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,r=qn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Gn),Wn.s===0&&(Wn.h=Gn.h),Gn.s===0&&(Gn.h=Wn.h);let n=bt(Wn.h,Gn.h,t),r=bt(Wn.s,Gn.s,t),i=bt(Wn.l,Gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new W;W.NAMES=Un;var Jn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Yn=class extends zn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new U,tr=new U,nr=new U,rr=new U,ir=new U,ar=new U,or=new an,sr=new an,cr=new an,lr=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Xn.subVectors(e,t),r.cross(Xn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Xn.subVectors(r,t),Zn.subVectors(n,t),Qn.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Zn),s=Xn.dot(Qn),c=Zn.dot(Zn),l=Zn.dot(Qn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,$n)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,$n.x),s.addScaledVector(a,$n.y),s.addScaledVector(o,$n.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return or.setScalar(0),sr.setScalar(0),cr.setScalar(0),or.fromBufferAttribute(e,t),sr.fromBufferAttribute(e,n),cr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(or,i.x),a.addScaledVector(sr,i.y),a.addScaledVector(cr,i.z),a}static isFrontFacing(e,t,n,r){return Xn.subVectors(n,t),Zn.subVectors(e,t),Xn.cross(Zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Xn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;er.subVectors(r,n),tr.subVectors(i,n),rr.subVectors(e,n);let s=er.dot(rr),c=tr.dot(rr);if(s<=0&&c<=0)return t.copy(n);ir.subVectors(e,r);let l=er.dot(ir),u=tr.dot(ir);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(er,a);ar.subVectors(e,i);let f=er.dot(ar),p=tr.dot(ar);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(tr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return nr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(nr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ur=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fr):fr.fromBufferAttribute(r,t),fr.applyMatrix4(e.matrixWorld),this.expandByPoint(fr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fr),fr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(br),xr.subVectors(this.max,br),mr.subVectors(e.a,br),hr.subVectors(e.b,br),gr.subVectors(e.c,br),!Tr(wr,mr,hr,gr,xr)))return!1;_r.subVectors(hr,mr),vr.subVectors(gr,hr),yr.subVectors(mr,gr);let t=[0,-_r.z,_r.y,0,-vr.z,vr.y,0,-yr.z,yr.y,_r.z,0,-_r.x,vr.z,0,-vr.x,yr.z,0,-yr.x,-_r.y,_r.x,0,-vr.y,vr.x,0,-yr.y,yr.x,0];return Tr(t,mr,hr,gr,xr)?(Sr.crossVectors(_r,vr),t=[Sr.x,Sr.y,Sr.z],Tr(t,mr,hr,gr,xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new U,new U,new U,new U,new U,new U,new U,new U],fr=new U,pr=new ur,mr=new U,hr=new U,gr=new U,_r=new U,vr=new U,yr=new U,br=new U,xr=new U,Sr=new U,Cr=new U,wr=[1,0,0,0,1,0,0,0,1];function Tr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Cr.fromArray(e,a);let o=i.x*Math.abs(Cr.x)+i.y*Math.abs(Cr.y)+i.z*Math.abs(Cr.z),s=t.dot(Cr),c=n.dot(Cr),l=r.dot(Cr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Er=new U,Dr=new H,Or=0,kr=class extends dt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,`id`,{value:Or++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=C,this.version=0,this._normalizationScale=e===void 0?void 0:Ft(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix4(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyNormalMatrix(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.transformDirection(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?It(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Lt(e,this.array):Math.round(e*t)}},Ar=class extends kr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},jr=class extends kr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends kr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mr=new ur,Nr=new U,Pr=new U,Fr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Mr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Nr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Pr)),this.expandByPoint(Nr.copy(e.center).sub(Pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ir=0,Lr=new un,Rr=new zn,zr=new U,Br=new ur,Vr=new ur,Hr=new U,Ur=new U,Wr=new U,Gr=class e extends dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,`id`,{value:Ir++}),this.uuid=gt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($e(e)?jr:Ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ht().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Lr.makeRotationFromQuaternion(e),this.applyMatrix4(Lr),this}rotateX(e){return Lr.makeRotationX(e),this.applyMatrix4(Lr),this}rotateY(e){return Lr.makeRotationY(e),this.applyMatrix4(Lr),this}rotateZ(e){return Lr.makeRotationZ(e),this.applyMatrix4(Lr),this}translate(e,t,n){return Lr.makeTranslation(e,t,n),this.applyMatrix4(Lr),this}scale(e,t,n){return Lr.makeScale(e,t,n),this.applyMatrix4(Lr),this}lookAt(e){return Rr.lookAt(e),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Br.setFromBufferAttribute(n),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,Br.min),Wr.addVectors(this.boundingBox.max,Br.max),this.boundingBox.expandByPoint(Ur),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(Br.min),this.boundingBox.expandByPoint(Br.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Br.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Vr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ur.addVectors(Br.min,Vr.min),Wr.addVectors(Br.max,Vr.max),Br.expandByPoint(Ur),Br.expandByPoint(Wr)):(Br.expandByPoint(Vr.min),Br.expandByPoint(Vr.max))}Br.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Hr.fromBufferAttribute(a,t),o&&(zr.fromBufferAttribute(e,t),Hr.add(zr)),r=Math.max(r,n.distanceToSquared(Hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new kr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new kr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hr.fromBufferAttribute(e,t),Hr.normalize(),e.setXYZ(t,Hr.x,Hr.y,Hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new kr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Kr=new U,qr=new U,Jr=new Ht,Yr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Kr.subVectors(n,t).cross(qr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Kr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jr.getNormalMatrix(e),r=this.coplanarPoint(Kr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xr=0,Zr=class extends dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,`id`,{value:Xr++}),this.uuid=gt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){z(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Yr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors==`number`?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Qr=new U,$r=new U,ei=new U,ti=new U,ni=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qr.copy(this.origin).addScaledVector(this.direction,t),Qr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$r.copy(e).add(t).multiplyScalar(.5),ei.copy(t).sub(e).normalize(),ti.copy(this.origin).sub($r);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ei),o=ti.dot(this.direction),s=-ti.dot(ei),c=ti.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($r).addScaledVector(ei,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qr.subVectors(e.center,this.origin);let n=Qr.dot(this.direction),r=Qr.dot(Qr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,P=k-N*A,oe=j-te*M,se=ee-N*M,ce=oe*P-se*ae,F=re*se-ie*oe,le=ae*ie-P*re;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=ne*(ce*D+F*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends Zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ii=new un,ai=new ni,oi=new Fr,si=new U,ci=new U,li=new U,ui=new U,di=new U,fi=new U,pi=new U,mi=new H,hi=new H,gi=new H,_i=new an,vi=new an,yi=new U,bi=new U,xi=class extends zn{constructor(e=new Gr,t=new ri){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences===void 0?this.morphTargetInfluences=void 0:this.morphTargetInfluences=e.morphTargetInfluences.slice(),e.morphTargetDictionary===void 0?this.morphTargetDictionary=void 0:this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vi.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_i.fromBufferAttribute(a[e],t),o?vi.addScaledVector(_i,r):vi.addScaledVector(_i.sub(n),r))}n.add(vi)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oi.copy(n.boundingSphere),oi.applyMatrix4(i),ai.copy(e.ray).recast(e.near),!(oi.containsPoint(ai.origin)===!1&&(ai.intersectSphere(oi,si)===null||ai.origin.distanceToSquared(si)>(e.far-e.near)**2))&&(ii.copy(i).invert(),ai.copy(e.ray).applyMatrix4(ii),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ci(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ci(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ci(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ci(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function Si(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;bi.copy(s),bi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(bi);return l<n.near||l>n.far?null:{distance:l,point:bi.clone(),object:e}}function Ci(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ci),e.getVertexAttribute(`position`,c,li),e.getVertexAttribute(`position`,l,ui);let u=Si(e,t,n,r,ci,li,ui,yi);if(u){let t=new U;lr.getBarycoord(yi,ci,li,ui,t),i&&(e.getVertexAttribute(`uv`,s,mi),e.getVertexAttribute(`uv`,c,hi),e.getVertexAttribute(`uv`,l,gi),u.uv=new H().addScaledVector(mi,t.x).addScaledVector(hi,t.y).addScaledVector(gi,t.z)),a&&(e.getVertexAttribute(`uv1`,s,mi),e.getVertexAttribute(`uv1`,c,hi),e.getVertexAttribute(`uv1`,l,gi),u.uv1=new H().addScaledVector(mi,t.x).addScaledVector(hi,t.y).addScaledVector(gi,t.z)),o&&(e.getVertexAttribute(`normal`,s,di),e.getVertexAttribute(`normal`,c,fi),e.getVertexAttribute(`normal`,l,pi),u.normal=new U().addScaledVector(di,t.x).addScaledVector(fi,t.y).addScaledVector(pi,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};lr.getNormal(ci,li,ui,n.normal),u.face=n,u.barycoord=t}return u}var wi=class extends rn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=d,l=d,u,f){super(null,a,o,s,c,l,r,i,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ti=class extends kr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ei=new un,Di=new un,Oi=[],ki=new ur,Ai=new un,ji=new xi,Mi=new Fr,Ni=class extends xi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ai)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),ki.copy(e.boundingBox).applyMatrix4(Ei),this.boundingBox.union(ki)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),Mi.copy(e.boundingSphere).applyMatrix4(Ei),this.boundingSphere.union(Mi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mi.copy(this.boundingSphere),Mi.applyMatrix4(n),e.ray.intersectsSphere(Mi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ei),Di.multiplyMatrices(n,Ei),ji.matrixWorld=Di,ji.raycast(e,Oi);for(let e=0,n=Oi.length;e<n;e++){let n=Oi[e];n.instanceId=i,n.object=this,t.push(n)}Oi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(r*this.count),r,this.count,N,C));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Pi=new Fr,Fi=new H(.5,.5),Ii=new U,Li=class{constructor(e=new Yr,t=new Yr,n=new Yr,r=new Yr,i=new Yr,a=new Yr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476+Fi.distanceTo(e.center),Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ii.x=r.normal.x>0?e.max.x:e.min.x,Ii.y=r.normal.y>0?e.max.y:e.min.y,Ii.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ii)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ri=new un,zi=class e{constructor(){this.coordinateSystem=Qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ri.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Li),n[e].setFromProjectionMatrix(Ri,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Li),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Bi=class extends rn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends rn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends rn{constructor(e,t,n=S,r,i,a,o=d,s=d,c,l=M,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $t(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ui=class extends Hi{constructor(e,t=S,n=301,r,i,a=d,o=d,s,c=M){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wi=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class e extends Gr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ki=class e extends Gr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class e extends Gr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends qi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends Gr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Xi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new un;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Zi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Qi=new U,$i=new U,ea=new Zi,ta=new Zi,na=new Zi,ra=class extends Xi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-(this.closed?0:1))*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:($i.subVectors(r[0],r[1]).add(r[0]),c=$i);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Qi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Qi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ea.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ta.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),na.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ea.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ta.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),na.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ea.calc(s),ta.calc(s),na.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ia=class e extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},aa=class e extends Gr{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},oa=class e extends Gr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sa=class e extends Gr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ca=class e extends Gr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},la=class e extends Gr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ua(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fa(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(fa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function da(e){let t={};for(let n=0;n<e.length;n++){let r=ua(e[n]);for(let e in r)t[e]=r[e]}return t}function fa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ma(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var ha={clone:ua,merge:da},ga=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_a=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,va=class extends Zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ga,this.fragmentShader=_a,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=pa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new an().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ht().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new un().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ya=class extends va{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ba=class extends Zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends ba{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Sa=class extends Zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=We,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends Zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ta(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ea=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Da=class extends Ea{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ve,endingEnd:Ve}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case He:i=e,o=2*t-n;break;case Ue:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case He:a=e,s=2*n-t;break;case Ue:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Oa=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ka=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Aa=class extends Ea{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1];i[p]=ja(Na(n,t,g,y,r),o,_,b,m)}return i}};function ja(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ma(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Na(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ja(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ma(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Pa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ta(e.settings)&&(n.settings={inTangents:wa(e.settings.inTangents,Array),outTangents:wa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Aa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case Re:t=this.InterpolantFactoryMethodLinear;break;case ze:t=this.InterpolantFactoryMethodSmooth;break;case Be:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return Re;case this.InterpolantFactoryMethodSmooth:return ze;case this.InterpolantFactoryMethodBezier:return Be}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ta(this.settings)&&(Fa(this.settings.inTangents,e),Fa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ta(this.settings)&&(Ia(this.settings.inTangents,e),Ia(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&tt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ze,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ta(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ia(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Pa.prototype.ValueTypeName=``,Pa.prototype.TimeBufferType=Float32Array,Pa.prototype.ValueBufferType=Float32Array,Pa.prototype.DefaultInterpolation=Re;var La=class extends Pa{constructor(e,t,n){super(e,t,n)}};La.prototype.ValueTypeName=`bool`,La.prototype.ValueBufferType=Array,La.prototype.DefaultInterpolation=R,La.prototype.InterpolantFactoryMethodLinear=void 0,La.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Pa{constructor(e,t,n,r){super(e,t,n,r)}};Ra.prototype.ValueTypeName=`color`;var za=class extends Pa{constructor(e,t,n,r){super(e,t,n,r)}};za.prototype.ValueTypeName=`number`;var Ba=class extends Ea{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)zt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Va=class extends Pa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName=`quaternion`,Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Pa{constructor(e,t,n){super(e,t,n)}};Ha.prototype.ValueTypeName=`string`,Ha.prototype.ValueBufferType=Array,Ha.prototype.DefaultInterpolation=R,Ha.prototype.InterpolantFactoryMethodLinear=void 0,Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Pa{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName=`vector`;var Wa={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ga(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ga(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ga(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ka=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},qa=class{constructor(e){this.manager=e===void 0?Ka:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ja={},Ya=class extends Error{constructor(e,t){super(e),this.response=t}},Xa=class extends qa{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Wa.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ja[e]!==void 0){Ja[e].push({onLoad:t,onProgress:n,onError:r});return}Ja[e]=[],Ja[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ja[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}else throw new Ya(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Wa.add(`file:${e}`,t);let n=Ja[e];delete Ja[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ja[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ja[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Za=class extends qa{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new wi,o=new Xa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?B(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new wi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?l:t.wrapS,e.wrapT=t.wrapT===void 0?l:t.wrapT,e.magFilter=t.magFilter===void 0?m:t.magFilter,e.minFilter=t.minFilter===void 0?m:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=g),t.mipmapCount===1&&(e.minFilter=m),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Qa=class extends zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$a=class extends Qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eo=new un,to=new U,no=new U,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=_,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;to.setFromMatrixPosition(e.matrixWorld),t.position.copy(to),no.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(no),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},io=new U,ao=new zt,oo=new U,so=class extends zn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(io,ao,oo),oo.x===1&&oo.y===1&&oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,ao,oo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(io,ao,oo),oo.x===1&&oo.y===1&&oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,ao,oo.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},co=new U,lo=new H,uo=new H,fo=class extends so{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ht*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ht*2*Math.atan(Math.tan(mt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){co.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(co.x,co.y).multiplyScalar(-e/co.z),co.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(co.x,co.y).multiplyScalar(-e/co.z)}getViewSize(e,t){return this.getViewBounds(e,lo,uo),t.subVectors(uo,lo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},po=class extends so{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mo=class extends ro{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new mo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},go=-90,_o=1,vo=class extends zn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fo(go,_o,e,t);r.layers=this.layers,this.add(r);let i=new fo(go,_o,e,t);i.layers=this.layers,this.add(i);let a=new fo(go,_o,e,t);a.layers=this.layers,this.add(a);let o=new fo(go,_o,e,t);o.layers=this.layers,this.add(o);let s=new fo(go,_o,e,t);s.layers=this.layers,this.add(s);let c=new fo(go,_o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yo=class extends fo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xo.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function xo(){this._document.hidden===!1&&this.reset()}var So=`\\[\\]\\.:\\/`,Co=RegExp(`[`+So+`]`,`g`),wo=`[^`+So+`]`,To=`[^`+So.replace(`\\.`,``)+`]`,Eo=`((?:WC+[\\/:])*)`.replace(`WC`,wo),Do=`(WCOD+)?`.replace(`WCOD`,To),Oo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wo),ko=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wo),Ao=RegExp(`^`+Eo+Do+Oo+ko+`$`),jo=[`material`,`materials`,`bones`,`map`],Mo=[`__proto__`,`constructor`,`prototype`],No=class{constructor(e,t,n){let r=n||Po.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Po=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Co,``)}static parseTrackName(e){let t=Ao.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);jo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Mo.includes(r)||Mo.includes(n.objectIndex)||Mo.includes(i)||Mo.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;B(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Po.Composite=No,Po.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Po.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Po.prototype.GetterByBindingType=[Po.prototype._getValue_direct,Po.prototype._getValue_array,Po.prototype._getValue_arrayElement,Po.prototype._getValue_toArray],Po.prototype.SetterByBindingTypeAndVersioning=[[Po.prototype._setValue_direct,Po.prototype._setValue_direct_setNeedsUpdate,Po.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_array,Po.prototype._setValue_array_setNeedsUpdate,Po.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_arrayElement,Po.prototype._setValue_arrayElement_setNeedsUpdate,Po.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_fromArray,Po.prototype._setValue_fromArray_setNeedsUpdate,Po.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],new Float32Array(1),class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var Fo=Io();function Io(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Lo(e){Math.abs(e)>65504&&z(`DataUtils.toHalfFloat(): Value out of range.`),e=V(e,-65504,65504),Fo.floatView[0]=e;let t=Fo.uint32View[0],n=t>>23&511;return Fo.baseTable[n]+((t&8388607)>>Fo.shiftTable[n])}function Ro(e){let t=e>>10;return Fo.uint32View[0]=Fo.mantissaTable[Fo.offsetTable[t]+(e&1023)]+Fo.exponentTable[t],Fo.floatView[0]}var zo=class{static toHalfFloat(e){return Lo(e)}static fromHalfFloat(e){return Ro(e)}};function Bo(e,t,n,r){let i=Vo(r);switch(n){case A:return e*t;case N:return e*t/i.components*i.byteLength;case ne:return e*t/i.components*i.byteLength;case re:return e*t*2/i.components*i.byteLength;case ie:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case ae:return e*t*4/i.components*i.byteLength;case P:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case F:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case je:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Me:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ne:case I:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*8;case L:case Le:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Vo(e){switch(e){case _:case v:return{byteLength:1,components:1};case b:case y:case w:return{byteLength:2,components:1};case T:case E:return{byteLength:2,components:4};case S:case x:case C:return{byteLength:4,components:1};case O:case k:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Ho(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Uo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}var Wo={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Go=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1};this.texture=new Bi([n,n,n,n,n,n]),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gi(5,5,5),i=new va({name:`CubemapFromEquirect`,uniforms:ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ko=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vo(1,10,null),this._boxMesh=new xi(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xo(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yo(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xo(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yo(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qo(e,t,n){return new Go(e,{minFilter:g,generateMipmaps:t,type:w,colorSpace:qe,depthBuffer:n})}function Jo(e,t,n){return new va({name:e,uniforms:t,vertexShader:Wo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Yo(e){return Jo(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Xo(e){return Jo(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zo=256,Qo=256,$o=512,es=class{constructor(e){this._cubeMapGenerator=new Ko(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Nt(6/i),16),Zo),o=Math.min(2*a,Qo),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qo(a,!1,!1),n.texture.minFilter=m);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ts());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nt(n),Qo),$o);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ts(){return Jo(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var K={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ns={basic:{uniforms:da([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Wo.meshbasic_vert,fragmentShader:Wo.meshbasic_frag},lambert:{uniforms:da([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:Wo.meshlambert_vert,fragmentShader:Wo.meshlambert_frag},phong:{uniforms:da([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wo.meshphong_vert,fragmentShader:Wo.meshphong_frag},standard:{uniforms:da([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wo.meshphysical_vert,fragmentShader:Wo.meshphysical_frag},toon:{uniforms:da([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:Wo.meshtoon_vert,fragmentShader:Wo.meshtoon_frag},matcap:{uniforms:da([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Wo.meshmatcap_vert,fragmentShader:Wo.meshmatcap_frag},points:{uniforms:da([K.points,K.fog]),vertexShader:Wo.points_vert,fragmentShader:Wo.points_frag},dashed:{uniforms:da([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wo.linedashed_vert,fragmentShader:Wo.linedashed_frag},depth:{uniforms:da([K.common,K.displacementmap]),vertexShader:Wo.depth_vert,fragmentShader:Wo.depth_frag},normal:{uniforms:da([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Wo.meshnormal_vert,fragmentShader:Wo.meshnormal_frag},sprite:{uniforms:da([K.sprite,K.fog]),vertexShader:Wo.sprite_vert,fragmentShader:Wo.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wo.background_vert,fragmentShader:Wo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wo.backgroundCube_vert,fragmentShader:Wo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wo.cube_vert,fragmentShader:Wo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wo.equirect_vert,fragmentShader:Wo.equirect_frag},distance:{uniforms:da([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wo.distance_vert,fragmentShader:Wo.distance_frag},shadow:{uniforms:da([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Wo.shadow_vert,fragmentShader:Wo.shadow_frag}};ns.physical={uniforms:da([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wo.meshphysical_vert,fragmentShader:Wo.meshphysical_frag};var rs={r:0,b:0,g:0},is=new un,as=new Ht;as.set(-1,0,0,0,1,0,0,0,1);function os(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new es(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new xi(new Gi(1,1,1),new va({name:`BackgroundCubeMaterial`,uniforms:ua(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,`envMap`,{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(is.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(as),l.material.toneMapped=qt.getTransfer(i.colorSpace)!==Ye,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xi(new oa(2,2),new va({name:`BackgroundMaterial`,uniforms:ua(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,`map`,{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=qt.getTransfer(i.colorSpace)!==Ye,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(rs,ma(e)),n.buffers.color.setClear(rs.r,rs.g,rs.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function ss(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function cs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ls(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function us(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Yr,s=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ds=256,fs=3,ps=20,ms=256,hs=16,gs=3,_s=new U,vs=new W,ys=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ko(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_s}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vs));let h=new vo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ds,Nt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ds:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qo(e,!1,!1),n=Math.log2(e)-fs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qo(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bs(),this._integrationMaterial=xs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gs)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ms*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ss());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bs(){return Jo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ms}u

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
	`)}function xs(){return Jo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hs}},`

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
	`)}function Ss(){return Jo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ps}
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
	`)}function Cs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new Go(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ys(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ws(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ts(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0?(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++,t):t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?jr:Ar)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Es(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ds(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Os(e,t,n){let r=new WeakMap,i=new an;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new cn(h,p,m,u);g.type=C,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ks(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var As={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function js(e,t,n,r,i,a){let o=new sn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Gr;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xi(u,d),p=new po(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sn(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}),c=new sn(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Hi(t,n),a===!0&&(l.format=te,l.type=D)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},qt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=As[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ms=new rn,Ns=new Hi(1,1),Ps=new Ui(1),Fs=new cn,Is=new ln,Ls=new Bi,Rs=[],zs=[],Bs=new Float32Array(16),Vs=new Float32Array(9),Hs=new Float32Array(4);function Us(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rs[i];if(a===void 0&&(a=new Float32Array(i),Rs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ws(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ks(e,t){let n=zs[t];n===void 0&&(n=new Int32Array(t),zs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2fv(this.addr,t),Gs(n,t)}}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ws(n,t))return;e.uniform3fv(this.addr,t),Gs(n,t)}}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4fv(this.addr,t),Gs(n,t)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Hs.set(r),e.uniformMatrix2fv(this.addr,!1,Hs),Gs(n,r)}}function Qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Vs.set(r),e.uniformMatrix3fv(this.addr,!1,Vs),Gs(n,r)}}function $s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Bs.set(r),e.uniformMatrix4fv(this.addr,!1,Bs),Gs(n,r)}}function ec(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2iv(this.addr,t),Gs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3iv(this.addr,t),Gs(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4iv(this.addr,t),Gs(n,t)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2uiv(this.addr,t),Gs(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3uiv(this.addr,t),Gs(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4uiv(this.addr,t),Gs(n,t)}}function cc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?cc(Ns):Ms,n.setTexture2D(t||a,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Is,i)}function dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?cc(Ps):Ls,n.setTextureCube(t||a,i)}function fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Fs,i)}function pc(e){switch(e){case 5126:return qs;case 35664:return Js;case 35665:return Ys;case 35666:return Xs;case 35674:return Zs;case 35675:return Qs;case 35676:return $s;case 5124:case 35670:return ec;case 35667:case 35671:return tc;case 35668:case 35672:return nc;case 35669:case 35673:return rc;case 5125:return ic;case 36294:return ac;case 36295:return oc;case 36296:return sc;case 35678:case 36198:case 36298:case 36306:case 35682:return lc;case 35679:case 36299:case 36307:return uc;case 35680:case 36300:case 36308:case 36293:return dc;case 36289:case 36303:case 36311:case 36292:return fc}}function mc(e,t){e.uniform1fv(this.addr,t)}function hc(e,t){let n=Us(t,this.size,2);e.uniform2fv(this.addr,n)}function gc(e,t){let n=Us(t,this.size,3);e.uniform3fv(this.addr,n)}function _c(e,t){let n=Us(t,this.size,4);e.uniform4fv(this.addr,n)}function vc(e,t){let n=Us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yc(e,t){let n=Us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bc(e,t){let n=Us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function xc(e,t){e.uniform1iv(this.addr,t)}function Sc(e,t){e.uniform2iv(this.addr,t)}function Cc(e,t){e.uniform3iv(this.addr,t)}function wc(e,t){e.uniform4iv(this.addr,t)}function Tc(e,t){e.uniform1uiv(this.addr,t)}function Ec(e,t){e.uniform2uiv(this.addr,t)}function Dc(e,t){e.uniform3uiv(this.addr,t)}function Oc(e,t){e.uniform4uiv(this.addr,t)}function kc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?cc(Ns):Ms;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ac(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Is,a[e])}function jc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?cc(Ps):Ls;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Mc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Fs,a[e])}function Nc(e){switch(e){case 5126:return mc;case 35664:return hc;case 35665:return gc;case 35666:return _c;case 35674:return vc;case 35675:return yc;case 35676:return bc;case 5124:case 35670:return xc;case 35667:case 35671:return Sc;case 35668:case 35672:return Cc;case 35669:case 35673:return wc;case 5125:return Tc;case 36294:return Ec;case 36295:return Dc;case 36296:return Oc;case 35678:case 36198:case 36298:case 36306:case 35682:return kc;case 35679:case 36299:case 36307:return Ac;case 35680:case 36300:case 36308:case 36293:return jc;case 36289:case 36303:case 36311:case 36292:return Mc}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pc(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nc(t.type)}},Ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Rc(e,t){e.seq.push(t),e.map[t.id]=t}function zc(e,t,n){let r=e.name,i=r.length;for(Lc.lastIndex=0;;){let a=Lc.exec(r),o=Lc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Rc(n,l===void 0?new Pc(s,e,t):new Fc(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new Ic(s),Rc(n,e)),n=e}}}var Bc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);zc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Vc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Hc=37297,Uc=0;function Wc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Gc=new Ht;function Kc(e){qt._getMatrix(Gc,qt.workingColorSpace,e);let t=`mat3( ${Gc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function qc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Wc(e.getShaderSource(t),r)}else return i}function Jc(e,t){let n=Kc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Yc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Xc(e,t){let n=Yc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Zc=new U;function Qc(){return qt.getLuminanceCoefficients(Zc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Zc.x.toFixed(4)}, ${Zc.y.toFixed(4)}, ${Zc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function $c(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(nl).join(`
`)}function el(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function tl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function nl(e){return e!==``}function rl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function il(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var al=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(e){return e.replace(al,sl)}function sl(e,t){let n=Wo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ol(n)}var cl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(e){return e.replace(cl,ul)}function ul(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dl(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function pl(e){return fl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ml={302:`ENVMAP_MODE_REFRACTION`};function hl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ml[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var gl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _l(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gl[e.combine]||`ENVMAP_BLENDING_NONE`}function vl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=pl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=hl(n),d=_l(n),f=$c(n),p=el(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nl).join(`
`),g.length>0&&(g+=`
`)):(h=[dl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(nl).join(`
`),g=[dl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Wo.tonemapping_pars_fragment,n.toneMapping===0?``:Xc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Wo.colorspace_pars_fragment,Jc(`linearToOutputTexel`,n.outputColorSpace),Qc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(nl).join(`
`)),o=ol(o),o=rl(o,n),o=il(o,n),s=ol(s),s=rl(s,n),s=il(s,n),o=ll(o),s=ll(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Vc(i,i.VERTEX_SHADER,v),x=Vc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=qc(i,b,`vertex`),n=qc(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Bc(i,m),w=tl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Hc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Uc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yl=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xl(e),t.set(e,n)),n}},xl=class{constructor(e){this.id=yl++,this.code=e,this.usedTimes=0}};function Sl(e){return e===1030||e===37490||e===36285}function Cl(e,t,n,r,i,a){let o=new xn,s=new bl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ns[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:ie,lightMap:ae,bumpMap:P,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Sl(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&qt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&qt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ns[t];n=ha.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new vl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function wl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Tl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function El(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Dl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Tl),r.length>1&&r.sort(t||El),i.length>1&&i.sort(t||El)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ol(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Dl,e.set(t,[i])):n>=r.length?(i=new Dl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function kl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function Al(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var jl=0;function Ml(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Nl(e){let t=new kl,n=Al(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new un,o=new un;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Ml);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=jl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Pl(e){let t=new Nl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Fl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Pl(e),t.set(n,[a])):r>=i.length?(a=new Pl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Il=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ll=`uniform sampler2D shadow_pass;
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
}`,Rl=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],zl=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Bl=new un,Vl=new U,Hl=new U;function Ul(e,t,n){let r=new Li,i=new H,a=new H,o=new an,s=new Sa,c=new Ca,l={},u=n.maxTextureSize,f={0:1,1:0,2:2},p=new va({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Il,fragmentShader:Ll}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Gr;g.setAttribute(`position`,new kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xi(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new sn(i.x,i.y,{format:re,type:w,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new Hi(i.x,i.y,C),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=M,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d}else l.isPointLight?(f.map=new Go(i.x),f.map.depthTexture=new Ui(i.x,S)):(f.map=new sn(i.x,i.y),f.map.depthTexture=new Hi(i.x,i.y,S)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=M,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&4294967294?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Vl.setFromMatrixPosition(l.matrixWorld),e.position.copy(Vl),Hl.copy(e.position),Hl.add(Rl[t]),e.up.copy(zl[t]),e.lookAt(Hl),e.updateMatrixWorld(),n.makeTranslation(-Vl.x,-Vl.y,-Vl.z),Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),T(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new sn(i.x,i.y,{format:re,type:w}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Wl(e,t){function n(){let t=!1,n=new an,r=null,i=new an(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),P=new an().fromArray(ie),oe=new an().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),F(e.CULL_FACE),ge(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,!0)}function de(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(le(e.BLEND),g=!1);return}if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function Se(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function we(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function L(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))}function Le(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function R(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,P.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,getBoundFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:I,texImage3D:Pe,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:R,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:L,viewport:Le,reset:ze}}function Gl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):nt(`canvas`)}function D(e,t,n){let r=1,i=Re(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Je:qt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){P(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function P(e){e.removeEventListener(`dispose`,ie),ne(e),F(e)}function oe(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ae(t))}C.clear(),b.clear()}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function F(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function ue(){le=0}function de(){return le}function fe(e){le=e}function pe(){let e=le;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e}function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(t,i){let a=r.get(t);if(t.isVideoTexture&&Le(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ee(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ge(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Ee(a,t,i);return}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function _e(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){Ee(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ve(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){De(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ye={[c]:e.REPEAT,[l]:e.CLAMP_TO_EDGE,[u]:e.MIRRORED_REPEAT},be={[d]:e.NEAREST,[f]:e.NEAREST_MIPMAP_NEAREST,[p]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[g]:e.LINEAR_MIPMAP_LINEAR},xe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=d,s=s!==1003&&s!==1006&&a.mipmaps.length>0?f:d),e.texParameteri(n,e.TEXTURE_WRAP_S,ye[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ye[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ye[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,be[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,be[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,xe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function Ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),N(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=me(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function we(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Te(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=we(n.start,r.width,4),c=we(t.start,r.width,4);n.start<=i+1&&a===c&&we(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ee(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=Ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=qt.getPrimaries(qt.workingColorSpace),r=o.colorSpace===``?null:qt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=R(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);Se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=M(o,r);if(o.isDepthTexture)m=ee(o.format===te,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture)if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&Te(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023)if(f!==null)if(_){if(y)if(o.layerUpdates.size>0){let r=Bo(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0);else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}else if(o.isDataArrayTexture)if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y)if(o.layerUpdates.size>0){let t=Bo(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v)if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}let a;try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Re(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Re(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function De(t,o,s){if(o.image.length!==6)return;let c=Ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=qt.getPrimaries(qt.workingColorSpace),r=o.colorSpace===``?null:qt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=R(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);Se(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===te,o.type),b)if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Re(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Oe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ie(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ie(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ie(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ae(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;(!c.__webglTexture||l.width!==i.width||l.height!==i.height)&&(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ve(i.depthTexture,0):he(i.depthTexture,0);let u=c.__webglTexture,d=Ie(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function je(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer)if(a)for(let e=0;e<6;e++)Ae(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ae(i.__webglFramebuffer[0],t,0):Ae(i.__webglFramebuffer,t,0);else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ke(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ke(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(t,n,i){let a=r.get(t);n!==void 0&&Oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&je(t)}function Ne(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&L(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ie(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),Se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Oe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),Se(c,a),Oe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),Se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Oe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&je(t)}function I(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}}let Pe=[];function Fe(t){if(t.samples>0){if(L(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Pe.length=0,Pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Pe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ie(e){return Math.min(i.maxSamples,e.samples)}function L(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Le(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function R(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(qt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Re(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=pe,this.resetTextureUnits=ue,this.getTextureUnits=de,this.setTextureUnits=fe,this.setTexture2D=he,this.setTexture2DArray=ge,this.setTexture3D=_e,this.setTextureCube=ve,this.rebindTextures=Me,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=L,this.dispose=oe}function Kl(e,t){function n(n,r=``){let i,a=qt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ql=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jl=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new va({vertexShader:ql,fragmentShader:Jl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xi(new oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends dt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Yl,g={},v=t.getContextAttributes(),y=null,b=null,x=[],C=[],w=new H,T=null,E=null,O=new fo;O.viewport=new an;let k=new fo;k.viewport=new an;let A=[O,k],j=new yo,N=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Hn,x[e]=t),t.getHandSpace()};function re(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}N=null,ne=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?te:M,a=v.stencil?D:S);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new sn(d.textureWidth,d.textureHeight,{format:ee,type:_,depthTexture:new Hi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new sn(f.framebufferWidth,f.framebufferHeight,{format:ee,type:_,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(N!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),N=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;P(j,i);for(let e=0;e<a.length;e++)P(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,j,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ht*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(d===null&&f===null))return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new fo,o.layers.enable(n),o.viewport=new an,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Wi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let F=new Ho;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Zl=new un,Ql=new Ht;Ql.set(-1,0,0,0,1,0,0,0,1);function $l(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ma(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Zl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ql),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function eu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return typeof e==`number`||typeof e==`boolean`?t[n]=e:ArrayBuffer.isView(e)?t[n]=e.slice():t[n]=e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var tu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nu=null;function ru(){return nu===null&&(nu=new wi(tu,16,16,re,w),nu.name=`DFG_LUT`,nu.minFilter=m,nu.magFilter=m,nu.wrapS=l,nu.wrapT=l,nu.generateMipmaps=!1,nu.needsUpdate=!0),nu}var iu=class{constructor(e={}){let{canvas:t=rt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ae,ie,ne]),v=new Set([_,S,b,D,T,E]),y=new Uint32Array(4),x=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,re=null,P=null,oe=null;this._outputColorSpace=Ke;let se=0,ce=0,F=null,le=-1,ue=null,de=new an,fe=new an,pe=null,me=new W(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new an(0,0,ge,_e),Se=new an(0,0,ge,_e),Ce=!1,we=new Li,Te=new zi,Ee=!1,De=!1,Oe=new un,ke=new U,Ae=new an,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,Re,ze,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Xe,Ze,$e,et,tt,nt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function at(){Fe=new ws(I),Fe.init(),tt=new Kl(I,Fe),Ie=new ls(I,Fe,e,tt),L=new Wl(I,Fe),Ie.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),P=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new Ds(I),R=new wl,Re=new Gl(I,Fe,L,R,Ie,tt,Le),ze=new Cs(M),Be=new Uo(I),nt=new ss(I,Be),Ve=new Ts(I,Be,Le,nt),He=new ks(I,Ve,Be,nt,Le),Ze=new Os(I,Ie,Re),Je=new us(R),Ue=new Cl(M,ze,Fe,Ie,nt,Je),We=new $l(M,R),Ge=new Ol,qe=new Fl(Fe),Xe=new os(M,ze,L,He,p,s),Ye=new Ul(M,He,Ie),it=new eu(I,Le,Ie,L),$e=new cs(I,Fe,Le),et=new Es(I,Fe,Le),Le.programs=Ue.programs,M.capabilities=Ie,M.extensions=Fe,M.properties=R,M.renderLists=Ge,M.shadowMap=Ye,M.state=L,M.info=Le}m!==1009&&(ee=new js(m,t.width,t.height,o,r,i));let st=new Xl(M,I);this.xr=st,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e===void 0||e===ve||(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){if(st.isPresenting){z(`WebGLRenderer: Can't change size while VR device is presenting.`);return}ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=v.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,I.clearBufferuiv(I.COLOR,0,y)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,I.clearBufferiv(I.COLOR,0,x))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),ee!==null&&ee.dispose(),Xe.dispose(),Ge.dispose(),qe.dispose(),Re.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),nt.dispose(),it.dispose(),Ue.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,_t),st.removeEventListener(`sessionend`,vt),yt.stop()};function ct(e){e.preventDefault(),ot(`WebGLRenderer: Context Lost.`),te=!0}function ut(){ot(`WebGLRenderer: Context Restored.`),te=!1;let e=Le.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;at(),Le.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),R.remove(e)}function mt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Be.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh)if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ee===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=qe.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),De=this.localClippingEnabled,Ee=Je.init(this.clippingPlanes,De),Ee===!0&&Je.setGlobalState(this.clippingPlanes,t),N!==null&&Ye.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i)if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}),k=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function V(e){gt&&gt(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new Ho;yt.setAnimationLoop(V),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){gt=e,st.setAnimationLoop(e),e===null?yt.stop():yt.start()},st.addEventListener(`sessionstart`,_t),st.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=ee!==null&&(F===null||n)&&ee.begin(M,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,F),k=qe.get(e,j.length),k.init(t),k.state.textureUnits=Re.getTextureUnits(),j.push(k),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,Qe,t.reversedDepth),De=this.localClippingEnabled,Ee=Je.init(this.clippingPlanes,De),O=Ge.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,M.sortObjects)}bt(e,t,0,M.sortObjects),O.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(ye,be),Me=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Me&&Xe.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Je.beginShadows();let i=k.state.shadowsArray;if(Ye.render(i,e,t),Ee===!0&&Je.endShadows(),(r&&ee.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];St(n,r,e,a)}Me&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(O,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Me&&Xe.render(e),xt(O,e,t)}F!==null&&ce===0&&(Re.updateMultisampleRenderTarget(F),Re.updateRenderTargetMipmap(F)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),nt.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(k=j[j.length-1],Re.setTextureUnits(k.state.textureUnits),Ee===!0&&Je.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&Je.setGlobalState(M.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new sn(1,1,{generateMipmaps:!0,type:e?w:_,minFilter:g,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(me),he=M.getClearAlpha(),he<1&&M.setClearColor(16777215,.5),M.clear(),Me&&Xe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&Je.setGlobalState(M.clippingPlanes,r),Ct(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(me,he),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Ue.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),kt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Bc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=je),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:qt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=k.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Dt(r,t,i,s,h):Et(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let w=!1,T=!1,E=!1,D=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(w=!0,T=!0,E=!0),r.id!==le&&(le=r.id,T=!0),w||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(I,`projectionMatrix`,e.projectionMatrix),D.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&D.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(I,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&D.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&D.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&D.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){D.setOptional(I,i,`bindMatrix`),D.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(I,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(D.setOptional(I,i,`batchingTexture`),D.setValue(I,`batchingTexture`,i._matricesTexture,Re),D.setOptional(I,i,`batchingIdTexture`),D.setValue(I,`batchingIdTexture`,i._indirectTexture,Re),D.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(I,`batchingColorTexture`,i._colorsTexture,Re));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ru()),T){if(D.setValue(I,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&jt(O,E),a&&r.fog===!0&&We.refreshFogUniforms(O,a),We.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Bc.upload(I,Ot(v),O,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Bc.upload(I,Ot(v),O,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(I,`center`,i.center),D.setValue(I,`modelViewMatrix`,i.modelViewMatrix),D.setValue(I,`normalMatrix`,i.normalMatrix),D.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}else if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Nt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=Nt(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,tt.convert(u),tt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lt(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,P),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}};function au(e,t,n,r){let i=new ra(t.map(([e,t])=>new U(e,0,t))),a=i.getLength(),o=n[0],s=0,l=1/0;for(let e=0;e<2e3;e++){let t=i.getPointAt(e/2e3),n=Math.hypot(t.x-o[0],t.z-o[1]);n<l&&(l=n,s=e*a/2e3)}function u(e,t=0){let n=Rt.clamp((s+e)/a,0,1),o=i.getPointAt(n),c=i.getTangentAt(n);return o.x+=c.z*(5.3-t),o.z-=c.x*(5.3-t),o.y=r(o.x,o.z),o}let d=new ba({color:1661245,roughness:.48,metalness:.28}),f=new ba({color:2437935,roughness:.45}),p=new ba({color:15320735}),m=new ba({color:16182233}),h=new ba({color:9729107,roughness:.88}),g=1842,_=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function v(e,t,n){let r=Object.assign(document.createElement(`canvas`),{width:e,height:t});n(r.getContext(`2d`));let i=new Vi(r);return i.colorSpace=Ke,i.anisotropy=8,i}let y=v(256,1024,e=>{e.fillStyle=`#b9a489`,e.fillRect(0,0,256,1024);for(let t=0;t<2e3;t++){let t=_()*256,n=_()*1200-300;e.strokeStyle=_()<.52?`#4c352026`:`#fff6de33`,e.lineWidth=.2+_()*2.2,e.beginPath(),e.moveTo(t,n),e.bezierCurveTo(t+4,n+125,t-8,n+175,t+_()*6,n+320*_()+160),e.stroke()}for(let t=0;t<7;t++){let t=_()*256,n=_()*1024;for(let r=1;r<=6;r++)e.beginPath(),e.ellipse(t,n,r*1.7,r*4,.08,0,7),e.strokeStyle=`#48382a52`,e.stroke()}});h.color.set(16777215),h.map=h.bumpMap=y,h.bumpScale=.003;let b=h.clone();b.map=y.clone(),b.map.center.set(.5,.5),b.map.rotation=Math.PI/2,b.bumpMap=b.map;let x=new ba({color:7559231,roughness:.48,metalness:.65});p.map=p.bumpMap=v(256,256,e=>{e.fillStyle=`#fff9ed`,e.fillRect(0,0,256,256);for(let t=0;t<26e3;t++)e.fillStyle=`#704f341a`,e.fillRect(256*_(),256*_(),1.5,1.5)}),p.bumpScale=.002;let S=(e,t,n,r,i,a)=>{let o=new xi(t,n);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o},C=e=>new ba({color:e}),w=document.createElement(`canvas`);w.width=w.height=256;let T=w.getContext(`2d`);T.strokeStyle=`#566c58`,T.lineWidth=7,T.beginPath(),T.moveTo(0,128),T.lineTo(128,0),T.lineTo(256,128),T.lineTo(128,256),T.closePath(),T.stroke();let E=new Vi(w);E.wrapS=E.wrapT=c,E.colorSpace=Ke,E.anisotropy=8;let D=new ba({map:E,side:2,transparent:!0,depthWrite:!1,roughness:.65}),O=C(10393479),k=new qi(.023,.026,1.76,10),A=[];function j(t,n){let r=Math.ceil((n-t)/2.65),i=[],a=[],o=[];for(let e=0;e<=r;e++){let s=t+(n-t)*e/r,c=u(s);A.push(c),i.push(c.x,c.y+.03,c.z,c.x,c.y+1.58,c.z),a.push(s/.102,0,s/.102,15);let l=e*2;e&&o.push(l-2,l-1,l,l,l-1,l+1)}let s=new Gr;s.setAttribute(`position`,new G(i,3)),s.setAttribute(`uv`,new G(a,2)),s.setIndex(o),s.computeVertexNormals(),S(e,s,D,0,0,0).castShadow=!1;for(let[i,a,o,s]of[[.06,1.72,.115,O],[1.72,1.88,.14,m]]){let c=[],l=[];for(let e=0;e<=r*3;e++){let s=t+(n-t)*e/(r*3);for(let[e,t]of[[i,-.1],[i,o],[a,o],[a,-.1]]){let n=u(s,e);c.push(n.x,n.y+t,n.z)}if(e)for(let t=0;t<3;t++){let n=e*4+t;l.push(n-4,n-3,n,n,n-3,n+1)}}let d=new Gr;d.setAttribute(`position`,new G(c,3)),d.setIndex(l),d.computeVertexNormals(),S(e,d,s,0,0,0)}}j(-s+5,-2.62),j(2.62,a-s-1);let ee=new Ni(k,d,A.length);A.forEach((e,t)=>ee.setMatrixAt(t,new un().makeTranslation(e.x,e.y+.87,e.z))),ee.castShadow=!0,e.add(ee);let M=new Bn;e.add(M),M.position.copy(u(0));let te=u(1).sub(u(-1));M.rotation.y=-Math.atan2(te.z,te.x);let N=(e,t,n,r,i,a,o)=>S(M,new Gi(r,i,a),o,e,t,n);for(let e of[-2.4,2.4]){N(e,.74,0,.4,1.76,.4,p),N(e,.09,0,.46,.18,.46,p),N(e,1.56,0,.46,.065,.46,m),N(e,1.64,0,.52,.085,.52,m),N(e,1.74,0,.065,.15,.065,f),S(M,new qi(.19,.105,.32,4),C(16445645),e,1.95,0).rotation.y=Math.PI/4,S(M,new qi(.08,.22,.14,4),f,e,2.18,0).rotation.y=Math.PI/4;for(let t of[-1,1])N(e+t*.106,1.95,.11,.015,.34,.015,f).rotation.z=-.19*t;N(e,1.795,0,.17,.025,.17,f),S(M,new ca(.041,16,12),x,e,2.27,0);for(let t of[.23,1.39]){let n=e-Math.sign(e)*.25;N(n,t,.06,.22,.085,.023,x),S(M,new qi(.022,.022,.15,12),x,n,t,.087);for(let e of[-.08,.08])S(M,new ca(.012,10,8),f,n+e,t,.078)}N(e,2.105,0,.29,.03,.29,f)}for(let e of[-2.2,2.61]){for(let t of[.16,.56,.98,1.43])N(e+1.08,t,.02,2.16,t===.16||t===1.43?.094:.052,.062,b);for(let t=0;t<=8;t++){let n=t===0||t===8?1.5:1.75+.28*Math.sin(t*Math.PI/8);for(let n of[.16,.56,.98,1.43])S(M,new ca(.011,8,6),x,e+.04+t*.26,n,.054);t>0&&t<8&&(S(M,new Ji(.041,.065,4),h,e+.04+t*.26,n+.092,-.024).rotation.y=Math.PI/4),N(e+.04+t*.26,n/2+.065,-.024,t%8==0?.092:.046,n,.064,h)}N(e+1.08,.8,.065,2.48,.008,.01,f).rotation.z=-.54}let ne=v(512,704,e=>{e.fillStyle=`#143f32`,e.fillRect(0,0,512,704),e.strokeStyle=`#d9c286`,e.lineWidth=4,e.strokeRect(16,16,480,672),e.textAlign=`center`,e.fillStyle=`#efe4c1`,e.font=`bold 34px Georgia`,e.fillText(`PARCO DE’ MEDICI`,256,105),e.font=`29px Helvetica`,e.fillText(`PERCORSO ROSSO`,256,185),e.fillStyle=`#c94a35`,e.beginPath(),e.arc(256,355,126,0,7),e.fill(),e.font=`bold 188px Georgia`,e.fillStyle=`ivory`,e.fillText(`1`,256,419),e.font=`bold 48px Helvetica`,e.fillText(`PAR 4`,256,570),e.font=`28px Helvetica`,e.fillText(`G O L F   V I S I O N`,256,645)});for(let e of[1.5,2.16])N(e,.74,-1.34,.04,1.58,.04,d);N(1.83,1.15,-1.32,.81,1.1,.05,f),S(M,new oa(.79,1.08),new ba({map:ne,emissiveMap:ne,emissive:4737096}),1.83,1.15,-1.29);let re=C(9738133);S(M,new qi(.025,.033,1.83,16),re,-2.1,.92,1.64);let ie=S(M,new ca(.31,48,32),new ba({metalness:.94,roughness:.13,color:14806257}),-2.1,1.72,1.64);ie.scale.set(1,1,.28),ie.rotation.y=.62,S(M,new la(.314,.021,12,48),C(12331299),-2.1,1.72,1.64).rotation.y=.62;let ae=(e,t)=>{let n=u(t?-10:-.65,t?3.5:5.5);n.y+=1.67;let r=u(t?-22:0,t?-1:0);r.y+=1.02,e.position.copy(n),e.lookAt(r)};return ae.local=(e,t,n)=>{let i=M.localToWorld(new U(e,0,t));return i.y=r(i.x,i.z)+n,i},ae}var ou={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},su=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},cu=new po(-1,1,1,-1,0,1),lu=new class extends Gr{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},uu=class{constructor(e){this._mesh=new xi(lu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},du=class extends su{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof va?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ha.clone(e.uniforms),this.material=new va({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new uu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},fu=class extends su{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},pu=class extends su{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},mu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:w}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new du(ou),this.copyPass.material.blending=0,this.timer=new bo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}fu!==void 0&&(r instanceof fu?n=!0:r instanceof pu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},hu=class extends su{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},gu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},_u=class e extends su{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(i,a,{type:w,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new sn(i,a,{type:w,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new sn(i,a,{type:w,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=gu;this.highPassUniforms=ha.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new va({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ha.clone(ou.uniforms),this.blendMaterial=new va({uniforms:this.copyUniforms,vertexShader:ou.vertexShader,fragmentShader:ou.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new ri,this._fsQuad=new uu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new va({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new va({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_u.BlurDirectionX=new H(1,0),_u.BlurDirectionY=new H(0,1);var vu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},yu=class extends su{constructor(){super(),this.isOutputPass=!0,this.uniforms=ha.clone(vu.uniforms),this.material=new ya({name:vu.name,uniforms:this.uniforms,vertexShader:vu.vertexShader,fragmentShader:vu.fragmentShader}),this._fsQuad=new uu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},bu=class extends Za{constructor(e){super(e),this.type=w}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i?(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i)):!1},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;){if(c.string+=l+`
`,l.charAt(0)===`#`){c.comments+=l+`
`;continue}if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break}return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=zo.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=zo.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=zo.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=zo.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,h;switch(this.type){case C:h=d.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(d,t*4,e,t*4);f=e,p=C;break;case w:h=d.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(d,e*4,t,e*4);f=t,p=w;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:qe,minFilter:m,magFilter:m,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},xu=``+new URL(`assets/kloofendal_48d_partly_cloudy_puresky-CtG3FScR.hdr`,import.meta.url).href,Su={source:`© OpenStreetMap contributors, ODbL · stime da Esri World Imagery · da verificare sul campo`,shapes:[{id:1501216314,kind:`fairway`,outer:[[[41.8171252,12.40841],[41.8171832,12.4080846],[41.8172505,12.4077581],[41.8173098,12.4074607],[41.8173491,12.4072731],[41.8173766,12.4070801],[41.8173844,12.4069359],[41.8173852,12.4068113],[41.8173832,12.4067248],[41.8173845,12.406648],[41.8173805,12.406587],[41.8173547,12.4065358],[41.8173184,12.4065132],[41.8172848,12.406516],[41.8172585,12.4065468],[41.8172422,12.4065811],[41.8172288,12.4066263],[41.8172237,12.4066683],[41.8172266,12.4067104],[41.8172446,12.4069357],[41.8171886,12.4071154],[41.8171066,12.4073407],[41.8170427,12.407609],[41.8169747,12.407955],[41.8169367,12.4081561],[41.8168627,12.4084994],[41.8168171,12.4087147],[41.8167789,12.408934],[41.8167565,12.4090671],[41.8167491,12.4091387],[41.8167508,12.4092022],[41.8167719,12.4092359],[41.8168035,12.4092554],[41.8168548,12.4092558],[41.8169113,12.4092199],[41.8169648,12.4091616],[41.817031,12.4090531],[41.8170852,12.4088088],[41.8171252,12.40841]]],inner:[]},{id:1501216315,kind:`green`,outer:[[[41.8173342,12.4065898],[41.8173277,12.4065813],[41.8173147,12.4065725],[41.8173018,12.4065684],[41.8172897,12.4065699],[41.8172796,12.4065775],[41.8172677,12.4065918],[41.8172603,12.4066076],[41.8172514,12.4066312],[41.8172472,12.4066566],[41.8172457,12.4066963],[41.8172472,12.4067474],[41.8172503,12.4067841],[41.8172572,12.4068235],[41.8172712,12.4068516],[41.8172936,12.40687],[41.8173084,12.4068771],[41.8173236,12.4068796],[41.8173357,12.4068752],[41.8173477,12.4068662],[41.8173565,12.4068548],[41.8173636,12.4068381],[41.817369,12.4068069],[41.8173683,12.4067812],[41.8173654,12.4067532],[41.8173643,12.4067161],[41.8173593,12.4066665],[41.8173523,12.4066353],[41.8173451,12.4066122],[41.8173399,12.4065994],[41.8173342,12.4065898]]],inner:[]},{id:1501216316,kind:`bunker`,outer:[[[41.8171462,12.4067481],[41.81716,12.406755],[41.8171669,12.4067756],[41.8171669,12.40681],[41.81716,12.4068375],[41.8171394,12.4068719],[41.8171187,12.4068856],[41.8170981,12.4068856],[41.8170844,12.4068719],[41.8170844,12.4068513],[41.8170981,12.4068306],[41.8171119,12.4068169],[41.8171187,12.4067963],[41.8171187,12.4067688],[41.8171325,12.4067481],[41.8171462,12.4067481]]],inner:[]},{id:1501216317,kind:`bunker`,outer:[[[41.817105,12.4069613],[41.8171187,12.406975],[41.8171256,12.4070025],[41.8171394,12.4070369],[41.8171325,12.4070713],[41.8171187,12.4070988],[41.8170981,12.4071125],[41.8170775,12.4071056],[41.8170637,12.4070781],[41.8170569,12.4070437],[41.8170637,12.4070025],[41.8170706,12.406975],[41.8170844,12.4069613],[41.817105,12.4069613]]],inner:[]},{id:1501216320,kind:`fairway`,outer:[[[41.817486,12.4061885],[41.8174599,12.4061885],[41.8174277,12.4061745],[41.8173964,12.4061336],[41.8173607,12.4060414],[41.8173563,12.4059375],[41.8173563,12.4058744],[41.8173563,12.4057985],[41.8173442,12.4057227],[41.8173442,12.4056374],[41.8173633,12.4055907],[41.8173972,12.4055674],[41.8174425,12.4055791],[41.8174747,12.4056164],[41.817499,12.4056783],[41.8175156,12.405753],[41.8175417,12.4058487],[41.8175565,12.405969],[41.8175478,12.4060881],[41.8175251,12.4061546],[41.817486,12.4061885]]],inner:[]},{id:1501216321,kind:`bunker`,outer:[[[41.8174831,12.4059094],[41.8175106,12.4059163],[41.8175244,12.4059369],[41.8175312,12.4059644],[41.8175175,12.4059919],[41.81749,12.4060125],[41.8174694,12.40604],[41.8174419,12.4060469],[41.8174144,12.4060263],[41.81738,12.4060056],[41.8173662,12.405985],[41.8173662,12.4059575],[41.81738,12.4059369],[41.8174075,12.40593],[41.817435,12.40593],[41.8174556,12.4059163],[41.8174831,12.4059094]]],inner:[]},{id:1501216322,kind:`green`,outer:[[[41.8174273,12.4056041],[41.8174417,12.4056163],[41.8174542,12.4056269],[41.8174682,12.4056422],[41.8174754,12.4056661],[41.8174799,12.405693],[41.8174769,12.405724],[41.8174689,12.4057428],[41.8174557,12.4057606],[41.8174368,12.4057702],[41.8174133,12.4057784],[41.8173921,12.4057728],[41.8173796,12.405757],[41.8173709,12.4057342],[41.8173663,12.4057138],[41.8173663,12.4056905],[41.8173644,12.4056523],[41.8173674,12.4056264],[41.8173792,12.4056086],[41.8173966,12.405599],[41.817411,12.4055969],[41.8174273,12.4056041]]],inner:[]},{id:1501216325,kind:`fairway`,outer:[[[41.8181376,12.4071515],[41.8181498,12.4071403],[41.8181715,12.4071327],[41.8181953,12.4071426],[41.8182155,12.4071595],[41.8182475,12.4072159],[41.8183115,12.4073607],[41.8184254,12.4076182],[41.8185134,12.4078167],[41.8186673,12.4080608],[41.8187432,12.4081815],[41.8187872,12.4082834],[41.8188532,12.4083451],[41.8190451,12.4085114],[41.819195,12.4085891],[41.8193069,12.4086696],[41.8193272,12.4087209],[41.8193442,12.4087548],[41.819349,12.4087974],[41.8193486,12.4088353],[41.8193381,12.408875],[41.8193211,12.4089007],[41.819299,12.40892],[41.8192655,12.408927],[41.8192307,12.40891],[41.8192072,12.4088949],[41.8191538,12.4088241],[41.8191083,12.4087825],[41.8190417,12.4087577],[41.8189632,12.408725],[41.8188939,12.4087002],[41.8188095,12.4086799],[41.8186782,12.4086462],[41.8185496,12.40858],[41.8185048,12.4085692],[41.8184646,12.4085245],[41.8184233,12.4084244],[41.818367,12.4082056],[41.8183039,12.4079576],[41.8182522,12.4077342],[41.8181925,12.4075324],[41.8181443,12.4073245],[41.8181248,12.4071981],[41.8181376,12.4071515]]],inner:[]},{id:1501216326,kind:`bunker`,outer:[[[41.8190509,12.4088137],[41.8190596,12.4088172],[41.819071,12.4088219],[41.8190853,12.408833],[41.8190953,12.4088522],[41.8190992,12.4088773],[41.8190997,12.4089077],[41.8191105,12.4089468],[41.8191079,12.4089865],[41.8190958,12.4090028],[41.8190805,12.4089964],[41.8190636,12.4089842],[41.8190575,12.4089684],[41.8190501,12.4089451],[41.8190483,12.4089328],[41.8190357,12.4089188],[41.8190215,12.4089067],[41.8190081,12.4088934],[41.8189971,12.4088697],[41.8189947,12.4088401],[41.8190011,12.4088024],[41.8190143,12.4087929],[41.8190343,12.4088045],[41.8190509,12.4088137]]],inner:[]},{id:1501216327,kind:`green`,outer:[[[41.8192254,12.4086473],[41.8192036,12.4086415],[41.8191771,12.4086473],[41.8191519,12.4086584],[41.8191336,12.4086829],[41.8191275,12.4087261],[41.8191371,12.4087629],[41.8191571,12.4087863],[41.8191815,12.4088178],[41.8192102,12.4088493],[41.8192315,12.4088703],[41.8192615,12.4088832],[41.819292,12.4088686],[41.8193033,12.4088549],[41.8193146,12.4088341],[41.8193205,12.4088152],[41.8193237,12.4087892],[41.8193172,12.4087507],[41.8192946,12.4087127],[41.8192572,12.408673],[41.8192254,12.4086473]]],inner:[]},{id:1501216330,kind:`fairway`,outer:[[[41.8195495,12.4103784],[41.8195758,12.4103855],[41.8196009,12.4104094],[41.819619,12.4104461],[41.8196312,12.4104882],[41.8196208,12.4106236],[41.8196591,12.4112961],[41.8197165,12.4118612],[41.8197983,12.412508],[41.8198062,12.4125444],[41.8198208,12.4125737],[41.8198557,12.412627],[41.819871,12.4126713],[41.8198843,12.4127245],[41.8198858,12.4127922],[41.8198717,12.4128441],[41.8198489,12.4128752],[41.8198247,12.4128945],[41.8197933,12.4129015],[41.8197573,12.4128921],[41.8197213,12.4128743],[41.8196948,12.4128485],[41.8196639,12.4127998],[41.8196543,12.4127463],[41.8196462,12.4126892],[41.8196191,12.4122698],[41.8195628,12.4119352],[41.8195164,12.4115996],[41.8195024,12.4114318],[41.819495,12.411264],[41.8194896,12.4110936],[41.8194808,12.4109231],[41.8194707,12.4108101],[41.8194651,12.4106936],[41.8194642,12.4104578],[41.8194761,12.4104221],[41.8194966,12.4104022],[41.8195201,12.410381],[41.8195495,12.4103784]]],inner:[]},{id:1501216331,kind:`bunker`,outer:[[[41.8198968,12.4124972],[41.8198921,12.4124733],[41.8198921,12.4124547],[41.819889,12.4124406],[41.8198826,12.4124291],[41.8198715,12.412426],[41.8198625,12.4124344],[41.8198414,12.412453],[41.8198259,12.4124663],[41.8198127,12.4124853],[41.8198087,12.4125211],[41.8198229,12.4125499],[41.8198417,12.4125653],[41.8198621,12.412583],[41.8198885,12.4125888],[41.819907,12.4125839],[41.8199179,12.4125618],[41.8199159,12.4125282],[41.819903,12.4125114],[41.8198968,12.4124972]]],inner:[]},{id:1501216332,kind:`green`,outer:[[[41.8198522,12.4127162],[41.8198625,12.4127631],[41.8198582,12.4127994],[41.819846,12.4128259],[41.8198321,12.4128454],[41.8198156,12.4128591],[41.8197912,12.412864],[41.8197695,12.4128609],[41.8197474,12.4128503],[41.8197243,12.4128388],[41.8197035,12.4128206],[41.8196867,12.4127896],[41.8196762,12.4127516],[41.8196735,12.4127122],[41.8196801,12.4126689],[41.8196989,12.4126383],[41.8197194,12.4126122],[41.8197431,12.4126007],[41.8197734,12.4125954],[41.8197939,12.4126056],[41.819814,12.4126313],[41.8198278,12.4126574],[41.819841,12.4126861],[41.8198522,12.4127162]]],inner:[]},{id:1501216335,kind:`fairway`,outer:[[[41.8201759,12.4146645],[41.8201959,12.4147147],[41.8202151,12.4147742],[41.8202246,12.4148396],[41.820249,12.4149342],[41.8202716,12.4150276],[41.8203038,12.4151466],[41.8203343,12.4152564],[41.8203691,12.4153813],[41.8204108,12.4155202],[41.8204482,12.4155973],[41.82047,12.4156545],[41.8204796,12.415696],[41.8204848,12.4157432],[41.8204761,12.4157934],[41.8204595,12.4158506],[41.8204387,12.4158938],[41.8204065,12.4159184],[41.8203682,12.4159207],[41.820336,12.4159114],[41.8202995,12.4158845],[41.8202799,12.4158436],[41.820259,12.4157835],[41.8202446,12.415707],[41.8202403,12.4156358],[41.8202516,12.4155459],[41.8202751,12.415456],[41.820279,12.4154029],[41.820269,12.4153498],[41.8202385,12.4152938],[41.8201994,12.4152109],[41.8201655,12.4151163],[41.8201402,12.4150182],[41.820108,12.4149003],[41.8200898,12.4148034],[41.8200863,12.4147298],[41.8200872,12.4146773],[41.8201228,12.4146481],[41.8201576,12.4146423],[41.8201759,12.4146645]]],inner:[]},{id:1501216336,kind:`green`,outer:[[[41.8204337,12.4156495],[41.8204102,12.4156349],[41.8203885,12.4156145],[41.8203676,12.4156075],[41.8203358,12.4155987],[41.8203206,12.4156028],[41.8202984,12.4156215],[41.8202841,12.4156437],[41.8202741,12.4156834],[41.8202732,12.4157195],[41.8202828,12.4157592],[41.8202958,12.4158001],[41.820308,12.415838],[41.8203302,12.4158585],[41.8203515,12.4158754],[41.8203759,12.4158754],[41.8203954,12.4158731],[41.8204137,12.4158497],[41.8204411,12.4158129],[41.8204563,12.4157668],[41.8204611,12.4157195],[41.8204507,12.4156705],[41.8204337,12.4156495]]],inner:[]},{id:-16,kind:`bunker`,outer:[[[41.8205494,12.4157888],[41.8206044,12.4158231],[41.820625,12.4159056],[41.8206044,12.4159331],[41.8205631,12.415885],[41.8205356,12.4158369],[41.8205494,12.4157888]]],inner:[]},{id:-17,kind:`fairway`,outer:[[[41.8197037,12.4136988],[41.8195869,12.4136094],[41.8195112,12.4133962],[41.8193531,12.4131006],[41.8192775,12.412805],[41.819195,12.4123994],[41.8191056,12.4119319],[41.8190162,12.411485],[41.8190025,12.4110519],[41.8190506,12.4106738],[41.8190369,12.4102062],[41.8190506,12.4098625],[41.8190094,12.4096425],[41.8190575,12.4094706],[41.8191675,12.4094225],[41.8192087,12.4095188],[41.81925,12.4098281],[41.8192019,12.41011],[41.8192362,12.4107563],[41.8192225,12.4110725],[41.8192981,12.4114919],[41.81936,12.4119388],[41.8194288,12.4122963],[41.8195044,12.4127225],[41.8196075,12.413025],[41.8196969,12.4134031],[41.8197312,12.4136025],[41.8197037,12.4136988]]],inner:[]},{id:-18,kind:`green`,outer:[[[41.81914,12.4094431],[41.8192019,12.4094844],[41.8192225,12.4096425],[41.8192087,12.4097388],[41.8191606,12.4098488],[41.8190781,12.4098075],[41.8190506,12.4097456],[41.8190437,12.4096219],[41.8190712,12.4095394],[41.81914,12.4094431]]],inner:[]},{id:-19,kind:`bunker`,outer:[[[41.8192706,12.4095944],[41.8192981,12.4096356],[41.819305,12.409725],[41.8192844,12.4097938],[41.81925,12.4097594],[41.8192431,12.4096838],[41.8192706,12.4095944]]],inner:[]},{id:-20,kind:`bunker`,outer:[[[41.8192637,12.4098694],[41.8192981,12.4099106],[41.8192981,12.4099588],[41.8192431,12.4099931],[41.8192019,12.4099588],[41.8192156,12.4099037],[41.8192637,12.4098694]]],inner:[]},{id:-21,kind:`bunker`,outer:[[[41.8189062,12.4096081],[41.8189612,12.4096494],[41.8189475,12.4097388],[41.8189062,12.4097938],[41.8188719,12.4097594],[41.8188787,12.4096631],[41.8189062,12.4096081]]],inner:[]},{id:-22,kind:`fairway`,outer:[[[41.8188237,12.4105981],[41.8188719,12.4106944],[41.8188375,12.4109556],[41.8188031,12.4112856],[41.8187962,12.4116294],[41.8188444,12.4118769],[41.8189406,12.4122],[41.8189544,12.41242],[41.8189887,12.4125919],[41.8189681,12.4128119],[41.8188444,12.4128119],[41.8187619,12.4127225],[41.8187481,12.41253],[41.8186794,12.4122138],[41.81859,12.4119869],[41.8185556,12.411705],[41.81859,12.411375],[41.8186244,12.4110656],[41.8186656,12.4107494],[41.8187206,12.410605],[41.8188237,12.4105981]]],inner:[]},{id:-23,kind:`green`,outer:[[[41.8188994,12.4124888],[41.8189612,12.4125575],[41.818975,12.4127225],[41.8189269,12.4127981],[41.8188512,12.4127844],[41.81881,12.4127088],[41.8187962,12.4125644],[41.8188237,12.4124956],[41.8188994,12.4124888]]],inner:[]},{id:-24,kind:`bunker`,outer:[[[41.8189406,12.4123513],[41.8189681,12.4123925],[41.8189612,12.4124819],[41.8189269,12.4125231],[41.8188925,12.4124612],[41.8188994,12.4123856],[41.8189406,12.4123513]]],inner:[]},{id:1502356337,kind:`water`,outer:[[[41.8185687,12.410013],[41.8185986,12.4100454],[41.8186491,12.4100824],[41.8187053,12.4101147],[41.818734,12.4101394],[41.8187513,12.4101856],[41.8187593,12.4102826],[41.818757,12.4103473],[41.8187547,12.4104305],[41.8187421,12.4105029],[41.8187168,12.4105522],[41.8186824,12.4106],[41.8186445,12.4106216],[41.8186009,12.410637],[41.8185653,12.4106216],[41.8185595,12.4105738],[41.8185653,12.4105291],[41.8185653,12.410469],[41.818571,12.4103797],[41.8185745,12.4103242],[41.8185676,12.4102595],[41.8185274,12.4102179],[41.8184872,12.4101856],[41.8184321,12.4101733],[41.8183793,12.4101548],[41.8183402,12.4101378],[41.8183184,12.4100947],[41.8182909,12.4100238],[41.8182518,12.4099514],[41.8182404,12.4099006],[41.81823,12.4098066],[41.8182185,12.4097758],[41.8182162,12.4096988],[41.8182438,12.4096633],[41.8183001,12.4096495],[41.8183414,12.4096757],[41.8183885,12.4097188],[41.8184241,12.409765],[41.8184298,12.4098205],[41.8184516,12.4098698],[41.8185102,12.4099483],[41.8185687,12.410013]]],inner:[]},{id:1502356338,kind:`green`,outer:[[[41.8178748,12.4075786],[41.8178358,12.4075648],[41.8178151,12.4075401],[41.8178036,12.4074908],[41.8178036,12.4074585],[41.8178048,12.4074354],[41.8178289,12.4073922],[41.8178587,12.4073676],[41.8178874,12.4073537],[41.8179196,12.4073583],[41.8179471,12.4073799],[41.8179575,12.4074169],[41.8179632,12.4074477],[41.8179621,12.4074924],[41.8179586,12.4075309],[41.8179403,12.4075601],[41.8179116,12.4075771],[41.8178748,12.4075786]]],inner:[]},{id:1502356340,kind:`bunker`,outer:[[[41.8180711,12.4075432],[41.8180677,12.4075632],[41.8180677,12.4075794],[41.8180694,12.4075987],[41.8180637,12.407631],[41.8180488,12.4076441],[41.8180235,12.4076426],[41.8180091,12.4076356],[41.8179971,12.4076017],[41.8179954,12.4075817],[41.8179942,12.4075424],[41.8179977,12.4075186],[41.8180091,12.4074939],[41.8180149,12.4074793],[41.8180333,12.4074685],[41.8180459,12.4074654],[41.8180614,12.4074708],[41.8180694,12.4074893],[41.8180711,12.4075124],[41.8180711,12.4075432]]],inner:[]},{id:-29,kind:`fairway`,outer:[[[41.8181294,12.4095531],[41.8181706,12.4095325],[41.8181981,12.4094706],[41.8182119,12.40934],[41.8181981,12.4090719],[41.8181775,12.4089412],[41.8181431,12.4088313],[41.8181362,12.408735],[41.8181637,12.4084944],[41.8181225,12.4081644],[41.8180125,12.4078206],[41.817985,12.4076213],[41.8179712,12.4074563],[41.8179162,12.4073256],[41.8178131,12.4073325],[41.8177856,12.4074356],[41.8178131,12.4077038],[41.8178475,12.40802],[41.8178819,12.40846],[41.8179644,12.4087694],[41.8179712,12.4089275],[41.8179712,12.4091956],[41.8179919,12.4093538],[41.8180262,12.40945],[41.8180812,12.4095325],[41.8181294,12.4095531]]],inner:[]},{id:1502356336,kind:`water`,outer:[[[41.8176798,12.4089248],[41.8176454,12.408857],[41.8175696,12.4087877],[41.8174927,12.4087938],[41.8174261,12.4088077],[41.8173745,12.408857],[41.8173239,12.4089294],[41.8172998,12.4090341],[41.8172573,12.4090911],[41.8172275,12.4091882],[41.8172195,12.4093114],[41.8172206,12.4093823],[41.8172206,12.4094393],[41.8172206,12.4095148],[41.8172206,12.4096165],[41.817208,12.4097104],[41.817177,12.4098321],[41.8171356,12.4099184],[41.8170874,12.4100047],[41.8170553,12.4100971],[41.8170553,12.4101911],[41.817092,12.4102604],[41.8171379,12.410282],[41.817185,12.4102758],[41.8172309,12.4102265],[41.8172826,12.4101618],[41.8173331,12.4101495],[41.8173859,12.4100863],[41.8173825,12.4100062],[41.8173503,12.4099307],[41.8173102,12.4098799],[41.8173021,12.4098013],[41.8173021,12.4096858],[41.8173033,12.4096118],[41.8173297,12.4094886],[41.8173549,12.409427],[41.8173756,12.4093407],[41.8174112,12.4092452],[41.8174663,12.4091543],[41.8175432,12.4090988],[41.817619,12.4090603],[41.817689,12.4090757],[41.8177189,12.4090511],[41.81772,12.4089864],[41.817704,12.408954],[41.8176798,12.4089248]]],inner:[]},{id:1502356341,kind:`green`,outer:[[[41.8170026,12.410597],[41.8169821,12.410562],[41.8169634,12.4105492],[41.8169364,12.4105416],[41.8169151,12.4105398],[41.8168855,12.4105544],[41.8168694,12.4105708],[41.8168581,12.4105976],[41.8168542,12.4106385],[41.8168577,12.4106753],[41.8168677,12.4106945],[41.8168777,12.4107091],[41.8168908,12.4107138],[41.8169051,12.410719],[41.8169203,12.4107231],[41.8169347,12.4107231],[41.8169538,12.4107173],[41.8169691,12.410705],[41.8169886,12.4106922],[41.8170017,12.4106805],[41.817013,12.4106478],[41.8170147,12.4106245],[41.8170121,12.4106146],[41.8170026,12.410597]]],inner:[]},{id:1502356342,kind:`bunker`,outer:[[[41.816916,12.4103256],[41.8169086,12.4103005],[41.8169003,12.4102882],[41.8168842,12.4102871],[41.8168751,12.4103034],[41.8168738,12.4103244],[41.8168559,12.4103402],[41.8168425,12.4103501],[41.8168233,12.4103688],[41.8168151,12.410391],[41.8168216,12.4104167],[41.8168307,12.4104423],[41.8168459,12.4104616],[41.8168673,12.4104674],[41.8168864,12.4104599],[41.816899,12.4104342],[41.816909,12.4104108],[41.8169234,12.4104102],[41.8169373,12.4104278],[41.8169569,12.4104342],[41.8169747,12.4104272],[41.8169943,12.4104067],[41.8170113,12.4103927],[41.8170156,12.4103682],[41.8169991,12.4103396],[41.8169765,12.4103291],[41.8169582,12.4103338],[41.8169412,12.4103454],[41.816926,12.4103472],[41.8169221,12.410339],[41.816916,12.4103256]]],inner:[]},{id:1502356343,kind:`bunker`,outer:[[[41.8170691,12.4107132],[41.8170717,12.410684],[41.8170743,12.4106613],[41.8170743,12.4106391],[41.8170796,12.4106227],[41.8171018,12.4106111],[41.8171213,12.4106251],[41.8171353,12.4106437],[41.8171379,12.4106805],[41.8171287,12.4107091],[41.8171165,12.4107313],[41.8171048,12.4107406],[41.8170835,12.4107424],[41.8170704,12.4107296],[41.8170691,12.4107132]]],inner:[]},{id:1502356344,kind:`bunker`,outer:[[[41.8170826,12.4107745],[41.8170648,12.4107617],[41.8170487,12.4107733],[41.8170439,12.4107868],[41.8170491,12.4108101],[41.8170622,12.4108241],[41.8170796,12.4108241],[41.8170917,12.4108084],[41.8170922,12.4107891],[41.8170826,12.4107745]]],inner:[]},{id:1502356346,kind:`fairway`,outer:[[[41.8177236,12.4092171],[41.8177487,12.4092578],[41.8177586,12.4093198],[41.8177625,12.4093967],[41.8177619,12.4094914],[41.8177533,12.4095737],[41.8177348,12.4096631],[41.8177315,12.409733],[41.8177236,12.4097931],[41.8177144,12.4098586],[41.817688,12.409917],[41.8176682,12.4099542],[41.8176254,12.4099683],[41.8175851,12.4099763],[41.817533,12.4099736],[41.8174994,12.4099524],[41.817448,12.409932],[41.817419,12.4098913],[41.8173932,12.4098498],[41.8173787,12.4097728],[41.8173801,12.4097029],[41.8173893,12.409602],[41.8174058,12.4095233],[41.8174242,12.4094427],[41.8174407,12.4093454],[41.817477,12.4092755],[41.8175225,12.4092242],[41.8175693,12.4091977],[41.817632,12.4091747],[41.8176722,12.4091773],[41.8177236,12.4092171]]],inner:[]},{id:1502356347,kind:`fairway`,outer:[[[41.8171359,12.410423],[41.8170915,12.4104429],[41.8170367,12.4104697],[41.8169906,12.4104919],[41.8169349,12.4105048],[41.8168845,12.4105223],[41.8168496,12.410562],[41.8168114,12.4106063],[41.8168079,12.4107009],[41.8168366,12.4107534],[41.8168775,12.410799],[41.8169488,12.4107873],[41.8169906,12.4107745],[41.8170254,12.4107172],[41.8170376,12.4106846],[41.8170393,12.4106484],[41.8170585,12.4106192],[41.8171029,12.4105865],[41.8171551,12.4105561],[41.8171864,12.4105211],[41.8172229,12.4104709],[41.8172038,12.4104195],[41.8171672,12.4104067],[41.8171359,12.410423]]],inner:[]},{id:-2001,kind:`bunker`,inner:[],outer:[[[41.8172837,12.4056619],[41.8173044,12.4056825],[41.8173112,12.4057306],[41.8173044,12.4057788],[41.8172837,12.4058063],[41.8172562,12.4057994],[41.8172356,12.405765],[41.8172287,12.4057237],[41.8172425,12.4056756],[41.8172837,12.4056619]]]},{id:-5001,kind:`bunker`,inner:[],outer:[[[41.8202331,12.415775],[41.8202537,12.4158094],[41.8202537,12.4158575],[41.8202331,12.4159194],[41.8202056,12.4159606],[41.8201781,12.41594],[41.8201781,12.415885],[41.8201987,12.4158438],[41.8201987,12.4157956],[41.8202331,12.415775]]]},{id:-5002,kind:`bunker`,inner:[],outer:[[[41.8201506,12.4155481],[41.8201781,12.4155688],[41.820185,12.4156169],[41.820185,12.4156719],[41.8201712,12.4157131],[41.8201369,12.4156856],[41.8201162,12.4156237],[41.8201162,12.4155756],[41.8201506,12.4155481]]]},{id:-8001,kind:`bunker`,inner:[],outer:[[[41.8177787,12.4076006],[41.8177994,12.4076213],[41.8178062,12.4076625],[41.8177994,12.4077106],[41.8177787,12.407745],[41.8177512,12.407745],[41.8177306,12.4077106],[41.8177306,12.4076556],[41.8177444,12.4076144],[41.8177787,12.4076006]]]}],holes:[{nine:`rosso`,n:1,par:4,lengths:{gialli:343,rossi:287,blu:285,verdi:259},siFirst:7,siSecond:8,rise:0,tees:[[[41.816508,12.41066],[41.8165012,12.4106554],[41.8164958,12.4106449],[41.8164923,12.4106289],[41.8164905,12.410608],[41.8164908,12.410583],[41.816493,12.4105549],[41.816497,12.4105248],[41.8165027,12.4104938],[41.81651,12.4104631],[41.8165184,12.4104339],[41.8165277,12.4104073],[41.8165375,12.4103843],[41.8165475,12.4103659],[41.8165572,12.4103527],[41.8165663,12.4103452],[41.8165745,12.4103438],[41.8165813,12.4103484],[41.8165867,12.4103589],[41.8165902,12.4103749],[41.816592,12.4103958],[41.8165917,12.4104207],[41.8165895,12.4104488],[41.8165855,12.410479],[41.8165797,12.41051],[41.8165725,12.4105407],[41.8165641,12.4105699],[41.8165548,12.4105964],[41.816545,12.4106194],[41.816535,12.4106378],[41.8165253,12.4106511],[41.8165162,12.4106585],[41.816508,12.41066]],[[41.8165825,12.4101513],[41.8165747,12.4101483],[41.8165678,12.4101429],[41.8165619,12.4101351],[41.8165574,12.4101253],[41.8165543,12.4101138],[41.8165529,12.4101012],[41.8165531,12.4100878],[41.816555,12.4100743],[41.8165585,12.410061],[41.8165634,12.4100486],[41.8165696,12.4100374],[41.8165768,12.4100281],[41.8165848,12.4100208],[41.8165932,12.4100158],[41.8166017,12.4100135],[41.81661,12.4100138],[41.8166178,12.4100167],[41.8166247,12.4100221],[41.8166306,12.4100299],[41.8166351,12.4100397],[41.8166382,12.4100512],[41.8166396,12.4100638],[41.8166394,12.4100772],[41.8166375,12.4100908],[41.816634,12.410104],[41.8166291,12.4101164],[41.8166229,12.4101276],[41.8166157,12.4101369],[41.8166077,12.4101442],[41.8165993,12.4101492],[41.8165908,12.4101515],[41.8165825,12.4101513]],[[41.8166705,12.4098694],[41.8166627,12.4098663],[41.8166559,12.4098605],[41.8166501,12.409852],[41.8166458,12.4098414],[41.8166429,12.4098289],[41.8166417,12.4098151],[41.8166422,12.4098004],[41.8166444,12.4097855],[41.8166481,12.4097709],[41.8166533,12.4097572],[41.8166597,12.4097449],[41.8166672,12.4097344],[41.8166753,12.4097263],[41.8166838,12.4097207],[41.8166924,12.409718],[41.8167007,12.4097181],[41.8167085,12.4097212],[41.8167154,12.409727],[41.8167211,12.4097355],[41.8167255,12.4097461],[41.8167283,12.4097586],[41.8167295,12.4097724],[41.816729,12.4097871],[41.8167269,12.409802],[41.8167231,12.4098166],[41.8167179,12.4098303],[41.8167115,12.4098426],[41.8167041,12.4098531],[41.816696,12.4098612],[41.8166874,12.4098668],[41.8166788,12.4098695],[41.8166705,12.4098694]]],trees:[[41.8170981,12.4064456],[41.817072,12.4065763],[41.8170459,12.4067069],[41.8170198,12.4068375],[41.8169936,12.4069681],[41.8169675,12.4070988],[41.8169414,12.4072294],[41.8169152,12.40736],[41.8168891,12.4074906],[41.816863,12.4076213],[41.8168369,12.4077519],[41.8168107,12.4078825],[41.8167846,12.4080131],[41.8167585,12.4081438],[41.8167324,12.4082744],[41.8167062,12.408405],[41.8166801,12.4085356],[41.816654,12.4086663],[41.8166279,12.4087969],[41.8166017,12.4089275],[41.8165825,12.4090444],[41.816566,12.4091406],[41.8165495,12.4092369],[41.816533,12.4093331],[41.8165165,12.4094294],[41.8165,12.4095256],[41.8164835,12.4096219],[41.816467,12.4097181],[41.8164505,12.4098144],[41.816434,12.4099106],[41.8164175,12.4100069],[41.816401,12.4101031],[41.8163845,12.4101994],[41.816368,12.4102956],[41.8163515,12.4103919],[41.816335,12.4104881],[41.8163185,12.4105844],[41.816302,12.4106806],[41.8168575,12.40945],[41.8168389,12.4095737],[41.8168204,12.4096975],[41.8168018,12.4098213],[41.8167832,12.409945],[41.8167647,12.4100688],[41.8167461,12.4101925],[41.8167276,12.4103163],[41.816709,12.41044],[41.8166904,12.4105637],[41.8166719,12.4106875],[41.8174694,12.4065556],[41.8174721,12.4065969],[41.8174749,12.4066381],[41.8174776,12.4066794],[41.8174804,12.4067206],[41.8174831,12.4067619],[41.8175106,12.4069613],[41.8174872,12.4071125],[41.8174639,12.4072638],[41.8174405,12.407415],[41.8174171,12.4075663],[41.8173937,12.4077175],[41.8173704,12.4078688],[41.817347,12.40802],[41.8173236,12.4081713],[41.8173002,12.4083225],[41.8172769,12.4084738],[41.8172535,12.408625],[41.8172301,12.4087763],[41.8174075,12.4064044],[41.817325,12.4064044],[41.8172425,12.4064044],[41.81716,12.4064044],[41.8170225,12.4071881],[41.8170087,12.4072569],[41.816995,12.4073256],[41.8169812,12.4073944],[41.8169675,12.4074631],[41.8169675,12.4064456],[41.8169393,12.4065831],[41.8169111,12.4067206],[41.8168829,12.4068581],[41.8168547,12.4069956],[41.8168266,12.4071331],[41.8167984,12.4072706],[41.8167702,12.4074081],[41.816742,12.4075456],[41.8167138,12.4076831],[41.8166856,12.4078206],[41.8166574,12.4079581],[41.8166292,12.4080956],[41.8166011,12.4082331],[41.8165729,12.4083706],[41.8165447,12.4085081],[41.8165344,12.4085769],[41.8165082,12.4087281],[41.8164821,12.4088794],[41.816456,12.4090306],[41.8164299,12.4091819],[41.8164037,12.4093331],[41.8163776,12.4094844],[41.8163515,12.4096356],[41.8163254,12.4097869],[41.8162993,12.4099381],[41.8162731,12.4100894],[41.816247,12.4102406],[41.8168437,12.4075388],[41.8168217,12.4076487],[41.8167997,12.4077588],[41.8167777,12.4078688],[41.8167557,12.4079787],[41.8167337,12.4080888],[41.8167117,12.4081988],[41.8166897,12.4083087],[41.8166677,12.4084188],[41.8166457,12.4085288],[41.8166237,12.4086387],[41.8166017,12.4087488],[41.8165797,12.4088588],[41.8173387,12.4079719],[41.8173119,12.4081231],[41.8172851,12.4082744],[41.8172583,12.4084256],[41.8172315,12.4085769],[41.8172047,12.4087281],[41.8171779,12.4088794],[41.8171511,12.4090306]],paths:[[[41.81749,12.4041562],[41.8173112,12.4049813],[41.8171875,12.4056],[41.8170637,12.4061913],[41.8169606,12.4067206],[41.8168506,12.4072569],[41.8167337,12.4077863],[41.8166169,12.4083569],[41.8165137,12.4089756],[41.8164244,12.4095944],[41.816335,12.410275],[41.8162731,12.4108319]],[[41.8163419,12.4102613],[41.816445,12.4102406],[41.8165275,12.4102269],[41.8165756,12.4102269],[41.816665,12.4102613],[41.81672,12.4102888]]],ditches:[],line:[[41.8165471,12.4104977],[41.8171258,12.4078388],[41.8173049,12.4066926]],green:1501216315,near:[1501216314,1501216316,1501216317,1502356337],grassHollow:[[41.8166169,12.4096288],[41.8165962,12.4095944],[41.8166169,12.4095256],[41.8166581,12.4094844],[41.8167131,12.4094706],[41.816775,12.4094363],[41.8168437,12.4094225],[41.816885,12.4094363],[41.816885,12.4094844],[41.8168162,12.4095188],[41.8167544,12.4095669],[41.8166856,12.4096012],[41.8166169,12.4096288]],hollows:[[[41.8166169,12.4096288],[41.8165962,12.4095944],[41.8166169,12.4095256],[41.8166581,12.4094844],[41.8167131,12.4094706],[41.816775,12.4094363],[41.8168437,12.4094225],[41.816885,12.4094363],[41.816885,12.4094844],[41.8168162,12.4095188],[41.8167544,12.4095669],[41.8166856,12.4096012],[41.8166169,12.4096288]],[[41.8171561,12.4085631],[41.8171484,12.4085597],[41.8171417,12.4085522],[41.8171362,12.4085409],[41.8171321,12.4085262],[41.8171297,12.4085088],[41.8171289,12.4084891],[41.8171299,12.4084681],[41.8171325,12.4084465],[41.8171367,12.4084252],[41.8171424,12.4084049],[41.8171492,12.4083865],[41.817157,12.4083707],[41.8171655,12.408358],[41.8171742,12.408349],[41.817183,12.408344],[41.8171913,12.4083431],[41.8171991,12.4083465],[41.8172058,12.408354],[41.8172113,12.4083653],[41.8172154,12.40838],[41.8172178,12.4083975],[41.8172186,12.4084171],[41.8172176,12.4084381],[41.817215,12.4084597],[41.8172108,12.4084811],[41.8172051,12.4085013],[41.8171983,12.4085197],[41.8171905,12.4085356],[41.817182,12.4085483],[41.8171733,12.4085573],[41.8171645,12.4085623],[41.8171561,12.4085631]]],swale:[[41.8168506,12.4083225],[41.8170019,12.4084875],[41.8171325,12.4085425]],seen:[[[41.8164899,12.4103671],15,`cipresso`],[[41.8164993,12.4102912],16,`cipresso`],[[41.8165184,12.4102161],16,`cipresso`],[[41.8165344,12.4102276],17,`cipresso`],[[41.8165692,12.4101576],15,`cipresso`],[[41.8166023,12.4098834],13,`cipresso`],[[41.8166342,12.4097188],13,`cipresso`],[[41.8166664,12.4095791],12,`cipresso`],[[41.8167015,12.4094282],12,`cipresso`],[[41.8167428,12.4101604],12,`leccio`],[[41.8167589,12.4102034],13,`leccio`],[[41.816803,12.4102037],12,`leccio`],[[41.8167951,12.4102759],11,`leccio`],[[41.8167952,12.4100198],10,`leccio`],[[41.8169479,12.4075368],15,`cipresso`],[[41.8173839,12.4076161],10,`leccio`],[[41.8174222,12.4075326],16,`abete`],[[41.8174607,12.4075285],15,`abete`],[[41.8173771,12.4078902],14,`pino`],[[41.8173641,12.4079774],12,`pino`],[[41.8174112,12.4077106],12,`cipresso`],[[41.8174342,12.4078944],15,`abete`],[[41.8174204,12.4080001],16,`cipresso`],[[41.8174215,12.4080324],15,`cipresso`],[[41.8173008,12.4080955],3,`canne`],[[41.817029,12.4070274],14,`cipresso`],[[41.8170426,12.4069984],16,`cipresso`],[[41.8170509,12.4069713],17,`cipresso`],[[41.817032,12.4066815],10,`leccio`],[[41.817104,12.4066805],19,`cipresso`],[[41.8171279,12.4066415],18,`cipresso`],[[41.8171611,12.4066391],12,`cipresso`],[[41.8172094,12.4067592],16,`cipresso`],[[41.8174358,12.4071896],16,`cipresso`],[[41.8174376,12.4072173],17,`cipresso`],[[41.8174604,12.4071918],15,`cipresso`],[[41.8174569,12.4072435],19,`cipresso`],[[41.8174672,12.4072647],20,`cipresso`],[[41.8175609,12.4071147],12,`cipresso`],[[41.8175666,12.4071481],13,`cipresso`],[[41.8172336,12.4064101],14,`leccio`],[[41.8172574,12.4063029],17,`leccio`],[[41.8172753,12.4063647],15,`leccio`],[[41.8172994,12.4063068],18,`leccio`],[[41.8173119,12.4064175],16,`leccio`],[[41.8173412,12.4063127],17,`leccio`],[[41.8173558,12.4063761],14,`leccio`],[[41.8173829,12.4063205],18,`leccio`],[[41.8173896,12.4064321],15,`leccio`]],net:[[41.8165753,12.4099282],[41.8166259,12.4096929],[41.8166843,12.4094364],[41.8167437,12.4091812]]},{nine:`rosso`,n:2,par:3,lengths:{gialli:126,rossi:108,blu:105,verdi:90},siFirst:15,siSecond:16,rise:0,tees:[[[41.8177126,12.4070781],[41.8177052,12.4070775],[41.8176974,12.4070732],[41.8176896,12.4070653],[41.8176821,12.4070543],[41.817675,12.4070405],[41.8176688,12.4070244],[41.8176637,12.4070067],[41.8176598,12.4069881],[41.8176573,12.4069692],[41.8176563,12.4069508],[41.8176569,12.4069336],[41.8176589,12.4069182],[41.8176624,12.4069053],[41.8176672,12.4068953],[41.8176731,12.4068887],[41.8176799,12.4068856],[41.8176873,12.4068863],[41.8176951,12.4068906],[41.8177029,12.4068984],[41.8177104,12.4069094],[41.8177175,12.4069233],[41.8177237,12.4069393],[41.8177288,12.406957],[41.8177327,12.4069757],[41.8177352,12.4069946],[41.8177362,12.407013],[41.8177356,12.4070302],[41.8177336,12.4070456],[41.8177301,12.4070585],[41.8177253,12.4070684],[41.8177194,12.4070751],[41.8177126,12.4070781]],[[41.8176645,12.406865],[41.8176569,12.4068644],[41.817649,12.4068601],[41.8176411,12.4068523],[41.8176334,12.4068413],[41.8176263,12.4068275],[41.8176201,12.4068114],[41.8176149,12.4067937],[41.817611,12.4067751],[41.8176085,12.4067562],[41.8176076,12.4067377],[41.8176082,12.4067205],[41.8176103,12.4067052],[41.8176139,12.4066922],[41.8176188,12.4066822],[41.8176248,12.4066756],[41.8176318,12.4066725],[41.8176393,12.4066731],[41.8176472,12.4066774],[41.8176551,12.4066852],[41.8176628,12.4066962],[41.8176699,12.40671],[41.8176762,12.4067261],[41.8176813,12.4067438],[41.8176852,12.4067624],[41.8176877,12.4067813],[41.8176887,12.4067998],[41.8176881,12.406817],[41.8176859,12.4068323],[41.8176824,12.4068453],[41.8176774,12.4068553],[41.8176714,12.4068619],[41.8176645,12.406865]]],trees:[[41.8175587,12.4055244],[41.817578,12.4056069],[41.8175972,12.4056894],[41.8176165,12.4057719],[41.8176357,12.4058544],[41.817655,12.4059369],[41.8176742,12.4060194],[41.8176935,12.4061019],[41.8177127,12.4061844],[41.817732,12.4062669],[41.8177512,12.4063494],[41.8177705,12.4064319],[41.8177994,12.4064594],[41.8178145,12.4065488],[41.8178296,12.4066381],[41.8178447,12.4067275],[41.8178599,12.4068169],[41.817875,12.4069063],[41.8178901,12.4069956],[41.8179052,12.407085],[41.8179204,12.4071744],[41.8174762,12.4054763],[41.8174212,12.4054694],[41.8173662,12.4054625],[41.8173112,12.4054556],[41.8172562,12.4054487],[41.81727,12.4055175],[41.8172562,12.4055725],[41.8172425,12.4056275],[41.8172287,12.4056825],[41.817215,12.4057375],[41.8172356,12.4059781],[41.8172494,12.40604],[41.8172631,12.4061019],[41.8172769,12.4061638],[41.8172906,12.4062256],[41.8173044,12.4062875],[41.8173181,12.4063494],[41.8173594,12.4063906],[41.8173676,12.4064388],[41.8173759,12.4064869],[41.8173841,12.406535],[41.8173924,12.4065831],[41.8174006,12.4066313],[41.8174089,12.4066794],[41.8174969,12.4067344],[41.8175106,12.4067963],[41.8175244,12.4068581],[41.8175381,12.40692],[41.8175519,12.4069819],[41.8175656,12.4070437]],paths:[[[41.81749,12.4041562],[41.8173112,12.4049813],[41.8171875,12.4056],[41.8170637,12.4061913],[41.8169606,12.4067206],[41.8168506,12.4072569],[41.8167337,12.4077863],[41.8166169,12.4083569],[41.8165137,12.4089756],[41.8164244,12.4095944],[41.816335,12.410275],[41.8162731,12.4108319]],[[41.8163419,12.4102613],[41.816445,12.4102406],[41.8165275,12.4102269],[41.8165756,12.4102269],[41.816665,12.4102613],[41.81672,12.4102888]]],ditches:[],line:[[41.8176882,12.4069839],[41.8174196,12.4056945]],green:1501216322,near:[1501216320,1501216321,-2001],cypresses:[],seen:[[[41.8175721,12.4069794],15,`leccio`],[[41.8174919,12.4069011],14,`leccio`],[[41.8174762,12.4067423],12,`cipresso`],[[41.8174983,12.4067333],14,`cipresso`],[[41.8174968,12.4066898],15.5,`cipresso`],[[41.8175012,12.4066712],14,`cipresso`],[[41.817453,12.4065267],11,`abete`],[[41.8174621,12.406492],11,`leccio`],[[41.8174575,12.4064271],11,`leccio`],[[41.8174311,12.4063236],9,`leccio`],[[41.8174064,12.4063956],12,`leccio`],[[41.8176411,12.4063661],18,`abete`],[[41.817659,12.4063153],14,`cipresso`],[[41.8176982,12.4064578],14,`abete`],[[41.8177233,12.4065308],13,`leccio`],[[41.817721,12.4066273],14,`abete`],[[41.817735,12.4067987],15,`abete`],[[41.817764,12.4067573],16,`abete`],[[41.8177656,12.4066099],13,`leccio`],[[41.8173172,12.4058167],12,`cipresso`],[[41.8172458,12.4057729],10,`leccio`],[[41.8172532,12.4057253],10,`leccio`],[[41.8172431,12.4058326],11,`leccio`],[[41.8173043,12.4056013],6,`leccio`],[[41.8173278,12.4055776],6,`leccio`],[[41.8173337,12.4054371],7,`cipresso`],[[41.8173188,12.4054929],14,`eucalipto`],[[41.8173612,12.40549],19,`eucalipto`],[[41.817399,12.405504],18,`eucalipto`],[[41.817433,12.405509],23,`eucalipto`],[[41.8174579,12.4054568],20,`eucalipto`],[[41.8174863,12.4055147],22,`eucalipto`],[[41.8175198,12.4054895],21,`eucalipto`],[[41.8175484,12.4055509],25,`eucalipto`],[[41.8175795,12.4055783],20,`eucalipto`],[[41.8176027,12.4056798],24,`eucalipto`],[[41.8176254,12.4057226],22,`eucalipto`],[[41.8175792,12.4058092],14,`cipresso`],[[41.8175853,12.4059825],16,`cipresso`],[[41.8175995,12.4059624],15,`cipresso`],[[41.8175926,12.4058612],8,`leccio`]],reeds:[[41.8173706,12.4055428],[41.8174162,12.4055489],[41.81746,12.4055535],[41.8175028,12.4055621],[41.8175436,12.4055989],[41.8175795,12.4056511]],mounds:[[[41.8176718,12.4066044],.95,7],[[41.8176928,12.4066872],.7,6],[[41.8175206,12.4066693],.75,7],[[41.8175415,12.4067512],.6,6]],board:[41.8175232,12.4067994],stake:[41.8174754,12.4061045]},{nine:`rosso`,n:3,par:4,lengths:{gialli:313,rossi:278,blu:284,verdi:273},siFirst:17,siSecond:18,rise:0,tees:[[[41.8177836,12.4061225],[41.8177758,12.4061219],[41.8177664,12.4061156],[41.8177555,12.4061037],[41.8177438,12.4060867],[41.8177315,12.4060653],[41.8177191,12.4060402],[41.8177072,12.4060126],[41.8176962,12.4059833],[41.8176866,12.4059535],[41.8176786,12.4059245],[41.8176726,12.4058972],[41.8176689,12.4058728],[41.8176675,12.4058522],[41.8176686,12.4058361],[41.817672,12.4058253],[41.8176777,12.40582],[41.8176854,12.4058206],[41.8176949,12.4058269],[41.8177057,12.4058388],[41.8177175,12.4058558],[41.8177298,12.4058772],[41.8177421,12.4059023],[41.817754,12.4059299],[41.817765,12.4059592],[41.8177747,12.405989],[41.8177826,12.406018],[41.8177886,12.4060453],[41.8177924,12.4060697],[41.8177937,12.4060903],[41.8177927,12.4061064],[41.8177893,12.4061172],[41.8177836,12.4061225]],[[41.8179046,12.4064663],[41.817897,12.4064662],[41.8178881,12.4064614],[41.8178782,12.4064521],[41.8178676,12.4064385],[41.8178567,12.4064213],[41.8178461,12.406401],[41.817836,12.4063784],[41.8178269,12.4063545],[41.8178191,12.4063302],[41.8178129,12.4063063],[41.8178086,12.4062838],[41.8178063,12.4062635],[41.8178061,12.4062463],[41.8178081,12.4062328],[41.8178121,12.4062235],[41.8178179,12.4062188],[41.8178255,12.4062188],[41.8178344,12.4062236],[41.8178443,12.4062329],[41.8178549,12.4062465],[41.8178658,12.4062637],[41.8178764,12.406284],[41.8178865,12.4063066],[41.8178956,12.4063305],[41.8179034,12.4063548],[41.8179096,12.4063787],[41.8179139,12.4064012],[41.8179162,12.4064215],[41.8179164,12.4064387],[41.8179144,12.4064522],[41.8179104,12.4064615],[41.8179046,12.4064663]]],trees:[[41.817875,12.4056344],[41.8179142,12.4057306],[41.8179534,12.4058269],[41.8179926,12.4059231],[41.8180317,12.4060194],[41.8180709,12.4061156],[41.8181101,12.4062119],[41.8181493,12.4063081],[41.8181885,12.4064044],[41.8182277,12.4065006],[41.8182669,12.4065969],[41.8183061,12.4066931],[41.8183453,12.4067894],[41.8183844,12.4068856],[41.8184236,12.4069819],[41.8184628,12.4070781],[41.818502,12.4071744],[41.8185412,12.4072706],[41.8185804,12.4073669],[41.8186196,12.4074631],[41.8186587,12.4075594],[41.8186979,12.4076556],[41.8186244,12.4076213],[41.8186656,12.4077038],[41.8187069,12.4077863],[41.8187481,12.4078688],[41.8187894,12.4079512],[41.8188306,12.4080338],[41.8188719,12.4081163],[41.8189131,12.4081988],[41.8189544,12.4082812],[41.8189956,12.4083638],[41.8191537,12.4084394],[41.8192225,12.4084738],[41.8192912,12.4085081],[41.81936,12.4085425],[41.8194288,12.4085769],[41.8194975,12.4086112],[41.8195662,12.4086456],[41.8194562,12.4085219],[41.8194631,12.4086112],[41.81947,12.4087006],[41.8194769,12.40879],[41.8194837,12.4088794],[41.8194906,12.4089687],[41.8194975,12.4090581],[41.8195044,12.4091475],[41.8195112,12.4092369],[41.8192225,12.4090788],[41.8191537,12.4090788],[41.819085,12.4090788],[41.8190162,12.4090788],[41.8189475,12.4090788],[41.8188787,12.4090788],[41.8178269,12.4068031],[41.8178475,12.406865],[41.8178681,12.4069269],[41.8178887,12.4069888],[41.8179094,12.4070506],[41.81793,12.4071125],[41.8179506,12.4071744],[41.8179712,12.4072363],[41.8179919,12.4072981],[41.8180125,12.40736],[41.8177856,12.4056825],[41.8178234,12.4057788],[41.8178612,12.405875],[41.8178991,12.4059713],[41.8179369,12.4060675],[41.8179747,12.4061638],[41.8180125,12.40626],[41.8180503,12.4063562],[41.8180881,12.4064525],[41.8181259,12.4065488],[41.8181637,12.406645],[41.8182016,12.4067413],[41.8182394,12.4068375],[41.8182772,12.4069338],[41.818315,12.40703],[41.8183528,12.4071263],[41.8183906,12.4072225],[41.8184284,12.4073187],[41.8184663,12.407415],[41.8185041,12.4075113],[41.8185419,12.4076075],[41.8185797,12.4077038],[41.8186175,12.4078],[41.8186553,12.4078963],[41.8176344,12.4059438],[41.8176653,12.40604],[41.8176962,12.4061363],[41.8177272,12.4062325],[41.8177581,12.4063288],[41.8177891,12.406425],[41.81782,12.4065213],[41.8178509,12.4066175],[41.8178819,12.4067137],[41.8179128,12.40681],[41.8179437,12.4069063],[41.8178887,12.4068238],[41.8179162,12.4068925],[41.8179437,12.4069613],[41.8179712,12.40703],[41.8179987,12.4070988],[41.8180262,12.4071675],[41.8181294,12.4077313],[41.8181775,12.4078894],[41.8182256,12.4080475],[41.8182737,12.4082056],[41.8183219,12.4083638],[41.81837,12.4085219],[41.8184181,12.40868],[41.8189406,12.4083156],[41.8190094,12.40835],[41.8190781,12.4083844],[41.8191469,12.4084188],[41.8192156,12.4084531],[41.8193944,12.4086456],[41.8194012,12.4087213],[41.8194081,12.4087969],[41.819415,12.4088725],[41.8194219,12.4089481],[41.8194288,12.4090238],[41.8189062,12.4090031],[41.818865,12.4089687],[41.8188237,12.4089344],[41.8187825,12.4089],[41.8187412,12.4088656],[41.8185006,12.40879],[41.818535,12.4088931],[41.8185694,12.4089963],[41.8186037,12.4090994],[41.8186381,12.4092025],[41.8186725,12.4093056],[41.8187069,12.4094088]],paths:[],ditches:[[[41.81782,12.4057375],[41.818095,12.4065281],[41.8184525,12.4074219],[41.8187619,12.4080406],[41.8189475,12.4083363],[41.8192844,12.4085013],[41.8194769,12.4087213]]],line:[[41.8177306,12.4059713],[41.8181775,12.40725],[41.818425,12.4079787],[41.8186175,12.4083913],[41.8188787,12.4085769],[41.8192362,12.4087556]],green:1501216327,near:[1501216325,1501216326],towers:[[41.8187,12.4088175]],bridges:[[41.8187206,12.4079512],[41.8190575,12.4083913]],hollows:[[[41.8185683,12.4079375],[41.8185584,12.4079393],[41.8185479,12.4079382],[41.8185371,12.4079341],[41.8185266,12.4079273],[41.8185166,12.4079179],[41.8185075,12.4079064],[41.8184998,12.4078931],[41.8184937,12.4078787],[41.8184895,12.4078636],[41.8184873,12.4078485],[41.8184872,12.4078339],[41.8184891,12.4078203],[41.8184931,12.4078084],[41.818499,12.4077985],[41.8185065,12.407791],[41.8185154,12.4077863],[41.8185253,12.4077844],[41.8185358,12.4077856],[41.8185466,12.4077896],[41.8185572,12.4077965],[41.8185672,12.4078059],[41.8185762,12.4078174],[41.8185839,12.4078306],[41.81859,12.407845],[41.8185942,12.4078601],[41.8185965,12.4078753],[41.8185966,12.4078899],[41.8185946,12.4079034],[41.8185906,12.4079154],[41.8185847,12.4079253],[41.8185772,12.4079328],[41.8185683,12.4079375]],[[41.8186835,12.4081369],[41.818675,12.4081389],[41.8186658,12.4081385],[41.8186564,12.4081356],[41.8186471,12.4081304],[41.8186382,12.4081231],[41.8186301,12.4081139],[41.8186231,12.4081033],[41.8186175,12.4080915],[41.8186135,12.4080791],[41.8186112,12.4080666],[41.8186107,12.4080543],[41.8186121,12.4080429],[41.8186153,12.4080327],[41.8186201,12.4080241],[41.8186264,12.4080175],[41.818634,12.4080131],[41.8186425,12.4080111],[41.8186517,12.4080115],[41.8186611,12.4080144],[41.8186704,12.4080196],[41.8186793,12.4080269],[41.8186874,12.4080361],[41.8186944,12.4080467],[41.8187,12.4080585],[41.818704,12.4080709],[41.8187063,12.4080834],[41.8187068,12.4080957],[41.8187054,12.4081071],[41.8187022,12.4081173],[41.8186974,12.4081259],[41.8186911,12.4081325],[41.8186835,12.4081369]],[[41.8186172,12.4088519],[41.8186089,12.4088514],[41.8186004,12.4088474],[41.818592,12.4088403],[41.8185841,12.4088301],[41.8185769,12.4088173],[41.8185708,12.4088024],[41.8185659,12.408786],[41.8185625,12.4087687],[41.8185607,12.4087511],[41.8185605,12.408734],[41.818562,12.408718],[41.8185651,12.4087037],[41.8185697,12.4086916],[41.8185756,12.4086823],[41.8185826,12.408676],[41.8185903,12.4086731],[41.8185986,12.4086736],[41.8186071,12.4086776],[41.8186155,12.4086847],[41.8186234,12.4086949],[41.8186306,12.4087077],[41.8186367,12.4087226],[41.8186416,12.408739],[41.818645,12.4087563],[41.8186468,12.4087739],[41.818647,12.408791],[41.8186455,12.408807],[41.8186424,12.4088213],[41.8186378,12.4088334],[41.8186319,12.4088427],[41.8186249,12.408849],[41.8186172,12.4088519]]],cypresses:[[41.8176825,12.406095],[41.8176962,12.4061363],[41.81771,12.4061775],[41.8177237,12.4062188],[41.8177375,12.40626],[41.8177512,12.4063013],[41.8183494,12.4073462],[41.81837,12.4073944],[41.8183906,12.4074425],[41.8188169,12.4082812],[41.8188375,12.4083087],[41.8188581,12.4083363],[41.8188787,12.4083638],[41.8192844,12.40857],[41.8193119,12.4085975],[41.8193394,12.408625],[41.8193669,12.4086525],[41.8193944,12.40868]],seen:[[[41.8180205,12.4065779],11,`eucalipto`],[[41.8179598,12.4069513],12,`cipresso`],[[41.8179158,12.4068305],13,`cipresso`],[[41.8178769,12.4067321],14,`leccio`],[[41.8178397,12.4066566],15,`leccio`],[[41.8178091,12.4066144],15,`leccio`],[[41.81778,12.4065818],14,`leccio`],[[41.817761,12.4066309],12,`leccio`],[[41.8177449,12.4064254],15,`cipresso`],[[41.8177162,12.4063721],15,`cipresso`],[[41.8177188,12.4065434],13,`pino`],[[41.8188776,12.4081338],9,`leccio`],[[41.8189194,12.4081905],12,`pino`],[[41.8188692,12.4082222],16,`cipresso`],[[41.8188772,12.4082533],13,`cipresso`],[[41.8188899,12.4083185],10.5,`cipresso`],[[41.8189387,12.4083941],4.5,`canne`],[[41.8189552,12.4084456],4.5,`canne`],[[41.8194347,12.4088946],12,`eucalipto`],[[41.8194169,12.408985],14,`eucalipto`],[[41.8193484,12.408982],13,`cipresso`],[[41.8193733,12.4090891],13,`eucalipto`],[[41.8193173,12.4090974],8,`leccio`],[[41.8192927,12.409146],12,`eucalipto`],[[41.8192431,12.4091573],9,`leccio`],[[41.8192335,12.409231],12,`cipresso`],[[41.8191885,12.4092475],9,`leccio`],[[41.8189805,12.4089874],11,`leccio`],[[41.8189296,12.4090024],11,`leccio`],[[41.8188831,12.4090238],11,`leccio`],[[41.8186447,12.409054],9,`leccio`],[[41.8185721,12.4089501],9,`leccio`],[[41.8185152,12.4088987],10,`leccio`]],mounds:[[[41.8177717,12.406522],1.1,8],[[41.8177387,12.4064127],1,7]],profile:[[0,0],[60,-.6],[120,-1.5],[175,-2.2],[200,-1.9],[240,-1.7],[300,-1.6]]},{nine:`rosso`,n:4,par:4,lengths:{gialli:359,rossi:330,blu:294,verdi:263},siFirst:1,siSecond:2,rise:0,tees:[[[41.8195456,12.4085081],[41.8195937,12.4085563],[41.8196075,12.4086594],[41.8196006,12.4087488],[41.81958,12.4088313],[41.8195387,12.4088313],[41.8195319,12.40868],[41.8195112,12.4085769],[41.8195456,12.4085081]],[[41.8195717,12.4091819],[41.8195636,12.4091796],[41.8195555,12.409172],[41.8195479,12.4091596],[41.819541,12.4091428],[41.819535,12.4091221],[41.8195302,12.4090985],[41.8195269,12.4090728],[41.819525,12.409046],[41.8195247,12.4090192],[41.819526,12.4089933],[41.8195289,12.4089694],[41.8195332,12.4089483],[41.8195388,12.408931],[41.8195454,12.408918],[41.8195528,12.4089098],[41.8195607,12.4089069],[41.8195689,12.4089092],[41.819577,12.4089167],[41.8195846,12.4089291],[41.8195915,12.408946],[41.8195975,12.4089666],[41.8196023,12.4089902],[41.8196056,12.4090159],[41.8196075,12.4090427],[41.8196078,12.4090696],[41.8196065,12.4090955],[41.8196036,12.4091194],[41.8195993,12.4091404],[41.8195937,12.4091578],[41.8195871,12.4091708],[41.8195797,12.4091789],[41.8195717,12.4091819]],[[41.8195662,12.4095531],[41.8195582,12.4095521],[41.8195505,12.4095489],[41.8195433,12.4095439],[41.8195371,12.409537],[41.819532,12.4095287],[41.8195281,12.4095192],[41.8195258,12.4095089],[41.819525,12.4094981],[41.8195258,12.4094874],[41.8195281,12.4094771],[41.819532,12.4094676],[41.8195371,12.4094592],[41.8195433,12.4094524],[41.8195505,12.4094473],[41.8195582,12.4094442],[41.8195662,12.4094431],[41.8195743,12.4094442],[41.819582,12.4094473],[41.8195892,12.4094524],[41.8195954,12.4094592],[41.8196005,12.4094676],[41.8196044,12.4094771],[41.8196067,12.4094874],[41.8196075,12.4094981],[41.8196067,12.4095089],[41.8196044,12.4095192],[41.8196005,12.4095287],[41.8195954,12.409537],[41.8195892,12.4095439],[41.819582,12.4095489],[41.8195743,12.4095521],[41.8195662,12.4095531]]],trees:[[41.8197037,12.4083019],[41.819712,12.4083981],[41.8197202,12.4084944],[41.8197285,12.4085906],[41.8197367,12.4086869],[41.819745,12.4087831],[41.8197532,12.4088794],[41.8197615,12.4089756],[41.8197697,12.4090719],[41.819778,12.4091681],[41.8197862,12.4092644],[41.8197945,12.4093606],[41.8198027,12.4094569],[41.819811,12.4095531],[41.8198192,12.4096494],[41.8198275,12.4097456],[41.8198357,12.4098419],[41.819844,12.4099381],[41.8198522,12.4100344],[41.8198605,12.4101306],[41.8198687,12.4102269],[41.819877,12.4103231],[41.8198852,12.4104194],[41.8198935,12.4105156],[41.8199017,12.4106119],[41.81991,12.4107081],[41.8199182,12.4108044],[41.8199265,12.4109006],[41.8199347,12.4109969],[41.819943,12.4110931],[41.8199512,12.4111894],[41.8199595,12.4112856],[41.8199677,12.4113819],[41.819976,12.4114781],[41.8199842,12.4115744],[41.8199925,12.4116706],[41.8200007,12.4117669],[41.820009,12.4118631],[41.8200172,12.4119594],[41.8200255,12.4120556],[41.8200337,12.4121519],[41.820042,12.4122481],[41.8200502,12.4123444],[41.8200585,12.4124406],[41.8200667,12.4125369],[41.820075,12.4126331],[41.8200832,12.4127294],[41.8200915,12.4128256],[41.8200997,12.4129219],[41.820108,12.4130181],[41.8201162,12.4131144],[41.8201245,12.4132106],[41.8196281,12.408295],[41.8196364,12.4083913],[41.8196446,12.4084875],[41.8196529,12.4085838],[41.8196611,12.40868],[41.8196694,12.4087763],[41.8196776,12.4088725],[41.8196859,12.4089687],[41.8196941,12.409065],[41.8197024,12.4091613],[41.8197106,12.4092575],[41.8197189,12.4093538],[41.8197271,12.40945],[41.8197354,12.4095463],[41.8197436,12.4096425],[41.8197519,12.4097388],[41.8197601,12.409835],[41.8198412,12.4081988],[41.8198495,12.408295],[41.8198577,12.4083913],[41.819866,12.4084875],[41.8198742,12.4085838],[41.8198825,12.40868],[41.8198907,12.4087763],[41.819899,12.4088725],[41.8199072,12.4089687],[41.8199155,12.409065],[41.8199237,12.4091613],[41.819932,12.4092575],[41.8199402,12.4093538],[41.8199485,12.40945],[41.8199567,12.4095463],[41.819965,12.4096425],[41.8199732,12.4097388],[41.8199815,12.409835],[41.8199897,12.4099313],[41.819998,12.4100275],[41.8200062,12.4101238],[41.8200145,12.41022],[41.8200227,12.4103163],[41.820031,12.4104125],[41.8200392,12.4105087],[41.8200475,12.410605],[41.8200557,12.4107013],[41.820064,12.4107975],[41.8200722,12.4108938],[41.8200805,12.41099],[41.8200887,12.4110863],[41.820097,12.4111825],[41.8201052,12.4112788],[41.8201135,12.411375],[41.8201217,12.4114712],[41.82013,12.4115675],[41.8201382,12.4116638],[41.8201465,12.41176],[41.8201547,12.4118563],[41.820163,12.4119525],[41.8201712,12.4120488],[41.8201795,12.412145],[41.8201877,12.4122413],[41.820196,12.4123375],[41.8202042,12.4124337],[41.8202125,12.41253],[41.8202207,12.4126263],[41.820229,12.4127225],[41.8202372,12.4128188],[41.8202455,12.412915],[41.8202537,12.4130113],[41.820262,12.4131075],[41.8202703,12.4132038],[41.8202785,12.4133],[41.8202867,12.4133962],[41.820295,12.4134925],[41.8197794,12.4082469],[41.8197876,12.4083431],[41.8197959,12.4084394],[41.8198041,12.4085356],[41.8198124,12.4086319],[41.8198206,12.4087281],[41.8198289,12.4088244],[41.8198371,12.4089206],[41.8198454,12.4090169],[41.8198536,12.4091131],[41.8198619,12.4092094],[41.8198701,12.4093056],[41.8198784,12.4094019],[41.8198866,12.4094981],[41.8198949,12.4095944],[41.8199031,12.4096906],[41.8199114,12.4097869],[41.8199196,12.4098831],[41.8199279,12.4099794],[41.8199361,12.4100756],[41.8199444,12.4101719],[41.8199526,12.4102681],[41.8199609,12.4103644],[41.8199691,12.4104606],[41.8199774,12.4105569],[41.8199856,12.4106531],[41.8199939,12.4107494],[41.8200021,12.4108456],[41.8200104,12.4109419],[41.8200186,12.4110381],[41.8200269,12.4111344],[41.8200351,12.4112306],[41.8200434,12.4113269],[41.8200516,12.4114231],[41.8200599,12.4115194],[41.8200681,12.4116156],[41.8200764,12.4117119],[41.8200846,12.4118081],[41.8200929,12.4119044],[41.8201011,12.4120006],[41.8201094,12.4120969],[41.8201176,12.4121931],[41.8201259,12.4122894],[41.8201341,12.4123856],[41.8201424,12.4124819],[41.8201506,12.4125781],[41.8201589,12.4126744],[41.8201671,12.4127706],[41.8201754,12.4128669],[41.8201836,12.4129631],[41.8201919,12.4130594],[41.8202001,12.4131556],[41.8202084,12.4132519],[41.8202166,12.4133481],[41.8202249,12.4134444],[41.8202331,12.4135406],[41.8202414,12.4136369],[41.819415,12.4084188],[41.8194143,12.4085013],[41.8194136,12.4085838],[41.8194129,12.4086663],[41.8194122,12.4087488],[41.8194116,12.4088313],[41.8194109,12.4089137],[41.8194102,12.4089963],[41.8194095,12.4090788],[41.8194088,12.4091613],[41.8194081,12.4092437],[41.8194074,12.4093263],[41.8194067,12.4094088],[41.8194061,12.4094913],[41.81936,12.4096906],[41.8193689,12.4098213],[41.8193779,12.4099519],[41.8193868,12.4100825],[41.8193957,12.4102131],[41.8194047,12.4103438],[41.8194136,12.4104744],[41.8194226,12.410605],[41.8194315,12.4107356],[41.8194404,12.4108662],[41.8194494,12.4109969],[41.8194583,12.4111275],[41.8194672,12.4112581],[41.8194762,12.4113888],[41.8194851,12.4115194],[41.8194941,12.41165],[41.819503,12.4117806],[41.8195119,12.4119113],[41.8195209,12.4120419],[41.819525,12.4120831],[41.8195387,12.4122206],[41.8195525,12.4123581],[41.8195662,12.4124956],[41.81958,12.4126331],[41.8196006,12.4128738],[41.8196144,12.4129494],[41.8196281,12.413025],[41.8196419,12.4131006],[41.8196556,12.4131763],[41.8196694,12.4132519],[41.8199994,12.4130456],[41.8199512,12.4130731],[41.8199031,12.4131006],[41.819855,12.4131281]],paths:[[[41.8196556,12.4127225],[41.8196075,12.4127431],[41.8196281,12.4130319],[41.8196762,12.4131694],[41.8198,12.4133688]]],ditches:[],line:[[41.8195637,12.4086697],[41.8195974,12.4114606],[41.8197748,12.4127373]],green:1501216332,near:[1501216330,1501216331],road:[[41.8198825,12.4074219],[41.8199856,12.408625],[41.8201162,12.4103438],[41.8202537,12.411925],[41.8203775,12.4133],[41.8205287,12.4139875],[41.8208381,12.4147438]],hollows:[[[41.8197629,12.4110725],[41.8197561,12.4110713],[41.8197494,12.4110669],[41.8197431,12.4110596],[41.8197374,12.4110496],[41.8197325,12.4110373],[41.8197286,12.4110232],[41.8197258,12.4110078],[41.8197244,12.4109917],[41.8197242,12.4109756],[41.8197254,12.41096],[41.8197279,12.4109456],[41.8197315,12.4109329],[41.8197362,12.4109224],[41.8197418,12.4109144],[41.819748,12.4109094],[41.8197546,12.4109075],[41.8197614,12.4109087],[41.8197681,12.4109131],[41.8197744,12.4109204],[41.8197801,12.4109304],[41.819785,12.4109427],[41.8197889,12.4109568],[41.8197917,12.4109722],[41.8197931,12.4109883],[41.8197933,12.4110044],[41.8197921,12.41102],[41.8197896,12.4110344],[41.819786,12.4110471],[41.8197813,12.4110576],[41.8197757,12.4110656],[41.8197695,12.4110706],[41.8197629,12.4110725]]],cypresses:[[41.8196144,12.4127431],[41.8196164,12.4127775],[41.8196185,12.4128119],[41.8196206,12.4128463],[41.8197244,12.413025],[41.8196969,12.4130388],[41.8196694,12.4130525],[41.8196419,12.4130662],[41.8193875,12.4090719],[41.8193882,12.4091131],[41.8193889,12.4091544],[41.8193896,12.4091956],[41.8193902,12.4092369],[41.8193909,12.4092781]],seen:[[[41.8196539,12.409153],5.5,`canne`],[[41.8196502,12.4091285],5.5,`canne`],[[41.8196637,12.4092001],5,`canne`],[[41.819682,12.4092552],16,`eucalipto`],[[41.819673,12.4092861],14,`leccio`],[[41.819671,12.4093379],17,`eucalipto`],[[41.8196724,12.4094125],19,`eucalipto`],[[41.8196745,12.4094986],15,`eucalipto`],[[41.8196635,12.4094648],8,`leccio`],[[41.8196759,12.4096825],15,`eucalipto`],[[41.8196866,12.4098634],13,`leccio`],[[41.8197028,12.410104],12,`leccio`],[[41.8197221,12.4104047],13,`leccio`],[[41.819492,12.4092685],14,`leccio`],[[41.8194829,12.4093416],13,`leccio`],[[41.8194702,12.4094505],13,`leccio`],[[41.8194667,12.4095499],12,`pino`],[[41.8194398,12.4096901],13.5,`abete`],[[41.8194563,12.4096709],12,`leccio`],[[41.8194584,12.4097459],11,`leccio`],[[41.8194582,12.4098567],11,`leccio`],[[41.8194633,12.4099805],12,`leccio`],[[41.8194372,12.4102802],11,`spoglio`],[[41.8194618,12.410649],13,`abete`],[[41.8195003,12.4106292],10,`leccio`],[[41.8194845,12.4106033],11,`cipresso`],[[41.8194378,12.4105969],8,`leccio`],[[41.819957,12.4126923],18,`eucalipto`],[[41.8199704,12.4127343],17,`eucalipto`],[[41.8199462,12.4127666],20,`eucalipto`],[[41.8199308,12.4127913],6,`leccio`],[[41.8199435,12.4128141],20,`eucalipto`],[[41.8199408,12.4128514],19,`eucalipto`],[[41.8199154,12.412864],6,`canne`],[[41.8199005,12.4128737],6.5,`canne`],[[41.8199002,12.4128959],5.5,`canne`],[[41.8199132,12.4129332],19,`eucalipto`],[[41.819889,12.4129536],21,`eucalipto`],[[41.8198681,12.4129821],20,`eucalipto`],[[41.8198565,12.4130271],21,`eucalipto`],[[41.8198184,12.4130047],13,`leccio`],[[41.8198639,12.4129539],6,`leccio`],[[41.8198394,12.4129679],6,`leccio`],[[41.81994,12.4126755],7,`leccio`]],mounds:[[[41.8198837,12.4126997],.9,6],[[41.8198104,12.4129375],.8,6]]},{nine:`rosso`,n:5,par:3,lengths:{gialli:180,rossi:161,blu:144,verdi:122},siFirst:11,siSecond:12,rise:0,tees:[[[41.8198962,12.4136506],[41.8199375,12.4136781],[41.8199444,12.4137469],[41.819965,12.4138156],[41.8199925,12.4138913],[41.819965,12.4139325],[41.8199237,12.4139119],[41.81991,12.4138225],[41.8198619,12.4137262],[41.8198687,12.4136713],[41.8198962,12.4136506]],[[41.8199708,12.4140631],[41.8199633,12.4140637],[41.8199556,12.4140622],[41.819948,12.4140586],[41.8199408,12.4140531],[41.8199343,12.4140458],[41.8199287,12.4140371],[41.8199242,12.4140272],[41.819921,12.4140167],[41.8199192,12.4140058],[41.819919,12.413995],[41.8199202,12.4139847],[41.8199229,12.4139753],[41.819927,12.4139671],[41.8199322,12.4139606],[41.8199385,12.4139558],[41.8199455,12.4139531],[41.819953,12.4139525],[41.8199606,12.413954],[41.8199682,12.4139577],[41.8199754,12.4139632],[41.819982,12.4139705],[41.8199876,12.4139792],[41.8199921,12.413989],[41.8199952,12.4139996],[41.819997,12.4140105],[41.8199973,12.4140213],[41.819996,12.4140316],[41.8199933,12.414041],[41.8199893,12.4140491],[41.819984,12.4140557],[41.8199778,12.4140604],[41.8199708,12.4140631]],[[41.8200395,12.4142488],[41.8200326,12.4142492],[41.8200254,12.4142476],[41.8200183,12.4142439],[41.8200115,12.4142382],[41.8200053,12.4142309],[41.82,12.4142221],[41.8199956,12.4142122],[41.8199925,12.4142017],[41.8199907,12.4141908],[41.8199903,12.41418],[41.8199913,12.4141698],[41.8199936,12.4141604],[41.8199973,12.4141524],[41.820002,12.414146],[41.8200078,12.4141413],[41.8200142,12.4141388],[41.8200212,12.4141383],[41.8200283,12.4141399],[41.8200355,12.4141436],[41.8200422,12.4141493],[41.8200484,12.4141566],[41.8200538,12.4141654],[41.8200581,12.4141753],[41.8200612,12.4141858],[41.8200631,12.4141967],[41.8200635,12.4142075],[41.8200625,12.4142177],[41.8200601,12.4142271],[41.8200565,12.4142351],[41.8200517,12.4142415],[41.820046,12.4142462],[41.8200395,12.4142488]]],trees:[[41.8200612,12.4128188],[41.8200819,12.412915],[41.8201025,12.4130113],[41.8201231,12.4131075],[41.8201437,12.4132038],[41.8201644,12.4133],[41.820185,12.4133962],[41.8202056,12.4134925],[41.8202262,12.4135888],[41.8202469,12.413685],[41.8202675,12.4137813],[41.8202881,12.4138775],[41.8203087,12.4139738],[41.8203294,12.41407],[41.82035,12.4141663],[41.8203706,12.4142625],[41.8203913,12.4143587],[41.8204119,12.414455],[41.8204325,12.4145513],[41.8204531,12.4146475],[41.8204737,12.4147438],[41.8204944,12.41484],[41.820515,12.4149363],[41.8204944,12.4148125],[41.8205219,12.4149019],[41.8205494,12.4149912],[41.8205769,12.4150806],[41.8206044,12.41517],[41.8206319,12.4152594],[41.8206594,12.4153487],[41.8206869,12.4154381],[41.8207144,12.4155275],[41.8207419,12.4156169],[41.8207694,12.4157063],[41.8207969,12.4157956],[41.8208244,12.415885],[41.8208519,12.4159744],[41.8199994,12.4130594],[41.82002,12.4131556],[41.8200406,12.4132519],[41.8200612,12.4133481],[41.8200819,12.4134444],[41.8201025,12.4135406],[41.8201231,12.4136369],[41.8201437,12.4137331],[41.8201644,12.4138294],[41.820185,12.4139256],[41.8202056,12.4140219],[41.8202262,12.4141181],[41.8202469,12.4142144],[41.8202675,12.4143106],[41.8202881,12.4144069],[41.8203087,12.4145031],[41.8203294,12.4145994],[41.82035,12.4146956],[41.8203706,12.4147919],[41.8204462,12.4149156],[41.8204737,12.4149981],[41.8205012,12.4150806],[41.8205287,12.4151631],[41.8205562,12.4152456],[41.8205837,12.4153281],[41.8206112,12.4154106],[41.8206387,12.4154931],[41.8206662,12.4155756],[41.8206937,12.4156581],[41.8196762,12.4132175],[41.8196989,12.4133069],[41.8197216,12.4133962],[41.8197443,12.4134856],[41.819767,12.413575],[41.8197897,12.4136644],[41.8198124,12.4137537],[41.8198351,12.4138431],[41.8198577,12.4139325],[41.8198804,12.4140219],[41.8199031,12.4141113],[41.8199258,12.4142006],[41.8199485,12.41429],[41.8199712,12.4143794],[41.8199939,12.4144688],[41.8200166,12.4145581],[41.8200392,12.4146475],[41.8200619,12.4147369],[41.8200846,12.4148263],[41.8201073,12.4149156],[41.82013,12.415005],[41.8196212,12.4140013],[41.8196446,12.4140906],[41.819668,12.41418],[41.8196914,12.4142694],[41.8197147,12.4143587],[41.8197381,12.4144481],[41.8197615,12.4145375],[41.8197849,12.4146269],[41.8198082,12.4147162],[41.8198316,12.4148056],[41.819855,12.414895],[41.8198784,12.4149844],[41.8199017,12.4150738],[41.8199251,12.4151631],[41.8199485,12.4152525],[41.8199719,12.4153419],[41.8199952,12.4154313],[41.8200186,12.4155206],[41.820042,12.41561],[41.8200654,12.4156994],[41.8200887,12.4157888],[41.8201121,12.4158781],[41.8201355,12.4159675],[41.8206594,12.4160294],[41.82057,12.4160638],[41.8204806,12.4160981],[41.8203913,12.4161325],[41.8203019,12.4161669],[41.8203225,12.4161325],[41.8202675,12.4160844],[41.8202125,12.4160363],[41.8201575,12.4159881]],paths:[[[41.8194631,12.4125438],[41.819525,12.4139325],[41.8197656,12.4147438],[41.8200681,12.415775],[41.8200612,12.4161188],[41.8199581,12.4168063],[41.8201369,12.4173563],[41.8200819,12.4188687]]],ditches:[],line:[[41.8199268,12.4137826],[41.8203715,12.4157347]],green:1501216336,near:[1501216335,-16,-5001,-5002],road:[[41.82024,12.4122],[41.8205562,12.4137813],[41.8208381,12.4147438],[41.8211337,12.4155688],[41.8216769,12.416875],[41.82255,12.4189375]],towers:[[41.8199719,12.4152388],[41.8203844,12.4162219]],cypresses:[[41.8199031,12.4143313],[41.8199148,12.4143725],[41.8199265,12.4144138],[41.8199382,12.414455],[41.8199499,12.4144963],[41.8199616,12.4145375],[41.8200406,12.4147438],[41.8200502,12.414785],[41.8200599,12.4148263],[41.8200695,12.4148675],[41.8199925,12.4153969],[41.8200062,12.415445],[41.82002,12.4154931],[41.8200337,12.4155413],[41.8200475,12.4155894],[41.8200612,12.4156375],[41.820075,12.4156856],[41.8200887,12.4157338],[41.8201025,12.4157819],[41.8204394,12.4161188],[41.8203981,12.4161188],[41.8203569,12.4161188],[41.8203156,12.4161188]],nextTees:[[[41.8200929,12.4153556],[41.8200857,12.4153561],[41.8200778,12.4153533],[41.8200696,12.4153475],[41.8200613,12.4153388],[41.8200533,12.4153275],[41.8200458,12.4153142],[41.8200392,12.4152993],[41.8200337,12.4152834],[41.8200296,12.4152671],[41.8200269,12.4152511],[41.8200258,12.4152359],[41.8200263,12.4152221],[41.8200284,12.4152103],[41.8200321,12.4152009],[41.8200371,12.4151942],[41.8200434,12.4151906],[41.8200506,12.4151902],[41.8200584,12.415193],[41.8200666,12.4151988],[41.8200749,12.4152075],[41.820083,12.4152187],[41.8200904,12.415232],[41.820097,12.4152469],[41.8201025,12.4152628],[41.8201067,12.4152791],[41.8201094,12.4152952],[41.8201105,12.4153104],[41.8201099,12.4153242],[41.8201078,12.415336],[41.8201041,12.4153454],[41.8200991,12.415352],[41.8200929,12.4153556]],[[41.819949,12.4150738],[41.8199414,12.4150727],[41.8199323,12.4150655],[41.8199222,12.4150526],[41.8199112,12.4150345],[41.8199,12.4150118],[41.8198889,12.4149853],[41.8198784,12.4149563],[41.8198687,12.4149256],[41.8198605,12.4148946],[41.8198538,12.4148643],[41.8198491,12.4148361],[41.8198464,12.4148109],[41.8198459,12.4147897],[41.8198476,12.4147734],[41.8198514,12.4147625],[41.8198573,12.4147575],[41.8198649,12.4147586],[41.8198739,12.4147657],[41.8198841,12.4147786],[41.819895,12.4147968],[41.8199062,12.4148195],[41.8199173,12.4148459],[41.8199279,12.414875],[41.8199375,12.4149057],[41.8199458,12.4149367],[41.8199524,12.4149669],[41.8199572,12.4149952],[41.8199599,12.4150204],[41.8199604,12.4150416],[41.8199586,12.4150579],[41.8199548,12.4150688],[41.819949,12.4150738]],[[41.8198378,12.4146063],[41.8198305,12.4146063],[41.8198223,12.4146023],[41.8198135,12.4145946],[41.8198044,12.4145833],[41.8197955,12.414569],[41.819787,12.4145521],[41.8197792,12.4145334],[41.8197725,12.4145134],[41.8197671,12.4144931],[41.8197633,12.4144732],[41.8197611,12.4144544],[41.8197607,12.4144375],[41.8197621,12.4144231],[41.8197651,12.4144118],[41.8197698,12.414404],[41.8197759,12.4144],[41.8197832,12.4144],[41.8197914,12.4144039],[41.8198002,12.4144117],[41.8198093,12.4144229],[41.8198183,12.4144373],[41.8198268,12.4144541],[41.8198346,12.4144729],[41.8198412,12.4144928],[41.8198466,12.4145131],[41.8198505,12.4145331],[41.8198526,12.4145518],[41.8198531,12.4145688],[41.8198517,12.4145831],[41.8198486,12.4145945],[41.8198439,12.4146023],[41.8198378,12.4146063]]],hollows:[[[41.82013,12.4155275],[41.8201262,12.4155252],[41.8201232,12.4155217],[41.8201209,12.4155171],[41.8201194,12.4155116],[41.820119,12.4155054],[41.8201194,12.4154987],[41.8201208,12.4154917],[41.8201231,12.4154849],[41.8201262,12.4154783],[41.82013,12.4154723],[41.8201342,12.4154672],[41.8201389,12.415463],[41.8201437,12.41546],[41.8201486,12.4154582],[41.8201532,12.4154578],[41.8201575,12.4154588],[41.8201613,12.415461],[41.8201643,12.4154645],[41.8201666,12.4154691],[41.8201681,12.4154747],[41.8201685,12.4154809],[41.8201681,12.4154876],[41.8201667,12.4154945],[41.8201644,12.4155014],[41.8201613,12.4155079],[41.8201575,12.4155139],[41.8201533,12.4155191],[41.8201486,12.4155233],[41.8201438,12.4155263],[41.8201389,12.415528],[41.8201343,12.4155284],[41.82013,12.4155275]],[[41.8200997,12.4155069],[41.8200953,12.4155073],[41.82009,12.4155053],[41.8200841,12.415501],[41.8200779,12.4154946],[41.8200716,12.4154862],[41.8200654,12.4154763],[41.8200596,12.4154652],[41.8200544,12.4154533],[41.8200499,12.415441],[41.8200465,12.4154289],[41.8200441,12.4154175],[41.8200429,12.4154071],[41.820043,12.4153981],[41.8200442,12.415391],[41.8200467,12.4153859],[41.8200502,12.4153831],[41.8200547,12.4153827],[41.82006,12.4153847],[41.8200659,12.415389],[41.8200721,12.4153954],[41.8200784,12.4154038],[41.8200846,12.4154137],[41.8200904,12.4154248],[41.8200956,12.4154368],[41.8201001,12.415449],[41.8201035,12.4154611],[41.8201059,12.4154725],[41.8201071,12.4154829],[41.820107,12.4154919],[41.8201058,12.415499],[41.8201033,12.4155041],[41.8200997,12.4155069]]],office:[41.8195937,12.4156031],seen:[[[41.8200668,12.4140509],16,`leccio`],[[41.8200991,12.4141397],18,`eucalipto`],[[41.8201152,12.4142129],17,`eucalipto`],[[41.8201354,12.4142815],15.5,`eucalipto`],[[41.820119,12.4142666],11,`abete`],[[41.8201304,12.4143408],13,`leccio`],[[41.8201605,12.4144421],11,`eucalipto`],[[41.8201873,12.4145588],11.5,`leccio`],[[41.8202206,12.4147108],11.5,`eucalipto`],[[41.8202617,12.4149101],12,`eucalipto`],[[41.8203081,12.4151449],12,`eucalipto`],[[41.8200403,12.4149267],10,`cipresso`],[[41.8201212,12.4152762],9,`leccio`],[[41.8200011,12.41469],10,`leccio`],[[41.8199745,12.4145962],9,`leccio`],[[41.8199548,12.414513],17,`abete`],[[41.8199461,12.4141996],3.2,`leccio`],[[41.8199123,12.4141375],9,`spoglio`],[[41.8198897,12.4142061],15,`cipresso`],[[41.8198991,12.4141103],11,`spoglio`],[[41.8205253,12.4158634],17,`eucalipto`],[[41.8205125,12.4159018],17,`eucalipto`],[[41.8205059,12.4159337],10,`leccio`],[[41.8204553,12.4159107],9,`spoglio`],[[41.8204645,12.4159704],16,`eucalipto`],[[41.8204443,12.4159792],13,`eucalipto`],[[41.8204207,12.4159503],7,`leccio`],[[41.8204293,12.416219],8,`cipresso`],[[41.8203451,12.4160615],9,`leccio`],[[41.8203215,12.4160617],10,`leccio`],[[41.8203048,12.4161575],12,`cipresso`],[[41.8202823,12.4161797],13,`cipresso`],[[41.8202843,12.4160345],10,`leccio`],[[41.8202518,12.4161993],16,`cipresso`],[[41.8202513,12.4160527],9,`leccio`],[[41.8202286,12.4160217],14,`pino`],[[41.8202032,12.4160124],13,`pino`],[[41.8202038,12.415962],9,`leccio`],[[41.8202419,12.4160604],9,`leccio`],[[41.8202013,12.4160208],15,`cipresso`],[[41.8201719,12.415966],8,`leccio`],[[41.8201492,12.4159075],16,`cipresso`],[[41.8201288,12.4158864],17,`cipresso`],[[41.8201157,12.4158229],8,`leccio`],[[41.8201009,12.4157621],13,`cipresso`],[[41.8200837,12.4157004],8,`leccio`],[[41.820064,12.415634],12,`cipresso`],[[41.8200428,12.4155591],7,`leccio`],[[41.8200349,12.4154983],11,`cipresso`],[[41.8200217,12.415406],7,`leccio`],[[41.8200197,12.4153316],10,`cipresso`]],mounds:[[[41.8199014,12.4142329],1.2,6],[[41.8204488,12.4158362],1,6],[[41.8203347,12.4158688],1,6],[[41.82024,12.4158509],.9,6]],profile:[[0,0],[30,-.5],[80,-1.2],[130,-1.6],[165,-1.5]]},{nine:`rosso`,n:6,par:5,lengths:{gialli:454,rossi:390,blu:386,verdi:359},siFirst:13,siSecond:14,rise:0,tees:[[[41.8199733,12.4151631],[41.8199658,12.4151619],[41.8199569,12.4151546],[41.819947,12.4151416],[41.8199365,12.4151234],[41.8199258,12.4151006],[41.8199152,12.4150741],[41.8199052,12.415045],[41.8198962,12.4150143],[41.8198886,12.4149833],[41.8198825,12.4149531],[41.8198783,12.4149249],[41.8198761,12.4148998],[41.819876,12.4148787],[41.819878,12.4148625],[41.819882,12.4148517],[41.8198879,12.4148469],[41.8198955,12.4148481],[41.8199043,12.4148554],[41.8199142,12.4148684],[41.8199247,12.4148866],[41.8199355,12.4149094],[41.819946,12.4149359],[41.819956,12.414965],[41.819965,12.4149957],[41.8199727,12.4150267],[41.8199787,12.4150569],[41.8199829,12.4150851],[41.8199851,12.4151102],[41.8199852,12.4151313],[41.8199832,12.4151475],[41.8199792,12.4151583],[41.8199733,12.4151631]],[[41.8197686,12.414345],[41.8197616,12.4143456],[41.8197542,12.4143438],[41.8197467,12.4143397],[41.8197394,12.4143334],[41.8197326,12.4143252],[41.8197265,12.4143154],[41.8197214,12.4143043],[41.8197175,12.4142924],[41.8197149,12.4142802],[41.8197137,12.414268],[41.819714,12.4142565],[41.8197158,12.4142459],[41.8197189,12.4142368],[41.8197233,12.4142295],[41.8197288,12.4142242],[41.8197352,12.4142213],[41.8197422,12.4142206],[41.8197496,12.4142224],[41.8197571,12.4142265],[41.8197644,12.4142328],[41.8197712,12.414241],[41.8197772,12.4142509],[41.8197823,12.414262],[41.8197862,12.4142738],[41.8197888,12.4142861],[41.81979,12.4142982],[41.8197897,12.4143098],[41.819788,12.4143203],[41.8197849,12.4143294],[41.8197805,12.4143367],[41.819775,12.414342],[41.8197686,12.414345]],[[41.8200929,12.4153556],[41.8200857,12.4153561],[41.8200778,12.4153533],[41.8200696,12.4153475],[41.8200613,12.4153388],[41.8200533,12.4153275],[41.8200458,12.4153142],[41.8200392,12.4152993],[41.8200337,12.4152834],[41.8200296,12.4152671],[41.8200269,12.4152511],[41.8200258,12.4152359],[41.8200263,12.4152221],[41.8200284,12.4152103],[41.8200321,12.4152009],[41.8200371,12.4151942],[41.8200434,12.4151906],[41.8200506,12.4151902],[41.8200584,12.415193],[41.8200666,12.4151988],[41.8200749,12.4152075],[41.820083,12.4152187],[41.8200904,12.415232],[41.820097,12.4152469],[41.8201025,12.4152628],[41.8201067,12.4152791],[41.8201094,12.4152952],[41.8201105,12.4153104],[41.8201099,12.4153242],[41.8201078,12.415336],[41.8201041,12.4153454],[41.8200991,12.415352],[41.8200929,12.4153556]],[[41.8198378,12.4146475],[41.8198306,12.4146473],[41.8198228,12.4146435],[41.8198147,12.4146361],[41.8198065,12.4146254],[41.8197985,12.4146119],[41.8197912,12.414596],[41.8197847,12.4145785],[41.8197794,12.4145598],[41.8197753,12.4145409],[41.8197728,12.4145224],[41.8197718,12.4145049],[41.8197724,12.4144893],[41.8197746,12.414476],[41.8197784,12.4144656],[41.8197834,12.4144585],[41.8197897,12.414455],[41.8197969,12.4144552],[41.8198047,12.414459],[41.8198128,12.4144664],[41.819821,12.4144771],[41.819829,12.4144906],[41.8198363,12.4145065],[41.8198428,12.414524],[41.8198481,12.4145427],[41.8198522,12.4145616],[41.8198547,12.4145801],[41.8198557,12.4145976],[41.8198551,12.4146132],[41.8198529,12.4146265],[41.8198491,12.4146369],[41.8198441,12.414644],[41.8198378,12.4146475]]],trees:[[41.8193325,12.4093331],[41.8192362,12.4093469],[41.81914,12.4093606],[41.8190437,12.4093744],[41.8193944,12.4094775],[41.8193982,12.4095944],[41.8194019,12.4097113],[41.8194057,12.4098281],[41.8194095,12.409945],[41.8194133,12.4100619],[41.8194171,12.4101788],[41.8194208,12.4102956],[41.8194246,12.4104125],[41.8194284,12.4105294],[41.8194322,12.4106463],[41.819436,12.4107631],[41.8194397,12.41088],[41.8194435,12.4109969],[41.8194473,12.4111138],[41.8194511,12.4112306],[41.8194549,12.4113475],[41.8194587,12.4114644],[41.8194624,12.4115813],[41.8194662,12.4116981],[41.81947,12.411815],[41.8194738,12.4119319],[41.8195319,12.4120281],[41.8195594,12.4121037],[41.8195869,12.4121794],[41.8196144,12.412255],[41.8196487,12.4126263],[41.8196625,12.4126813],[41.8196762,12.4127363],[41.81969,12.4127912],[41.8198069,12.413025],[41.8198206,12.4131281],[41.8198344,12.4132313],[41.8198481,12.4133344],[41.8198619,12.4134375],[41.8198756,12.4135406],[41.8198894,12.4136438],[41.8199031,12.4137469],[41.8199169,12.41385],[41.8201162,12.4140013],[41.8201389,12.4140906],[41.8201616,12.41418],[41.8201843,12.4142694],[41.820207,12.4143587],[41.8202297,12.4144481],[41.8202524,12.4145375],[41.8202751,12.4146269],[41.8202977,12.4147162],[41.8203204,12.4148056],[41.8203431,12.414895],[41.8203658,12.4149844],[41.8203885,12.4150738],[41.8204112,12.4151631],[41.8196212,12.4139463],[41.819647,12.4140425],[41.8196728,12.4141388],[41.8196986,12.414235],[41.8197244,12.4143313],[41.8197502,12.4144275],[41.8197759,12.4145238],[41.8198017,12.41462],[41.8198275,12.4147162],[41.8198533,12.4148125],[41.8198791,12.4149088],[41.8199048,12.415005],[41.8199306,12.4151013],[41.8199564,12.4151975],[41.8188444,12.4108594],[41.8188925,12.4110863],[41.8189406,12.4113131],[41.8189887,12.41154],[41.8190369,12.4117669],[41.819085,12.4119938],[41.8191331,12.4122206],[41.8192087,12.4128669],[41.8192362,12.4129906],[41.8192637,12.4131144],[41.8192912,12.4132381]],paths:[[[41.8184181,12.4134719],[41.8190094,12.4135338],[41.8192844,12.4136163],[41.8194494,12.4137469],[41.819525,12.4139325],[41.8197656,12.4147438],[41.8200681,12.415775],[41.8200612,12.4161188],[41.8199581,12.4168063],[41.8201369,12.4173563],[41.8200819,12.4188687]]],ditches:[],line:[[41.8199306,12.415005],[41.8196144,12.4135063],[41.8193737,12.4125781],[41.8191812,12.4114712],[41.8191262,12.4107356],[41.8191331,12.4096563]],green:-18,near:[-17,-19,-20,-21,1502356337],confirmedBunkers:!0,hollows:[[[41.8195988,12.4130869],[41.819589,12.4130871],[41.8195789,12.4130839],[41.8195689,12.4130774],[41.8195592,12.4130678],[41.8195504,12.4130556],[41.8195427,12.413041],[41.8195365,12.4130248],[41.8195319,12.4130076],[41.8195291,12.41299],[41.8195284,12.4129726],[41.8195296,12.4129562],[41.8195327,12.4129414],[41.8195377,12.4129288],[41.8195442,12.4129188],[41.8195522,12.4129118],[41.8195612,12.4129081],[41.819571,12.4129079],[41.8195811,12.4129111],[41.8195911,12.4129176],[41.8196008,12.4129272],[41.8196096,12.4129394],[41.8196173,12.412954],[41.8196235,12.4129702],[41.8196281,12.4129874],[41.8196309,12.413005],[41.8196316,12.4130224],[41.8196304,12.4130388],[41.8196273,12.4130536],[41.8196223,12.4130662],[41.8196158,12.4130762],[41.8196078,12.4130832],[41.8195988,12.4130869]],[[41.8195882,12.4125438],[41.8195791,12.4125441],[41.8195681,12.4125389],[41.8195558,12.4125284],[41.8195425,12.4125128],[41.8195289,12.412493],[41.8195153,12.4124695],[41.8195024,12.4124433],[41.8194906,12.4124155],[41.8194804,12.412387],[41.8194722,12.412359],[41.8194663,12.4123325],[41.8194629,12.4123087],[41.8194621,12.4122883],[41.8194641,12.4122721],[41.8194686,12.4122609],[41.8194756,12.412255],[41.8194847,12.4122546],[41.8194956,12.4122598],[41.819508,12.4122704],[41.8195212,12.4122859],[41.8195349,12.4123058],[41.8195484,12.4123293],[41.8195613,12.4123554],[41.8195731,12.4123833],[41.8195833,12.4124118],[41.8195915,12.4124398],[41.8195975,12.4124662],[41.8196009,12.4124901],[41.8196016,12.4125105],[41.8195997,12.4125266],[41.8195951,12.4125378],[41.8195882,12.4125438]]],cypresses:[[41.8188031,12.4101513],[41.8188059,12.4102475],[41.8188086,12.4103438],[41.8188114,12.41044],[41.8188141,12.4105362],[41.8188719,12.4098969],[41.8188719,12.4099381],[41.8193187,12.4094638],[41.8193256,12.4094913],[41.8193325,12.4095188],[41.8193394,12.4095463],[41.8196556,12.4126675],[41.8196556,12.4127019],[41.8196556,12.4127363],[41.8196556,12.4127706],[41.8195662,12.41385],[41.81958,12.4138981],[41.8195937,12.4139463],[41.8196075,12.4139944],[41.8196212,12.4140425],[41.819635,12.4140906],[41.8192912,12.4094363],[41.819305,12.4094569],[41.8193187,12.4094775],[41.8193187,12.4098006],[41.8193256,12.409835],[41.8193325,12.4098694]],grove:[[[41.8190025,12.4093813],9],[[41.8190712,12.4093263],12],[[41.8191194,12.4093675],11],[[41.8191675,12.4093194],13],[[41.8192019,12.4093813],10],[[41.81925,12.40934],11],[[41.8192844,12.4094088],10],[[41.8192775,12.4095119],9],[[41.8193187,12.4095737],11],[[41.8193531,12.4096425],12],[[41.8193462,12.4097113],10],[[41.8193462,12.4097938],12],[[41.8193669,12.4098694],11],[[41.8193875,12.4099725],10]],towers:[[41.8199719,12.4152388],[41.8190025,12.4131625]],office:[41.8195937,12.4156031],seen:[[[41.8196975,12.4143915],11,`leccio`],[[41.8196919,12.4143375],10,`leccio`],[[41.8196854,12.4142716],9,`leccio`],[[41.81968,12.4142063],8,`leccio`],[[41.8196333,12.4141308],11,`cipresso`],[[41.8198608,12.4142177],18,`abete`],[[41.819838,12.4141364],12,`leccio`],[[41.8199031,12.4144318],17,`cipresso`],[[41.8199133,12.4144442],17,`cipresso`],[[41.8199266,12.4144576],16,`cipresso`],[[41.8197411,12.4135981],5,`canne`],[[41.8196647,12.4133176],9,`leccio`],[[41.8196955,12.4133365],11,`leccio`],[[41.8197428,12.4133568],13,`leccio`],[[41.8197691,12.4133933],14,`pino`],[[41.8197926,12.4134314],13,`leccio`],[[41.8198194,12.4134844],12,`leccio`],[[41.8198429,12.4135274],12,`leccio`],[[41.8198623,12.4135718],12,`leccio`],[[41.8194251,12.4120613],9,`leccio`],[[41.8194588,12.4120721],17,`pino`],[[41.819439,12.412036],10,`leccio`],[[41.8189156,12.4112881],10,`abete`],[[41.8189524,12.4112311],9,`cipresso`],[[41.8183897,12.4125082],8,`leccio`],[[41.8184076,12.4123605],11,`cipresso`],[[41.8184279,12.4122168],8,`leccio`],[[41.8184639,12.4120547],13,`cipresso`],[[41.8184988,12.4119187],7,`leccio`],[[41.8185442,12.4117882],11,`cipresso`],[[41.8189531,12.4103052],9,`leccio`],[[41.8189909,12.409756],9,`pino`],[[41.8193159,12.4107892],14,`pino`],[[41.8192773,12.4107558],10,`leccio`],[[41.8192997,12.4107358],11,`leccio`],[[41.8194013,12.4105448],10,`leccio`],[[41.8194132,12.4106517],10,`eucalipto`],[[41.8194377,12.4106907],11,`eucalipto`],[[41.8189461,12.4094141],12.5,`pino`],[[41.8189773,12.4093506],11,`leccio`],[[41.8190103,12.4093648],12,`leccio`],[[41.819101,12.4093492],13.5,`leccio`],[[41.8191498,12.4091922],8,`eucalipto`],[[41.8191977,12.4091846],8.5,`eucalipto`],[[41.8192388,12.4091432],9,`abete`],[[41.819248,12.409416],10,`cipresso`],[[41.8192659,12.4093972],11,`cipresso`],[[41.8192735,12.4094503],18,`cipresso`],[[41.8192884,12.4094823],16,`leccio`],[[41.8192983,12.4095391],16,`leccio`],[[41.8193082,12.4095846],16,`leccio`],[[41.8193331,12.4096158],16,`cipresso`],[[41.8193485,12.4096283],16,`cipresso`],[[41.8193644,12.4096724],14,`leccio`],[[41.8193799,12.4097048],16,`cipresso`],[[41.8193933,12.409738],17,`cipresso`],[[41.8194024,12.4097686],19,`cipresso`]],mounds:[[[41.8199468,12.4144249],1,8],[[41.8197781,12.4138911],1.3,8],[[41.819285,12.4108792],1,9],[[41.8190531,12.4094768],.9,6],[[41.8191854,12.4094498],1,6],[[41.8192525,12.4095426],.8,6]],profile:[[0,0],[81,.35],[150,-.1],[220,-.6],[310,-.9],[416,-1.1],[451,-1]]},{nine:`rosso`,n:7,par:4,lengths:{gialli:302,rossi:277,blu:270,verdi:249},siFirst:9,siSecond:10,rise:0,tees:[[[41.8187687,12.4090031],[41.8188169,12.4090238],[41.8188169,12.4091063],[41.8188031,12.4091956],[41.8188169,12.4092781],[41.8187894,12.40934],[41.8187481,12.4093194],[41.818755,12.4092025],[41.8187344,12.4090788],[41.8187687,12.4090031]],[[41.8187344,12.4096288],[41.8187265,12.4096266],[41.8187191,12.4096219],[41.8187126,12.4096149],[41.8187072,12.4096057],[41.8187031,12.4095948],[41.8187005,12.4095825],[41.8186995,12.4095694],[41.8187,12.4095559],[41.8187021,12.4095425],[41.8187058,12.4095299],[41.8187108,12.4095184],[41.8187169,12.4095085],[41.818724,12.4095005],[41.8187318,12.4094949],[41.8187399,12.4094918],[41.8187481,12.4094913],[41.818756,12.4094934],[41.8187634,12.4094981],[41.8187699,12.4095051],[41.8187753,12.4095143],[41.8187794,12.4095252],[41.818782,12.4095375],[41.818783,12.4095506],[41.8187825,12.4095641],[41.8187804,12.4095775],[41.8187767,12.4095901],[41.8187717,12.4096016],[41.8187656,12.4096115],[41.8187585,12.4096195],[41.8187507,12.4096251],[41.8187426,12.4096282],[41.8187344,12.4096288]]],trees:[[41.8188719,12.4089344],[41.81881,12.4089687],[41.8187481,12.4090031],[41.8186862,12.4090375],[41.8186037,12.4092988],[41.81859,12.4093881],[41.8185762,12.4094775],[41.8185625,12.4095669],[41.8185075,12.4101994],[41.8185075,12.4102406],[41.8185075,12.4102819],[41.8185075,12.4103231],[41.8184731,12.4106188],[41.8184717,12.410715],[41.8184704,12.4108113],[41.818469,12.4109075],[41.8184676,12.4110038],[41.8184663,12.4111],[41.8184649,12.4111962],[41.8189544,12.4107013],[41.8189544,12.41077],[41.8189544,12.4108387],[41.8189544,12.4109075],[41.8188925,12.41143],[41.8189062,12.4115125],[41.81892,12.411595],[41.81903,12.4120831],[41.8190437,12.4122],[41.8190575,12.4123169],[41.8190712,12.4124337],[41.8190162,12.4124888],[41.8190231,12.412585],[41.81903,12.4126813],[41.8190369,12.4127775],[41.8187069,12.4126813],[41.8187344,12.4127294],[41.8187619,12.4127775],[41.8187894,12.4128256],[41.8188169,12.4128738],[41.8188444,12.4129219],[41.8188719,12.41297]],paths:[],ditches:[],line:[[41.8187825,12.4091613],[41.8187344,12.4106394],[41.8186794,12.4116088],[41.8187825,12.4121519],[41.8188856,12.4126538]],green:-23,near:[-22,-24,1502356337],cypresses:[[41.8188031,12.4101513],[41.8188059,12.4102475],[41.8188086,12.4103438],[41.8188114,12.41044],[41.8188141,12.4105362],[41.8189406,12.4109144],[41.8189447,12.4109625],[41.8189489,12.4110106],[41.8185144,12.4117531],[41.8185371,12.4118356],[41.8185597,12.4119181],[41.8185824,12.4120006],[41.8186051,12.4120831],[41.8186278,12.4121656],[41.8186505,12.4122481],[41.8186732,12.4123306],[41.8186959,12.4124131],[41.8187186,12.4124956],[41.8187412,12.4125781],[41.8187639,12.4126606],[41.8187825,12.4127637],[41.81881,12.4127981],[41.8188375,12.4128325],[41.818865,12.4128669],[41.8189612,12.4128669],[41.8189956,12.4128463],[41.81903,12.4128256]],grove:[[[41.81859,12.4120831],8],[[41.8186037,12.4121587],9],[[41.8186175,12.4122344],10],[[41.8186312,12.41231],11],[[41.818645,12.4123856],8],[[41.8186587,12.4124612],9],[[41.8186725,12.4125369],10],[[41.8186862,12.4126125],11],[[41.8187,12.4126881],8],[[41.8187137,12.4127637],9],[[41.8187275,12.4128394],10],[[41.8183769,12.4114987],11],[[41.8183967,12.4115675],8],[[41.8184165,12.4116363],9],[[41.8184363,12.411705],10],[[41.8184561,12.4117738],11],[[41.8184759,12.4118425],8],[[41.8184957,12.4119113],9],[[41.8185155,12.41198],10],[[41.8185353,12.4120488],11],[[41.8185551,12.4121175],8],[[41.8185749,12.4121863],9],[[41.8185947,12.412255],10],[[41.8186145,12.4123238],11],[[41.8186343,12.4123925],8],[[41.8186541,12.4124612],9],[[41.8186739,12.41253],10],[[41.8186937,12.4125988],11],[[41.8187135,12.4126675],8],[[41.8187333,12.4127363],9],[[41.8187531,12.412805],10],[[41.8187729,12.4128738],11],[[41.8187927,12.4129425],8],[[41.8188125,12.4130113],9],[[41.8190025,12.4125231],10],[[41.8190094,12.4125919],11],[[41.8190162,12.4126606],8]],towers:[[41.8187,12.4088175],[41.8190025,12.4131625]],sheds:[41.8184044,12.4122688],hollows:[[[41.8187192,12.4123238],[41.8187119,12.4123248],[41.8187036,12.4123227],[41.8186946,12.4123175],[41.8186853,12.4123093],[41.818676,12.4122985],[41.8186671,12.4122855],[41.818659,12.4122708],[41.8186519,12.412255],[41.8186461,12.4122386],[41.8186419,12.4122224],[41.8186393,12.4122068],[41.8186386,12.4121926],[41.8186397,12.4121803],[41.8186426,12.4121703],[41.8186472,12.412163],[41.8186532,12.4121587],[41.8186606,12.4121577],[41.8186689,12.4121598],[41.8186779,12.412165],[41.8186872,12.4121732],[41.8186965,12.412184],[41.8187054,12.412197],[41.8187135,12.4122117],[41.8187206,12.4122275],[41.8187264,12.4122439],[41.8187306,12.4122601],[41.8187332,12.4122757],[41.8187339,12.4122899],[41.8187328,12.4123022],[41.8187299,12.4123122],[41.8187253,12.4123195],[41.8187192,12.4123238]],[[41.818755,12.4124819],[41.8187479,12.4124826],[41.8187403,12.4124806],[41.8187324,12.412476],[41.8187247,12.412469],[41.8187173,12.4124599],[41.8187105,12.412449],[41.8187047,12.4124367],[41.8187,12.4124234],[41.8186966,12.4124098],[41.8186947,12.4123963],[41.8186943,12.4123835],[41.8186955,12.4123718],[41.8186981,12.4123617],[41.8187022,12.4123536],[41.8187074,12.4123477],[41.8187137,12.4123444],[41.8187209,12.4123437],[41.8187285,12.4123457],[41.8187363,12.4123502],[41.8187441,12.4123572],[41.8187515,12.4123664],[41.8187582,12.4123773],[41.8187641,12.4123896],[41.8187687,12.4124028],[41.8187721,12.4124164],[41.818774,12.4124299],[41.8187744,12.4124427],[41.8187733,12.4124544],[41.8187706,12.4124646],[41.8187666,12.4124727],[41.8187613,12.4124785],[41.818755,12.4124819]]],seen:[[[41.8188872,12.4096903],9.5,`cipresso`],[[41.8188702,12.4096967],9.5,`cipresso`],[[41.8188587,12.4097739],7.5,`leccio`],[[41.8188508,12.4099217],6,`cipresso`],[[41.8188445,12.4099711],6,`cipresso`],[[41.8188386,12.4100202],6,`cipresso`],[[41.8188308,12.4100572],4.5,`leccio`],[[41.8188233,12.4102026],8,`leccio`],[[41.8186671,12.4097748],8,`leccio`],[[41.8186627,12.4097206],8.5,`leccio`],[[41.8186386,12.4097324],8,`leccio`],[[41.8186521,12.4099961],5,`spoglio`],[[41.8187962,12.4129775],12,`cipresso`],[[41.8187249,12.4129521],11,`cipresso`],[[41.8186532,12.4129604],12,`cipresso`],[[41.8185777,12.4129416],11,`cipresso`],[[41.8185105,12.4129453],12,`cipresso`],[[41.818417,12.4129178],11,`cipresso`],[[41.8190552,12.4125737],6,`leccio`],[[41.8190537,12.412638],11,`cipresso`],[[41.8191185,12.4127706],7,`leccio`],[[41.8191216,12.412793],8,`spoglio`],[[41.8190519,12.4127916],12,`cipresso`],[[41.8190303,12.4128329],8,`leccio`],[[41.8190212,12.4128638],6,`spoglio`],[[41.8189979,12.4124188],10,`leccio`],[[41.8189748,12.41237],8,`spoglio`],[[41.819539,12.4126784],12,`cipresso`],[[41.8195459,12.4127268],12,`cipresso`],[[41.8195774,12.4127812],13,`eucalipto`],[[41.8195863,12.4128525],14,`eucalipto`],[[41.8195911,12.4129261],13,`eucalipto`],[[41.8189601,12.4129334],13,`cipresso`],[[41.8188866,12.4129228],13,`cipresso`],[[41.818865,12.4128881],9,`leccio`],[[41.8188412,12.4128738],9,`leccio`],[[41.8188179,12.4128672],9,`leccio`],[[41.8187918,12.4128672],9,`leccio`]],profile:[[0,0],[120,-.3],[200,0],[278,.6]]},{nine:`rosso`,n:8,par:4,lengths:{gialli:302,rossi:295,blu:298,verdi:266},siFirst:5,siSecond:6,rise:0,tees:[[[41.8183226,12.4112444],[41.8183157,12.4112436],[41.8183088,12.4112399],[41.8183022,12.4112335],[41.818296,12.4112247],[41.8182906,12.4112136],[41.8182861,12.4112009],[41.8182828,12.4111869],[41.8182806,12.4111722],[41.8182798,12.4111574],[41.8182803,12.411143],[41.8182822,12.4111296],[41.8182853,12.4111177],[41.8182896,12.4111078],[41.8182949,12.4111002],[41.8183009,12.4110952],[41.8183074,12.4110931],[41.8183143,12.4110939],[41.8183212,12.4110976],[41.8183278,12.411104],[41.818334,12.4111128],[41.8183394,12.4111239],[41.8183439,12.4111366],[41.8183472,12.4111506],[41.8183494,12.4111653],[41.8183502,12.4111801],[41.8183497,12.4111945],[41.8183478,12.4112079],[41.8183447,12.4112198],[41.8183404,12.4112297],[41.8183351,12.4112373],[41.8183291,12.4112423],[41.8183226,12.4112444]],[[41.8183114,12.4111206],[41.818306,12.4111203],[41.8183007,12.4111183],[41.8182956,12.4111149],[41.818291,12.4111101],[41.8182871,12.4111041],[41.818284,12.4110972],[41.8182818,12.4110896],[41.8182806,12.4110816],[41.8182805,12.4110735],[41.8182815,12.4110656],[41.8182834,12.4110583],[41.8182863,12.4110518],[41.8182901,12.4110463],[41.8182946,12.4110421],[41.8182995,12.4110393],[41.8183048,12.4110381],[41.8183103,12.4110385],[41.8183156,12.4110404],[41.8183207,12.4110439],[41.8183252,12.4110487],[41.8183292,12.4110546],[41.8183323,12.4110616],[41.8183345,12.4110692],[41.8183356,12.4110772],[41.8183357,12.4110853],[41.8183348,12.4110931],[41.8183328,12.4111005],[41.8183299,12.411107],[41.8183261,12.4111125],[41.8183217,12.4111166],[41.8183167,12.4111194],[41.8183114,12.4111206]],[[41.8181426,12.4099588],[41.8181316,12.4099579],[41.8181205,12.4099529],[41.8181098,12.4099439],[41.8180998,12.4099312],[41.818091,12.4099154],[41.8180836,12.4098969],[41.818078,12.4098767],[41.8180744,12.4098554],[41.8180729,12.4098338],[41.8180735,12.4098128],[41.8180763,12.4097931],[41.8180812,12.4097756],[41.8180878,12.409761],[41.8180961,12.4097496],[41.8181057,12.4097422],[41.8181162,12.4097388],[41.8181272,12.4097396],[41.8181382,12.4097446],[41.818149,12.4097536],[41.8181589,12.4097663],[41.8181678,12.4097821],[41.8181751,12.4098006],[41.8181807,12.4098208],[41.8181844,12.4098422],[41.8181859,12.4098637],[41.8181852,12.4098847],[41.8181824,12.4099044],[41.8181776,12.4099219],[41.8181709,12.4099365],[41.8181626,12.4099479],[41.8181531,12.4099553],[41.8181426,12.4099588]]],trees:[[41.8181706,12.4104125],[41.8181569,12.4103163],[41.8181431,12.41022],[41.8181294,12.4101238],[41.8181156,12.4100275],[41.8181019,12.4099313],[41.8183906,12.40945],[41.8183769,12.4093469],[41.8183631,12.4092437],[41.8183494,12.4091406],[41.8183356,12.4090375],[41.8183219,12.4089344],[41.818315,12.40868],[41.8183012,12.4085769],[41.8182875,12.4084738],[41.8182737,12.4083706],[41.81826,12.4082675],[41.8181981,12.4079719],[41.818095,12.4076762],[41.8178544,12.4090719],[41.8178269,12.40901],[41.8177994,12.4089481],[41.8177719,12.4088863],[41.8177169,12.4085219],[41.81771,12.4084256],[41.8177031,12.4083294],[41.8176962,12.4082331],[41.8176894,12.4081369],[41.8176825,12.4080406],[41.8176756,12.4079444],[41.8176687,12.4078481],[41.8176619,12.4077519]],paths:[],ditches:[[[41.8182737,12.409725],[41.8181912,12.4096906],[41.8181362,12.4096356],[41.8180606,12.40956],[41.8179575,12.4094088],[41.8178612,12.4091269],[41.8177237,12.4089756],[41.8176275,12.4089344]]],line:[[41.818315,12.4111687],[41.8181294,12.4096975],[41.8181019,12.4092506],[41.8180744,12.4087969],[41.8180262,12.4083569],[41.81793,12.4078344],[41.8178819,12.40747]],green:1502356338,near:[1502356337,1502356340,-29,-8001],cypresses:[[41.8188031,12.4101513],[41.8188059,12.4102475],[41.8188086,12.4103438],[41.8188114,12.41044],[41.8188141,12.4105362],[41.8184044,12.4106806],[41.8184161,12.4107563],[41.8184277,12.4108319],[41.8184394,12.4109075],[41.8184511,12.4109831],[41.8184628,12.4110588],[41.8184745,12.4111344],[41.8184862,12.41121],[41.8178475,12.4088725],[41.8178337,12.4089137],[41.81782,12.4086044],[41.8180675,12.4072913],[41.81804,12.4072638],[41.8180125,12.4072363]],grove:[[[41.8178131,12.4072981],10],[[41.8178681,12.4072638],12],[[41.8179162,12.4072844],9],[[41.8179644,12.4072569],11],[[41.8180125,12.4073256],10],[[41.81771,12.4074425],10],[[41.8176687,12.407525],9],[[41.8176825,12.4077381],11],[[41.8177444,12.408185],10],[[41.8178956,12.4095256],9],[[41.8181019,12.4098144],8],[[41.8179919,12.4095806],9],[[41.8180056,12.4097113],8]],hollows:[[[41.817737,12.4076765],[41.8177192,12.4076888],[41.8177015,12.4076788],[41.8176911,12.4076487],[41.8176928,12.4076218],[41.8177049,12.4075894],[41.8177158,12.4075679],[41.8177302,12.4075424],[41.8177571,12.4075317],[41.8177698,12.407537],[41.8177772,12.4075594],[41.8177772,12.4075917],[41.8177876,12.4076064],[41.8177996,12.407621],[41.8178042,12.4076534],[41.8178036,12.4076795],[41.817787,12.4076965],[41.8177709,12.4076965],[41.8177525,12.4076849],[41.8177485,12.4076757],[41.817737,12.4076765]],[[41.8178509,12.4090513],[41.817844,12.4090509],[41.817837,12.409048],[41.8178301,12.4090425],[41.8178236,12.4090348],[41.8178178,12.409025],[41.8178128,12.4090136],[41.8178089,12.409001],[41.8178062,12.4089877],[41.8178049,12.4089741],[41.8178049,12.408961],[41.8178063,12.4089486],[41.817809,12.4089375],[41.817813,12.4089282],[41.8178179,12.408921],[41.8178238,12.4089161],[41.8178303,12.4089137],[41.8178372,12.4089141],[41.8178443,12.408917],[41.8178511,12.4089225],[41.8178576,12.4089302],[41.8178635,12.40894],[41.8178684,12.4089514],[41.8178723,12.408964],[41.817875,12.4089773],[41.8178764,12.4089909],[41.8178763,12.409004],[41.8178749,12.4090164],[41.8178722,12.4090275],[41.8178683,12.4090368],[41.8178633,12.409044],[41.8178574,12.4090489],[41.8178509,12.4090513]]],confirmedBunkers:!0,seen:[[[41.8178692,12.4084727],7,`leccio`],[[41.8178671,12.4084326],8,`spoglio`],[[41.8178234,12.4083485],9,`abete`],[[41.8178542,12.4083346],7,`leccio`],[[41.8176919,12.4080881],8,`cipresso`],[[41.8179413,12.4083483],6,`leccio`],[[41.8176906,12.408002],8,`cipresso`],[[41.8178372,12.4081473],10,`abete`],[[41.8178649,12.4081462],8,`leccio`],[[41.8178557,12.4080931],9,`abete`],[[41.8178868,12.4080905],6,`leccio`],[[41.8176449,12.4074341],12.5,`abete`],[[41.8176871,12.407385],13,`abete`],[[41.8177299,12.4073665],14,`abete`],[[41.8177951,12.4072959],14.5,`abete`],[[41.8178424,12.4072292],9,`leccio`],[[41.8179165,12.4072819],13,`leccio`],[[41.8182258,12.4082896],9,`spoglio`],[[41.818144,12.4079819],6,`eucalipto`],[[41.8181619,12.4077897],14,`cipresso`],[[41.8181771,12.4077856],15,`cipresso`],[[41.8182736,12.4083507],12,`leccio`],[[41.8183007,12.4085163],15,`pino`],[[41.8183074,12.4084791],9,`leccio`],[[41.8183159,12.4084421],10,`leccio`],[[41.8177846,12.4086887],10,`cipresso`],[[41.8177892,12.4086634],10,`cipresso`],[[41.8179579,12.4086346],11,`abete`],[[41.8179957,12.4073194],14,`leccio`],[[41.8179775,12.4072775],12,`leccio`],[[41.8180161,12.4073565],8,`eucalipto`],[[41.818483,12.4073409],12,`cipresso`],[[41.8185371,12.4073868],10,`cipresso`],[[41.8185934,12.4075089],9,`cipresso`],[[41.8186033,12.4075764],9,`cipresso`],[[41.8176715,12.4078323],10,`abete`]],profile:[[0,0],[195,0],[240,-.7],[310,-.5]]},{nine:`rosso`,n:9,par:4,lengths:{gialli:310,rossi:288,blu:276,verdi:256},siFirst:3,siSecond:4,rise:0,tees:[[[41.8175292,12.4075731],[41.8175224,12.4075716],[41.8175157,12.4075665],[41.8175093,12.4075579],[41.8175035,12.4075461],[41.8174985,12.4075318],[41.8174945,12.4075153],[41.8174916,12.4074973],[41.81749,12.4074786],[41.8174897,12.4074598],[41.8174908,12.4074416],[41.8174931,12.4074248],[41.8174967,12.40741],[41.8175013,12.4073978],[41.8175068,12.4073886],[41.8175129,12.4073828],[41.8175196,12.4073806],[41.8175264,12.4073821],[41.8175331,12.4073873],[41.8175395,12.4073959],[41.8175453,12.4074076],[41.8175503,12.407422],[41.8175543,12.4074385],[41.8175572,12.4074564],[41.8175587,12.4074752],[41.817559,12.407494],[41.817558,12.4075121],[41.8175556,12.4075289],[41.8175521,12.4075437],[41.8175475,12.4075559],[41.817542,12.4075651],[41.8175358,12.4075709],[41.8175292,12.4075731]],[[41.8175406,12.4077794],[41.8175338,12.407779],[41.8175273,12.407777],[41.8175211,12.4077736],[41.8175156,12.4077688],[41.8175109,12.4077628],[41.8175073,12.4077558],[41.8175049,12.4077482],[41.8175038,12.4077402],[41.8175039,12.4077321],[41.8175054,12.4077242],[41.8175082,12.4077169],[41.8175121,12.4077104],[41.817517,12.407705],[41.8175227,12.4077008],[41.817529,12.4076981],[41.8175356,12.4076969],[41.8175424,12.4076973],[41.817549,12.4076992],[41.8175552,12.4077027],[41.8175607,12.4077075],[41.8175653,12.4077135],[41.8175689,12.4077204],[41.8175714,12.4077281],[41.8175725,12.4077361],[41.8175723,12.4077441],[41.8175708,12.407752],[41.8175681,12.4077593],[41.8175642,12.4077658],[41.8175593,12.4077713],[41.8175536,12.4077754],[41.8175473,12.4077782],[41.8175406,12.4077794]],[[41.817562,12.4079444],[41.8175566,12.407944],[41.8175513,12.4079421],[41.8175462,12.4079386],[41.8175416,12.4079338],[41.8175377,12.4079279],[41.8175346,12.4079209],[41.8175324,12.4079133],[41.8175312,12.4079053],[41.8175311,12.4078972],[41.8175321,12.4078894],[41.8175341,12.407882],[41.817537,12.4078755],[41.8175407,12.40787],[41.8175452,12.4078659],[41.8175501,12.4078631],[41.8175554,12.4078619],[41.8175609,12.4078622],[41.8175662,12.4078642],[41.8175713,12.4078676],[41.8175759,12.4078724],[41.8175798,12.4078784],[41.8175829,12.4078853],[41.8175851,12.4078929],[41.8175862,12.4079009],[41.8175864,12.407909],[41.8175854,12.4079169],[41.8175834,12.4079242],[41.8175805,12.4079307],[41.8175768,12.4079362],[41.8175723,12.4079404],[41.8175674,12.4079432],[41.817562,12.4079444]]],trees:[[41.8176962,12.4072981],[41.8177,12.4074013],[41.8177038,12.4075044],[41.8177076,12.4076075],[41.8177114,12.4077106],[41.8177152,12.4078138],[41.8177189,12.4079169],[41.8177227,12.40802],[41.8177265,12.4081231],[41.8177303,12.4082263],[41.8177341,12.4083294],[41.8177378,12.4084325],[41.8177416,12.4085356],[41.8177454,12.4086387],[41.8173456,12.4073187],[41.8173477,12.4074219],[41.8173497,12.407525],[41.8173518,12.4076281],[41.8173539,12.4077313],[41.8173559,12.4078344],[41.817358,12.4079375],[41.8173601,12.4080406],[41.8173621,12.4081438],[41.8173642,12.4082469],[41.8173662,12.40835],[41.8173683,12.4084531],[41.8173704,12.4085563],[41.8173724,12.4086594],[41.8172906,12.4091613],[41.8172837,12.4092781],[41.8172769,12.409395],[41.81727,12.4095119],[41.8172631,12.4096288],[41.8172562,12.4097456],[41.8172494,12.4098625],[41.8172425,12.4099794],[41.8170775,12.4100894],[41.8170362,12.4101306],[41.816995,12.4101719],[41.8169537,12.4102131],[41.8167544,12.4105431],[41.8167475,12.4106256],[41.8167406,12.4107081],[41.8167337,12.4107906],[41.8167269,12.4108731]],paths:[],ditches:[],line:[[41.8175244,12.4074769],[41.8176,12.4087969],[41.8175862,12.409505],[41.8175381,12.4098488],[41.8173937,12.4100963],[41.8171187,12.4104263],[41.8169331,12.4106325]],green:1502356341,near:[1502356336,1502356342,1502356343,1502356344,1502356346,1502356347],confirmedBunkers:!0,cypresses:[[41.81771,12.4077038],[41.8177169,12.4077519],[41.8177237,12.4078],[41.81738,12.4081575],[41.8173869,12.4082194],[41.8173937,12.4082812],[41.8174006,12.4083431],[41.8168231,12.4102819],[41.8168162,12.4103231],[41.8168094,12.4103644]],grove:[[[41.8178475,12.408735],7],[[41.8178544,12.4088244],8],[[41.8178612,12.4089137],9],[[41.8178681,12.4090031],10],[[41.817875,12.4090925],11],[[41.8178819,12.4091819],7],[[41.8178887,12.4092712],8],[[41.8178956,12.4093606],9],[[41.8179025,12.40945],10],[[41.8179094,12.4095394],11],[[41.8179162,12.4096288],7],[[41.8179231,12.4097181],8],[[41.81793,12.4098075],9],[[41.8179369,12.4098969],10],[[41.8179025,12.4099656],11],[[41.8178475,12.4100275],7],[[41.8177925,12.4100894],8],[[41.8177375,12.4101513],9],[[41.8176825,12.4102131],10],[[41.8176275,12.410275],11],[[41.8175725,12.4103369],7],[[41.8175175,12.4103988],8],[[41.8174625,12.4104606],9],[[41.8174075,12.4105225],10],[[41.8173525,12.4105844],11],[[41.8172975,12.4106463],7],[[41.8172425,12.4107081],8],[[41.8172425,12.410715],9],[[41.8172219,12.4107838],10],[[41.8172012,12.4108525],11],[[41.8171806,12.4109213],7],[[41.8171944,12.4109556],8],[[41.8171256,12.4109488],9],[[41.8170569,12.4109419],10],[[41.8169881,12.410935],11],[[41.8169194,12.4109281],7],[[41.8168506,12.4109213],8],[[41.8167819,12.4109144],9],[[41.8167131,12.4109075],10],[[41.817325,12.4088725],11],[[41.8173112,12.4089412],7],[[41.8172975,12.40901],8],[[41.8172837,12.4090788],9],[[41.81727,12.4091475],10],[[41.8172562,12.4092163],11],[[41.8172425,12.409285],7],[[41.8172287,12.4093538],8],[[41.817215,12.4094225],9],[[41.8171669,12.4094844],10],[[41.8171462,12.4095737],11],[[41.8171256,12.4096631],7],[[41.817105,12.4097525],8],[[41.8170844,12.4098419],9],[[41.8170637,12.4099313],10],[[41.8170431,12.4100206],11],[[41.8176756,12.4073462],7],[[41.8176825,12.4074356],8],[[41.8176894,12.407525],9],[[41.8176962,12.4076144],10],[[41.8177031,12.4077038],11],[[41.81771,12.4077931],7],[[41.8177169,12.4078825],8],[[41.8177237,12.4079719],9],[[41.8173662,12.4072981],10],[[41.8173649,12.4073806],11],[[41.8173635,12.4074631],7],[[41.8173621,12.4075456],8],[[41.8173607,12.4076281],9],[[41.8173594,12.4077106],10],[[41.817358,12.4077931],11],[[41.8173566,12.4078756],7]],hollows:[[[41.8176611,12.4101375],[41.8176539,12.410132],[41.8176485,12.4101233],[41.8176453,12.4101117],[41.8176443,12.4100976],[41.8176455,12.4100817],[41.8176489,12.4100644],[41.8176545,12.4100465],[41.8176619,12.4100287],[41.8176709,12.4100117],[41.8176811,12.409996],[41.8176922,12.4099824],[41.8177037,12.4099712],[41.8177151,12.409963],[41.8177261,12.4099581],[41.8177363,12.4099567],[41.8177451,12.4099588],[41.8177524,12.4099642],[41.8177577,12.409973],[41.817761,12.4099846],[41.817762,12.4099986],[41.8177608,12.4100146],[41.8177573,12.4100318],[41.8177518,12.4100497],[41.8177444,12.4100675],[41.8177354,12.4100846],[41.8177252,12.4101002],[41.8177141,12.4101139],[41.8177026,12.410125],[41.8176911,12.4101332],[41.8176801,12.4101381],[41.81767,12.4101396],[41.8176611,12.4101375]]],parking:[41.8171394,12.4115538],seen:[[[41.8173853,12.4100645],5,`cespuglio`],[[41.8171664,12.4103397],5.5,`cespuglio`],[[41.8170328,12.4102064],13,`pioppo`],[[41.8170319,12.4101582],15,`pioppo`],[[41.817015,12.4101161],14,`pioppo`],[[41.8169804,12.4100385],10,`leccio`],[[41.8169735,12.4099692],9,`leccio`],[[41.8174818,12.4103037],15,`abete`],[[41.8174484,12.4103325],10,`abete`],[[41.8173936,12.4103627],9,`leccio`],[[41.8175507,12.4102484],10,`leccio`],[[41.8176204,12.4102854],12,`leccio`],[[41.8176673,12.4102423],10,`pino`],[[41.8176879,12.4101782],6,`leccio`],[[41.8177287,12.4101754],6.5,`leccio`],[[41.8177813,12.4102151],11,`leccio`],[[41.817863,12.4102174],9,`pino`],[[41.8179133,12.4099696],10,`pino`],[[41.8179076,12.4098716],7,`leccio`],[[41.8178907,12.4099108],7,`leccio`],[[41.8178652,12.4100195],10,`leccio`],[[41.8178582,12.4100782],12,`leccio`],[[41.8169845,12.4107167],9,`leccio`],[[41.816888,12.4107013],10,`leccio`],[[41.8168431,12.4106056],9,`leccio`],[[41.8168199,12.4104921],9,`leccio`],[[41.8173794,12.4088313],1.7,`canne`],[[41.8173765,12.4088507],2.5999999999999996,`canne`],[[41.817342,12.4088656],2.3,`canne`],[[41.8173265,12.4088783],2.5999999999999996,`canne`],[[41.8173226,12.4089127],2.3,`canne`],[[41.8173009,12.4089147],2,`canne`],[[41.8172951,12.4089368],2.3,`canne`],[[41.8172738,12.4089676],2,`canne`],[[41.8172739,12.4089847],1.7,`canne`],[[41.8172642,12.4090154],2,`canne`],[[41.8172396,12.4090267],1.7,`canne`],[[41.8172449,12.4090627],2.5999999999999996,`canne`],[[41.8172288,12.4090863],1.7,`canne`],[[41.8172207,12.409097],2.5999999999999996,`canne`],[[41.8172082,12.4091355],2.3,`canne`],[[41.8171934,12.4091533],2.5999999999999996,`canne`],[[41.8172071,12.4091864],2.3,`canne`],[[41.8171884,12.4092106],2,`canne`],[[41.8171898,12.4092356],2.3,`canne`],[[41.8171956,12.4092841],2,`canne`],[[41.8171873,12.4092997],1.7,`canne`],[[41.8171928,12.4093365],2,`canne`],[[41.8171814,12.4093745],1.7,`canne`],[[41.8171944,12.4094029],2.5999999999999996,`canne`],[[41.8171951,12.4094424],1.7,`canne`],[[41.8171782,12.4094615],2.5999999999999996,`canne`],[[41.8171893,12.4095079],2.3,`canne`],[[41.8171796,12.4095395],2.5999999999999996,`canne`],[[41.8171828,12.4095582],2.3,`canne`],[[41.8171774,12.4096022],2,`canne`],[[41.8171725,12.4096266],2.3,`canne`],[[41.8171866,12.4096595],2,`canne`],[[41.8171679,12.4096794],1.7,`canne`],[[41.8171702,12.409703],2,`canne`],[[41.8172494,12.4088863],7,`leccio`],[[41.8172012,12.4089756],8,`cespuglio`],[[41.8171669,12.409065],8,`leccio`],[[41.8171394,12.4091613],11,`pioppo`],[[41.8171256,12.4092575],10,`eucalipto`],[[41.8171256,12.4093606],7,`leccio`],[[41.8171187,12.4094706],8,`cespuglio`],[[41.8171119,12.4095806],8,`leccio`],[[41.8171119,12.4096769],12,`pioppo`],[[41.8178417,12.4094946],13,`leccio`],[[41.8178273,12.4095955],6,`leccio`],[[41.8177662,12.409888],10,`leccio`],[[41.8177355,12.4099096],10,`leccio`]],landing:[[41.8178887,12.4089756],[41.8178475,12.4090581],[41.81782,12.40912],[41.8177856,12.4091819]],mounds:[[[41.8177495,12.4102572],1,10],[[41.8175982,12.4103396],1.1,10],[[41.817855,12.4101229],.8,10]]}]},Cu=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},q=(e,t,n)=>(Cu(e,t,`read from private field`),n?n.call(e):t.get(e)),wu=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Tu=(e,t,n,r)=>(Cu(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Eu=(e,t,n,r)=>({set _(r){Tu(e,t,r,n)},get _(){return q(e,t,r)}}),Du=(e,t,n)=>(Cu(e,t,`access private method`),n),Ou=new Uint8Array(8),ku=new DataView(Ou.buffer),Au=e=>[(e%256+256)%256],ju=e=>(ku.setUint16(0,e,!1),[Ou[0],Ou[1]]),Mu=e=>(ku.setInt16(0,e,!1),[Ou[0],Ou[1]]),Nu=e=>(ku.setUint32(0,e,!1),[Ou[1],Ou[2],Ou[3]]),J=e=>(ku.setUint32(0,e,!1),[Ou[0],Ou[1],Ou[2],Ou[3]]),Pu=e=>(ku.setInt32(0,e,!1),[Ou[0],Ou[1],Ou[2],Ou[3]]),Fu=e=>(ku.setUint32(0,Math.floor(e/2**32),!1),ku.setUint32(4,e,!1),[Ou[0],Ou[1],Ou[2],Ou[3],Ou[4],Ou[5],Ou[6],Ou[7]]),Iu=e=>(ku.setInt16(0,2**8*e,!1),[Ou[0],Ou[1]]),Lu=e=>(ku.setInt32(0,2**16*e,!1),[Ou[0],Ou[1],Ou[2],Ou[3]]),Ru=e=>(ku.setInt32(0,2**30*e,!1),[Ou[0],Ou[1],Ou[2],Ou[3]]),zu=(e,t=!1)=>{let n=Array(e.length).fill(null).map((t,n)=>e.charCodeAt(n));return t&&n.push(0),n},Bu=e=>e&&e[e.length-1],Vu=e=>{let t;for(let n of e)(!t||n.presentationTimestamp>t.presentationTimestamp)&&(t=n);return t},Hu=(e,t,n=!0)=>{let r=e*t;return n?Math.round(r):r},Uu=e=>{let t=e*(Math.PI/180),n=Math.cos(t),r=Math.sin(t);return[n,r,0,-r,n,0,0,0,1]},Wu=Uu(0),Gu=e=>[Lu(e[0]),Lu(e[1]),Ru(e[2]),Lu(e[3]),Lu(e[4]),Ru(e[5]),Lu(e[6]),Lu(e[7]),Ru(e[8])],Ku=e=>!e||typeof e!=`object`?e:Array.isArray(e)?e.map(Ku):Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Ku(t)])),qu=e=>e>=0&&e<2**32,Ju=(e,t,n)=>({type:e,contents:t&&new Uint8Array(t.flat(10)),children:n}),Yu=(e,t,n,r,i)=>Ju(e,[Au(t),Nu(n),r??[]],i),Xu=e=>e.fragmented?Ju(`ftyp`,[zu(`iso5`),J(512),zu(`iso5`),zu(`iso6`),zu(`mp41`)]):Ju(`ftyp`,[zu(`isom`),J(512),zu(`isom`),e.holdsAvc?zu(`avc1`):[],zu(`mp41`)]),Zu=e=>({type:`mdat`,largeSize:e}),Qu=e=>({type:`free`,size:e}),$u=(e,t,n=!1)=>Ju(`moov`,null,[ed(t,e),...e.map(e=>td(e,t)),n?Md(e):null]),ed=(e,t)=>{let n=Hu(Math.max(0,...t.filter(e=>e.samples.length>0).map(e=>{let t=Vu(e.samples);return t.presentationTimestamp+t.duration})),Ef),r=Math.max(...t.map(e=>e.id))+1,i=!qu(e)||!qu(n),a=i?Fu:J;return Yu(`mvhd`,+i,0,[a(e),a(e),J(Ef),a(n),Lu(1),Iu(1),Array(10).fill(0),Gu(Wu),Array(24).fill(0),J(r)])},td=(e,t)=>Ju(`trak`,null,[nd(e,t),rd(e,t)]),nd=(e,t)=>{let n=Vu(e.samples),r=Hu(n?n.presentationTimestamp+n.duration:0,Ef),i=!qu(t)||!qu(r),a=i?Fu:J,o;return o=e.info.type===`video`?typeof e.info.rotation==`number`?Uu(e.info.rotation):e.info.rotation:Wu,Yu(`tkhd`,+i,3,[a(t),a(t),J(e.id),J(0),a(r),Array(8).fill(0),ju(0),ju(0),Iu(e.info.type===`audio`?1:0),ju(0),Gu(o),Lu(e.info.type===`video`?e.info.width:0),Lu(e.info.type===`video`?e.info.height:0)])},rd=(e,t)=>Ju(`mdia`,null,[id(e,t),ad(e.info.type===`video`?`vide`:`soun`),od(e)]),id=(e,t)=>{let n=Vu(e.samples),r=Hu(n?n.presentationTimestamp+n.duration:0,e.timescale),i=!qu(t)||!qu(r),a=i?Fu:J;return Yu(`mdhd`,+i,0,[a(t),a(t),J(e.timescale),a(r),ju(21956),ju(0)])},ad=e=>Yu(`hdlr`,0,0,[zu(`mhlr`),zu(e),J(0),J(0),J(0),zu(`mp4-muxer-hdlr`,!0)]),od=e=>Ju(`minf`,null,[e.info.type===`video`?sd():cd(),ld(),fd(e)]),sd=()=>Yu(`vmhd`,0,1,[ju(0),ju(0),ju(0),ju(0)]),cd=()=>Yu(`smhd`,0,0,[ju(0),ju(0)]),ld=()=>Ju(`dinf`,null,[ud()]),ud=()=>Yu(`dref`,0,0,[J(1)],[dd()]),dd=()=>Yu(`url `,0,1),fd=e=>{let t=e.compositionTimeOffsetTable.length>1||e.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return Ju(`stbl`,null,[pd(e),Ed(e),Dd(e),Od(e),kd(e),Ad(e),t?jd(e):null])},pd=e=>Yu(`stsd`,0,0,[J(1)],[e.info.type===`video`?md(Wd[e.info.codec],e):Cd(Kd[e.info.codec],e)]),md=(e,t)=>Ju(e,[[,,,,,,].fill(0),ju(1),ju(0),ju(0),Array(12).fill(0),ju(t.info.width),ju(t.info.height),J(4718592),J(4718592),J(0),ju(1),Array(32).fill(0),ju(24),Mu(65535)],[Gd[t.info.codec](t),t.info.decoderConfig.colorSpace?vd(t):null]),hd={bt709:1,bt470bg:5,smpte170m:6},gd={bt709:1,smpte170m:6,"iec61966-2-1":13},_d={rgb:0,bt709:1,bt470bg:5,smpte170m:6},vd=e=>Ju(`colr`,[zu(`nclx`),ju(hd[e.info.decoderConfig.colorSpace.primaries]),ju(gd[e.info.decoderConfig.colorSpace.transfer]),ju(_d[e.info.decoderConfig.colorSpace.matrix]),Au((e.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),yd=e=>e.info.decoderConfig&&Ju(`avcC`,[...new Uint8Array(e.info.decoderConfig.description)]),bd=e=>e.info.decoderConfig&&Ju(`hvcC`,[...new Uint8Array(e.info.decoderConfig.description)]),xd=e=>{if(!e.info.decoderConfig)return null;let t=e.info.decoderConfig;if(!t.colorSpace)throw Error(`'colorSpace' is required in the decoder config for VP9.`);let n=t.codec.split(`.`),r=Number(n[1]),i=Number(n[2]),a=(Number(n[3])<<4)+0+Number(t.colorSpace.fullRange);return Yu(`vpcC`,1,0,[Au(r),Au(i),Au(a),Au(2),Au(2),Au(2),ju(0)])},Sd=()=>Ju(`av1C`,[129,0,0,0]),Cd=(e,t)=>Ju(e,[[,,,,,,].fill(0),ju(1),ju(0),ju(0),J(0),ju(t.info.numberOfChannels),ju(16),ju(0),ju(0),Lu(t.info.sampleRate)],[qd[t.info.codec](t)]),wd=e=>{let t=new Uint8Array(e.info.decoderConfig.description);return Yu(`esds`,0,0,[J(58753152),Au(32+t.byteLength),ju(1),Au(0),J(75530368),Au(18+t.byteLength),Au(64),Au(21),Nu(0),J(130071),J(130071),J(92307584),Au(t.byteLength),...t,J(109084800),Au(1),Au(2)])},Td=e=>{let t=3840,n=0,r=e.info.decoderConfig?.description;if(r){if(r.byteLength<18)throw TypeError(`Invalid decoder description provided for Opus; must be at least 18 bytes long.`);let e=ArrayBuffer.isView(r)?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(r);t=e.getUint16(10,!0),n=e.getInt16(14,!0)}return Ju(`dOps`,[Au(0),Au(e.info.numberOfChannels),ju(t),J(e.info.sampleRate),Iu(n),Au(0)])},Ed=e=>Yu(`stts`,0,0,[J(e.timeToSampleTable.length),e.timeToSampleTable.map(e=>[J(e.sampleCount),J(e.sampleDelta)])]),Dd=e=>{if(e.samples.every(e=>e.type===`key`))return null;let t=[...e.samples.entries()].filter(([,e])=>e.type===`key`);return Yu(`stss`,0,0,[J(t.length),t.map(([e])=>J(e+1))])},Od=e=>Yu(`stsc`,0,0,[J(e.compactlyCodedChunkTable.length),e.compactlyCodedChunkTable.map(e=>[J(e.firstChunk),J(e.samplesPerChunk),J(1)])]),kd=e=>Yu(`stsz`,0,0,[J(0),J(e.samples.length),e.samples.map(e=>J(e.size))]),Ad=e=>e.finalizedChunks.length>0&&Bu(e.finalizedChunks).offset>=2**32?Yu(`co64`,0,0,[J(e.finalizedChunks.length),e.finalizedChunks.map(e=>Fu(e.offset))]):Yu(`stco`,0,0,[J(e.finalizedChunks.length),e.finalizedChunks.map(e=>J(e.offset))]),jd=e=>Yu(`ctts`,0,0,[J(e.compositionTimeOffsetTable.length),e.compositionTimeOffsetTable.map(e=>[J(e.sampleCount),J(e.sampleCompositionTimeOffset)])]),Md=e=>Ju(`mvex`,null,e.map(Nd)),Nd=e=>Yu(`trex`,0,0,[J(e.id),J(1),J(0),J(0),J(0)]),Pd=(e,t)=>Ju(`moof`,null,[Fd(e),...t.map(Ld)]),Fd=e=>Yu(`mfhd`,0,0,[J(e)]),Id=e=>{let t=0,n=0,r=e.type===`delta`;return n|=+r,r?t|=1:t|=2,t<<24|n<<16|0},Ld=e=>Ju(`traf`,null,[Rd(e),zd(e),Bd(e)]),Rd=e=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let n=e.currentChunk.samples[1]??e.currentChunk.samples[0],r={duration:n.timescaleUnitsToNextSample,size:n.size,flags:Id(n)};return Yu(`tfhd`,0,t,[J(e.id),J(r.duration),J(r.size),J(r.flags)])},zd=e=>Yu(`tfdt`,1,0,[Fu(Hu(e.currentChunk.startTimestamp,e.timescale))]),Bd=e=>{let t=e.currentChunk.samples.map(e=>e.timescaleUnitsToNextSample),n=e.currentChunk.samples.map(e=>e.size),r=e.currentChunk.samples.map(Id),i=e.currentChunk.samples.map(t=>Hu(t.presentationTimestamp-t.decodeTimestamp,e.timescale)),a=new Set(t),o=new Set(n),s=new Set(r),c=new Set(i),l=s.size===2&&r[0]!==r[1],u=a.size>1,d=o.size>1,f=!l&&s.size>1,p=c.size>1||[...c].some(e=>e!==0),m=0;return m|=1,m|=4*l,m|=256*u,m|=512*d,m|=1024*f,m|=2048*p,Yu(`trun`,1,m,[J(e.currentChunk.samples.length),J(e.currentChunk.offset-e.currentChunk.moofOffset||0),l?J(r[0]):[],e.currentChunk.samples.map((e,a)=>[u?J(t[a]):[],d?J(n[a]):[],f?J(r[a]):[],p?Pu(i[a]):[]])])},Vd=e=>Ju(`mfra`,null,[...e.map(Hd),Ud()]),Hd=(e,t)=>Yu(`tfra`,1,0,[J(e.id),J(63),J(e.finalizedChunks.length),e.finalizedChunks.map(n=>[Fu(Hu(n.startTimestamp,e.timescale)),Fu(n.moofOffset),J(t+1),J(1),J(1)])]),Ud=()=>Yu(`mfro`,0,0,[J(0)]),Wd={avc:`avc1`,hevc:`hvc1`,vp9:`vp09`,av1:`av01`},Gd={avc:yd,hevc:bd,vp9:xd,av1:Sd},Kd={aac:`mp4a`,opus:`Opus`},qd={aac:wd,opus:Td},Jd=class{},Yd=class extends Jd{constructor(){super(...arguments),this.buffer=null}},Xd=class extends Jd{constructor(e){if(super(),this.options=e,typeof e!=`object`)throw TypeError(`StreamTarget requires an options object to be passed to its constructor.`);if(e.onData){if(typeof e.onData!=`function`)throw TypeError(`options.onData, when provided, must be a function.`);if(e.onData.length<2)throw TypeError(`options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.`)}if(e.chunked!==void 0&&typeof e.chunked!=`boolean`)throw TypeError(`options.chunked, when provided, must be a boolean.`);if(e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<1024))throw TypeError(`options.chunkSize, when provided, must be an integer and not smaller than 1024.`)}},Zd=class extends Jd{constructor(e,t){if(super(),this.stream=e,this.options=t,!(e instanceof FileSystemWritableFileStream))throw TypeError(`FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.`);if(t!==void 0&&typeof t!=`object`)throw TypeError(`FileSystemWritableFileStreamTarget's options, when provided, must be an object.`);if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw TypeError(`options.chunkSize, when provided, must be a positive integer`)}},Qd,$d,ef=class{constructor(){this.pos=0,wu(this,Qd,new Uint8Array(8)),wu(this,$d,new DataView(q(this,Qd).buffer)),this.offsets=new WeakMap}seek(e){this.pos=e}writeU32(e){q(this,$d).setUint32(0,e,!1),this.write(q(this,Qd).subarray(0,4))}writeU64(e){q(this,$d).setUint32(0,Math.floor(e/2**32),!1),q(this,$d).setUint32(4,e,!1),this.write(q(this,Qd).subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)q(this,$d).setUint8(t%8,e.charCodeAt(t)),t%8==7&&this.write(q(this,Qd));e.length%8!=0&&this.write(q(this,Qd).subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.pos),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.write(e.contents);else{let t=this.pos;if(this.writeBoxHeader(e,0),e.contents&&this.write(e.contents),e.children)for(let t of e.children)t&&this.writeBox(t);let n=this.pos,r=e.size??n-t;this.seek(t),this.writeBoxHeader(e,r),this.seek(n)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.pos;this.seek(this.offsets.get(e)),this.writeBox(e),this.seek(t)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let n of e.children)n&&(t+=this.measureBox(n));return t}}};Qd=new WeakMap,$d=new WeakMap;var tf,nf,rf,af,of,sf,cf=class extends ef{constructor(e){super(),wu(this,of),wu(this,tf,void 0),wu(this,nf,new ArrayBuffer(2**16)),wu(this,rf,new Uint8Array(q(this,nf))),wu(this,af,0),Tu(this,tf,e)}write(e){Du(this,of,sf).call(this,this.pos+e.byteLength),q(this,rf).set(e,this.pos),this.pos+=e.byteLength,Tu(this,af,Math.max(q(this,af),this.pos))}finalize(){Du(this,of,sf).call(this,this.pos),q(this,tf).buffer=q(this,nf).slice(0,Math.max(q(this,af),this.pos))}};tf=new WeakMap,nf=new WeakMap,rf=new WeakMap,af=new WeakMap,of=new WeakSet,sf=function(e){let t=q(this,nf).byteLength;for(;t<e;)t*=2;if(t===q(this,nf).byteLength)return;let n=new ArrayBuffer(t),r=new Uint8Array(n);r.set(q(this,rf),0),Tu(this,nf,n),Tu(this,rf,r)};var lf=2**24,uf=2,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf=class extends ef{constructor(e){super(),wu(this,gf),wu(this,vf),wu(this,bf),wu(this,Sf),wu(this,df,void 0),wu(this,ff,[]),wu(this,pf,void 0),wu(this,mf,void 0),wu(this,hf,[]),Tu(this,df,e),Tu(this,pf,e.options?.chunked??!1),Tu(this,mf,e.options?.chunkSize??lf)}write(e){q(this,ff).push({data:e.slice(),start:this.pos}),this.pos+=e.byteLength}flush(){if(q(this,ff).length===0)return;let e=[],t=[...q(this,ff)].sort((e,t)=>e.start-t.start);e.push({start:t[0].start,size:t[0].data.byteLength});for(let n=1;n<t.length;n++){let r=e[e.length-1],i=t[n];i.start<=r.start+r.size?r.size=Math.max(r.size,i.start+i.data.byteLength-r.start):e.push({start:i.start,size:i.data.byteLength})}for(let t of e){t.data=new Uint8Array(t.size);for(let e of q(this,ff))t.start<=e.start&&e.start<t.start+t.size&&t.data.set(e.data,e.start-t.start);q(this,pf)?(Du(this,gf,_f).call(this,t.data,t.start),Du(this,Sf,Cf).call(this)):q(this,df).options.onData?.(t.data,t.start)}q(this,ff).length=0}finalize(){q(this,pf)&&Du(this,Sf,Cf).call(this,!0)}};df=new WeakMap,ff=new WeakMap,pf=new WeakMap,mf=new WeakMap,hf=new WeakMap,gf=new WeakSet,_f=function(e,t){let n=q(this,hf).findIndex(e=>e.start<=t&&t<e.start+q(this,mf));n===-1&&(n=Du(this,bf,xf).call(this,t));let r=q(this,hf)[n],i=t-r.start,a=e.subarray(0,Math.min(q(this,mf)-i,e.byteLength));r.data.set(a,i);let o={start:i,end:i+a.byteLength};if(Du(this,vf,yf).call(this,r,o),r.written[0].start===0&&r.written[0].end===q(this,mf)&&(r.shouldFlush=!0),q(this,hf).length>uf){for(let e=0;e<q(this,hf).length-1;e++)q(this,hf)[e].shouldFlush=!0;Du(this,Sf,Cf).call(this)}a.byteLength<e.byteLength&&Du(this,gf,_f).call(this,e.subarray(a.byteLength),t+a.byteLength)},vf=new WeakSet,yf=function(e,t){let n=0,r=e.written.length-1,i=-1;for(;n<=r;){let a=Math.floor(n+(r-n+1)/2);e.written[a].start<=t.start?(n=a+1,i=a):r=a-1}for(e.written.splice(i+1,0,t),(i===-1||e.written[i].end<t.start)&&i++;i<e.written.length-1&&e.written[i].end>=e.written[i+1].start;)e.written[i].end=Math.max(e.written[i].end,e.written[i+1].end),e.written.splice(i+1,1)},bf=new WeakSet,xf=function(e){let t={start:Math.floor(e/q(this,mf))*q(this,mf),data:new Uint8Array(q(this,mf)),written:[],shouldFlush:!1};return q(this,hf).push(t),q(this,hf).sort((e,t)=>e.start-t.start),q(this,hf).indexOf(t)},Sf=new WeakSet,Cf=function(e=!1){for(let t=0;t<q(this,hf).length;t++){let n=q(this,hf)[t];if(!(!n.shouldFlush&&!e)){for(let e of n.written)q(this,df).options.onData?.(n.data.subarray(e.start,e.end),n.start+e.start);q(this,hf).splice(t--,1)}}};var Tf=class extends wf{constructor(e){super(new Xd({onData:(t,n)=>e.stream.write({type:`write`,data:t,position:n}),chunked:!0,chunkSize:e.options?.chunkSize}))}},Ef=1e3,Df=[`avc`,`hevc`,`vp9`,`av1`],Of=[`aac`,`opus`],kf=2082844800,Af=[`strict`,`offset`,`cross-track-offset`],Y,X,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp=class{constructor(e){if(wu(this,Vf),wu(this,Uf),wu(this,Gf),wu(this,qf),wu(this,Yf),wu(this,Zf),wu(this,$f),wu(this,tp),wu(this,rp),wu(this,ap),wu(this,sp),wu(this,lp),wu(this,Y,void 0),wu(this,X,void 0),wu(this,jf,void 0),wu(this,Mf,void 0),wu(this,Nf,null),wu(this,Pf,null),wu(this,Ff,Math.floor(Date.now()/1e3)+kf),wu(this,If,[]),wu(this,Lf,1),wu(this,Rf,[]),wu(this,zf,[]),wu(this,Bf,!1),Du(this,Vf,Hf).call(this,e),e.video=Ku(e.video),e.audio=Ku(e.audio),e.fastStart=Ku(e.fastStart),this.target=e.target,Tu(this,Y,{firstTimestampBehavior:`strict`,...e}),e.target instanceof Yd)Tu(this,X,new cf(e.target));else if(e.target instanceof Xd)Tu(this,X,new wf(e.target));else if(e.target instanceof Zd)Tu(this,X,new Tf(e.target));else throw Error(`Invalid target: ${e.target}`);Du(this,qf,Jf).call(this),Du(this,Uf,Wf).call(this)}addVideoChunk(e,t,n,r){if(!(e instanceof EncodedVideoChunk))throw TypeError(`addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.`);if(t&&typeof t!=`object`)throw TypeError(`addVideoChunk's second argument (meta), when provided, must be an object.`);if(n!==void 0&&(!Number.isFinite(n)||n<0))throw TypeError(`addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.`);if(r!==void 0&&!Number.isFinite(r))throw TypeError(`addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.`);let i=new Uint8Array(e.byteLength);e.copyTo(i),this.addVideoChunkRaw(i,e.type,n??e.timestamp,e.duration,t,r)}addVideoChunkRaw(e,t,n,r,i,a){if(!(e instanceof Uint8Array))throw TypeError(`addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.`);if(t!==`key`&&t!==`delta`)throw TypeError(`addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.`);if(!Number.isFinite(n)||n<0)throw TypeError(`addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.`);if(!Number.isFinite(r)||r<0)throw TypeError(`addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.`);if(i&&typeof i!=`object`)throw TypeError(`addVideoChunkRaw's fifth argument (meta), when provided, must be an object.`);if(a!==void 0&&!Number.isFinite(a))throw TypeError(`addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.`);if(Du(this,lp,up).call(this),!q(this,Y).video)throw Error(`No video track declared.`);if(typeof q(this,Y).fastStart==`object`&&q(this,Nf).samples.length===q(this,Y).fastStart.expectedVideoChunks)throw Error(`Cannot add more video chunks than specified in 'fastStart' (${q(this,Y).fastStart.expectedVideoChunks}).`);let o=Du(this,Zf,Qf).call(this,q(this,Nf),e,t,n,r,i,a);if(q(this,Y).fastStart===`fragmented`&&q(this,Pf)){for(;q(this,zf).length>0&&q(this,zf)[0].decodeTimestamp<=o.decodeTimestamp;){let e=q(this,zf).shift();Du(this,$f,ep).call(this,q(this,Pf),e)}o.decodeTimestamp<=q(this,Pf).lastDecodeTimestamp?Du(this,$f,ep).call(this,q(this,Nf),o):q(this,Rf).push(o)}else Du(this,$f,ep).call(this,q(this,Nf),o)}addAudioChunk(e,t,n){if(!(e instanceof EncodedAudioChunk))throw TypeError(`addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.`);if(t&&typeof t!=`object`)throw TypeError(`addAudioChunk's second argument (meta), when provided, must be an object.`);if(n!==void 0&&(!Number.isFinite(n)||n<0))throw TypeError(`addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.`);let r=new Uint8Array(e.byteLength);e.copyTo(r),this.addAudioChunkRaw(r,e.type,n??e.timestamp,e.duration,t)}addAudioChunkRaw(e,t,n,r,i){if(!(e instanceof Uint8Array))throw TypeError(`addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.`);if(t!==`key`&&t!==`delta`)throw TypeError(`addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.`);if(!Number.isFinite(n)||n<0)throw TypeError(`addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.`);if(!Number.isFinite(r)||r<0)throw TypeError(`addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.`);if(i&&typeof i!=`object`)throw TypeError(`addAudioChunkRaw's fifth argument (meta), when provided, must be an object.`);if(Du(this,lp,up).call(this),!q(this,Y).audio)throw Error(`No audio track declared.`);if(typeof q(this,Y).fastStart==`object`&&q(this,Pf).samples.length===q(this,Y).fastStart.expectedAudioChunks)throw Error(`Cannot add more audio chunks than specified in 'fastStart' (${q(this,Y).fastStart.expectedAudioChunks}).`);let a=Du(this,Zf,Qf).call(this,q(this,Pf),e,t,n,r,i);if(q(this,Y).fastStart===`fragmented`&&q(this,Nf)){for(;q(this,Rf).length>0&&q(this,Rf)[0].decodeTimestamp<=a.decodeTimestamp;){let e=q(this,Rf).shift();Du(this,$f,ep).call(this,q(this,Nf),e)}a.decodeTimestamp<=q(this,Nf).lastDecodeTimestamp?Du(this,$f,ep).call(this,q(this,Pf),a):q(this,zf).push(a)}else Du(this,$f,ep).call(this,q(this,Pf),a)}finalize(){if(q(this,Bf))throw Error(`Cannot finalize a muxer more than once.`);if(q(this,Y).fastStart===`fragmented`){for(let e of q(this,Rf))Du(this,$f,ep).call(this,q(this,Nf),e);for(let e of q(this,zf))Du(this,$f,ep).call(this,q(this,Pf),e);Du(this,ap,op).call(this,!1)}else q(this,Nf)&&Du(this,rp,ip).call(this,q(this,Nf)),q(this,Pf)&&Du(this,rp,ip).call(this,q(this,Pf));let e=[q(this,Nf),q(this,Pf)].filter(Boolean);if(q(this,Y).fastStart===`in-memory`){let t;for(let n=0;n<2;n++){let n=$u(e,q(this,Ff)),r=q(this,X).measureBox(n);t=q(this,X).measureBox(q(this,Mf));let i=q(this,X).pos+r+t;for(let e of q(this,If)){e.offset=i;for(let{data:n}of e.samples)i+=n.byteLength,t+=n.byteLength}if(i<2**32)break;t>=2**32&&(q(this,Mf).largeSize=!0)}let n=$u(e,q(this,Ff));q(this,X).writeBox(n),q(this,Mf).size=t,q(this,X).writeBox(q(this,Mf));for(let e of q(this,If))for(let t of e.samples)q(this,X).write(t.data),t.data=null}else if(q(this,Y).fastStart===`fragmented`){let t=q(this,X).pos,n=Vd(e);q(this,X).writeBox(n);let r=q(this,X).pos-t;q(this,X).seek(q(this,X).pos-4),q(this,X).writeU32(r)}else{let t=q(this,X).offsets.get(q(this,Mf)),n=q(this,X).pos-t;q(this,Mf).size=n,q(this,Mf).largeSize=n>=2**32,q(this,X).patchBox(q(this,Mf));let r=$u(e,q(this,Ff));if(typeof q(this,Y).fastStart==`object`){q(this,X).seek(q(this,jf)),q(this,X).writeBox(r);let e=t-q(this,X).pos;q(this,X).writeBox(Qu(e))}else q(this,X).writeBox(r)}Du(this,sp,cp).call(this),q(this,X).finalize(),Tu(this,Bf,!0)}};Y=new WeakMap,X=new WeakMap,jf=new WeakMap,Mf=new WeakMap,Nf=new WeakMap,Pf=new WeakMap,Ff=new WeakMap,If=new WeakMap,Lf=new WeakMap,Rf=new WeakMap,zf=new WeakMap,Bf=new WeakMap,Vf=new WeakSet,Hf=function(e){if(typeof e!=`object`)throw TypeError(`The muxer requires an options object to be passed to its constructor.`);if(!(e.target instanceof Jd))throw TypeError(`The target must be provided and an instance of Target.`);if(e.video){if(!Df.includes(e.video.codec))throw TypeError(`Unsupported video codec: ${e.video.codec}`);if(!Number.isInteger(e.video.width)||e.video.width<=0)throw TypeError(`Invalid video width: ${e.video.width}. Must be a positive integer.`);if(!Number.isInteger(e.video.height)||e.video.height<=0)throw TypeError(`Invalid video height: ${e.video.height}. Must be a positive integer.`);let t=e.video.rotation;if(typeof t==`number`&&![0,90,180,270].includes(t))throw TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!=`number`)))throw TypeError(`Invalid video transformation matrix: ${t.join()}`);if(e.video.frameRate!==void 0&&(!Number.isInteger(e.video.frameRate)||e.video.frameRate<=0))throw TypeError(`Invalid video frame rate: ${e.video.frameRate}. Must be a positive integer.`)}if(e.audio){if(!Of.includes(e.audio.codec))throw TypeError(`Unsupported audio codec: ${e.audio.codec}`);if(!Number.isInteger(e.audio.numberOfChannels)||e.audio.numberOfChannels<=0)throw TypeError(`Invalid number of audio channels: ${e.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(e.audio.sampleRate)||e.audio.sampleRate<=0)throw TypeError(`Invalid audio sample rate: ${e.audio.sampleRate}. Must be a positive integer.`)}if(e.firstTimestampBehavior&&!Af.includes(e.firstTimestampBehavior))throw TypeError(`Invalid first timestamp behavior: ${e.firstTimestampBehavior}`);if(typeof e.fastStart==`object`){if(e.video){if(e.fastStart.expectedVideoChunks===void 0)throw TypeError(`'fastStart' is an object but is missing property 'expectedVideoChunks'.`);if(!Number.isInteger(e.fastStart.expectedVideoChunks)||e.fastStart.expectedVideoChunks<0)throw TypeError(`'expectedVideoChunks' must be a non-negative integer.`)}if(e.audio){if(e.fastStart.expectedAudioChunks===void 0)throw TypeError(`'fastStart' is an object but is missing property 'expectedAudioChunks'.`);if(!Number.isInteger(e.fastStart.expectedAudioChunks)||e.fastStart.expectedAudioChunks<0)throw TypeError(`'expectedAudioChunks' must be a non-negative integer.`)}}else if(![!1,`in-memory`,`fragmented`].includes(e.fastStart))throw TypeError(`'fastStart' option must be false, 'in-memory', 'fragmented' or an object.`);if(e.minFragmentDuration!==void 0&&(!Number.isFinite(e.minFragmentDuration)||e.minFragmentDuration<0))throw TypeError(`'minFragmentDuration' must be a non-negative number.`)},Uf=new WeakSet,Wf=function(){if(q(this,X).writeBox(Xu({holdsAvc:q(this,Y).video?.codec===`avc`,fragmented:q(this,Y).fastStart===`fragmented`})),Tu(this,jf,q(this,X).pos),q(this,Y).fastStart===`in-memory`)Tu(this,Mf,Zu(!1));else if(q(this,Y).fastStart!==`fragmented`){if(typeof q(this,Y).fastStart==`object`){let e=Du(this,Gf,Kf).call(this);q(this,X).seek(q(this,X).pos+e)}Tu(this,Mf,Zu(!0)),q(this,X).writeBox(q(this,Mf))}Du(this,sp,cp).call(this)},Gf=new WeakSet,Kf=function(){if(typeof q(this,Y).fastStart!=`object`)return;let e=0,t=[q(this,Y).fastStart.expectedVideoChunks,q(this,Y).fastStart.expectedAudioChunks];for(let n of t)n&&(e+=8*Math.ceil(2/3*n),e+=4*n,e+=12*Math.ceil(2/3*n),e+=4*n,e+=8*n);return e+=4096,e},qf=new WeakSet,Jf=function(){if(q(this,Y).video&&Tu(this,Nf,{id:1,info:{type:`video`,codec:q(this,Y).video.codec,width:q(this,Y).video.width,height:q(this,Y).video.height,rotation:q(this,Y).video.rotation??0,decoderConfig:null},timescale:q(this,Y).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),q(this,Y).audio&&(Tu(this,Pf,{id:q(this,Y).video?2:1,info:{type:`audio`,codec:q(this,Y).audio.codec,numberOfChannels:q(this,Y).audio.numberOfChannels,sampleRate:q(this,Y).audio.sampleRate,decoderConfig:null},timescale:q(this,Y).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),q(this,Y).audio.codec===`aac`)){let e=Du(this,Yf,Xf).call(this,2,q(this,Y).audio.sampleRate,q(this,Y).audio.numberOfChannels);q(this,Pf).info.decoderConfig={codec:q(this,Y).audio.codec,description:e,numberOfChannels:q(this,Y).audio.numberOfChannels,sampleRate:q(this,Y).audio.sampleRate}}},Yf=new WeakSet,Xf=function(e,t,n){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),i=n,a=``;a+=e.toString(2).padStart(5,`0`),a+=r.toString(2).padStart(4,`0`),r===15&&(a+=t.toString(2).padStart(24,`0`)),a+=i.toString(2).padStart(4,`0`);let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,`0`);let s=new Uint8Array(a.length/8);for(let e=0;e<a.length;e+=8)s[e/8]=parseInt(a.slice(e,e+8),2);return s},Zf=new WeakSet,Qf=function(e,t,n,r,i,a,o){let s=r/1e6,c=(r-(o??0))/1e6,l=i/1e6,u=Du(this,tp,np).call(this,s,c,e);return s=u.presentationTimestamp,c=u.decodeTimestamp,a?.decoderConfig&&(e.info.decoderConfig===null?e.info.decoderConfig=a.decoderConfig:Object.assign(e.info.decoderConfig,a.decoderConfig)),{presentationTimestamp:s,decodeTimestamp:c,duration:l,data:t,size:t.byteLength,type:n,timescaleUnitsToNextSample:Hu(l,e.timescale)}},$f=new WeakSet,ep=function(e,t){q(this,Y).fastStart!==`fragmented`&&e.samples.push(t);let n=Hu(t.presentationTimestamp-t.decodeTimestamp,e.timescale);if(e.lastTimescaleUnits!==null){let r=Hu(t.decodeTimestamp,e.timescale,!1),i=Math.round(r-e.lastTimescaleUnits);if(e.lastTimescaleUnits+=i,e.lastSample.timescaleUnitsToNextSample=i,q(this,Y).fastStart!==`fragmented`){let t=Bu(e.timeToSampleTable);t.sampleCount===1?(t.sampleDelta=i,t.sampleCount++):t.sampleDelta===i?t.sampleCount++:(t.sampleCount--,e.timeToSampleTable.push({sampleCount:2,sampleDelta:i}));let r=Bu(e.compositionTimeOffsetTable);r.sampleCompositionTimeOffset===n?r.sampleCount++:e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else e.lastTimescaleUnits=0,q(this,Y).fastStart!==`fragmented`&&(e.timeToSampleTable.push({sampleCount:1,sampleDelta:Hu(t.duration,e.timescale)}),e.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));e.lastSample=t;let r=!1;if(!e.currentChunk)r=!0;else{let n=t.presentationTimestamp-e.currentChunk.startTimestamp;if(q(this,Y).fastStart===`fragmented`){let i=q(this,Nf)??q(this,Pf),a=q(this,Y).minFragmentDuration??1;e===i&&t.type===`key`&&n>=a&&(r=!0,Du(this,ap,op).call(this))}else r=n>=.5}r&&(e.currentChunk&&Du(this,rp,ip).call(this,e),e.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),e.currentChunk.samples.push(t)},tp=new WeakSet,np=function(e,t,n){let r=q(this,Y).firstTimestampBehavior===`strict`,i=n.lastDecodeTimestamp===-1;if(r&&i&&t!==0)throw Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(q(this,Y).firstTimestampBehavior===`offset`||q(this,Y).firstTimestampBehavior===`cross-track-offset`){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=t);let r;r=q(this,Y).firstTimestampBehavior===`offset`?n.firstDecodeTimestamp:Math.min(q(this,Nf)?.firstDecodeTimestamp??1/0,q(this,Pf)?.firstDecodeTimestamp??1/0),t-=r,e-=r}if(t<n.lastDecodeTimestamp)throw Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return n.lastDecodeTimestamp=t,{presentationTimestamp:e,decodeTimestamp:t}},rp=new WeakSet,ip=function(e){if(q(this,Y).fastStart===`fragmented`)throw Error(`Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.`);if(e.currentChunk){if(e.finalizedChunks.push(e.currentChunk),q(this,If).push(e.currentChunk),(e.compactlyCodedChunkTable.length===0||Bu(e.compactlyCodedChunkTable).samplesPerChunk!==e.currentChunk.samples.length)&&e.compactlyCodedChunkTable.push({firstChunk:e.finalizedChunks.length,samplesPerChunk:e.currentChunk.samples.length}),q(this,Y).fastStart===`in-memory`){e.currentChunk.offset=0;return}e.currentChunk.offset=q(this,X).pos;for(let t of e.currentChunk.samples)q(this,X).write(t.data),t.data=null;Du(this,sp,cp).call(this)}},ap=new WeakSet,op=function(e=!0){if(q(this,Y).fastStart!==`fragmented`)throw Error(`Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.`);let t=[q(this,Nf),q(this,Pf)].filter(e=>e&&e.currentChunk);if(t.length===0)return;let n=Eu(this,Lf)._++;if(n===1){let e=$u(t,q(this,Ff),!0);q(this,X).writeBox(e)}let r=q(this,X).pos,i=Pd(n,t);q(this,X).writeBox(i);{let e=Zu(!1),n=0;for(let e of t)for(let t of e.currentChunk.samples)n+=t.size;let r=q(this,X).measureBox(e)+n;r>=2**32&&(e.largeSize=!0,r=q(this,X).measureBox(e)+n),e.size=r,q(this,X).writeBox(e)}for(let e of t){e.currentChunk.offset=q(this,X).pos,e.currentChunk.moofOffset=r;for(let t of e.currentChunk.samples)q(this,X).write(t.data),t.data=null}let a=q(this,X).pos;q(this,X).seek(q(this,X).offsets.get(i));let o=Pd(n,t);q(this,X).writeBox(o),q(this,X).seek(a);for(let e of t)e.finalizedChunks.push(e.currentChunk),q(this,If).push(e.currentChunk),e.currentChunk=null;e&&Du(this,sp,cp).call(this)},sp=new WeakSet,cp=function(){q(this,X)instanceof wf&&q(this,X).flush()},lp=new WeakSet,up=function(){if(q(this,Bf))throw Error(`Cannot add new video or audio chunks after the file has been finalized.`)};async function fp(e,t,n,r,i,a){let o=n>1920?50:25,s=Math.ceil(t*o),c={codec:n>1920?`avc1.640033`:`avc1.640028`,width:n,height:r,framerate:o,bitrate:n>1920?52e6:12e6,latencyMode:`realtime`,avc:{format:`avc`}};if(!window.VideoEncoder||!(await VideoEncoder.isConfigSupported(c)).supported)throw Error(`Per creare il film MP4 serve un browser con codifica H.264. Prova Safari aggiornato o Chrome sul Mac.`);let l=new Yd,u=new dp({target:l,video:{codec:`avc`,width:n,height:r,frameRate:o},fastStart:`in-memory`}),d,f=0,p=new VideoEncoder({error:e=>d=e,output:(e,t)=>{try{u.addVideoChunk(e,t),f++}catch(e){d=e}}});try{p.configure(c);for(let t=0;t<s;t++){for(t%3==0&&await new Promise(e=>setTimeout(e,0));p.encodeQueueSize>3&&!d&&!i.aborted;)await new Promise(e=>setTimeout(e,6));if(i.throwIfAborted(),d)throw d;let n=e(t/o,!0),r=new VideoFrame(n,{timestamp:t*1e6/o,duration:1e6/o});try{p.encode(r,{keyFrame:t%50==0})}finally{r.close()}(t===0||Math.floor(100*t/s)!==Math.floor(100*(t-1)/s))&&a(Math.floor(100*t/s),n)}if(await p.flush(),d||f!==s)throw d||Error(`Film incompleto. Riprova sul Mac.`);return u.finalize(),new Blob([l.buffer],{type:`video/mp4`})}finally{p.state!==`closed`&&p.close()}}var pp=111194.93;function mp(e,t){return[(t[1]-e[1])*pp*Math.cos(e[0]*Math.PI/180),(t[0]-e[0])*pp]}function hp(e,t){return Math.hypot(...mp(e,t))}function gp(e){let t=e[0],n=0,r=0,i=0;for(let a=0;a<e.length-1;a++){let[o,s]=mp(t,e[a]),[c,l]=mp(t,e[a+1]),u=o*l-c*s;n+=u,r+=(o+c)*u,i+=(s+l)*u}return[t[0]+i/(3*n)/pp,t[1]+r/(3*n)/(pp*Math.cos(t[0]*Math.PI/180))]}function _p(e,t){if(e.nine===`rosso`&&e.n<=9&&(t===`gialli`||t===`rossi`))return gp(e.tees[t===`gialli`?0:1]);let{line:n}=e,r=n.slice(1).reduce((e,t,r)=>e+hp(n[r],t),0),i=Math.max(0,r-e.lengths[t]);for(let e=0;e<n.length-1;e++){let[t,r]=[n[e],n[e+1]],a=hp(t,r);if(i<=a)return a?[t[0]+(r[0]-t[0])*i/a,t[1]+(r[1]-t[1])*i/a]:t;i-=a}return n[0]}var vp={source:`Global Canopy Height, Meta e World Resources Institute, CC BY 4.0`,trees:[[41.818372,12.405469,4],[41.818372,12.414932,4],[41.818364,12.40534,5],[41.818356,12.404042,6],[41.818356,12.405201,3],[41.818356,12.405265,4],[41.818356,12.405308,5],[41.818356,12.405362,6],[41.818348,12.405179,3],[41.818348,12.405244,4],[41.818348,12.405286,5],[41.81834,12.405158,3],[41.818332,12.411488,6],[41.818324,12.406821,18],[41.818324,12.408022,3],[41.818316,12.404696,3],[41.818292,12.40446,6],[41.818292,12.404568,5],[41.818276,12.404214,7],[41.818276,12.404289,6],[41.818276,12.406746,18],[41.81826,12.405329,6],[41.81826,12.40667,17],[41.818252,12.405351,7],[41.818236,12.41756,4],[41.818212,12.410983,3],[41.818204,12.410962,3],[41.81818,12.410458,19],[41.818172,12.405404,6],[41.818164,12.406445,16],[41.818164,12.41064,4],[41.818164,12.417431,7],[41.818148,12.405437,8],[41.818132,12.409492,16],[41.818116,12.405469,9],[41.818092,12.410404,19],[41.818084,12.406306,11],[41.818084,12.407271,11],[41.818068,12.407121,11],[41.81806,12.406252,12],[41.81806,12.407239,12],[41.81806,12.410007,13],[41.81806,12.410265,12],[41.818012,12.409299,5],[41.818012,12.411713,4],[41.817988,12.409921,11],[41.81798,12.406821,9],[41.817972,12.407164,15],[41.817964,12.409664,8],[41.817964,12.411777,4],[41.817924,12.406928,8],[41.817916,12.409052,4],[41.817916,12.409514,6],[41.817916,12.410308,10],[41.817908,12.409074,5],[41.817908,12.409986,3],[41.817884,12.408537,4],[41.817884,12.417528,3],[41.817868,12.40667,11],[41.817868,12.417496,3],[41.817868,12.417539,4],[41.81786,12.417517,4],[41.817852,12.406434,11],[41.817852,12.41181,3],[41.817852,12.417474,3],[41.817837,12.410308,9],[41.817829,12.408634,6],[41.817821,12.408655,7],[41.817821,12.408881,3],[41.817805,12.407143,13],[41.817805,12.407947,7],[41.817757,12.417549,10],[41.817741,12.408172,9],[41.817733,12.405662,19],[41.817733,12.406113,7],[41.817733,12.408344,10],[41.817685,12.407475,6],[41.817669,12.407239,17],[41.817637,12.406992,14],[41.817605,12.410254,8],[41.817581,12.405404,17],[41.817581,12.41049,3],[41.817509,12.404868,8],[41.817509,12.404911,9],[41.817509,12.40755,12],[41.817501,12.407443,15],[41.817493,12.405233,23],[41.817493,12.407808,10],[41.817493,12.408527,3],[41.817493,12.417496,6],[41.817485,12.406424,4],[41.817477,12.406209,4],[41.817477,12.406241,5],[41.817469,12.410436,4],[41.817461,12.406273,6],[41.817461,12.408087,13],[41.817461,12.417474,7],[41.817429,12.409428,6],[41.817429,12.417442,8],[41.817397,12.408698,3],[41.817381,12.408709,4],[41.817365,12.405351,3],[41.817365,12.405383,4],[41.817349,12.410608,12],[41.817349,12.410747,11],[41.817341,12.406241,10],[41.817341,12.40917,3],[41.817325,12.405555,6],[41.817325,12.409417,4],[41.817325,12.409535,6],[41.817317,12.405726,8],[41.817317,12.405898,6],[41.817317,12.409557,7],[41.817309,12.405651,6],[41.817309,12.405877,6],[41.817309,12.405941,7],[41.817309,12.408795,4],[41.817301,12.409599,8],[41.817285,12.41387,3],[41.817277,12.413891,4],[41.817269,12.406091,9],[41.817261,12.410876,4],[41.817221,12.404997,12],[41.817221,12.409202,6],[41.817213,12.409181,6],[41.817205,12.404889,10],[41.817197,12.403892,11],[41.817197,12.404804,11],[41.817197,12.409438,5],[41.817189,12.405244,11],[41.817189,12.409943,12],[41.817181,12.403806,8],[41.817181,12.404364,9],[41.817181,12.404761,11],[41.817173,12.406724,9],[41.817173,12.409428,6],[41.817165,12.405426,10],[41.817149,12.405469,11],[41.817141,12.404578,10],[41.817133,12.410876,10],[41.817133,12.415844,4],[41.817133,12.415876,5],[41.817117,12.41549,6],[41.817109,12.409739,14],[41.817101,12.406928,3],[41.817101,12.414771,3],[41.817101,12.416026,7],[41.817093,12.406949,4],[41.817085,12.403559,15],[41.817085,12.405919,10],[41.817085,12.407121,6],[41.817085,12.416165,11],[41.817069,12.406016,12],[41.817061,12.409557,6],[41.817061,12.414588,3],[41.817053,12.40607,13],[41.817053,12.410823,13],[41.817029,12.403334,24],[41.816973,12.416788,3],[41.816957,12.406477,5],[41.816957,12.406617,5],[41.816957,12.410039,3],[41.816949,12.406574,4],[41.816941,12.410919,8],[41.816933,12.409771,5],[41.816917,12.406724,10],[41.816901,12.409953,8],[41.816893,12.407958,12],[41.816885,12.402905,6],[41.816885,12.41078,4],[41.816869,12.402862,6],[41.816861,12.410747,5],[41.816853,12.408087,13],[41.816853,12.410726,5],[41.816845,12.407035,8],[41.816829,12.410415,5],[41.816821,12.407218,10],[41.816821,12.410147,5],[41.816821,12.410865,4],[41.816813,12.410833,4],[41.816805,12.410061,7],[41.816805,12.410651,3],[41.816789,12.407647,7],[41.816773,12.407722,7],[41.816773,12.410801,5],[41.816765,12.410522,9],[41.816765,12.410769,5],[41.816757,12.408537,12],[41.816749,12.402551,30],[41.816741,12.407872,4],[41.816741,12.408752,13],[41.816741,12.419974,3],[41.816733,12.407979,6],[41.816733,12.408602,14],[41.816717,12.408784,14],[41.816717,12.413065,3],[41.816709,12.413086,4],[41.816701,12.408151,5],[41.816701,12.408859,15],[41.816701,12.415715,3],[41.816693,12.40813,5],[41.816661,12.413698,9],[41.816653,12.408398,8],[41.816653,12.410833,10],[41.816629,12.408516,10],[41.816621,12.409385,11],[41.816597,12.401842,30],[41.816597,12.408666,11],[41.816581,12.401993,24],[41.816581,12.408795,11],[41.816565,12.409782,3],[41.816565,12.419813,3],[41.816557,12.408913,10],[41.816549,12.416831,3],[41.816541,12.40814,3],[41.816541,12.409052,11],[41.816541,12.409814,4],[41.816541,12.419824,4],[41.816533,12.409953,8],[41.816525,12.419845,5],[41.816517,12.40916,11],[41.816517,12.415683,3],[41.816509,12.407915,9],[41.816509,12.413751,10],[41.816509,12.419878,6],[41.816501,12.410361,4],[41.816493,12.410286,3],[41.816485,12.409428,10],[41.816485,12.41049,3],[41.816477,12.409471,11],[41.816461,12.408087,5],[41.816453,12.41079,10],[41.816453,12.413601,8],[41.816397,12.416777,4],[41.816397,12.419803,3],[41.816381,12.404535,8],[41.816373,12.419803,4],[41.816357,12.404428,3],[41.816349,12.404718,7],[41.816349,12.408827,9],[41.816349,12.419824,5],[41.816333,12.401242,10],[41.816333,12.419878,6],[41.816317,12.409846,13],[41.816301,12.405029,6],[41.816293,12.4024,3],[41.816285,12.404997,6],[41.816269,12.404954,5],[41.816269,12.408999,15],[41.816269,12.410071,16],[41.816261,12.405297,8],[41.816261,12.410243,15],[41.816253,12.410898,10],[41.816245,12.401006,11],[41.816245,12.415264,3],[41.816237,12.400973,11],[41.816229,12.409213,10],[41.816229,12.409406,13],[41.816229,12.410458,15],[41.816229,12.414438,4],[41.816221,12.400866,4],[41.816221,12.4152,3],[41.816221,12.415372,12],[41.816213,12.409632,10],[41.816205,12.405437,5],[41.816197,12.405458,6],[41.816197,12.40564,12],[41.816181,12.408623,3],[41.816181,12.411252,10],[41.816173,12.409739,4],[41.816165,12.40976,5],[41.816165,12.410823,14],[41.816149,12.405812,15],[41.816149,12.409814,9],[41.816149,12.411423,9],[41.816133,12.419781,8],[41.816117,12.405952,15],[41.816117,12.411574,10],[41.816101,12.410029,18],[41.816093,12.408527,4],[41.816093,12.408795,8],[41.816085,12.406134,5],[41.816085,12.406273,14],[41.816085,12.408548,5],[41.816085,12.411777,13],[41.816077,12.406113,5],[41.816077,12.410232,15],[41.816069,12.407958,8],[41.816069,12.411917,11],[41.816061,12.40873,9],[41.816037,12.400416,11],[41.816037,12.409213,4],[41.816029,12.409192,4],[41.816021,12.40651,17],[41.816005,12.409181,5],[41.815997,12.401456,5],[41.815997,12.40667,14],[41.815989,12.40019,10],[41.815989,12.403613,3],[41.815989,12.40681,16],[41.815989,12.412164,11],[41.815981,12.400019,5],[41.815973,12.411112,6],[41.815973,12.415919,7],[41.815965,12.403913,18],[41.815965,12.412539,4],[41.815957,12.409739,4],[41.815957,12.412561,5],[41.815941,12.406939,10],[41.815941,12.409975,11],[41.815941,12.416047,8],[41.815933,12.416176,8],[41.815917,12.399858,7],[41.815909,12.403398,4],[41.815909,12.410104,14],[41.815901,12.413076,18],[41.815893,12.403302,13],[41.815893,12.416316,8],[41.815885,12.39974,6],[41.815877,12.416444,6],[41.815869,12.416573,8],[41.815846,12.404932,3],[41.815846,12.407851,7],[41.815846,12.408001,3],[41.815838,12.412067,13],[41.81583,12.409642,8],[41.815814,12.408065,4],[41.815814,12.410662,11],[41.815798,12.402347,3],[41.815798,12.402862,4],[41.815798,12.403108,4],[41.815798,12.407883,11],[41.815798,12.413591,10],[41.81579,12.40298,6],[41.81579,12.409835,7],[41.815782,12.399568,17],[41.815782,12.403119,5],[41.815782,12.413633,11],[41.815766,12.400673,8],[41.815758,12.400813,16],[41.815758,12.402733,3],[41.815758,12.402765,4],[41.81575,12.399386,14],[41.81575,12.404986,12],[41.815742,12.419695,10],[41.815734,12.411048,9],[41.815726,12.40239,10],[41.815718,12.402572,9],[41.81571,12.399922,9],[41.81571,12.414127,19],[41.815694,12.399235,3],[41.81567,12.405909,10],[41.815654,12.405018,13],[41.815654,12.408022,4],[41.815646,12.402229,3],[41.815646,12.405394,3],[41.815646,12.406037,21],[41.815646,12.412078,15],[41.81563,12.403967,12],[41.81563,12.406198,14],[41.815622,12.399665,9],[41.815622,12.410619,16],[41.815614,12.400169,5],[41.815614,12.412872,3],[41.81559,12.404879,10],[41.81559,12.406928,7],[41.815582,12.399471,7],[41.815582,12.403892,14],[41.815566,12.412024,15],[41.815558,12.410608,18],[41.81555,12.41491,10],[41.815534,12.398817,17],[41.815534,12.4018,5],[41.815534,12.403741,16],[41.815526,12.41962,3],[41.815518,12.413741,4],[41.815518,12.419599,3],[41.81551,12.403613,12],[41.81551,12.410823,11],[41.81551,12.413773,5],[41.815502,12.400931,9],[41.815502,12.404653,6],[41.815502,12.415168,9],[41.815502,12.419609,4],[41.815486,12.407797,14],[41.815486,12.413794,6],[41.815478,12.415457,10],[41.815478,12.41962,5],[41.81547,12.403559,12],[41.81547,12.419599,5],[41.815454,12.403484,13],[41.815454,12.415522,11],[41.815446,12.398549,5],[41.815446,12.415608,11],[41.815438,12.398989,8],[41.815438,12.415661,12],[41.815438,12.419609,6],[41.81543,12.401724,10],[41.81543,12.402615,6],[41.815422,12.401596,7],[41.815422,12.402497,8],[41.815422,12.415769,13],[41.815414,12.398506,7],[41.815406,12.40711,10],[41.815406,12.419599,7],[41.81539,12.401006,7],[41.81539,12.40328,12],[41.815382,12.402379,7],[41.815382,12.410436,17],[41.815382,12.414009,9],[41.815374,12.413966,9],[41.815366,12.410554,3],[41.815366,12.414063,10],[41.815358,12.41402,10],[41.815334,12.402604,3],[41.815334,12.402701,3],[41.815334,12.403087,4],[41.815326,12.398334,11],[41.815302,12.399171,13],[41.815294,12.407808,14],[41.815286,12.401038,3],[41.815286,12.416219,9],[41.81527,12.401049,4],[41.81527,12.406091,7],[41.81527,12.40681,6],[41.81527,12.408537,6],[41.815262,12.41049,9],[41.815238,12.39901,4],[41.815238,12.416155,14],[41.815238,12.419513,6],[41.815222,12.405716,19],[41.815222,12.406338,9],[41.815222,12.406606,6],[41.815214,12.406628,7],[41.815206,12.398527,6],[41.815206,12.398903,14],[41.815206,12.405254,10],[41.815206,12.419577,8],[41.815198,12.406166,3],[41.815174,12.405834,6],[41.815158,12.401209,11],[41.815158,12.404868,25],[41.815158,12.405018,21],[41.81515,12.407743,13],[41.81515,12.407861,3],[41.815142,12.401821,15],[41.815142,12.40475,20],[41.815134,12.410436,8],[41.815126,12.404278,6],[41.815126,12.416326,16],[41.815118,12.398731,12],[41.815118,12.40651,3],[41.815118,12.41285,17],[41.81511,12.419427,5],[41.815102,12.407314,3],[41.815094,12.398527,10],[41.815094,12.40401,3],[41.815094,12.406392,3],[41.815094,12.406434,4],[41.815094,12.408527,9],[41.815086,12.41947,6],[41.815078,12.406402,4],[41.815078,12.419448,6],[41.81507,12.414191,4],[41.81507,12.414288,7],[41.815062,12.409621,3],[41.81503,12.398334,3],[41.81503,12.41947,7],[41.815014,12.408988,4],[41.81499,12.401596,3],[41.81499,12.414653,10],[41.814982,12.416047,6],[41.814974,12.39916,5],[41.814974,12.401413,4],[41.814974,12.41049,4],[41.814966,12.414449,12],[41.814958,12.403795,18],[41.81495,12.401789,10],[41.814942,12.401199,5],[41.814934,12.408924,13],[41.814926,12.414449,13],[41.814918,12.414824,4],[41.81491,12.40107,9],[41.81491,12.414696,3],[41.814902,12.398635,3],[41.814894,12.400984,6],[41.814894,12.401424,3],[41.814894,12.414674,3],[41.814878,12.400931,6],[41.814878,12.414181,6],[41.814878,12.414899,5],[41.814878,12.419406,4],[41.81487,12.401091,10],[41.814862,12.419416,5],[41.814854,12.398881,7],[41.814846,12.399343,4],[41.814846,12.401252,3],[41.814846,12.419427,6],[41.81483,12.416466,12],[41.814822,12.414202,12],[41.814822,12.419438,7],[41.814814,12.401703,4],[41.814806,12.401285,4],[41.814798,12.410404,12],[41.814782,12.401295,5],[41.814766,12.410415,13],[41.814758,12.401113,10],[41.814758,12.414985,3],[41.814734,12.401124,11],[41.814718,12.401531,10],[41.81471,12.415683,4],[41.814702,12.409127,11],[41.814702,12.414095,6],[41.814694,12.408784,4],[41.814694,12.414116,7],[41.814686,12.401134,13],[41.814686,12.416423,6],[41.814678,12.416402,6],[41.814654,12.403752,10],[41.814646,12.400405,3],[41.814622,12.410372,11],[41.814622,12.415522,10],[41.814622,12.41638,7],[41.814614,12.407851,5],[41.814614,12.407904,7],[41.814614,12.415254,5],[41.814598,12.401435,3],[41.814598,12.41417,7],[41.81459,12.401456,4],[41.81459,12.406799,9],[41.814582,12.41019,11],[41.814582,12.416369,8],[41.814574,12.415683,12],[41.814566,12.403623,12],[41.814566,12.406906,4],[41.814566,12.407067,5],[41.814558,12.406649,14],[41.814534,12.400061,3],[41.814534,12.407175,16],[41.814534,12.409213,3],[41.814534,12.414374,6],[41.814526,12.403784,9],[41.814526,12.407722,20],[41.814526,12.409235,4],[41.814518,12.403945,3],[41.814518,12.40607,8],[41.814518,12.415554,3],[41.81451,12.399954,3],[41.814502,12.399933,3],[41.814502,12.415618,5],[41.814494,12.405404,30],[41.814486,12.41564,6],[41.814478,12.406209,10],[41.814462,12.404632,23],[41.814454,12.404932,19],[41.814454,12.405555,17],[41.814454,12.415457,9],[41.814446,12.398495,12],[41.814438,12.412829,3],[41.814438,12.412861,4],[41.814438,12.412893,5],[41.81443,12.407379,43],[41.81443,12.412915,6],[41.814422,12.411026,7],[41.814406,12.401574,6],[41.814406,12.419309,3],[41.81439,12.41932,4],[41.814374,12.414213,13],[41.814374,12.419255,3],[41.814366,12.41933,5],[41.81435,12.41035,3],[41.814342,12.410329,3],[41.814342,12.410372,4],[41.814342,12.410404,5],[41.814326,12.403055,3],[41.814326,12.412807,4],[41.814326,12.416305,10],[41.814294,12.398044,3],[41.814278,12.401767,8],[41.814262,12.403141,24],[41.814222,12.415382,9],[41.814214,12.398356,18],[41.814206,12.415254,7],[41.814206,12.415329,9],[41.81419,12.410061,3],[41.814182,12.409675,10],[41.814174,12.401853,13],[41.814166,12.410672,24],[41.814158,12.416262,10],[41.814094,12.415103,9],[41.814078,12.414352,10],[41.814062,12.412979,16],[41.814022,12.403913,11],[41.814014,12.412764,8],[41.814014,12.41623,10],[41.813998,12.409374,8],[41.813966,12.414406,8],[41.813966,12.414985,21],[41.813966,12.419148,3],[41.813958,12.419127,3],[41.813942,12.406349,7],[41.813942,12.406467,6],[41.813942,12.419137,4],[41.813934,12.407969,8],[41.813934,12.409267,6],[41.813934,12.419116,4],[41.81391,12.414846,10],[41.813902,12.406166,9],[41.813894,12.407475,18],[41.813894,12.414545,9],[41.813886,12.407636,14],[41.813886,12.414513,9],[41.813878,12.402057,10],[41.81387,12.419116,5],[41.813862,12.419094,5],[41.813854,12.406241,12],[41.813838,12.416165,8],[41.81383,12.416047,4],[41.813822,12.411445,11],[41.813798,12.419094,8],[41.81379,12.413258,15],[41.813766,12.407926,3],[41.81375,12.415908,12],[41.813734,12.402003,3],[41.813734,12.408752,12],[41.813734,12.416144,8],[41.813726,12.405029,18],[41.813719,12.409192,3],[41.813703,12.405265,23],[41.813695,12.40916,3],[41.813679,12.402143,11],[41.813679,12.40917,4],[41.813639,12.402272,3],[41.813631,12.410372,3],[41.813623,12.409911,11],[41.813615,12.402282,4],[41.813607,12.410125,15],[41.813607,12.411638,16],[41.813591,12.405716,4],[41.813591,12.41181,14],[41.813591,12.416101,6],[41.813583,12.415811,8],[41.813575,12.408945,16],[41.813575,12.411198,4],[41.813559,12.403194,26],[41.813559,12.405458,10],[41.813559,12.409717,3],[41.813559,12.411219,5],[41.813543,12.398173,6],[41.813543,12.409685,3],[41.813527,12.405769,3],[41.813527,12.408602,8],[41.813495,12.405812,7],[41.813479,12.405286,18],[41.813447,12.412046,4],[41.813431,12.403463,21],[41.813431,12.408816,28],[41.813431,12.414803,7],[41.813423,12.408966,14],[41.813423,12.41344,15],[41.813407,12.414814,8],[41.813383,12.419921,3],[41.813375,12.402207,10],[41.813375,12.419899,3],[41.813367,12.403548,18],[41.813359,12.410297,20],[41.813359,12.412367,10],[41.813359,12.41241,11],[41.813359,12.41991,4],[41.813343,12.412485,16],[41.813343,12.419878,4],[41.813327,12.406971,12],[41.813327,12.410061,30],[41.813327,12.414846,9],[41.813319,12.41991,5],[41.813311,12.419888,5],[41.813303,12.403881,30],[41.813271,12.414846,9],[41.813263,12.41594,10],[41.813239,12.413773,6],[41.813239,12.414867,10],[41.813231,12.404128,20],[41.813231,12.406821,9],[41.813231,12.409481,15],[41.813223,12.402304,15],[41.813183,12.410404,22],[41.813167,12.404439,5],[41.813167,12.412153,3],[41.813159,12.407915,10],[41.813143,12.404514,6],[41.813135,12.404557,8],[41.813127,12.410522,8],[41.813127,12.415876,11],[41.813111,12.40932,6],[41.813103,12.402411,8],[41.813087,12.412915,31],[41.813087,12.414073,20],[41.813047,12.408527,16],[41.813047,12.419813,9],[41.813039,12.410136,10],[41.813031,12.404696,13],[41.813023,12.402486,3],[41.813023,12.413043,29],[41.813015,12.407926,16],[41.813007,12.402497,4],[41.813007,12.404535,4],[41.812975,12.40254,6],[41.812951,12.408387,6],[41.812935,12.415017,6],[41.812927,12.410726,19],[41.812927,12.414824,5],[41.812927,12.415039,7],[41.812919,12.407443,6],[41.812919,12.410898,15],[41.812911,12.407379,4],[41.812911,12.418934,13],[41.812903,12.402561,7],[41.812903,12.407346,4],[41.812903,12.410297,10],[41.812887,12.403377,26],[41.812887,12.40357,22],[41.812879,12.410318,11],[41.812871,12.408344,9],[41.812863,12.403066,8],[41.812855,12.402615,6],[41.812855,12.409685,5],[41.812855,12.410544,4],[41.812847,12.410243,10],[41.812839,12.409728,7],[41.812839,12.410554,5],[41.812831,12.410393,14],[41.812823,12.410125,9],[41.812807,12.406778,7],[41.812807,12.410554,6],[41.812799,12.412829,4],[41.812791,12.408709,6],[41.812791,12.414889,10],[41.812783,12.402025,5],[41.812783,12.404128,17],[41.812775,12.411273,12],[41.812775,12.413387,4],[41.812767,12.403387,10],[41.812759,12.403527,3],[41.812759,12.409095,10],[41.812751,12.403484,3],[41.812751,12.411327,13],[41.812751,12.413451,8],[41.812743,12.402079,6],[41.812743,12.402733,12],[41.812735,12.415779,11],[41.812711,12.404439,18],[41.812703,12.403827,5],[41.812703,12.408741,6],[41.812687,12.404578,12],[41.812679,12.410114,10],[41.812655,12.402154,11],[41.812655,12.409793,3],[41.812647,12.404149,4],[41.812639,12.40976,3],[41.812631,12.404192,5],[41.812631,12.409782,4],[41.812623,12.404171,5],[41.812623,12.409889,5],[41.812623,12.414384,12],[41.812607,12.404889,19],[41.812591,12.415747,14],[41.812583,12.408484,16],[41.812575,12.404385,13],[41.812559,12.404611,22],[41.812551,12.402561,16],[41.812511,12.404889,3],[41.812503,12.408548,19],[41.812495,12.413816,3],[41.812495,12.419974,12],[41.812487,12.402304,13],[41.812487,12.410769,12],[41.812479,12.418697,6],[41.812479,12.419727,9],[41.812471,12.410533,5],[41.812471,12.418719,7],[41.812463,12.414245,19],[41.812447,12.419824,10],[41.812431,12.40239,14],[41.812415,12.408655,14],[41.812415,12.415629,10],[41.812407,12.405437,19],[41.812399,12.411413,7],[41.812399,12.41446,53],[41.812399,12.415586,10],[41.812391,12.411745,10],[41.812383,12.412207,18],[41.812367,12.405201,14],[41.812343,12.405383,21],[41.812335,12.408848,10],[41.812335,12.413988,8],[41.812335,12.419685,9],[41.812279,12.401467,22],[41.812279,12.406467,13],[41.812271,12.405877,7],[41.812271,12.406209,4],[41.812271,12.42006,10],[41.812263,12.409471,4],[41.812247,12.405941,8],[41.812247,12.415307,9],[41.812239,12.406273,10],[41.812231,12.403151,5],[41.812231,12.405995,9],[41.812231,12.406413,11],[41.812215,12.406703,4],[41.812207,12.406724,5],[41.812199,12.415264,10],[41.812199,12.415565,4],[41.812191,12.4077,15],[41.812183,12.40666,4],[41.812175,12.406885,10],[41.812175,12.407883,14],[41.812159,12.408065,14],[41.812143,12.407089,4],[41.812143,12.419631,5],[41.812127,12.40357,5],[41.812127,12.419642,6],[41.812127,12.419953,3],[41.812079,12.403645,6],[41.812071,12.403677,7],[41.812071,12.403806,13],[41.812063,12.408301,17],[41.812055,12.407282,6],[41.812047,12.401199,15],[41.812039,12.402368,9],[41.812039,12.407357,13],[41.812015,12.410608,17],[41.812015,12.410801,16],[41.811999,12.407679,4],[41.811991,12.4077,5],[41.811983,12.41093,14],[41.811983,12.414653,8],[41.811975,12.4021,6],[41.811967,12.41962,7],[41.811959,12.402036,4],[41.811943,12.411101,21],[41.811935,12.401928,9],[41.811935,12.407421,16],[41.811935,12.407926,3],[41.811935,12.412485,21],[41.811935,12.413129,16],[41.811935,12.414513,10],[41.811927,12.412614,19],[41.811919,12.4046,10],[41.811919,12.411209,19],[41.811919,12.413816,7],[41.811903,12.400823,11],[41.811903,12.412142,14],[41.811895,12.411981,23],[41.811895,12.414277,7],[41.811887,12.4018,8],[41.811879,12.411852,10],[41.811871,12.401971,6],[41.811871,12.419577,8],[41.811839,12.402014,8],[41.811831,12.408462,13],[41.811823,12.413462,3],[41.811807,12.408033,18],[41.811799,12.401692,10],[41.811791,12.40195,6],[41.811791,12.408859,5],[41.811783,12.400566,7],[41.811775,12.401778,11],[41.811775,12.401971,7],[41.811751,12.400448,3],[41.811751,12.40181,12],[41.811727,12.400416,3],[41.811727,12.408687,3],[41.811727,12.40902,7],[41.811719,12.407346,3],[41.811719,12.408655,3],[41.811703,12.400448,5],[41.811695,12.400426,5],[41.811695,12.401542,9],[41.811687,12.400383,5],[41.811671,12.400351,5],[41.811671,12.400394,6],[41.811671,12.414835,5],[41.811663,12.400373,6],[41.811655,12.414846,6],[41.811647,12.419888,3],[41.811639,12.409192,7],[41.811623,12.408677,10],[41.811615,12.414696,3],[41.811607,12.401993,10],[41.811607,12.414363,3],[41.811599,12.414578,9],[41.811591,12.408891,12],[41.811583,12.414545,10],[41.811583,12.414717,6],[41.811567,12.413784,10],[41.811559,12.400362,5],[41.811559,12.409664,4],[41.811551,12.398044,5],[41.811551,12.40136,3],[41.811551,12.40166,13],[41.811551,12.409642,4],[41.811543,12.398066,5],[41.811543,12.401338,3],[41.811527,12.413591,13],[41.811511,12.400308,5],[41.811495,12.419824,3],[41.811479,12.398248,8],[41.811463,12.409331,15],[41.811463,12.413333,3],[41.811455,12.400437,16],[41.811455,12.413312,3],[41.811447,12.41329,3],[41.811439,12.41947,8],[41.811431,12.410823,7],[41.811431,12.419867,4],[41.811424,12.398377,4],[41.811416,12.415522,11],[41.811408,12.418333,8],[41.8114,12.409514,15],[41.811392,12.409911,10],[41.811384,12.411756,6],[41.811368,12.398559,3],[41.811368,12.410415,10],[41.811368,12.413065,9],[41.811368,12.414138,15],[41.811368,12.417678,10],[41.811344,12.39857,4],[41.811344,12.410597,9],[41.811344,12.417753,14],[41.811328,12.410104,6],[41.811328,12.410179,8],[41.811328,12.412872,9],[41.811328,12.414063,13],[41.81132,12.398656,5],[41.81132,12.401027,13],[41.811312,12.398699,7],[41.811312,12.409857,11],[41.811312,12.411241,3],[41.811312,12.411434,3],[41.811304,12.41019,9],[41.811304,12.410812,3],[41.811304,12.410941,6],[41.811296,12.407454,3],[41.811296,12.410876,5],[41.811296,12.410908,6],[41.811296,12.411402,3],[41.811296,12.411885,6],[41.811296,12.419406,6],[41.811288,12.410833,4],[41.811288,12.411917,7],[41.811288,12.412056,6],[41.811288,12.413676,17],[41.81128,12.41079,4],[41.81128,12.412035,6],[41.81128,12.412646,15],[41.81128,12.418537,3],[41.811264,12.410823,5],[41.811264,12.410855,6],[41.811264,12.410941,8],[41.811264,12.41226,18],[41.811264,12.412453,20],[41.811264,12.418547,4],[41.811264,12.419406,7],[41.811248,12.398978,7],[41.811248,12.41079,5],[41.811232,12.401285,11],[41.811232,12.419406,8],[41.811224,12.418537,5],[41.811216,12.410919,9],[41.811216,12.413215,4],[41.8112,12.401446,10],[41.8112,12.413902,4],[41.811184,12.411198,3],[41.811184,12.413912,5],[41.811184,12.419727,6],[41.811176,12.411177,3],[41.811176,12.413773,11],[41.811168,12.399203,3],[41.811168,12.399257,5],[41.811168,12.413923,6],[41.811168,12.419695,6],[41.811168,12.419738,7],[41.81116,12.411187,4],[41.811152,12.403151,7],[41.811136,12.408634,4],[41.811136,12.40873,5],[41.811136,12.411209,5],[41.811136,12.412443,6],[41.811136,12.412936,4],[41.811128,12.412475,7],[41.81112,12.408645,5],[41.81112,12.408913,5],[41.81112,12.412958,5],[41.811104,12.408934,6],[41.811096,12.413623,3],[41.811088,12.40299,3],[41.811088,12.411295,6],[41.81108,12.413,4],[41.811072,12.409074,5],[41.811064,12.419363,6],[41.811064,12.419695,8],[41.811056,12.411992,6],[41.811048,12.399568,13],[41.811048,12.413011,6],[41.81104,12.409288,5],[41.811032,12.403645,3],[41.811032,12.413194,12],[41.811016,12.403141,3],[41.811016,12.409299,6],[41.811008,12.408698,6],[41.810992,12.399686,13],[41.810992,12.402121,11],[41.810992,12.408709,7],[41.810944,12.419395,4],[41.810936,12.399847,4],[41.810936,12.409717,4],[41.810936,12.419373,4],[41.810928,12.399954,4],[41.81092,12.399933,4],[41.81092,12.409771,5],[41.81092,12.41933,4],[41.81092,12.419642,7],[41.810912,12.399986,5],[41.810904,12.419288,4],[41.810888,12.400019,6],[41.810888,12.419255,4],[41.810856,12.419706,8],[41.81084,12.400276,4],[41.81084,12.40033,6],[41.810824,12.400244,4],[41.810824,12.400287,5],[41.810824,12.410168,3],[41.810808,12.408859,5],[41.810792,12.419223,4],[41.810784,12.410329,3],[41.810768,12.41035,5],[41.810752,12.410372,6],[41.810728,12.408945,6],[41.810728,12.410468,6],[41.81072,12.41049,7],[41.81072,12.410565,6],[41.810704,12.408988,8],[41.810696,12.399257,3],[41.810696,12.410608,9],[41.810696,12.418343,8],[41.81068,12.400491,5],[41.81068,12.414277,14],[41.810664,12.400458,5],[41.810664,12.409042,9],[41.810656,12.398227,7],[41.810648,12.400512,6],[41.81064,12.398087,21],[41.81064,12.400566,7],[41.810632,12.407089,15],[41.810632,12.409256,6],[41.810624,12.400598,8],[41.810616,12.409267,7],[41.810608,12.419159,5],[41.8106,12.411048,9],[41.8106,12.419137,5],[41.810592,12.413312,12],[41.810592,12.41917,6],[41.810584,12.412164,10],[41.810584,12.412346,10],[41.810584,12.412389,11],[41.810584,12.412722,4],[41.810584,12.412754,5],[41.810584,12.413269,12],[41.810584,12.419148,6],[41.810576,12.409363,6],[41.810576,12.412947,8],[41.810576,12.413515,9],[41.810568,12.411198,8],[41.810568,12.412818,8],[41.810552,12.400866,5],[41.810552,12.409975,3],[41.810552,12.410479,6],[41.810552,12.411295,11],[41.810552,12.411949,10],[41.810552,12.41918,8],[41.810544,12.400898,6],[41.810544,12.409524,3],[41.810544,12.409953,3],[41.810536,12.400931,7],[41.810536,12.409685,3],[41.810536,12.409986,4],[41.810536,12.410501,7],[41.810536,12.411702,7],[41.810536,12.411885,10],[41.810528,12.409546,4],[41.810528,12.410232,11],[41.81052,12.400963,8],[41.81052,12.410544,8],[41.810512,12.401113,6],[41.810512,12.401177,8],[41.810504,12.410125,8],[41.810496,12.418333,6],[41.810448,12.401446,3],[41.810448,12.410812,4],[41.81044,12.410833,5],[41.810432,12.399589,14],[41.810432,12.401478,5],[41.810432,12.410898,8],[41.810424,12.401499,6],[41.8104,12.399847,11],[41.810392,12.411681,10],[41.810384,12.40181,11],[41.810384,12.415457,17],[41.810376,12.411059,6],[41.810376,12.411992,5],[41.810368,12.411091,7],[41.810368,12.411938,3],[41.810368,12.412078,9],[41.81036,12.413591,4],[41.810352,12.411123,8],[41.810312,12.411413,10],[41.810304,12.402025,12],[41.810304,12.411359,10],[41.810272,12.399257,19],[41.810256,12.419084,8],[41.810224,12.400673,8],[41.810224,12.419073,9],[41.8102,12.400576,4],[41.810192,12.399761,13],[41.810192,12.419255,10],[41.810184,12.400512,5],[41.810168,12.400437,5],[41.81016,12.400458,6],[41.81016,12.40181,3],[41.810144,12.401821,4],[41.810144,12.405962,11],[41.810104,12.40078,8],[41.810088,12.40151,7],[41.810072,12.415296,17],[41.810056,12.406306,3],[41.81004,12.400984,7],[41.81004,12.406273,3],[41.810024,12.40136,8],[41.81,12.402572,8],[41.809992,12.407057,3],[41.809984,12.418161,5],[41.809976,12.406681,3],[41.809968,12.401285,9],[41.809928,12.418944,4],[41.80992,12.40298,12],[41.809912,12.404342,3],[41.809912,12.418097,4],[41.809912,12.419116,5],[41.809896,12.404471,3],[41.809896,12.419148,7],[41.80988,12.4018,7],[41.80988,12.412314,14],[41.809864,12.398956,9],[41.809864,12.401435,5],[41.809856,12.411756,17],[41.809848,12.401456,6],[41.809848,12.419019,3],[41.80984,12.418129,3],[41.809832,12.398903,10],[41.809832,12.404739,3],[41.809832,12.418107,3],[41.809832,12.418161,4],[41.809832,12.418987,3],[41.809824,12.41814,4],[41.809824,12.418966,3],[41.809816,12.418944,3],[41.8098,12.40342,4],[41.8098,12.418923,3],[41.8098,12.419137,8],[41.809784,12.401188,6],[41.809768,12.401199,7],[41.809768,12.403441,4],[41.809768,12.418966,4],[41.809768,12.419116,9],[41.80976,12.418944,4],[41.809752,12.418901,4],[41.809744,12.407936,6],[41.809736,12.402068,5],[41.809736,12.402819,3],[41.809736,12.403817,4],[41.80968,12.401134,8],[41.809664,12.399321,4],[41.809664,12.401606,3],[41.809664,12.401682,3],[41.809664,12.402411,3],[41.809648,12.402475,3],[41.809648,12.408966,14],[41.80964,12.401113,9],[41.80964,12.402497,4],[41.809632,12.399321,5],[41.809624,12.418064,3],[41.809616,12.408001,6],[41.809616,12.409299,4],[41.809616,12.418901,5],[41.8096,12.401102,10],[41.8096,12.40328,12],[41.8096,12.40931,5],[41.809592,12.403066,12],[41.809584,12.417893,4],[41.809568,12.398795,13],[41.809568,12.417904,5],[41.80956,12.402862,11],[41.809552,12.401778,8],[41.809552,12.401928,4],[41.809552,12.402894,12],[41.809552,12.417936,7],[41.809552,12.418901,6],[41.809536,12.408419,9],[41.809528,12.409921,11],[41.809528,12.41888,7],[41.80952,12.408569,6],[41.809512,12.402561,4],[41.809504,12.404074,4],[41.809504,12.409771,16],[41.809496,12.405072,12],[41.809488,12.410039,6],[41.809488,12.410125,9],[41.80948,12.403366,5],[41.809472,12.401499,6],[41.809472,12.402336,5],[41.809456,12.401467,6],[41.80944,12.399235,4],[41.80944,12.399321,9],[41.809424,12.403752,13],[41.809416,12.414824,3],[41.809408,12.404503,10],[41.809392,12.402014,7],[41.809392,12.410662,3],[41.809392,12.410694,4],[41.809392,12.418837,3],[41.809376,12.39915,8],[41.809376,12.418805,3],[41.80936,12.409557,8],[41.80936,12.410576,3],[41.809352,12.40416,11],[41.809344,12.398688,11],[41.809344,12.410586,4],[41.809328,12.407175,3],[41.809312,12.403194,14],[41.809312,12.407303,4],[41.809312,12.409825,4],[41.809304,12.409921,10],[41.809288,12.410157,16],[41.809272,12.400813,15],[41.809272,12.404568,6],[41.809272,12.405308,10],[41.809272,12.407497,3],[41.809256,12.401049,3],[41.809256,12.40151,5],[41.809256,12.40283,8],[41.809256,12.403591,7],[41.809256,12.407561,4],[41.809256,12.411026,7],[41.809248,12.410865,6],[41.80924,12.399343,5],[41.80924,12.407636,4],[41.80924,12.410511,10],[41.809224,12.399353,6],[41.809224,12.407668,5],[41.809224,12.419813,4]]},yp=`modulepreload`,bp=function(e,t){return new URL(e,t).href},xp={},Sp=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=bp(t,n),t in xp)return;xp[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:yp,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function Cp(e,t,n,r,i,a,o=28){e.save(),e.beginPath(),e.roundRect(n,r,i,a,o),e.clip(),e.shadowColor=`transparent`;let s=e.createLinearGradient(n,r,n+i,r+a);s.addColorStop(0,`rgba(4,26,23,.52)`),s.addColorStop(1,`rgba(9,35,32,.36)`),e.fillStyle=s,e.fill(),e.lineWidth=3,e.strokeStyle=`#ffffff52`,e.stroke(),e.restore()}function wp(e,t,n,r){e.save(),Cp(e,t,32,30,r?982:844,182,32),e.translate(32,30),e.shadowColor=`rgba(0,12,8,.95)`,e.shadowBlur=6*e.getTransform().a,e.shadowOffsetY=2,e.fillStyle=`#ffdc8d`,e.font=`italic 122px Georgia`,e.textAlign=`center`,e.fillText(String(n.n).padStart(2,`0`),108,130),e.fillStyle=`#fff6`,e.fillRect(213,32,1.5,118),e.textAlign=`left`,e.fillStyle=`#fffbe9`,e.font=`600 28px Helvetica`,e.fillText(r?`GREEN    /    STIMA DAI GIALLI`:`PERCORSO ROSSO     ·     PAR `+n.par,253,55),(r?[[`Inizio`,r.front],[`Centro`,r.centre],[`Fondo`,r.back]]:[[`Gialli`,n.lengths.gialli],[`Rossi`,n.lengths.rossi]]).forEach(([t,n],i)=>{let a=253+i*(r?240:288);r||(e.fillStyle=i?`#ff7570`:`#ffda67`,e.beginPath(),e.arc(a+9,96,9,0,2*Math.PI),e.fill()),e.fillStyle=`#ffebc1`,e.font=`500 27px Helvetica`,e.fillText(t,a+(r?0:30),105),e.font=`600 46px Helvetica`,e.fillStyle=`#fff`,e.fillText(Math.round(n)+` m`,a,156)}),e.restore()}var Tp=t((()=>{})),Ep=n({makeStrategy:()=>Dp});function Dp({plan:e,hole:t,V:n,cam:r,strokes:i,ground:a,ballAt:o,ballMesh:s,flag:c,tail:l,alive:u,draw:d,renderer:f,ease:p,clock:m,pheasants:h,worker:g}){let _=document.createElement(`canvas`),v=_.getContext(`2d`);_.width=f.domElement.width,_.height=f.domElement.height;let y=_.width/1920;v.scale(y,y);let b=`#ffdc8d`,x=`#fffff6`,S=([e,t])=>n(e,a(e,t)+.04,t),C=e=>{let t=e.clone().project(r);return[960*(1+t.x),600*(1-t.y),t.z]},w=(...e)=>Cp(v,f.domElement,...e);function T(e,t,n,r,i=x,a=`500`,o=`Helvetica`){v.save(),v.shadowColor=`#001409`,v.shadowOffsetY=2,v.shadowBlur=6*y,v.fillStyle=i,v.font=a+` `+r+`px `+o,v.strokeStyle=`#04191280`,v.lineJoin=`round`,v.lineWidth=2,v.strokeText(e,t,n),v.fillText(e,t,n),v.restore()}function E(e,t,n,r=[]){v.beginPath();let i=!0;for(let t of e){let[e,n,r]=C(t);if(r>=1||r<=-1){i=!0;continue}i?v.moveTo(e,n):v.lineTo(e,n),i=!1}v.setLineDash(r),v.lineWidth=t,v.strokeStyle=n,v.lineCap=`round`,v.stroke(),v.setLineDash([])}function D(e,t,n){E(Array.from({length:65},(n,r)=>S([e[0]+t*Math.cos(r*Math.PI/32),e[1]+t*Math.sin(r*Math.PI/32)])),6,b),v.fillStyle=`#ffdc8d42`,v.fill();let[r,i]=C(S(e));v.save(),v.textAlign=`center`,v.fillStyle=`rgba(6,28,26,.72)`,v.beginPath(),v.roundRect(r-95,i-96,190,54,24),v.fill(),T(n,r,i-58,32,x,`600`),v.restore()}let O=String(t.n).padStart(2,`0`),k=[],A=i.length,j=A-t.par,ee=A===1?`Hole in one`:{"-3":`Albatros`,"-2":`Eagle`,"-1":`Birdie`,0:`Par`,1:`Bogey`,2:`Doppio bogey`}[j]??A+` colpi`,M=e=>(e<20?e.toFixed(1).replace(`.`,`,`):Math.round(e))+` m`,te=4;for(let[e,t]of i.entries())t.start=te,k.push(te),t.lead=t.putt?.95:1.55,te+=t.lead+t.move+.85,!t.putt&&t.dist>40&&e<A-1&&(t.reverse=te,k.push(te),te+=3.8);return window.filmSeconds=te+3.4,(a,N=!1,ne=!1)=>{let re=a<4,ie=a>=te,ae=Math.max(0,i.findLastIndex(e=>e.start<=a)),P=i[ae],oe=!ie&&a>=P.reverse,se=oe?P.t0+P.move*(a-P.reverse)/3.8:P.t0+a-P.start-P.lead,ce=Math.max(P.t0,Math.min(se,P.t1)),F=o(ce),le=F.k,ue=se-P.t0,de=S(P.a),fe=S(P.b),pe=n(P.u[0],0,P.u[1]),me=n(-pe.z,0,pe.x);r.near=.025,r.fov=47;let he;if(re){let e=S(i.at(-1).b),t=Math.max(50,de.distanceTo(e)),a=e.clone().sub(de).normalize(),o=n(-a.z,0,a.x);he=de.clone().lerp(e,.43),r.position.copy(he).addScaledVector(a,t*(-.58+.01*se)).addScaledVector(o,t*.48),r.position.y+=t*(.66-.01*se),r.fov=54}else if(oe)he=de.clone().lerp(fe,.5),r.position.copy(he).addScaledVector(me,-P.dist*.77).addScaledVector(pe,-P.dist*(.2-.22*le)),r.position.y+=P.dist*.39,he.y+=P.dist*.04,r.fov=52;else if(P.putt){let e=Math.min(1,F.f);if(r.position.copy(de).lerp(fe,e).addScaledVector(pe,-1.25+.94*e).addScaledVector(me,.8-.6*e),r.position.y+=1.04-.62*e,he=de.clone().lerp(fe,e).addScaledVector(pe,Math.min(.65,P.dist*(1-e)*.23)),ie){let e=p(a,te,te+3.2);r.position.addScaledVector(pe,-6*e),r.position.y+=1.6*e,he.y+=e*.65}}else{let e=p(le,0,.52),t=p(le,.52,1),i=6+e*(ae?39:60)-t*(ae?30:44),a=1+e*(ae?32:48)-t*(ae?29:40),s=n(0,0,0);for(let e=-8;e<=8;e++){let t=Math.max(P.t0,Math.min(P.t1,se+e*.035));s.addScaledVector(o(t).p,(9-Math.abs(e))/81)}r.position.copy(s).addScaledVector(pe,-i).addScaledVector(me,-a),r.position.y=2.1+s.y+e*17-t*10,he=s.clone().addScaledVector(pe,3+e*6-t*7),he.y+=.49+e*2-t*2}if(ne)return he;r.lookAt(he),r.updateProjectionMatrix(),m.value=a,u(ce,F),l.visible=!1,c.visible=!P.putt,g&&(g.visible=!1);for(let e of h)e.g.visible=!1;if(s.visible=!re&&!ie,!re&&!P.putt&&s.scale.multiplyScalar(1.38),d(r),v.drawImage(f.domElement,0,0,1920,1200),re){let e=i.flatMap(e=>Array.from({length:61},(t,n)=>{let{x:r,z:i}=o(e.t0+e.move*n/60).p;return S([r,i])}));E(e,9,`#122c2688`),E(e,5,x,[14,13]),D(P.a,3,`Tee`);for(let[e,t]of i.entries())!t.putt&&t.dist>35&&D(t.b,5,`Colpo `+(e+1))}else if(!P.putt&&le>0){let e=Array.from({length:320},(e,t)=>o(P.t0+P.move*le*t/319).p);e.push(s.position),v.save(),v.globalAlpha=1-p(le,.83,1),E(e,14,`#142d3877`),E(e,9,`#ffb73b`),E(e,3,`#fffada`);let[t,n]=C(s.position);v.shadowColor=`#ffbf47`,v.shadowBlur=22*y,v.strokeStyle=x,v.lineWidth=3;let r=v.createRadialGradient(t-3,n-4,1,t,n,10);r.addColorStop(0,`#ffffff`),r.addColorStop(.68,`#fffcec`),r.addColorStop(1,`#a5bac1`),v.fillStyle=r,v.beginPath(),v.arc(t,n,10,0,Math.PI*2),v.fill(),v.beginPath(),v.arc(t,n,17,0,Math.PI*2),v.stroke(),v.restore()}!re&&P.putt&&ue<.7&&(v.save(),v.globalAlpha=.78*(1-p(ue,-.2,.7)),E(Array.from({length:60},(e,t)=>o(P.t0+P.move*t/59).p),5,b,[10,13]),v.restore()),re?wp(v,f.domElement,t):(v.save(),v.translate(-34,-26),w(66,56,302,104,30),T(O,92,134,76,b,`italic`,`Georgia`),T(`ROSSO`,211,100,26,x,`600`),T(`PAR `+t.par,211,136,27,b,`600`),v.restore());let ge=Math.hypot(...P.b.map((e,t)=>e-i.at(-1).b[t])),_e=P.putt?`PUTT`:`COLPO`,ve=re?`LA MIA BUCA    /    ROSSO`:ie?`RISULTATO    /    BUCA `+O:(oe?`REPLAY    /    `:``)+_e+` `+(ae+1)+` DI `+A,ye=re?e.title:ie?ee:P.club,be=i.filter(e=>e.putt).length,xe=re?`Golf Club Parco de’ Medici · Roma`:ie?A+(A===1?` colpo`:` colpi`)+`  ·  `+be+` putt`:ge<.05?`In buca`:M(ge)+` alla bandiera dopo il colpo`,Se=re?`Par `+t.par:ie?(j>0?`+`:``)+j:M(P.dist);v.save(),re?v.translate(840,0):!oe&&!ie&&(v.translate(365,30),v.scale(.93,.93),v.translate(-66,-901)),w(66,901,982,236),T(ve,108,954,31,b,`600`),T(ye,105,1031,66,x,`italic`,`Georgia`),v.save(),v.textAlign=`right`,T(Se,1e3,1031,57,x,`500`),v.restore(),v.font=`500 37px Helvetica`,T(xe,108,1096,37*Math.min(1,896/v.measureText(xe).width)),v.restore(),!re&&!P.putt&&le>0&&le<.98&&(w(1320,30,325,80,40),T(`QUOTA`,1340,82,26,b,`600`),T(Math.round(F.y)+` m`,1472,85,40));let Ce=Math.max(...k.map(e=>1-p(Math.abs(a-e),0,.23)));return Ce&&(v.fillStyle=`rgba(3,19,15,`+Ce+`)`,v.fillRect(0,0,1920,1200)),N?_:_.toDataURL(`image/jpeg`,.98)}}var Op=t((()=>{Tp()})),{round:kp,number:Ap,mobile:jp}=window.filmInput,Mp=Object.assign({"../3d/alberi/island_tree_01-lontano.bin":r,"../3d/alberi/island_tree_01-vicino.bin":i,"../3d/alberi/island_tree_02-lontano.bin":a,"../3d/alberi/island_tree_02-vicino.bin":o}),Np=jp?1280:2560,Pp=Np*5/8,Fp=new URLSearchParams(`sky&perfetta&strategy&nine=rosso&n=`+Ap),Z=Su.holes.find(e=>e.nine===(Fp.get(`nine`)??`blu`)&&e.n===+(Fp.get(`n`)??1)),Ip=Fp.has(`sky`),Lp=Fp.has(`film`)&&Z.nine===`rosso`&&Z.n<=9,Q=Ip&&Z.nine===`rosso`,Rp=Fp.has(`perfetta`),zp=111194.93,[Bp,Vp]=Z.line[0],Hp=zp*Math.cos(Bp*Math.PI/180),Up=([e,t])=>[(t-Vp)*Hp,-(e-Bp)*zp],Wp=Z.line.map(Up),Gp=new Map(Su.shapes.map(e=>[e.id,e])),Kp=7+Z.n*31+(Z.nine===`blu`?0:500),$=()=>(Kp=Kp*1664525+1013904223>>>0,Kp/2**32),qp=Up(kp.flag),Jp=Su.holes.map(e=>({...e,green:Gp.get(e.green).outer[0]})),Yp=Jp.find(e=>e.n===Ap);function Xp([e,t]){let n=1e9;for(let r=0;r<Wp.length-1;r++){let[i,a]=Wp[r],o=Wp[r+1][0]-i,s=Wp[r+1][1]-a,c=o*o+s*s,l=c?Math.max(0,Math.min(1,((e-i)*o+(t-a)*s)/c)):0;n=Math.min(n,Math.hypot(e-i-l*o,t-a-l*s))}return n}var Zp=Ip?240:100,Qp=Math.min(...Wp.map(e=>e[0]))-Zp,$p=Math.max(...Wp.map(e=>e[0]))+Zp,em=Math.min(...Wp.map(e=>e[1]))-Zp,tm=Math.max(...Wp.map(e=>e[1]))+Zp,nm=$p-Qp,rm=tm-em,im=Math.min(4,4096/Math.max(nm,rm)),am=Math.round(nm*im),om=Math.round(rm*im);function sm(e,t){let n=t.slice(0,-1).map(Up).map(([e,t])=>[(e-Qp)*im,(t-em)*im]),r=n.length,i=n.map((e,t)=>{let i=n[(t+r-1)%r],a=n[(t+1)%r],o=Math.hypot(a[0]-i[0],a[1]-i[1])||1;return[(a[0]-i[0])/o,(a[1]-i[1])/o]});e.moveTo(...n[0]);for(let t=0;t<r;t++){let a=(t+1)%r,o=n[t],s=n[a],c=Math.hypot(s[0]-o[0],s[1]-o[1])/3;e.bezierCurveTo(o[0]+i[t][0]*c,o[1]+i[t][1]*c,s[0]-i[a][0]*c,s[1]-i[a][1]*c,s[0],s[1])}e.closePath()}function cm(e,t){let n=new OffscreenCanvas(am,om).getContext(`2d`);n.fillStyle=n.strokeStyle=`#fff`,n.lineJoin=n.lineCap=`round`,e(n);let r=new OffscreenCanvas(am,om).getContext(`2d`,{willReadFrequently:!0});return r.fillRect(0,0,am,om),r.filter=`blur(${t*im}px)`,r.drawImage(n.canvas,0,0),r.getImageData(0,0,am,om).data}var lm=(e,t=0)=>n=>{for(let r of Su.shapes)r.kind===e&&(n.beginPath(),[...r.outer,...r.inner].forEach(e=>sm(n,e)),n.fill(`evenodd`),t&&(n.lineWidth=t*2*im,n.stroke()))},um=(e,t)=>n=>{n.lineWidth=t*im;for(let t of e)n.beginPath(),t.map(Up).forEach(([e,t],r)=>n[r?`lineTo`:`moveTo`]((e-Qp)*im,(t-em)*im)),n.stroke()},dm=e=>{lm(`water`)(e),um(Z.ditches,2.2)(e)},fm=cm(lm(`fairway`),.35),pm=cm(lm(`green`),.2),mm=cm(lm(`green`,2.6),.35),hm=cm(lm(`bunker`),.22),gm=cm(lm(`bunker`),1.1),_m=Z.nine===`rosso`&&Z.n===1,vm=Z.nine===`rosso`&&Z.n===2,ym=_m||vm,bm=Z.nine===`rosso`&&Z.n===3,xm=Z.nine===`rosso`&&Z.n===4,Sm=Z.nine===`rosso`&&Z.n===5,Cm=Z.nine===`rosso`&&Z.n===6,wm=Z.nine===`rosso`&&Z.n===8,Tm=Z.nine===`rosso`&&Z.n===9,Em=Tm||wm||bm||xm||Sm||Cm,Dm=Z.nine===`rosso`&&Z.n===7,Om=ym||Em||Dm,km=Em||Dm,Am=vm||km,jm=(xm||Sm)&&cm(um([Z.road],21),.15),Mm=(_m||xm)&&Jp.find(e=>e.nine===`rosso`&&e.n===(xm?6:2)),Nm=Mm&&Up(_p(Mm,`gialli`)),Pm=Mm&&Up(gp(Mm.green)),Fm=Cm?[...Z.tees,...Su.holes[4].tees]:Mm?[...Z.tees,...Mm.tees]:[...Z.tees,...Z.nextTees??[]],Im=cm(dm,.25),Lm=cm(dm,Tm?3.5:1.6),Rm=cm(e=>{e.beginPath(),Fm.forEach(t=>sm(e,t)),e.fill()},.25),zm=cm(e=>{ym&&(um(Z.paths.slice(0,1),10.8)(e),um([Z.paths[1].slice(0,3)],6.5)(e)),um(Z.paths,Z.office?7:2.4)(e),lm(`ruins`)(e),Z.landing&&um([Z.landing],2.2)(e)},.3),Bm=ym&&cm(um(Z.paths.slice(0,1),12),.45),Vm=cm(um([Z.line],118),16),Hm=cm(lm(`green`,3),2.5),Um=cm(e=>{e.beginPath(),Gp.get(Z.green).outer.forEach(t=>sm(e,t)),e.fill(),e.lineWidth=(Z.rise>1?15:9)*im,e.stroke()},Z.rise>1?3:2),Wm=[],Gm=vp.trees.map(([e,t,n])=>[...Up([e,t]),n]).filter(([e,t,n])=>n<=32&&Xp([e,t])<(Ip?230:92)),Km=new Set,qm=Mm&&Su.holes.find(e=>e.nine===Mm.nine&&e.n===Mm.n);for(let e of[...Z.cypresses??[],...qm?.cypresses??[]]){let t=(Z.grove??qm?.grove)?.some(([t])=>Math.hypot(...Up(t).map((t,n)=>t-Up(e)[n]))<10),n=[...Up(e),(t?17:11)+Km.size%3];Km.add(n),Gm.push(n)}var Jm=new Map,Ym=ym?Su.holes.filter(e=>e.nine===`rosso`&&e.n<3).flatMap(e=>e.seen??[]):km?Su.holes.flatMap(e=>e.seen??[]).filter(([e])=>Xp(Up(e))<200):[];for(let[e,t,n]of Ym)n!==`canne`&&Jm.set([...Up(e),t],n);Z.nine===`rosso`&&[...Z.trees,...Mm?.trees??[]].forEach((e,t)=>{let[n,r]=Up(e);Gm.some(([e,t])=>Math.hypot(n-e,r-t)<4)||Gm.push([n,r,10+t*7%8])});var Xm=new Map;for(let[e,t]of Z.grove??qm?.grove??[]){let n=[...Up(e),t];Xm.set(n,Xm.size%2),Gm.push(n)}if(Jm.size){let e=[...Jm.keys()],t=Gm.filter(([t,n])=>!(vm&&Xp([t,n])<26)&&!e.some(([e,r])=>Math.hypot(t-e,n-r)<11));Gm.length=0,Gm.push(...t,...e);for(let[e,t]of Jm)t===`cipresso`&&Km.add(e)}if(Ip)for(let e=0,t=0;t<(Q?900:420)&&e<14e3;e++){let e=Qp-160+$()*(nm+320),n=em-160+$()*(rm+320),r=Xp([e,n]);r<215||r>380||Math.sin(e*.021+1)*Math.cos(n*.025)<(Q?-.35:.05)||(Gm.push([e,n,7+$()*11]),t++)}var Zm=cm(e=>{for(let[t,n,r]of Gm)e.beginPath(),e.arc((t-Qp)*im,(n-em)*im,r*.3*im,0,7),e.fill()},1.8);function Qm(e,t,n,r){let i=new Uint8Array(am*om*4);for(let a=0;a<i.length;a+=4)i[a]=e[a],i[a+1]=t[a],i[a+2]=n[a],i[a+3]=r[a];let a=new wi(i,am,om);return a.magFilter=m,a.minFilter=g,a.generateMipmaps=!0,a.anisotropy=16,a.needsUpdate=!0,a}var $m=Z.hollows?.length?cm(e=>{for(let t of Z.hollows)e.beginPath(),sm(e,t),e.fill()},1.6):null,eh=Z.swale&&cm(um([Z.swale],10),5),th=Am&&cm(um([[...Z.tees[0].slice(0,1),...Z.line.slice(0,km?-1:1),Z.line.at(-1)]],km?48:27),km?3:1.6),nh=Qm(fm,pm,hm,Im),rh=Qm(Rm,zm,mm,Vm),ih=Qm(Zm,Lm,Am?th:$m??gm,ym?cm(um(Z.paths.slice(0,1),7),.12):jm||gm),ah=(e,t,n)=>{let r=Math.round((t-Qp)*im),i=Math.round((n-em)*im);return r<0||i<0||r>=am||i>=om?0:e[(i*am+r)*4]/255},oh=(e,t)=>Math.sin(e*.045+1.3)*Math.cos(t*.038)*.55+Math.sin(e*.11+t*.09)*.18,sh=Tm?-1.3:-.75,ch=Z.n+(Z.nine===`blu`?0:9),lh=ch*2.4,uh=.016+.005*(ch*7%4),dh=ch*1.1%3.1,fh=[Math.cos(dh),Math.sin(dh)],ph=(e,t)=>uh*Math.max(-11,Math.min(11,(e-qp[0])*Math.cos(lh)+(t-qp[1])*Math.sin(lh)))+.085*Math.sin(e*.33+t*.21+ch)+.06*Math.sin(t*.47-e*.12+ch*2),mh=Z.profile??(vm?[[0,0],[18,-.35],[40,-.95],[60,-1.05],[76,-1.1],[92,-.8],[112,-.5],[130,-.4]]:_m&&[[0,0],[40,-.35],[80,-.95],[125,-1.7],[165,-2.05],[188,-2],[212,-1.45],[232,-1.75],[252,-2.35],[272,-1.75],[292,-1.1],[325,-.75],[345,-.8]]);function hh(e,t){let n=1e9,r=0,i=0;for(let a=0;a<Wp.length-1;a++){let[o,s]=Wp[a],c=Wp[a+1][0]-o,l=Wp[a+1][1]-s,u=Math.hypot(c,l),d=Math.max(0,Math.min(1,((e-o)*c+(t-s)*l)/u/u)),f=Math.hypot(e-o-d*c,t-s-d*l);f<n&&(n=f,r=i+d*u),i+=u}r=Math.min(r,mh.at(-1)[0]);let a=Math.max(1,mh.findIndex(e=>e[0]>=r)),[o,s]=mh[a-1],[c,l]=mh[a],u=Math.max(0,Math.min(1,(r-o)/(c-o))),d=Math.max(0,Math.min(1,(n-42)/40)),f=e=>mh[Math.max(0,Math.min(mh.length-1,e))][1],p=(l-f(a-2))/2,m=(f(a+1)-s)/2;return((2*u**3-3*u*u+1)*s+(u**3-2*u*u+u)*p+(3*u*u-2*u**3)*l+(u**3-u*u)*m)*(1-d*d*(3-2*d))}var gh=(Z.mounds??[]).map(([e,t,n])=>{let[r,i]=Up(e),a=Math.hypot(r-qp[0],i-qp[1]);return km&&a<32?[r+(r-qp[0])/a*5,i+(i-qp[1])/a*5,t*.8,n*1.15]:[r,i,t,n]}),_h=(e,t)=>{let n=mh?hh(e,t):0;if(Z.mounds)for(let[r,i,a,o]of gh)n+=a*Math.exp(-((e-r)**2+(t-i)**2)/(o*o)*1.4)*(km?1-ah(Hm,e,t):1);let r=Math.max(ah(Hm,e,t),ah(Rm,e,t)),i=ah(gm,e,t),a=4*i*(1-i),o=$m?ah($m,e,t):0,s=.22*4*o*(1-o)-.72*o*o;return jm&&ah(jm,e,t)>.01?0:n+s-(eh?1.65*ah(eh,e,t):0)+oh(e,t)*(ym?1-ah(Bm,e,t):1)*(1-r*.8)*(1-ah(Lm,e,t))+r*.45+ah(Hm,e,t)*ph(e,t)+(Z.rise?(Z.rise*(Z.rise>1?1.3:1.6)-.45)*ah(Um,e,t):0)-i*i*1.45+a*.34-ah(Lm,e,t)**1.3*2.4},vh=_h,yh=.054,bh={value:0},xh={a:{value:new H(1e5,0)},d:{value:new H(1,0)},k:{value:0},len:{value:5},w:{value:.62}},Sh=new iu({antialias:!0,preserveDrawingBuffer:!0,powerPreference:`high-performance`});Sh.setPixelRatio((Fp.get(`dpr`)??1)*+(Fp.get(`ss`)??1)),Sh.setSize(Np,Pp),Sh.shadowMap.enabled=!0,Sh.shadowMap.type=1,Sh.toneMapping=Q?6:4,Sh.toneMappingExposure=Q?1.5:Ip?1.28:1.18,document.body.append(Sh.domElement);var Ch=bm||Cm||Dm||wm||Tm?Wp[1]:[qp[0]-Wp[0][0],qp[1]-Wp[0][1]],wh=Math.hypot(...Ch),Th=[Ch[0]/wh,Ch[1]/wh],Eh=Q?new U(-Th[1]*.8-Th[0]*.12,.8,Th[0]*.8-Th[1]*.12).normalize():new U(-Th[1]*.75+Th[0]*.45,.62,Th[0]*.75+Th[1]*.45).normalize();Lp&&Eh.set(.86*Th[0]-.34*Th[1],.34,.86*Th[1]+.34*Th[0]).normalize();var Dh=new Yn;Dh.background=new W(0),Ip&&(Dh.fog=new Jn(new W().setRGB(.5,.6,.72),.0012));var Oh=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`,kh=await new bu().setDataType(w).loadAsync(xu);kh.minFilter=kh.magFilter=m,kh.wrapS=c,kh.needsUpdate=!0;var Ah;{let{data:e,width:t,height:n}=kh.image,r=0,i=0;for(let a=0;a<t*n;a++)e[a*4]>r&&(r=e[a*4],i=a%t);let a=Math.atan2(Eh.z,Eh.x)/6.283185+.5-(i+.5)/t,o={value:9},s=new Yn;s.add(Ah=new xi(new ca(50,48,32),new va({side:1,uniforms:{time:bh,map:{value:kh},limit:o},vertexShader:`varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D map;uniform float time,limit;varying vec3 p;void main(){vec3 d=normalize(p);float u=atan(d.z,d.x)/6.283185+.5-(${a.toFixed(5)})+time*.0006,h=max(d.y,.004);
      vec3 c=textureLod(map,vec2(u,.5+asin(h)/3.14159265),0.).rgb;c=min(c*SKYGAIN,vec3(limit));c=mix(vec3(.5,.6,.72),c,smoothstep(-.01,.13,d.y)*.75+.25);gl_FragColor=vec4(c,1.);}`.replace(`SKYGAIN`,`.8`)}))),Ah.scale.setScalar(20),Dh.environment=new ys(Sh).fromScene(s).texture,Dh.environmentIntensity=Q?1.2:.95,o.value=3}var jh=new ho(Q?16772304:Lp?16761731:16766106,Q?3.9:Lp?4.7:Ip?3.5:3.8),Mh=(Qp+$p)/2,Nh=(em+tm)/2,Ph=Math.hypot(nm,rm)/2;jh.position.set(Mh,0,Nh).addScaledVector(Eh,600),jh.target.position.set(Mh,0,Nh),jh.castShadow=!0,Object.assign(jh.shadow.camera,{left:-Ph,right:Ph,top:Ph,bottom:-Ph,near:10,far:1300}),jh.shadow.mapSize.setScalar(jp?2048:Math.min(8192,Sh.capabilities.maxTextureSize)),jh.shadow.bias=-4e-4,jh.shadow.normalBias=.25,jh.shadow.radius=Q?3:2,Q&&(jh.shadow.normalBias=.16),Dh.add(jh,jh.target,new $a(Q?14738140:12177135,Q?8223304:4874288,Ip?1.8:1.6));var Fh=`uniform sampler2D mB;uniform vec4 box;varying vec3 wp;
`,Ih=0,Lh=e=>{Q&&e.isMeshStandardMaterial&&(e.userData.matte=!0);let t=`lit`+ Ih++;return e.customProgramCacheKey=()=>t,e.onBeforeCompile=t=>{t.uniforms.mB={value:rh},t.uniforms.box={value:new an(Qp,em,nm,rm)},t.vertexShader=`varying vec3 wp;
`+t.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wp=(modelMatrix*wq).xyz;`),t.fragmentShader=Fh+t.fragmentShader.replace(`#include <opaque_fragment>`,(Q?`if(!(outgoingLight.r>=0.&&outgoingLight.g>=0.&&outgoingLight.b>=0.))outgoingLight=diffuseColor.rgb*.4;outgoingLight=clamp(outgoingLight,vec3(0.),vec3(12.));
`:``)+(Ip?``:`outgoingLight*=smoothstep(.02,.75,texture2D(mB,(wp.xz-box.xy)/box.zw).a);
`)+`#include <opaque_fragment>`),e.userData.extra?.(t),e.userData.matte&&(t.fragmentShader=t.fragmentShader.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularColor*=.22;material.specularF90=.18;material.specularColorBlended*=.22;`))},e},Rh=(()=>{let e=2048,t=new OffscreenCanvas(e,e).getContext(`2d`);t.fillStyle=`rgb(96,96,96)`,t.fillRect(0,0,e,e),t.lineCap=`round`;for(let n=0;n<9e4;n++){let r=$()*e,i=$()*e,a=$()*6.283,o=14+$()*26,s=($()-.5)*12,c=Math.cos(a)*o,l=Math.sin(a)*o,u=40+175*(n/9e4)**1.3*(.55+.45*$()),d=($()-.5)*26;t.strokeStyle=`rgb(${u+d},${u},${u-Math.abs(d)})`,t.lineWidth=2.2+$()*2.4;for(let n of r<60?[0,e]:r>e-60?[0,-e]:[0])for(let a of i<60?[0,e]:i>e-60?[0,-e]:[0])t.beginPath(),t.moveTo(r+n,i+a),t.quadraticCurveTo(r+n+c*.5-l*s/o,i+a+l*.5+c*s/o,r+n+c,i+a+l),t.stroke()}let n=t.getImageData(0,0,e,e),r=[0,0,0];for(let e=0;e<n.data.length;e+=4)for(let t=0;t<3;t++)r[t]+=n.data[e+t];for(let t=0;t<3;t++)r[t]/=e*e;let i=new wi(new Uint8Array(n.data.buffer),e,e);return i.wrapS=i.wrapT=c,i.magFilter=m,i.minFilter=g,i.generateMipmaps=!0,i.anisotropy=16,i.needsUpdate=!0,{tex:{value:i},mean:`vec3(${r.map(e=>(e/255).toFixed(4)).join(`,`)})`}})(),zh=`vec3 turf(vec2 w,float size){vec3 a=texture2D(bl,w/size).rgb,b=texture2D(bl,mat2(.8,.6,-.6,.8)*w/(size*1.37)+.37).rgb;return (a+b)*.5/${Rh.mean};}\n`,Bh=`
      vec2 w=wp.xz,uv=(w-box.xy)/box.zw;vec4 A=texture2D(mA,uv),B=texture2D(mB,uv),C=texture2D(mC,uv);
      float far=clamp(length(vViewPosition)/140.,0.,1.);
      float s1=dot(w,fwd),s2=dot(w,vec2(-fwd.y,fwd.x));
      float n1=fbm(w*.07),n2=fbm(w*.8),n3=mix(vn(w*vec2(9.,14.))*.6+vn(w*31.)*.4,.5,far),n4=fbm(w*.23+40.);
      vec3 rough=mix(vec3(.022,.075,.01),vec3(.085,.18,.022),n2*.7+n3*.35-.05);
      rough=mix(rough,vec3(.16,.19,.045),smoothstep(.48,.75,n1)*.6);rough=mix(rough,vec3(.02,.085,.018),smoothstep(.5,.7,n4)*.55);
      float d1=smoothstep(-.3,.3,sin((s1*.86+s2*.5)*.55+n1*.5)),d2=smoothstep(-.3,.3,sin((s1*.86-s2*.5)*.55-n1*.5));
      vec3 fw=mix(vec3(.045,.165,.014),vec3(.085,.255,.026),${Ip?`.42+.1*(d1+d2)`:`d1*.5+d2*.5`});fw*=.84+.3*n3;fw=mix(fw,vec3(.12,.24,.035),smoothstep(.45,.8,n4)*.4);
      vec3 tg=turf(w,.42)*mix(vec3(1.),turf(w,2.6),.3),tf=turf(w,.95)*mix(vec3(1.),turf(w,5.),.45),tr=turf(w,1.9)*mix(vec3(1.),turf(w,8.),.5);
      float band=smoothstep(-.25,.25,sin((s1*${fh[0].toFixed(4)}+s2*${fh[1].toFixed(4)})*5.6)),speck=fbm(w*1.7+9.);
      vec3 gr=mix(vec3(.072,.17,.034),vec3(.084,.192,.04),band);gr=mix(gr,vec3(.105,.185,.045),smoothstep(.42,.75,speck)*.35);gr*=(.93+.14*n4)*mix(vec3(1.),tg,.62);
      vec3 co=vec3(.05,.135,.022)*mix(vec3(1.),tf,.8);fw*=mix(vec3(1.),tf,.72);rough*=mix(vec3(1.),tr,.85);
      float rip=sin(dot(w,vec2(.8,.6))*9.+fbm(w*.8)*9.);
      vec3 sand=vec3(.6,.45,.25)*(.84+.14*n2+.1*vn(w*24.)+.05*rip*(1.-far));
      vec3 pa=vec3(.34,.29,.22)*(.7+.55*n2);
      ${ym?`pa=mix(pa,vec3(.085,.088,.092)*(.8+.32*n3),C.a);
      `:``}
      ${Om?`rough=mix(rough,vec3(.058,.17,.029)*tf*(.82+.31*n2),C.b*.86);
      rough+=vec3(.064,.046,.017)*4.*C.b*(1.-C.b)*(.45+.8*n3);
      fw*=.94+.10*smoothstep(-.2,.2,sin(s2*.78+.12*n1));
      gr*=1.+.13*(speck-.5);`:``}
      ${Em&&!Am?`rough=mix(rough,vec3(.62,.44,.24)*(.68+.45*n3),smoothstep(.15,.74,C.b)*smoothstep(.33,.56,n3*.52+n2*.32+speck*.16));`:``}
      vec3 c=rough;float e=(n2-.5)*.35;
      c=mix(c,fw*.7,smoothstep(.08,.4,A.r+e));c=mix(c,fw,smoothstep(.45,.6,A.r+e*.3));
      c=mix(c,pa,smoothstep(.3,.7,B.g+e));c=mix(c,gr*.85,smoothstep(.4,.6,B.r));c=mix(c,co,smoothstep(.4,.6,B.b));c=mix(c,gr,smoothstep(.42,.58,A.g));
      c=mix(c,vec3(.035,.09,.014),smoothstep(.1,.35,A.b+e*.4)*(1.-A.g));float sd=smoothstep(.42,.58,A.b+e*.25);c=mix(c,sand,sd);
      c=mix(c,vec3(.1,.085,.045),smoothstep(.05,.5,A.a));c*=1.-.5*C.r*(1.-sd*.5);
      ${Ip?`{float dry=smoothstep(.46,.74,fbm(w*.045+11.)),wear=smoothstep(.55,.72,fbm(w*.31+5.)),keep=max(max(A.g,B.r),max(sd,max(A.a,B.g)));
      float mown=smoothstep(.4,.6,max(A.r,B.b));vec3 straw=mix(vec3(.2,.165,.075),vec3(.27,.21,.11),n2),earth=vec3(.17,.12,.07)*(.7+.6*n2);
      ${Am?`keep=max(keep,C.b);`:``}${Q?`dry*=.2;wear*=.4;`:``}c=mix(c,straw,dry*(1.-keep)*mix(.72,.3,mown));c=mix(c,earth,wear*dry*(1.-keep)*(1.-mown)*.7);
      float g0=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(g0)*vec3(1.05,1.,.72),(1.-sd)*(1.-B.g)*.24);c*=1.+.2*(fbm(w*.018)-.5);}`:``}
      ${wm||Tm?`c=mix(c,${Tm?`vec3(.15,.122,.092)`:`vec3(.32,.23,.14)`}*(.65+.55*n3),${Tm?`smoothstep(.2,.42,C.g)*.92`:`smoothstep(.26,.65,C.g)*(1.-smoothstep(.04,.44,A.a))*.85`});`:``}
      float bare=max(max(sd,smoothstep(.3,.6,B.g+e)),smoothstep(.02,.3,A.a));
      ${Z.office?`pa=vec3(.105,.11,.12);c=mix(c,pa,B.g);`:``}${Z.landing?`c=mix(c,vec3(.2,.165,.125)*(.7+.5*n3),smoothstep(.25,.7,B.g+e));`:``}
      ${jm?`float edge=abs(w.y+${Sm?`70.3+.395*w.x+.0005*w.x*w.x`:`46.6+.111*w.x`});
      float paint=step(abs(edge-9.4),.12)+step(abs(edge-1.1),.1)+step(abs(edge-5.3),.11)*step(mod(w.x,9.),3.);
      c=mix(c,vec3(.055,.058,.063)*(.9+.2*n3)+vec3(.58)*paint,C.a);
      bare=max(bare,C.a);`:``}`;{let e=Math.max(.6,Math.sqrt(nm*rm/9e5)),t=Math.ceil(nm/e),n=Math.ceil(rm/e),r=new oa(nm,rm,t,n);r.rotateX(-Math.PI/2),r.translate(Mh,0,Nh);let i=r.attributes.position;for(let e=0;e<i.count;e++)i.setY(e,_h(i.getX(e),i.getZ(e)));r.computeVertexNormals(),vh=(e,r)=>{let a=(e-Qp)/nm*t,o=(r-em)/rm*n,s=Math.max(0,Math.min(t-1,Math.floor(a))),c=Math.max(0,Math.min(n-1,Math.floor(o))),l=a-s,u=o-c,d=(e,n)=>i.getY((c+n)*(t+1)+s+e);return l+u<1?d(0,0)+(d(1,0)-d(0,0))*l+(d(0,1)-d(0,0))*u:d(1,1)+(d(0,1)-d(1,1))*(1-l)+(d(1,0)-d(1,1))*(1-u)};let a=new ba({roughness:.95,envMapIntensity:.6});a.userData.extra=e=>{Object.assign(e.uniforms,{mA:{value:nh},mC:{value:ih},bl:Rh.tex,fwd:{value:new H(...Th)},rkA:xh.a,rkD:xh.d,rkK:xh.k,rkL:xh.len,rkW:xh.w}),e.fragmentShader=`uniform sampler2D mA,mC;uniform vec2 fwd,rkA,rkD;uniform float rkK,rkL,rkW;uniform sampler2D bl;
`+Oh+zh+e.fragmentShader.replace(`#include <map_fragment>`,Bh+`if(length(w-vec2(${qp[0].toFixed(4)},${qp[1].toFixed(4)}))<${yh})discard;{vec2 rv=w-rkA;float ra=dot(rv,rkD),rb=dot(rv,vec2(-rkD.y,rkD.x));if(ra>-.2&&ra<rkL&&abs(rb)<rkW*1.25&&sd>.5){
      if(ra<rkK){if(abs(rb)<rkW){c*=.62+.5*smoothstep(-.5,.6,sin(rb*36.));c*=1.-.25*smoothstep(rkW*.9,rkW,abs(rb));}}
      else{float st=floor(ra/.62),sx=(mod(st,2.)-.5)*.42;vec2 fp=vec2((fract(ra/.62)-.5)*.62/.2,(rb-sx)/.105);float ff=dot(fp,fp);c*=1.-.6*(1.-smoothstep(.55,1.,ff))+.22*smoothstep(1.,1.3,ff)*(1.-smoothstep(1.3,2.2,ff));}}}
      diffuseColor.rgb=c;`)};let o=new xi(r,Lh(a));o.receiveShadow=!0,Dh.add(o),window.land=o}if(Ip){let e=new xi(new sa(10,1400,96,1).rotateX(-Math.PI/2).translate(Mh,-5,Nh),new ba({color:3955232,roughness:1}));e.receiveShadow=!1,Dh.add(e)}{let e=Math.ceil(nm/1),t=Math.ceil(rm/1),n=[],r=[],i=new Map,a=jp?12:22,o=(t,r)=>{let a=r*(e+1)+t;if(!i.has(a)){let e=Qp+t*1,o=em+r*1;i.set(a,n.length/3),n.push(e,_h(e,o),o)}return i.get(a)};for(let n=0;n<t;n++)for(let t=0;t<e;t++){if(Xp([Qp+(t+.5)*1,em+(n+.5)*1])>72)continue;let e=o(t,n),i=o(t+1,n),a=o(t,n+1),s=o(t+1,n+1);r.push(e,a,i,i,a,s)}let s=new Gr;s.setAttribute(`position`,new G(n,3)),s.setIndex(r),s.computeVertexNormals();let c=new ba({roughness:.9,envMapIntensity:.75});c.userData.extra=e=>{Object.assign(e.uniforms,{mA:{value:nh},mC:{value:ih},bl:Rh.tex,fwd:{value:new H(...Th)},time:bh}),e.vertexShader=`uniform sampler2D mA,mB,mC;uniform vec4 box;uniform float time;varying float lay;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      lay=float(gl_InstanceID+1)/${a}.;{vec2 u=(position.xz-box.xy)/box.zw;vec4 a=texture2D(mA,u),b=texture2D(mB,u);
      float len=mix(${Q?.15:.3},.045,smoothstep(.2,.6,max(a.r,b.b)));len=mix(len,.018,smoothstep(.2,.6,max(a.g,b.r)));
      ${Am?`len=mix(len,.05,texture2D(mC,u).b*step(len,.31)*step(.06,len));`:``}
      len*=.75+.5*sin(position.x*.31+position.z*.17)*sin(position.z*.27)+.25;
      transformed.y+=len*lay;transformed.xz+=len*lay*lay*vec2(.45+.55*sin(time*2.6-position.x*.22-position.z*.1),.25+.4*sin(time*2.1-position.z*.2));}`),e.fragmentShader=`uniform sampler2D mA,mC;uniform vec2 fwd;uniform float time;uniform sampler2D bl;varying float lay;
`+Oh+zh+e.fragmentShader.replace(`#include <map_fragment>`,Bh+`
      ${Em&&!Am?`if(C.b>.35 && vn(w*1.6)>.38)discard;`:``}
      ${Am?`if(C.b>.45)discard;`:``}
      ${Tm?`if(C.g>.24)discard;`:``}
      if(bare>.35)discard;float sh=smoothstep(.2,.6,max(max(A.r,B.b),max(A.g,B.r)));
      if(sh>.3||length(vViewPosition)<.5)discard;vec2 gc=wp.xz*mix(${Q?`46.`:`17.`},95.,sh),ci=floor(gc);float bl=h21(ci);vec2 off=vec2(h21(ci+7.),h21(ci+13.))*.5+.25;float rr=length(fract(gc)-off);
      float tall=bl*(.55+.6*vn(w*1.4));if(lay>tall||rr>.62*(1.-lay*.75))discard;${Q?`if(h21(ci+2.)<smoothstep(9.,26.,length(vViewPosition)))discard;`:``}
      vec3 tip=mix(${Q?`vec3(.92,1.12,.82)`:`vec3(1.35,1.3,.95)`},vec3(1.15,1.2,.9),sh);
      diffuseColor.rgb=c*mix(vec3(mix(.42,.8,sh)),tip*mix(${Q?`1.25`:`1.5`},1.15,sh),lay)*(.8+.45*h21(ci+3.))*(1.+mix(.55,.16,sh)*(smoothstep(.42,.72,vn(w*.09-time*vec2(.75,.4))*.7+vn(w*.3-time*vec2(1.5,.8))*.3)-.4));`)};let l=new Ni(s,Lh(c),a),u=new un;for(let e=0;e<a;e++)l.setMatrixAt(e,u);l.receiveShadow=!0,l.frustumCulled=!1,window.grass=l,Dh.add(l)}var Vh=new sn(jp?512:1024,jp?512:1024,{type:w,samples:jp?0:4}),Hh={value:new un},Uh;{let e=new oa(nm,rm,mh?200:1,mh?200:1);if(e.rotateX(-Math.PI/2),e.translate(Mh,sh,Nh),mh){let t=e.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,sh+hh(t.getX(e),t.getZ(e)))}Uh=new xi(e,new va({uniforms:{time:bh,mA:{value:nh},mB:{value:rh},box:{value:new an(Qp,em,nm,rm)},refl:{value:Vh.texture},mm:Hh,above:{value:0},sun:{value:Eh}},vertexShader:`uniform mat4 mm;varying vec3 wp;varying vec4 rp;void main(){wp=position;rp=mm*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float time;uniform sampler2D mA,mB,refl;uniform vec4 box;uniform vec3 sun;uniform float above;varying vec3 wp;varying vec4 rp;${Oh}
    float wv(vec2 r){vec2 o=vec2(time*.45,time*.3);return fbm(r*.55+o)+.45*fbm(r*1.9-o*1.3)+.16*fbm(r*6.+o*2.);}
    void main(){vec2 uv=(wp.xz-box.xy)/box.zw;float a=texture2D(mA,uv).a;if(a<.12)discard;
      float dist=length(cameraPosition-wp),e=.1+dist*.002;float k=wv(wp.xz);vec3 n=normalize(vec3((k-wv(wp.xz+vec2(e,0.)))*.22/e*1.2,1.,(k-wv(wp.xz+vec2(0.,e)))*.22/e*1.2));
      vec3 v=normalize(cameraPosition-wp);vec2 ruv=rp.xy/rp.w+n.xz*vec2(.11,.2);vec3 re=texture2D(refl,clamp(ruv,.002,.998)).rgb;
      float f=.06+.94*pow(1.-max(dot(v,n),0.),4.);float shore=1.-smoothstep(.15,.95,a);
      vec3 deep=mix(vec3(.006,.085,.17),vec3(.02,.19,.22),shore);
      vec3 c=mix(deep,re,clamp(f*.9+.14,0.,.82));vec3 hv=normalize(v+sun);c+=vec3(1.,.8,.5)*pow(max(dot(n,hv),0.),420.)*5.;
      if(above>.5)c=${Q?`mix(vec3(.022,.05,.045),vec3(.06,.1,.06),shore)*(.8+.5*k)+re*.22;else if(above>9.)c=`:``}mix(vec3(.02,.15,.3),vec3(.06,.36,.5),shore)*(.8+.5*k)+vec3(.5,.7,.8)*pow(max(dot(n,normalize(vec3(.35,1.,.2))),0.),60.)*.12;
      c=mix(c,vec3(.5,.62,.6),(1.-smoothstep(.2,.42,a))*.22);
      ${(Dm||wm||Tm)&&Ip?`c=mix(c,vec3(.11,.119,.052)*(.85+.28*k),.77);`:``}
      ${bm&&Ip?`c=mix(c,vec3(.026,.054,.032)*(.7+.4*k),.84);`:``}
      ${Q?`c=mix(c,dot(c,vec3(.3,.6,.1))*vec3(.9,1.,.86),.72);`:``}
      ${Ip?`gl_FragColor=vec4(mix(c,vec3(.5,.6,.72),1.-exp(-pow(dist*.0012,2.))),1.);`:`gl_FragColor=vec4(c*smoothstep(.02,.7,texture2D(mB,uv).a),1.);`}
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})),Dh.add(Uh)}var Wh=new Yr(new U(0,1,0),-sh+.05);function Gh(e){if(Sh.shadowMap.autoUpdate=!jh.shadow.map,e.isPerspectiveCamera){e.updateMatrixWorld();let t=e.clone();t.matrixAutoUpdate=!1;let n=new un().makeScale(1,-1,1);n.elements[13]=2*sh,t.matrixWorld.multiplyMatrices(n,e.matrixWorld).multiply(new un().makeScale(1,-1,1)),t.matrix.copy(t.matrixWorld),t.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert(),t.matrixWorldAutoUpdate=!1,Hh.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse);let r=Sh.toneMapping;Uh.visible=!1,window.grass.visible=!1,window.lawn&&(window.lawn.visible=!1),window.near3d&&(window.near3d.visible=!1),Ah.position.copy(t.position),Dh.add(Ah),Sh.shadowMap.autoUpdate=!1,Sh.clippingPlanes=[Wh],Sh.toneMapping=0,Sh.setRenderTarget(Vh),Sh.render(Dh,t),Sh.setRenderTarget(null),Sh.toneMapping=r,Sh.clippingPlanes=[],Sh.shadowMap.autoUpdate=!jh.shadow.map,Ip?Ah.position.copy(e.position):Dh.remove(Ah),Uh.visible=window.grass.visible=!0,window.lawn&&(window.lawn.visible=e.position.y<14),window.near3d&&(window.near3d.visible=!0)}e.isPerspectiveCamera?(qh.camera=e,Kh.render()):Sh.render(Dh,e)}var Kh=new mu(Sh,new sn(Np*Sh.getPixelRatio(),Pp*Sh.getPixelRatio(),{type:w,samples:jp?0:4})),qh=new hu(Dh,null);Kh.setPixelRatio(Sh.getPixelRatio()),Kh.setSize(Np,Pp),Kh.addPass(qh),Kh.addPass(new _u(new H(Np,Pp),Rp?.07:Q?.1:.22,.55,Q?.95:.82)),Kh.addPass(new yu),Ip&&Kh.addPass(new du({uniforms:{tDiffuse:{value:null},time:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform float time;varying vec2 u;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),GRADE);c*=mix(vec3(.95,.99,1.06),vec3(1.05,1.01,.94),smoothstep(.1,.75,l));SATvec2 d=u-.5;c*=1.-.2*dot(d,d);c+=(h(u*917.+time)-.5)*.022;gl_FragColor=vec4(c,1.);}`.replace(`GRADE`,Q?`.6`:`.38`).replace(`SAT`,Q?`c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.24));c*=vec3(1.025,1.01,.965);`:``).replace(`)*.022`,Q?`)*.008`:`)*.022`)}));var Jh=Lp&&new du({uniforms:{tDiffuse:{value:null},focus:{value:new U},amount:{value:0}},vertexShader:`varying vec2 uv0; void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 uv0; uniform sampler2D tDiffuse; uniform vec3 focus; uniform float amount;
  void main(){
    vec3 col=texture2D(tDiffuse,uv0).rgb;
    vec2 aspect=vec2(1.6,1.);
    float edge=length((uv0-focus.xy)*aspect)-focus.z;
    float blur=amount*smoothstep(-.002,.02,edge)*smoothstep(.04,.44,uv0.y);
    if(blur>.01){
      float weight=1.;
      for(int i=1;i<=38;i++){
        float k=float(i),theta=k*2.399963;
        vec2 st=uv0+vec2(cos(theta),sin(theta))*sqrt(k/38.)*blur*.017/aspect;
        vec3 c=texture2D(tDiffuse,st).rgb;
        float gain=1.+2.*pow(max(c.r,max(c.g,c.b)),5.);
        col+=gain*c;weight+=gain;
      }
      col/=weight;
    }
    gl_FragColor=vec4(col,1.);
  }`});Lp&&Kh.addPass(Jh);function Yh(e){if(Q){let t=Object.assign(document.createElement(`canvas`),{width:512,height:512}),n=t.getContext(`2d`);for(let t=0;t<(e?58:46);t++){let t=$()*6.283,r=Math.sqrt($())*185,i=$()*6.283,a=512/2+Math.cos(i)*r,o=512/2+Math.sin(i)*r,s=42+$()*50,c=($()-.5)*1.1,l=a,u=o,d=t,f=e?20:9;for(let t=0;t<f;t++){let t=l+Math.cos(d)*s/f,r=u+Math.sin(d)*s/f;d+=c/f,n.strokeStyle=`rgb(92,78,52)`,n.lineWidth=2,n.beginPath(),n.moveTo(l,u),n.lineTo(t,r),n.stroke(),l=t,u=r;for(let t of[-1,1]){let r=120+$()*125,i=d+t*(e?.7:.95+$()*.5),a=e?9+$()*6:6.5+$()*4.5;n.save(),n.translate(l,u),n.rotate(i),n.fillStyle=`rgb(${r*.84},${r},${r*.62})`,n.beginPath(),n.ellipse(a,0,a,e?1.6:a*.42,0,0,7),n.fill(),n.restore()}}}let r=new Vi(t);return r.colorSpace=Ke,r.anisotropy=16,r}let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);for(let t=0;t<(e?150:95);t++){let t=$()*6.28,r=Math.sqrt($())*50,i=105+$()*150;n.save(),n.translate(64+Math.cos(t)*r,64+Math.sin(t)*r),n.rotate($()*6.28),n.fillStyle=`rgb(${i*.82},${i},${i*.6})`,n.beginPath(),e?n.ellipse(0,0,11,1.6,0,0,7):n.ellipse(0,0,8.5,4.4,0,0,7),n.fill(),n.restore()}let r=new Vi(t);return r.colorSpace=Ke,r.anisotropy=8,r}function Xh(e,t,n,r){Q&&(e=Math.round(e*2.6),n*=.74);let i=[],a=[],o=[],s=[],c=[],l=new U(...r),u=()=>$()-.5,d=t.map(e=>e[3]*e[3]),f=d.reduce((e,t)=>e+t,0);for(let p=0;p<e;p++){let e=$()*f,p=0;for(;p<t.length-1&&(e-=d[p])>0;)p++;let m=t[p],h=$()*2-1,g=$()*6.283,_=Math.sqrt(1-h*h),v=new U(_*Math.cos(g),h,_*Math.sin(g)),y=.45+.55*Math.cbrt($())+($()<.12?$()*.3:0),b=new U(m[0]+v.x*m[3]*y,m[1]+v.y*m[4]*y,m[2]+v.z*m[3]*y),x=b.clone().sub(l);x.y*=1.2;let S=x.length();x.normalize();let C=v.clone().add(new U(u(),u(),u()).multiplyScalar(1.6)).normalize(),w=new U(u(),u(),u()).cross(C).normalize(),T=C.clone().cross(w),E=n*(.6+$()*.8),D=(.34+.66*Math.min(1,S/r[3])**1.5)*(.72+.28*(x.y+1)/2)*(.8+$()*.4),O=$(),k=i.length/3,A=v.clone().multiplyScalar(.45).add(x).add(new U(u()*.5,.3+u()*.5,u()*.5)).normalize();for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let n=b.clone().addScaledVector(w,e*E).addScaledVector(T,t*E);i.push(n.x,n.y,n.z),a.push(A.x,A.y,A.z),o.push((e+1)/2,(t+1)/2),c.push(D*(.86+.3*O),D,D*(1.05-.3*O))}s.push(k,k+1,k+2,k,k+2,k+3)}let p=new Gr;return p.setAttribute(`position`,new G(i,3)),p.setAttribute(`normal`,new G(a,3)),p.setAttribute(`uv`,new G(o,2)),p.setAttribute(`color`,new G(c,3)),p.setIndex(s),p}function Zh(e,t,n,r,i,a){let o=[[0,t,0,n*.62,r*.7]];for(let s=0;s<e;s++){let c=s*2.39996+$()*.5,l=1-2*(s+.5)/e,u=Math.sqrt(1-l*l),d=.62+$()*.22,f=i*(.7+$()*.6);o.push([Math.cos(c)*u*n*d,t+l*r*d,Math.sin(c)*u*n*d,f,f*a])}return o}{let e=[0,1,2].map(e=>{let t=[.36,.31,.4][e],n=[.36,.39,.32][e],r=[.6,.59,.62][e];return{pick:(t,n)=>t<13&&n%5!=4&&n%3===e,tint:[5208620,6587183,4288559][e],geo:Xh(5200,Zh(26,r,t,n,.115,.85),.026,[0,r-.1,0,t*1.05]),needles:!1,trunk:.62,arms:9,fork:.24,tilt:.62,arm:.3}}).concat([0,1].map(e=>{let t=[.42,.36][e],n=[.1,.13][e],r=[.88,.86][e];return{pick:(t,n)=>t>=13&&n%2===e,tint:Q?[4941366,5533242][e]:[4156973,5012016][e],geo:Xh(6e3,Zh(30,r,t,n,.1,.5),.021,[0,r-.13,0,t*.95]),needles:!0,canopy:!0,trunk:.86,arms:11,fork:.6,tilt:.85,arm:.34}})).concat([{pick:(e,t)=>e<13&&t%5==4,tint:Q?4610106:4025139,geo:Xh(5200,Array.from({length:22},(e,t)=>{let n=.06+t*.042,r=.13*Math.sin(Math.min(1,(1.02-n)*1.5)*1.57)*(.75+.25*Math.min(1,n*6));return[($()-.5)*.03,n,($()-.5)*.03,r,.07]}),.017,[0,.4,0,.2]),needles:!0,trunk:.3,arms:0,fork:0,tilt:0,arm:0}]),t=e=>{if(Q&&(e.arms||e.bark)){let t=[],n=[],r=[],i=new U(0,1,0),a=e.slim?.8:1,o=(e,a,o,s,c,l)=>{let u=new qi(c,s,o,l,1,!0).translate(0,o/2,0).applyQuaternion(new zt().setFromUnitVectors(i,a)).translate(e.x,e.y,e.z),d=t.length/3;t.push(...u.attributes.position.array),n.push(...u.attributes.normal.array),r.push(...Array.from(u.index.array,e=>e+d))},s=(t,n,r,i,a)=>{let c=a>2?3:2,l=t.clone(),u=n.clone(),d=i;for(let e=0;e<c;e++){let t=d*(.86-.05*e);o(l,u,r/c*1.03,d,t,a>2?9:5),l=l.clone().addScaledVector(u,r/c),d=t,u.add(new U($()-.5,($()-.3)*.5,$()-.5).multiplyScalar(.3)).normalize()}if(!a)return;let f=a>2?3:2+($()<.5?1:0),p=$()*6.283;for(let t=0;t<f;t++){let n=p+t*6.283/f+$()*.7,i=(e.narrow??1)*(e.canopy?.75+$()*.75:.34+$()*.38),o=new U(Math.cos(n)*i,0,Math.sin(n)*i).add(u).normalize();s(l,o,e.canopy&&a===3?.15+$()*.05:r*(.62+$()*.2),d*((e.keep??.6)+$()*.14),a-1)}};if(e.stems)for(let t=0;t<e.stems;t++){let n=t*2.4+$()*.5,r=e.lean?e.lean*t/e.stems:.12+.62*Math.sqrt(t/e.stems);s(new U(Math.cos(n)*.03,-.01,Math.sin(n)*.03),new U(Math.cos(n)*r,1,Math.sin(n)*r).normalize(),(e.reach??.26)+$()*.1,e.thick??.0085,e.depth??3)}else s(new U(0,-.01,0),new U(($()-.5)*.08,1,($()-.5)*.08).normalize(),e.fork*.9+.1,.0155*a,e.twigs??3);let c=new Gr;return c.setAttribute(`position`,new G(t,3)),c.setAttribute(`normal`,new G(n,3)),c.setIndex(r),c}let t=[new qi(.01*(e.slim??1),.026*(e.slim??1),e.trunk,10,6).translate(0,e.trunk/2,0)];for(let n=0;n<e.arms;n++){let r=n*2.4+$(),i=e.fork+$()*(e.trunk-e.fork)*.6,a=e.arm*(.8+$()*.4),o=e.tilt*(.75+$()*.4);t.push(new qi(.0025,.009,a,6).translate(0,a/2,0).rotateZ(o).rotateY(r).translate(0,i,0))}let n=[],r=[],i=[];for(let e of t){let t=n.length/3;n.push(...e.attributes.position.array),r.push(...e.attributes.normal.array),i.push(...Array.from(e.index.array,e=>e+t))}let a=new Gr;return a.setAttribute(`position`,new G(n,3)),a.setAttribute(`normal`,new G(r,3)),a.setIndex(i),a},n=Mm&&cm(e=>{e.beginPath(),Mm.tees.forEach(t=>sm(e,t)),e.fill()},3),r=(e,t)=>{for(let[n,r]of Jm)if(n[0]===e&&n[1]===t)return r},i=Gm.filter(([e,t])=>(!Sm||e>68||Xp([e,t])>9)&&(!jm||ah(jm,e,t)<.01)&&(!n||ah(n,e,t)<.012)&&(!ym||ah(Bm,e,t)<.2&&ah(zm,e,t)<.1&&(!$m||ah($m,e,t)<.1))&&ah(Im,e,t)<(r(e,t)===`cespuglio`?1.1:.1)&&ah(pm,e,t)<.1&&ah(hm,e,t)<.1&&ah(Rm,e,t)<.1&&ah(fm,e,t)<.3);window.treeCount=i.length;let a=await Promise.all([`01`,`02`].flatMap((e,t)=>[`vicino`,`lontano`].map(async n=>{let r=new DataView(await(await fetch(Mp[`../3d/alberi/island_tree_${e}-${n}.bin`])).arrayBuffer()),i=[r.getUint32(0,!0),r.getUint32(4,!0)],a=8,[o,s]=i.map(e=>{let t=new Float32Array(e*3),n=new Float32Array(e*3),i=new Float32Array(e*3);for(let o=0;o<e;o++,a+=14)for(let e=0;e<3;e++)t[o*3+e]=r.getInt16(a+e*2,!0)/16384,n[o*3+e]=r.getInt8(a+6+e)/127,i[o*3+e]=(r.getUint8(a+9+e)/255)**2;let o=new Gr;return o.setAttribute(`position`,new kr(t,3)),o.setAttribute(`normal`,new kr(n,3)),o.setAttribute(`color`,new kr(i,3)),o});return{geo:o,stem:s,scan:!0,pick:(e,r,i)=>(e<13?r%5!=4:r%3==2)&&(r>>1)%2===t&&Xp(i)<38==(n===`vicino`)}})));e.splice(0,3);for(let t of e){let e=t.pick;t.pick=(t,n)=>e(t,n)&&!(t>=13&&n%3==2)}let o=Jm.size&&{pick:()=>!1,tint:Q?5400890:3691050,geo:Xh(15e3,Zh(46,.52,.43,.44,.12,.85),.021,[0,.42,0,.47]),needles:!1,trunk:.5,arms:8,fork:.14,tilt:.6,arm:.28},s=Jm.size&&{pick:()=>!1,tint:Q?4744004:3099697,geo:Xh(9e3,Array.from({length:26},(e,t)=>{let n=.08+t*.035,r=.25*(1.03-n);return[($()-.5)*.05,n,($()-.5)*.05,r,.05]}),.018,[0,.4,0,.26]),needles:!0,trunk:.8,arms:0,fork:0,tilt:0,arm:0},c=(()=>{let e=[];for(let t=0;t<15;t++){let n=t*2.4+$()*.8,r=.26+t/14*.62+($()-.5)*.06,i=(.27-.2*(t/14)**1.6)*(.75+$()*.5);for(let t=0;t<9;t++){let t=.25+.75*$(),a=n+($()-.5)*.9,o=.02+$()*.03;e.push([Math.cos(a)*i*t,r+.09*t-$()*.13*t,Math.sin(a)*i*t,o,o*(1.2+$()*1.1)])}}for(let t=0;t<12;t++){let t=.022+$()*.03;e.push([($()-.5)*.1,.86+$()*.15,($()-.5)*.1,t,t*1.5])}return e})(),l=Jm.size&&{pick:()=>!1,tint:9081184,geo:Xh(15e3,c,.0115,[0,.55,0,.26]),needles:!1,trunk:.92,arms:16,fork:.22,tilt:.36,arm:.2,bark:9405297,slim:.5,twigs:4},u=Jm.size&&{pick:()=>!1,tint:7297604,geo:Xh(170,Zh(20,.62,.3,.34,.09,1),.016,[0,.5,0,.4]),needles:!0,trunk:.8,arms:46,fork:.12,tilt:.6,arm:.34,bark:6115654,slim:.6,twigs:6},d=Jm.size&&{...u,geo:Xh(2,Zh(20,.62,.3,.34,.09,1),5e-4,[0,.5,0,.4]),stems:13,bark:7168088},f=Jm.size&&{...u,geo:Xh(2,Zh(20,.62,.12,.34,.06,1),5e-4,[0,.5,0,.4]),stems:4,lean:.2,reach:.36,thick:.013,depth:5,narrow:.55,keep:.72,bark:8221802,twigs:6},p={cespuglio:d,pioppo:f,spoglio:u,eucalipto:l,leccio:o,abete:s,pino:e[0],cipresso:e.at(-1)},m=new zn,h=new W;for(let n of[...e,...o?[o,s,l,u,d,f]:[],...a]){let r=i.filter((t,r)=>Jm.has(t)?n===p[Jm.get(t)]:Xm.has(t)?n===a[2*Xm.get(t)+(Xp(t)<38?0:1)]:Km.has(t)?n===e.at(-1):n.pick(t[2],r,t));if(n.scan&&console.log(`alberi`,r.length,n.geo.attributes.position.count/3),!r.length)continue;let o=n.scan?null:Yh(n.needles),s=Lh(new ba({map:o,alphaTest:n.scan?0:.45,side:2,roughness:.85,vertexColors:!0,envMapIntensity:.5,alphaToCoverage:Q&&!n.scan})),c=(e,t)=>{e.uniforms.time=bh,e.vertexShader=`uniform float time;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {float ph=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17,hh=position.y*position.y,gu=.6+.4*sin(time*.7+ph*.5);transformed.x+=hh*gu*(.05*sin(time*1.5+ph)+.018*sin(time*3.7+ph*2.)+.015);transformed.z+=hh*gu*.036*sin(time*1.15+ph*1.7);${t?`transformed+=.0095*gu*vec3(sin(time*6.+position.y*37.+position.x*51.+ph),sin(time*7.3+position.x*43.+ph),sin(time*5.4+position.z*47.));`:``}}`)},l=Lh(new ba(n.scan?{vertexColors:!0,roughness:1}:{color:n.bark??(Q?6246722:10122320),roughness:1}));l.userData.extra=e=>c(e,!1),s.userData.extra=e=>{c(e,!0),o&&Q&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{vec2 tx=vMapUv*512.;float lod=max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx)))));diffuseColor.a=min(1.,diffuseColor.a*(1.+lod*.23));diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.72)*vec3(1.09,1.02,.88);}`)),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal+vec3(0.,1e-4,1e-4));`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb=clamp(diffuseColor.rgb,vec3(.004),vec3(1.5));`).replace(`#include <opaque_fragment>`,`{vec3 sv=normalize((viewMatrix*vec4(`+Eh.toArray().map(e=>e.toFixed(4)).join(`,`)+`,0.)).xyz);float bk=pow(max(dot(normalize(-vViewPosition),sv),0.),3.);outgoingLight+=diffuseColor.rgb*`+(Q?`vec3(.75,1.,.3)`:`vec3(1.5,1.35,.5)`)+`*bk*`+(Q?`.3`:Ip?`.45`:`.9`)+`*vColor.r;}
#include <opaque_fragment>`)};let u=new Ni(n.geo,s,r.length),d=new Ni(n.scan?n.stem:t(n),l,r.length);u.customDepthMaterial=new Sa({depthPacking:Ge,map:o,alphaTest:n.scan?0:.45,side:2}),r.forEach(([t,r,i],a)=>{let o=i*(n.scan?.8+$()*.25:.95+$()*.35)*(i<6?1.25:1)*((ym||Q)&&n===e.at(-1)?.6:1);m.position.set(t,_h(t,r)-.1,r),m.rotation.set(0,$()*6.28,0),m.scale.set(o,i*1.05,o),m.updateMatrix(),u.setMatrixAt(a,m.matrix),d.setMatrixAt(a,m.matrix),Wm.push({x:t,z:r,h:i,i:a,meshes:[u,d],matrix:m.matrix.clone()}),u.setColorAt(a,n.scan?h.setRGB(...Q?[.86,1.5,.84]:[1.9,2.25,1.6]).offsetHSL(($()-.5)*.06,($()-.5)*.1,0).multiplyScalar(.85+$()*.35):h.set(n.tint).offsetHSL(($()-.5)*.05,($()-.5)*.12,($()-.5)*.07).multiplyScalar(Ip?2.35:3.1).lerp(new W(.34,.33,.2),Ip?.28:0))});for(let e of[u,d])e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,Dh.add(e)}}function Qh(e,t,n,r,i,a,o){if(Q){a*=.42,i=Math.round(i*1.5);let e=r;r=t=>{e(t);let n={};return t.getHSL(n),t.setHSL(n.h+.035,n.s*.85,n.l*.52)}}let s=[],c=[],l=[];for(let e=0;e<i;e++){let t=e*2.4,n=Math.cos(t),r=Math.sin(t),i=.65+$()*.5,o=.12+$()*.3,u=($()-.5)*.35,d=($()-.5)*.35,f=(e,t)=>[u+n*o*e*e+-r*t*a*(1-e*.85),e*i,d+r*o*e*e+n*t*a*(1-e*.85)];for(let[e,t]of[[0,.45],[.45,.8],[.8,1]])for(let[i,a]of[[e,-1],[e,1],[t,1],[e,-1],[t,1],[t,-1]]){s.push(...f(i,a)),c.push(n*.3,.95,r*.3);let e=.3+.7*i;l.push(e,e,e)}}let u=new Gr;u.setAttribute(`position`,new G(s,3)),u.setAttribute(`normal`,new G(c,3)),u.setAttribute(`color`,new G(l,3));let d=Lh(new ba({side:2,roughness:.9,vertexColors:!0,envMapIntensity:.6}));d.userData.extra=e=>{e.uniforms.time=bh,e.vertexShader=`uniform float time;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
{float X=instanceMatrix[3].x,Z=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.12+.3*sin(time*2.6-X*.22-Z*.1)+.08*sin(time*7.+X*3.));transformed.z+=position.y*position.y*.2*sin(time*2.1-Z*.2);}`)};let f=Q?1.7:1;Q&&(e=Math.round(e*f));let p=new Ni(u,d,e),m=new zn,h=new W,g=0;for(let i=0;i<e*60&&g<e;i++){let e=o&&[o[0]+$()*(o[1]-o[0]),($()-.5)*52],i=e?Wp[0][0]+Th[0]*e[0]-Th[1]*e[1]:Qp+$()*nm,a=e?Wp[0][1]+Th[1]*e[0]+Th[0]*e[1]:em+$()*rm;if(Xp([i,a])>70||!t(i,a))continue;let s=n[0]+$()*n[1];m.position.set(i,_h(i,a)-.03,a),m.rotation.set(0,$()*6.28,0),m.scale.set(s,s,s),m.updateMatrix(),p.setMatrixAt(g,m.matrix),p.setColorAt(g++,r(h))}p.count=g,p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,Dh.add(p)}var $h=Math.hypot(qp[0]-Wp[0][0],qp[1]-Wp[0][1]),eg=(e,t)=>![fm,mm,gm,Rm,zm,...th?[th]:[]].some(n=>ah(n,e,t)>.05),tg=(e,t)=>Math.sin(e*.13+2)*Math.sin(t*.11)+Math.sin(e*.051-t*.043);if(Qh(16e3,(e,t)=>(!Ip||Math.hypot(e-Wp[0][0],t-Wp[0][1])>45)&&eg(e,t)&&ah(Lm,e,t)<.03&&tg(e,t)>.75,[.35,.4],e=>e.setHSL(.17+$()*.07,.5,.36+$()*.16),9,.016),Qh(5e3,(e,t)=>{let n=ah(Lm,e,t);return n>.16&&n<.5&&eg(e,t)&&tg(e*1.7,t*1.7)>.35},[.8,.9],e=>e.setHSL(.15+$()*.09,.45,.38+$()*.16),11,.02),Ip){let e=Wp[0],t=(t,n,r,i)=>{let a=(t-e[0])*Th[0]+(n-e[1])*Th[1],o=Math.abs((t-e[0])*-Th[1]+(n-e[1])*Th[0]);return a>r&&a<i&&o<26},n=(e,t)=>eg(e,t)&&ah(Lm,e,t)<.03&&ah(hm,e,t)<.02,r=[[-22,45],[$h-75,$h+25]];for(let[e,i]of r)Qh(7e4,(r,a)=>t(r,a,e,i)&&n(r,a),[.09,.12],e=>e.setHSL(.19+$()*.08,.45,.24+$()*.16),12,.03,[e,i])}{let e=[],t=(e,t)=>{let n=!1;for(let r=0;r<t.length-1;r++){let[i,a]=t[r],[o,s]=t[r+1];a>e[1]!=s>e[1]&&e[0]<(o-i)*(e[1]-a)/(s-a)+i&&(n=!n)}return n};for(let n of Su.shapes.filter(e=>e.kind===`ruins`)){let r=n.outer[0].map(Up),i=r.slice(1).reduce((e,t)=>e+t[0],0)/(r.length-1),a=r.slice(1).reduce((e,t)=>e+t[1],0)/(r.length-1),o=r.map(([e,t])=>[i+(e-i)*.86,a+(t-a)*.92]),s=(t,n,r)=>{let i=Math.hypot(n[0]-t[0],n[1]-t[1]),a=Math.max(1,Math.round(i/.5)),o=$()*9;for(let s=0;s<a;s++){let c=(s+.5)/a,l=t[0]+(n[0]-t[0])*c,u=t[1]+(n[1]-t[1])*c,d=r*(.55+.4*Math.sin(s*.33+o)+.22*Math.sin(s*1.3+o))+($()-.5)*.16;d>.18&&e.push([l,u,i/a+.03,d,.62,-Math.atan2(n[1]-t[1],n[0]-t[0])])}};for(let e=0;e<o.length-1;e++)s(o[e],o[e+1],1.5);let c=Math.min(...o.map(e=>e[0])),l=Math.max(...o.map(e=>e[0])),u=Math.min(...o.map(e=>e[1])),d=Math.max(...o.map(e=>e[1])),f=(e,n,r)=>{let i=null;for(let a=0;a<=80;a++){let c=[e[0]+(n[0]-e[0])*a/80,e[1]+(n[1]-e[1])*a/80],l=t(c,o);l&&!i&&(i=c),(!l||a===80)&&i&&(s(i,c,r),i=null)}};for(let e=u+5;e<d-2;e+=5.2+$()*2)f([c,e],[l,e],.9+$()*.7);f([i+1.5,u],[i+1.5,d],1.2);for(let n=0;n<260;n++){let n=c+$()*(l-c),r=u+$()*(d-u),i=.16+$()*.38;t([n,r],o)&&e.push([n,r,i*1.5,i*.7,i,$()*3.1])}}if(e.length){let t=new ba({color:16777215,roughness:.95,envMapIntensity:.5});t.userData.extra=e=>{e.fragmentShader=e.fragmentShader.replace(`void main() {`,Oh+`
void main() {`).replace(`#include <map_fragment>`,`float row=floor(wp.y*9.),al=(wp.x+wp.z)*2.6+mod(row,2.)*.5;vec2 bf=vec2(fract(al),fract(wp.y*9.));
      float mor=max(step(bf.x,.07),step(bf.y,.16)),bv=h21(vec2(floor(al),row));vec3 br=mix(vec3(.4,.17,.085),vec3(.56,.36,.2),bv);br=mix(br,vec3(.46,.41,.31),step(.72,vn(wp.xz*.7+wp.y)));
      diffuseColor.rgb=mix(br,vec3(.44,.39,.3),mor*.8)*(.72+.5*fbm(wp.xz*3.+wp.y*4.));`)};let n=new Ni(new Gi(1,1,1).translate(0,.5,0),Lh(t),e.length),r=new zn;e.forEach(([e,t,i,a,o,s],c)=>{r.position.set(e,_h(e,t)-.1,t),r.rotation.set(0,s,0),r.scale.set(i,a+.1,o),r.updateMatrix(),n.setMatrixAt(c,r.matrix)}),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,Dh.add(n)}}if(ym&&au(Dh,Z.paths[0].map(Up),Z.paths[1].map(Up),vh),vm&&Z.reeds){let e=Z.reeds.map(Up),t=2600,n=new Ni(new Ji(.045,1,4).translate(0,.5,0),new ba({color:16777215,roughness:.9}),t),r=new zn,i=new W;for(let a=0;a<t;a++){let t=$()*(e.length-1.001),o=Math.floor(t),s=t-o,c=e[o][0]+(e[o+1][0]-e[o][0])*s+($()-.5)*3.4,l=e[o][1]+(e[o+1][1]-e[o][1])*s+($()-.5)*3.4;r.position.set(c,vh(c,l)-.1,l),r.rotation.set(($()-.5)*.36,$()*6.28,($()-.5)*.36),r.scale.set(1+$(),2.3+$()*1.9,1+$()),r.updateMatrix(),n.setMatrixAt(a,r.matrix),n.setColorAt(a,i.setHSL(.13+$()*.08,.34,.3+$()*.2))}n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,Dh.add(n);let a=(e,t,n,r,i,a=n)=>{let o=new xi(new Gi(n,r,a),new ba({color:i,roughness:.6}));return o.position.set(e,vh(e,t)+r/2,t),o.castShadow=!0,Dh.add(o),o},[o,s]=Up(Z.stake);a(o,s,.05,.6,4032196);let[c,l]=Up(Z.board),u=Object.assign(document.createElement(`canvas`),{width:256,height:320}),d=u.getContext(`2d`);d.fillStyle=`#143f32`,d.fillRect(0,0,256,320),d.fillStyle=`#f4f1e4`,d.fillRect(22,70,212,228),d.fillStyle=`#3f8f45`,d.beginPath(),d.ellipse(128,196,46,84,.35,0,7),d.fill(),d.fillStyle=`#c22a2a`,d.font=`bold 54px Georgia`,d.textAlign=`center`,d.fillStyle=`#f4f1e4`,d.fillText(`2`,128,54);let f=new Vi(u);f.colorSpace=Ke;let p=new xi(new Gi(.75,.95,.05),new ba({map:f}));p.position.set(c,vh(c,l)+.95,l),p.rotation.y=Math.atan2(Wp[0][0]-c,Wp[0][1]-l),p.castShadow=!0,Dh.add(p);for(let e of[-.42,.42])a(c+Math.cos(p.rotation.y)*e,l-Math.sin(p.rotation.y)*e,.07,1.5,1845798)}var ng=km?Ym.filter(e=>e[2]===`canne`):[];if(ng.length){let e=1300,t=new Ni(new Ji(.011,1,4).translate(0,.5,0),Lh(new ba({color:16777215,roughness:.9})),e*ng.length),n=new zn,r=new W;ng.forEach(([i,a],o)=>{let[s,c]=Up(i);for(let i=0;i<e;i++){let l=$()*6.283,u=$()**.8*1.5,d=s+Math.cos(l)*u,f=c+Math.sin(l)*u;n.position.set(d,vh(d,f)-.1,f),n.rotation.set(Math.sin(l)*u*.16+($()-.5)*.5,0,-Math.cos(l)*u*.16+($()-.5)*.5),n.scale.set(1+$(),a*(.3+.7*$()**.7)*(1-.28*u),1+$()),n.updateMatrix(),t.setMatrixAt(o*e+i,n.matrix),t.setColorAt(o*e+i,r.setHSL(.13+$()*.12,.3,.18+$()*.16))}}),t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,Dh.add(t)}if(Tm&&Z.landing){let[e,t]=Z.landing.slice(0,2).map(Up),n=t[0]-e[0],r=t[1]-e[1],i=Math.hypot(n,r),a=1.6,o=-r/i*a,s=n/i*a,c=new ba({color:7168338,roughness:.95});for(let t of[1,-1]){let i=(e,t,n)=>{let r=new U().subVectors(t,e),i=r.length(),a=new xi(new qi(n,n*1.1,i,10),c);a.position.copy(e).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(new U(0,1,0),r.normalize()),a.castShadow=a.receiveShadow=!0,Dh.add(a)},a=(i,a)=>{let c=e[0]+n*i+o*t,l=e[1]+r*i+s*t;return new U(c,vh(c,l)+a,l)};for(let e of[0,.5,1])i(a(e,-.2),a(e,.85),.07);i(a(-.04,.85),a(1.04,.85),.08),i(a(0,.42),a(1,.42),.055)}}if(_m&&Z.net){let e=Z.net.map(Up),t=Object.assign(document.createElement(`canvas`),{width:64,height:64}),n=t.getContext(`2d`);n.fillStyle=`rgba(38,84,58,.42)`,n.fillRect(0,0,64,64),n.strokeStyle=`#2f6a4a`,n.lineWidth=5,n.strokeRect(0,0,64,64);let r=new Vi(t);r.wrapS=r.wrapT=c,r.colorSpace=Ke,r.anisotropy=8;let i=new ba({map:r,transparent:!0,side:2,depthWrite:!1,roughness:.9}),a=new ba({color:4152140,roughness:.6});for(let t=1;t<e.length;t++){let[n,r]=[e[t-1],e[t]],o=Math.hypot(r[0]-n[0],r[1]-n[1]),s=vh(...n),c=vh(...r),l=new Gr;l.setAttribute(`position`,new G([n[0],s,n[1],r[0],c,r[1],r[0],c+9,r[1],n[0],s+9,n[1]],3)),l.setAttribute(`uv`,new G([0,0,o*4,0,o*4,36,0,36],2)),l.setIndex([0,1,2,0,2,3]),l.computeVertexNormals(),Dh.add(new xi(l,i));for(let e=0;e<=o;e+=8){let t=n[0]+(r[0]-n[0])*e/o,i=n[1]+(r[1]-n[1])*e/o,s=new xi(new qi(.06,.08,9,8),a);s.position.set(t,vh(t,i)+9/2,i),s.castShadow=!0,Dh.add(s)}}}for(let e of Z.towers??[]){let[t,n]=Up(e),r=new Bn;r.position.set(t,vh(t,n),n);let i=[],a=(...e)=>new U(...e);function o(e,t,n=.085){let r=t.clone().sub(e);i.push(new un().compose(e.clone().lerp(t,.5),new zt().setFromUnitVectors(a(0,1,0),r.clone().normalize()),a(n,r.length(),n)))}let s=[[-.5,2.1],[3,1.6],[6,1.2],[9,.88],[12,.72],[15,.6],[18,.52],[21,.28]].map(([e,t])=>[a(t,e,t),a(-t,e,t),a(-t,e,-t),a(t,e,-t)]);for(let e=1;e<s.length;e++)for(let t=0;t<4;t++){let n=s[e-1],r=s[e],i=(t+1)%4;o(n[t],r[t],.15),o(r[t],r[i]),o(n[t],r[i]),o(n[i],r[t])}for(let[e,t]of[[13,-1],[16,1],[19,-1]])for(let n of[-1,1]){let r=a(t*5,e,n*.24);o(a(0,e,n*.6),r,.14),o(a(0,e+1.6,n*.6),r,.1),o(r,a(t*5,e-1,n*.24),.12)}let c=new Ni(new Gi,new ba({color:11646386,metalness:.38,roughness:.5}),i.length);i.forEach((e,t)=>c.setMatrixAt(t,e)),c.castShadow=!0,r.add(c),Dh.add(r)}if(Z.bridges){let e=new Gi(1.7,.16,.29),t=new ba({color:Q?7035461:10123606,roughness:.9});for(let n of Z.bridges){let[r,i]=Up(n),a=new Bn;a.rotation.y=n===Z.bridges[0]?.66:1.04,a.position.set(r,Math.max(vh(r-4,i-3),vh(r+4,i+3))+.1,i);for(let n=-16;n<=16;n++){let r=new xi(e,t);r.position.z=n*.3,r.receiveShadow=!0,a.add(r)}Dh.add(a)}}if((Z.office||Z.sheds||Z.parking)&&Ip){let e=new Bn,[t,n]=Up(Z.office??Z.sheds??Z.parking);e.position.set(t,0,n),e.rotation.y=.27;let r=new Gi,i=new Map;function a(t,n,a,o,s,c,l){i.has(l)||i.set(l,new ba({color:l,roughness:Q&&Z.parking?1:.7,envMapIntensity:Q&&Z.parking?.35:1}));let u=new xi(r,i.get(l));u.position.set(t,n,a),u.scale.set(o,s,c),u.castShadow=s>1,u.receiveShadow=!0,e.add(u)}if(Z.parking){e.rotation.y=-.19,a(0,-1,0,72,2.4,132,Q?2500651:9671054);for(let e=-5;e<=5;e++){let t=e*11;a(0,3.8,t,66,.22,6,2702676);for(let e=-30;e<=30;e+=10)a(e,1.9,t,.22,3.8,.22,12895942);for(let e=-33;e<=33;e+=2)a(e,3.93,t,.06,.05,6,11253700);for(let e=-3;e<=3;e+=1.5)a(0,3.93,t+e,66,.05,.05,11253700)}}else if(Z.sheds){e.rotation.y=.36;for(let[e,t,n,r,i]of[[-16,1,65,11,9604743],[33,11,22,29,13289918],[-18,25,48,21,11295046]]){a(e,2.1,t,n,5,r,12631217),a(e,4.7,t,n+.6,.3,r+.6,i);for(let i=2;i<n;i+=4)a(e-n/2+i,4.87,t,.085,.08,r,14735560)}}else{a(0,-.8,13,142,2.4,82,8684930);for(let e=-22;e<=22;e++)a(e*2.7,.42,-19,.09,.04,5,14143929);for(let[e,t,n,r]of[[0,20,115,16],[-50,0,15,37],[50,0,15,37]]){a(e,4.7,t,n,9,r,12562072);for(let i of[2.4,5.9])a(e,i,t,n+.1,1.9,r+.1,4740444);a(e,9.3,t,n+.5,.4,r+.5,13812653),a(e,9.55,t,n-2,.2,r-2,8486262)}}Dh.add(e)}var rg=[],ig=Up(kp.tee),ag=new Bn,og;{let e=new xi(new qi(.013,.013,2.6,12).translate(0,1.3,0),new ba({color:16777215,roughness:.4,emissive:5592405})),t=og=new oa(1.15,.72,20,8).translate(.575,2.2,0);if(e.name=`pole`,ag.add(e,new xi(t,new ba({color:16719896,side:2,roughness:.7,emissive:7343112}))),ag.children.forEach(e=>{e.castShadow=!0}),ag.scale.setScalar(1.25),ag.position.set(qp[0],vh(...qp)-.06,qp[1]),Dh.add(ag),Lp||Fp.has(`strategy`)){let e=Object.assign(document.createElement(`canvas`),{width:1024,height:640}),t=e.getContext(`2d`);t.fillStyle=`#be0d22`,t.fillRect(0,0,1024,640),t.strokeStyle=`#e87570`,t.lineWidth=2,t.setLineDash([6,4]),t.strokeRect(12,12,1e3,616),t.fillStyle=`#fff6d8`,t.textAlign=`center`,t.font=`bold 392px Georgia`,t.fillText(String(Z.n),512,393),t.font=`bold 48px Helvetica`,t.fillText(`G O L F   V I S I O N`,512,512);let n=new Vi(e);n.colorSpace=Ke,n.anisotropy=8;let r=ag.children[1].material;r.color.set(16777215),r.emissive.set(2490368),r.map=n,r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`diffuseColor *= texture2D(map,vec2(gl_FrontFacing?vMapUv.x:1.-vMapUv.x,vMapUv.y));`)}}let n=(e,t,n=Th)=>{let r=Om?.165:.14,i=new ca(r,48,32),a=new xa({color:t,roughness:.32,clearcoat:.55,clearcoatRoughness:.2,emissive:t,emissiveIntensity:.13});for(let t of[-2.6,2.6]){let o=e[0]-n[1]*t,s=e[1]+n[0]*t,c=new xi(i,a);c.position.set(o,vh(o,s)+r*.86,s),n!==Th&&(c.material.emissiveIntensity=.75),c.castShadow=c.receiveShadow=!0,Dh.add(c),Om&&rg.push([o,s])}};if(Mm){let e=Pm.map((e,t)=>e-Nm[t]),t=Math.hypot(...e),r=e.map(e=>e/t);_m&&n(Nm,16764672,r),_m&&n(Up(_p(Mm,`rossi`)),15537425,r);let i=ag.clone();i.position.set(Pm[0],vh(...Pm),Pm[1]),i.children[1].material=new ba({color:14887712,side:2}),Dh.add(i)}n(Up(_p(Yp,`gialli`)),16764672),Om&&n(Up(_p(Jp.find(e=>e.nine===`rosso`&&e.n===Z.n),`rossi`)),15537425)}var sg=new Bn;if(Dh.add(sg),window.lawn=sg,Q&&Lp){let e=Up(_p(Jp.find(e=>e.nine===`rosso`&&e.n===Z.n),`rossi`)),t=[e[0]-ig[0],e[1]-ig[1]],n=Math.hypot(...t)||1,r=t.map(e=>e/n),i=[],a=[],o=[];for(let e=0;e<16;e++){let e=$()*6.283,t=($()-.5)*.13,n=($()-.5)*.13,r=.55+$()*.45,s=.0032+$()*.0022,c=.25+$()*.5,l=$()*6.283;i.push(t-Math.cos(e)*s,0,n-Math.sin(e)*s,t+Math.cos(e)*s,0,n+Math.sin(e)*s,t+Math.cos(l)*c*.02,r,n+Math.sin(l)*c*.02);for(let e=0;e<3;e++)a.push(Math.cos(l)*.35,.9,Math.sin(l)*.35);o.push(0,0,1)}let s=new Gr;s.setAttribute(`position`,new G(i,3)),s.setAttribute(`normal`,new G(a,3)),s.setAttribute(`tip`,new G(o,1));let c=new ba({roughness:.75,envMapIntensity:.7,side:2});c.userData.extra=e=>{Object.assign(e.uniforms,{mA:{value:nh},mC:{value:ih},bl:Rh.tex,fwd:{value:new H(...Th)},time:bh}),e.vertexShader=`attribute float tip;varying float vt;varying vec3 vb;uniform float time;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vt=tip;{float q=fract(sin(float(gl_InstanceID)*12.9898+floor(float(gl_VertexID)/3.)*78.233)*43758.5);vb=mix(vec3(.72,.8,.7),vec3(1.3,1.18,.95),q);}transformed.x+=tip*.007*sin(time*2.3+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4);`),e.fragmentShader=`uniform sampler2D mA,mC;uniform vec2 fwd;uniform float time;uniform sampler2D bl;varying float vt;varying vec3 vb;
`+Oh+zh+e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal+vec3(0.,1e-4,1e-4));`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb=clamp(diffuseColor.rgb,vec3(.004),vec3(1.5));`).replace(`#include <map_fragment>`,Bh+`
      if(bare>.3)discard;diffuseColor.rgb=c*mix(.38,1.7,vt)*vb;`)};let l=52e4,u=new Ni(s,Lh(c),l),d=new zn,f=0;for(let e=0;e<l*3&&f<l;e++){let e=$(),t=-8+(n+38)*e*(.35+.65*e),i=($()-.5)*(16+Math.max(0,t+8)*.55),a=ig[0]+r[0]*t-r[1]*i,o=ig[1]+r[1]*t+r[0]*i;if(Math.hypot(a-ig[0],o-ig[1])<.16+$()*.5||ah(gm,a,o)>.05||ah(zm,a,o)>.1||ah(Lm,a,o)>.1||Math.max(ah(Rm,a,o),ah(fm,a,o),th?ah(th,a,o):0)<.45)continue;let s=ah(Rm,a,o)>.5?.024:.036;d.position.set(a,vh(a,o)-.002,o),d.rotation.set(0,$()*6.283,0),d.scale.set(1,s*(.8+$()*.5),1),d.updateMatrix(),u.setMatrixAt(f++,d.matrix)}u.count=f,u.receiveShadow=!0,u.frustumCulled=!1,sg.add(u),console.log(`ciuffi`,f)}var cg=new fo(48,Np/Pp,.3,1500),lg=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},ug=(e,t,n)=>new U(e,t,n),dg=ig,fg=kp.shots.map(({to:e,club:t},n)=>({a:Up(n?kp.shots[n-1].to:kp.tee),b:Up(e),club:t,putt:t===`Putter`,bend:0})),pg=.36,mg=.0214,hg=.105;function gg(e){let t=.7,n=(.05+yh-mg)/t,r=e<n?-.05+t*e:yh-mg-Math.min(.022,.2*(e-n)),i=Math.sqrt(hg/4.9),a=9.8*i*.4,o=2*a/9.8,s=a*.35,c=2*s/9.8;return e<i?[r,-4.9*e*e]:(e-=i,e<o?[r,-hg+a*e-4.9*e*e]:(e-=o,[r,-hg+(e<c?s*e-4.9*e*e:0)]))}fg[0].a=dg;var _g=3.6;for(let[e,t]of fg.entries()){t.dist=Math.max(.001,Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1])),t.u=[(t.b[0]-t.a[0])/t.dist,(t.b[1]-t.a[1])/t.dist],t.putt&&t.dist<.15&&(t.u=fg[e-1]?.u??[0,1]);let n=fg[e+1];if(t.t0=_g,t.roll=Math.min(4.6,1.5+.42*t.dist),t.putt){let e=[-t.u[1],t.u[0]],n=[.15,.35,.5,.65,.85].reduce((n,r)=>{let i=t.a[0]+(t.b[0]-t.a[0])*r,a=t.a[1]+(t.b[1]-t.a[1])*r;return n+(vh(i+e[0]*.5,a+e[1]*.5)-vh(i-e[0]*.5,a-e[1]*.5))/5},0);t.bend=Math.max(-.4,Math.min(.4,n*t.dist*(.5+t.dist/12)))}t.move=t.putt?n?Math.min(5,1.7+.33*t.dist):t.roll+pg*4:Math.min(7,3+t.dist/28),t.t1=t.t0+t.move,_g=t.t1+5}var vg=fg.at(-1),yg=Rp?vg.t1+6:13,bg=Rp?yg-4.4:9.4,xg={eye:ug(0,0,0),look:ug(0,0,0),bunker:null};{let e=Su.shapes.filter(e=>e.kind===`bunker`&&Z.near.includes(e.id)).map(e=>{let t=e.outer[0].map(Up).slice(1);return{r:t,x:t.reduce((e,t)=>e+t[0],0)/t.length,z:t.reduce((e,t)=>e+t[1],0)/t.length}}),t=e.map(e=>({m:e,d:Math.hypot(e.x-qp[0],e.z-qp[1])})).filter(e=>e.d<34).sort((e,t)=>e.d-t.d)[0];xg.all=e,xg.bunker=t?.m??null;let n=t?[(t.m.x-qp[0])/t.d,(t.m.z-qp[1])/t.d]:[-vg.u[0]*.7-vg.u[1]*.7,-vg.u[1]*.7+vg.u[0]*.7],r=t?t.d+11.5:24,i=qp[0]+n[0]*r,a=qp[1]+n[1]*r;xg.eye.set(i,Math.max(0,_h(i,a))+2.7,a),xg.look.set(qp[0],_h(...qp)+.9,qp[1]),t&&xg.look.lerp(ug(t.m.x,_h(t.m.x,t.m.z),t.m.z),.5)}function Sg(e){let t=fg.findLast(t=>e>=t.t0)??fg[0],n=Math.max(0,Math.min(1,(e-t.t0)/t.move)),r=t===vg,i,a=0,o,s;if(r&&t.putt){let n=e-t.t0,r=t.dist,o=Math.max(.01,r-.05),s;if(n<t.roll){let e=Math.max(0,n/t.roll),r=Math.min(.9,.175*t.roll/o);s=o*((2-r)*e-(1-r)*e*e)}else{let[e,i]=gg((n-t.roll)/4);s=r+e,a=i}i=s/r}else if(t.putt)i=1-(1-n)**2;else{let e=fg[fg.indexOf(t)+1]?.putt,r=e?.965:.93,o=Math.min(27,7+t.dist*.13,t.dist*.47);if(n<.7){let e=n/.7;i=r*(1.12*e-.12*e*e),a=4*o*e*(1-e)*(.86+.28*e)}else{let t=Math.min(1,(n-.7)/.3);i=r+(1-r)*(1-(1-t)**2),a=Math.abs(Math.sin(Math.PI*t*3))*(1-t)**2.2*(e?.8:1.5)}}if(r&&!t.putt&&n===1&&(a=-hg),o=t.a[0]+(t.b[0]-t.a[0])*i,s=t.a[1]+(t.b[1]-t.a[1])*i,t.bend&&i<1){let e=4*t.bend*i*(1-i);o-=t.u[1]*e,s+=t.u[0]*e}let c=t===fg[0]?.05*(1-Math.min(1,n*30)):0;if(!t.putt&&n<.7){let e=fg[fg.indexOf(t)+1]?.putt?.965:.93,r=vh(...t.a),l=4*t.bend*e*(1-e),u=vh(t.a[0]+t.u[0]*t.dist*e-t.u[1]*l,t.a[1]+t.u[1]*t.dist*e+t.u[0]*l);return{p:ug(o,r+(u-r)*i/e+a+c,s),y:a,k:n,s:t,f:i}}return{p:ug(o,(r&&a<0?vh(...qp):vh(o,s))+a+c,s),y:a,k:n,s:t,f:i}}function Cg(){let e=new Bn,t=new ba({color:13208124,roughness:.6}),n=new ba({color:2106924,roughness:.5}),r=(t,n)=>{let r=new xi(t,n);r.castShadow=!0,e.add(r)};r(new qi(.022,.026,1.9,10).translate(0,.95,0),t),r(new qi(.03,.03,.3,10).translate(0,1.78,0),n),r(new Gi(.72,.05,.05),n);for(let e=0;e<13;e++)r(new qi(.008,.004,.11,6).translate(-.33+e*.055,-.07,0),n);return e}function wg(e){let t=new Bn,n=new Bn,r=(e,t={})=>new ba({color:e,roughness:.55,side:2,...t}),i=(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=128;let i=n.getContext(`2d`);i.fillStyle=e,i.fillRect(0,0,128,128),i.fillStyle=t;for(let e=0;e<260;e++)i.beginPath(),i.ellipse($()*128,$()*128,3,1.5,$()*3,0,7),i.fill();let a=new Vi(n);return a.colorSpace=Ke,r(16777215,{map:a})},a=e?i(`#a8481a`,`#2a1208`):i(`#a5855a`,`#4a3520`),o=e?i(`#8a5a30`,`#e0c088`):i(`#93744c`,`#3c2a18`),s=e?r(870972,{metalness:.35,roughness:.3}):a,c=(e,t,n)=>{let r=new xi(t,n);return r.castShadow=!0,e.add(r),r},l=(e,t,n,r)=>new ca(e,20,14).scale(t,n,r);c(t,l(.15,1.55,1,.95).rotateZ(.18).translate(0,.34,0),a);for(let e of[-1,1])c(t,l(.12,1.5,.8,.3).rotateZ(.1).translate(-.03,.36,e*.125),o);let u=c(t,new Ji(.06,e?.85:.45,8,1).scale(1,1,.5).rotateZ(Math.PI/2-.3).translate(e?-.58:-.4,e?.45:.4,0),o);if(u.name=`tail`,n.position.set(.17,.4,0),t.add(n),c(n,new qi(.042,.085,.2,12).rotateZ(-.4).translate(.04,.08,0),e?r(8007700):a),e&&c(n,new qi(.052,.058,.03,14).rotateZ(-.4).translate(.075,.155,0),r(16053486)),c(n,l(.055,1.15,1,.9).translate(.105,.215,0),s),e)for(let e of[-1,1])c(n,l(.026,1.2,1,.5).translate(.125,.215,e*.045),r(13637648));return c(n,new Ji(.018,.06,8).rotateZ(-Math.PI/2).translate(.19,.205,0),r(14207120)),t.legs=[-1,1].map(e=>{let n=new Bn;return n.position.set(0,.23,e*.05),c(n,new qi(.01,.01,.23,6).translate(0,-.115,0),r(9074784)),t.add(n),n}),t.neck=n,t.scale.setScalar(1.3),Dh.add(t),t}var Tg=(Z.nine===`blu`&&Z.n===2?[[17,-3.4,!0,0],[19,-1.2,!1,2.2],[21.5,2.6,!1,4],[24,-5.5,!0,1]]:[[19+$()*5,($()<.5?-1:1)*(3+$()*2.5),!0,$()*6]]).map(([e,t,n,r])=>({g:wg(n),a:e,b:t,ph:r,way:t>0?-1:1})),Eg=null,Dg=new Bn;Dh.add(Dg),window.near3d=Dg;var Og=(()=>{let e=Array.from({length:388},(e,t)=>{let n=1-2*(t+.5)/388,r=Math.sqrt(1-n*n),i=t*2.399963;return[r*Math.cos(i),n,r*Math.sin(i)]});for(let t=0;t<160;t++){let n=e.map(()=>[0,0,0]);for(let t=0;t<388;t++)for(let r=t+1;r<388;r++){let i=[0,1,2].map(n=>e[t][n]-e[r][n]),a=i[0]**2+i[1]**2+i[2]**2;if(a>.16)continue;let o=1/(a*a);for(let e=0;e<3;e++)n[t][e]+=i[e]*o,n[r][e]-=i[e]*o}let r=Math.max(...n.map(e=>Math.hypot(...e))),i=.03*(1-t/170)/r;e.forEach((e,t)=>{for(let r=0;r<3;r++)e[r]+=n[t][r]*i;let r=Math.hypot(...e);for(let t=0;t<3;t++)e[t]/=r})}let t=new ia(1,84),n=t.attributes.position,r=new Float32Array(n.count*3),i=new Float32Array(n.count*2),a=new Float32Array(n.count*3),o=.0965,s=.0125;for(let t=0;t<n.count;t++){let c=[n.getX(t),n.getY(t),n.getZ(t)],l=Math.hypot(...c);for(let e=0;e<3;e++)c[e]/=l;let u=-1,d=null;for(let t of e){let e=c[0]*t[0]+c[1]*t[1]+c[2]*t[2];e>u&&(u=e,d=t)}let f=Math.acos(Math.min(1,u))/o,p=0,m=0;f<1&&(p=-s*(1-f*f)**1.35,m=s*1.35*(1-f*f)**.35*2*f/o);let h=c.map((e,t)=>e*u-d[t]),g=Math.hypot(...h)||1,_=c.map((e,t)=>e-m*h[t]/g),v=Math.hypot(..._),y=Math.floor(t/3)*3,b=n.getZ(y)+n.getZ(y+1)+n.getZ(y+2)>=0?1:-1,x=1+p/s*.1;r.set(_.map(e=>e/v),t*3),a.set([x,x,x],t*3),i.set([.5+b*c[0]*.5,.5+c[1]*.5],t*2),c.forEach((e,t)=>{c[t]=e*(1+p)}),n.array.set(c,t*3)}t.setAttribute(`normal`,new kr(r,3)),t.setAttribute(`uv`,new kr(i,2)),t.setAttribute(`color`,new kr(a,3));let c=2048,l=Object.assign(document.createElement(`canvas`),{width:c,height:c}),u=l.getContext(`2d`),d=c/2/649;u.fillStyle=`#f7f8f6`,u.fillRect(0,0,c,c),u.setTransform(d,0,0,d,c/2-422*d,c/2-268*d),u.lineCap=u.lineJoin=`round`;let f=(e,t,n)=>{u.strokeStyle=t,u.lineWidth=n,u.stroke(new Path2D(e))};for(let e of[`M172 122 C130 138 98 120 114 100 C132 76 175 75 232 76 C300 78 345 86 384 64`,`M226 112 C190 170 152 262 95 257 C72 255 60 246 52 232`,`M186 230 C214 214 242 190 264 158 C246 192 222 236 256 229 C290 220 326 172 354 126 C330 172 300 226 336 227 C382 226 442 182 474 126 C494 90 466 80 444 106 C418 138 402 192 424 219 C444 243 482 220 502 204 C540 196 552 160 527 155 C500 153 488 200 508 222 C530 242 568 220 602 158 C584 192 572 236 606 235 C634 230 654 202 660 162 C668 194 694 234 652 237 C692 246 718 214 754 154 C730 200 704 246 740 250 C760 252 770 246 770 236`,`M322 145 L380 142`,`M720 172 L793 185`])f(e,`#17181a`,17.5);u.fillStyle=`#17181a`;for(let[e,t]of[[284,134],[612,130]])u.beginPath(),u.arc(e,t,12,0,7),u.fill();f(`M414 391 L449 391 L405 535`,`#e8101c`,14),f(`M358 535 L443 536`,`#e8101c`,13),Lp&&(u.resetTransform(),u.fillStyle=`#f7f8f6`,u.fillRect(0,0,c,c),u.textAlign=`center`,u.fillStyle=`#09382e`,u.font=`italic 900 222px Georgia`,u.fillText(`Golf`,1024,923),u.font=`bold 92px Helvetica`,u.fillText(`V I S I O N`,1024,1040),u.fillStyle=`#af2817`,u.font=`bold 136px Georgia`,u.fillText(String(Z.n),1024,1230));let p=new Vi(l);p.colorSpace=Ke,p.anisotropy=16;let m=new xi(t,new xa({map:p,vertexColors:!0,roughness:.38,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.8,fog:!1}));return m.castShadow=!0,Dg.add(m),m})(),kg=.0214,Ag=new xi(new aa([[0,0],[.0021,0],[.0022,.034],[.0027,.041],[.0043,.0475],[.0059,.0515],[.0062,.0528],[.0056,.053],[.003,.0512],[0,.0505]].map(e=>new H(...e)),40),new xa({color:15789024,roughness:.45,clearcoat:.4,side:2}));Ag.position.set(dg[0],vh(...dg)+.003,dg[1]),Dg.add(Ag);var jg=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,2,32,32,32);return n.addColorStop(0,`rgba(0,0,0,.75)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Vi(e)})();for(let[e,t]of rg){let n=new xi(new oa(.74,.59),new ri({map:jg,color:1512709,transparent:!0,opacity:.94,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(e,vh(e,t)+.012,t),Dh.add(n)}var Mg=new xi(new oa(1,1).rotateX(-Math.PI/2),new ri({map:jg,transparent:!0,depthWrite:!1}));Dg.add(Mg),(()=>{let e=new va({side:2,uniforms:{sun:{value:Eh}},vertexShader:`varying vec3 lp;void main(){lp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 sun;varying vec3 lp;${Oh}void main(){float d=-lp.y;vec2 q=lp.xz+sun.xz*(d/sun.y);float lit=1.-smoothstep(${yh-.004},${yh+.001},length(q)),an=atan(lp.z,lp.x);
      vec3 earth=mix(vec3(.13,.085,.045),vec3(.24,.17,.09),vn(vec2(an*22.,d*420.)));earth=mix(earth,vec3(.1,.16,.04),1.-smoothstep(.002,.007,d+.004*vn(vec2(an*60.,1.))));
      float edge=smoothstep(.0225,.0235,d);vec3 c=mix(earth,vec3(.7,.71,.69),edge);c*=1.-.45*(smoothstep(.0225,.0235,d)-smoothstep(.0235,.029,d));
      if(d>${hg-.001}){float r=length(lp.xz);c=vec3(.62,.63,.61)*(1.-.5*smoothstep(.0,.0015,.0015-abs(r-.03)));}
      c*=mix(.62,.2,smoothstep(0.,${hg},d))+.5*lit;gl_FragColor=vec4(c,1.);}`}),t=new Bn;return t.add(new xi(new qi(yh,yh,hg,96,1,!0).translate(0,-hg/2,0),e),new xi(new Ki(yh,64).rotateX(-Math.PI/2).translate(0,-hg,0),e)),t.position.set(qp[0],vh(...qp),qp[1]),Dh.add(t),t})();var Ng=[];function Pg([e,t],n,r,i,a=[e,t],o=!1){let s=a[0]-e,c=a[1]-t,l=Math.hypot(s,c),u=l*2/(l*2+Math.PI*n),d=new Gr,f=[],p=[],m=[],h=[];[[0,0,.5,.4],[.36,.05,.48,.66],[.66,.2,.4,.88],[.88,.46,.26,1.05],[.97,.8,.02,1.15]].forEach(([e,t,n,r],i)=>{for(let i of[-1,1])f.push(i*n,e,t),p.push(i*.35,1,.2),m.push(r,r,r*.95);if(i){let e=i*2-2;h.push(e,e+1,e+2,e+1,e+3,e+2)}}),d.setAttribute(`position`,new G(f,3)),d.setAttribute(`normal`,new G(p,3)),d.setAttribute(`color`,new G(m,3)),d.setIndex(h);let g=new ba({side:2,vertexColors:!0,roughness:.7,envMapIntensity:.6});g.customProgramCacheKey=()=>`lawn`,g.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal=normalize(vNormal+vec3(0.,1e-4,1e-4));`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb=clamp(diffuseColor.rgb,vec3(.004),vec3(1.5));`)};let _=new Ni(d,g,r),v=new zn,y=new W;for(let d=0;d<r;d++){let r=$()*6.283,f=n*$()**.8,p=e,m=t;if(l){let e=$();$()<u?(r=Math.atan2(c,s)+($()<.5?1:-1)*Math.PI/2,p+=s*e,m+=c*e):e<.5&&(p=a[0],m=a[1])}let h=p+Math.cos(r)*f,g=m+Math.sin(r)*f,b=i*(.6+$()*.7)*(1-.85*(f/n)**1.5);if(v.position.set(h,vh(h,g),g),v.rotation.set(($()-.5)*.7,$()*6.283,($()-.5)*.7),v.scale.set(i*(.075+$()*.06),b,b*(.5+$()*.9)),v.updateMatrix(),Math.hypot(h-qp[0],g-qp[1])<yh+.002&&v.matrix.makeScale(0,0,0),_.setMatrixAt(d,v.matrix),_.setColorAt(d,y.setRGB(.06,.145,.036).multiplyScalar(1.15+$()*.7).lerp(new W(.13,.17,.05),$()*.35).lerp(new W(.13,.3,.062),Math.min(1,f/n)**(o?.25:.55)*.9)),o){let e=h*Th[0]+g*Th[1],t=-h*Th[1]+g*Th[0],n=Math.sin((e*fh[0]+t*fh[1])*5.6);_.setColorAt(d,y.multiplyScalar(n>0?1.04:.93))}}_.receiveShadow=!0,_.frustumCulled=!1,Dg.add(_),Ng.push({m:_,count:r,at:ug(a[0],vh(...a),a[1]),from:o?9:.5,till:o?17:4.5})}if(Pg(dg,1.9,jp?7e4:24e4,.021),Rp){for(let e of fg.slice(1))e.putt||Pg(e.a,1.5,jp?45e3:15e4,.014);let e=fg.find(e=>e.putt);Pg(e?.a??qp,1.5,Math.round(Math.min(1.1,.45+.06*(e?.dist??6))*(jp?24e4:1e6)),.0062,qp,!0)}var Fg=72,Ig=new xi(new Gr,new ri({color:16777215,transparent:!0,depthWrite:!1,side:2,fog:!1}));{let e=[];for(let t=0;t<Fg-1;t++){let n=t*2;e.push(n,n+1,n+2,n+1,n+3,n+2)}Ig.geometry.setAttribute(`position`,new kr(new Float32Array(Fg*6),3)),Ig.geometry.setIndex(e),Ig.frustumCulled=!1,Dg.add(Ig)}function Lg(e,t){let n=t.p.distanceTo(cg.position),r=t.s===vg&&t.y<0?kg:Math.max(kg,n*.0055),i=t.s===fg[0]&&t.k<=0?.004:.003,a=t.s===vg&&t.y<0;Og.position.copy(t.p),Og.position.y+=r+i*(a?0:1),Og.material.color.setScalar((t.s===vg?.74:.9)*(a?1+t.y/hg*.3:1)),Og.scale.setScalar(r),Og.visible=!0;let o=Math.atan2(t.s.u[0],t.s.u[1]);Og.rotation.set(0,0,0),Og.rotateY(o+Math.PI-.12),t.k>0&&t.k<1&&Og.rotateX(t.f*t.s.dist*(t.s.putt?24:1.7)),Ag.visible=e<fg[0].t0+.1;let s=1+Math.max(0,t.y)*.2;if(Mg.position.set(t.p.x-Eh.x*r*1.1,vh(t.p.x,t.p.z)+.009,t.p.z-Eh.z*r*1.1),Mg.rotation.y=Math.atan2(-Eh.z,Eh.x),Mg.scale.set(r*4.2*s,1,r*2.7*s),Mg.material.opacity=a?0:.8/(1+Math.max(0,t.y)*.5),!t.s.putt){let e=(t.y+r)/Eh.y,n=t.p.x-Eh.x*e,i=t.p.z-Eh.z*e;Mg.position.set(n,vh(n,i)+.012,i),Mg.material.opacity=.7/(1+t.y*.52)}let c=t.s.t0,l=c+t.s.move*.7,u=Ig.geometry.attributes.position;if(Ig.visible=!t.s.putt&&e>c&&e<l+1,Ig.visible){let t=Math.min(e,l),r=.45*n*lg(t-c,.45,1),i=Math.max(c+.001,t-1.1);for(;i<t-.05&&Sg(i).p.distanceTo(cg.position)<r;)i+=.02;let a=Array.from({length:Fg},(e,n)=>{let r=Sg(i+(t-i)*n/(Fg-1)).p;return r.y+=kg,r}),o=ug(0,0,0),s=ug(0,0,0);a.forEach((e,t)=>{s.subVectors(a[Math.min(Fg-1,t+1)],a[Math.max(0,t-1)]),o.subVectors(cg.position,e);let n=Math.max(.006,o.length()*.0019)*(.35+.65*t/Fg);o.cross(s).normalize().multiplyScalar(n),u.setXYZ(t*2,e.x+o.x,e.y+o.y,e.z+o.z),u.setXYZ(t*2+1,e.x-o.x,e.y-o.y,e.z-o.z)}),u.needsUpdate=!0,Ig.material.opacity=.85*(1-lg(e,l+.1,l+1))}}function Rg(e,t){for(let e of Ng)e.m.count=Math.max(1,Math.round(e.count*(1-lg(cg.position.distanceTo(e.at),e.from,e.till))));let n=bh.value,r=og.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),i=r.getY(e);r.setZ(e,t*(.17*Math.sin(t*5.2-n*9)+.06*Math.sin(t*9+i*3-n*14)))}r.needsUpdate=!0,og.computeVertexNormals();let i=-Th[1],a=Th[0],o=Math.max(.5,cg.position.distanceTo(ag.position)*(Q?.032:.075));ag.getObjectByName(`pole`).scale.set(o,1,o),t?Lg(e,t):Og.visible=Ag.visible=Mg.visible=Ig.visible=!1;for(let e of Tg){let t=n*.8+e.ph,r=t%3.2,o=r<1.9,s=(Math.floor(t/3.2)*1.9+Math.min(r,1.9)-e.ph*.6)*.55,c=e.b+e.way*s,l=Wp[0][0]+Th[0]*e.a+i*c,u=Wp[0][1]+Th[1]*e.a+a*c;e.g.position.set(l,_h(l,u),u),e.g.rotation.y=Math.atan2(-a*e.way,i*e.way)+.25*Math.sin(t*.9),e.g.neck.rotation.z=o?-.12+.14*Math.sin(n*11+e.ph):-1.9*lg(r,1.95,2.2)*(1-lg(r,2.95,3.2))+.18*Math.sin(n*16)*(r>2.2&&r<2.95),e.g.legs.forEach((t,r)=>{t.rotation.z=o?Math.sin(n*11+e.ph+r*Math.PI)*.55:0})}if(Eg){let e=lg(n,bg+.9,yg-.5)*xh.len.value,t=xh.a.value.x+xh.d.value.x*e,r=xh.a.value.y+xh.d.value.y*e;xh.k.value=e,Eg.position.set(t,_h(t,r)+.11*Eg.scale.x,r),Eg.rotation.set(0,Math.atan2(xh.d.value.x,xh.d.value.y),0),Eg.rotateX(.78+.05*Math.sin(n*5))}}var zg=new un().makeScale(0,0,0);function Bg(e){for(let t of Wm)if(t.blocks)for(let n of t.meshes)n.setMatrixAt(t.i,e?zg:t.matrix),n.instanceMatrix.needsUpdate=!0}{let e=xg.all,t=xg.eye,n=xg.bunker&&{m:xg.bunker};for(let t of e)if(t!==n?.m){let e=t.r[Math.floor($()*t.r.length)],n=1.12,r=t.x+(e[0]-t.x)*n,i=t.z+(e[1]-t.z)*n,a=Cg();a.position.set(r,_h(r,i)+.12,i),a.rotation.set(0,$()*6,0),a.rotateX(1.5),Dh.add(a)}if(n){let{m:e}=n,r=qp[0]-t.x,i=qp[1]-t.z,a=Math.hypot(r,i),o=-i/a,s=r/a,c=t=>ah(hm,e.x+o*t,e.z+s*t)>.9,l=0,u=0;for(;l>-2.8&&c(l-.5);)l-=.5;for(;u<2.2&&c(u+.5);)u+=.5;xh.a.value.set(e.x+o*(l+.4),e.z+s*(l+.4)),xh.d.value.set(o,s),xh.len.value=Math.max(1.5,(u-l)*.72),Eg=Cg(),Eg.scale.setScalar(1.45),Dh.add(Eg)}}{let{makeStrategy:e}=await Sp(async()=>{let{makeStrategy:e}=await Promise.resolve().then(()=>(Op(),Ep));return{makeStrategy:e}},void 0,import.meta.url);window.strategyFrame=e({plan:s[Z.n-1],hole:Z,V:ug,cam:cg,strokes:fg,ground:vh,ballAt:Sg,ballMesh:Og,flag:ag,tail:Ig,alive:Rg,draw:Gh,renderer:Sh,ease:lg,clock:bh,pheasants:Tg,worker:Eg})}for(let e=0;e<window.filmSeconds;e+=.1){let t=window.strategyFrame(e,!0,!0),n=cg.position,r=t.x-n.x,i=t.z-n.z,a=Math.max(.001,Math.hypot(r,i));for(let e of Wm){if(e.blocks)continue;let o=Math.max(0,Math.min(a,((e.x-n.x)*r+(e.z-n.z)*i)/a));Math.hypot(n.x+r/a*o-e.x,n.z+i/a*o-e.z)<e.h*.46+1.5&&n.y+(t.y-n.y)*o/a<e.h*1.15&&(e.blocks=!0)}}Bg(!0);var Vg=Sh.getContext();function Hg(e){if(Vg.isContextLost())throw Error(`Memoria grafica esaurita. Prova il film sul Mac.`);return window.strategyFrame(e,!0)}window.filmReady({seconds:window.filmSeconds,render:Hg,export:(e,t)=>fp(Hg,window.filmSeconds,Np,Pp,e,t),dispose:()=>Sh.forceContextLoss()});
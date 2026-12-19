(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,P=33779,F=35840,I=35841,L=35842,te=35843,ne=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,R=2302,at=2303,ot=2400,st=2401,z=2402,ct=3200,lt=`srgb`,B=`srgb-linear`,ut=`linear`,dt=`srgb`,ft=7680,pt=35044,mt=2e3;function ht(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function gt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _t(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function vt(){let e=_t(`canvas`);return e.style.display=`block`,e}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function St(...e){let t=e.join(` `);t in yt||(yt[t]=!0,V(...e))}function Ct(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:an,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new W,hn=new pn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return St(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return St(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return St(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new G,_n=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ut:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:ut,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=_t(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_t(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new W,nr=class r extends Tt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=rn(),this.name=``,this.source=new Tn(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sr=class extends nr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new W,ur=new cr,dr=new W(0,0,0),fr=new W(1,1,1),pr=new W,mr=new W,hr=new W,gr=new cr,_r=new pn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new W,Sr=new pn,Cr=new cr,wr=new W,Tr=new W,Er=new W,ei=new pn,ti=new W(1,0,0),ni=new W(0,1,0),ri=new W(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new vr,r=new pn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cr},normalMatrix:{value:new G}}),this.matrix=new cr,this.matrixWorld=new cr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ci.DEFAULT_UP=new W(0,1,0),ci.DEFAULT_MATRIX_AUTO_UPDATE=!0,ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=on(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=fi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return yn.workingToColorSpace(gi.copy(this),e),Math.round(an(gi.r*255,0,255))*65536+Math.round(an(gi.g*255,0,255))*256+Math.round(an(gi.b*255,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=lt){yn.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi);let n=sn(pi.h,mi.h,t),r=sn(pi.s,mi.s,t),i=sn(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new K;K.NAMES=fi;var _i=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},vi=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new W,bi=new W,xi=new W,Si=new W,Ci=new W,wi=new W,Ti=new W,Ei=new W,ea=new W,ta=new W,na=new rr,ra=new rr,ia=new rr,aa=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return!ba(t,ua,da,fa,_a)||(t=[1,0,0,0,1,0,0,0,1],!ba(t,ua,da,fa,_a))?!1:(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],ba(t,ua,da,fa,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new W,new W,new W,new W,new W,new W,new W,new W],ca=new W,la=new oa,ua=new W,da=new W,fa=new W,pa=new W,ma=new W,ha=new W,ga=new W,_a=new W,va=new W,ya=new W;function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new W,Sa=new U,Ca=0,wa=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new oa,no=new W,ro=new W,io=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new cr,so=new ci,co=new W,lo=new oa,uo=new oa,fo=new W,po=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ht(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,lo.min),this.boundingBox.expandByPoint(fo),fo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(lo.min,uo.min),lo.expandByPoint(fo),fo.addVectors(lo.max,uo.max),lo.expandByPoint(fo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=new W,ho=new W,go=new G,_o=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mo.subVectors(n,t).cross(ho.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||go.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vo=0,yo=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ft,this.stencilZFail=ft,this.stencilZPass=ft,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _o().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bo=new W,xo=new W,So=new W,Co=new W,wo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bo.copy(this.origin).addScaledVector(this.direction,t),bo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xo.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(xo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Co.dot(this.direction),s=-Co.dot(So),c=Co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xo).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;bo.subVectors(e.center,this.origin);let n=bo.dot(this.direction),r=bo.dot(bo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,I=T-N*D,L=E-P*D,te=O-N*A,ne=k-P*A,re=ee-N*M,ie=j-P*M,ae=re*ne-ie*te,oe=I*ie-L*re,se=te*L-ne*I;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=F*(ae*D+oe*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eo=new cr,es=new wo,ts=new io,ns=new W,rs=new W,is=new W,as=new W,os=new W,ss=new W,cs=new W,ls=new W,us=class extends ci{constructor(e=new po,t=new To){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ss.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(os.fromBufferAttribute(s,e),a?ss.addScaledVector(os,r):ss.addScaledVector(os.sub(t),r))}t.add(ss)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(i),es.copy(e.ray).recast(e.near),ts.containsPoint(es.origin)===!1&&(es.intersectSphere(ts,ns)===null||es.origin.distanceToSquared(ns)>(e.far-e.near)**2)||(Eo.copy(i).invert(),es.copy(e.ray).applyMatrix4(Eo),(n.boundingBox===null||es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ds(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ls.copy(s),ls.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ls);return c<n.near||c>n.far?null:{distance:c,point:ls.clone(),object:e}}function fs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,rs),e.getVertexPosition(c,is),e.getVertexPosition(l,as);let u=ds(e,t,n,r,rs,is,as,cs);if(u){let e=new W;aa.getBarycoord(cs,rs,is,as,e),i&&(u.uv=aa.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=aa.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=aa.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};aa.getNormal(rs,is,as,t.normal),u.face=t,u.barycoord=e}return u}var ps=class extends nr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ms=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new cr,gs=new cr,_s=[],vs=new oa,ys=new cr,bs=new us,xs=new io,Ss=class extends us{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ys)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),vs.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(vs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),xs.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hs),gs.multiplyMatrices(n,hs),bs.matrixWorld=gs,bs.raycast(e,_s);for(let e=0,n=_s.length;e<n;e++){let n=_s[e];n.instanceId=i,n.object=this,t.push(n)}_s.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new io,ws=new U(.5,.5),Ts=new W,Es=class{constructor(e=new _o,t=new _o,n=new _o,r=new _o,i=new _o,a=new _o){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476+ws.distanceTo(e.center),Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ts.x=r.normal.x>0?e.max.x:e.min.x,Ts.y=r.normal.y>0?e.max.y:e.min.y,Ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ec=new cr,tc=class e{constructor(){this.coordinateSystem=mt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Es),n[e].setFromProjectionMatrix(ec,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Es),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nc=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends nr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ic=class extends rc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ac=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oc=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sc=class e extends po{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new eo(a,3)),this.setAttribute(`normal`,new eo(o,3)),this.setAttribute(`uv`,new eo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cc=class e extends po{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new eo(u,3)),this.setAttribute(`normal`,new eo(d,3)),this.setAttribute(`uv`,new eo(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lc=class e extends cc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uc=class e extends po{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new eo(i,3)),this.setAttribute(`normal`,new eo(i.slice(),3)),this.setAttribute(`uv`,new eo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},dc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new cr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(an(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(an(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fc=class extends dc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends fc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function mc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hc=new W,gc=new W,_c=new mc,vc=new mc,yc=new mc,bc=class extends dc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(gc.subVectors(r[0],r[1]).add(r[0]),c=gc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(hc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=hc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_c.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),vc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),yc.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(_c.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),vc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),yc.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(_c.calc(s),vc.calc(s),yc.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sc(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Cc(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var wc=class extends dc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cc(e,r.x,i.x,a.x,o.x),Cc(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends dc{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cc(e,r.x,i.x,a.x,o.x),Cc(e,r.y,i.y,a.y,o.y),Cc(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends dc{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends dc{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends dc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sc(e,r.x,i.x,a.x),Sc(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends dc{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sc(e,r.x,i.x,a.x),Sc(e,r.y,i.y,a.y),Sc(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends dc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(xc(o,s.x,c.x,l.x,u.x),xc(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},il=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:bc,CubicBezierCurve:wc,CubicBezierCurve3:Tc,EllipseCurve:fc,LineCurve:Ec,LineCurve3:el,QuadraticBezierCurve:tl,QuadraticBezierCurve3:nl,SplineCurve:rl}),al=class extends dc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new il[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ol=class extends al{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ec(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new tl(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wc(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new rl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sl=class extends ol{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ol().fromJSON(n))}return this}};function cl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ll(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=gl(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return dl(a,o,n,s,c,l,0),o}function ll(e,t,n,r,i){let a;if(i===pu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uu(i/r|0,e[i],e[i+1],a);return a&&nu(a,a.next)&&(du(a),a=a.next),a}function ul(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(nu(n,n.next)||tu(n.prev,n,n.next)===0)){if(du(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function dl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&xl(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?pl(e,r,i,a):fl(e))t.push(c.i,e.i,l.i),du(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ml(ul(e),t),dl(e,t,n,r,i,a,2)):o===2&&hl(e,t,n,r,i,a):dl(ul(e),t,n,r,i,a,1);break}}}function fl(e){let t=e.prev,n=e,r=e.next;if(tu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&El(i,s,a,c,o,l,m.x,m.y)&&tu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function pl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(tu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Cl(p,m,t,n,r),v=Cl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&El(s,u,c,d,l,f,y.x,y.y)&&tu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&El(s,u,c,d,l,f,b.x,b.y)&&tu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&El(s,u,c,d,l,f,y.x,y.y)&&tu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&El(s,u,c,d,l,f,b.x,b.y)&&tu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ml(e,t){let n=e;do{let r=n.prev,i=n.next.next;!nu(r,i)&&ru(r,n,n.next,i)&&su(r,i)&&su(i,r)&&(t.push(r.i,n.i,i.i),du(n),du(n.next),n=e=i),n=n.next}while(n!==e);return ul(n)}function hl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&eu(o,e)){let s=lu(o,e);o=ul(o,o.next),s=ul(s,s.next),dl(o,t,n,r,i,a,0),dl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gl(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ll(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(wl(o))}i.sort(_l);for(let e=0;e<i.length;e++)n=vl(i[e],n);return n}function _l(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function vl(e,t){let n=yl(e,t);if(!n)return t;let r=lu(n,e);return ul(r,r.next),ul(n,n.next)}function yl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(nu(e,n))return n;do{if(nu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Tl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);su(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function bl(e,t){return tu(e.prev,e,t.prev)<0&&tu(t.next,e,e.next)<0}function xl(e,t,n,r){let i=e;do i.z===0&&(i.z=Cl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Sl(i)}function Sl(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Cl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function wl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Tl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function El(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Tl(e,t,n,r,i,a,o,s)}function eu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ou(e,t)&&(su(e,t)&&su(t,e)&&cu(e,t)&&(tu(e.prev,e,t.prev)||tu(e,t.prev,t))||nu(e,t)&&tu(e.prev,e,e.next)>0&&tu(t.prev,t,t.next)>0)}function tu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function nu(e,t){return e.x===t.x&&e.y===t.y}function ru(e,t,n,r){let i=au(tu(e,t,n)),a=au(tu(e,t,r)),o=au(tu(n,r,e)),s=au(tu(n,r,t));return!!(i!==a&&o!==s||i===0&&iu(e,n,t)||a===0&&iu(e,r,t)||o===0&&iu(n,e,r)||s===0&&iu(n,t,r))}function iu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function au(e){return e>0?1:e<0?-1:0}function ou(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ru(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function su(e,t){return tu(e.prev,e,e.next)<0?tu(e,t,e.next)>=0&&tu(e,e.prev,t)>=0:tu(e,t,e.prev)<0||tu(e,e.next,t)<0}function cu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function lu(e,t){let n=fu(e.i,e.x,e.y),r=fu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uu(e,t,n,r){let i=fu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function du(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function fu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var mu=class{static triangulate(e,t,n=2){return cl(e,t,n)}},hu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];gu(e),_u(n,e);let a=e.length;t.forEach(gu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,_u(n,t[e]);let o=mu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function gu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _u(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vu=class e extends po{constructor(e=new sl([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new eo(r,3)),this.setAttribute(`uv`,new eo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?yu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!hu.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];hu.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=hu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=hu.triangulateShape(e,t)}let F=P.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);te(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];ne(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];ne(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;L(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];L(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function L(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){ie(e),ie(t),ie(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function re(e,t,i,a){ie(e),ie(t),ie(a),ie(t),ie(i),ie(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function ie(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return bu(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new il[i.type]().fromJSON(i)),new e(r,t.options)}},yu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function bu(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var xu=class e extends uc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Su=class e extends uc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cu=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wu=class e extends po{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new eo(s,3)),this.setAttribute(`normal`,new eo(c,3)),this.setAttribute(`uv`,new eo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Tu=class e extends po{constructor(e=new sl([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new eo(r,3)),this.setAttribute(`normal`,new eo(i,3)),this.setAttribute(`uv`,new eo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;hu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];hu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=hu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Eu(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Eu(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ed=class e extends po{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},td=class e extends po{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function nd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(id(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(id(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rd(e){let t={};for(let n=0;n<e.length;n++){let r=nd(e[n]);for(let e in r)t[e]=r[e]}return t}function id(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ad(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function od(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var sd={clone:nd,merge:rd},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ud=class extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nd(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dd=class extends ud{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fd=class extends yo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pd=class extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ct,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},md=class extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _d=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vd=class extends _d{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case z:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case z:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yd=class extends _d{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bd=class extends _d{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xd=class extends _d{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wd(n,t,g,y,r);i[p]=Sd(x,o,_,b,m)}return i}};function Sd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Td=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hd(t,this.TimeBufferType),this.values=hd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hd(e.times,Array),values:hd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gd(e.settings)&&(n.settings={inTangents:hd(e.settings.inTangents,Array),outTangents:hd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case R:t=this.InterpolantFactoryMethodSmooth;break;case at:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return R;case this.InterpolantFactoryMethodBezier:return at}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gd(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gd(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&gt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===R,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ef(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Td.prototype.ValueTypeName=``,Td.prototype.TimeBufferType=Float32Array,Td.prototype.ValueBufferType=Float32Array,Td.prototype.DefaultInterpolation=it;var tf=class extends Td{constructor(e,t,n){super(e,t,n)}};tf.prototype.ValueTypeName=`bool`,tf.prototype.ValueBufferType=Array,tf.prototype.DefaultInterpolation=rt,tf.prototype.InterpolantFactoryMethodLinear=void 0,tf.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}};nf.prototype.ValueTypeName=`color`;var rf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}};rf.prototype.ValueTypeName=`number`;var af=class extends _d{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},of=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}};of.prototype.ValueTypeName=`quaternion`,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends Td{constructor(e,t,n){super(e,t,n)}};sf.prototype.ValueTypeName=`string`,sf.prototype.ValueBufferType=Array,sf.prototype.DefaultInterpolation=rt,sf.prototype.InterpolantFactoryMethodLinear=void 0,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`vector`;var lf=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uf=class extends lf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},df=new cr,ff=new W,pf=new W,mf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new cr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new rr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(df,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hf=new W,gf=new pn,_f=new W,vf=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cr,this.projectionMatrix=new cr,this.projectionMatrixInverse=new cr,this.coordinateSystem=mt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hf,gf,_f),_f.x===1&&_f.y===1&&_f.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hf,gf,_f.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hf,gf,_f),_f.x===1&&_f.y===1&&_f.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hf,gf,_f.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yf=new W,bf=new U,xf=new U,Sf=class extends vf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yf.x,yf.y).multiplyScalar(-e/yf.z),yf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yf.x,yf.y).multiplyScalar(-e/yf.z)}getViewSize(e,t){return this.getViewBounds(e,bf,xf),t.subVectors(xf,bf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cf=class extends mf{constructor(){super(new Sf(90,1,.5,500)),this.isPointLightShadow=!0}},wf=class extends lf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tf=class extends vf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends mf{constructor(){super(new Tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ep=class extends lf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tp=-90,np=1,rp=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sf(tp,np,e,t);r.layers=this.layers,this.add(r);let i=new Sf(tp,np,e,t);i.layers=this.layers,this.add(i);let a=new Sf(tp,np,e,t);a.layers=this.layers,this.add(a);let o=new Sf(tp,np,e,t);o.layers=this.layers,this.add(o);let s=new Sf(tp,np,e,t);s.layers=this.layers,this.add(s);let c=new Sf(tp,np,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ip=class extends Sf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ap=RegExp(`[\\[\\]\\.:\\/]`,`g`),op=`[^\\[\\]\\.:\\/]`,sp=`((?:WC+[\\/:])*)`.replace(`WC`,op),cp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,op),lp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,op),up=RegExp(`^`+sp+`([^\\[\\]:\\/]+)?`+cp+lp+`$`),dp=[`material`,`materials`,`bones`,`map`],fp=class{constructor(e,t,n){let r=n||pp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ap,``)}static parseTrackName(e){let t=up.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);dp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pp.Composite=fp,pp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pp.prototype.GetterByBindingType=[pp.prototype._getValue_direct,pp.prototype._getValue_array,pp.prototype._getValue_arrayElement,pp.prototype._getValue_toArray],pp.prototype.SetterByBindingTypeAndVersioning=[[pp.prototype._setValue_direct,pp.prototype._setValue_direct_setNeedsUpdate,pp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pp.prototype._setValue_array,pp.prototype._setValue_array_setNeedsUpdate,pp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pp.prototype._setValue_arrayElement,pp.prototype._setValue_arrayElement_setNeedsUpdate,pp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pp.prototype._setValue_fromArray,pp.prototype._setValue_fromArray_setNeedsUpdate,pp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mp=new cr,hp=class{constructor(e,t,n=0,r=1/0){this.ray=new wo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(e,t=!0,n=[]){return _p(e,this,n,t),n.sort(gp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)_p(e[r],this,n,t);return n.sort(gp),n}};function gp(e,t){return e.distance-t.distance}function _p(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)_p(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function vp(e,t,n,r){let i=yp(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case te:return Math.max(e,16)*Math.max(t,8)/4;case F:case L:return Math.max(e,8)*Math.max(t,8)/2;case ne:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function yp(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function bp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Sp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},q={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Cp={basic:{uniforms:rd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Sp.meshbasic_vert,fragmentShader:Sp.meshbasic_frag},lambert:{uniforms:rd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Sp.meshlambert_vert,fragmentShader:Sp.meshlambert_frag},phong:{uniforms:rd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Sp.meshphong_vert,fragmentShader:Sp.meshphong_frag},standard:{uniforms:rd([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sp.meshphysical_vert,fragmentShader:Sp.meshphysical_frag},toon:{uniforms:rd([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new K(0)}}]),vertexShader:Sp.meshtoon_vert,fragmentShader:Sp.meshtoon_frag},matcap:{uniforms:rd([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Sp.meshmatcap_vert,fragmentShader:Sp.meshmatcap_frag},points:{uniforms:rd([q.points,q.fog]),vertexShader:Sp.points_vert,fragmentShader:Sp.points_frag},dashed:{uniforms:rd([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sp.linedashed_vert,fragmentShader:Sp.linedashed_frag},depth:{uniforms:rd([q.common,q.displacementmap]),vertexShader:Sp.depth_vert,fragmentShader:Sp.depth_frag},normal:{uniforms:rd([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Sp.meshnormal_vert,fragmentShader:Sp.meshnormal_frag},sprite:{uniforms:rd([q.sprite,q.fog]),vertexShader:Sp.sprite_vert,fragmentShader:Sp.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sp.background_vert,fragmentShader:Sp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Sp.backgroundCube_vert,fragmentShader:Sp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sp.cube_vert,fragmentShader:Sp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sp.equirect_vert,fragmentShader:Sp.equirect_frag},distance:{uniforms:rd([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sp.distance_vert,fragmentShader:Sp.distance_frag},shadow:{uniforms:rd([q.lights,q.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Sp.shadow_vert,fragmentShader:Sp.shadow_frag}};Cp.physical={uniforms:rd([Cp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Sp.meshphysical_vert,fragmentShader:Sp.meshphysical_frag};var wp={r:0,b:0,g:0},Tp=new cr,Ep=new G;Ep.set(-1,0,0,0,1,0,0,0,1);function em(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(wp,od(e)),n.buffers.color.setClear(wp.r,wp.g,wp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new us(new oc(1,1,1),new ud({name:`BackgroundCubeMaterial`,uniforms:nd(Cp.backgroundCube.uniforms),vertexShader:Cp.backgroundCube.vertexShader,fragmentShader:Cp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ep),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==dt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new us(new Cu(2,2),new ud({name:`BackgroundMaterial`,uniforms:nd(Cp.background.uniforms),vertexShader:Cp.background.vertexShader,fragmentShader:Cp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==dt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function tm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function nm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function im(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _o,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var am=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oc(5,5,5),i=new ud({name:`CubemapFromEquirect`,uniforms:nd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new us(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new rp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},om=256,sm=3,cm=20,lm=256,um=16,dm=3,fm=new W,pm=new K,mm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rp(1,10,null),this._boxMesh=new us(new oc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pm));let h=new rp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(om,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?om:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hm(e,!1,!1),n=Math.log2(e)-sm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=vm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/um);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ym());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hm(e,t,n){return new am(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:B,depthBuffer:n})}function gm(e,t,n){return new ud({name:e,uniforms:t,vertexShader:Sp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _m(){return gm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lm}u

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
	`)}function vm(){return gm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function ym(){return gm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cm}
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
	`)}function bm(){return gm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xm(){return gm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new am(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new mm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Em(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function eh(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new or(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new U(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function th(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var nh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rh(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new us(u,d),p=new Tf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ar(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=nh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ih=new nr,ah=new rc(1,1),oh=new ic(1),sh=new or,ch=new sr,lh=new nc,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function hh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uh[i];if(a===void 0&&(a=new Float32Array(i),uh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _h(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vh(e,t){let n=dh[t];n===void 0&&(n=new Int32Array(t),dh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2fv(this.addr,t),_h(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gh(n,t))return;e.uniform3fv(this.addr,t),_h(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4fv(this.addr,t),_h(n,t)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;mh.set(r),e.uniformMatrix2fv(this.addr,!1,mh),_h(n,r)}}function wh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;ph.set(r),e.uniformMatrix3fv(this.addr,!1,ph),_h(n,r)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;fh.set(r),e.uniformMatrix4fv(this.addr,!1,fh),_h(n,r)}}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2iv(this.addr,t),_h(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3iv(this.addr,t),_h(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4iv(this.addr,t),_h(n,t)}}function rg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2uiv(this.addr,t),_h(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3uiv(this.addr,t),_h(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4uiv(this.addr,t),_h(n,t)}}function sg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih,n.setTexture2D(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ch,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh,n.setTextureCube(t||a,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sh,i)}function fg(e){switch(e){case 5126:return yh;case 35664:return bh;case 35665:return xh;case 35666:return Sh;case 35674:return Ch;case 35675:return wh;case 35676:return Th;case 5124:case 35670:return Eh;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return rg;case 36294:return ig;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}function pg(e,t){e.uniform1fv(this.addr,t)}function mg(e,t){let n=hh(t,this.size,2);e.uniform2fv(this.addr,n)}function hg(e,t){let n=hh(t,this.size,3);e.uniform3fv(this.addr,n)}function gg(e,t){let n=hh(t,this.size,4);e.uniform4fv(this.addr,n)}function _g(e,t){let n=hh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vg(e,t){let n=hh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yg(e,t){let n=hh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bg(e,t){e.uniform1iv(this.addr,t)}function xg(e,t){e.uniform2iv(this.addr,t)}function Sg(e,t){e.uniform3iv(this.addr,t)}function Cg(e,t){e.uniform4iv(this.addr,t)}function wg(e,t){e.uniform1uiv(this.addr,t)}function Tg(e,t){e.uniform2uiv(this.addr,t)}function Eg(e,t){e.uniform3uiv(this.addr,t)}function e_(e,t){e.uniform4uiv(this.addr,t)}function t_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ch,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sh,a[e])}function a_(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return hg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return Sg;case 35669:case 35673:return Cg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return i_}}var o_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fg(t.type)}},s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},c_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l_=/(\w+)(\])?(\[|\.)?/g;function u_(e,t){e.seq.push(t),e.map[t.id]=t}function d_(e,t,n){let r=e.name,i=r.length;for(l_.lastIndex=0;;){let a=l_.exec(r),o=l_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u_(n,l===void 0?new o_(s,e,t):new s_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c_(s),u_(n,e)),n=e}}}var f_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m_=37297,h_=0;function g_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var __=new G;function v_(e){yn._getMatrix(__,yn.workingColorSpace,e);let t=`mat3( ${__.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case ut:return[t,`LinearTransferOETF`];case dt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function y_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+g_(e.getShaderSource(t),r)}return i}var b_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},x_=new W;function S_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function C_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function w_(e){return e!==``}function T_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function t1(e){return e.replace(e1,n1)}function n1(e,t){let n=Sp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t1(n)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i1(e){return e.replace(r1,a1)}function a1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c1={302:`ENVMAP_MODE_REFRACTION`},l1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w_).join(`
`),p=S_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w_).join(`
`)).length>0&&(g+=`
`)):(h=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w_).join(`
`),g=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Sp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=b_[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Sp.colorspace_pars_fragment,function(e,t){let n=v_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(x_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${x_.x.toFixed(4)}, ${x_.y.toFixed(4)}, ${x_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w_).join(`
`)),o=t1(o),o=T_(o,n),o=E_(o,n),s=t1(s),s=T_(s,n),s=E_(s,n),o=i1(o),s=i1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p_(i,i.VERTEX_SHADER,v),x=p_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=y_(i,b,`vertex`),n=y_(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f_(i,m),w=C_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d1=0,f1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p1(e),t.set(e,n)),n}},p1=class{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}};function m1(e,t,n,r,i,a){let o=new yr,s=new f1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?ct.length-1:null,envMapSize:L?ct[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cp[t];n=sd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g1),r.length>1&&r.sort(t||_1),i.length>1&&i.sort(t||_1)}}}function y1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v1,e.set(t,[i])):n>=r.length?(i=new v1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function x1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S1=0;function C1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w1(e){let t=new b1,n=x1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new cr,o=new cr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(C1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=S1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T1(e){let t=new w1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T1(e),t.set(n,[a])):r>=i.length?(a=new T1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],r0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],i0=new cr,a0=new W,o0=new W;function s0(e,t,n){let i=new Es,a=new U,s=new U,c=new rr,l=new pd,u=new md,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ud({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new po;y.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new us(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new rc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new am(a.x),p.map.depthTexture=new ic(a.x,m)):(p.map=new ar(a.x,a.y),p.map.depthTexture=new rc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a0.setFromMatrixPosition(d.matrixWorld),e.position.copy(a0),o0.copy(e.position),o0.add(n0[t]),e.up.copy(r0[t]),e.lookAt(o0),e.updateMatrixWorld(),n.makeTranslation(-a0.x,-a0.y,-a0.z),i0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(i0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c0(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new rr().fromArray(P),L=new rr().fromArray(F);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l0(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):_t(`canvas`)}function O(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?ut:yn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){te(e.target)}function L(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,I),F(e),re(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,L),F(e),ae(e)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ie(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ae(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&te(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let oe=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ue={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},de={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},fe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function pe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ue[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ue[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ue[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,de[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,de[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,I),P(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=se(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ie(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=he(r.start,t.width,4),c=he(n.start,t.width,4);r.start<=o+1&&s===c&&he(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function _e(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=me(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=yn.getPrimaries(yn.workingColorSpace),n=t.colorSpace===``?null:yn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ee(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);pe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ge(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=vp(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=vp(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=et(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=et(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n){if(t.image.length!==6)return;let r=me(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=yn.getPrimaries(yn.workingColorSpace),o=t.colorSpace===``?null:yn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ee(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(pe(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=et(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,we(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function be(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Te(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,we(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,we(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function xe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?le(t.depthTexture,0):ce(t.depthTexture,0);let o=i.__webglTexture,s=we(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Te(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=oe;return e>=p.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=ce,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=le,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ye(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Se(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,L),P(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Te(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=we(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),pe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),pe(o,r),ye(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),pe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ye(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ye(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Se(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Te(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ce.length=0,Ce.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ce.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function u0(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,p0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ud({vertexShader:d0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new us(new Cu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m0=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new p0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new U,k=null,A=null,ee=new Sf;ee.viewport=new rr;let j=new Sf;j.viewport=new rr;let M=[ee,j],N=new ip,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()};function I(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ar(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new rc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ar(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ne(N,i);for(let e=0;e<a.length;e++)ne(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),re(e,N,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ie=null,ae=new bp;ae.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new Sf,o.layers.enable(n),o.viewport=new rr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ac,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},h0=new cr,g0=new G;g0.set(-1,0,0,0,1,0,0,0,1);function _0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,od(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function v0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b0=null;function x0(){return b0===null&&(b0=new ps(y0,16,16,k,g),b0.name=`DFG_LUT`,b0.minFilter=o,b0.magFilter=o,b0.wrapS=t,b0.wrapT=t,b0.generateMipmaps=!1,b0.needsUpdate=!0),b0}var S0=class{constructor(e={}){let{canvas:t=vt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,I=!1,L=null,te=null,ne=null,re=null;this._outputColorSpace=lt;let ie=0,ae=0,oe=null,se=-1,ce=null,le=new rr,ue=new rr,de=null,fe=new K(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new rr(0,0,me,he),be=new rr(0,0,me,he),xe=!1,Se=new Es,Ce=new tc,we=!1,Te=!1,Ee=new cr,et=new W,tt=new rr,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return oe===null?ge:1}let R=n;function at(e,n){return t.getContext(e,n)}let ot,st,z,ct,B,ut,dt,ft,pt,ht,gt,_t,yt,xt,St,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),R===null){let t=`webgl2`;if((R=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),H(`WebGLRenderer: `+e.message),e}function on(){ot=new Cm(R),ot.init(),nn=new u0(R,ot),st=new rm(R,ot,e,nn),z=new c0(R,ot),st.reversedDepthBuffer&&h&&z.buffers.depth.setReversed(!0),te=R.createFramebuffer(),ne=R.createFramebuffer(),re=R.createFramebuffer(),ct=new Em(R),B=new h1,ut=new l0(R,ot,z,B,st,nn,ct),dt=new Sm(F),ft=new xp(R),rn=new tm(R,ft),pt=new wm(R,ft,ct,rn),ht=new th(R,pt,ft,rn,ct),Et=new eh(R,st,ut),St=new im(B),gt=new m1(F,dt,ot,st,rn,St),_t=new _0(F,B),yt=new y1,xt=new E1(ot),Tt=new em(F,dt,z,ht,x,s),wt=new s0(F,ht,st),an=new v0(R,ct,st,z),en=new nm(R,ot,ct),tn=new Tm(R,ot,ct),ct.programs=gt.programs,F.capabilities=st,F.extensions=ot,F.properties=B,F.renderLists=yt,F.shadowMap=wt,F.state=z,F.info=ct}S!==1009&&(P=new rh(S,t.width,t.height,o,r,i));let sn=new m0(F,R);this.xr=sn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){sn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=C.has(t)}if(e){let e=oe.texture.type,t=w.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),Tt.dispose(),yt.dispose(),xt.dispose(),ut.dispose(),B.dispose(),dt.dispose(),ht.dispose(),pt.dispose(),rn.dispose(),an.dispose(),gt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,pn),sn.removeEventListener(`sessionend`,mn),hn.stop()};function cn(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),I=!0}function ln(){bt(`WebGLRenderer: Context Restored.`),I=!1;let e=ct.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),ct.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial&&gt.releaseShaderCache(e))})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=En(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=ft.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*it()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*it()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function fn(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),we===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),j=xt.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),L!==null&&L.updateLights(j.state.lightsArray),Te=this.localClippingEnabled,(we=St.init(this.clippingPlanes,Te))===!0&&St.setGlobalState(this.clippingPlanes,t),L!==null&&wt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),j=N.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let U=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new bp;hn.setAnimationLoop(function(e){U&&U(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){U=e,sn.setAnimationLoop(e),e===null?hn.stop():hn.start()},sn.addEventListener(`sessionstart`,pn),sn.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(I===!0)return;L!==null&&L.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=P!==null&&(oe===null||n)&&P.begin(F,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,oe),j=xt.get(e,N.length),j.init(t),j.state.textureUnits=ut.getTextureUnits(),N.push(j),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,mt,t.reversedDepth),Te=this.localClippingEnabled,we=St.init(this.clippingPlanes,Te),k=yt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&G(e,t,-1/0,F.sortObjects)}G(e,t,0,F.sortObjects),k.finish(),L!==null&&L.updateLights(j.state.lightsArray),F.sortObjects===!0&&k.sort(_e,ve),(rt=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&St.beginShadows();let i=j.state.shadowsArray;if(wt.render(i,e,t),we===!0&&St.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);rt&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(k,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),rt&&Tt.render(e),gn(k,e,t)}oe!==null&&ae===0&&(ut.updateMultisampleRenderTarget(oe),ut.updateRenderTargetMipmap(oe)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),rn.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(j=N[N.length-1],ut.setTextureUnits(j.state.textureUnits),we===!0&&St.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,L!==null&&L.renderEnd()};function G(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ht.update(e),a=e.material;a.visible&&k.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,tt.z,s,t)}}else a.visible&&k.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)G(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),we===!0&&St.setGlobalState(F.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),(pe=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),rt&&Tt.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),we===!0&&St.setGlobalState(F.clippingPlanes,r),vn(e,n,r),ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=nt);let r=B.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=gt.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,F),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e,t,n,r,i){t.isScene!==!0&&(t=nt),ut.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?F.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:yn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=j.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;St.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Cn(r,t,i,s,h):Sn(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(T=w=C=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,ut),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,ut),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,ut),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,ut)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,ut),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,ut),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,ut));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=x0()),w){if(E.setValue(R,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&er(O,T),a&&r.fog===!0&&_t.refreshFogUniforms(O,a),_t.refreshMaterialUniforms(O,r,ge,he,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}f_.upload(R,wn(v),O,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f_.upload(R,wn(v),O,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,S),an.bind(n,S)}}return S}function er(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=te),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function tr(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{let e=oe===null?null:B.get(oe).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=tr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nn.convert(l),nn.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=oe===null?null:B.get(oe).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ct(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ne),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ie=0,ae=0,oe=null,z.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},J=(e,t,n,r,i,a,o,s={})=>({id:e,owner:t,label:n,w:r,d:i,h:a,maxTris:o,below:0,originZ:0,variants:[`default`],parts:[],instanced:!1,colliders:[{x:0,z:0,w:r,d:i}],...s}),C0=(e,t,n,r)=>({x:e,z:t,w:n,d:r}),w0=[`body`,`head`,`armL`,`armR`,`legL`,`legR`,`hand`],T0=(e,t)=>J(e,`B`,t,1.2,1,2.1,900,{parts:w0,colliders:[C0(0,0,.8,.8)]}),E0=(e,t)=>J(e,`B`,t,4,3,3.4,1400,{parts:[`counter`]}),ev={gopuram_virupaksha:J(`gopuram_virupaksha`,`A`,`Virupaksha Gopuram`,10,7,16,4500,{colliders:[C0(-3.25,0,3.5,7),C0(3.25,0,3.5,7)]}),vitthala_temple:J(`vitthala_temple`,`A`,`Vitthala Temple`,10,8,12,3600,{colliders:[C0(-3.2,0,3.6,8),C0(3.2,0,3.6,8)]}),musical_hall:J(`musical_hall`,`A`,`Musical Pillars Hall`,9,6,5.2,2800),royal_palace:J(`royal_palace`,`A`,`Royal Palace`,18,12,6.2,4200,{colliders:[C0(0,-1,18,9.6),C0(0,4.9,4.2,2.2)]}),palace_pavilion:J(`palace_pavilion`,`A`,`Royal Pavilion`,8,8,5.5,2400),stone_chariot:J(`stone_chariot`,`A`,`Stone Chariot of Vitthala`,4,6,5,3e3,{parts:[`wheelFL`,`wheelFR`,`wheelBL`,`wheelBR`]}),lotus_mahal:J(`lotus_mahal`,`A`,`Lotus Mahal`,9,9,7.5,4500),elephant_stables:J(`elephant_stables`,`A`,`Elephant Stables`,24,5,7,5500),mahanavami_dibba:J(`mahanavami_dibba`,`A`,`Mahanavami Dibba`,12,12,5,2e3,{parts:[`throne`]}),hemakuta_hill:J(`hemakuta_hill`,`A`,`Hemakuta Hill Shrine`,12,9,7,1800,{parts:[`garlands`],colliders:[C0(-5.6,0,.8,9),C0(-1.8,-4.2,8.4,.6),C0(-1.8,4.2,8.4,.6),C0(-3.6,0,3.4,4),C0(4.2,-3.05,3.6,2.9),C0(4.2,3.05,3.6,2.9),C0(.6,-2.9,2,.9)]}),stepped_tank:J(`stepped_tank`,`A`,`Stepped Tank`,10,10,.5,2500,{below:2.6}),aqueduct:J(`aqueduct`,`A`,`Stone Aqueduct`,10,1.2,2.6,700),nine_domed_mosque:J(`nine_domed_mosque`,`A`,`Nine-Domed Mosque`,9,9,6,4e3),moorish_watchtower:J(`moorish_watchtower`,`A`,`Moorish Watchtower`,4,4,9,1800),boulder_ridge:J(`boulder_ridge`,`A`,`Granite Ridge`,12,6,7,1600,{variants:[`a`,`b`,`c`]}),boulder_cluster:J(`boulder_cluster`,`A`,`Boulder Cluster`,4,4,3,500,{variants:[`a`,`b`,`c`],instanced:!0}),boulder_single:J(`boulder_single`,`A`,`Boulder`,1.6,1.6,1.2,80,{instanced:!0}),tree_palm:J(`tree_palm`,`A`,`Coconut Palm`,3.6,3.6,6,350,{instanced:!0,colliders:[C0(0,0,.6,.6)]}),tree_banyan:J(`tree_banyan`,`A`,`Banyan`,8,8,7,900,{instanced:!0,colliders:[C0(0,0,2,2)]}),tree_banana:J(`tree_banana`,`A`,`Banana Plant`,2,2,2.6,160,{instanced:!0,colliders:[C0(0,0,.5,.5)]}),coracle:J(`coracle`,`A`,`Tungabhadra Coracle`,2.4,2.4,1,400,{parts:[`paddle`]}),bazaar_mandapa:J(`bazaar_mandapa`,`B`,`Bazaar Mandapa`,8,4,4.2,1200,{variants:[`default`,`weathered`]}),stall_spice:E0(`stall_spice`,`Pepper & Spice Stall`),stall_gem:E0(`stall_gem`,`Golconda Gem Stall`),stall_horse:J(`stall_horse`,`B`,`Warhorse Corral`,8,6,3.4,1400,{parts:[`counter`,`horseA`,`horseB`]}),stall_porcelain:E0(`stall_porcelain`,`Ming Porcelain & Silk Stall`),stall_textile:E0(`stall_textile`,`Coromandel Textile & Indigo Stall`),stall_betel:E0(`stall_betel`,`Pan Supari Stall`),gateway_zigzag:J(`gateway_zigzag`,`B`,`Zigzag Gateway`,14,10,8,3500,{variants:[`talarigatta`,`bhima`],colliders:[C0(-2.75,3.5,8.5,3),C0(5.75,3.5,2.5,3),C0(-6.5,0,1,4),C0(6.5,0,1,4),C0(-5.75,-3.5,2.5,3),C0(2.75,-3.5,8.5,3)]}),wall_segment:J(`wall_segment`,`B`,`Fort Wall`,8,1.6,3.6,300,{instanced:!0}),coracle_jetty:J(`coracle_jetty`,`B`,`Tungabhadra Coracle Jetty`,7,6,3.2,900,{colliders:[C0(0,-1,7,4)],parts:[`boat`,`lantern`]}),anegundi_bastion:J(`anegundi_bastion`,`B`,`Anegundi River Bastion`,11,8,7.2,1800,{parts:[`banner`]}),kamalapura_arch:J(`kamalapura_arch`,`B`,`Kamalapura South Gatehouse`,10,5,6.4,1400,{colliders:[C0(-3.6,0,2.8,5),C0(3.6,0,2.8,5)]}),guild_hall:J(`guild_hall`,`B`,`Merchant Guild Hall`,9,7,6.5,2800,{parts:[`door`]}),warehouse:J(`warehouse`,`B`,`Warehouse`,7,6,4.5,1200,{parts:[`door`]}),house_residence:J(`house_residence`,`B`,`Pampapura Residence`,6,5,4.8,1400,{variants:[`loft`,`canal`,`townhouse`,`haveli`],parts:[`door`,`banner`]}),tavern_inn:J(`tavern_inn`,`B`,`Bazaar Chatram & Tavern`,7,6,4.8,1300,{parts:[`door`,`lantern`]}),foreign_house:J(`foreign_house`,`B`,`Foreign Trading House`,8,6,5.8,1500,{parts:[`door`,`crest`]}),tier_scaffold:J(`tier_scaffold`,`B`,`Timber Scaffolding`,11,8,12,900,{colliders:[]}),imperial_banner_arch:J(`imperial_banner_arch`,`B`,`Imperial Festival Arch`,7,2,6,700,{colliders:[],parts:[`pennants`]}),player_stand:J(`player_stand`,`B`,`Trader Bazaar Stand`,4,3,3.6,1200,{variants:[`volume`,`fair`,`luxury`],parts:[`counter`,`banner`]}),player_trader:J(`player_trader`,`B`,`Trader`,2.4,6,2.6,2600,{originZ:-2.4,variants:[`backpack`,`handcart`,`oxcart`],colliders:[C0(0,0,.8,.8)],parts:[...w0,`cargo`]}),npc_portuguese:T0(`npc_portuguese`,`Portuguese Factor`),npc_italian:T0(`npc_italian`,`Italian Merchant`),npc_persian:T0(`npc_persian`,`Persian Broker`),npc_guild_elder:T0(`npc_guild_elder`,`Kannada Guild Elder`),npc_royal_guard:T0(`npc_royal_guard`,`Royal Guard`),npc_scholar_poet:T0(`npc_scholar_poet`,`Scholar-Poet`),npc_broker:J(`npc_broker`,`B`,`Bazaar Specialist Broker`,1.2,1,2.1,900,{variants:[`saraf`,`weaver`,`caravaneer`,`musician`],parts:w0,colliders:[C0(0,0,.8,.8)]}),npc_farmer:J(`npc_farmer`,`B`,`Canal Grower / Ferryman`,1.2,1,2.1,900,{variants:[`farmer`,`ferryman`],parts:w0,colliders:[C0(0,0,.8,.8)]}),npc_crowd:J(`npc_crowd`,`B`,`Ambient Pampapura Townsfolk`,1.2,1,2,500,{variants:[`pilgrim`,`shopper`,`porter`,`foreigner`],parts:w0,colliders:[]}),warhorse:J(`warhorse`,`B`,`Arabian Warhorse`,1.1,3,2.6,1100,{variants:[`bay`,`grey`],colliders:[C0(0,0,1,2.4)],parts:[`body`,`head`,`legFL`,`legFR`,`legBL`,`legBR`,`tail`]})};function tv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new po;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=nv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=nv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function nv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new wa(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Y={graniteLight:0xd9a877,granite:0xc07f52,graniteRust:0xa35d3a,graniteDark:7230279,dressedStone:0xb9ac9a,schist:4869717,sand:0xe6cfa0,road:0xd8b483,earth:0x9a6a43,ochre:0xe0a13a,ochreLight:0xf2c96b,ochreDark:0xb0722a,plaster:0xf3e6c8,plasterShade:0xd9c49c,terracotta:0xc4603a,gold:0xf5c542,verdigris:4171670,paddy:8239978,leaf:5214026,leafDark:3105860,river:2981789,canal:2056075,trunk:8016438,vermilion:0xd6402b,indigo:3096463,turmeric:0xf0b429,betelGreen:6268988,rose:0xd9688a,cream:0xfff4dc,porcelainBlue:3895222,pepper:3812392,gemRed:0xc2183c,gemCyan:6740456,wood:9067059,woodDark:5978658,iron:4014408,ink:2759960,skin1:9263674,skin2:0xa9714b,skin3:0xdca27a,horseBay:8078630,horseGrey:0xcfc7bd,ox:0xeadfca},rv={solid:new fd({name:`solid`,vertexColors:!0,roughness:.92,metalness:0}),glow:new fd({name:`glow`,vertexColors:!0,emissive:0xffb45a,emissiveIntensity:0,roughness:1}),water:new fd({name:`water`,vertexColors:!0,roughness:.25,transparent:!0,opacity:.88})};function iv(e=1){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var X=class e{buckets=new Map;kids=[];box(e,t,n,r,i={}){return this.geom(new oc(e,t,n).translate(0,t/2,0),r,i)}cyl(e,t,n,r,i={},a=8){return this.geom(new cc(e,t,n,a).translate(0,n/2,0),r,i)}cone(e,t,n,r={},i=8){return this.geom(new lc(e,t,i).translate(0,t/2,0),n,r)}dome(e,t,n={},r=1,i=10){return this.geom(new ed(e,i,4,0,Math.PI*2,0,Math.PI/2).scale(1,r,1),t,n)}ball(e,t,n={},r=1){return this.geom(new xu(e,r),t,n)}prism(e,t,n,r={}){let i=new sl(e.map(([e,t])=>new U(e,t)));return this.geom(new vu(i,{depth:t,bevelEnabled:!1}).translate(0,0,-t/2),n,r)}geom(e,t,n={}){let r=e.index?e.toNonIndexed():e;for(let e of Object.keys(r.attributes))e!==`position`&&r.deleteAttribute(e);let i=typeof n.s==`number`?[n.s,n.s,n.s]:n.s??[1,1,1];r.applyMatrix4(new cr().compose(new W(n.x??0,n.y??0,n.z??0),new pn().setFromEuler(new vr(n.rx??0,n.ry??0,n.rz??0)),new W(...i))),r.computeVertexNormals();let a=new K(Y[t]),o=r.getAttribute(`position`).count,s=new Float32Array(o*3);for(let e=0;e<o;e++)a.toArray(s,e*3);r.setAttribute(`color`,new wa(s,3));let c=n.mat??`solid`;return this.buckets.set(c,[...this.buckets.get(c)??[],r]),this}part(e,t,n={}){let r=t.finish(e);return r.position.set(n.x??0,n.y??0,n.z??0),r.rotation.set(n.rx??0,n.ry??0,n.rz??0),this.kids.push(r),this}anchor(t,n,r,i){return this.part(t,new e,{x:n,y:r,z:i})}finish(e){let t=new li;t.name=e;for(let[n,r]of this.buckets){let i=new us(tv(r),rv[n]);i.name=`${e}:${n}`,i.castShadow=n===`solid`,i.receiveShadow=n!==`glow`,t.add(i)}for(let e of this.kids)t.add(e);return t}},av=[-1,1],ov=Math.PI/2;function sv(e,t,n,r,i,a,o=t){let s=new cc(r*Math.SQRT1_2,Math.SQRT1_2,n,4,1,!1,ov/2);e.geom(s.translate(0,n/2,0),i,{...a,s:[t,1,o]})}function cv(e){let t=new X;t.cyl(.69,.69,.49,`graniteDark`,{rz:-ov*e,x:-.31*e},12).cyl(.57,.57,.1,`granite`,{x:.16*e,rz:-ov*e},12).cyl(.18,.23,.22,`sand`,{x:.22*e,rz:-ov*e},8);for(let n=0;n<12;n++){let r=n*Math.PI/6;t.prism([[-.08,.16],[-.115,.44],[0,.62],[.115,.44],[.08,.16]],.12,`graniteLight`,{x:.26*e,ry:ov,rz:r})}return t}function lv(e,t){for(let n of av){for(let r of[1.75,2.3])e.cyl(.145,.12,.52,`dressedStone`,{x:t+n*.21,z:r,y:.1},6);e.ball(.21,`graniteLight`,{x:t+n*.26,z:2.41,y:.82,s:[1,1.24,.54]},0).cone(.085,.34,`plaster`,{x:t+n*.16,y:.64,z:2.59,rx:1.76},5)}e.box(.88,.12,1.47,`graniteDark`,{x:t,z:2.14}).ball(.44,`dressedStone`,{x:t,y:.68,z:2,s:[.91,.86,1.29]}).ball(.34,`dressedStone`,{x:t,y:.81,z:2.46}).cyl(.14,.09,.57,`dressedStone`,{x:t,y:.23,z:2.82,rx:-.2},6).box(.54,.18,.47,`graniteLight`,{x:t,y:.94,z:1.95})}function uv(e,t,n,r,i,a,o=.76,s=!1){let c=t/2,l=c*o,u=n,d=s?[[-1,.52],[-.84,.65],[-.72,.65],[-.66,.76],[-.43,.81],[-.31,.8],[0,.94],[.31,.8],[.43,.81],[.66,.76],[.72,.65],[.84,.65],[1,.52]]:[[-1,.52],[-.94,.64],[-.74,.75],[-.4,.82],[0,.92],[.4,.82],[.74,.75],[.94,.64],[1,.52]];e.prism([[-c,0],[-l,0],...d.map(([e,t])=>[e*l,t*u]),[l,0],[c,0],[c,u],[-c,u]],r,a,i)}function dv(e,t,n,r,i,a){e.box(2*n,i,2*t,a,{y:r});for(let o of av)e.box(t-n,i,2*n,a,{x:o*(t+n)/2,y:r})}function fv(e,t,n,r,i,a){e.dome(i,`plasterShade`,{x:t,y:n,z:r},a/i,12);for(let o=0;o<6;o++)e.prism([[-i,0],[-.93*i,.42*a],[-.72*i,.76*a],[-.4*i,.97*a],[0,1.04*a],[.4*i,.97*a],[.72*i,.76*a],[.93*i,.42*a],[i,0]],.12,`plaster`,{x:t,y:n,z:r,ry:o*Math.PI/6})}function pv(e,t,n,r,i=`dressedStone`){if(e.box(.72,.4,.72,`granite`,{x:t,y:n,z:r}).box(.32,2,.32,i,{x:t,y:n+.4,z:r}).cyl(.46,.2,.3,i===`woodDark`?`gold`:`graniteLight`,{x:t,y:n+2.4,z:r}).box(1,.3,.7,`sand`,{x:t,y:n+2.7,z:r}),i===`woodDark`)for(let i of[.5,2.1])e.box(.44,.14,.44,`gold`,{x:t,y:n+i,z:r});if(i===`graniteDark`)for(let i=0;i<7;i++){let a=i*Math.PI*2/7;e.box(.12,2.2,.12,`plasterShade`,{x:t+.31*Math.sin(a),y:n+.4,z:r+.31*Math.cos(a),ry:a})}}var mv={vitthala_temple:()=>{let e=new X;for(let t of av){let n=t*3.2;e.box(3.6,.6,8,`graniteDark`,{x:n}).box(3.4,3,5,`dressedStone`,{x:n,y:.6,z:-1}).box(3.6,.4,8,`graniteLight`,{x:n,y:3.6});for(let t of[2,3.5])for(let r of[-1,1])pv(e,n+r,.6,t);for(let t=0;t<3;t++)sv(e,2.5-t*.5,.5,.65,`granite`,{x:n,y:4+t*.5,z:2.7});e.dome(.55,`ochreLight`,{x:n,y:5.5,z:2.7})}e.box(2.8,.4,6,`graniteLight`,{y:3.6,z:-1});for(let t=0;t<7;t++){let n=4+t,r=9-t,i=5-t*.5;e.box(r,.8,i,t%2?`granite`:`ochre`,{y:n,z:-1}).box(r+.6,.2,i+.8,`sand`,{y:n+.8,z:-1});for(let t=-2;t<=2;t++){let a=r*t/5,o=i/2-.9;e.box(r*.14,.8,.5,`graniteLight`,{x:a,y:n,z:o}).box(r*.07,.5,.2,`ochreDark`,{x:a,y:n,z:o+.2}).prism([[-r*.08,0],[0,.3],[r*.08,0]],.3,`sand`,{x:a,y:n+.5,z:o+.25})}}e.prism([[-1,0],[-.6,.6],[.6,.6],[1,0]],3.6,`ochre`,{y:11,z:-1,ry:ov});for(let t=-3;t<=3;t++)e.cone(.2,.4,`gold`,{x:t*.5,y:11.6,z:-1});return e.finish(`vitthala_temple`)},musical_hall:()=>{let e=new X;e.box(9,.3,6,`graniteDark`).box(8.6,.5,5.6,`granite`,{y:.3}).box(9,.2,6,`graniteLight`,{y:.8});for(let t of[-2,0,2])for(let n=-2;n<=2;n++)pv(e,n*1.8,1,t,`graniteDark`);for(let t=-7;t<=7;t++)e.box(.24,.24,.2,`sand`,{x:t*.55,y:.38,z:2.85,rz:ov/2});return e.prism([[-3,0],[-2.9,.3],[-2.6,.5],[2.6,.5],[2.9,.3],[3,0]],9,`dressedStone`,{y:4,ry:ov}).box(8,.3,5,`graniteDark`,{y:4.5}).box(8.4,.4,5.2,`graniteLight`,{y:4.8}),e.finish(`musical_hall`)},royal_palace:()=>{let e=new X;for(let t=0;t<3;t++){let n=18-t*1.4,r=9.6-t*1.1,i=t*.55;e.box(n,.42,r,`schist`,{y:i,z:-1}).box(n,.13,r,`dressedStone`,{y:i+.42,z:-1})}for(let t=0;t<9;t++){let n=5.75-t*.26,r=.18*(t+1);e.box(3.4,r,.28,`graniteLight`,{z:n});for(let t of av)e.box(.32,r+.35,.28,`graniteDark`,{x:t*1.86,z:n})}for(let t of av){let n=t*6.4;e.box(4.2,2.2,6.4,`plaster`,{x:n,y:1.65,z:-1.1}).box(4.4,.25,6.6,`plasterShade`,{x:n,y:3.85,z:-1.1}),sv(e,4.8,.75,.62,`terracotta`,{x:n,y:4.1,z:-1.1},7),e.box(.3,.22,2.2,`gold`,{x:n,y:4.88,z:-1.1})}for(let t of[-3.4,-1.6,.2,1.8])for(let n of[-3.4,-1.7,0,1.7,3.4])t===1.8&&Math.abs(n)<1||pv(e,n,1.65,t,`woodDark`);return e.box(9.2,.24,6.6,`woodDark`,{y:4.45,z:-1}),sv(e,10.2,.75,.74,`terracotta`,{y:4.65,z:-1},7.2),sv(e,7.2,.62,.58,`terracotta`,{y:5.32,z:-1},4.8),e.box(4.4,.22,.35,`gold`,{y:5.95,z:-1}),e.finish(`royal_palace`)},palace_pavilion:()=>{let e=new X;e.box(8,.2,8,`canal`).box(6,.1,6,`verdigris`,{y:.2,mat:`water`});for(let t=0;t<4;t++){let n=t*ov,r=Math.cos(n),i=Math.sin(n),a=t%2?6:8,o=e=>({x:i*3.5,z:r*3.5,y:e,ry:n});e.box(a,.6,1,`plasterShade`,o(.2)).box(a,.3,1,`sand`,o(3.3));for(let t of[-2.4,0,2.4])uv(e,2.4,2.5,.5,{x:i*3.5+t*r,z:r*3.5-t*i,y:.8,ry:n},`plaster`)}return e.cyl(1,.9,.4,`plasterShade`,{y:3.6,z:-3}).dome(1,`plaster`,{y:4,z:-3},1,8).cone(.2,.5,`gold`,{y:5,z:-3}),e.finish(`palace_pavilion`)},gopuram_virupaksha:()=>{let e=new X;for(let t of av){let n=3.26*t;e.box(3.44,.34,6.9,`graniteDark`,{x:n}).box(3.34,.23,6.7,`graniteLight`,{x:n,y:.34}).box(3.18,2.59,5.86,`dressedStone`,{x:n,y:.57}).box(3.4,.18,6.36,`graniteLight`,{x:n,y:2.6});for(let t of[-1.34,1.34]){let r=n+t;e.box(.34,2.55,.48,`sand`,{x:r,y:.57,z:3}).box(.5,.4,.66,`granite`,{x:r,y:.57,z:3}).box(.52,.25,.64,`plasterShade`,{x:r,y:2.87,z:3})}e.box(1.5,1.63,.18,`graniteDark`,{x:n,y:.97,z:2.96}).prism([[-.86,0],[0,.53],[.86,0]],.45,`sand`,{x:n,y:2.09,z:3}).box(1.76,.19,.55,`graniteLight`,{x:n,y:.83,z:3}).cyl(.09,.22,.55,`ochreDark`,{x:n,y:1,z:3.18}).cyl(.31,.13,.16,`gold`,{x:n,y:1.55,z:3.18}).ball(.19,`turmeric`,{x:n,y:1.87,z:3.18,s:[1,1.5,1],mat:`glow`},0)}e.box(9.76,.32,6.56,`graniteDark`,{y:3.12}).box(9.52,.75,6.19,`dressedStone`,{y:3.44}).box(10,.31,7,`sand`,{y:4.19});for(let t=-5;t<=5;t++)e.box(.48,.53,.46,`plasterShade`,{x:t*.84,y:3.66,z:3.19});for(let t=0;t<9;t++){let n=4.5+t*1.06,r=9.16-.67*t,i=5.52-.435*t,a=t%2?`ochreLight`:`ochre`,o=t%2?`ochre`:`ochreLight`;e.box(r,.83,i,a,{y:n}).box(r+.34,.13,i+.36,`ochreDark`,{y:n+.8}).box(r+.51,.13,i+.61,`ochreLight`,{y:n+.93});let s=t<3?7:t<7?5:3,c=r/s;for(let t=0;t<s;t++){let r=(t-(s-1)/2)*c,l=i/2+(r===0?.19:.08);e.box(.69*c,.66,.46,o,{x:r,y:n,z:l}).box(.85*c,.13,.58,`ochreLight`,{x:r,y:n+.59,z:l}).prism([[-.37*c,0],[0,.27],[.37*c,0]],.42,a,{x:r,y:n+.72,z:l}).box(.34*c,.46,.12,r===0?`ink`:`ochreDark`,{x:r,y:n+.09,z:l+.22})}for(let t of av)e.box(.37,.8,i*.49,o,{x:r/2*t,y:n})}e.box(4.32,.21,2.46,`ochreDark`,{y:14.04}).prism([[-1.24,0],[-1.09,.4],[-.72,.79],[-.37,.92],[.37,.92],[.72,.79],[1.09,.4],[1.24,0]],4.44,`ochreLight`,{y:14.25,ry:ov}).box(4.52,.15,.58,`ochre`,{y:15.17});for(let t=-4;t<=4;t++){let n=t*.5;e.cyl(.2,.11,.23,`gold`,{x:n,y:15.32},6).cone(.2,t===0?.45:.33,`gold`,{x:n,y:15.55},6)}return e.finish(`gopuram_virupaksha`)},stone_chariot:()=>{let e=new X,t=-.77;e.box(2.47,.73,3.68,`graniteDark`,{y:.38,z:t}).box(2.88,.21,4.08,`granite`,{y:1.09,z:t}).box(3.1,.15,4.26,`graniteLight`,{y:1.3,z:t}).box(2.82,.32,3.95,`graniteDark`,{y:1.45,z:t}).box(3.29,.16,4.32,`dressedStone`,{y:1.77,z:t});for(let t=-4;t<=4;t++)e.box(.19,.19,.19,`graniteLight`,{x:.3*t+.13,y:1.47,z:1.23,rz:ov/2});for(let n of av){for(let r of av){let i=`wheel`+(r===1?`F`:`B`)+(n===1?`L`:`R`);e.part(i,cv(n),{x:1.55*n,y:.69,z:t+1.11*r})}lv(e,n*.87),e.box(.15,.17,1.03,`granite`,{x:n*.87,y:.82,z:1.44});for(let r of[-1.55,.21,1.61]){let i={x:n*1.12,z:t+r};e.box(.47,.35,.47,`granite`,{...i,y:1.93}).cyl(.2,.24,.88,`dressedStone`,{...i,y:2.28}).box(.57,.21,.57,`graniteLight`,{...i,y:3.16})}}e.box(1.94,1.45,2.57,`granite`,{y:1.93,z:-1.21}).box(1.19,1.29,.18,`sand`,{y:1.93,z:.14}).box(.84,1.14,.15,`ink`,{y:1.93,z:.26}).box(3.08,.19,3.84,`graniteDark`,{y:3.37,z:t}),e.prism([[-2.15,0],[-1.7,.33],[1.7,.33],[2.15,0]],3.32,`dressedStone`,{y:3.56,z:t,ry:ov});for(let t=-2;t<=2;t++){let n=t*.59;e.prism([[-.25,0],[-.25,.18],[0,.37],[.25,.18],[.25,0]],.45,`graniteLight`,{x:n,y:3.75,z:.79}).box(.22,.17,.11,`graniteDark`,{x:n,y:3.83,z:1.01})}for(let t=0;t<3;t++){let n=2.24-.43*t,r=3.89+.25*t;e.box(n,.13,n,`granite`,{z:-1.03,y:r}),sv(e,n+.23,.12,.8,`graniteLight`,{z:-1.03,y:r+.13})}return e.dome(.54,`sand`,{z:-1.03,y:4.64},.64,8),e.finish(`stone_chariot`)},lotus_mahal:()=>{let e=new X;dv(e,4.32,2.89,0,.22,`graniteDark`),dv(e,4.21,2.79,.22,.24,`dressedStone`);for(let t of[!1,!0]){let n=t?3.1:.46,r=t?1.49:2.14,i=t?.33:0,a=3.87-i,o=2.52-i,s=o*2/3;e.box(2*o,r,2*o,`woodDark`,{y:n}),e.box(2*o,r,.14,`woodDark`,{y:n,z:a-.47});for(let t of av)e.box(a-o,r,2*o-.6,`graniteDark`,{x:t*(a+o-.46)/2,y:n});for(let i=-2;i<=2;i++){let c=Math.abs(i)===2,l=c?Math.sign(i)*(a+o)/2:i*s,u=c?o:a,d=c?a-o:s;uv(e,d,r,.25,{x:l,y:n,z:u},`plaster`,.82,!0),uv(e,d,r*.94,.23,{x:l,y:n,z:u-.23},`plasterShade`,.71,!0),t&&e.box(d,.22,.22,`sand`,{x:l,y:n,z:u-.12})}for(let t of av){for(let i=-1;i<=1;i++)uv(e,s,r,.24,{x:t*a,y:n,z:i*s,ry:ov},`plaster`,.75);uv(e,a-o,r,.23,{x:t*o,y:n,z:(a+o)/2,ry:ov},`plaster`,.72),e.box(.23,r,a-o,`plasterShade`,{x:t*o,y:n,z:-(a+o)/2})}e.box(2*o,r,.31,`plasterShade`,{y:n,z:-a});for(let t=0;t<4;t++){let i=t*s-o;e.box(.41,.34,.46,`plasterShade`,{x:i,y:n,z:a}).box(.46,.17,.43,`sand`,{x:i,y:n+r*.51,z:a})}let c=n+r;dv(e,a+.27,o+.27,c,.14,`ochreDark`);let l=a+(t?.39:.63),u=o+.48;e.prism([[-l,0],[-l,.1],[-a+.27,.36],[a-.27,.36],[l,.1],[l,0]],2*u,`plasterShade`,{y:c+.14,ry:ov});for(let t of av)e.prism([[u,0],[u,.36],[a-.27,.36],[l,.1],[l,0]],2*u,`plasterShade`,{y:c+.14,ry:t===1?0:Math.PI})}for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r={x:t*2.15,z:n*2.15},i=Math.abs(t)+Math.abs(n),a=5-i,o=5.09,s=2.11-i*.18;e.box(s*.79,.25,s*.79,`sand`,{...r,y:o}),o+=.25;for(let t=0;t<a;t++){let n=s*(1-.71*t/a);sv(e,n,.21,.72,`plaster`,{...r,y:o}),e.box(n*.68,.13,n*.68,`plasterShade`,{...r,y:o+.21}),o+=.34}e.cyl(.18,.12,.18,`ochre`,{...r,y:o},6).cone(.19,.27,`gold`,{...r,y:o+.18},6)}return e.finish(`lotus_mahal`)},elephant_stables:()=>{let e=new X,t=24/11;e.box(24,.23,5,`graniteDark`).box(24,3.75,3.67,`plasterShade`,{y:.23,z:-.61}).box(24,.18,4.82,`dressedStone`,{y:3.98}).box(24,.16,4.95,`plaster`,{y:4.16});for(let n=-5;n<=5;n++){let r=n*t,i=Math.abs(n);if(uv(e,t,3.75,.39,{x:r,y:.23,z:2.08},`plasterShade`,.83),uv(e,t,3.56,.67,{x:r,y:.23,z:1.58},`dressedStone`,.72),e.box(1.9418181818181817,3.42,.14,`ink`,{x:r,y:.23,z:1.23}).box(1.8118181818181816,.17,.24,`sand`,{x:r,y:3.83,z:2.28}),!i){e.box(t,1.57,3.74,`plasterShade`,{x:r,y:4.32,z:-.38}).box(2.45,.21,4.21,`plaster`,{y:5.89}).box(2.16,.42,3.96,`dressedStone`,{y:6.1});for(let n of av){uv(e,t/2,1.57,.3,{x:n*t/4,y:4.32,z:1.92},`plaster`),e.box(.87,1.39,.13,`ink`,{x:n*t/4,y:4.32,z:1.55});for(let t of[-1.8,1.8])e.box(.34,.45,.34,`plaster`,{x:n*.92,y:6.52,z:t})}continue}let a={x:r,z:.23};if(e.cyl(1.03,1.06,.32,`dressedStone`,{...a,y:4.32},8).cyl(1.06,1.06,.15,`sand`,{...a,y:4.64},12),i===3)for(let t=0;t<4;t++){let n=1.04-t*.2;e.cyl(n-.18,n,.31,t%2?`plasterShade`:`plaster`,{...a,y:4.79+t*.31},8)}else i===2||i===5?fv(e,r,4.79,.23,1.03,1.19):e.dome(1.04,`plaster`,{...a,y:4.79},1.17,12);e.cyl(.12,.22,.25,`sand`,{...a,y:5.97},8)}for(let n=-5;n<=5;n++){let r=n*t;for(let t of[-2.23,2.23])e.box(.25,.35,.25,`plasterShade`,{x:r,z:t,y:4.32});if(n<5){let n=r+t/2;e.box(.24,3.75,.26,`sand`,{x:n,y:.23,z:2.32}).box(.4,.48,.39,`dressedStone`,{x:n,y:.23,z:2.3}).box(.41,.19,.36,`plaster`,{x:n,y:2.13,z:2.31})}}return e.finish(`elephant_stables`)},mahanavami_dibba:()=>{let e=new X,t=2.26;function n(n,r,i,a){let o=n/2;e.box(n,i,o+3,a,{y:r,z:(3-o)/2});for(let s of av)e.box((n-t)/2,i,o-3,a,{x:s*(n+t)/4,y:r,z:(o+3)/2})}for(let t=0;t<3;t++){let r=12-2.14*t,i=t*1.02;n(r,i,.16,`graniteDark`),n(r-.23,i+.16,.16,`graniteLight`),n(r-.37,i+.32,.46,t===2?`schist`:`granite`),n(r-.19,i+.78,.1,`schist`),n(r,i+.88,.14,t===2?`dressedStone`:`graniteLight`);for(let n of av){let a=7-t*2;for(let t=0;t<a;t++){let o=n*(1.63+t*(r/2-1.99)/(a-1));e.box(.28,.28,.16,`sand`,{x:o+.14,y:i+.35,z:r/2-.14,rz:ov/2})}}}for(let n=0;n<14;n++){let r=(n+1)*3.06/14;e.box(t,r,3/14,n%2?`dressedStone`:`plasterShade`,{z:6-(n+.5)*3/14})}for(let n of av)e.prism([[-3,0],[-3,.25],[0,3.31],[0,0]],.26,`graniteDark`,{x:n*t/2,z:3,ry:ov});let r=new X;r.box(2.74,.14,2,`graniteDark`).box(1.38,.33,1.08,`ochreDark`,{y:.14}).box(1.57,.14,1.17,`gold`,{y:.47}).box(1.32,.14,.88,`vermilion`,{y:.61,z:.11}).prism([[-.68,0],[-.68,.55],[0,.87],[.68,.55],[.68,0]],.18,`gold`,{y:.61,z:-.48}).box(1.04,.56,.15,`vermilion`,{y:.69,z:-.38});for(let e of av){r.box(.17,.29,.98,`gold`,{x:e*.71,y:.61});for(let t of[-.85,.85])r.cyl(.074,.09,1.35,`gold`,{x:e*1.24,z:t,y:.14},6)}r.box(3.05,.12,1.98,`gold`,{y:1.49}).prism([[-1.57,0],[-.47,.31],[.47,.31],[1.57,0]],2.05,`vermilion`,{y:1.61}).box(.21,.32,2.09,`gold`,{y:1.61});for(let t of av)e.box(.15,.09,6.63,`graniteDark`,{x:t*3.33,y:3}),e.box(2.12,.09,.15,`graniteDark`,{x:t*2.2,y:3,z:3.24}),e.box(.14,.09,2.9,`ochreDark`,{x:t*.88,y:3,z:1.55});return e.box(6.53,.09,.15,`graniteDark`,{y:3,z:-3.24}).box(1.62,.09,2.9,`vermilion`,{y:3,z:1.55}),e.part(`throne`,r,{y:3.06,z:-.75}),e.finish(`mahanavami_dibba`)},stepped_tank:()=>{let e=new X;for(let t=0;t<5;t++){let n=5-t*.66,r=.5-t*.62,i=5-t;for(let t=0;t<4;t++){let a=t*ov,o=Math.sin(a),s=Math.cos(a),c=(e,t,n)=>({x:e*s+n*o,y:t,z:n*s-e*o,ry:a});e.box(2*n-.66,.62,.66,`schist`,c(.33,r-.62,n-.33));for(let t=0;t<i;t++){let a=(t-(i-1)/2)*1.46;for(let t=0;t<3;t++){let i=.2*(3-t);e.box(1.42-.51*t,.16,i,t===1?`graniteDark`:`dressedStone`,c(a,r-.62+.16*t,n-.66-i/2))}}}}return e.box(3.4,.12,3.4,`canal`,{y:-2.6}).box(3.4,.11,3.4,`verdigris`,{y:-2.31,mat:`water`}),e.finish(`stepped_tank`)},aqueduct:(e={})=>{let t=new X,n=iv(e.seed);for(let e=-3;e<=3;e++){let r=e*1.52;t.box(.81,.21,1.12,`graniteDark`,{x:r}).box(.55+n()*.09,1.59,.74,n()<.5?`graniteLight`:`dressedStone`,{x:r,y:.21,ry:(n()-.5)*.15}).box(.84,.21,1.18,`granite`,{x:r,y:1.8})}t.box(10,.21,1.2,`graniteDark`,{y:2.01}).box(10,.2,.77,`river`,{y:2.22,mat:`water`});for(let e of av)for(let n=0;n<8;n++)t.box(1.25,.38,.22,n%3?`dressedStone`:`plasterShade`,{x:-4.375+n*1.25,y:2.22,z:e*.49});return t.finish(`aqueduct`)},nine_domed_mosque:()=>{let e=new X;e.box(9,.23,9,`graniteDark`).box(8.87,.2,8.87,`dressedStone`,{y:.23}).box(8.48,3.41,6.15,`plasterShade`,{y:.43,z:-1.16}).box(8.04,3.21,.18,`ink`,{y:.43,z:1.95});for(let t of av)e.box(.36,3.41,2.23,`plaster`,{x:t*4.06,y:.43,z:3.02});for(let t=-1;t<=1;t++){let n=t*2.82;uv(e,2.82,3.41,.33,{x:n,y:.43,z:4.08},`plaster`,.84),uv(e,2.82,3.29,.41,{x:n,y:.43,z:3.72},`sand`,.75),uv(e,2.82,3.14,.34,{x:n,y:.43,z:3.36},`plasterShade`,.69);for(let t of[-1,0,1]){let r=t*2.82;e.cyl(1.33,1.36,.23,`plasterShade`,{x:n,z:r,y:4.1},12).cyl(1.35,1.35,.12,`plaster`,{x:n,z:r,y:4.33},12).dome(1.29,`sand`,{x:n,z:r,y:4.45},.88,12).cyl(.11,.21,.17,`ochreDark`,{x:n,z:r,y:5.55},8).cone(.105,.26,`gold`,{x:n,z:r,y:5.72},6)}}e.box(8.93,.26,8.93,`plaster`,{y:3.84});for(let t of av){e.box(8.7,.35,.16,`plaster`,{y:4.1,z:t*4.27}).box(.16,.35,8.38,`plaster`,{y:4.1,x:t*4.27});for(let n of[-4.24,4.24]){let r=t*4.24;e.box(.44,.69,.44,`plasterShade`,{x:r,y:4.1,z:n}).dome(.24,`plaster`,{x:r,y:4.79,z:n},1.13,8).cone(.11,.29,`gold`,{x:r,y:5.06,z:n},6)}}return e.finish(`nine_domed_mosque`)},moorish_watchtower:()=>{let e=new X,t=Math.PI/8;e.cyl(1.83,1.96,.57,`dressedStone`,{ry:t}).cyl(1.7,1.87,.23,`graniteDark`,{y:.57,ry:t}).cyl(1.19,1.52,4.29,`plasterShade`,{y:.8,ry:t}).cyl(1.44,1.48,.15,`plaster`,{y:1.82,ry:t}).cyl(1.32,1.28,.16,`sand`,{y:4.27,ry:t}).cyl(2.03,1.83,.23,`dressedStone`,{y:5.09,ry:t}).cyl(2.08,2.08,.18,`plaster`,{y:5.32,ry:t}).cyl(.51,.65,.4,`ochreDark`,{y:5.5}).cyl(.34,.46,.93,`turmeric`,{y:5.9,mat:`glow`});for(let t=0;t<8;t++){let n=t*Math.PI/4,r=(e,t)=>({x:e*Math.sin(n),y:t,z:e*Math.cos(n),ry:n});e.prism([[-.19,0],[-.19,.69],[.19,.69],[.19,0]],.13,`graniteDark`,r(1.21,3.09)).prism([[0,0],[0,.68],[.73,.68],[.56,.42]],.29,`granite`,{...r(1.09,4.41),ry:n-ov}).box(1.49,.33,.16,`sand`,r(1.78,5.5)),uv(e,1.01,1.49,.24,r(1.2,5.5),`plaster`,.73)}return e.cyl(1.68,1.48,.18,`ochreDark`,{y:6.99,ry:t}).cyl(1.35,1.63,.17,`plaster`,{y:7.17,ry:t}),fv(e,0,7.34,0,1.23,1.12),e.cyl(.17,.25,.19,`ochre`,{y:8.46}).cone(.16,.35,`gold`,{y:8.65}),e.finish(`moorish_watchtower`)},hemakuta_hill:({seed:e}={})=>{let t=new X,n=iv(e);t.box(7.9,1.2,8.8,`graniteRust`,{x:-1.85}).box(7.7,1.2,8.2,`granite`,{x:-1.75,y:1.2});for(let[e,r,i,a]of[[-5,-3.5,1,1.5],[-5,3.5,1,1.4],[-1.9,3.6,.9,1.1],[.9,3.5,1,1.2],[-2,-3.6,.9,1.1],[3.1,-3,1.3,1.9],[3.1,3,1.3,1.7],[4.8,-3,1.1,1.1],[4.8,3,1.1,1]])t.ball(1,n()<.4?`graniteLight`:`granite`,{x:e,y:a*.98,z:r,s:[i,a,i*.95],ry:n()});for(let e=0;e<6;e++)t.box(.67,.4*(6-e),3.2,e%2?`dressedStone`:`plasterShade`,{x:2.4+e*.65});t.box(3.4,.3,4,`graniteDark`,{x:-3.6,y:2.4}).box(2.6,1.75,3,`dressedStone`,{x:-3.8,y:2.7}).box(.12,1.3,.9,`ink`,{x:-2.46,y:2.7}).box(3.3,.22,3.8,`graniteLight`,{x:-3.6,y:4.45});for(let e of[-1.5,1.5])t.box(.34,1.75,.34,`granite`,{x:-2.15,y:2.7,z:e});for(let e=0;e<4;e++)t.box(2.8-e*.6,.42,3.2-e*.7,e%2?`sand`:`plasterShade`,{x:-3.8,y:4.67+e*.42});t.ball(.28,`gold`,{x:-3.8,y:6.55,s:[1,1.3,1]},0).ball(.2,`turmeric`,{x:-1.6,y:2.75,z:.9,mat:`glow`},0);let r=new X().box(2,.75,.8,`wood`).box(2.1,.1,.9,`woodDark`,{y:.75}).box(2.3,.1,1.1,`vermilion`,{y:2.1,z:-.1,rx:.12});for(let e of[-1,1])r.box(.1,2.1,.1,`woodDark`,{x:e,z:-.4});for(let e=0;e<6;e++)r.ball(.17,[`turmeric`,`rose`,`cream`][e%3],{x:-.8+e*.32,y:.95},0);return t.part(`garlands`,r,{x:.6,y:2.4,z:-2.9}).finish(`hemakuta_hill`)}},hv=2*Math.PI;function gv(e,t,n,r){let[i,a,o,s,c,l,u=0]=r;e.ball(1,n,{x:i,y:a,z:o,s:[s,c,l],rz:u,ry:(t()-.5)*.46})}function _v(e,t){let n=Math.sin(e),r=Math.cos(e);return{rx:Math.atan2(Math.sin(t),r*Math.cos(t)),ry:Math.asin(n*Math.cos(t)),rz:Math.atan2(-n*Math.sin(t),r)}}var vv={boulder_ridge:(e={})=>{let t=new X,n=iv(e.seed);for(let e of[[-4.67,1.01,-.55,1.3,1.01,1.61],[-2.55,1.26,-1.21,1.65,1.26,1.64],[.04,.92,-1.18,1.61,.92,1.71],[2.55,1.18,-1.25,1.47,1.18,1.62],[4.61,1.03,-.58,1.35,1.03,1.52],[-4.37,.83,1.43,1.46,.83,1.27],[-2.34,1.09,1.37,1.28,1.09,1.57],[-.23,.65,1.13,1.2,.65,1.38],[1.92,.98,1.39,1.56,.98,1.51],[4.15,.76,1.38,1.62,.76,1.31]])gv(t,n,n()<.35?`graniteDark`:`graniteRust`,e);for(let e of[[-4.17,2.22,.14,1.46,.79,1.43,.16],[-2.1,2.72,-.32,1.08,1.16,1.43,-.26],[.18,2.07,-.5,1.27,.74,1.46,.12],[2.69,2.6,-.27,1.34,1.06,1.51,-.14],[4.66,2.04,.14,1.02,.76,1.12,-.35]])gv(t,n,`granite`,e);let r={a:[[-3.46,3.53,-.21,1.38,.71,1.11,.19],[-.98,3.53,-.51,1.16,.8,1.07,-.38],[1.78,3.54,-.15,1.41,.63,1.21,.23],[3.76,3.21,.18,1.01,.69,1.14,-.41]],b:[[-2.84,4.36,-.31,1.38,1.13,1.25,.21],[-2.39,5.87,-.44,.89,.87,1.02,-.34],[2.53,4.54,-.48,.94,1.48,1.07,-.17],[3.89,3.57,-.41,.74,.99,.92,-.56],[2.95,6.17,-.37,1.39,.63,.94,-.12]],c:[[-.32,3.2,-.54,1.31,.74,1.06,.24],[.52,5.17,-.45,1.11,1.88,1.17,-.47],[2.99,3.81,-.12,1.49,.64,1.2,-.23]]};for(let i of r[e.variant??`a`]??r.a)gv(t,n,n()<.25?`granite`:`graniteLight`,i);return t.finish(`boulder_ridge`)},boulder_cluster:(e={})=>{let t=new X,n=iv(e.seed),r=e.variant===`b`?-1:1;return gv(t,n,`graniteRust`,[-.89*r,.77,-.85,1.1,.77,1.09]),gv(t,n,`graniteDark`,[.85*r,.9,-.77,1.13,.9,1.18]),gv(t,n,`granite`,[-.77*r,.96,.83,1.2,.96,1.13]),gv(t,n,`graniteRust`,[.96*r,.65,.84,1,.65,1.12]),e.variant===`c`?gv(t,n,`graniteLight`,[-.15,2.03,.05,1.71,.68,1.27,-.19]):(gv(t,n,`granite`,[.54*r,1.79,.46,1.14,.68,1.09,-.31*r]),gv(t,n,`graniteLight`,[-.48*r,2.21,-.35,1.22,.71,1.08,.11*r])),t.finish(`boulder_cluster`)},boulder_single:(e={})=>{let t=iv(e.seed),n=.46+t()*.14;return new X().ball(1,t()<.35?`graniteRust`:`granite`,{y:n,ry:t()*hv,s:[.8,n,.68]}).finish(`boulder_single`)},tree_palm:(e={})=>{let t=new X,n=iv(e.seed),r=n()<.5?-1:1,i=-.15*r,a=0;for(let e=0;e<5;e++){let n=r*[0,.15,.21,.055,-.15][e],o=.24-e*.023;t.cyl(o-.047,o,1.07,e%2?`wood`:`trunk`,{x:i,y:a,rz:-n},6),i+=1.035*Math.sin(n),a+=1.035*Math.cos(n)}let o=n()*hv;for(let e=0;e<8;e++){let r=o+e*hv/8,s=e%2?.42:.68,c=1.48+n()*.1,l=.66,u=Math.atan2(l,s),d=e%2?`leaf`:`betelGreen`,f=Math.sin(r),p=Math.cos(r),m=Math.hypot(s,l);t.prism([[-.09,0],[-.23,m],[.23,m],[.09,0]],.12,d,{x:i,y:a,..._v(r,u)});let h=s+(e%2?.73:.34);t.prism([[-.23,0],[0,Math.hypot(c-l,h)],[.23,0]],.12,d,{x:i+l*f,y:a+s,z:l*p,..._v(r,Math.atan2(c-l,-h))})}for(let e=0;e<3;e++){let n=o+e*hv/3;t.ball(.21,e===1?`ochreDark`:`earth`,{x:i+.21*Math.sin(n),y:a-.09,z:.21*Math.cos(n)},0)}return t.finish(`tree_palm`)},tree_banyan:(e={})=>{let t=new X,n=iv(e.seed);t.cyl(.53,.91,1.44,`trunk`,{},7).cyl(.68,.52,2.8,`woodDark`,{y:1.38,rz:-.08},7);let r=n()*hv;for(let e=0;e<6;e++){let i=r+e*hv/6,a=Math.sin(i),o=Math.cos(i),s=4.28+n()*.83,c=1.67+n()*.33;t.cyl(.2,.41,2.74,`trunk`,{y:2.14,..._v(i,.79)},5).cyl(.13,.084,s-.51,e%2?`woodDark`:`trunk`,{x:a*c,z:o*c},4).ball(1,e%2?`leafDark`:`leaf`,{x:a*c,y:s,z:o*c,ry:i,s:[1.97,1.26,1.87]}),e%2&&t.cyl(.085,.05,2.22,`trunk`,{x:a*2.55,y:s-3.12,z:o*2.55},4)}return t.ball(1,`leaf`,{y:5.61,s:[2.72,1.38,2.54],ry:r}),t.finish(`tree_banyan`)},tree_banana:(e={})=>{let t=new X,n=iv(e.seed);t.cyl(.095,.18,1.66,`leafDark`,{},4);let r=n()*hv;for(let e=0;e<6;e++){let i=r+e*hv/6,a=(e%2?.51:1.34)+n()*.14;t.prism([[0,0],[-.21,.45],[-.17,.85],[0,.98],[.24,.68]],.1,e%2?`betelGreen`:`leaf`,{y:1.62,..._v(i,a)})}for(let e=-1;e<=1;e++){let n=e===0?.99:1.09;t.cyl(.095,.066,1.55-n,e===0?`turmeric`:`ochre`,{x:.19+e*.14,y:n,z:.31,rx:-.44,rz:.25+e*.2},4)}return t.finish(`tree_banana`)},coracle:()=>{let e=new X;e.cyl(.82,.77,.13,`woodDark`,{},12);let t=Math.PI/12,n=Math.atan2(.28,.51),r=.79,i=1.07,a=Math.hypot(.28,.51),o=r*Math.tan(t),s=i*Math.tan(t);for(let t=0;t<12;t++){let c=t*hv/12,l=Math.sin(c),u=Math.cos(c);e.prism([[-o,0],[-s,a],[s,a],[o,0]],.1,t%3?`wood`:`trunk`,{x:r*l,y:.09,z:r*u,..._v(c,n)}).box(.62,.14,.17,`woodDark`,{x:i*l,y:.54,z:i*u,ry:c})}e.box(1.98,.11,.4,`graniteLight`,{y:.41,z:-.19});let c=new X;return c.box(.1,1.16,.1,`woodDark`,{y:-.68}).box(.34,.1,.12,`wood`,{y:.4}).prism([[-.05,0],[-.18,-.22],[-.14,-.54],[.14,-.54],[.18,-.22],[.05,0]],.1,`wood`,{y:-.66}),e.part(`paddle`,c,{x:.715,y:.71,z:.715,..._v(Math.PI/4,1.1)}),e.finish(`coracle`)}},yv=[-1,1],bv=Math.PI/2;function xv(e,t,n,r,i,a){e.box(.52,.19,.52,`graniteDark`,{x:t,y:n,z:r}).box(.35,i-.39,.35,a,{x:t,y:n+.19,z:r}).box(.66,.2,.52,`graniteLight`,{x:t,y:n+i-.2,z:r})}function Sv(e,t,n=!1){let r=new X,i=new X;r.box(4,.16,3,`dressedStone`);for(let e of[-1.73,1.73]){for(let t of[-1.23,.66]){let i=t<0?3.04:2.56;n?r.cyl(.09,.13,i,`wood`,{x:e,y:.16,z:t},5).box(.27,.16,.27,`gold`,{x:e,y:i-.08,z:t}):r.box(.15,i,.15,`wood`,{x:e,y:.16,z:t}),r.box(.23,.36,.23,`woodDark`,{x:e,y:.16,z:t})}r.box(.14,.15,2.24,`woodDark`,{x:e,y:2.84,z:-.28,rx:.24})}r.box(3.92,.14,.14,`woodDark`,{y:2.59,z:.69}).box(3.55,.24,.15,`wood`,{y:1,z:-1.23});let a=n?6:8,o=2/a;for(let n=0;n<a;n++){let i=(2*n+1)*o-2,a=n%2?t:e;r.box(2*o,.12,2.4,a,{x:i,y:2.96,z:-.3,rx:.25}).prism([[-o,.28],[-o,.11],[0,0],[o,.11],[o,.28]],.1,a,{x:i,y:2.48,z:.86})}i.box(3.12,.6,.78,`wood`,{y:-.74}).box(3.32,.14,.94,`woodDark`,{y:-.14});for(let e of[-1.43,0,1.43])i.box(.12,.6,.1,`ochreDark`,{x:e,y:-.74,z:.4});return{k:r,counter:i}}function Cv(e,t,n,r){return({seed:i}={})=>{let{k:a,counter:o}=Sv(t,n);return r(o,a,iv(i)),a.part(`counter`,o,{y:.9,z:.98}).finish(e)}}function wv(e,t,n,r){e.cyl(.22,.12,.14,`gold`,{x:t,y:n,z:r},6).ball(.19,`ochreLight`,{x:t,y:n+.24,z:r,s:[.72,1.4,.72],mat:`glow`},0)}function Tv(e,t,n,r,i=`woodDark`){e.box(1.16,.1,.1,`gold`,{x:t,y:n,z:r}).box(.11,.42,.11,i,{x:t,y:n,z:r});for(let i of yv){let a=t+i*.45;for(let t of yv)e.box(.08,.41,.08,`ochreLight`,{x:a+t*.16,y:n-.36,z:r,rz:t*.4});e.cyl(.24,.13,.12,`gold`,{x:a,y:n-.45,z:r},6)}}function Ev(e,t,n,r,i){let a=i?`cream`:`terracotta`,o=i?`porcelainBlue`:`graniteRust`;e.cyl(.32,.2,.42,a,{x:t,y:n,z:r}).cyl(.31,.32,.15,o,{x:t,y:n+.42,z:r}).cyl(.14,.31,.22,a,{x:t,y:n+.57,z:r}).cyl(.17,.12,.19,a,{x:t,y:n+.79,z:r}).cyl(.21,.2,.09,o,{x:t,y:n+.98,z:r}).cyl(.13,.13,.08,`ink`,{x:t,y:n+1,z:r})}function ey(e){let t=new X,n=e===`horseGrey`?`schist`:`ink`;t.ball(1,e,{y:1.12,s:[.49,.52,.98]}).prism([[-.35,0],[-.05,.77],[.24,1.02],[.45,.91],[.23,.53],[.22,.05]],.43,e,{y:1.04,z:.52,ry:bv}).box(.39,.38,.71,e,{y:1.69,z:1,rx:.4}).box(.325,.272,.215,n,{y:1.558,z:1.329,rx:.4}).box(.4,.39,.11,`woodDark`,{y:1.58,z:1.26,rx:.4}).prism([[-.25,0],[-.12,.81],[.07,.98],[.26,.86],[.15,.65]],.21,n,{y:.42,z:-1.02,ry:-bv}).prism([[0,0],[.1,.55],[.44,.81],[.61,.8],[.35,.49],[.21,.09]],.213,n,{y:1.28,z:.19,ry:-bv});for(let n of yv){t.ball(.44,e,{y:1.12,z:.568*n,s:[1.06,1.13,1.09]},0).cone(.12,.29,e,{x:n*.13,y:2.01,z:.76},4).box(.08,.095,.09,`ink`,{x:n*.19,y:1.894,z:1.052});for(let r of yv){let i=n*.24,a=r*.59;t.cyl(.158,.093,1,e,{x:i,z:a,y:.18},6).box(.21,.18,.25,`ink`,{x:i,z:a})}}return t}function ty(e,t,n,r,i,a,o,s,c=0){let l=Math.ceil(r/2.1);for(let u=0;u<o;u++){let d=a/o,f=u*c,p=-r/2+f,m=p;for(let a=1;a<=l+u%2;a++){let o=a===l+u%2,c=o?r/2-f:(a-u%2*.5)*r/l-r/2,h=o?c:c+(s()-.5)*.53,g=s();e.prism([[p,0],[c,0],[h,d],[m,d]],i-2*f,g<.27?`granite`:g<.63?`dressedStone`:`graniteLight`,{x:t,y:u*d,z:n}),p=c,m=h}}}function ny(e,t,n,r,i,a,o=!1){let s=new X;e.box(t+.44,n+.23,.21,`woodDark`,{y:r,z:i});for(let e=0;e<8;e++){let r=(e+.5)*t/8;if(s.box(t/8,n,.16,e%2?`wood`:`trunk`,{x:r}),a)for(let e of[.63,1.84])s.box(.16,.16,.1,`ochre`,{x:r,y:e,z:.09,rz:Math.PI/4})}for(let e of[.26,n-.4])for(let n of o?[t/4,t*.75]:[t/2])s.box(o?t/2-.08:t,.16,.1,a?`woodDark`:`iron`,{x:n,y:e,z:.11});o&&s.box(.08,n,.1,`woodDark`,{x:t/2,z:.12});for(let e of o?[t/2-.18,t/2+.18]:[t-.21])s.ball(.13,`gold`,{x:e,y:n/2,z:.13},0);e.part(`door`,s,{x:-t/2,y:r,z:i+.19})}function ry(e){return({variant:t=`loft`}={})=>{let{w:n,d:r}=ev[e],i=new X,a=new X,o=e===`tavern_inn`,s=e===`foreign_house`,c=e===`house_residence`,l=c&&t===`loft`,u=c&&t===`canal`,d=c&&t===`townhouse`,f=c&&t===`haveli`,p=r/2,m=p-.54,h=(n-1.2)/3,g=s?3.8:l?3.55:3.1,_=f||d?`graniteLight`:`plaster`;if(i.box(n-.2,.24,r-.2,`graniteDark`).box(n,.12,r,`dressedStone`,{y:.24}),u)for(let e of yv){i.box(1.6,g-.36,3.3,_,{x:e*1.85,y:.36,z:-.55}).box(2.1,g-.36,.82,_,{y:.36,z:-.55+e*1.24}).prism([[-1,0],[0,.72],[1,0]],r,`terracotta`,{x:e*2,y:g}).prism([[-.8,0],[0,.56],[.8,0]],4,`terracotta`,{y:g,z:e*1.7,ry:bv});for(let t=-4;t<=4;t++)i.box(.08,.08,.9,`graniteRust`,{x:t*.48,y:g+.26,z:e*2.08,rx:e*.61}).box(1.14,.08,.08,`graniteRust`,{x:e*2.47,y:g+.34,z:t*.54,rz:-e*.62})}else i.box(n-.7,g-.36,r-1.7,_,{y:.36,z:-.55}).box(n,.16,r,d||l?`woodDark`:`graniteRust`,{y:g});ny(i,s?2:1.32,s?2.65:2.1,.36,p-1.36,d||s,s);for(let e of yv){let t=e*h;i.box(.9,1.16,.12,`woodDark`,{x:t,y:1.2,z:m-.84}).box(1.1,.12,.24,`wood`,{x:t,y:1.08,z:m-.8});for(let e of[-1,0,1])i.box(.08,1.16,.1,`wood`,{x:t+e*.24,y:1.2,z:m-.76});if(!l)for(let e of[t/2,t*1.5])xv(i,e,.36,m,g-.36,`granite`),i.box(.44,.15,.44,`graniteRust`,{x:e,y:g-.56,z:m});d&&wv(i,t/2,1.3,m+.28)}if(s||f){for(let e of[-h,0,h])i.prism(f?[[-1,0],[-.8,.32],[-.63,.33],[-.5,.55],[-.31,.55],[0,.75],[.31,.55],[.5,.55],[.63,.33],[.8,.32],[1,0],[1,.9],[-1,.9]]:[[-1,0],[-.7,.45],[0,.85],[.7,.45],[1,0],[1,1],[-1,1]],.42,`graniteLight`,{x:e,y:g-(f?.9:1),z:m,s:[h/2,1,1]});i.box(n,.1,r,`gold`,{y:g+.16}).box(n-.16,.06,r-.16,_,{y:g+.26})}if(l||d||s){let e=l?2.66:g+(d?.16:.32),t=l?1.8:n-.6,a=l?1.5:0,o=s?`graniteLight`:`wood`;l&&i.box(t,.14,1.2,o,{x:a,y:e-.14,z:m-.28}).box(.8,.8,.12,`woodDark`,{x:a,y:e,z:m-.84}),i.box(t,.1,.14,o,{x:a,y:e+.54,z:m+.24});let c=Math.round(t/.4);for(let n=0;n<=c;n++)i.box(.1,.54,.1,o,{x:a+(n/c-.5)*(t-.1),y:e,z:m+.24});if(!l){i.box(n-1,1.1,r-2,_,{y:e,z:-.6}).box(n-.4,.18,r-1,`graniteRust`,{y:e+1.1,z:-.4}).box(n-.8,.14,r-1.4,s?`dressedStone`:`terracotta`,{y:e+1.28,z:-.4});for(let t of[-h,0,h])i.box(.84,.92,.1,`woodDark`,{x:t,y:e,z:m-1.06}).box(.1,.92,.12,`wood`,{x:t,y:e,z:m-1})}}if(f){i.box(n,.22,1.2,`indigo`,{y:3.48,z:1.82,rx:.25}).box(4.8,.76,2.2,_,{y:3.42,z:-.88}).box(5.2,.16,2.6,`gold`,{y:4.18,z:-.88}).box(4.94,.14,2.34,_,{y:4.34,z:-.88});for(let e of[-h,0,h])i.box(.84,.5,.1,`indigo`,{x:e,y:3.54,z:.24});for(let e of[-2.3,2.3]){for(let t of[-.34,.34])for(let n of[-.34,.34])i.box(.14,.62,.14,_,{x:e+t,y:3.36,z:1.6+n});i.box(1.26,.12,1.26,`gold`,{x:e,y:3.98,z:1.6}).dome(.58,_,{x:e,y:4.1,z:1.6}).cone(.1,.16,`gold`,{x:e,y:4.62,z:1.6})}}else if(d)for(let e=-4;e<=4;e++)i.prism([[-.3,0],[-.19,-.16],[0,-.22],[.19,-.16],[.3,0],[.3,.16],[-.3,.16]],.18,`graniteLight`,{x:.6*e,y:4.36,z:1.62});else if(l||o){let e=p-.04;i.prism([[-e,0],[0,1],[e,0]],n,`terracotta`,{y:g+.16,ry:bv}),o&&i.box(n,.16,.26,`graniteRust`,{y:g+1.1});for(let t=-5;t<=5;t++)for(let r of yv)i.box(.09,.08,Math.hypot(e,1),`graniteRust`,{x:t*n/11,y:g+.64,z:r*e/2,rx:r*Math.atan(1/e)})}if(o){for(let e of[1.55,2.3])Ev(i,e,.36,m,!1),i.box(.14,.42,.46,`woodDark`,{x:-e,y:.36,z:m});i.box(1.44,.14,.54,`wood`,{x:-1.92,y:.78,z:m}),wv(a,0,-.8,0),a.box(.06,.5,.06,`gold`,{y:-.5}).cone(.32,.2,`gold`,{y:-.44}),i.part(`lantern`,a,{y:g,z:m+.2})}else{if(s){for(let e of[.36,1])i.box(1,.64,.8,`wood`,{x:-h,y:e,z:m}).box(.5,.46,.82,`cream`,{x:-h,y:e+.09,z:m}).box(.22,.22,.84,`porcelainBlue`,{x:-h,y:e+.16,z:m,rz:.78});i.cyl(.38,.38,1.36,`rose`,{x:h-.68,y:.74,z:m,rz:-bv});for(let e of yv)i.cyl(.4,.4,.1,`gold`,{x:h+e*.46,y:.74,z:m,rz:-bv}).box(.08,1.3,.84,`woodDark`,{x:-h+e*.38,y:.36,z:m})}else if(l){for(let e of[1.8,2.3])i.box(.09,2.52,.09,`wood`,{x:e,y:.36,z:2.37});for(let e=0;e<7;e++)i.box(.56,.08,.1,`woodDark`,{x:2.05,y:.6+e*.32,z:2.37})}else if(u){i.cyl(.36,.22,.56,`terracotta`,{x:h,y:.36,z:m});for(let e=-2;e<=2;e++)i.ball(.72,e%2?`leaf`:`leafDark`,{x:h-e*.2,y:1.28,z:m,rz:e*.56,s:[.22,1,.34]},0)}a.prism([[-.4,0],[0,-.96],[.4,0]],.08,s?`porcelainBlue`:`ochre`).box(.88,.1,.12,`gold`).box(.22,.22,.1,`gold`,{x:.11,y:-.48,rz:.78}),i.part(s?`crest`:`banner`,a,{y:g-.1,z:p-.08})}let v=i.finish(e);return c&&(v.getObjectByName(`banner`).visible=!1),v}}var iy={bazaar_mandapa:({variant:e,seed:t}={})=>{let n=new X,r=iv(t),i=e===`weathered`;n.box(8,.24,3.94,`graniteDark`).box(8,.14,4,`graniteLight`,{y:.24});for(let e of[.38,2.29]){for(let t of[-1.39,1.39]){for(let a=-2;a<=2;a++)i&&e>2&&t>0&&a===1||xv(n,a*1.83,e,t,1.51,r()<.25?`dressedStone`:`granite`);n.box(8,.16,.58,`graniteDark`,{y:e+1.51,z:t})}for(let t=0;t<4;t++){let r=i&&e>2&&t===2;n.box(2,.24,r?3.97:4,t%2?`dressedStone`:`plasterShade`,{x:t*2-3,y:e+1.67-(r?.12:0),rx:r?.06:0})}}return n.finish(`bazaar_mandapa`)},stall_spice:Cv(`stall_spice`,`vermilion`,`cream`,(e,t,n)=>{for(let t=0;t<4;t++){let r=-.82+.67*t,i=.4+n()*.15;e.cyl(.28,.32,i,`sand`,{x:r},8).cyl(.34,.32,.12,`road`,{x:r,y:i-.08},8).cone(.29,.24,t%2?`pepper`:`turmeric`,{x:r,y:i+.03})}Tv(t,-.94,2.18,.71),wv(e,-1.4,0,.14)}),stall_gem:Cv(`stall_gem`,`indigo`,`gold`,e=>{e.box(3.34,.1,.96,`indigo`).box(3.32,.47,.1,`indigo`,{z:.44,y:-.43}).box(3.34,.09,.1,`gold`,{z:.46,y:-.42});for(let t of[-1.09,-.02]){e.box(.97,.11,.69,`gold`,{x:t,y:.1}).box(.83,.08,.54,`ink`,{x:t,y:.16});for(let n of[-.25,0,.25]){let r=t<-1?`gemRed`:`gemCyan`,i={x:t+n,y:.32,z:n===0?-.11:.1};e.cone(.17,.2,r,i,4).cone(.17,.13,r,{...i,rx:Math.PI},4)}}e.box(.88,.49,.7,`iron`,{x:1.06,y:.1}).box(.94,.15,.76,`schist`,{x:1.06,y:.56}).box(.16,.21,.1,`gold`,{x:1.06,y:.4,z:.37});for(let t of[.79,1.33])e.box(.09,.63,.78,`ink`,{x:t,y:.1})}),stall_porcelain:Cv(`stall_porcelain`,`porcelainBlue`,`cream`,e=>{Ev(e,-1.26,0,-.04,!0),Ev(e,-.6,0,.05,!0);for(let t=0;t<4;t++)e.cyl(.32,.17,.2,`cream`,{x:.13,y:.14*t}).cyl(.33,.31,.08,`porcelainBlue`,{x:.13,y:.14*t+.14});for(let t of yv)e.cyl(.19,.19,1,t<0?`rose`:`gold`,{x:.54,y:.2,z:t*.21,rz:-bv})}),stall_textile:Cv(`stall_textile`,`indigo`,`turmeric`,(e,t)=>{let n=[`rose`,`verdigris`,`indigo`,`cream`,`turmeric`,`terracotta`];for(let t=0;t<3;t++)for(let r=0;r<[3,5,2][t];r++){let i=(t-1)*1.05,a=r*.17;e.box(.96,.17,.66,n[(r+t*2)%6],{x:i,y:a}).box(.12,.18,.69,`gold`,{x:i-.29,y:a})}t.box(2,.12,.13,`wood`,{x:.85,y:2.3,z:.45});for(let e=0;e<3;e++){let r=.22+.56*e,i=1.23+.16*e;t.box(.49,2.47-i,.14,n[e],{x:r,y:i,z:.46}).box(.49,.1,.16,`gold`,{x:r,y:i+.11,z:.46})}}),stall_betel:Cv(`stall_betel`,`betelGreen`,`cream`,e=>{e.cyl(.88,.78,.13,`gold`,{x:-.7,s:[1,1,.51]},10);for(let t=0;t<3;t++)for(let n=-2;n<=2;n++)e.prism([[0,0],[-.21,.24],[-.15,.44],[0,.66],[.15,.44],[.21,.24]],.1,(n+t)%2?`betelGreen`:`leafDark`,{x:-.7+n*.12,y:.11,z:t*.19,rx:-.42,rz:-n*.41});for(let t of[.54,1.24]){e.cyl(.35,.2,.27,`terracotta`,{x:t});for(let n=0;n<6;n++)e.ball(.12,n%2?`wood`:`earth`,{x:t+Math.cos(n)*.2,y:.29,z:Math.sin(n)*.2},0);e.ball(.16,`ochreDark`,{x:t,y:.36},0)}}),stall_horse:()=>{let e=new X().box(8,.1,6,`sand`);for(let t of yv){for(let n of[-2.8,-.6,2.8])e.box(.22,n<0?2.96-n*.12:1.35,.22,`woodDark`,{x:3.78*t,z:n});for(let n of[-1.45,1.45])e.box(.2,1.35,.2,`woodDark`,{x:n,z:2.8*t});for(let n of[.48,1.02])e.box(.15,.18,5.64,`wood`,{x:t*3.78,y:n}).box(2.32,.18,.14,`wood`,{x:t*2.61,y:n,z:2.8})}for(let t of[.48,1.02])e.box(7.6,.18,.15,`wood`,{y:t,z:-2.8});for(let t=0;t<5;t++)e.box(1.6,.12,2.63,t%2?`plasterShade`:`cream`,{x:(t-2)*1.6,y:3.08,z:-1.66,rx:.14});return e.box(7.78,.18,.18,`wood`,{y:2.8,z:-.59}).box(1.99,.56,.88,`graniteDark`,{x:2.58,z:2.18,y:.1}).box(1.73,.09,.68,`canal`,{x:2.58,z:2.18,y:.59}).part(`counter`,new X().box(2.32,.15,.57,`wood`,{y:-.15}),{x:-2.61,y:.9,z:2.64}).part(`horseA`,ey(`horseBay`),{x:-1.49,y:.1,z:.09,ry:.63}).part(`horseB`,ey(`horseGrey`),{x:1.5,y:.1,z:-.51,ry:-.9}),e.finish(`stall_horse`)},gateway_zigzag:({variant:e=`talarigatta`,seed:t}={})=>{let n=new X,r=iv(t),i=e===`bhima`;for(let{x:e,z:t,w:a,d:o}of ev.gateway_zigzag.colliders){let s=t<0,c=s&&e>0,l=c?i?6.67:4.9:s?4.89:t>0?3.46:3,u=i&&t!==0?.094:0;if(ty(n,e,t,a,o,l,Math.ceil(l/.83),r,u),n.box(a,.26,o,`graniteDark`,{x:e,z:t,y:l}),i&&t!==0){let r=Math.ceil(a/1.54);for(let i=0;i<r;i++){let s=e+(i+.5-r/2)*(a-.7)/r;for(let e=0;e<3;e++)n.box(.43+.11*e,.26,.72,`graniteLight`,{x:s,y:l-.78+.26*e,z:t+o/2-.78+.2*e})}}if(!c||i){let r=Math.ceil(a/1.46);for(let i=0;i<r;i++)n.box(.77,c?1:.69,o-.22,`dressedStone`,{x:e+(i+.5-r/2)*a/r,y:l+.26,z:t})}}let a=2.75,o=-3.5;if(!i){for(let e of yv){for(let t=-2;t<=2;t++)xv(n,a+t*1.86,5.16,o+e,2.15,`dressedStone`);n.box(8.5,.28,.62,`graniteDark`,{x:a,z:o+e,y:7.31})}n.box(8.5,.4,3,`graniteLight`,{x:a,z:o,y:7.59})}return n.finish(`gateway_zigzag`)},wall_segment:({seed:e}={})=>{let t=new X;ty(t,0,0,8,1.6,2.75,4,iv(e)),t.box(8,.21,1.6,`graniteDark`,{y:2.75});for(let e=0;e<6;e++)t.prism([[-.47,0],[.47,0],[.34,.64],[-.34,.64]],1.37,`dressedStone`,{x:(e-2.5)*8/6,y:2.96});return t.finish(`wall_segment`)},coracle_jetty:()=>{let e=new X,t=new X;for(let t=0;t<4;t++)e.box(6.8,.64-.16*t,.5,t%2?`granite`:`dressedStone`,{z:-.15+.5*t});for(let t=0;t<8;t++)e.box(4.2,.14,.31,t%3?`wood`:`woodDark`,{x:-1.25,y:.5,z:-.56-.32*t});for(let t of[-3.15,.65]){e.box(.24,.26,2.56,`woodDark`,{x:t,y:.24,z:-1.68});for(let n of[-2.5,-.7])e.cyl(.14,.17,t<0&&n>-1?3:1.25,`woodDark`,{x:t,z:n},6);for(let n of[.66,.75,.84])e.cyl(.22,.2,.08,`sand`,{x:t,y:n,z:-2.5},6)}e.box(.8,.06,.06,`sand`,{x:1,y:.7,z:-2.5,rz:-.2}).box(1.4,.15,.18,`wood`,{x:-2.7,y:2.8,z:-.7}),wv(t,0,-.8,0),t.cone(.34,.24,`gold`,{y:-.4}).box(.06,.2,.06,`gold`,{y:-.2});let n=e.part(`lantern`,t,{x:-2.3,y:2.8,z:-.7}).finish(`coracle_jetty`),r=vv.coracle();return r.name=`boat`,r.position.set(2.1,0,-1.7),n.add(r)},anegundi_bastion:({seed:e}={})=>{let t=new X;ty(t,0,0,9.8,6.3,4.2,5,iv(e),.12),ny(t,2.8,3.4,.01,3.15,!1,!0),t.prism([[-2.2,0],[-1.4,0],[-1.4,2.1],[-1,2.8],[0,3.35],[1,2.8],[1.4,2.1],[1.4,0],[2.2,0],[2.2,4.2],[-2.2,4.2]],1.4,`graniteDark`,{z:3.25}).box(4.6,.26,1.1,`graniteLight`,{y:4.2,z:3.45}).box(9.2,.26,5.8,`schist`,{y:4.2});for(let e of yv){for(let n=-2;n<=2;n++){let r=n*1.12,i=e*2.5;t.box(.86,.4,.76,`granite`,{x:r,y:4.46,z:i}).box(.54,.28,.7,`dressedStone`,{x:r,y:4.86,z:i})}for(let n of yv){let r=4.05*e,i=2.55*n;t.cyl(1.36,1.44,1.25,`schist`,{x:r,z:i}).cyl(1.16,1.34,3.35,`graniteDark`,{x:r,y:1.25,z:i}).cyl(1.4,1.16,.4,`granite`,{x:r,y:4.6,z:i}).cyl(1.4,1.4,.28,`dressedStone`,{x:r,y:5,z:i});for(let e=0;e<8;e++){let n=e*Math.PI/4;t.box(.56,.64,.48,`graniteLight`,{x:r+Math.sin(n),y:5.28,z:i+Math.cos(n),ry:n})}}}t.box(.14,2.7,.14,`woodDark`,{x:-1,y:4.46});let n=new X().prism([[0,0],[0,-1.2],[1,-.8],[1,.1]],.08,`vermilion`,{ry:-.3}).prism([[0,0],[0,-.9],[1.4,-.7]],.08,`turmeric`,{x:.95,y:.1,z:.29,ry:.4});return t.part(`banner`,n,{x:-1,y:7}).finish(`anegundi_bastion`)},kamalapura_arch:({seed:e}={})=>{let t=new X,n=iv(e);for(let{x:e}of ev.kamalapura_arch.colliders){ty(t,e,0,2.76,4.5,4.02,5,n);for(let n=0;n<3;n++)t.box(2.7+n*.32,.15,4.6+.2*n,n===1?`graniteDark`:`graniteLight`,{x:e-Math.sign(e)*.16*n,y:4.02+.15*n})}for(let e of yv)for(let n=-2;n<=2;n++)xv(t,n*2.1,4.65,e*1.8,1,`dressedStone`);t.box(10,.18,5,`graniteDark`,{y:4.47}).box(10,.12,5,`woodDark`,{y:5.65}).prism([[-2.5,0],[0,.34],[2.5,0]],10,`terracotta`,{y:5.77,ry:bv}).box(9.9,.12,.34,`graniteRust`,{y:6.04});for(let e of yv)for(let n=-7;n<=7;n++)t.box(.08,.08,2.5,`graniteRust`,{x:n*.68,y:5.9,z:e*1.24,rx:e*.135});for(let e=-2;e<=2;e++)t.cone(.24,.23,`dressedStone`,{x:e*2.1,y:6.16});return t.finish(`kamalapura_arch`)},guild_hall:()=>{let e=new X;e.box(8.88,.34,6.92,`graniteDark`).box(9,.2,7,`dressedStone`,{y:.34}).box(7.98,3.12,4.14,`plaster`,{y:.54,z:-.83}).box(8.06,.43,4.22,`granite`,{y:.54,z:-.83}),ny(e,2.05,2.5,.54,1.3,!0);for(let t of yv){for(let n of[1.88,3.77])xv(e,n*t,.54,2.8,2.85,`granite`);e.box(1.23,1.47,.14,`woodDark`,{x:t*2.83,y:1.41,z:1.31});for(let n=-2;n<=2;n++)e.box(.1,1.47,.12,`ochreDark`,{x:t*2.83+n*.24,y:1.41,z:1.4});e.cyl(.16,.28,.75,`graniteDark`,{x:1.39*t,y:.54,z:2.91}),wv(e,1.39*t,1.29,2.91)}e.box(8.52,.27,.66,`woodDark`,{y:3.39,z:2.8}),Tv(e,0,3.02,3.21);for(let t=0;t<2;t++){let n=9-t*2.72,r=7-t*2.72,i=3.66+t*1.31;e.box(n,.16,r,`woodDark`,{y:i});for(let t=0;t<6;t++){let a=t*.59;e.box(n-a,.2,r-a,t%2?`terracotta`:`graniteRust`,{y:i+.16+t*.19})}for(let t=-4;t<=4;t++){let a=t*(n-3.13)/8;e.box(.12,.16,2,`terracotta`,{x:a,y:i+.67,z:r/2-.95,rx:.56})}}return e.box(3.35,.2,.53,`ochreDark`,{y:6.29}),e.finish(`guild_hall`)},warehouse:()=>{let e=new X;e.box(6.6,.43,4.59,`graniteDark`,{z:-.55}).box(6.4,3.19,4.39,`plaster`,{y:.43,z:-.55}).box(6.72,.22,4.75,`woodDark`,{y:3.62,z:-.55}).box(7,.34,5,`plasterShade`,{y:3.84,z:-.5});for(let t of yv){e.box(6.95,.32,.24,`dressedStone`,{y:4.18,z:-.5+t*2.38}).box(.24,.32,4.52,`dressedStone`,{x:t*3.35,y:4.18,z:-.5}).box(1.16,.74,.14,`ink`,{x:t*2.36,y:2.37,z:1.66});for(let n=-2;n<=2;n++)e.box(.1,.74,.13,`wood`,{x:t*2.36+n*.22,y:2.37,z:1.78})}ny(e,2.87,2.82,0,1.76,!1),Ev(e,2,0,2.43,!1),Ev(e,2.72,0,2.12,!1);for(let t=0;t<5;t++){let n=-2.32+(t<3?t-1:t-3.5)*.73,r=t<3?0:.46;e.ball(1,t%2?`sand`:`road`,{x:n,y:r+.247,z:2.23,s:[.49,.29,.67]},0).cyl(.14,.08,.16,`sand`,{x:n,y:r+.18,z:2.77,rx:bv},5)}return e.finish(`warehouse`)},house_residence:ry(`house_residence`),tavern_inn:ry(`tavern_inn`),foreign_house:ry(`foreign_house`),tier_scaffold:()=>{let e=new X;for(let t of yv){let n=5.2*t;e.box(.36,.32,.36,`sand`,{x:2.6*t,y:11.18,z:3.7});for(let r of[3.4,6.8,10.2]){e.box(.6,.16,7.9,`earth`,{x:n,y:r});for(let i of yv){let a=3.7*i;e.box(2.6,.16,.6+r*.06,`earth`,{x:3.6*t,y:r,z:a-r*.03*i}).box(.14,4.2,.14,`wood`,{x:n,y:r,z:a,rz:2.49*t}).box(.14,4.2,.14,`wood`,{x:2.6*t,y:r,z:a,rz:-2.49*t}).box(.36,.28,.36,`sand`,{x:n,y:r-.12,z:a})}}for(let r of yv){let i=3.7*r;for(let r of[n,2.6*t])e.box(.2,11.5,.2,`woodDark`,{x:r,z:i});e.box(.14,10,.14,`wood`,{x:n,z:i,y:.1,rx:-.83*r})}}let t=1.95,n=3.6;return e.box(3.8,.24,.26,`woodDark`,{x:3.5,y:11.3,z:n}).cyl(.34,.34,.24,`ochreDark`,{x:t,y:11.56,z:n,rx:bv}).box(.08,4,.08,`sand`,{x:t,y:7.6,z:3.85}).box(.76,.64,.7,`dressedStone`,{x:t,y:7,z:n}).box(.14,.7,.76,`sand`,{x:t,y:6.97,z:n}).finish(`tier_scaffold`)},imperial_banner_arch:()=>{let e=new X,t=new X;for(let n of yv){let r=n*3;e.box(1,.24,2,`granite`,{x:r}).box(.76,.56,1.36,`graniteLight`,{x:r,y:.24}).box(.92,.16,1.6,`granite`,{x:r,y:.8}).cyl(.2,.26,3.8,`vermilion`,{x:r,y:.96}).cone(.36,.5,`gold`,{x:r,y:5.5});for(let t of[1,1.4,4.2,4.5])e.cyl(.32,.32,.16,`gold`,{x:r,y:t},6);t.prism([[-.32,0],[0,-.6],[.32,0]],.08,`gold`,{x:r,y:-1.4,z:.09}).box(.64,1.4,.08,`rose`,{x:r,y:-1.4,z:.09}).box(.66,.12,.1,`gold`,{x:r,y:-1.3,z:.09})}e.box(7,.22,1,`gold`,{y:5.3}).box(6.8,.08,.68,`vermilion`,{y:5.52});for(let n of[-2,0,2]){e.cone(.26,.32,`gold`,{x:n,y:5.6},6),e.prism([[-1,0],[-.8,.1],[-.6,.35],[0,.5],[.6,.35],[.8,.1],[1,0],[1,.7],[-1,.7]],.72,`vermilion`,{x:n,y:4.6});for(let e=-2;e<=2;e++)t.prism([[-.2,0],[0,-.7],[.2,0]],.08,e%2?`terracotta`:`gold`,{x:n+e*.4,y:-.1*e*e})}return e.part(`pennants`,t,{y:5.3,z:.39}).finish(`imperial_banner_arch`)},player_stand:({variant:e}={})=>{let{k:t,counter:n}=Sv(`terracotta`,`gold`,!0);t.box(3.92,.12,2.96,`graniteDark`,{y:.16}).box(.14,.55,.28,`woodDark`,{y:2.59,z:.76});let r=new X().cyl(.76,.76,.1,`gold`,{y:-.7,rx:bv}).cyl(.68,.68,.04,`indigo`,{y:-.7,z:.1,rx:bv});if(Tv(r,0,-.66,.18,`gold`),t.part(`banner`,r,{y:3.17,z:.86,rx:-.2}),e===`luxury`){n.box(3.34,.1,.96,`indigo`).box(3.32,.47,.1,`indigo`,{z:.44,y:-.43}).box(1.4,.1,.7,`gold`,{y:.1}).box(1.3,.1,.6,`ink`,{y:.14});for(let e of yv)Ev(n,1.18*e,.1,0,!0);for(let e of[-.4,0,.4])n.ball(.2,e?`gemCyan`:`gemRed`,{x:e,y:.31},0);t.box(4,.14,.14,`indigo`,{y:2.6,z:.86})}else if(e===`fair`){n.box(.12,.74,.12,`gold`,{x:-1}).box(.52,.09,.32,`gold`,{x:-1}),Tv(n,-1,.74,0,`gold`);for(let e=0;e<4;e++)n.box(1.24,.16,.68,e%2?`rose`:`verdigris`,{x:.9,y:e*.16}).box(.12,.17,.7,`gold`,{x:1.25,y:e*.16});for(let e of yv)for(let n=0;n<6;n++)t.ball(.15,n%2?`turmeric`:`terracotta`,{x:e*(.61+n*.25),y:2.57-.23*Math.sin(n*.63),z:.94},0)}else{n.box(3.12,.62,1.02,`wood`,{y:-.62,z:-.98});for(let e=-2;e<=2;e++){let t=.62*e;n.cyl(.31,.21,.28,`terracotta`,{x:t},6).cone(.3,.3,e%2?`turmeric`:`vermilion`,{x:t,y:.28},6)}for(let e of yv){let t=e*.72,r=-.64;n.cyl(.35,.29,.46,`road`,{x:t,z:r},6).cyl(.37,.37,.09,`ochreDark`,{x:t,y:.42,z:r},6).cone(.34,.32,e>0?`pepper`:`turmeric`,{x:t,y:.51,z:r},6);for(let t of[.22,.6])n.ball(.44,`sand`,{x:e*1.3,y:t,z:-.99,s:[1,.6,1]},0);n.cyl(.15,.08,.16,`road`,{x:e*1.3,y:.8,z:-.99},5)}}return t.part(`counter`,n,{y:.9,z:.98}).finish(`player_stand`)}},ay=[-1,1],oy=Math.PI/2,sy=.57,cy=1.07,ly=1.14,uy=.35,dy=-.46;function fy({top:e,bottom:t,belt:n,skin:r=`skin2`,hair:i=`ink`,shoes:a=`woodDark`,skirt:o,sleeves:s=!0},c){let l=new X,u=c??new X,d=new X;if(l.cyl(.306,.247,.5,e,{y:.06,s:[1,1,.77]},8).cyl(.29,.3,.13,n,{y:.025,s:[1,1,.84]},8).box(.21,.18,.23,r,{y:.49}),o&&l.cyl(.27,o,.52,t,{y:-.43,s:[1,1,.85]},8),!c){u.prism([[-.17,.03],[-.26,.13],[-.26,.302],[-.16,.36],[.16,.36],[.26,.302],[.26,.13],[.17,.03]],.46,r,{z:.024}).cyl(.215,.338,.19,i,{y:.33,ry:Math.PI/8},8).ball(.32,i,{y:.294,z:-.136,s:[1.06,.804,.586]},0);for(let e of ay)u.box(.08,.1,.08,`ink`,{x:e*.128,y:.17,z:.23})}function f(){return new X().box(.166,.33,.19,r,{y:-.44,z:.049,rx:-.14}).box(.21,.26,.26,s?e:r,{y:-.2}).ball(.135,r,{y:dy,z:.11},0)}function p(){return new X().box(.229,.48,.29,t,{y:-.47}).box(.244,.145,.398,a,{y:-.57,z:.065})}let m=f(),h=f(),g=p(),_=p();return{body:l,head:u,armL:m,armR:h,legL:g,legR:_,assemble:function(){return d.part(`body`,l,{y:sy}).part(`head`,u,{y:ly,rx:c?-.25:0}).part(`armL`,m,{x:uy,y:cy}).part(`armR`,h,{x:-.35,y:cy}).part(`legL`,g,{x:.135,y:sy}).part(`legR`,_,{x:-.135,y:sy}).anchor(`hand`,-.35,.6100000000000001,.11)}}}function py(e,t,n,r=!1){e.cyl(.344,.326,r?.37:.21,t,{y:.42,s:[1,1,.97]},9).cyl(.37,.357,.13,t,{y:.38,rz:.19},9).cyl(.357,.368,.09,n,{y:.47,rz:-.15},9).ball(.29,t,{y:r?.77:.6,s:[1.16,.49,1.09]},0)}function my(e,t,n){e.box(.225,.63,.12,t,{x:-.17,y:.084,z:.2,rz:-.61}).box(.08,.62,.13,n,{x:-.243,y:.124,z:.205,rz:-.61}).box(.2,.57,.16,t,{x:.17,y:.03,z:-.17})}function hy(e,t){e.ball(.19,t,{y:.25,z:-.33,s:[1.11,1,.97]},0).cyl(.18,.18,.08,`gold`,{y:.25,z:-.31,rx:oy},8)}function gy(e){let t=new X,n=Math.PI/5,r=e-.11;for(let i=0;i<10;i++){let a=n*i;t.box(.17,.11,2*e*Math.tan(n/2),`woodDark`,{y:r*Math.cos(a),z:r*Math.sin(a),rx:a})}for(let e=0;e<3;e++){let n=e*Math.PI/3;t.box(.09,r*2+.1,.09,`ochreDark`,{y:-(r+.05)*Math.cos(n),z:-(r+.05)*Math.sin(n),rx:n})}return t.cyl(.145,.145,.27,`iron`,{x:-.135,rz:-oy},6)}function _y(e,t,n,r){e.ball(.096,`ink`,{x:t,y:n,z:r,s:[.92,1.24,.79]},0).box(.048,.05,.034,`cream`,{x:t-.018,y:n+.017,z:r+.059})}function vy(){let e=new X;e.ball(1,`ox`,{y:1.03,s:[.66,.69,1.06]}).ball(.46,`ox`,{y:1.55,z:.22,s:[.95,1.09,.95]}).ball(.51,`ox`,{y:1.42,z:.95,s:[1,1.06,.94]}).ball(.32,`sand`,{y:1.24,z:1.33,s:[1.13,.72,.7]}).box(.11,.81,.12,`woodDark`,{y:.5,z:-1,rx:.2}).box(1.8,.17,.21,`wood`,{y:1.38,z:.6}).cyl(.59,.56,.16,`gemRed`,{y:1.25,z:.66,rx:oy},10).cyl(.085,.14,.17,`gold`,{y:.53,z:.83},6);for(let t of ay){e.cyl(.074,.13,.36,`cream`,{x:.26*t,y:1.76,z:.9,rz:-.65*t},6).cone(.087,.26,`gold`,{x:.47*t,y:2.02,z:.9,rz:.24*t},6).ball(.22,`ox`,{x:.56*t,y:1.55,z:.94,rz:-.46*t,s:[1.55,.71,.55]},0).ball(.12,`terracotta`,{x:.59*t,y:1.54,z:1.01,rz:-.46*t,s:[1.6,.63,.45]},0).ball(.054,`pepper`,{x:.135*t,y:1.27,z:1.526},0),_y(e,.266*t,1.54,1.327);for(let n=0;n<4;n++){let r=.24+n*.47;e.ball(.155,n%2?`turmeric`:`gold`,{x:t*.57*Math.sin(r),y:1.25-.57*Math.cos(r),z:.81},0)}for(let n of ay){let r=.31*t,i=.57*n;e.cyl(.188,.12,.87,`ox`,{x:r,y:.13,z:i},6).box(.23,.15,.25,`iron`,{x:r,z:i})}}return e}function yy(e,t,n,r){e.cyl(.09,.07,.16,`gold`,{x:t,y:n,z:r},6).cone(.115,.09,`ochreDark`,{x:t,y:n+.16,z:r},6).box(.035,.12,.035,`woodDark`,{x:t,y:n+.22,z:r})}function by(e,t){let n=t?-4.22:-1.77,r=t?.78:.5,i=t?1.79:1.38,a=t?2.15:1.64,o=r+.23;e.box(i+.46,.13,.14,`iron`,{y:r-.065,z:n}).box(i,.17,a,`wood`,{y:o-.17,z:n});for(let s of ay)e.part(s>0?`wheelL`:`wheelR`,gy(r),{x:s*(i/2+.116),y:r,z:n}).box(.11,.26,a,`woodDark`,{x:s*(i/2-.055),y:o,z:n}).box(i,.21,.1,`woodDark`,{y:o,z:n+s*(a/2-.05)}),t?e.box(.126,.145,2.57,`wood`,{x:.78*s,y:1.09,z:-2.48,rx:-.265}):e.box(.105,.115,1.69,`wood`,{x:uy*s,y:.549,z:-.642});if(!t){for(let t of ay)e.box(.13,.09,a,`verdigris`,{x:.63*t,y:o+.24,z:n}).box(.075,1.08,.075,`wood`,{x:.62*t,y:o,z:n-.55});for(let t=-2;t<=2;t++)e.box(.3,.105,.77,t%2?`cream`:`gemRed`,{x:.3*t,y:o+1.07,z:n-.49,rx:-.15});e.box(1.51,.08,.09,`gold`,{y:o+.96,z:n-.86}),yy(e,.66,o+.71,n-.79)}let s=new X;for(let e of ay){s.box(i*.41,.6,a*.81,e>0?`verdigris`:`terracotta`,{x:e*i*.213});for(let t of ay)s.box(i*.422,.62,.102,`trunk`,{x:e*i*.213,z:t*a*.21});s.cyl(.259,.259,i*.84,e>0?`indigo`:`turmeric`,{x:-i*.42,y:.83,z:e*.277,rz:-oy})}e.part(`cargo`,s,{y:o,z:n}),t&&(e.part(`ox`,vy(),{z:-2.02}),e.box(.08,.08,.79,`wood`,{x:-.35,y:.91,z:-.32,rx:.79}))}function xy(){let e=new X().ball(.43,`skin2`,{y:.31,z:.025,s:[1,.93,.94]}).ball(.39,`ink`,{y:.36,z:-.115,s:[1.17,1,1]},0).ball(.064,`skin3`,{y:.237,z:.42},0).prism([[-.083,.027],[0,0],[.083,.027],[.047,-.021],[0,-.033],[-.047,-.021]],.076,`pepper`,{y:.138,z:.371,rx:-.38});for(let t of ay)_y(e,.173*t,.32,.39),e.ball(.108,`skin2`,{x:.41*t,y:.222,z:.043},0).ball(.078,`rose`,{x:.265*t,y:.2,z:.305,ry:.66*t,s:[1.23,.58,.44]},0).box(.11,.029,.035,`pepper`,{x:.18*t,y:.446,z:.355,rz:-.19*t});return e.ball(.53,`turmeric`,{y:.715,s:[1,.63,.94]}).cyl(.549,.51,.16,`turmeric`,{y:.536,rz:.14},10).cyl(.53,.55,.084,`cream`,{y:.665,rz:-.17},10).cyl(.48,.535,.12,`ochre`,{y:.742,rz:-.17},10).prism([[-.07,0],[-.13,.275],[.02,.36],[.118,.286],[.051,0]],.09,`cream`,{x:-.245,y:.76,z:.371,rz:.42}).ball(.126,`gold`,{x:-.237,y:.742,z:.457,s:[1,1,.6]},0).ball(.068,`gemRed`,{x:-.237,y:.742,z:.518},0)}var Sy={player_trader:({variant:e=`backpack`}={})=>{let t=fy({top:`verdigris`,bottom:`cream`,belt:`turmeric`},xy());my(t.body,`gemRed`,`gold`),t.body.box(.23,.16,.55,`gemRed`,{x:.33,y:.404,z:.015,rz:-.16}).prism([[.26,.51],[.46,.53],[.57,.27],[.8,.15],[.68,.12],[.74,.03],[.43,.135]],.114,`gemRed`,{z:-.226,ry:.34}).box(.057,.224,.127,`gold`,{x:.49,y:.095,z:-.403,rz:.43});for(let e of[t.legL,t.legR])e.cyl(.188,.138,.34,`cream`,{y:-.36},6).cyl(.14,.134,.046,`gold`,{y:-.397},6).ball(.095,`woodDark`,{y:-.46,z:.264,rx:.58,s:[1.24,1.38,.85]},0);let n=t.assemble();if(e===`backpack`){n.cyl(.44,.34,.55,`ochre`,{y:.55,z:-.47,s:[1,1,.66]},10);for(let e=0;e<4;e++){let t=.36+e*.031;n.cyl(t,t,.045,e===3?`wood`:`ochreLight`,{y:.56+e*.17,z:-.47,s:[1,1,.67]},10)}yy(n,-.404,.76,-.575);let e=new X;for(let t of ay)e.ball(.2,t>0?`vermilion`:`betelGreen`,{x:t*.18,y:.19,s:[1,1.18,1]}).cyl(.09,.044,.09,`sand`,{x:t*.18,y:.38},6).cyl(.134,.134,.056,`gold`,{x:t*.28,y:.405,z:-.188,rz:-oy});e.cyl(.127,.127,.89,`indigo`,{x:-.445,y:.405,z:-.188,rz:-oy}),n.part(`cargo`,e,{y:.954,z:-.55})}else by(n,e===`oxcart`);return n.finish(`player_trader`)},npc_guild_elder:()=>{let e=fy({top:`terracotta`,bottom:`turmeric`,belt:`gold`,skirt:.46,hair:`cream`,skin:`skin1`});return my(e.body,`turmeric`,`rose`),hy(e.head,`cream`),e.body.cyl(.444,.46,.093,`terracotta`,{y:-.43,s:[1,1,.86]}),e.armL.box(.34,.435,.16,`woodDark`,{x:-.024,y:-.62,z:.23,rz:-.17}).box(.34,.09,.18,`gold`,{x:.017,y:-.48,z:.23,rz:-.17}),e.assemble().finish(`npc_guild_elder`)},npc_portuguese:()=>{let e=fy({top:`ink`,bottom:`ink`,belt:`terracotta`,skin:`skin3`});for(let t of[e.legL,e.legR])t.ball(.21,`schist`,{y:-.112,s:[.9,1.14,1.1]},0);for(let t of[e.armL,e.armR])t.ball(.18,`ink`,{y:-.068},0);return e.body.cyl(.32,.238,.115,`cream`,{y:.45},8),e.head.cyl(.427,.43,.094,`ink`,{y:.41},10).cyl(.255,.317,.15,`ink`,{y:.49},10).prism([[-.22,.17],[0,0],[.22,.17],[.22,.23],[-.22,.23]],.18,`pepper`,{y:-.13,z:.18}).ball(.158,`vermilion`,{x:.32,y:.63,z:.095,s:[.77,1.76,.58],rz:-.59},0).box(.09,.31,.09,`gold`,{x:.21,y:.46,z:.18,rz:-.56}),e.assemble().finish(`npc_portuguese`)},npc_italian:()=>{let e=fy({top:`rose`,bottom:`rose`,belt:`woodDark`,skirt:.364,skin:`skin3`,hair:`woodDark`});e.head.ball(.35,`rose`,{y:.515,x:-.071,s:[1.17,.55,1.07],rz:-.2},0).cyl(.31,.314,.105,`pepper`,{y:.383});for(let t of ay)e.body.box(.112,.41,.11,`plaster`,{x:t*.068,y:.166,z:.211,rz:-t*.315});return e.body.box(.12,.465,.096,`pepper`,{y:-.404,z:.239,rx:-.188}),e.armR.cyl(.119,.119,.68,`cream`,{x:-.032,y:-.711,z:.244,rz:-.22}).cyl(.13,.13,.114,`terracotta`,{x:.022,y:-.472,z:.244,rz:-.22}),e.assemble().finish(`npc_italian`)},npc_persian:()=>{let e=fy({top:`verdigris`,bottom:`verdigris`,belt:`gold`,skirt:.39});py(e.head,`cream`,`ochreLight`,!0),e.head.ball(.106,`gemCyan`,{y:.53,z:.35},0).cyl(.225,.081,.196,`ink`,{y:-.08,z:.14},6),e.body.box(.123,.426,.104,`gold`,{x:.125,y:-.29,z:.244,rx:-.12,rz:.22});for(let t of[e.armL,e.armR])t.cyl(.119,.153,.285,`verdigris`,{y:-.366,z:.039},6);return e.assemble().finish(`npc_persian`)},npc_royal_guard:()=>{let e=fy({top:`schist`,bottom:`indigo`,belt:`woodDark`,skin:`skin1`});return my(e.body,`indigo`,`gold`),e.head.cone(.343,.487,`iron`,{y:.415},8).cyl(.34,.35,.092,`ochre`,{y:.371}),e.armL.cyl(.322,.322,.113,`iron`,{x:-.09,y:-.361,z:.21,rx:oy},10).cyl(.264,.264,.085,`indigo`,{x:-.09,y:-.361,z:.304,rx:oy},10).ball(.115,`gold`,{x:-.09,y:-.361,z:.387},0),e.armR.cyl(.047,.047,1.675,`wood`,{y:-1.024,z:.204},6).cone(.115,.37,`dressedStone`,{y:.633,z:.204},5),e.assemble().finish(`npc_royal_guard`)},npc_scholar_poet:()=>{let e=fy({top:`skin2`,bottom:`cream`,belt:`ochre`,sleeves:!1,shoes:`skin2`});my(e.body,`cream`,`ochreLight`),e.head.ball(.146,`ink`,{y:.532,z:-.163},0);for(let t of ay)e.body.box(.337,.105,.28,`sand`,{x:t*.17,y:.007,z:.302,rx:.42,rz:t*.17}).box(.092,.124,.29,`ochreDark`,{x:t*.27,y:.019,z:.304,rx:.42,rz:t*.17});return e.assemble().finish(`npc_scholar_poet`)},npc_broker:({variant:e=`saraf`}={})=>{let t={saraf:{top:`cream`,bottom:`ochreDark`,belt:`gold`},weaver:{top:`indigo`,bottom:`cream`,belt:`terracotta`},caravaneer:{top:`trunk`,bottom:`pepper`,belt:`ochreLight`,skin:`skin1`},musician:{top:`rose`,bottom:`rose`,belt:`gold`,skirt:.418}},n=fy(t[e]??t.saraf);if(e===`musician`){my(n.body,`gold`,`rose`),hy(n.head,`ink`),n.body.ball(.235,`wood`,{x:-.275,y:.037,z:.31,s:[1.16,1,.78]},0).ball(.148,`ochreDark`,{x:.222,y:.217,z:.315},0).box(.116,.972,.142,`woodDark`,{x:-.282,y:.078,z:.353,rz:-.96}).ball(.097,`gold`,{x:.506,y:.642,z:.36},0);for(let e=0;e<4;e++)n.body.box(.141,.08,.08,`gold`,{x:.037+.103*e,y:.295+.072*e,z:.422,rz:-.96})}else if(e===`caravaneer`)py(n.head,`pepper`,`wood`),n.body.ball(.32,`road`,{y:.186,z:-.284,s:[1.26,1.31,.76]},0).cyl(.253,.19,.123,`sand`,{y:.479,z:-.239}).cone(.23,.138,`pepper`,{y:.59,z:-.239});else if(e===`weaver`){n.head.cyl(.314,.346,.13,`indigo`,{y:.332,rz:-.087});for(let e=0;e<3;e++)n.armL.box(.527,.15,.294,e%2?`indigo`:`terracotta`,{x:-.085,y:-.523+.15*e,z:.288});n.armL.box(.102,.46,.312,`sand`,{x:-.207,y:-.53,z:.288})}else{py(n.head,`ochre`,`gold`),n.armR.box(.09,.495,.09,`woodDark`,{x:.035,y:-.507,z:.246}).box(.455,.085,.089,`gold`,{x:.035,y:-.079,z:.247});for(let e of ay)n.armR.box(.08,.199,.08,`wood`,{x:.035+e*.172,y:-.261,z:.246}).cyl(.107,.061,.088,`gold`,{x:.035+e*.172,y:-.33,z:.246},6)}return n.assemble().finish(`npc_broker`)},npc_farmer:({variant:e}={})=>{let t=e===`ferryman`,n=fy({top:`skin1`,skin:`skin1`,bottom:t?`pepper`:`cream`,belt:t?`verdigris`:`leafDark`,sleeves:!1,shoes:`skin1`});if(t){n.head.cyl(.312,.345,.121,`verdigris`,{y:.327}),n.armL.cyl(.06,.06,1.95,`ochreLight`,{x:-.079,y:-1.047,z:.231,rz:-.1},6);for(let e=0;e<4;e++)n.armL.cyl(.07,.07,.08,`ochreDark`,{x:-.07+e*.048,y:-.96+e*.478,z:.231,rz:-.1},6)}else{py(n.head,`cream`,`plasterShade`);for(let e=-2;e<=2;e++){let t=e*.165;n.armR.box(.08,.58,.087,`paddy`,{x:.05,y:-.606,z:.233,rz:t}).ball(.095,`ochreLight`,{x:.05-Math.sin(t)*.582,y:-.606+Math.cos(t)*.582,z:.233,rz:t,s:[.81,2,.89]},0)}n.armR.box(.19,.112,.141,`wood`,{x:.05,y:-.49,z:.23})}return n.assemble().finish(`npc_farmer`)},npc_crowd:({variant:e=`pilgrim`,seed:t}={})=>{let n=iv(t),r=[`skin1`,`skin2`,`skin3`][Math.floor(n()*3)],i={pilgrim:{top:r,bottom:`cream`,belt:`ochreDark`,sleeves:!1},shopper:{top:`turmeric`,bottom:`rose`,belt:`gold`,skirt:.42},porter:{top:r,bottom:`terracotta`,belt:`cream`,sleeves:!1},foreigner:{top:`verdigris`,bottom:`indigo`,belt:`sand`,skirt:.327}},a=fy({...i[e]??i.pilgrim,skin:r});return e===`shopper`?(my(a.body,`turmeric`,`rose`),hy(a.head,`ink`)):e===`porter`?a.head.cyl(.43,.254,.258,`ochreDark`,{y:.486},8).cyl(.379,.324,.083,`road`,{y:.594},8).cyl(.45,.438,.094,`sand`,{y:.712},8).cone(.408,.105,`paddy`,{y:.745}):e===`foreigner`?a.head.cyl(.22,.32,.26,`indigo`,{y:.39}).cyl(.337,.34,.089,`cream`,{y:.36}):(my(a.body,`ochre`,`ochreLight`),a.head.box(.08,.133,.084,`terracotta`,{y:.273,z:.234})),a.assemble().finish(`npc_crowd`)},warhorse:({variant:e}={})=>{let t=e===`grey`?`horseGrey`:`horseBay`,n=e===`grey`?`schist`:`ink`,r=new X().ball(1,t,{s:[.496,.51,1.028]}).ball(.473,t,{z:-.598,s:[1,1.054,1.086]}).ball(.451,t,{z:.537,s:[1,1.125,.915]}).box(.944,.17,.985,`vermilion`,{y:.333,z:-.141}).box(.713,.148,.732,`woodDark`,{y:.48,z:-.132});for(let e of ay)r.box(.109,.652,.984,`vermilion`,{x:.44*e,y:-.179,z:-.141}).box(.122,.107,.997,`gold`,{x:.44*e,y:-.192,z:-.141}).box(.124,.386,.112,`woodDark`,{x:.45*e,y:-.032,z:-.127});let i=new X().prism([[-.31,.05],[-.27,.477],[-.083,.908],[.185,1.144],[.527,1.058],[.606,.803],[.396,.523],[.34,.119],[.203,-.212]],.493,t,{ry:-oy}).prism([[-.39,.303],[-.28,.827],[.074,1.173],[.356,1.182],[.357,1.02],[.094,.931],[-.138,.446]],.292,n,{ry:-oy}).box(.46,.437,.72,t,{y:.657,z:.59,rx:.478}).box(.392,.301,.322,n,{y:.467,z:.836,rx:.478}).box(.474,.398,.11,`gold`,{y:.566,z:.812,rx:.478}).box(.11,.121,.464,`cream`,{y:.962,z:.618,rx:.478});for(let e of ay)i.cone(.109,.267,t,{x:e*.144,y:1.055,z:.39,rz:-e*.166},5).box(.089,.1,.098,`ink`,{x:e*.221,y:.915,z:.649}).box(.086,.59,.095,`woodDark`,{x:e*.235,y:.569,z:.554,rx:-.26});let a=new X().prism([[.117,-.169],[-.152,-.141],[-.44,-.906],[-.542,-.538],[-.46,.071],[-.244,.222],[.064,.14]],.225,n,{ry:-oy}),o=new X().part(`body`,r,{y:1.256}).part(`head`,i,{y:1.256,z:.375}).part(`tail`,a,{y:1.464,z:-.939});for(let e of ay)for(let r of[!0,!1]){let i=new X().cyl(.196,.122,.612,t,{y:-.612},6).cyl(.112,.087,.51,t,{y:-1.08},6).cyl(.109,.115,.173,`cream`,{y:-1.13},6).box(.246,.163,.326,n,{y:-1.256,z:.037});o.part(`leg`+(r?`F`:`B`)+(e>0?`L`:`R`),i,{x:e*.249,y:1.256,z:r?.602:-.645})}return o.finish(`warhorse`)}},Cy={...mv,...vv,...iy,...Sy},wy=(e,t)=>Cy[e](t),Ty=[`betel`,`pepper`,`textile`,`porcelain`,`gem`,`horse`],Ey=[`porter`,`weaver_hand`,`caravan_agent`],e2=[`hampi_bazaar`,`krishna_bazaar`,`pan_supari`,`moorish_quarter`,`vitthala_bazaar`,`soolai_bazaar`],t2=[...e2,`kamalapura`,`anegundi`],n2=[...e2.map((e,t)=>[e,e2[(t+1)%e2.length]]),[`pan_supari`,`kamalapura`],[`vitthala_bazaar`,`anegundi`]],r2={3:`toll`,4:`toll`,7:`ferry`},i2={hampi_bazaar:1,krishna_bazaar:3,soolai_bazaar:5,pan_supari:5,moorish_quarter:5,kamalapura:7,vitthala_bazaar:10,anegundi:11},a2={map:3,cart:4,hire:5,endow:5,stands:5,contracts:7,credit:10,auctions:10},o2=[1,5,10,18],s2=[{byDay:2,any:[[`worked`,1]]},{byDay:3,any:[[`bought`,2]]},{byDay:4,any:[[`sales`,1]]},{byDay:5,any:[[`worth`,140]]},{byDay:6,any:[[`worth`,200]]},{byDay:8,any:[[`hemakuta_hill`],[`deed`]]},{byDay:10,any:[[`pan_supari`]]},{byDay:11,any:[[`guild_hall`],[`helper`]]},{byDay:12,any:[[`worth`,400],[`maryada`,18]]},{byDay:14,any:[]},{byDay:17,any:[[`vitthala_bazaar`]]},{byDay:20,any:[[`import`],[`musical_hall`]]},{byDay:30,any:[[`worth`,1500]]},{byDay:42,any:[[`worth`,3e3]]},{byDay:54,any:[[`worth`,5e3]]},{byDay:66,any:[[`worth`,7500]]},{byDay:78,any:[[`worth`,10500]]},{byDay:85,any:[]},{byDay:99,any:[]},{byDay:999,any:[]}],c2={patron:{level:5,path:`council`,coin:-20,maryada:3,heat:0},hustler:{level:5,path:`shadow`,coin:35,maryada:0,heat:1},scribe:{level:10,path:`council`,coin:0,maryada:4,heat:0},letter:{level:10,path:`voyage`,coin:30,maryada:0,heat:0},nightmap:{level:10,path:`shadow`,coin:90,maryada:0,heat:2},waterworks:{level:14,path:`council`,coin:-80,maryada:8,heat:0},corner:{level:14,path:`shadow`,coin:140,maryada:0,heat:1},syndicate:{level:14,path:`voyage`,coin:60,maryada:3,heat:0},oath:{level:17,path:`council`,coin:-150,maryada:6,heat:-2},berth:{level:17,path:`voyage`,coin:-60,maryada:4,heat:0},nightking:{level:17,path:`shadow`,coin:300,maryada:0,heat:3},oxen:{level:17,path:`survivor`,coin:0,maryada:1,heat:0}},Z={betel:{level:1,base:5,weight:1,impact:.012,sigma:.06,spoil:.25,minMaryada:0},pepper:{level:1,base:12,weight:1,impact:.005,sigma:.05,spoil:0,minMaryada:0},textile:{level:3,base:30,weight:2,impact:.008,sigma:.05,spoil:0,minMaryada:0},porcelain:{level:10,base:75,weight:3,impact:.012,sigma:.06,spoil:0,minMaryada:0,importOnly:!0},gem:{level:5,base:420,weight:0,impact:.05,sigma:.09,spoil:0,minMaryada:20},horse:{level:10,base:800,weight:0,impact:.06,sigma:.07,spoil:0,minMaryada:30,importOnly:!0}},l2={porter:{id:`porter`,name:`Bazaar Porter`,hireCost:35,dailyWage:14,revMin:10,revMax:29,minLevel:5,minMaryada:0},weaver_hand:{id:`weaver_hand`,name:`Loom & Dye Hand`,hireCost:85,dailyWage:30,revMin:12,revMax:62,minLevel:5,minMaryada:10},caravan_agent:{id:`caravan_agent`,name:`Caravan Factor`,hireCost:190,dailyWage:58,revMin:10,revMax:138,minLevel:10,minMaryada:20}},u2={hampi_bazaar:{kind:`rent`,price:40,dues:8,take:18},krishna_bazaar:{kind:`rent`,price:60,dues:14,take:26},soolai_bazaar:{kind:`tender`,price:140,dues:6,take:24},pan_supari:{kind:`tender`,price:220,dues:10,take:34},moorish_quarter:{kind:`auction`,price:240,dues:0,take:27},vitthala_bazaar:{kind:`auction`,price:360,dues:0,take:38},kamalapura:{kind:`rent`,price:90,dues:16,take:30},anegundi:{kind:`auction`,price:420,dues:0,take:40}},d2={volume:{maryada:0,swing:{2:[.9,1.1],3:[1.1,1.3],feast:[1.4,1.6],4:[.7,.9]}},fair:{maryada:1,swing:{2:[.85,.95],3:[1,1.1],feast:[1.2,1.3],4:[.7,.8]}},luxury:{maryada:0,swing:{2:[.4,1.4],3:[.9,2.1],feast:[1.6,2.8],4:[.1,1]}}},f2=Object.keys(d2),p2={betel:[.96,.84,1.12,1.02,1.24,.98,.86,1.1],pepper:[.78,1.06,.98,1.04,1.38,.92,.82,1.12],textile:[.94,.8,1.02,1.05,1.34,.96,.84,1.1],porcelain:[1.14,1.12,1.36,1.22,.74,1.16,1.1,1.24],gem:[.98,1,1.08,1.06,1.32,.84,1.02,.86],horse:[1.14,1.12,1.36,1.18,.78,1.08,1.06,1.4]},m2=[{id:`backpack`,cap:20,horses:0,gems:1,price:0,upkeep:0,workBonus:0},{id:`handcart`,cap:60,horses:1,gems:3,price:160,upkeep:2,workBonus:8},{id:`oxcart`,cap:160,horses:4,gems:8,price:600,upkeep:6,workBonus:18}],h2={loft:{at:`hampi_bazaar`,level:1,deposit:0,rent:5,chest:0,maryada:0},canal:{at:`krishna_bazaar`,level:4,deposit:60,rent:9,chest:20,maryada:0},townhouse:{at:`soolai_bazaar`,level:7,deposit:160,rent:15,chest:45,maryada:1},haveli:{at:`pan_supari`,level:11,deposit:320,rent:24,chest:90,maryada:2}},g2=Object.keys(h2),_2={lamps:{at:[`hampi_bazaar`],coin:-10,watches:0,maryada:1},scribe:{at:[`hampi_bazaar`],coin:20,watches:1,maryada:1},sluice:{at:[`krishna_bazaar`,`pan_supari`],coin:22,watches:1,maryada:0},water:{at:[`krishna_bazaar`,`pan_supari`],coin:-20,watches:0,maryada:2},errand:{at:[`pan_supari`],coin:24,watches:1,maryada:1},groom:{at:[`pan_supari`],coin:26,watches:1,maryada:0},translate:{at:[`moorish_quarter`],coin:22,watches:1,maryada:1},guide:{at:[`vitthala_bazaar`],coin:26,watches:1,maryada:1}},v2=[`summer`,`monsoon`,`festival`,`harvest`],y2={summer:{ferry:1,all:{},local:{vitthala_bazaar:{pepper:1.12,porcelain:.9,horse:.9}}},monsoon:{ferry:2,all:{betel:.85,pepper:1.1,textile:1.1}},festival:{ferry:1,all:{},local:{pan_supari:{betel:1.2,pepper:1.2,textile:1.2,porcelain:1.2,gem:1.2,horse:1.2}},feast:!0},harvest:{ferry:.75,all:{betel:.9,textile:.9}}},Q={days:112,season:28,eraII:15,eraIII:85,watches:4,startCash:60,startMaryada:10,workWage:18,spread:.02,kappa:.22,horseFeed:10,tea:6,gemBulk:10,tollFlat:4,tollRate:.045,loanRate:.03,loanTerm:5,trustPer:15,nightBase:.3,nightMap:.15,nightHeat:.12,eventChance:.45,rumourTruth:.75,porterWage:18,nightPay:140,recoverAt:40,courtDay:84,seatWorth:58e3,seatMaryada:50,voyageFrom:85,voyageTo:98,voyageWorth:7500,voyageMaryada:30,ferryFlat:5,ferryRate:.02,tenderBids:[.75,1,1.3],tenderName:.5,tenderPledge:.15,rivalLow:.85,rivalHigh:1.45,auctionStep:.5,auctionRounds:3},b2=[{id:`monsoon_flood`,good:`betel`,at:`all`,shock:.45,eras:[1,2,3]},{id:`malabar_convoy`,good:`pepper`,at:[`hampi_bazaar`,`soolai_bazaar`],shock:-.35,eras:[1,2]},{id:`portuguese_galleon`,good:`horse`,at:[`vitthala_bazaar`,`moorish_quarter`],shock:-.35,eras:[1,2]},{id:`portuguese_pepper_bid`,good:`pepper`,at:[`vitthala_bazaar`],shock:.4,eras:[2,3]},{id:`deccan_skirmish`,good:`horse`,at:[`pan_supari`],shock:.4,eras:[1,2,3]},{id:`royal_preemption`,good:`horse`,at:`all`,shock:-.3,eras:[2,3]},{id:`ming_cargo_glut`,good:`porcelain`,at:[`vitthala_bazaar`],shock:-.35,eras:[2]},{id:`golconda_find`,good:`gem`,at:[`soolai_bazaar`],shock:-.35,eras:[2]},{id:`coromandel_cyclone`,good:`textile`,at:`all`,shock:.35,eras:[2,3]},{id:`flight_to_gems`,good:`gem`,at:`all`,shock:.3,eras:[3]}];function x2(e){e.rng=e.rng+0x6d2b79f5>>>0;let t=e.rng;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}var S2=e=>Math.sqrt(-2*Math.log(1-x2(e)))*Math.cos(2*Math.PI*x2(e)),C2=e=>Object.fromEntries(Ty.map(t=>[t,e(t)])),w2=e=>t2.indexOf(e),T2=e=>Math.max(0,Math.min(100,e));function E2(e){let t={version:7,rng:e>>>0,day:1,watches:Q.watches,at:`hampi_bazaar`,level:1,choices:[],seen:[`hampi_bazaar`],workedCount:0,boughtCount:0,soldCount:0,deeds:[],cash:Q.startCash,maryada:Q.startMaryada,heat:0,cart:0,gifts:0,defaults:0,destitute:!1,traded:!1,workers:[],stands:{},bids:[],auction:null,home:`loft`,chest:C2(()=>0),tip:null,inv:C2(()=>0),avgCost:C2(()=>0),profit:C2(()=>0),x:C2(()=>t2.map(()=>0)),loan:null,contract:null,board:null,rumour:null,insights:[],ending:null};for(let e of Ty)t.x[e]=t.x[e].map(()=>S2(t)*Z[e].sigma);return t.board=w6(t),t}var e4=e=>e<Q.eraII?1:e<Q.eraIII?2:3,t4=e=>o2.filter(t=>e.level>=t).length,n4=e=>v2[Math.min(v2.length-1,Math.floor((e-1)/Q.season))],r4=e=>y2[n4(e)].feast===!0;function i4(e,t,n=e.at){let r=w2(n);return Z[t].base*p2[t][r]*function(e,t,n){let r=y2[n4(e.day)],i=(r.all[t]??1)*(r.local?.[t2[n]]?.[t]??1);return e4(e.day)===3&&(i*=t===`gem`||t===`horse`?1.1:.92),i}(e,t,r)*Math.exp(e.x[t][r])}var a4=(e,t,n=e.at)=>Math.max(1,Math.ceil(i4(e,t,n)*(1+Q.spread))),o4=(e,t,n=e.at)=>Math.max(1,Math.floor(i4(e,t,n)*Math.exp(-Z[t].impact)*(1-Q.spread))),s4=e=>Ty.reduce((t,n)=>t+e.inv[n]*Z[n].weight,0),c4=e=>Ty.reduce((t,n)=>t+e.inv[n]*Z[n].base,0),l4=e=>Z[e].weight||Q.gemBulk,u4=e=>Ty.reduce((t,n)=>t+e.chest[n]*l4(n),0),d4=e=>Ty.reduce((t,n)=>t+e.chest[n]*Z[n].base,0),f4=e=>Math.round(e.cash+(c4(e)+d4(e))*.9+h2[e.home].deposit+m2[e.cart].price*.5-(e.loan?.owed??0)+t2.reduce((t,n)=>t+e6(e,n),0)),p4=(e,t)=>n2.findIndex(([n,r])=>n===e&&r===t||n===t&&r===e),m4=new Map(t2.map(e=>{let t=e2.indexOf(e),n=e2.length;return[e,[...t<0?[]:[e2[(t+1)%n],e2[(t+n-1)%n]],...n2.slice(n).flatMap(([t,n])=>t===e?[n]:n===e?[t]:[])]]})),h4=e=>m4.get(e);function g4(e,t){let n=new Map([[e,e]]),r=new Map([[e,0]]);for(let[i,a]of r)for(let o of h4(i))!n.has(o)&&t(o)&&(n.set(o,i===e?o:n.get(i)),r.set(o,a+1));return{via:n,hops:r}}var _4=new Map(t2.map(e=>[e,g4(e,()=>!0).hops])),v4=(e,t)=>_4.get(e).get(t),y4=(e,t)=>r2[p4(e,t)]??null,b4={3:`krishna_locked`,5:`city_locked`,7:`kamalapura_locked`,10:`vitthala_locked`,11:`anegundi_locked`},x4=(e,t)=>e.level>=i2[t]?null:b4[i2[t]],S4=(e,t)=>x4(e,n2[t][0])??x4(e,n2[t][1]),C4=e=>Math.ceil(Q.tollFlat+c4(e)*Q.tollRate*(1-e.maryada/250)),w4=e=>Math.ceil((Q.ferryFlat+c4(e)*Q.ferryRate)*y2[n4(e.day)].ferry),T4=e=>e.at===`vitthala_bazaar`?C4(e):e.at===`anegundi`?w4(e):0,E4=(e,t)=>e.level>=a2[t],e3=e=>Object.keys(c2).filter(t=>c2[t].level===e);function t3(e){let t=e3(e.level);return t.some(t=>e.choices.includes(t))?[]:t}function n3(e){let t={worth:f4(e),worked:e.workedCount,bought:e.boughtCount,sales:e.soldCount,maryada:e.maryada};return s2[e.level-1].any.map(([n,r=1])=>({id:n,need:r,have:n in t?t[n]:+!!e.seen.includes(n)}))}function r3(e){let t=e.choices.map(e=>c2[e].path).reverse(),n=e=>t.filter(t=>t===e).length;return t.reduce((e,t)=>n(t)>n(e)?t:e,t[0]??`survivor`)}var i3=e=>Math.min(.8,(e.choices.includes(`nightmap`)?Q.nightMap:Q.nightBase)+Q.nightHeat*e.heat);function a3(e,t){if(e.inv[t]>0&&o4(e,t)-e.avgCost[t]>=.5)return`sell`;let n=_3(e,t);return(n===null||n===`cash`||n===`capacity`)&&a4(e,t)<=Z[t].base*.92?`buy`:null}function o3(e,t){let n=JSON.parse(JSON.stringify(e)),r=0;for(;h6(n,{t:`buy`,good:t,qty:1})[0]?.t===`traded`&&n.cash>=T4(n);)r++;return r}var s3=new Map;function c3(e,t){let n=`${e.at}:${e.level}`,r=s3.get(n);return r||s3.set(n,r=g4(e.at,t=>!x4(e,t))),t!==e.at&&r.via.has(t)?{first:r.via.get(t),hops:r.hops.get(t)}:null}function l3(e){let t=e.contract;if(t&&e.inv[t.good]>=t.qty)return t.to;let n=t2.filter(t=>!x4(e,t)),r=t=>t===e.at?0:c3(e,t)?.hops??9,i=Ty.filter(t=>e.inv[t]>0).sort((t,n)=>e.inv[n]*Z[n].base-e.inv[t]*Z[t].base)[0],a=e.at,o=-1/0,s=(e,t)=>{t>o&&(o=t,a=e)};if(i)for(let t of n)s(t,Z[i].base*p2[i][w2(t)]/Math.max(1,e.avgCost[i])-.06*r(t));else for(let t of h3(e))for(let i of n)if(!(e.maryada<Z[t].minMaryada||Z[t].base*p2[t][w2(i)]*1.1>e.cash||Z[t].importOnly&&i!==`vitthala_bazaar`)&&(t!==`horse`||e.cart))for(let e of n)e!==i&&s(i,(p2[t][w2(e)]/p2[t][w2(i)]-1.05-Z[t].spoil/2)/(.5+r(i)+v4(i,e)));return a}var u3=e=>!E4(e,`credit`)||e.loan||e.defaults>=2?0:Math.floor(Math.max(100,f4(e))*(.5+e.maryada/100)),d3=e=>50*2**e.gifts,f3=e=>e.workers.reduce((e,t)=>e+l2[t].dailyWage,0),p3=e=>h2[e.home].rent+m2[e.cart].upkeep+e.inv.horse*Q.horseFeed,m3=e=>(e.at===`pan_supari`||e.at===`vitthala_bazaar`||e.at===`anegundi`?Q.workWage+4:Q.workWage)+m2[e.cart].workBonus,h3=e=>Ty.filter(t=>e.level>=Z[t].level);function g3(e,t){let n=m2[e.cart];return t===`horse`?e.inv.horse<n.horses:t===`gem`?e.inv.gem<n.gems:s4(e)+Z[t].weight<=n.cap}function _3(e,t){return e.level<Z[t].level?`level_locked`:Z[t].importOnly&&e.at!==`vitthala_bazaar`?`vitthala_only`:e.maryada<Z[t].minMaryada?`licence`:e.cash<a4(e,t)?`cash`:g3(e,t)?null:`capacity`}function v3(e,t){let n=l2[t];return e.level<n.minLevel?`level_locked`:e.workers.includes(t)?`already_hired`:e.maryada<n.minMaryada?`licence`:e.cash<n.hireCost?`cash`:null}function y3(e,t){let n=_2[t];return n.at.includes(e.at)?e.deeds.includes(t)?`deed_done`:e.watches<n.watches?`no_watches`:e.cash+n.coin<0?`cash`:null:`deed_away`}function b3(e,t){let n={cart:e.cart,inv:{...e.inv},chest:{...e.chest}};for(let e;(e=u4(n)-h2[t].chest)>0;){let t=t=>t===`gem`?-99:l4(t)<=e?-l4(t):l4(t),r=Ty.filter(e=>n.chest[e]>0&&g3(n,e)).sort((e,n)=>t(e)-t(n))[0];if(!r)return null;n.chest[r]--,n.inv[r]++}return{inv:n.inv,chest:n.chest}}function x3(e,t){let n=h2[t];return e.home===t?`home_owned`:e.level<n.level?`level_locked`:e.at===n.at?e.cash+h2[e.home].deposit<n.deposit?`cash`:b3(e,t)?null:`home_full`:`deed_away`}function S3(e){return e.at!==h2[e.home].at&&e.at!==`soolai_bazaar`?`deed_away`:h2[e.home].chest?null:`chest_none`}function C3(e){return e.at===`krishna_bazaar`?e.tip?`deed_done`:e.cash<Q.tea?`cash`:null:`deed_away`}function w3(e){let t={good:`pepper`,at:`hampi_bazaar`,price:0},n=0;for(let r of h3(e))if(!(!e.inv[r]&&(Z[r].importOnly||e.maryada<Z[r].minMaryada)))for(let i of t2){if(i===e.at||x4(e,i))continue;let a=o4(e,r,i),o=a/(e.inv[r]?Math.max(1,e.avgCost[r]):a4(e,r));o>n&&(n=o,t={good:r,at:i,price:a})}return t}var T3=e=>a2[u2[e].kind===`auction`?`auctions`:`stands`],E3=(e,t)=>e.level>=T3(t)&&!x4(e,t);function e6(e,t){let n=e.stands[t];return n?u2[t].kind===`rent`?n.paid:Math.floor(Math.min(n.paid,u2[t].price)/2):0}var t6=(e,t,n,r)=>{let[i,a]=d2[t].swing[n];return Math.round(u2[e].take*(i+r*(a-i)))},n6=(e,t)=>r4(e)?`feast`:t===1?2:t,r6=(e,t,n)=>[0,1].map(r=>t6(t,n,n6(e.day,t4(e)),r));function i6(e,t){let n=Math.floor(u2[t].price/2);for(let r=e.day;r<=Q.days;r++)n+=t6(t,`volume`,n6(r,r>=s2[o2[3]-2].byDay?4:t4(e)),.5)-u2[t].dues;return n}function a6(e,t){return E3(e,e.at)?e.stands[e.at]?`stand_owned`:e.bids.includes(e.at)?`stand_tried`:e.cash<t?`cash`:null:`level_locked`}var o6=e=>Q.tenderBids.map(t=>Math.round(u2[e].price*t)),s6=(e,t,n,r)=>Math.round(n+u2[t].price*(Q.tenderName*e.maryada/100+(r?Q.tenderPledge:0))),c6=e=>Math.round(u2[e].price*Q.auctionStep),l6=e=>!e.loan&&e.heat===0&&e.maryada>=Q.seatMaryada&&f4(e)>=Q.seatWorth,u6=e=>!e.loan&&e.maryada>=Q.voyageMaryada&&f4(e)>=Q.voyageWorth,d6=e=>e.day===Q.courtDay&&e.at===`pan_supari`&&l6(e),f6=e=>e.day>=Q.voyageFrom&&e.day<=Q.voyageTo&&e.at===`vitthala_bazaar`&&u6(e);function p6(e,t){let n=e.level;for(;e.level<s2.length;){let t=e.day>=s2[e.level-1].byDay,r=n3(e),i=!t3(e).length&&(r.length?r.some(e=>e.have>=e.need):e3(e.level).length>0);if(!t&&!(i&&e.level===n))break;e.level++}e.level>n&&(!e.board&&!e.contract&&E4(e,`contracts`)&&(e.board=w6(e)),t.push({t:`levelUp`,level:e.level}))}var m6=(e,t)=>{e.seen.includes(t)||e.seen.push(t)};function h6(e,t){let n=[],r=e=>(n.push({t:`refused`,reason:e}),n);if(e.ending)return r(`ended`);if(e.destitute&&![`porter`,`nightRun`,`endDay`,`fire`,`choose`,`visit`].includes(t.t))return r(`destitute`);let i=w2(e.at);switch(t.t){case`work`:{if(e.watches<1)return r(`no_watches`);let t=m3(e);e.watches--,e.cash+=t,e.workedCount++,v6(e,`time_for_money`,n),n.push({t:`worked`,wage:t});break}case`visit`:m6(e,t.id);break;case`choose`:{if(!t3(e).includes(t.id))return r(`choice`);let i=c2[t.id];if(e.cash+i.coin<0)return r(`cash`);e.cash+=i.coin,e.heat=Math.max(0,e.heat+i.heat),e.choices.push(t.id),y6(e,i.maryada,n),n.push({t:`chose`,id:t.id});break}case`deed`:{let i=y3(e,t.id);if(i)return r(i);let a=_2[t.id],o=e.maryada;e.cash+=a.coin,e.watches-=a.watches,e.workedCount+=a.watches,e.deeds.push(t.id),m6(e,`deed`),y6(e,a.maryada,n),n.push({t:`deed`,id:t.id,coin:a.coin,maryada:e.maryada-o});break}case`hire`:{let i=v3(e,t.worker);if(i)return r(i);e.cash-=l2[t.worker].hireCost,e.workers.push(t.worker),m6(e,`helper`),n.push({t:`hired`,worker:t.worker});break}case`fire`:{let i=e.workers.indexOf(t.worker);if(i===-1)return r(`not_hired`);e.workers.splice(i,1),n.push({t:`fired`,worker:t.worker});break}case`rentStand`:{let{kind:t,price:i}=u2[e.at],a=t===`rent`?a6(e,i):`stand`;if(a)return r(a);g6(e,i,!1,n);break}case`tender`:{let{kind:i,price:a}=u2[e.at],o=o6(e.at)[t.bid],s=i===`tender`?a6(e,o):`stand`;if(s)return r(s);let c=s6(e,e.at,o,t.pledge),l=[0,1].map(()=>Math.round(a*(Q.rivalLow+x2(e)*(Q.rivalHigh-Q.rivalLow)))),u=l.every(e=>c>=e);e.bids.push(e.at),n.push({t:`tender`,at:e.at,won:u,mine:c,rivals:l}),u&&g6(e,o,t.pledge,n),v6(e,`sealed_bid`,n);break}case`openAuction`:{let{kind:t,price:i}=u2[e.at],a=c6(e.at),o=t===`auction`?a6(e,i+a):`stand`;if(o)return r(o);e.bids.push(e.at),e.auction={at:e.at,high:i,cap:i+x2(e)*2*Q.auctionRounds*a},n.push({t:`ok`,what:`auction`});break}case`raise`:{let t=e.auction;if(t?.at!==e.at)return r(`stand`);let i=c6(t.at),a=t.high+i;if(e.cash<a)return r(`cash`);if(a+i<=t.cap){t.high=a+i,n.push({t:`outbid`,at:t.at});break}e.auction=null,a>i6(e,e.at)&&v6(e,`winners_curse`,n),g6(e,a,!1,n);break}case`walkAway`:if(!e.auction)return r(`stand`);n.push({t:`walkedAway`,at:e.auction.at}),e.auction=null,v6(e,`winners_curse`,n);break;case`pricing`:{let i=e.stands[t.at];if(!i)return r(`stand`);if(i.pledge&&t.mode!==`fair`)return r(`pledge`);i.mode=t.mode,n.push({t:`ok`,what:`pricing`});break}case`closeStand`:{if(!e.stands[t.at])return r(`stand`);let i=e6(e,t.at);e.cash+=i,delete e.stands[t.at],n.push({t:`stand`,at:t.at,open:!1,coin:i});break}case`rentHome`:{let i=x3(e,t.id);if(i)return r(i);let a=h2[e.home].deposit-h2[t.id].deposit;Object.assign(e,b3(e,t.id)),e.cash+=a,e.home=t.id,n.push({t:`home`,id:t.id,coin:a});break}case`stash`:case`unstash`:{let i=t.good,a=t.t===`stash`,o=S3(e)??(i===`horse`?`chest_horse`:null);if(o)return r(o);let[s,c]=a?[e.inv,e.chest]:[e.chest,e.inv],l=()=>a?u4(e)+l4(i)<=h2[e.home].chest:g3(e,i);if(!s[i])return r(`stock`);let u=0;for(;u<t.qty&&s[i]>0&&l();u++)s[i]--,c[i]++;if(!u)return r(a?`chest_full`:`capacity`);n.push({t:`stashed`,good:i,qty:u,to:a?`chest`:`cart`});break}case`tea`:{let t=C3(e);if(t)return r(t);e.cash-=Q.tea,e.tip=w3(e),n.push({t:`tip`,tip:e.tip});break}case`buy`:{let a=0,o=0;for(;a<t.qty&&!_3(e,t.good);a++){let n=a4(e,t.good);e.cash-=n,o+=n;let r=e.inv[t.good]+e.chest[t.good];e.avgCost[t.good]=(e.avgCost[t.good]*r+n)/(r+1),e.inv[t.good]++,e.x[t.good][i]+=Z[t.good].impact}if(!a)return r(_3(e,t.good)??`qty`);e.boughtCount+=a,Z[t.good].importOnly&&m6(e,`import`),n.push({t:`traded`,side:`buy`,good:t.good,qty:a,total:o,profit:0});break}case`sell`:{let a=0,o=0;for(;a<t.qty&&e.inv[t.good]>0;a++){let n=o4(e,t.good);e.cash+=n,o+=n,e.inv[t.good]--,e.x[t.good][i]-=Z[t.good].impact}if(!a)return r(`stock`);let s=Math.round(o-a*e.avgCost[t.good]);b6(e,t.good,s,n),n.push({t:`traded`,side:`sell`,good:t.good,qty:a,total:o,profit:s});break}case`travel`:{let i=x4(e,t.to);if(i)return r(i);if(p4(e.at,t.to)<0)return r(`not_adjacent`);if(e.watches<1)return r(`no_watches`);let a=0,o=y4(e.at,t.to);if(o){if(t.night){if(x2(e)<i3(e)){if(S6(e,n),e.ending)return n}else e.heat++}else{if(a=o===`toll`?C4(e):w4(e),e.cash<a)return f4(e)>0&&v6(e,`liquidity_vs_solvency`,n),r(o===`toll`?`toll`:`fare`);e.cash-=a}}e.watches--,e.at=t.to,e.auction=null,m6(e,t.to),n.push({t:`moved`,to:t.to,toll:a});break}case`borrow`:{if(!E4(e,`credit`))return r(`level_locked`);let i=Math.min(Math.floor(t.amount),u3(e));if(i<20)return r(`credit`);e.cash+=i,e.loan={day:e.day,principal:i,owed:i,dueDay:e.day+Q.loanTerm},n.push({t:`ok`,what:`borrowed`});break}case`repay`:if(!e.loan||e.cash<e.loan.owed)return r(`cash`);x6(e,n);break;case`upgradeCart`:{if(!E4(e,`cart`))return r(`level_locked`);let t=m2[e.cart+1];if(!t)return r(`max`);if(e.cash<t.price)return r(`cash`);e.cash-=t.price,e.cart++,m6(e,`helper`),n.push({t:`ok`,what:t.id});break}case`endow`:{if(!E4(e,`endow`))return r(`level_locked`);let t=d3(e);if(e.cash<t)return r(`cash`);e.cash-=t,e.gifts++,y6(e,6,n),n.push({t:`ok`,what:`endowed`});break}case`acceptContract`:if(!E4(e,`contracts`))return r(`level_locked`);if(!e.board||e.contract)return r(`contract`);e.contract=e.board,e.board=null,n.push({t:`ok`,what:`contract`});break;case`deliverContract`:{let t=e.contract;if(!t||t.to!==e.at||e.inv[t.good]<t.qty)return r(`contract`);e.inv[t.good]-=t.qty,e.cash+=t.reward,e.contract=null,b6(e,t.good,Math.round(t.reward-t.qty*e.avgCost[t.good]),n),y6(e,5,n),n.push({t:`ok`,what:`delivered`});break}case`porter`:if(!e.destitute||e.watches<1)return r(`porter`);e.cash+=Q.porterWage,e.watches=0,n.push({t:`ok`,what:`porter`});break;case`nightRun`:if(!e.destitute||e.watches<1)return r(`nightRun`);e.watches=0,x2(e)<Math.min(.8,.45+.12*e.heat)?_6(e,`banished`,n):(e.heat+=2,e.cash+=Q.nightPay,e.destitute=!1,n.push({t:`ok`,what:`nightRun`}));break;case`acceptSeat`:if(!d6(e))return r(`seat`);_6(e,`council`,n);break;case`acceptVoyage`:if(!f6(e))return r(`voyage`);_6(e,`vesuvius`,n);break;case`endDay`:T6(e,n)}return e.ending||p6(e,n),n}function g6(e,t,n,r){e.cash-=t,e.stands[e.at]=n?{mode:`fair`,paid:t,pledge:n}:{mode:`volume`,paid:t},m6(e,`helper`),r.push({t:`stand`,at:e.at,open:!0,coin:-t})}function _6(e,t,n){e.ending=t,n.push({t:`ending`,id:t})}function v6(e,t,n){e.insights.includes(t)||(e.insights.push(t),n.push({t:`insight`,id:t}))}function y6(e,t,n){let r=e.maryada;e.maryada=T2(e.maryada+t),r<Z.gem.minMaryada&&e.maryada>=Z.gem.minMaryada&&v6(e,`social_capital`,n)}function b6(e,t,n,r){e.profit[t]+=n,n>0&&(e.traded=!0,e.soldCount++,v6(e,`spatial_arbitrage`,r)),Ty.filter(t=>e.profit[t]>0).length>=3&&v6(e,`comparative_advantage`,r)}function x6(e,t){let n=e.loan;e.cash-=n.owed,e.loan=null,y6(e,Math.min(6,Math.floor((n.owed-n.principal)/Q.trustPer)),t),t.push({t:`ok`,what:`repaid`})}function S6(e,t){let n=Math.max(60,Math.ceil(c4(e)*.5));for(let t of Ty)e.inv[t]=0;e.maryada=T2(e.maryada-20),e.heat+=2,t.push({t:`caught`,fine:n}),e.cash<n?_6(e,`banished`,t):e.cash-=n}function C6(e,t,n){for(let n of[e.inv,e.chest])for(let r of[...Ty].sort((e,t)=>Z[t].base-Z[e].base))for(;n[r]>0&&e.cash<t;)n[r]--,e.cash+=Math.floor(Z[r].base*.7);if(e.cash<t&&e.home!==`loft`){let t=h2[e.home].deposit;e.cash+=t,e.home=`loft`,n.push({t:`home`,id:`loft`,coin:t})}for(let n of t2)e.stands[n]&&e.cash<t&&(e.cash+=e6(e,n),delete e.stands[n]);for(;e.cart>0&&e.cash<t;)e.cash+=Math.floor(m2[e.cart].price*.5),e.cart--}function w6(e){let t=t2.filter(t=>t!==e.at&&!x4(e,t));if(!t.length)return null;let n=Ty.filter(t=>e.maryada>=Z[t].minMaryada&&(!Z[t].importOnly||!x4(e,`vitthala_bazaar`))&&(t!==`horse`||e.cart>0)),r=n[Math.floor(x2(e)*n.length)]??`pepper`,i=t[Math.floor(x2(e)*t.length)],a=m2[e.cart],o=r===`horse`?Math.max(1,a.horses>>1):r===`gem`?Math.min(2,a.gems):Math.max(2,Math.floor(a.cap*.5/Z[r].weight));return{good:r,qty:o,to:i,byDay:e.day+3,reward:Math.round(o*Z[r].base*p2[r][w2(i)]*1.15)}}function T6(e,t){let n=[],r=e4(e.day),i=r===2?1.12:r===3?.85:1;for(let t of[...e.workers]){let r=l2[t],a=Math.round((r.revMin+x2(e)*(r.revMax-r.revMin))*i),o=a-r.dailyWage;e.cash+=o,n.push({worker:t,revenue:a,wage:r.dailyWage,net:o})}let a=[],o=h2[e.home].maryada+ +!!e.traded;for(let n of t2){let r=e.stands[n];if(!r)continue;let{kind:i,dues:s}=u2[n],c=t6(n,r.mode,n6(e.day,t4(e)),x2(e)),l=c-s;e.cash+=l,o+=d2[r.mode].maryada,a.push({at:n,take:c,dues:s,net:l}),(i===`rent`||l<0)&&v6(e,`fixed_overhead`,t)}let s=n.some(e=>e.net<0);s&&v6(e,`employer_risk`,t);let c=e.workers.length>0&&e.cash<p3(e)+(s?f3(e):0);c&&(e.workers=[],e.maryada=T2(e.maryada-10),v6(e,`liquidity_vs_solvency`,t));let l=p3(e);e.cash<l&&f4(e)>0&&v6(e,`liquidity_vs_solvency`,t),e.cash-=l;let u={};for(let n of Ty){let r=0;if(Z[n].spoil)for(let t=0;t<e.inv[n];t++)x2(e)<Z[n].spoil&&r++;r&&(e.inv[n]-=r,u[n]=r,v6(e,`carrying_cost`,t))}if(t.push({t:`dayEnded`,costs:l,spoiled:u,payroll:n,stands:a,walkout:c}),o&&y6(e,o,t),e.loan&&(e.day<e.loan.dueDay&&(e.loan.owed=Math.ceil(e.loan.owed*(1+Q.loanRate))),e.day-e.loan.day>=3&&v6(e,`leverage_spiral`,t),e.day>=e.loan.dueDay)){if(e.cash>=e.loan.owed)x6(e,t);else{C6(e,e.loan.owed,t);let n=e.cash<e.loan.owed;e.cash=n?0:e.cash-e.loan.owed,e.loan=null,e.defaults++,e.maryada=T2(e.maryada-25),n&&(e.destitute=!0),t.push({t:`defaulted`})}}if(e.cash<0&&(C6(e,0,t),e.cash<0&&(e.cash=0,e.destitute=!0)),e.contract&&e.day>=e.contract.byDay&&(e.contract=null,e.maryada=T2(e.maryada-8)),e.destitute&&e.cash+c4(e)>=Q.recoverAt&&(e.destitute=!1),e.destitute){for(let n of e.workers.splice(0))t.push({t:`fired`,worker:n});e.stands={},t.push({t:`destitute`})}if(e.day>=Q.days)return _6(e,`chandragiri`,t);e.day++,e.watches=Q.watches,e.traded=!1,e.deeds=[],e.bids=[],e.auction=null,e.tip=null,e.heat>0&&e.day%3==0&&e.heat--;for(let t of Ty)e.x[t]=e.x[t].map(n=>n*(1-Q.kappa)+S2(e)*Z[t].sigma);if(e.rumour){let{event:n,willHappen:r}=e.rumour,i=b2.find(e=>e.id===n);r?(t2.forEach((t,n)=>{(i.at===`all`||i.at.includes(t))&&(e.x[i.good][n]+=i.shock)}),n===`royal_preemption`&&v6(e,`monopoly_preemption`,t)):v6(e,`asymmetric_information`,t),t.push({t:`news`,event:n,happened:r}),e.rumour=null}if(E4(e,`hire`)&&x2(e)<Q.eventChance){let n=b2.filter(t=>t.eras.includes(e4(e.day)));e.rumour={event:n[Math.floor(x2(e)*n.length)].id,willHappen:x2(e)<Q.rumourTruth},t.push({t:`rumour`,event:e.rumour.event})}e.day%2!=0&&e.board||(e.board=w6(e))}var E6={imperial:{bpm:72,scale:[0,2,4,6,7,9,11],style:`imperial`,form:`ABCD`,reed:`aABD`,horn:`aAD`,arp:[1,3,5,8,5,3,4,5,1,5,7,8,6,5,3,2],bass:[0,2,7,7,4,9,7,0,7,2,4,0,0,9,7,0],alap:[`1--- ---- 2-3- 2---`,`3-4- 5--- ---- ----`],veena:[`1--- --3- 5--- ----`,`6--- 5-4- 5--- ----`,`5--- 6-7- 8--- ----`,`7-6- 5-4- 3--- 2---`,`3--- 4-5- 6--- 7---`,`8--- --7- 6-5- 4---`,`5--- 4-3- 2--- 3---`,`2-3- 2--- 1--- ----`,`5-4- 3-4- 5--- ....`,`6-5- 4-3- 4--- ....`,`3-4- 5-6- 7--- 6-5-`,`4-5- 3-2- 1--- ..55`,`8--- --9- 8--- 7---`,`6-7- 8-9- 8--- ----`,`9-8- 7-6- 5-6- 7---`,`8--- 5-3- 1--- ----`],flute:{8:`.... .... 8--- 7-6-`,9:`.... .... 7-6- 5---`,10:`.... .... 9--- 8-7-`,11:`.... 5-4- 3-2- 1---`}},market:{bpm:112,scale:[0,2,4,7,9],style:`bazaar`,form:`ABCABD`,reed:`D`,horn:`D`,arp:[1,4,3,6,1,4,5,4,2,4,3,6,4,3,2,1],bass:[0,7,9,7,4,7,2,0,9,0,7,2,0,9,7,0],alap:[`1-3- 4--- 5-4- 3---`],veena:[`3-4- 6-5- 4-3- 2-3-`,`4--- 3-2- 1--- ..23`,`3-4- 6-7- 6-5- 4-3-`,`5-4- 3-2- 1--- ..34`,`6--7 8-7- 6-5- 4-5-`,`6-5- 4-3- 2--- ..34`,`3-4- 6-5- 4-3- 2-3-`,`4-3- 2-3- 1--- ....`,`1--- 3-4- 5--- 4---`,`6--- 5-4- 3--- ....`,`4-5- 6-5- 4-3- 2---`,`3--- 2-1- 2--- ..23`,`6-7- 8--- 7-6- 5-6-`,`7--- 6-5- 6--- ..56`,`8-7- 6-5- 4-5- 6-5-`,`4-3- 2-3- 1--- ....`],flute:{1:`.... .... 6-5- 4-3-`,3:`.... .... 6-5- 4---`,4:`6--- 8-7- 6--- 5-4-`,5:`6-7- 8-6- 5--- ....`,7:`.... 6-5- 4-3- 1---`,8:`8--- ---- 7-6- 5---`,9:`.... .... 6-7- 8---`,10:`.... 8-7- 6--- 5---`,13:`.... .... 8--- 7---`,15:`.... 6-5- 4-3- 1---`}},exchange:{bpm:116,scale:[0,1,4,5,7,8,11],style:`silkroad`,form:`ABCABD`,reed:`D`,horn:`D`,arp:[1,5,3,5,1,5,6,5,1,4,3,2,1,5,4,3],bass:[0,0,7,5,8,7,1,0,7,0,0,1,0,8,5,0],alap:[`1-2- 3--- 4-3- 2---`],veena:[`1-3- 4-5- 6-5- 4-3-`,`4-3- 2-1- 5--- ..34`,`5-6- 7-8- 6-5- 4-3-`,`2-3- 4-2- 1--- ..34`,`8--- 7-8- 6-5- 6-5-`,`4-5- 6-4- 3-2- 1---`,`1-3- 4-5- 6-5- 4-3-`,`4-3- 2-3- 1--- ....`,`5--- 6-5- 4-3- 4---`,`3-4- 5--- 4-3- 2---`,`1-2- 3-4- 5-6- 5---`,`4-3- 2-3- 2--- ..23`,`8-9- 8-7- 8--- 5---`,`6-7- 8-7- 6-5- 4---`,`5-6- 5-4- 3-4- 5-3-`,`4-3- 2-1- 1--- ....`],flute:{1:`.... .... 8-7- 6-5-`,4:`8--- 9-8- 7-6- 5---`,5:`6-5- 4-3- 2-3- 4---`,7:`.... 5-4- 3-2- 1---`,8:`8--- ---- 7-8- 9---`,10:`8-7- 6-5- 8--- 7---`,13:`.... .... 8-7- 6---`,15:`.... 5-4- 3-2- 1---`}},salon:{bpm:96,scale:[0,2,4,7,11],style:`salon`,form:`ABCD`,reed:`D`,horn:``,arp:[1,2,3,4,5,4,3,2,1,3,4,6,5,4,3,2],bass:[0,7,0,7,4,7,2,0,7,0,7,2,4,7,7,0],alap:[`1-2- 3-4- 6--- 5---`],veena:[`1-2- 3-4- 5-4- 3-2-`,`3-4- 5-6- 4--- ....`,`6-5- 4-3- 4-3- 2-1-`,`2-3- 4-2- 1--- ..23`,`4-5- 6-7- 6-5- 4-3-`,`5-4- 3-2- 4--- ..34`,`1-2- 3-4- 6-5- 4-3-`,`4-3- 2-3- 1--- ....`,`4--- 5-6- 5-4- 3---`,`2-3- 4--- 3-2- 1---`,`3-4- 5-4- 6--- 5-4-`,`3-2- 3--- 2--- ..45`,`6--- 7-8- 7-6- 5-4-`,`5-6- 5-4- 3--- ..34`,`4-5- 6-5- 4-3- 2-3-`,`2--- 3-2- 1--- ....`],flute:{1:`.... .... 6-5- 4-3-`,3:`.... .... 4-5- 6---`,4:`6--- 7-6- 5--- 4---`,5:`6-5- 4-3- 2--- ....`,7:`.... 5-4- 3-2- 1---`,8:`.... .... 8-7- 6---`,10:`.... .... 8--- 7-6-`,12:`8--- ---- 9-8- 7---`,15:`.... 5-4- 3-2- 1---`}},canal:{bpm:102,scale:[0,2,4,5,7,8,10],style:`salon`,form:`ABCD`,reed:`D`,horn:``,arp:[1,3,5,3,2,4,6,4,3,5,7,5,4,3,2,1],bass:[0,5,7,0,8,7,5,0,5,0,8,7,0,5,7,0],alap:[`5--- 6-7- 6--- 5---`],veena:[`1--- ---- 3-4- 5---`,`4--- 3-2- 1--- ....`,`3--- 4-5- 6--- 5---`,`4-3- 2--- 1--- ....`,`5--- 6-7- 8--- ....`,`7-6- 5--- 4--- ....`,`3-4- 5--- 6-5- 4---`,`3--- 2--- 1--- ....`,`4--- .... 3--- ....`,`2--- .... 1--- ....`,`6--- 5-4- 3--- ....`,`4-5- 6--- 5--- ....`,`8--- 7-6- 5--- 6-7-`,`8-7- 6-5- 4--- 3---`,`5--- 6-5- 4-3- 2---`,`3-2- 1--- ---- ....`],flute:{0:`3-4- 5--- ---- 4-3-`,1:`.... 5-6- 7--- 6-5-`,2:`8--- 7-6- 5--- ....`,3:`.... 4-3- 2--- 1---`,4:`.... .... 8--- 7-6-`,5:`5--- 4-3- 2--- 3-4-`,7:`.... 5-6- 7--- 8---`,8:`8--- 7-6- 5--- 4-3-`,9:`5--- 4-3- 2--- 1---`,10:`.... 5-6- 7--- 6-5-`,11:`8--- ---- 7-6- 5---`,13:`.... .... 5--- 4-3-`,15:`.... 4-3- 2--- 1---`}},vitthala:{bpm:108,scale:[0,2,4,5,7,9,11],style:`bazaar`,form:`ABCAD`,reed:`BD`,horn:`D`,arp:[1,3,5,6,8,7,6,5,4,3,2,1,3,5,3,2],bass:[0,7,9,0,7,9,7,0,4,7,9,7,0,9,7,0],alap:[`1-23 5-6- 8--- 7-6-`],veena:[`1-23 5--- 5-6- 8---`,`8-76 5-4- 3--- ..23`,`5-56 8-9- 8-7- 6-5-`,`4-3- 2-3- 1--- ..23`,`5--- 6-8- 9--- 8-7-`,`6-5- 4-3- 5--- ..56`,`8-76 5-6- 8--- 7-6-`,`5-4- 3-2- 1--- ....`,`3--- 5--- .... 3-5-`,`6--- 8--- .... 6-8-`,`9-8- 7-6- 5-4- 3---`,`2-3- 5-6- 5--- ..56`,`8-98 7-6- 5-6- 8---`,`9--- 8-7- 6-5- 4-3-`,`1-23 5-68 7-6- 5---`,`4-3- 2-3- 1--- ....`],flute:{1:`.... .... 5-6- 8---`,3:`.... 5-4- 3-2- 1---`,5:`8--- 7-6- 5--- ....`,8:`.... 3-5- 6--- 5-4-`,9:`.... 5-6- 8--- 7-6-`,10:`5--- 4-3- 2--- 1---`,13:`.... .... 8-7- 6---`,15:`.... 5-4- 3-2- 1---`}},pillars:{bpm:88,scale:[0,2,4,5,7,9,11],style:`nocturne`,form:`ABCD`,reed:``,horn:``,arp:[1,2,3,4,5,6,7,8,8,7,6,5,4,3,2,1],bass:[0,7,5,0,4,9,7,0,5,0,7,0,0,9,7,0],alap:[`1--- 3--- 5--- 8---`],veena:[`1--- .... 5--- ....`,`3--- .... 7-6- 5---`,`4--- 5-6- .... 4-3-`,`2--- .... 1--- ....`,`3-4- 5--- 6--- 7---`,`8--- .... 7-6- 5---`,`5-4- 3-4- 5--- ....`,`3--- 2--- 1--- ....`,`.... 4-3- .... 2-1-`,`.... 3-4- .... 5-6-`,`.... 7-8- .... 9-8-`,`7-6- 5-4- 3--- ....`,`8--- ---- 7--- 6---`,`5--- 6-7- 8--- ....`,`8-7- 6-5- 4-3- 2---`,`1--- 5--- 1--- ----`],flute:{}},dusk:{bpm:78,scale:[0,2,3,7,9],style:`nocturne`,form:`ABCD`,reed:``,horn:``,arp:[1,4,3,4,6,4,3,2,1,4,5,4,3,2,1,4],bass:[0,0,3,7,9,7,3,0,0,7,9,0,9,7,3,0],alap:[`3--- 2--- 4-3- 2---`],veena:[`1--- 3-4- 5--- 4-3-`,`2--- 3-2- 1--- ....`,`1--- 3-4- 6--- 5-4-`,`3--- 2-1- 1--- ....`,`4--- 5-6- 5--- 4-3-`,`4-3- 2--- 3--- 2---`,`1--- 3-4- 5-4- 3-2-`,`2--- 1--- 1--- ....`,`3--- 2-1- 2--- ....`,`4--- 3-2- 3--- ....`,`5--- 6-5- 4--- 3-2-`,`3--- 2--- 1--- ....`,`6--- 5-4- 5--- 4---`,`3-4- 5--- 4--- ....`,`4--- 3-2- 3--- 2-1-`,`2--- 1--- ---- ....`],flute:{0:`.... .... 6--- 5-4-`,1:`3--- 4-3- 2--- ....`,2:`.... .... 7-6- 5---`,3:`4-3- 2--- 1--- ....`,4:`6--- 7-6- 5--- 4---`,5:`5-4- 3--- 2--- ....`,7:`.... 4-3- 2--- 1---`,8:`.... .... 8--- 7-6-`,9:`.... .... 7-6- 5---`,10:`8--- 7-6- 5--- 4---`,12:`8--- ---- 7-8- 7-6-`,13:`.... .... 6-5- 4---`,14:`6--- 5-4- 5--- 4---`,15:`.... 4-3- 2--- 1---`}}},eb=[{id:`market`,title:`Morning Trade`,raga:`Mohanam`,place:`Hampi Bazaar`},{id:`canal`,title:`Water in the Furrows`,raga:`Charukesi`,place:`Krishna Canal Farms`},{id:`imperial`,title:`Royal Procession`,raga:`Kalyani`,place:`Royal Centre`},{id:`exchange`,title:`Caravan Dance`,raga:`Mayamalavagowla`,place:`Moorish Quarter`},{id:`vitthala`,title:`River Festival`,raga:`Bilahari`,place:`Vitthala International Bazaar`},{id:`salon`,title:`Silk and Song`,raga:`Hamsadhwani`,place:`Soolai Bazaar`},{id:`pillars`,title:`Seven Stones`,raga:`Shankarabharanam`,place:`Musical Pillars Hall`},{id:`dusk`,title:`Last Watch`,raga:`Shivaranjani`,place:`Pampapura at dusk`}];function tb({mode:e,district:t,watches:n,era:r,ending:i,pinnedCue:a}){return e===`title`||i===`council`?`imperial`:a&&Object.hasOwn(E6,a)?a:n<=1||r===3?`dusk`:t===`pan_supari`?`imperial`:t===`krishna_bazaar`||t===`anegundi`?`canal`:t===`vitthala_bazaar`?`vitthala`:t===`moorish_quarter`?`exchange`:t===`soolai_bazaar`?`salon`:`market`}function nb(e,t,n){let{reed:r,horn:i,style:a}=E6[e],o=a===`imperial`?3:n,s=[];return o>=1&&r.includes(t)&&s.push(`reed`),o>=2&&t!==`a`&&a!==`nocturne`&&s.push(`bheri`),o>=3&&i.includes(t)&&s.push(`horn`),s}var rb={stageUp:[[`bheri`,0,0,1,.26],[`horn`,0,-12,.36,.07],[`horn`,.36,-5,.3,.07],[`bheri`,.66,0,1,.3],[`horn`,.66,0,1.5,.08],[`reed`,.7,7,.22,.07],[`reed`,.92,11,.22,.07],[`reed`,1.14,12,1.2,.08],[`bell`,1.14,12,1,.04]],gateCross:[[`bheri`,0,0,1,.3],[`horn`,.04,-5,.3,.1],[`horn`,.34,0,.9,.11],[`bheri`,.34,0,1,.24],[`reed`,.38,7,.2,.08],[`reed`,.58,12,.9,.09],[`bell`,.58,12,1,.05]],barLift:[[`bheri`,0,0,.8,.2],[`horn`,.05,-12,.28,.1],[`horn`,.33,-5,.28,.1],[`horn`,.61,0,.8,.11]],endingGood:[[`bheri`,0,0,1,.28],[`horn`,0,-12,.7,.07],[`horn`,.7,-5,.5,.07],[`bheri`,1.2,0,1,.3],[`horn`,1.2,0,2.8,.08],[`horn`,1.2,-5,2.8,.05],[`reed`,1.3,4,.3,.07],[`reed`,1.6,6,.3,.07],[`reed`,1.9,7,.3,.07],[`reed`,2.2,11,.4,.08],[`reed`,2.6,12,1.9,.09],[`bell`,2.6,12,1,.05],[`bheri`,2.6,0,1,.3],[`bheri`,3.4,0,1,.16]],endingBad:[[`bheri`,0,0,1,.24],[`reed`,.1,7,1,.06],[`reed`,1.1,3,.8,.06],[`bheri`,1.5,0,1,.18],[`reed`,1.9,2,.8,.055],[`reed`,2.7,0,1.7,.05],[`bheri`,3,0,1,.12]]},ib=293.6648,ab=[[820,1.1,.9],[1550,3.8,1.35],[2900,5,.52]],ob=[0,1,.82,.62,.5,.4,.2,.24,.12,.1,.06],sb=Float32Array.from({length:64},(e,t)=>{let n=t/63;return 19*(1-Math.cos(n*Math.PI*8))*Math.sin(n*Math.PI)});function cb(e,t){let n=e.replaceAll(` `,``),r=Number(n[t])-1;if(!(r>=0))return null;let i=1;for(;n[t+i]===`-`;)i++;let a=n.slice(0,t).replace(/-+$/,``).at(-1),o=Number(a)-1;return{degree:r,length:i,prev:i>=2&&o>=0&&Math.abs(o-r)<=2?o:r}}function lb(e){let t=Math.floor(e.sampleRate*2.1),n=e.createBuffer(2,t,e.sampleRate);for(let r=0;r<2;r++){let i=n.getChannelData(r),a=0;for(let n=0;n<t;n++){let t=n/e.sampleRate,r=Math.exp(-t*2.5),o=Math.random()*2-1;a=a*.68+o*.32,i[n]=a*r*.5}for(let[n,a]of[[19,.28],[34,.2],[53,.14]]){let o=Math.floor((n+r*4)/1e3*e.sampleRate);o<t&&(i[o]=(i[o]??0)+a)}}return n}var ub=class{ctx;dryBus;reverb;bed;duckUntil=0;ensemble;noiseBuf;stringWave;cue=`imperial`;requested=`imperial`;tier=0;requestedTier=0;night=!1;step=-16*E6.imperial.alap.length;droneStep=0;nextTime=0;timer;constructor(e,t){this.ctx=e;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=14,n.ratio.value=3,n.attack.value=.015,n.release.value=.22;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=6200,r.Q.value=.5,this.dryBus=this.gain(.88,r),this.reverb=e.createConvolver(),this.reverb.buffer=lb(e),this.reverb.connect(this.gain(.34,r)),r.connect(n).connect(t),this.bed=this.gain(1,this.dryBus),this.bed.connect(this.reverb),this.ensemble=this.gain(1,this.bed),this.stringWave=e.createPeriodicWave(new Float32Array(ob.length),new Float32Array(ob)),this.noiseBuf=e.createBuffer(1,Math.ceil(e.sampleRate*.25),e.sampleRate);let i=this.noiseBuf.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}updateContext(e){this.requested=tb(e),this.requestedTier=e.tier,this.night=e.watches===0||e.era===3}start(){this.timer===void 0&&(this.schedule(),this.timer=setInterval(()=>this.schedule(),25))}stop(){clearInterval(this.timer),this.timer=void 0}stinger(e){let t=this.ctx.currentTime+.03,n=rb[e],r=Math.max(...n.map(([,e,,t])=>e+t)),i=this.bed.gain;this.duckUntil=Math.max(this.duckUntil,t+r*.8),i.cancelScheduledValues(t),i.setTargetAtTime(.22,t,.06),i.setTargetAtTime(1,this.duckUntil,.5);let a=this.gain(1,this.dryBus);a.connect(this.reverb);for(let[e,r,i,o,s]of n){let n=ib*2**(i/12);e===`reed`?this.playReed(t+r,n,o,s,n,a):e===`horn`?this.playHorn(t+r,n,o,s,a):e===`bell`?this.playBell(t+r,n,s,a):this.playBheri(t+r,s,a)}}schedule(){let e=this.ctx.currentTime;for(this.nextTime<e+.01&&(e-this.nextTime>2&&(this.droneStep=0),this.nextTime=e+.03);this.nextTime<e+.18;)this.nextTime+=this.playSlot(this.nextTime)}playSlot(e){this.cue!==this.requested&&this.step%4==0&&(this.ensemble.gain.setTargetAtTime(1e-4,e,.14),this.ensemble=this.gain(1e-4,this.bed),this.ensemble.gain.setTargetAtTime(1,e,.12),this.cue=this.requested,this.step=-16*E6[this.cue].alap.length),this.step%16==0&&(this.tier=this.requestedTier);let t=E6[this.cue],n=(this.step%16+16)%16,r=Math.floor(this.step/16)+t.alap.length,i=this.step<0,a=i?`a`:t.form[this.step>>6],o=this.step>>4&3,s=i?0:`ABCD`.indexOf(a)*4+o,c=30/t.bpm*(i?1.15+.45*(n/15)**2:1),l=nb(this.cue,a,this.tier);if(this.droneStep%4==0&&this.playTanpura(e,c*14,this.droneStep),this.droneStep=(this.droneStep+1)%16,this.playLead(t,i?t.alap[r]:t.veena[s],n,c,e,l.includes(`reed`)),l.includes(`horn`)&&(i?r:o)===0&&this.playHornCall(n,c,e),i)t.style===`imperial`&&r===0&&n===0&&this.playBheri(e,.24),t.style===`imperial`&&this.step>=-4&&this.playRoll(n,c,e);else{this.playBass(t,s,n,c,e),this.playSantoorArp(t,a,n,c,e);let r=t.flute[s];if(r&&this.playFluteLine(t,r,n,c,e),this.playPercussion(t,o,n,e),l.includes(`bheri`)){if(t.style===`imperial`){let t={0:.24,6:.1,8:.18,14:.12}[n];t&&this.playBheri(e,t)}else n===0&&o%2==0&&this.playBheri(e,.17);o===3&&n>=12&&(t.style===`imperial`||this.tier===3)&&this.playRoll(n,c,e)}}return this.step++,this.step>=t.form.length*64&&(this.step=0),c}gain(e,t){let n=this.ctx.createGain();return n.gain.value=e,n.connect(t),n}panned(e){let t=this.ctx.createStereoPanner();return t.pan.value=e,t.connect(this.ensemble),t}degreeHz(e,t,n=0){return ib*2**(Math.floor(t/e.length)+n+e[(t%e.length+e.length)%e.length]/12)}bend(e,t,n,r,i){e.frequency.setValueAtTime(r,t),r!==n&&e.frequency.exponentialRampToValueAtTime(n,t+Math.min(.1,i*.3)),i>=.8&&e.detune.setValueCurveAtTime(sb,t+i*.3,Math.min(1.1,i*.6))}playPluck(e,t,n,r,i,a,o,s=t,c=!1){let l=this.panned(i),u=this.gain(1e-4,l);u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(r,e+.008),u.gain.exponentialRampToValueAtTime(r*.36,e+Math.min(.24,n*.45)),u.gain.exponentialRampToValueAtTime(1e-4,e+n);let d=this.ctx.createBiquadFilter();d.type=`lowpass`,d.Q.value=c?1.8:1.2,d.frequency.setValueAtTime(a,e),d.frequency.exponentialRampToValueAtTime(Math.max(180,o),e+Math.min(.45,n*.72)),d.connect(u);for(let[r,i]of c?[[1,.28],[2.002,.55]]:[[1,.6],[1.003,.45]]){let a=this.ctx.createOscillator();c&&r>2?a.type=`triangle`:a.setPeriodicWave(this.stringWave),this.bend(a,e,t*r,s*r,c?0:n),a.connect(this.gain(i,d)),a.start(e),a.stop(e+n+.02)}this.noise(e,`bandpass`,Math.min(3600,t*3.5),1.8,r*.045,.003,.014,l)}noise(e,t,n,r,i,a,o,s){let c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;let l=this.ctx.createBiquadFilter();l.type=t,l.frequency.value=n,l.Q.value=r;let u=this.gain(1e-4,s);u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(i,e+a),u.gain.exponentialRampToValueAtTime(1e-4,e+o),c.connect(l).connect(u),c.start(e),c.stop(e+o+.02)}playLead(e,t,n,r,i,a){let o=cb(t,n);if(!o)return;let{degree:s,length:c,prev:l}=o,u=e.style===`silkroad`,d=n%4==0?1:.84,f=a?-1:0;a&&this.playReed(i,this.degreeHz(e.scale,s),r*c+.05,(e.style===`imperial`?.085:.05)*d,this.degreeHz(e.scale,l)),this.playPluck(i,this.degreeHz(e.scale,s,f),r*c*(u?.92:1.15)+.16,(e.style===`nocturne`?.085:.115)*d,-.18,u?3800:3100,u?720:620,this.degreeHz(e.scale,l,f))}playReed(e,t,n,r,i=t,a=this.ensemble){let o=this.gain(1e-4,a);o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(r,e+.045),o.gain.linearRampToValueAtTime(r*.8,e+n-Math.min(.12,n*.25)),o.gain.exponentialRampToValueAtTime(1e-4,e+n+.08);let s=ab.map(([e,t,n])=>{let r=this.ctx.createBiquadFilter();return r.type=`bandpass`,r.frequency.value=e,r.Q.value=t,r.connect(this.gain(n,o)),r}),c=this.ctx.createGain();c.gain.value=.65;for(let r of[1,1.002]){let a=this.ctx.createOscillator();a.type=`sawtooth`,this.bend(a,e,t*r,i*r,n);let o=r===1?a:a.connect(c);for(let e of s)o.connect(e);a.start(e),a.stop(e+n+.1)}}playHorn(e,t,n,r,i=this.ensemble){let a=this.gain(1e-4,i);a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(r,e+.07),a.gain.linearRampToValueAtTime(r*.75,e+n*.8),a.gain.exponentialRampToValueAtTime(1e-4,e+n+.12);let o=this.ctx.createBiquadFilter();o.type=`lowpass`,o.Q.value=1.4,o.frequency.setValueAtTime(t*1.5,e),o.frequency.exponentialRampToValueAtTime(t*6.5,e+.12),o.frequency.exponentialRampToValueAtTime(t*4,e+n),o.connect(a);for(let r of[.997,1,1.004]){let i=this.ctx.createOscillator();i.type=`sawtooth`,i.frequency.setValueAtTime(t*r*.95,e),i.frequency.exponentialRampToValueAtTime(t*r,e+.1),i.connect(o),i.start(e),i.stop(e+n+.14)}}playHornCall(e,t,n){let r={0:[.5,3],3:[.75,1],4:[1,7]}[e];r&&this.playHorn(n,ib*r[0],t*r[1],.05)}playBheri(e,t,n=this.ensemble){this.hit(e,`sine`,118,68,.11,t*.85,.85,n),this.hit(e,`sine`,196,128,.075,t*.44,.38,n),this.hit(e,`sine`,290,210,.05,t*.24,.22,n),this.noise(e,`lowpass`,320,.5,t*.12,.004,.022,n)}playRoll(e,t,n){for(let r of[0,1])this.hit(n+r*t/2,`sine`,185,118,.045,.032+.01*((e-12)*2+r),.18)}playSantoorArp(e,t,n,r,i){if(e===E6.pillars){let r=t===`B`||t===`D`?8:0;if(n%2==0){let t=e.arp[r+n/2]-1;this.playBell(i,this.degreeHz(e.scale,t),.068)}return}if(n%2==1&&(e.style===`nocturne`||e.style===`bazaar`&&t!==`C`&&t!==`D`&&n!==3&&n!==11||e.style===`imperial`&&n!==7))return;let a=(e.arp[n]??1)-1,o=+(t===`B`&&e!==E6.vitthala),s=this.degreeHz(e.scale,a+o,-1),c=e.style===`nocturne`?.036:.042;this.playPluck(i,s,r*2.4+.12,c,n%2==0?.24:-.24,4200,900,s,!0)}playBass(e,t,n,r,i){let{style:a}=e;if(a===`nocturne`&&n!==0||!(n===0||n===8||a===`bazaar`&&n===12||a===`silkroad`&&(n===6||n===12)))return;let o=ib/4*2**(e.bass[t]/12),s=r*3.2,c=this.gain(1e-4,this.ensemble);c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(a===`nocturne`?.085:.11,i+.015),c.gain.exponentialRampToValueAtTime(1e-4,i+s);let l=this.ctx.createBiquadFilter();l.type=`lowpass`,l.frequency.setValueAtTime(420,i),l.frequency.exponentialRampToValueAtTime(160,i+.35);let u=this.ctx.createOscillator();u.type=`triangle`,u.frequency.setValueAtTime(n===8?o*1.5:o,i),u.connect(l).connect(c),u.start(i),u.stop(i+s+.02)}playFluteLine(e,t,n,r,i){let a=cb(t,n);if(!a)return;let o=this.degreeHz(e.scale,a.degree,1),s=a.length*r+.14,c=e===E6.canal||e.style===`nocturne`?.072:.056,l=this.panned(.24),u=this.gain(1e-4,l);u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(c,i+.085),u.gain.linearRampToValueAtTime(c*.82,i+s*.72),u.gain.exponentialRampToValueAtTime(1e-4,i+s);let d=this.ctx.createOscillator(),f=this.ctx.createOscillator();f.type=`triangle`,d.frequency.setValueAtTime(o*.985,i),d.frequency.exponentialRampToValueAtTime(o,i+.065),f.frequency.setValueAtTime(o*2,i),d.connect(u),f.connect(this.gain(.09,u));let p=this.ctx.createOscillator(),m=this.ctx.createGain();p.frequency.value=5.1,m.gain.setValueAtTime(0,i),m.gain.linearRampToValueAtTime(o*.006,i+Math.min(.28,s*.5)),p.connect(m).connect(d.frequency);for(let e of[d,f,p])e.start(i),e.stop(i+s+.03);this.noise(i,`bandpass`,o*1.9,3.2,c*.16,.04,.14,l)}playTanpura(e,t,n){let r=this.ctx.createOscillator();r.setPeriodicWave(this.stringWave),r.frequency.setValueAtTime(ib*[.75,1,1.002,.5][n>>2],e);let i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.Q.value=5,i.frequency.setValueAtTime(420,e),i.frequency.exponentialRampToValueAtTime(1700,e+t*.35),i.frequency.exponentialRampToValueAtTime(420,e+t);let a=this.gain(1e-4,this.bed);a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.016,e+.12),a.gain.exponentialRampToValueAtTime(1e-4,e+t),r.connect(i).connect(a),r.start(e),r.stop(e+t+.03)}playPercussion(e,t,n,r){if(e.style===`nocturne`){!this.night&&n===0&&t%2==0&&this.playThom(r,.055);return}let i=e.style===`salon`||t===3,a=i?.58:1;(n===0||n===8||!i&&n===11)&&(e.style!==`imperial`||n!==0&&n!==8)&&this.playThom(r,.095*a),((e.style===`silkroad`?[3,6,10,13,14]:[2,6,10,14]).includes(n)||!i&&n===15&&t===1)&&this.hit(r,`sine`,330,ib,.045,.052*a,.11),n%4==2&&!i&&this.playTalam(r,.01*a),e.style===`imperial`&&n===0&&t===0&&this.playBell(r,ib*2,.034)}playThom(e,t){this.hit(e,`sine`,142,76,.09,t,.22)}playTalam(e,t){this.hit(e,`sine`,2640,2640,.008,t,.055),this.hit(e,`sine`,4210,4210,.008,t*.45,.042)}playBell(e,t,n,r=this.ensemble){this.hit(e,`sine`,t,t,.01,n,1.3,r),this.hit(e,`sine`,t*2.756,t*2.756,.01,n*.35,.75,r)}hit(e,t,n,r,i,a,o,s=this.ensemble){let c=this.gain(1e-4,s);c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(a,e+.005),c.gain.exponentialRampToValueAtTime(1e-4,e+o);let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(r,e+i),l.connect(c),l.start(e),l.stop(e+o+.02)}},db=[0,.25,.55,1];function fb(e){let t=null;try{t=JSON.parse(e??`null`)}catch{}let n=e=>e===0||e===1||e===2?e:3;return{music:n(t?.music),sfx:n(t?.sfx),muted:t?.muted===!0}}var pb=class{ctx=null;master;buses;music;scene;settings;constructor(e=fb(null)){this.settings=e}get muted(){return this.settings.muted}set muted(e){this.configure({muted:e})}configure(e){this.settings={...this.settings,...e};let{muted:t,music:n,sfx:r}=this.settings;if(this.ctx&&this.master&&this.buses){let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(+!t,e,.025),this.buses.music.gain.setTargetAtTime(db[n]*.7,e,.025),this.buses.sfx.gain.setTargetAtTime(db[r],e,.025)}(t||!n)&&this.music?.stop(),t||this.unlock()}cycle(e){this.configure({[e]:(this.settings[e]+3)%4,muted:!1})}stinger(e){this.unlock(),!this.muted&&this.settings.music&&this.music?.stinger(e)}updateContext(e){this.scene=e,this.music?.updateContext(e)}unlock(){if(!(this.muted||typeof window>`u`||typeof AudioContext>`u`)){if(!this.ctx)try{this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.buses={music:this.ctx.createGain(),sfx:this.ctx.createGain()},this.buses.music.gain.value=db[this.settings.music]*.7,this.buses.sfx.gain.value=db[this.settings.sfx],this.buses.music.connect(this.master),this.buses.sfx.connect(this.master),this.music=new ub(this.ctx,this.buses.music),this.scene&&this.music.updateContext(this.scene)}catch{this.ctx?.close().catch(()=>{}),this.ctx=null;return}this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{}),this.settings.music&&this.music?.start()}}noiseBuf;noise(e,t,n){if(this.muted||!this.ctx||!this.buses)return;let r=this.ctx.currentTime;if(!this.noiseBuf){this.noiseBuf=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate);let e=this.noiseBuf.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;let a=this.ctx.createBiquadFilter();a.type=`bandpass`,a.Q.value=.9,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(n*.4,r+t);let o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(e,r+.02),o.gain.exponentialRampToValueAtTime(1e-4,r+t),i.connect(a).connect(o).connect(this.buses.sfx),i.start(r,Math.random()*.5),i.stop(r+t+.02)}tone(e,t,n=`triangle`,r=.08,i=0){if(this.muted||!this.ctx||!this.buses)return;let a=this.ctx.currentTime+i,o=this.ctx.createOscillator(),s=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(e,a),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(r,a+.015),s.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(s),s.connect(this.buses.sfx),o.start(a),o.stop(a+t+.02)}coin(e=!0){this.unlock(),this.tone(e?880:660,.11,`triangle`,.08,0),this.tone(e?1318:523,.14,`triangle`,.07,.07)}bell(){this.unlock(),this.tone(440,.55,`sine`,.09,0),this.tone(880,.42,`sine`,.04,.01),this.tone(659,.5,`sine`,.05,.14)}insight(){this.unlock(),this.tone(523.25,.16,`triangle`,.08,0),this.tone(659.25,.16,`triangle`,.08,.1),this.tone(783.99,.28,`triangle`,.09,.2)}gate(){this.unlock(),this.tone(220,.16,`square`,.08,0),this.tone(185,.22,`square`,.08,.1),this.tone(110,.4,`triangle`,.1,.1)}splash(e=!0){this.unlock(),this.noise(e?.16:.05,e?.32:.18,e?1400:900)}warn(){this.unlock(),this.tone(196,.16,`sawtooth`,.05,0),this.tone(146.8,.24,`sawtooth`,.06,.12)}click(){this.unlock(),this.tone(580,.05,`triangle`,.05,0)}},mb=fn.degToRad(40),hb=fn.degToRad(26),gb=fn.degToRad(46),_b=82,vb=3.4,yb=class{camera;mode=`title`;focus=new W(-46,0,-30);targetFocus=new W(-46,0,-30);dist=220;targetDist=220;pitch=mb;targetPitch=mb;titleTime=0;inspectTarget=new W(0,2,0);inspectDist=54;overviewCenter=new W(0,0,2);overviewDist=590;roomDepth=13;constructor(){this.camera=new Sf(18,1,1,2200)}setMode(e){this.mode=e}setOverviewBounds(e,t,n,r=!1){this.overviewCenter.set(e,0,t),this.overviewDist=fn.clamp(n*3.15,138,610),r&&(this.mode===`title`||this.mode===`map`)&&(this.focus.set(e,0,t),this.targetFocus.set(e,0,t),this.dist=this.overviewDist,this.targetDist=this.overviewDist)}focusMonument(e,t,n){this.inspectTarget.set(e,Math.max(1.6,n*.42),t),this.inspectDist=Math.max(46,n*4.5+24),this.mode=`inspect`}snapToPlay(e,t){this.focus.set(e,0,t),this.targetFocus.set(e,0,t),this.dist=_b,this.targetDist=_b}update(e,t,n,r,i,a){this.camera.aspect=Math.max(.25,t);let o=1/Math.min(1,this.camera.aspect);if(this.mode===`title`){this.titleTime+=e;let t=Math.min(5.5,this.overviewDist*.016);this.targetFocus.set(this.overviewCenter.x+Math.sin(this.titleTime*.2)*t,0,this.overviewCenter.z+Math.cos(this.titleTime*.15)*t*.7),this.targetDist=this.overviewDist*o,this.targetPitch=mb}else if(this.mode===`map`)this.targetFocus.copy(this.overviewCenter),this.targetDist=(this.overviewDist+16)*o,this.targetPitch=mb;else if(this.mode===`interior`)this.targetFocus.set(n*.45,.5,r*.45-.6),this.targetDist=(29+this.roomDepth)*Math.max(1,.9*o),this.targetPitch=gb;else if(this.mode===`inspect`)this.targetFocus.copy(this.inspectTarget),this.targetDist=this.inspectDist*Math.max(1,.85*o),this.targetPitch=hb;else{let e=Math.hypot(i,a),t=e>.1?i/e*vb:0,s=e>.1?a/e*vb:0;this.targetFocus.set(n+t,0,r+s),this.targetDist=_b*Math.max(1,.85*o),this.targetPitch=mb}let s=1-Math.exp(-e*(this.mode===`play`?6.5:4.2));this.focus.lerp(this.targetFocus,s),this.dist+=(this.targetDist-this.dist)*s,this.pitch+=(this.targetPitch-this.pitch)*s;let c=this.focus.y+Math.sin(this.pitch)*this.dist,l=Math.cos(this.pitch)*this.dist;this.camera.position.set(this.focus.x,c,this.focus.z+l),this.camera.lookAt(this.focus.x,this.focus.y,this.focus.z),this.camera.updateProjectionMatrix()}},bb=class{keys=new Set;dpadDirs=new Set;touchActive=!1;touchOrigin={x:0,y:0};touchVec={x:0,y:0};constructor(e,t,n){addEventListener(`keydown`,e=>{let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement)return;let r=e.key.toLowerCase();(r===` `||r===`enter`)&&t instanceof HTMLElement&&t.closest(`button, a, [data-act]`)||([`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `].includes(r)&&e.preventDefault(),this.keys.add(r),e.repeat||(r===`e`||r===` `||r===`enter`?n.onInteract():r===`m`?n.onMap():r===`l`?n.onLedger():r===`k`?n.onWonders():r===`n`?n.onEndDay():(r===`escape`||r===`b`)&&n.onBack()))}),addEventListener(`keyup`,e=>{this.keys.delete(e.key.toLowerCase())}),addEventListener(`blur`,()=>{this.keys.clear(),this.dpadDirs.clear(),this.touchActive=!1,this.touchVec.x=0,this.touchVec.y=0}),e.addEventListener(`pointerdown`,e=>{(e.pointerType===`touch`||e.button===0)&&(this.touchActive=!0,this.touchOrigin={x:e.clientX,y:e.clientY},this.touchVec={x:0,y:0})}),addEventListener(`pointermove`,e=>{if(!this.touchActive)return;let t=e.clientX-this.touchOrigin.x,n=e.clientY-this.touchOrigin.y,r=Math.hypot(t,n);if(r<10){this.touchVec={x:0,y:0};return}let i=Math.min(1,r/48);this.touchVec={x:t/r*i,y:n/r*i}});let r=()=>{this.touchActive=!1,this.touchVec={x:0,y:0}};if(addEventListener(`pointerup`,r),addEventListener(`pointercancel`,r),t){let e=t.querySelector(`#hh-dpad`),r=(t,n)=>{if(!e)return;let r=e.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=t-i,s=n-a;this.dpadDirs.clear(),Math.hypot(o,s)<10||(Math.abs(o)>Math.abs(s)*.45&&this.dpadDirs.add(o<0?`left`:`right`),Math.abs(s)>Math.abs(o)*.45&&this.dpadDirs.add(s<0?`up`:`down`),this.syncDpadClasses(e))};if(e){let t=null;e.addEventListener(`pointerdown`,n=>{n.preventDefault(),t=n.pointerId,e.setPointerCapture(n.pointerId),r(n.clientX,n.clientY)}),e.addEventListener(`pointermove`,e=>{t===e.pointerId&&r(e.clientX,e.clientY)});let n=n=>{t===n.pointerId&&(t=null,this.dpadDirs.clear(),this.syncDpadClasses(e))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n)}t.addEventListener(`click`,e=>{let t=e.target?.closest(`[data-hh]`);if(t)switch(t.dataset.hh){case`a`:n.onInteract();break;case`b`:n.onSecondary();break;case`select`:n.onMap();break;case`start`:n.onLedger();break;case`work`:n.onWork();break;case`endday`:n.onEndDay();break;case`handheld-exit`:n.onToggleHandheld()}})}}syncDpadClasses(e){e.querySelectorAll(`[data-dir]`).forEach(e=>{e.classList.toggle(`active`,this.dpadDirs.has(e.dataset.dir??``))})}getMoveVector(){let e=0,t=0;(this.keys.has(`w`)||this.keys.has(`arrowup`)||this.dpadDirs.has(`up`))&&--t,(this.keys.has(`s`)||this.keys.has(`arrowdown`)||this.dpadDirs.has(`down`))&&(t+=1),(this.keys.has(`a`)||this.keys.has(`arrowleft`)||this.dpadDirs.has(`left`))&&--e,(this.keys.has(`d`)||this.keys.has(`arrowright`)||this.dpadDirs.has(`right`))&&(e+=1),e===0&&t===0&&this.touchActive&&(e=this.touchVec.x,t=this.touchVec.y);let n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,z:t}}},xb=new Map,Sb={kind:`web`,async load(e){try{return localStorage.getItem(e)}catch{return xb.get(e)??null}},async save(e,t){xb.set(e,t);try{localStorage.setItem(e,t)}catch{}},async remove(e){xb.delete(e);try{localStorage.removeItem(e)}catch{}},async share(e){let t=`${e.text}
${e.url}`;try{if(navigator.share)return await navigator.share({title:`Scales of Pampapura`,text:e.text,url:e.url}),`shared`}catch{}try{return await navigator.clipboard.writeText(t),`copied`}catch{return`failed`}},unlock(e){}};function Cb(){let e=new URLSearchParams(location.search).get(`seed`);if(!e)return null;let t=Number(e);return Number.isFinite(t)&&t>0?Math.floor(t):null}var wb={minX:-94,maxX:94,minZ:-116,maxZ:124},Tb=e=>-60.2+Math.sin(e*.055)*2.2-Math.cos(e*.032)*1.4,Eb=e=>Tb(e)-15-Math.sin(e*.04+1)*2,e8={x0:-14,x1:32,z0:-11,z1:35},t8={x0:-5,x1:19,z0:76,z1:85},n8=Math.PI/2,r8=[{id:`hampi_bazaar`,label:`Hampi Bazaar`,signature:`pepper`,x:-54,z:-31,w:80,d:56,spawn:[-48,-30]},{id:`krishna_bazaar`,label:`Krishna Bazaar`,signature:`textile`,x:-54,z:16,w:80,d:38,spawn:[-48,16]},{id:`pan_supari`,label:`Pan Supari`,signature:`betel`,x:-31,z:61.5,w:126,d:53,spawn:[-30,57]},{id:`moorish_quarter`,label:`Moorish Quarter`,signature:`textile`,x:63,z:48,w:62,d:80,spawn:[60,57]},{id:`vitthala_bazaar`,label:`Vitthala Bazaar`,signature:`horse`,x:63,z:-25.5,w:62,d:67,spawn:[60,-30]},{id:`soolai_bazaar`,label:`Soolai Bazaar`,signature:`gem`,x:9,z:-35,w:46,d:48,spawn:[9,-30]},{id:`kamalapura`,label:`Kamalapura`,signature:`pepper`,x:0,z:106,w:188,d:36,spawn:[-16,100]},{id:`anegundi`,label:`Anegundi`,signature:`horse`,x:63,z:-87.5,w:62,d:57,spawn:[64,-92]}],i8=[{x:-48,z:-3,axis:`z`,half:4,edge:0},{x:-48,z:35,axis:`z`,half:4,edge:1},{x:32,z:57,axis:`x`,half:4,edge:2},{x:60,z:8,axis:`z`,half:7,edge:3,gate:`bhima`},{x:32,z:-30,axis:`x`,half:7,edge:4,gate:`talarigatta`,face:1},{x:-14,z:-30,axis:`x`,half:4,edge:5,face:1},{x:-16,z:88,axis:`z`,half:2,edge:6},{x:64,z:-55,axis:`z`,half:3,edge:7,ferry:!0},{x:64,z:-81,axis:`z`,half:3,edge:7,ferry:!0,face:1}],a8=e=>n2[e.edge];function o8(e,t){let n=e.ferry?i8.find(t=>t.ferry&&t!==e):e,r=r8.find(e=>e.id===t).spawn,i=Math.sign((n.axis===`x`?r[0]-n.x:r[1]-n.z)||1)*(n.gate||n.ferry?5.6:1.6);return n.axis===`x`?[n.x+i,n.z]:[n.x,n.z+i]}var s8=(e,t)=>i8.findIndex(n=>{let[r,i]=a8(n);return(r===e&&i===t||r===t&&i===e)&&(!n.ferry||e===`anegundi`==n.z<-77)}),c8=[{kind:`rock`,line:[-94,-3,-52,-3]},{kind:`rock`,line:[-44,-3,-14,-3]},{kind:`wall`,line:[-94,35,-52,35]},{kind:`wall`,line:[-44,35,-14,35]},{kind:`rock`,line:[-14,-11,-14,35]},{kind:`rock`,line:[-14,-11,32,-11]},{kind:`rock`,line:[-14,35,32,35]},{kind:`rock`,line:[32,-11,32,35]},{kind:`rock`,line:[-14,-59,-14,-34]},{kind:`rock`,line:[-14,-26,-14,-11]},{kind:`wall`,line:[32,-59,32,-37]},{kind:`wall`,line:[32,-23,32,-11]},{kind:`wall`,line:[32,35,32,53]},{kind:`wall`,line:[32,61,32,88]},{kind:`wall`,line:[32,8,53,8]},{kind:`wall`,line:[67,8,94,8]},{kind:`wall`,line:[-94,88,-21,88]},{kind:`wall`,line:[-11,88,94,88]},{kind:`rock`,line:[32,wb.minZ,32,-75]}],l8=3.5,u8=[[[-76,-30],[60,-30]],[[60,-30],[60,57],[-48,57],[-48,-30]],[[60,-30],[82,-30]],[[60,57],[94,57]],[[-16,57],[-16,116]],[[-40,108],[20,108]],[[64,-82],[64,-93]],[[44,-93],[86,-93]],[[-48,-30],[-48,-40]],[[-56,57],[-48,57]],[[-56,57],[-56,83],[-85,83]]],d8=(e,t,n)=>n.map(n=>({m:`bazaar_mandapa`,x:n,z:e,ry:t})),f8=(e,t,n)=>n.map(n=>({m:`bazaar_mandapa`,x:e,z:n,ry:t})),p8=[{m:`gopuram_virupaksha`,x:-78,z:-30,ry:n8},{m:`house_residence`,id:`loft`,variant:`loft`,x:-67,z:-39},...d8(-39,0,[-58.5,-33,-23]),...d8(-21,Math.PI,[-65,-54.5,-35]),{m:`hemakuta_hill`,x:-70,z:-10},{m:`guild_hall`,x:-46,z:-47},{m:`stall_spice`,x:-25,z:-21,ry:Math.PI},{m:`npc_guild_elder`,id:`gauramma_settiti`,x:-39.5,z:-38},{m:`npc_broker`,id:`devanna_saraf`,variant:`saraf`,x:-28,z:-35},{m:`stall_textile`,x:-57,z:16,ry:n8},{m:`stall_betel`,x:-38,z:18,ry:-n8},...f8(-59,n8,[5.5,26]),{m:`house_residence`,id:`canal`,variant:`canal`,x:-67,z:8},{m:`tavern_inn`,x:-33,z:5},{m:`aqueduct`,x:-73,z:19},{m:`npc_farmer`,id:`basavanna_kadirampura`,variant:`farmer`,x:-41.5,z:22.5},{m:`npc_broker`,id:`bibi_zaynab`,variant:`weaver`,x:-54,z:21},{m:`elephant_stables`,x:-8,z:44},{m:`lotus_mahal`,x:19,z:45},{m:`mahanavami_dibba`,x:-73,z:46},{m:`house_residence`,id:`haveli`,variant:`haveli`,x:-58,z:47},{m:`royal_palace`,x:-70,z:70},{m:`palace_pavilion`,x:-87,z:71},{m:`stepped_tank`,x:-32,z:72},{m:`aqueduct`,x:-43,z:72},{m:`stall_betel`,x:-3,z:66,ry:Math.PI},{m:`npc_royal_guard`,id:`pattanaswami_timmanna`,x:-22,z:62.5},{m:`npc_scholar_poet`,id:`allasani_peddana`,x:-10,z:62.5},{m:`npc_broker`,id:`kunjali_kozhikode`,variant:`caravaneer`,x:6,z:64.5,ry:Math.PI},{m:`nine_domed_mosque`,x:76,z:43},{m:`moorish_watchtower`,x:81,z:65},{m:`stall_textile`,x:50,z:48},...f8(50,n8,[22,33]),{m:`npc_royal_guard`,id:`nayaka_venkatarama`,x:54.5,z:50},{m:`npc_broker`,id:`ramaswamy_road_crier`,variant:`caravaneer`,x:44,z:50},{m:`gateway_zigzag`,x:60,z:8,ry:0,variant:`bhima`},{m:`vitthala_temple`,x:46,z:-50},{m:`stone_chariot`,x:58,z:-46},{m:`musical_hall`,x:74,z:-52},{m:`stall_horse`,x:73,z:-40},{m:`foreign_house`,x:86,z:-41},{m:`stall_porcelain`,x:67,z:-20,ry:Math.PI},{m:`npc_portuguese`,id:`duarte_vaz`,x:67,z:-35.5},{m:`npc_italian`,id:`marco_aniello_ferraro`,x:51,z:-36},{m:`npc_persian`,id:`khwaja_mir_hasan`,x:54,z:-21.5,ry:Math.PI},{m:`npc_broker`,id:`lim_wei_chen`,variant:`saraf`,x:72,z:-21.5,ry:Math.PI},{m:`warhorse`,x:66,z:-41},{m:`coracle_jetty`,x:64,z:-57},{m:`coracle`,x:65,z:-65},{m:`gateway_zigzag`,x:32,z:-30,ry:n8,variant:`talarigatta`},{m:`house_residence`,id:`townhouse`,variant:`townhouse`,x:1,z:-40},...d8(-39,0,[12]),{m:`warehouse`,x:23,z:-42},...d8(-21,Math.PI,[-8,14]),{m:`stall_gem`,x:2,z:-21,ry:Math.PI},{m:`npc_broker`,id:`chinnadevi_veena`,variant:`musician`,x:12,z:-35},{m:`npc_broker`,id:`nagappa_assayer`,variant:`saraf`,x:7,z:-22.5,ry:Math.PI},{m:`boulder_ridge`,x:2,z:4,variant:`b`},{m:`boulder_ridge`,x:15,z:14,variant:`c`,ry:.45},{m:`boulder_ridge`,x:-3,z:19,variant:`a`,ry:-.3},{m:`boulder_ridge`,x:17,z:-1,variant:`a`,ry:.8},{m:`boulder_ridge`,x:8,z:26,variant:`b`,ry:.2},{m:`boulder_ridge`,x:23,z:24,variant:`a`,ry:1.1},{m:`boulder_ridge`,x:-32,z:-81,variant:`b`,ry:.2},{m:`kamalapura_arch`,x:-16,z:88},{m:`stall_spice`,x:-30,z:101,ry:n8},{m:`stall_textile`,x:-2,z:102,ry:-n8},...d8(118,Math.PI,[-34,4]),{m:`npc_broker`,id:`ramaswamy_road_crier`,variant:`caravaneer`,x:-21,z:95,ry:n8},{m:`coracle_jetty`,x:64,z:-78.5,ry:Math.PI},{m:`npc_farmer`,id:`malla_coracle_ferryman`,variant:`ferryman`,x:58.5,z:-83},{m:`anegundi_bastion`,x:80,z:-102},{m:`stall_horse`,x:46,z:-99},{m:`stall_gem`,x:76,z:-86},{m:`boulder_ridge`,x:39,z:-84,variant:`a`,ry:.4},{m:`boulder_ridge`,x:91,z:-112,variant:`c`,ry:-.3},{m:`boulder_ridge`,x:66,z:-112,variant:`b`,ry:.15},{m:`boulder_ridge`,x:92,z:-84,variant:`a`,ry:1.2},{m:`player_stand`,id:`hampi_bazaar`,x:-59,z:-7,ry:n8},{m:`player_stand`,id:`krishna_bazaar`,x:-36,z:27},{m:`player_stand`,id:`pan_supari`,x:-34,z:48.5},{m:`player_stand`,id:`moorish_quarter`,x:68,z:27},{m:`player_stand`,id:`vitthala_bazaar`,x:87,z:-28},{m:`player_stand`,id:`soolai_bazaar`,x:-8,z:-39},{m:`player_stand`,id:`kamalapura`,x:-2,z:93,ry:-n8},{m:`player_stand`,id:`anegundi`,x:52,z:-108}],m8={guild_hall:`guild`,house_residence:`home`,tavern_inn:`tavern`,warehouse:`warehouse`,foreign_house:`foreign_house`,royal_palace:`palace_hall`,palace_pavilion:`palace_hall`};function h8(e){let t=ev[e.m].d/2+1.2,n=e.ry??0;return[e.x+Math.sin(n)*t,e.z+Math.cos(n)*t]}var g8=[{m:`tier_scaffold`,x:-78,z:-30,ry:n8,tier:1},{m:`imperial_banner_arch`,x:-40,z:-30,ry:n8,tier:3},{m:`imperial_banner_arch`,x:20,z:-30,ry:n8,tier:3},{m:`imperial_banner_arch`,x:46,z:-30,ry:n8,tier:3},{m:`imperial_banner_arch`,x:60,z:35,tier:3},{m:`imperial_banner_arch`,x:-39,z:57,ry:n8,tier:3},{m:`imperial_banner_arch`,x:-48,z:8,tier:3}],_8=[{label:`Virupaksha Temple`,x:-78,z:-30,y:16},{label:`Hemakuta Hill`,x:-70,z:-10,y:7},{label:`Hampi Bazaar`,x:-42,z:-30,y:4.5},{label:`Krishna Bazaar`,x:-48,z:16,y:4.5},{label:`Bazaar Tavern`,x:-33,z:5,y:5},{label:`Matanga Hill`,x:9,z:12,y:8},{label:`Soolai Bazaar`,x:8,z:-30,y:4.5},{label:`Warehouse`,x:23,z:-42,y:4.5},{label:`Vitthala Temple`,x:46,z:-50,y:12.5},{label:`Stone Chariot`,x:58,z:-46,y:6},{label:`Musical Pillars`,x:74,z:-52,y:6},{label:`Foreign House`,x:86,z:-41,y:3},{label:`Vitthala Bazaar`,x:70,z:-30,y:4},{label:`Talarigatta Toll Gate`,x:32,z:-30,y:8.5},{label:`Bhima’s Toll Gate`,x:60,z:8,y:8.5},{label:`Royal Enclosure Arch`,x:32,z:57,y:4.5},{label:`Mahanavami Dibba`,x:-73,z:46,y:6},{label:`Royal Palace`,x:-70,z:70,y:7},{label:`Royal Pavilion`,x:-87,z:71,y:6},{label:`Stepped Tank & Aqueduct`,x:-32,z:72,y:2.5},{label:`Lotus Mahal`,x:19,z:45,y:8},{label:`Elephant Stables`,x:-8,z:44,y:7.5},{label:`Kamalapura Tank`,x:7,z:80,y:1.5},{label:`Anjanadri Hill`,x:-32,z:-81,y:8},{label:`Coracle Jetty`,x:64,z:-57,y:4},{label:`Anegundi Citadel`,x:80,z:-102,y:9},{label:`Kamalapura Gatehouse`,x:-16,z:88,y:8},{label:`Caravan Yard`,x:-16,z:108,y:4},{label:`Islamic Quarter & Mosque`,x:76,z:43,y:7},{label:`Foreign Caravan Road`,x:88,z:57,y:4},{label:`Hiriya Canal`,x:-74,z:14,y:1.5}],v8=p8.find(e=>e.m===`hemakuta_hill`);function y8(e,t){let n=e-v8.x;return Math.abs(n)>6||Math.abs(t-v8.z)>4.5?0:2.4*Math.min(1,(6-n)/3.9)}function b8(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c===0)return Math.hypot(e-n,t-r);let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+l*o),t-(r+l*s))}function x8(e,t){return u8.some(n=>n.some(([r,i],a)=>{let o=n[a+1];return o!==void 0&&b8(e,t,r,i,o[0],o[1])<=3.5}))}var S8=[[-89,-46,-76,11],[-76,11,-65,41],[-65,41,-49,72],[-32,72,4,80]],C8=1.6;function w8(e,t){return S8.some(([n,r,i,a])=>b8(e,t,n,r,i,a)<=C8)}function T8(e,t){let n=t8;return e>=n.x0&&e<=n.x1&&t>=n.z0&&t<=n.z1}function E8(e,t){return p8.some(n=>{let r=ev[n.m];return r.below>0&&Math.abs(e-n.x)<r.w/2-.15&&Math.abs(t-n.z)<r.d/2-.15})}function ex(e,t){let n=Math.floor(e)+.5,r=Math.floor(t)+.5;return!E8(n,r)&&(T8(n,r)||w8(n,r)&&!x8(n,r))}var tx={gopuram_virupaksha:{asiNumber:`ASI Valley Model #1 & #3`,title:`Virupaksha Temple`,line:`Nine tiers of gold above the bazaar, and pilgrims since dawn.`,deeds:[`lamps`,`scribe`],category:`Sacred Urbanism`,eraNote:`Inner hall & tower expanded c. 1509–1510 for Krishnadevaraya’s coronation`,greatness:`A towering nine-tiered golden-ochre gateway anchoring a 730-metre-long colonnaded avenue. Two-storey granite mandapas lined both sides so merchants could trade below and lodge above while pilgrims walked straight toward the shrine.`,cityPlanning:`Vijayanagara fused religion, transit, and commerce into one spine: monumental temple streets doubled as shaded public marketplaces supplied by adjacent water tanks (Manamatha Honda).`,culturalConnections:`Synthesizes classic Dravidian Tamil temple tower geometry with Vijayanagara’s signature colossal "Raya Gopuram" proportions.`},hemakuta_hill:{asiNumber:`ASI Valley Model #5`,title:`Hemakuta Hill`,line:`Old shrines, a wide view, and thirsty pilgrims at the top of the stair.`,deeds:[],category:`Sacred Urbanism`,eraNote:`Shrines from the 9th–14th century, older than the empire`,greatness:`A bare granite hill beside Virupaksha carries more than thirty small shrines, many with the plain stepped pyramid roofs that came before the great towers.`,cityPlanning:`The walled hill linked the temple street to Krishna Bazaar, so pilgrims and porters crossed it all day.`,culturalConnections:`Its roofs follow Deccan building habits; the towers below follow the Tamil south.`},vitthala_temple:{asiNumber:`ASI Valley Model #21`,title:`Vitthala Temple`,line:`Songs spill out of the halls, and half the world waits at the gate.`,deeds:[`guide`],category:`Sacred Urbanism`,eraNote:`Expanded under Krishnadevaraya (c. 1513–1529)`,greatness:`The crown jewel of Vijayanagara temple architecture beside the Tungabhadra riverbend, celebrated for intricate granite carvings and towering gopurams.`,cityPlanning:`Anchored the northeastern river-port quarter where royal ceremonies met international sea-road caravans.`,culturalConnections:`Associated with composer-saint Purandara Dasa and the synthesis of Kannada, Telugu, and Tamil temple guilds.`},musical_hall:{asiNumber:`ASI Valley Model #21 · Ranga Mandapa`,title:`Musical Pillars`,line:`Tap the slender pillars and the granite answers in tune.`,deeds:[],category:`Architectural Fusion`,eraNote:`Vitthala Temple Complex · 16th century`,greatness:`Fifty-six slender monolithic granite columns clustered around main piers—tapped gently, they resonate with the seven Carnatic notes (saptaswara).`,cityPlanning:`Open-sided pillared pavilions doubled as acoustic performance chambers right beside the bustling trade square.`,culturalConnections:`Strike the granite pillars here to tune Pampapura’s ragas across every quarter of the city.`},royal_palace:{asiNumber:`ASI Valley Model #38 & #39`,title:`Royal Palace`,line:`Gilded pillars, sandalwood, and petitioners waiting on every step.`,deeds:[`errand`],category:`Imperial Civic Center`,eraNote:`Heart of the Royal Enclosure`,greatness:`Stepped dark-schist plinths carrying a hundred-pillared timber-and-stone audience pavilion where the emperor received envoys, poets, and merchant elders.`,cityPlanning:`Set beside Mahanavami Dibba and linked directly to the stone aqueduct and royal water pavilion.`,culturalConnections:`Chroniclers Paes and Abdur Razzak described gilded pillars, sandalwood chambers, and tribute from across the Indian Ocean.`},palace_pavilion:{asiNumber:`ASI Valley Model #33 & #34`,title:`Queen’s Bath`,line:`Cool arches around a lotus pool, filled by the canal.`,deeds:[`water`],category:`Hydraulic Engineering`,eraNote:`Adjacent to the Royal Palace Enclosure`,greatness:`A serene Indo-Islamic arched courtyard surrounding a sunken lotus pool fed by gravity-driven stone channels from the Hiriya Canal.`,cityPlanning:`Placed right beside the Palace to provide shaded cooling and royal hospitality amidst the dry Deccan heat.`,culturalConnections:`Fuses Deccan pointed arches and domed cupolas with South Indian temple water-tank engineering.`},stone_chariot:{asiNumber:`ASI Valley Model #21 & #22`,title:`Stone Chariot`,line:`A festival chariot that will never roll: every wheel is granite.`,deeds:[`guide`],category:`Architectural Fusion`,eraNote:`Expanded under Krishnadevaraya & Achyuta Deva Raya`,greatness:`Carved from interlocking granite blocks to look like a monolithic wooden festival ratha with stone wheels and sculpted elephants, standing beside halls famed for musical granite pillars.`,cityPlanning:`Vitthala Bazaar stretched nearly a kilometre toward the Tungabhadra ferry, serving as the empire’s premier international exchange for Arabian warhorses, pearls, and foreign embassies.`,culturalConnections:`Blends Chola-inspired courtyard planning with Kalinga/Konark chariot motifs and cosmopolitan trade right on its doorstep.`},lotus_mahal:{asiNumber:`ASI Valley Model #45`,title:`Lotus Mahal`,line:`Cool air moves through the arches. Someone always needs a message carried.`,deeds:[`errand`],category:`Architectural Fusion`,eraNote:`Royal Zenana Enclosure · 15th–16th century`,greatness:`A two-storey cream lime-plaster council pavilion engineered for passive climate cooling: recessed terracotta water channels and open cusped arches channeled breezes across the stone floor during blistering Deccan summers.`,cityPlanning:`Set inside the walled Zenana Enclosure with watchtowers and landscaped courts—demonstrating advanced thermal comfort and civic privacy architecture.`,culturalConnections:`The supreme icon of Vijayanagara syncretism: Deccan Indo-Islamic foliated arches and vaulted bays crowned with nine Dravidian stepped pyramidal temple roofs.`},elephant_stables:{asiNumber:`ASI Valley Model #47`,title:`Elephant Stables`,line:`Eleven domes, eleven elephants, and never enough grooms.`,deeds:[`groom`],category:`Imperial Civic Center`,eraNote:`Royal Centre Parade Ground · 15th–16th century`,greatness:`Eleven vast arched chambers housing the ceremonial state elephants, each topped by a distinct roof form arranged in strict architectural symmetry—smooth domes, fluted ribbed domes, and octagonal stepped vaults.`,cityPlanning:`Positioned right beside the royal parade ground and Guards’ House so imperial processions could muster effortlessly during the nine-night Mahanavami festival.`,culturalConnections:`Designed with Deccan Bahmani / Indo-Islamic dome engineering paired seamlessly with South Indian temple pavilion silhouettes at the center.`},mahanavami_dibba:{asiNumber:`ASI Valley Model #35 · Royal Model #1`,title:`Mahanavami Dibba`,line:`From this platform the Raya watches nine nights of festival.`,deeds:[`errand`],category:`Imperial Civic Center`,eraNote:`Enlarged by Krishnadevaraya after the 1513 Udayagiri campaign`,greatness:`A massive three-tiered granite and dark-schist ceremonial platform covered in crisp carved friezes depicting Arabian horse dealers, Chinese-style dancers, marching cavalry, and foreign envoys.`,cityPlanning:`Built as the visual apex of the Royal Enclosure, giving the emperor an unobstructed elevated stage to inspect tribute, military reviews, and festival trade.`,culturalConnections:`Portuguese chronicler Domingo Paes (c. 1520) stood right here and marveled that the city was as grand as Rome and the best-provisioned metropolis on earth.`},stepped_tank:{asiNumber:`ASI Valley Model #36 · Royal Model #5`,title:`Stepped Tank`,line:`Every step is numbered, and every step needs sweeping and water.`,deeds:[`water`,`sluice`],category:`Hydraulic Engineering`,eraNote:`Excavated 1980s · Dark chlorite schist masonry`,greatness:`Five descending tiers of razor-precise interlocking dark-schist pyramid steps—each stone originally numbered like a prefabricated kit by master masons so the entire tank could be assembled with mathematical symmetry.`,cityPlanning:`Part of an integrated urban water amenity grid supplying clean ceremonial and cooling water to the heart of the Royal Centre.`,culturalConnections:`Inherits the precision stone-carving geometry of earlier Chalukya and Hoysala master-builder guilds.`},aqueduct:{asiNumber:`ASI Royal Centre Model #4`,title:`Stone Aqueduct`,line:`River water walks over the fields on granite legs.`,deeds:[`water`,`sluice`],category:`Hydraulic Engineering`,eraNote:`Gravity-fed from the Tungabhadra & Kamalapura Tank`,greatness:`Dressed granite troughs mounted on stone piers carried fresh river water across kilometres of rocky terrain straight into palace baths, fountains, public cisterns, and the Stepped Tank.`,cityPlanning:`Gravity-driven canals transformed a boulder-strewn semi-arid valley into a lush green agricultural fortress able to feed ~300,000–500,000 residents year-round.`,culturalConnections:`In his own Telugu poem Amuktamalyada, Krishnadevaraya wrote that a king’s wealth grows not by squeezing taxes, but by digging tanks and canals for farmers.`},nine_domed_mosque:{asiNumber:`ASI Royal Centre Model #18`,title:`Nine-Domed Mosque`,line:`Horsemen and brokers from Hormuz pray here, then look for someone who speaks Kannada.`,deeds:[`translate`],category:`Architectural Fusion`,eraNote:`Built openly inside the imperial capital (c. 15th c.)`,greatness:`A crisp 3×3 grid of nine low domes resting on slender stone arches in the heart of the Moorish Quarter—standing proudly inside the fortified capital walls.`,cityPlanning:`Vijayanagara deliberately allocated residential quarters, places of worship, and trade halls to Muslim cavalrymen, Persian Hormuz brokers, and foreign merchants.`,culturalConnections:`Deva Raya II and Krishnadevaraya actively recruited Deccan and Persian horsemen and kept a copy of the Quran at court so Muslim officers could swear oaths in honor.`},moorish_watchtower:{asiNumber:`ASI Royal Centre Model #19`,title:`Moorish Watchtower`,line:`The guards see every caravan first, and understand about half of them.`,deeds:[`translate`],category:`Urban Defense`,eraNote:`Royal & Moorish Quarter perimeter`,greatness:`An octagonal plastered lookout shaft with bracketed stone balconies and a ribbed dome crown, providing elevated 360-degree sightlines over trade approaches and palace compounds.`,cityPlanning:`Paired with elevated beacon lamps at night, watchtowers let guards monitor both foreign caravan traffic and internal city security across the boulder valley.`,culturalConnections:`Demonstrates how Vijayanagara adopted the strongest civic and military masonry techniques from neighboring Deccan courts.`},gateway_zigzag:{asiNumber:`ASI Valley Model #24 & #26`,title:`Zigzag Gateways`,line:`No charge, by elephant or by merchant, gets through in a straight line.`,deeds:[],category:`Urban Defense`,eraNote:`Talarigatta & Bhima’s Gate`,greatness:`Rather than a vulnerable straight doorway, Vijayanagara engineers built S-bend stone corridors wedged directly into natural granite boulder dykes, topped by elevated guard platforms.`,cityPlanning:`The zigzag turn broke enemy elephant/cavalry charges in wartime and forced merchant bullock trains into single file during peacetime for orderly Sunka customs inspection.`,culturalConnections:`Bhima’s Gate pairs a South Indian defensive baffle with carved bracket corbels: military engineering meeting imperial style.`}},nx=Object.keys(tx),rx=(e,t,n,r)=>{let i=Math.cos(n),a=Math.sin(n),o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,o])=>{let s=r.x+n*r.w/2,c=r.z+o*r.d/2;return[e+s*i+c*a,t-s*a+c*i]}),s=o.map(e=>e[0]),c=o.map(e=>e[1]);return{x0:Math.min(...s),x1:Math.max(...s),z0:Math.min(...c),z1:Math.max(...c)}},ix=.8,ax=[...c8.map(({line:[e,t,n,r]})=>e===n?{x0:e-ix,x1:n+ix,z0:t,z1:r}:{x0:e,x1:n,z0:t-ix,z1:r+ix}),...p8.flatMap(e=>ev[e.m].colliders.map(t=>rx(e.x,e.z,e.ry??0,t)))],ox=.42,sx=9.7,cx=[1,1.04,1.08],lx=.55,ux=i8.map(function(e){let t=e.gate?5:.4,[n,r]=e.axis===`x`?[t,e.half]:[e.half,t];return{x0:e.x-n,x1:e.x+n,z0:e.z-r,z1:e.z+r}}),dx=(e,t,n)=>t>e.x0-ox&&t<e.x1+ox&&n>e.z0-ox&&n<e.z1+ox;function fx(e,t){return e<wb.minX+1||e>wb.maxX-1||t<wb.minZ+1||t>wb.maxZ-1||t<-58.2&&t>-77.8||ax.some(n=>dx(n,e,t))}var px=class{x;z;heading=0;vx=0;vz=0;cart=0;wading=!1;portalCooldown=0;barCooldown=0;portalClosed=()=>!1;constructor(e=`hampi_bazaar`){let t=r8.find(t=>t.id===e)??r8[0];this.x=t.spawn[0],this.z=t.spawn[1]}teleportToDistrict(e){let t=r8.find(t=>t.id===e);t&&(this.x=t.spawn[0],this.z=t.spawn[1],this.vx=0,this.vz=0,this.wading=!1,this.portalCooldown=.45)}step(e,t,n,r){this.portalCooldown>0&&(this.portalCooldown=Math.max(0,this.portalCooldown-e));let i=this.x,a=this.z,o=sx*cx[this.cart]*(ex(this.x,this.z)?lx:1)*e,s=t*o,c=n*o,l=-1,u=(e,t)=>{let n=ux.findIndex((n,r)=>dx(n,e,t)&&this.portalClosed(r));return n>=0&&(l=n),n<0&&!fx(e,t)};if(s!==0&&u(this.x+s,this.z)&&(this.x+=s),c!==0&&u(this.x,this.z+c)&&(this.z+=c),this.wading=ex(this.x,this.z),this.vx=e>0?(this.x-i)/e:0,this.vz=e>0?(this.z-a)/e:0,Math.hypot(this.vx,this.vz)>.2){let t=Math.atan2(this.vx,this.vz)-this.heading;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;this.heading+=t*Math.min(1,e*14)}if(this.barCooldown=Math.max(0,this.barCooldown-e),l>=0){if(this.barCooldown>0)return null;this.barCooldown=2.8;let[e,t]=a8(i8[l]);return{portalIndex:l,portal:i8[l],targetDistrict:e===r?t:e}}if(this.portalCooldown>0)return null;for(let e=0;e<i8.length;e++){let o=i8[e],[s,c]=a8(o);if(s!==r&&c!==r||this.portalClosed(e))continue;let l=s===r?c:s;if(!(o.axis===`x`?Math.abs(this.z-o.z)<=o.half+.5:Math.abs(this.x-o.x)<=o.half+.5))continue;let u=o.axis===`x`?this.x-o.x:this.z-o.z,d=o.axis===`x`?i-o.x:a-o.z,f=r8.find(e=>e.id===l).spawn,p=Math.sign((o.axis===`x`?f[0]-o.x:f[1]-o.z)||1),m=o.gate||o.ferry?-1.4:.45;if(u*p>=m&&(d*p<m||Math.hypot(t,n)>.1))return this.portalCooldown=.55,{portalIndex:e,portal:o,targetDistrict:l}}return null}pushBackFromPortal(e,t){let n=r8.find(e=>e.id===t).spawn,r=Math.sign((e.axis===`x`?n[0]-e.x:n[1]-e.z)||1)*(e.gate||e.ferry?5.8:2.4);e.axis===`x`?this.x=e.x+r:this.z=e.z+r,this.portalCooldown=.45}stepThroughPortal(e,t){let[n,r]=o8(e,t);(e.ferry||e.axis===`x`)&&(this.x=n),(e.ferry||e.axis===`z`)&&(this.z=r),this.wading=ex(this.x,this.z),this.portalCooldown=.55}findNearestInteractable(e){let t=null;for(let e of p8){let n=null;if(e.m.startsWith(`npc_`)?n=`npc`:e.m.startsWith(`stall_`)?n=`stall`:e.m===`player_stand`?n=`stand`:e.m in tx&&e.m!==`gateway_zigzag`?n=`wonder`:e.m in m8&&(n=`door`),!n)continue;let r=ev[e.m],i=n===`npc`?3.4:n===`wonder`?Math.max(r.w,r.d)*.55+3.4:Math.max(r.w,r.d)*.5+2.6,a=Math.hypot(this.x-e.x,this.z-e.z),o=n===`wonder`?a+1.8:a,s=t?t.kind===`wonder`?t.dist+1.8:t.dist:1/0;a<=i&&o<s&&(t={kind:n,label:r.label,place:e,wonderId:n===`wonder`?e.m:void 0,dist:a})}for(let n=0;n<i8.length;n++){let r=i8[n],i=this.portalClosed(n);if(!r.gate&&!r.ferry&&!i)continue;let[a,o]=a8(r);if(a!==e&&o!==e)continue;let s=Math.hypot(this.x-r.x,this.z-r.z);s<=(r.gate&&i?8:6.2)&&(!t||s<t.dist)&&(t={kind:`gate`,label:r.gate?`${r.gate.charAt(0).toUpperCase()+r.gate.slice(1)} Toll Gate`:r.ferry?`Coracle Ferry`:`City Road`,portalIndex:n,portal:r,targetDistrict:a===e?o:a,dist:s})}return t}},mx=2.3,hx=1.9,gx=.42,_x=8,vx=class{k=new X;group=new li;stations=[];solids=[];people=[];live=[];w;d;constructor(e,t,n,r,i,a=`gold`){this.w=e,this.d=t;let o=(e-4.4)/2,s=t/2-.3;this.k.box(e,.4,t,`sand`,{y:-.4}).box(e-.8,.04,t-.8,n).box(3.2,.06,t-3.4,i,{y:.01,z:.6}).box(3.5,.05,t-3.1,a,{y:.005,z:.6}).box(e,5.2,.7,r,{z:-s}).box(e,.5,.8,`graniteDark`,{z:-s}).box(3.8,.1,1.2,`ochre`,{z:s-.1});for(let n of[-1,1])this.k.box(.7,4.6,t,r,{x:n*(e/2-.3)}).box(o,1.4,.6,r,{x:n*(e/2-o/2),z:s}).box(.55,2.8,.75,`ochreDark`,{x:n*2.1,z:s});this.stations.push({label:`Step outside`,x:0,z:t/2-1.2,open:`exit`})}solid(e,t,n,r){return this.solids.push([e,t,n,r]),this}station(e,t,n,r){return this.stations.push({label:e,x:t,z:n,open:r}),this}table(e,t,n,r,i=1.05,a=`wood`){return this.k.box(n,i,r,`woodDark`,{x:e,z:t}).box(n+.15,.13,r+.15,a,{x:e,y:i,z:t}),this.solid(e,t,n,r)}pillars(e,t,n=`ochre`){for(let r of e)for(let e of t)this.k.box(.75,.35,.75,`graniteDark`,{x:r,z:e}).cyl(.24,.28,4.1,n,{x:r,y:.35,z:e}).box(.9,.28,.9,`ochreDark`,{x:r,y:4.45,z:e}),this.solid(r,e,.7,.7);return this}lamps(...e){for(let[t,n]of e)this.k.cyl(.04,.04,1.1,`iron`,{x:t,y:3.4,z:n},5).cyl(.24,.14,.24,`gold`,{x:t,y:3.2,z:n}).ball(.14,`gold`,{x:t,y:3.48,z:n,mat:`glow`},0);return this}jars(e,...t){for(let[n,r]of t)this.k.cyl(.3,.42,.7,e,{x:n,z:r}).cyl(.2,.3,.2,e,{x:n,y:.7,z:r}).cyl(.26,.2,.12,`gold`,{x:n,y:.9,z:r}),this.solid(n,r,.8,.8);return this}banner(e,t,n){let r=.75-this.d/2;return this.k.box(t,2.2,.1,n,{x:e,y:2.1,z:r}).box(t+.2,.18,.16,`gold`,{x:e,y:4.3,z:r}).ball(.42,`gold`,{x:e,y:3.25,z:r+.1,s:[1,1,.25]},0),this}person(e,t,n,r=0,i,a=!1){let o=wy(e,{seed:41+this.people.length,...i?{variant:i}:{}});if(o.position.set(t,0,n),o.rotation.y=r,a)for(let e of[`legL`,`legR`])o.getObjectByName(e).rotation.x=-1.45;return o.userData.y=a?-.25:0,this.people.push(o),this.group.add(o),this.solid(t,n,.7,.7)}pile(e,t,n){let r=yx(e),i=t.map(([e,t,n])=>{let i=r.clone();return i.position.set(e,t,n),this.group.add(i),i});return this.live.push(e=>{let t=n(e)*i.length;i.forEach((e,n)=>{e.visible=n<t})}),this}finish(e){let{group:t,w:n,d:r,stations:i,people:a,live:o}=this;t.name=`interior:${e}`,t.add(this.k.finish(`shell`));let s=new wu(.52,.72,24).rotateX(-Math.PI/2),c=i.map(e=>{let n=new us(s,new To({color:e.open===`exit`?Y.verdigris:Y.gold,transparent:!0,opacity:.65,side:2}));return n.position.set(e.x,.09,e.z),t.add(n),n}),l=new wf(0xffcb80,2.2,n+8,1.4);return l.position.set(0,4.2,-1.5),t.add(l),{kind:e,group:t,depth:r,stations:i,colliders:this.solids,bounds:[1.2-n/2,n/2-1.2,1.2-r/2,r/2-.9],spawn:[0,r/2-2.4],exitZ:r/2-1.25,update(e,t){a.forEach((t,n)=>{t.position.y=t.userData.y+Math.sin(e*2.2+n)*.03}),c.forEach((t,n)=>t.scale.setScalar(.94+Math.sin(e*3+n*1.4)*.08));for(let e of o)e(t)}}}};function yx(e){let t=new X;if(e===`betel`)t.cyl(.4,.3,.42,`ochreDark`).ball(.34,`betelGreen`,{y:.46,s:[1,.6,1]},0);else if(e===`pepper`)t.ball(.42,`sand`,{y:.32,s:[1,.78,1]}).cone(.2,.22,`pepper`,{y:.58});else if(e===`textile`)for(let e=0;e<3;e++)t.box(.8,.2,.6,[`indigo`,`rose`,`verdigris`][e],{y:e*.21});else e===`porcelain`?t.cyl(.2,.32,.5,`cream`).cyl(.33,.33,.14,`porcelainBlue`,{y:.16}).cyl(.22,.14,.16,`cream`,{y:.5}):t.box(.7,.4,.5,`woodDark`).box(.74,.1,.54,`gold`,{y:.4}).ball(.14,`gemRed`,{y:.6},0);return t.finish(`cargo:${e}`)}var bx=e=>h2[e.home].chest?u4(e)/h2[e.home].chest:0,xx={loft:[10,9,`earth`,`plasterShade`,`road`],canal:[13,10,`plaster`,`plaster`,`verdigris`],townhouse:[16,12,`wood`,`graniteLight`,`indigo`],haveli:[20,14,`cream`,`dressedStone`,`vermilion`]};function Sx(e){let[t,n,r,i,a]=xx[e],o=new vx(t,n,r,i,a,e===`loft`?`sand`:`gold`),[s,c]=[t/2-2,n/2-2.2],l=e===`townhouse`||e===`haveli`;o.k.box(1.5,.14,2.6,`sand`,{x:-s,y:.45,z:-c}).box(1.3,.16,2.1,a,{x:-s,y:.59,z:.2-c}).box(1,.18,.45,`cream`,{x:-s,y:.62,z:-c-1});for(let e of[-1,1])for(let t of[-1,1])o.k.cyl(.09,.07,.7,l?`gold`:`woodDark`,{x:e*.72-s,z:t*1.25-c},6);o.solid(-s,-c,1.5,2.6).station(`Charpoy · sleep`,1.6-s,.5-c,`sleep`),o.k.box(1.5,.7,.9,`wood`,{x:s,z:-c-.5}).cyl(.45,.45,1.5,`woodDark`,{x:s+.75,y:.7,z:-c-.5,rz:Math.PI/2}).box(.3,.35,.95,`gold`,{x:s,y:.5,z:-c-.48}),o.solid(s,-c-.5,1.5,.9).pile(`pepper`,[[s-1.3,0,-c-.6],[s-2.1,0,-c-.6],[s-1.7,.5,-c-.6]],bx).station(`Chest`,s-.2,.9-c,{kind:`chest`}),o.table(s+.2,1,1,1.8,.8).station(`Ledger desk`,s-1.2,1,{kind:`home`}),o.k.box(.6,.08,.8,`cream`,{x:s+.1,y:.94,z:1}),o.lamps([-t/4,.4],[t/4,.4]);let u=(e,t,r)=>{let i=t.finish(`trophy`);i.position.set(e,3,.7-n/2),o.group.add(i),o.live.push(e=>{i.visible=r(e)})};e2.forEach((e,t)=>u((t-2.5)*.78,new X().cyl(.32,.32,.1,`gold`,{rx:Math.PI/2},10).cyl(.2,.2,.06,t%2?`indigo`:`vermilion`,{z:.1,rx:Math.PI/2}),t=>t.stands[e]!==void 0));for(let e of[1,2])u((e-1.5)*1.1,new X().geom(new td(.36,.07,5,12),`woodDark`,{y:1.1}).box(.7,.07,.07,`wood`,{y:1.06}).box(.07,.7,.07,`wood`,{y:.75}),t=>t.cart>=e);if(e===`loft`?o.k.box(1.6,.06,.9,`sand`,{x:-s,y:.02,z:1.4}):o.jars(e===`canal`?`terracotta`:`porcelainBlue`,[-s-.3,n/2-1.9],[s+.3,n/2-1.9]),e===`canal`&&o.k.box(.9,.06,n-5.4,`canal`,{x:-s-.3,y:.03,z:1}).ball(.2,`rose`,{x:-s-.3,y:.12,z:1},0),e===`townhouse`){o.pillars([-4.2,4.2],[-2,3],`wood`);for(let e=0;e<4;e++)o.k.box(.9,.5,.6,[`rose`,`indigo`,`turmeric`,`verdigris`][e],{x:(e-1.5)*1.1,y:.75,z:1-n/2});o.table(0,1-n/2,4.6,.7,.6)}if(e===`haveli`){o.pillars([-5.4,5.4],[-3.6,0,3.6],`cream`).banner(-5.2,2,`indigo`).banner(5.2,2,`indigo`).lamps([-3.4,-3.6],[3.4,-3.6]);for(let e of[-1,1])o.k.box(.1,2,.1,`gold`,{x:e*1.3,y:.6,z:-4.6});o.k.box(2.8,.18,1,`wood`,{y:.6,z:-4.6}).box(2.6,.2,.9,`vermilion`,{y:.78,z:-4.6}).box(3,.16,.2,`gold`,{y:2.6,z:-4.6}),o.solid(0,-4.6,2.8,1)}return o}var Cx={guild:function(){let e=new vx(16,13,`plaster`,`dressedStone`,`vermilion`);e.pillars([-3.9,3.9],[-3.4,2.2]).lamps([-2.4,-3.5],[2.4,-3.5],[-4.2,.4],[4.2,.4]).banner(0,3.4,`vermilion`),e.table(0,-4.6,4.6,1.25,1.1).table(-6.4,-.6,1,3.1).table(6.4,-.6,1,3.1).person(`npc_guild_elder`,0,-5.45).person(`npc_broker`,7.2,-.6,-Math.PI/2),e.k.box(1.1,.08,.75,`cream`,{x:-.9,y:1.24,z:-4.55}).cyl(.05,.07,.65,`gold`,{x:.7,y:1.24,z:-4.6},6).box(.7,.05,.05,`gold`,{x:.7,y:1.85,z:-4.6}).box(.16,2.1,3.2,`woodDark`,{x:-7.25,y:1.8,z:-.6}).cyl(.6,.6,.16,`wood`,{x:6.5,y:1.8,z:-1.5,rx:1.3},10).cyl(.14,.14,.3,`gold`,{x:6.5,y:1.75,z:-1.45,rx:1.3});for(let[t,n]of[[-1.5,2.75],[-.4,2.75],[.5,2.1]])e.k.box(.08,.7,.85,`cream`,{x:-7.1,y:n,z:t});for(let t of[.38,1.02])e.k.cyl(.16,.12,.06,`gold`,{x:t,y:1.56,z:-4.6});e.k.box(1.2,.7,1.2,`granite`,{x:-6.2,z:3.6}).cone(.6,1.2,`ochre`,{x:-6.2,y:1.9,z:3.6},6).box(1.1,.14,1.1,`gold`,{x:-6.2,y:1.8,z:3.6}).cyl(.24,.12,.16,`gold`,{x:-6.2,y:.7,z:3.6}).ball(.16,`gold`,{x:-6.2,y:1.04,z:3.6,mat:`glow`},0);for(let[t,n]of[[-6.7,3.1],[-5.7,3.1],[-6.7,4.1],[-5.7,4.1]])e.k.cyl(.07,.07,1.1,`granite`,{x:t,y:.7,z:n},5);return e.solid(-6.2,3.6,1.2,1.2).jars(`terracotta`,[-5.6,-5.1],[5.6,-5.1]).station(`Guild Banker · loans`,0,-3.1,{kind:`guild`}).station(`Contract Board`,-5.1,-.6,{kind:`guild`}).station(`Cartwright · bigger carts`,5.1,-.6,{kind:`guild`}).station(`Temple Gift Shrine`,-4.8,3.4,{kind:`guild`})},tavern:function(){let e=new vx(16,12,`wood`,`plasterShade`,`terracotta`);e.table(0,-3.9,6,1).person(`npc_broker`,0,-4.9,0,`weaver`).pillars([-3.6,3.6],[-1.4,3],`woodDark`).lamps([-5.4,.6],[5.4,.6],[-2,-3],[2,-3],[0,1.4]).jars(`terracotta`,[-6.4,-4.4],[-5.4,-4.4],[-6.4,-3.4],[6.4,-4.4]);for(let t of[-2,-1,1,2])e.k.cyl(.2,.14,.3,t%2?`terracotta`:`gold`,{x:t*1.1,y:1.18,z:-3.9});e.k.cyl(.34,.4,.5,`iron`,{y:1.18,z:-3.9}).ball(.2,`gold`,{y:1.2,z:-3.6,mat:`glow`},0);for(let t of[-1,1]){let n=t*5.6;e.table(n,.8,1.9,1.2,.75);for(let t of[-.5,2.1])e.k.box(1.9,.4,.5,`wood`,{x:n,z:t});e.solid(n,-.5,1.9,.5).solid(n,2.1,1.9,.5);for(let t of[-.5,.5])e.k.cyl(.14,.1,.2,`cream`,{x:n+t,y:.9,z:.8+t/3})}return e.person(`npc_crowd`,5.6,-.6,0,`foreigner`,!0).person(`npc_farmer`,-5.6,-.6,0,`ferryman`,!0).person(`npc_crowd`,-5.9,2.2,Math.PI,`pilgrim`,!0).station(`Innkeeper · spiced tea`,0,-2.4,{kind:`tavern`}).station(`Traveler’s table`,3.9,.8,{kind:`tavern`,table:!0})},warehouse:function(){let e=new vx(17,13,`sand`,`dressedStone`,`road`,`sand`);return Ty.filter(e=>e!==`horse`).forEach((t,n)=>{let r=(n-2)*2.9,i=-4.2;e.k.box(2.2,.16,1.5,`wood`,{x:r,z:i}).box(2.2,.1,1.5,`wood`,{x:r,y:1.25,z:i});for(let t of[-1,1])e.k.box(.14,2.4,1.5,`woodDark`,{x:r+t*1.1,z:i});e.solid(r,i,2.3,1.5).pile(t,[0,1,2,3,4,5,6,7].map(e=>[r+(e&1?.48:-.48),e<4?.16:1.35,i+(e&2?-.35:.4)]),e=>e.chest[t]*l4(t)/40)}),e.table(-6.2,1,1.1,2.8).person(`npc_broker`,-7.2,1,Math.PI/2,`saraf`).pillars([-3.6,3.6],[-.6],`woodDark`).lamps([-4.6,1],[4.6,1],[0,-2.4]),e.k.box(.7,.08,.9,`cream`,{x:-6.2,y:1.18,z:1}).box(1.6,1.2,1.6,`wood`,{x:6.2,z:1.6}).box(1.2,.9,1.2,`ochreDark`,{x:6.2,y:1.2,z:1.6}).box(1.3,1,1.3,`wood`,{x:6.3,z:3.4}),e.solid(6.2,1.6,1.6,1.6).solid(6.3,3.4,1.3,1.3).jars(`terracotta`,[6.4,-.6]).station(`Storekeeper · your chest`,-4.7,1,{kind:`chest`})},foreign_house:function(){let e=new vx(20,14,`plaster`,`plasterShade`,`porcelainBlue`);for(let t of[-6,0,6])e.k.prism([[-2.3,0],[-2.3,2.4],[-1.4,3.6],[0,4.2],[1.4,3.6],[2.3,2.4],[2.3,0]],.12,`ochreLight`,{x:t,z:-6.3}).prism([[-1.9,0],[-1.9,2.3],[-1.1,3.3],[0,3.8],[1.1,3.3],[1.9,2.3],[1.9,0]],.16,`indigo`,{x:t,z:-6.28}).box(3.2,.05,2.6,t?`rose`:`gold`,{x:t,y:.02,z:-2.6}),e.table(t,-4.4,3.4,1);e.person(`npc_italian`,-6,-5.4).person(`npc_persian`,0,-5.4).person(`npc_portuguese`,6,-5.4).pillars([-3,3],[-4.6],`cream`).pillars([-8,8],[4.2],`cream`).jars(`porcelainBlue`,[-8.4,1],[-8.4,2.4],[-7.2,1.7]).lamps([-3,-2.4],[3,-2.4],[-5.5,2],[5.5,2]),e.k.box(1,.1,.7,`cream`,{x:-6.4,y:1.18,z:-4.4}).cone(.2,.3,`pepper`,{x:-5.2,y:1.18,z:-4.4}).cyl(.16,.16,.1,`gold`,{x:.6,y:1.18,z:-4.4}).box(.9,.08,.6,`cream`,{x:-.5,y:1.18,z:-4.4}).box(.5,.3,.3,`horseBay`,{x:6,y:1.18,z:-4.4}),e.k.box(.1,2.6,4,`vermilion`,{x:9.25,y:1.5,z:-.6});for(let[t,n,r,i]of[[.7,1.6,2.5,-.6],[.9,.4,2.9,-1.6],[.35,.7,3.6,-1.9],[.8,.2,1.8,-1.2],[.8,.2,1.8,0]])e.k.box(.14,t,n,`horseGrey`,{x:9.2,y:r,z:i});return e.k.cyl(1.2,1,.9,`woodDark`,{x:5.4,z:1.8},10).cyl(1.3,1.3,.12,`wood`,{x:5.4,y:.9,z:1.8},10).cyl(.14,.14,.5,`gold`,{x:5.4,y:1.12,z:1.8,rz:Math.PI/2}),e.solid(5.4,1.8,2.2,2.2).station(`Messer Lorenzo · the voyage`,-6,-2.9,{kind:`npc`,npcId:`marco_aniello_ferraro`}).station(`Khwaja Behruz · hundi`,0,-2.9,{kind:`npc`,npcId:`khwaja_mir_hasan`}).station(`Dom Gaspar · warhorses`,6,-2.9,{kind:`npc`,npcId:`duarte_vaz`}).station(`Vitthala auction table`,3.4,1.8,{kind:`stand`,at:`vitthala_bazaar`})},palace_hall:function(){let e=new vx(20,18,`ochreLight`,`dressedStone`,`vermilion`);e.pillars([-6.6,6.6],[-4.6,-.6,3.4],`vermilion`).banner(-5.6,2.4,`indigo`).banner(5.6,2.4,`indigo`).lamps([-3,-2],[3,-2],[-3,3],[3,3]),e.k.box(8,.4,2.8,`granite`,{z:-7.1}).box(5,.35,2.2,`graniteLight`,{y:.4,z:-7.3}).box(1.9,.7,1.1,`gold`,{y:.75,z:-7.4}).box(1.9,1.9,.3,`vermilion`,{y:1.3,z:-7.95}).cone(1.9,1.1,`gold`,{y:4,z:-7.4},8);for(let t of[-1,1])e.k.cyl(.1,.1,3.4,`gold`,{x:t*1.5,y:.7,z:-6.8});e.solid(0,-7.1,8,2.8);for(let t of[-1,1])for(let n of[0,1,2,3]){let r=t*4.4,i=-3.9+n*2.3,a=t>0&&n===0;e.k.box(1.2,.5,1.2,`woodDark`,{x:r,z:i}).box(1.1,.14,1.1,a?`gold`:`indigo`,{x:r,y:.5,z:i,...a?{mat:`glow`}:{}}).box(.2,1.3,1.2,a?`gold`:`wood`,{x:r+t*.55,y:.5,z:i}),a?e.solid(r,i,1.2,1.2):e.person(`npc_scholar_poet`,r,i,-t*Math.PI/2,void 0,!0).solid(r,i,1.2,1.2)}return e.person(`npc_scholar_poet`,-2.4,-4.9).table(7.2,6.4,1,2.2,.8).person(`npc_broker`,8.2,6.4,-Math.PI/2,`saraf`),e.k.box(.6,.08,1,`cream`,{x:7.1,y:.94,z:6.4}),e.station(`Allasani Peddana · the eighth seat`,-1.4,-4,{kind:`npc`,npcId:`allasani_peddana`}).station(`Royal Scribe · betel charter`,5.7,6.4,{kind:`stand`,at:`pan_supari`})}},wx=(e,t=`loft`)=>(e===`home`?Sx(t):Cx[e]()).finish(e),Tx=(e,t,n)=>e.colliders.some(([e,r,i,a])=>Math.abs(t-e)<i/2+gx&&Math.abs(n-r)<a/2+gx);function Ex(e,t,n,r,i){let[a,o,s,c]=e.bounds,{x:l,z:u}=t,d=Math.max(a,Math.min(o,l+n*_x*i)),f=Math.max(s,Math.min(c,u+r*_x*i));return Tx(e,d,u)||(t.x=d),Tx(e,t.x,f)||(t.z=f),t.vx=(t.x-l)/Math.max(i,.001),t.vz=(t.z-u)/Math.max(i,.001),Math.hypot(n,r)>.05&&(t.heading=Math.atan2(n,r)),t.z>=e.exitZ&&Math.abs(t.x)<=hx&&r>.2}var e5=(e,t,n)=>e.stations.map(e=>({...e,dist:Math.hypot(t-e.x,n-e.z)})).filter(e=>e.dist<=mx).sort((e,t)=>e.dist-t.dist)[0]??null,t5={1:`stall_spice`,2:`stall_spice`,6:`hemakuta_hill`,7:`mahanavami_dibba`,11:`stall_porcelain`,20:`ramaswamy_road_crier`},n5=e=>p8.find(t=>(t.id??t.m)===e),r5=(e,t)=>r8.find(n=>Math.abs(e-n.x)<=n.w/2&&Math.abs(t-n.z)<=n.d/2).id,i5=e=>p8.filter(t=>t.m.startsWith(`stall_`)&&r5(t.x,t.z)===e);function a5(e){if(e.ending||e.destitute||t3(e).length)return null;let t=t5[e.level];e.level===9&&!e.seen.includes(`soolai_bazaar`)&&(t=`stall_gem`),e.level===12&&(t=e.cash<a4(e,`porcelain`,`vitthala_bazaar`)?`musical_hall`:`stall_porcelain`),(e.level===8||!t&&e.level>8&&e.level<18&&e.cash>=1.6*(m2[e.cart+1]?.price??1/0))&&(t=`guild_hall`),e.level===18&&e.day===Q.courtDay&&(t=`allasani_peddana`),e.level===19&&u6(e)&&(t=`marco_aniello_ferraro`);let n=t?n5(t):i5(l3(e))[0],r=r5(n.x,n.z);return r!==e.at&&e.watches<1?null:{at:r,place:n}}function o5(e){let t=a5(e);if(!t)return null;if(t.at===e.at)return{x:t.place.x,z:t.place.z,place:t.place};let n=c3(e,t.at)?.first;if(!n)return null;let r=i8[s8(e.at,n)],i=r8.find(e=>e.id===n).spawn,a=r.gate||r.ferry?0:2;return r.axis===`x`?{x:r.x+Math.sign(i[0]-r.x)*a,z:r.z,place:null}:{x:r.x,z:r.z+Math.sign(i[1]-r.z)*a,place:null}}var s5=wb.maxX-wb.minX,c5=wb.maxZ-wb.minZ,l5=(e,t)=>Math.floor(e-wb.minX)+Math.floor(t-wb.minZ)*s5,u5=e=>({x:wb.minX+e%s5+.5,z:wb.minZ+Math.floor(e/s5)+.5}),d5,f5;function p5(e){let t=`${e.x},${e.z}`;if(f5?.key===t)return f5.steps;d5??=Uint8Array.from({length:s5*c5},(e,t)=>{let{x:n,z:r}=u5(t);return+!!fx(n,r)});let n=new Int16Array(s5*c5).fill(-1),r=e.place&&ev[e.place.m],i=r?Math.max(r.w,r.d)/2+1.5:1.5,a=[];for(let t=0;t<s5*c5;t++){let{x:r,z:o}=u5(t);d5[t]||Math.hypot(r-e.x,o-e.z)>i||e.place&&r5(r,o)!==r5(e.x,e.z)||(n[t]=0,a.push(t))}for(let e=0;e<a.length;e++)for(let t of[1,-1,s5,-s5]){let r=a[e]+t;r>=0&&r<s5*c5&&!d5[r]&&n[r]===-1&&(n[r]=n[a[e]]+1,a.push(r))}return f5={key:t,steps:n},n}function m5(e,t,n,r){let i=Math.ceil(Math.hypot(n-e,r-t)*3);for(let a=1;a<=i;a++)if(d5[l5(e+(n-e)*a/i,t+(r-t)*a/i)])return!1;return!0}function h5(e,t,n){let r=p5(e),i=(e,t)=>{let n=e;for(let i=-t;i<=t;i++)for(let a=-t;a<=t;a++){let t=e+i+a*s5;(r[t]??-1)>=0&&(r[n]===-1||r[t]<r[n])&&(n=t)}return n},a=l5(t,n);r[a]===-1&&(a=i(a,2));let o=u5(i(a,1));for(;r[a]>0;){a=i(a,1);let e=u5(a);m5(t,n,e.x,e.z)&&(o=e)}return o.x===u5(a).x&&o.z===u5(a).z?e:o}var g5=[`adaptive`,`full`,`minimal`,`off`],_5={adaptive:`Smart`,full:`Full`,minimal:`Hints`,off:`Off`},v5=e=>e&&g5.includes(e)?e:`adaptive`,y5=new Set([1,2,3,5,6,7,8,10,11,12,18,19,20]),b5=e=>y5.has(e),x5=e=>b5(e)?0:e<=9?5.5:3.5;function S5(e,t,n=0){return t===`full`?!0:t===`minimal`||t===`off`?!1:b5(e.level)||n>0}function C5(e,t=`full`,n=0){if(t3(e).length||t===`off`||t===`minimal`||t===`adaptive`&&!b5(e.level)&&n<=0)return null;if(e.level===1)return`work`;let r=e.at===`vitthala_bazaar`?C4(e):e.at===`anegundi`?w4(e):0;if(h3(e).some(t=>{let n=a3(e,t);return n===`sell`||n===`buy`&&!Z[t].spoil&&!_3(e,t)&&e.cash-a4(e,t)>=r}))return`trade`;if(e.watches<1)return`sleep`;let i=a5(e);return i?.at===e.at&&i.place.m.startsWith(`stall_`)?`work`:null}var w5=e=>e.level===1?`work`:`trade`,T5=.4,E5=-.15;function e7(){let e=new li;e.name=`player_root`;let t=new us(new sc(.62,20),new To({color:Y.ink,transparent:!0,opacity:.22,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.03;let n=new us(new wu(.68,.8,24),new To({color:Y.gold,transparent:!0,opacity:.52,side:2,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.04;let r=new li;r.name=`hidden_pointer`;let i=(e,t,n,r)=>{let i=new us(new lc(e,t,16),new To({color:n,transparent:!0,depthTest:!1,depthWrite:!1}));return i.rotation.x=Math.PI,i.renderOrder=r,i};r.add(i(.56,1,Y.ink,2),i(.38,.68,Y.gold,3)),r.position.y=3.4,r.visible=!1;let a=[0,.5].map(e=>{let t=new us(new wu(.5,.62,24),new To({color:Y.cream,transparent:!0,opacity:0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.visible=!1,{m:t,offset:e}});e.add(t,n,r,...a.map(e=>e.m));let o=-1,s=null,c=null,l=null,u=null,d=null,f=null,p=null,m=null,h=0,g=0,_=0,v=0,y=t=>{s&&e.remove(s),s=wy(`player_trader`,{seed:1,variant:m2[t]?.id??`backpack`}),e.add(s),c=s.getObjectByName(`legL`)??null,l=s.getObjectByName(`legR`)??null,u=s.getObjectByName(`armL`)??null,d=s.getObjectByName(`armR`)??null,f=s.getObjectByName(`cargo`)??null,p=s.getObjectByName(`wheelL`)??null,m=s.getObjectByName(`wheelR`)??null,o=t};return y(0),{group:e,setHidden(e){r.visible=e},sync(r,i,s,b,x,S,C=!1){let w=C?0:r.cart;w!==o&&y(w),e.position.x=i,e.position.z=s,e.rotation.y=b;let T=!C&&ex(i,s);if(_+=((T?T5:0)-_)*Math.min(1,S*9),x>.15){h+=S*x*(T?2.6:1.8);let e=Math.sin(h)*(T?.36:.58);c&&(c.rotation.x=e),l&&(l.rotation.x=-e),u&&(u.rotation.x=-e*(T?1.3:.65)),d&&(d.rotation.x=e*(T?1.3:.65)),p&&(p.rotation.x+=S*x*2.5),m&&(m.rotation.x+=S*x*2.5),g=Math.abs(Math.sin(h))*.08}else c&&(c.rotation.x*=.8),l&&(l.rotation.x*=.8),u&&(u.rotation.x*=.8),d&&(d.rotation.x*=.8),g*=.8;e.position.y=(C?0:y8(i,s))+g-_,t.position.y=.03-g+_,n.position.y=.04-g+_,t.visible=n.visible=_<.2,v+=S*(x>.15?1.2:.55);for(let t of a){if(t.m.visible=_>.2,!t.m.visible)continue;let n=(v+t.offset)%1;t.m.position.y=E5-e.position.y,t.m.scale.setScalar(.7+n*1.6),t.m.material.opacity=.55*(1-n)*Math.min(1,_/T5)}if(f){let e=Math.max(1,m2[r.cart]?.cap??20),t=Math.min(1,s4(r)/e);f.scale.y=.2+t*.8}}}}function t7(e){let t=new li,n=new To({color:e===`npc`?Y.gold:e===`door`?Y.vermilion:e===`wonder`?Y.gemCyan:Y.cream});if(e===`npc`){let e=new us(new oc(.16,.45,.16),n);e.position.y=.25;let r=new us(new oc(.16,.16,.16),n);r.position.y=-.14,t.add(e,r)}else if(e===`wonder`){let e=new us(new Su(.38,0),n),r=new us(new td(.52,.06,6,16),new To({color:Y.gold}));r.rotation.x=Math.PI/2,t.add(e,r)}else{let e=new us(new Su(.24,0),n);t.add(e)}return t}function n7(){let e=new li;e.name=`guide`;let t=(e,t)=>new To({color:e,transparent:!0,opacity:t,depthWrite:!1,side:2,fog:!1}),n=new li;n.name=`guide_arrow`;let r=(e,n,r)=>{let i=new us(new Tu(new sl([[0,1.15],[.95,-.15],[.36,-.15],[.36,-1],[-.36,-1],[-.36,-.15],[-.95,-.15]].map(([t,n])=>new U(t*e,n*e)))).rotateX(Math.PI/2),t(n,1));return i.position.y=r,i};n.add(r(1.18,Y.ink,0),r(.96,Y.gold,.03));let i=new li;i.name=`guide_beacon`;let a=new us(new cc(.5,.9,16,12,1,!0).translate(0,8,0),t(Y.gold,.3)),o=new li;for(let[e,n,r]of[[1.15,2,Y.ink],[.85,1.5,Y.gold]]){let i=new us(new lc(e,n,4).rotateX(Math.PI),t(r,1));i.renderOrder=r===Y.gold?2:1,o.add(i)}i.add(a,o),e.add(n,i);let s=0;return{group:e,sync(t,r,a,c,l){if(e.visible=t!==null,!t)return;let u=Math.atan2(t.turn.x-r,t.turn.z-a);s+=Math.atan2(Math.sin(u-s),Math.cos(u-s))*Math.min(1,l*9);let d=2.3+Math.sin(c*4)*.22;n.visible=Math.hypot(t.x-r,t.z-a)>4.5,n.position.set(r+Math.sin(s)*d,y8(r,a)+.16,a+Math.cos(s)*d),n.rotation.y=s,i.position.set(t.x,0,t.z),o.position.y=t.h+2.4+Math.sin(c*3)*.4,o.rotation.y=c*1.4}}}var r7={1:{share:.4,pace:.9,browse:1},2:{share:.7,pace:1,browse:1},3:{share:1,pace:1.05,browse:1.15},4:{share:.55,pace:1.25,browse:.35}},i7=1.3,a7=[{district:`hampi_bazaar`,count:15,variants:[`pilgrim`,`shopper`,`porter`],nodes:[{x:-68,z:-30,next:[1,2],poi:[-78,-30]},{x:-58,z:-33,next:[0,3,7],poi:[-67,-39]},{x:-58,z:-27,next:[0,4],poi:[-54.5,-21]},{x:-40,z:-32,next:[1,4,5,7],poi:[-33,-39]},{x:-41,z:-27,next:[2,3,8,9],poi:[-35,-21]},{x:-22,z:-30,next:[3,4,8],poi:[-25,-21]},{x:-59,z:-12,next:[9],poi:[-70,-10]},{x:-47,z:-40,next:[1,3],poi:[-46,-47]},{x:-27,z:-25,next:[4,5],poi:[-25,-21]},{x:-48,z:-13,next:[6,4]}]},{district:`krishna_bazaar`,count:11,variants:[`shopper`,`porter`,`pilgrim`],nodes:[{x:-48,z:3,next:[1,2,5,6]},{x:-51,z:16,next:[0,2,3],poi:[-57,16]},{x:-44,z:15,next:[0,1,4,5],poi:[-38,18]},{x:-51,z:29,next:[1,4],poi:[-59,26]},{x:-44,z:30,next:[2,3],poi:[-36,27]},{x:-36,z:11,next:[0,2],poi:[-33,5]},{x:-62,z:15,next:[0,7],poi:[-67,8]},{x:-63,z:22,next:[6],poi:[-73,19]}]},{district:`pan_supari`,count:15,variants:[`shopper`,`pilgrim`,`porter`],nodes:[{x:-64,z:57,next:[1,2,7],poi:[-73,46]},{x:-46,z:57,next:[0,2,3,8]},{x:-57,z:62,next:[0,1,7],poi:[-58,47]},{x:-27,z:57,next:[1,4,5,8],poi:[-32,72]},{x:-8,z:53,next:[3,5,6],poi:[-8,44]},{x:-5,z:60,next:[3,4,6],poi:[-3,66]},{x:18,z:56,next:[4,5],poi:[19,45]},{x:-76,z:59,next:[0,2],poi:[-70,70]},{x:-40,z:62,next:[1,3],poi:[-43,72]}]},{district:`moorish_quarter`,count:17,variants:[`foreigner`,`porter`,`shopper`],nodes:[{x:106,z:57,next:[1]},{x:88,z:57,next:[0,2,3,7]},{x:73,z:55,next:[1,3,4,7],poi:[76,43]},{x:60,z:57,next:[1,2,4,5]},{x:60,z:42,next:[2,3,6],poi:[76,43]},{x:49,z:54,next:[3],poi:[50,48]},{x:60,z:20,next:[4],poi:[60,8]},{x:75,z:61,next:[1,2],poi:[81,65]}]},{district:`vitthala_bazaar`,count:14,variants:[`foreigner`,`porter`,`shopper`,`pilgrim`],nodes:[{x:45,z:-30,next:[1,2,5],poi:[46,-50]},{x:59,z:-30,next:[0,2,3,4]},{x:53.5,z:-42,next:[0,1,7],poi:[58,-46]},{x:74,z:-33,next:[1,4,6],poi:[73,-40]},{x:66,z:-26,next:[1,3,5],poi:[67,-20]},{x:59,z:-14,next:[0,4],poi:[60,8]},{x:84,z:-33,next:[3],poi:[86,-41]},{x:54,z:-53,next:[2],poi:[64,-54]}]},{district:`soolai_bazaar`,count:12,variants:[`shopper`,`pilgrim`,`foreigner`],nodes:[{x:-7,z:-30,next:[1,2,4]},{x:2,z:-34,next:[0,2,3],poi:[1,-40]},{x:4,z:-26,next:[0,1,3,4],poi:[2,-21]},{x:18,z:-31,next:[1,2,5],poi:[12,-39]},{x:-3,z:-26,next:[0,2],poi:[2,-21]},{x:20,z:-36,next:[3],poi:[23,-42]}]},{district:`kamalapura`,count:10,variants:[`porter`,`shopper`,`pilgrim`],nodes:[{x:-16,z:93,next:[1,7],poi:[-16,88]},{x:-16,z:101,next:[0,2,3,4]},{x:-24,z:101,next:[1],poi:[-30,101]},{x:-8,z:102,next:[1,4],poi:[-2,102]},{x:-16,z:108,next:[1,3,5,6]},{x:-34,z:108,next:[4],poi:[-34,118]},{x:2,z:108,next:[4],poi:[4,118]},{x:-8,z:95,next:[0,1],poi:[-2,93]}]},{district:`anegundi`,count:7,variants:[`foreigner`,`porter`,`pilgrim`],nodes:[{x:64,z:-87,next:[1],poi:[64,-78.5]},{x:64,z:-93,next:[0,2,3,4,5]},{x:48,z:-93,next:[1],poi:[46,-99]},{x:78,z:-93,next:[1],poi:[80,-102]},{x:76,z:-81,next:[1],poi:[76,-86]},{x:56,z:-103,next:[1],poi:[52,-108]}]}];function o7(e,t,n){let r=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return r<-Math.PI&&(r+=Math.PI*2),e+r*n}function s7(){let e=new li;e.name=`ambient_crowds`;let t=iv(1520),n=[],r=(e,n,r)=>{let i=e[n].next;if(i.length<=1)return i[0]??n;let a=i.filter(e=>e!==r),o=a.length>0&&t()<.82?a:i;return o[Math.floor(t()*o.length)]},i=100;for(let a of a7)for(let o=0;o<a.count;o++){let s=a.variants[o%a.variants.length],c=wy(`npc_crowd`,{seed:i++,variant:s});c.scale.setScalar(.88+t()*.16);let l=Math.floor(t()*a.nodes.length),u=r(a.nodes,l,-1),d=t(),f=(t()-.5)*2.2,p=(t()-.5)*2.2,m=a.nodes[l],h=a.nodes[u],g=m.x+(h.x-m.x)*d+f*.5,_=m.z+(h.z-m.z)*d+p*.5,v=h.x+f,y=h.z+p,b=(1.55+t()*1.35)*(s===`porter`?.8:s===`foreigner`?1.05:1);c.position.set(g,0,_),e.add(c),n.push({group:c,rank:o/a.count,foreign:s===`foreigner`,nodes:a.nodes,from:l,to:u,prev:l,x:g,z:_,tx:v,tz:y,heading:Math.atan2(v-g,y-_),speed:b,baseSpeed:b,wait:t()<.25?.6+t()*2.4:0,lookTarget:null,laneX:f,laneZ:p,phase:t()*Math.PI*2,legL:c.getObjectByName(`legL`)??null,legR:c.getObjectByName(`legR`)??null,armL:c.getObjectByName(`armL`)??null,armR:c.getObjectByName(`armR`)??null,head:c.getObjectByName(`head`)??null})}return{group:e,update(e,i){let{share:a,pace:o,browse:s}=r7[i];for(let c=0;c<n.length;c++){let l=n[c],u=l.rank<a;if(l.group.visible=u,!u)continue;if(l.wait>0){l.wait-=e,l.lookTarget!==null&&(l.heading=o7(l.heading,l.lookTarget,Math.min(1,e*4.5)));let t=Math.min(1,e*8);l.legL&&(l.legL.rotation.x*=1-t),l.legR&&(l.legR.rotation.x*=1-t),l.phase+=e*2.2,l.armL&&(l.armL.rotation.x=Math.sin(l.phase)*.14),l.armR&&(l.armR.rotation.x=Math.cos(l.phase*.85)*.12),l.head&&(l.head.rotation.y=Math.sin(l.phase*.6)*.28),l.group.position.y*=1-t,l.group.rotation.y=l.heading;continue}let d=l.tx-l.x,f=l.tz-l.z,p=Math.hypot(d,f);if(p<.45){let e=l.nodes[l.to],i=r(l.nodes,l.to,l.from);l.prev=l.from,l.from=l.to,l.to=i,l.laneX=(t()-.5)*2.4,l.laneZ=(t()-.5)*2.4,l.tx=l.nodes[i].x+l.laneX,l.tz=l.nodes[i].z+l.laneZ,l.speed=l.baseSpeed*(.85+t()*.3);let a=(e.poi?.52:.16)*s;if(t()<a){l.wait=1.4+t()*3.4;let r=null;for(let e=Math.max(0,c-14);e<Math.min(n.length,c+14);e++){let t=n[e];if(e!==c&&t.group.visible&&t.wait>.5&&Math.hypot(t.x-l.x,t.z-l.z)<2.4){r=Math.atan2(t.x-l.x,t.z-l.z),t.lookTarget=Math.atan2(l.x-t.x,l.z-t.z);break}}l.lookTarget=r??(e.poi?Math.atan2(e.poi[0]-l.x,e.poi[1]-l.z):null);continue}l.lookTarget=null}let m=d/(p||1),h=f/(p||1);for(let e=Math.max(0,c-12);e<Math.min(n.length,c+12);e++){let t=n[e];if(e===c||!t.group.visible)continue;let r=l.x-t.x,i=l.z-t.z,a=r*r+i*i;if(a>.01&&a<1.3){let e=(1.15-Math.sqrt(a))*.65,t=1/Math.sqrt(a);m+=r*t*e,h+=i*t*e}}let g=Math.hypot(m,h)||1,_=l.speed*o*(i===3&&l.foreign?i7:1),v=Math.min(p,_*e);l.x+=m/g*v,l.z+=h/g*v,l.heading=o7(l.heading,Math.atan2(m,h),Math.min(1,e*6.5)),l.group.position.x=l.x,l.group.position.z=l.z,l.group.rotation.y=l.heading,l.phase+=e*_*3.4;let y=Math.sin(l.phase)*.48;l.legL&&(l.legL.rotation.x=y),l.legR&&(l.legR.rotation.x=-y),l.armL&&(l.armL.rotation.x=-y*.7),l.armR&&(l.armR.rotation.x=y*.7),l.head&&(l.head.rotation.y=Math.sin(l.phase*.35)*.14),l.group.position.y=Math.abs(Math.sin(l.phase))*.05}}}}function c7(){let e=new X().box(4,.16,3,`dressedStone`).box(3.4,.06,2.4,`sand`,{y:.16});for(let t of[-1.8,1.8]){for(let n of[-1.3,1.3])e.box(.18,1.1,.18,`wood`,{x:t,y:.16,z:n}).ball(.14,`gold`,{x:t,y:1.36,z:n},0);e.box(.07,.07,2.6,`sand`,{x:t,y:.95})}for(let t of[-1.3,1.3])e.box(3.6,.07,.07,`sand`,{y:.95,z:t});return e.box(.16,2,.16,`woodDark`,{y:.16,z:-.6}).box(1.5,.8,.12,`plaster`,{y:1.5,z:-.5}).box(1.1,.14,.14,`vermilion`,{y:1.94,z:-.46}).box(.7,.1,.14,`vermilion`,{y:1.68,z:-.46}).finish(`vacant`)}function l7(){let e=new li;e.name=`living_city`;let t=[],n=(e,n)=>{let r=e.clone(),i=n&&r.getObjectByName(n);return i&&t.push({part:i,rest:i.rotation.x}),r},r=(e,t,n)=>e<0?t:e+(t-e)*(1-Math.exp(-n*3)),i=wy(`imperial_banner_arch`),a=g8.map(t=>{let r=t.m===`imperial_banner_arch`?n(i,`pennants`):wy(t.m);return r.position.set(t.x,0,t.z),r.rotation.y=t.ry??0,e.add(r),{obj:r,tier:t.tier,k:-1}}),o=c7(),s=f2.map(e=>wy(`player_stand`,{variant:e})),c=wy(`npc_broker`,{seed:5,variant:`weaver`});c.position.set(0,.28,-.35);for(let e of s)e.add(c.clone());let l=p8.filter(e=>e.m===`player_stand`).map(t=>{let r=new li;r.name=`stand:${t.id}`,r.position.set(t.x,0,t.z),r.rotation.y=t.ry??0;let i=t7(`stall`),a={vacant:n(o)};f2.forEach((e,t)=>{a[e]=n(s[t],`banner`)});let c=new li;return r.add(c,i),e.add(r),{at:t.id,shown:c,marker:i,looks:a,look:``,k:-1}}),u=p8.filter(e=>e.m===`house_residence`).map(t=>{let n=wy(t.m,{variant:t.variant});n.name=`home:${t.id}`,n.position.set(t.x,0,t.z),n.rotation.y=t.ry??0;let r=t7(`door`);return r.position.y=ev.house_residence.h+.85,n.add(r),e.add(n),{id:t.id,obj:n,marker:r,banner:n.getObjectByName(`banner`)}});return{group:e,solid:[...l.map(e=>e.shown),...u.map(e=>e.obj)],update(e,n,i){let o=t4(i);for(let t of a)t.k=r(t.k,+(t.tier===o),e),t.obj.visible=t.k>.02,t.obj.scale.y=Math.max(.02,t.k);for(let t of l){let a=i.stands[t.at]?.mode??`vacant`;a!==t.look&&(t.look&&(t.k=.3),t.look=a,t.shown.clear(),t.shown.add(t.looks[a])),t.k=r(t.k,1,e),t.shown.scale.y=t.k,t.marker.visible=E3(i,t.at),t.marker.position.y=ev.player_stand.h+.85+Math.sin(n*3+t.shown.id)*.18,t.marker.rotation.y=n*1.6}for(let e of u)e.banner.visible=e.id===i.home,e.banner.rotation.z=Math.sin(n*2)*.06,e.marker.rotation.y=n*1.6;t.forEach(({part:e,rest:t},r)=>{e.rotation.x=t+Math.sin(n*1.7+r)*.09})}}}var u7=15,d7=1.25;function f7(e){let t=new X().box(e,.2,.2,`wood`,{x:e/2}).box(.5,.5,.36,`graniteDark`,{x:-.1,y:-.15});for(let n=0;n<6;n++){let r=(n+.5)*e/6;t.box(e/12,.24,.24,n%2?`gold`:`vermilion`,{x:r,y:-.02}),t.prism([[-.36,0],[.36,0],[0,-.62]],.05,n%2?`vermilion`:`gold`,{x:r})}return t.finish(`bar`)}function p7(){return new X().box(1,.8,.36,`gold`,{mat:`glow`}).box(.2,.34,.4,`ink`,{y:.22}).geom(new td(.32,.1,6,10,Math.PI),`iron`,{y:.8}).finish(`padlock`)}function m7(){let e=new li;e.name=`barricades`;let t=i8.map((t,n)=>{let r=r8.find(e=>e.id===a8(t)[t.face??0]).spawn,i=new li;i.position.set(t.x,0,t.z),i.rotation.y=t.axis===`x`?r[0]>t.x?Math.PI/2:-Math.PI/2:r[1]>t.z?0:Math.PI;let[a,o,s]=t.gate?[1.4,3.2,5.25]:[-t.half,t.half*2,0],c=f7(o);c.position.set(a,1.15,s);let l=wy(`npc_royal_guard`,{seed:n+1}),u=p7();return i.add(c,l,u,new X().box(.34,1.7,.34,`granite`,{x:a,z:s}).box(.34,1.2,.34,`granite`,{x:a+o,z:s}).finish(`posts`)),e.add(i),{p:t,i:n,boom:c,guard:l,lock:u,mid:a+o/2,side:t.gate?4.8:t.half-.6,yaw:i.rotation.y,z:s,open:0}}),n={group:e,onLift:()=>{},update(e,r,i,a,o){for(let s of t){let t=S4(i,s.p.edge)!==null,c=Math.hypot(a-s.p.x,o-s.p.z)<u7;t?s.open=0:(c||s.open>0)&&(s.open===0&&n.onLift(s.i),s.open=Math.min(1,Math.max(1e-4,s.open+e/1.1)));let l=s.open*s.open*(3-2*s.open);s.boom.rotation.z=l*d7,s.guard.position.set(s.mid+(s.side-s.mid)*l,0,s.z+.9),s.lock.visible=t,s.lock.position.set(s.mid,3.2+Math.sin(r*2.4+s.i)*.14,s.z),s.lock.rotation.y=Math.sin(r*1.2+s.i)*.5-s.yaw}}};return n}var h7=r8.find(e=>e.id===`anegundi`);function g7(e,t){let n=Math.imul(e+131,374761393)+Math.imul(t+733,668265263);return(((n=(n^n>>>13)*0x4bf19f61)^n>>>16)>>>0)/4294967296}function _7(){let e=new li;e.name=`terrain`;let t=wb.minX,n=wb.maxX,r=wb.minZ,i=wb.maxZ,a=[],o=[],s=new K,c=(e,t,n,r,i=0)=>{s.setHex(r),i!==0&&s.offsetHSL(0,0,i);let c=e,l=e+1,u=t,d=t+1;a.push(c,n,u,c,n,d,l,n,d,c,n,u,l,n,d,l,n,u);for(let e=0;e<6;e++)o.push(s.r,s.g,s.b)};for(let e=t;e<n;e+=1){let t=Tb(e+.5),n=Eb(e+.5);for(let a=r;a<i;a+=1){let r=e+.5,i=a+.5;if(E8(r,i))continue;let o=g7(e,a),s=(o-.5)*.035;if(i<=t&&i>=n)c(e,a,-.78,Y.sand,s*.5);else if(i>t&&i<=t+1.6||i<n&&i>=n-1.4)c(e,a,-.05,Y.sand,s);else if(i<n-1.4)r>h7.x-h7.w/2?c(e,a,0,x8(r,i)?Y.road:o<.3?Y.graniteDark:o<.62?Y.granite:Y.earth,s):c(e,a,.15,Y.granite,s);else if(T8(r,i))c(e,a,-.22,Y.canal,s*.35);else if(x8(r,i))c(e,a,.02,Y.road,s*.5);else if(w8(r,i))c(e,a,-.18,Y.canal,s*.4);else if(r<e8.x0&&i>-3&&i<35){let t=Math.floor(e/4)+Math.floor(a/4)&1?Y.verdigris:Y.paddy;c(e,a,0,t,s)}else if(r>=e8.x0&&r<=e8.x1&&i>=e8.z0&&i<=e8.z1)c(e,a,.05,Y.graniteDark,s);else if(i>88)c(e,a,0,Math.floor(e/6)+Math.floor(a/6)&1?Y.sand:Y.earth,s);else if(r<e8.x1&&i>e8.z1){let t=r>-82&&r<26&&i>38&&i<78?Y.earth:Y.verdigris;c(e,a,0,t,s*.7)}else c(e,a,0,Y.verdigris,s)}}let l=new po;l.setAttribute(`position`,new eo(a,3)),l.setAttribute(`color`,new eo(o,3)),l.computeVertexNormals();let u=new us(l,rv.solid);u.name=`terrain:ground`,u.receiveShadow=!0,e.add(u);let d=new Cu(n-t,24,28,6);d.rotateX(-Math.PI/2);let f=d.getAttribute(`position`).count,p=new Float32Array(f*3),m=new K(Y.river);for(let e=0;e<f;e++)m.toArray(p,e*3);d.setAttribute(`color`,new wa(p,3));let h=new us(d,rv.water);h.name=`terrain:river`,h.position.set(0,-.28,-69),h.receiveShadow=!0,e.add(h);let g=new X,_=iv(1509),v=(e,t,n,r,i)=>{g.ball(1,`graniteDark`,{x:e,y:i*.22,z:t,s:[n,i*.56,r],ry:_()*Math.PI},1);let a=e+(_()-.5)*n*.7,o=t+(_()-.5)*r*.7;g.ball(1,`graniteRust`,{x:a,y:i*.48,z:o,s:[n*.68,i*.52,r*.66],ry:_()*Math.PI},1);let s=2+Math.floor(_()*3);for(let a=0;a<s;a++){let o=_()*Math.PI*2,s=(.15+_()*.45)*Math.min(n,r),c=2.6+_()*3.8,l=i*(a===0?.86:.45+_()*.35),u=a===0?`graniteLight`:_()>.5?`granite`:`graniteRust`;g.ball(c,u,{x:e+Math.cos(o)*s,y:l,z:t+Math.sin(o)*s,s:[1.1+_()*.45,.62+_()*.32,.9+_()*.4],ry:_()*Math.PI},0)}};for(let[e,n,r,i]of[[-100,12,20,24],[-43,10,19,20],[-14,12,22,28],[19,11,20,22],[51,13,23,30],[83,12,19,21],[114,12,18,19]])v(t-11-_()*3,e,n,r,i);for(let[e,t,n,r]of[[-78,19,8,6.5],[-35,20,7,5.2],[11,19,7,4.8],[54,20,8,5.8],[89,19,9,7.2]])v(e,i+20+_()*3,t,n,r);for(let[e,t,r,i]of[[-100,13,20,27],[-43,12,20,25],[-11,14,22,32],[23,12,18,24],[83,13,16,22],[114,12,17,18]])v(n+11+_()*3,e,t,r,i);for(let[e,t,n,i]of[[-70,22,10,25],[-27,27,12,34],[22,22,10,23],[67,26,12,31]])v(e,r-9-_()*2,t,n,i);g.box(22,.08,l8*2,`road`,{x:n+10,y:.02,z:57}).cyl(.32,.38,4.8,`ochre`,{x:n-1.2,z:52.6},6).cyl(.32,.38,4.8,`ochre`,{x:n-1.2,z:61.4},6).box(.55,1.5,.14,`vermilion`,{x:n-1.2,y:3.3,z:52.9}).box(.55,1.5,.14,`gold`,{x:n-1.2,y:3.3,z:61.1}),e.add(g.finish(`perimeter_hills`));let y=new fd({color:3680288,roughness:.85}),b=new fd({color:0xd9c49c,roughness:.7}),x=n-t+42,S=i-r+38,C=new us(new oc(x+6,7,S+6),y);C.position.set(0,-4,0),e.add(C);let w=2.6,T=(t,n,r,i)=>{let a=new us(new oc(t,1.8,n),b);a.position.set(r,-.2,i),a.receiveShadow=!0,e.add(a)};T(x+w*2,w,0,-(S/2)-w/2),T(x+w*2,w,0,S/2+w/2),T(w,S,-(x/2)-w/2,0),T(w,S,x/2+w/2,0);let E=new us(new oc(22,1,.35),new fd({color:Y.gold,roughness:.4,metalness:.4}));return E.position.set(0,.1,S/2+w+.15),e.add(E),{group:e,waterMesh:h,update(e){h.position.y=-.28+Math.sin(e*1.4)*.04}}}function v7(e,t,n,r=1){if(t.length===0)return null;let i=function(e){let t=null;return e.traverse(e=>{!t&&e instanceof us&&(t=e)}),t}(wy(e,{seed:r,...n?{variant:n}:{}}));if(!i)return null;let a=new Ss(i.geometry,i.material,t.length);a.name=`instanced:${e}${n?`:${n}`:``}`,a.castShadow=i.castShadow,a.receiveShadow=i.receiveShadow;let o=new ci;return t.forEach((e,t)=>{o.position.set(e.x,e.y??0,e.z),o.rotation.set(0,e.ry??0,0),o.scale.set(e.sx??1,e.sy??1,e.sz??1),o.updateMatrix(),a.setMatrixAt(t,o.matrix)}),a.instanceMatrix.needsUpdate=!0,a}function y7(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c===0)return Math.hypot(e-n,t-r);let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+l*o),t-(r+l*s))}function b7(e,t,n){if(e<wb.minX+2.5||e>wb.maxX-2.5||t<-56.8||t>wb.maxZ-3.5||e>=t8.x0-2&&e<=t8.x1+2&&t>=t8.z0-2&&t<=t8.z1+2)return!1;for(let r of u8)for(let i=0;i<r.length-1;i++){let[a,o]=r[i],[s,c]=r[i+1];if(y7(e,t,a,o,s,c)<4.7+n)return!1}for(let r of c8){let[i,a,o,s]=r.line;if(y7(e,t,i,a,o,s)<2.2+n)return!1}for(let r of i8)if(Math.hypot(e-r.x,t-r.z)<r.half+3+n)return!1;for(let r of p8){let i=ev[r.m],a=Math.max(i.w,i.d)*.55+n;if(Math.hypot(e-r.x,t-r.z)<a)return!1;let[o,s]=h8(r);if(r.m in m8&&Math.hypot(e-o,t-s-1)<3.5+n)return!1}return!0}function x7(){let e=new li;e.name=`scatter`;let t=iv(1509),n=[],r=[],i=[],a=[];for(let e of c8){let[o,s,c,l]=e.line,u=c-o,d=l-s,f=Math.hypot(u,d),p=Math.atan2(-d,u);if(e.kind===`wall`){let e=Math.max(1,Math.round(f/8)),t=f/e;for(let r=0;r<e;r++){let i=(r+.5)/e;n.push({x:o+u*i,z:s+d*i,ry:p,sx:t/8})}}else{let e=Math.max(1,Math.ceil(f/3.2));for(let n=0;n<e;n++){let c=(n+.5)/e,l={x:o+u*c+(t()-.5)*.4,z:s+d*c+(t()-.5)*.4,ry:t()*Math.PI*2,sx:.72+t()*.25,sy:.85+t()*.55,sz:.72+t()*.25},f=n%3;f===0?r.push(l):f===1?i.push(l):a.push(l)}}}let o=t=>{t&&e.add(t)};o(v7(`wall_segment`,n)),o(v7(`boulder_cluster`,r,`a`,11)),o(v7(`boulder_cluster`,i,`b`,22)),o(v7(`boulder_cluster`,a,`c`,33));let s=[],c=[],l=[],u=[];for(let e=0;e<960;e++){let e=wb.minX+3+t()*(wb.maxX-wb.minX-6),n=-56.5+t()*(wb.maxZ- -59-6);if(b7(e,n,1.4)){if(n<-48&&s.length<72){let r=.85+t()*.35;s.push({x:e,z:n,ry:t()*Math.PI*2,sx:r,sy:r,sz:r})}else if(e<e8.x0-2&&n>-2&&n<e8.z1-1){if(t()<.65&&c.length<76){let r=.85+t()*.35;c.push({x:e,z:n,ry:t()*Math.PI*2,sx:r,sy:r,sz:r})}else if(s.length<112){let r=.85+t()*.35;s.push({x:e,z:n,ry:t()*Math.PI*2,sx:r,sy:r,sz:r})}}else if(l.length<16&&b7(e,n,4.2)&&t()<.14){let r=.85+t()*.25;l.push({x:e,z:n,ry:t()*Math.PI*2,sx:r,sy:r,sz:r})}else if(u.length<120&&t()<.45)u.push({x:e,z:n,ry:t()*Math.PI*2,sx:.7+t()*.75,sy:.6+t()*.65,sz:.7+t()*.75});else if(s.length<150&&t()<.35){let r=.8+t()*.35;s.push({x:e,z:n,ry:t()*Math.PI*2,sx:r,sy:r,sz:r})}}}for(let e=0;e<60;e++){let e=wb.minX+4+t()*(24-wb.minX),n=Eb(e)-4-t()*34;u.push({x:e,z:n,ry:t()*Math.PI*2,sx:1+t()*1.2,sy:.9+t()*1.1,sz:1+t()*1.2})}return o(v7(`tree_palm`,s,`default`,41)),o(v7(`tree_banana`,c,`default`,52)),o(v7(`tree_banyan`,l,`default`,63)),o(v7(`boulder_single`,u,`default`,74)),e}var S7={4:{sunColor:0xffe0b5,skyColor:0xf4dfb8,sunIntensity:2.35,hemiIntensity:1.55,sunPos:[80,56,36],glowIntensity:.15},3:{sunColor:0xfff5e4,skyColor:0xead6b0,sunIntensity:2.65,hemiIntensity:1.68,sunPos:[26,98,28],glowIntensity:0},2:{sunColor:0xffe6bc,skyColor:0xecd09e,sunIntensity:2.45,hemiIntensity:1.58,sunPos:[-32,84,34],glowIntensity:.12},1:{sunColor:0xffa86a,skyColor:0xdd9a70,sunIntensity:2.05,hemiIntensity:1.25,sunPos:[-82,44,38],glowIntensity:1.35},0:{sunColor:9742558,skyColor:3290708,sunIntensity:.95,hemiIntensity:.7,sunPos:[-48,68,-28],glowIntensity:2.1}},C7={summer:{sky:0xf0c27a,sun:0xffd08a,mix:.18,light:1.08,fog:7e-4,glow:0},monsoon:{sky:0x9fb0b4,sun:0xc8d4dc,mix:.42,light:.74,fog:.0018,glow:.3},festival:{sky:0xf2a45a,sun:0xffb870,mix:.24,light:1,fog:9e-4,glow:.9},harvest:{sky:0xf3d488,sun:0xffe7a6,mix:.2,light:1.02,fog:6e-4,glow:0}},w7=new K(0xdfd2b8),T7=new K(0xc08a5c),E7=new K(0xe0a070),e9=1.4,t9=2,n9=.1;function r9(){let e=new vi;e.background=new K(Y.sand),e.fog=new _i(Y.sand,.001);let t=new uf(0xfff1d6,0x9a6a43,1.6);e.add(t);let n=new ep(0xffe2b0,2.5);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-5e-4,Object.assign(n.shadow.camera,{left:-128,right:128,top:128,bottom:-128,near:1,far:420}),n.position.set(80,56,36).multiplyScalar(e9),e.add(n);let r=new li;r.name=`exterior_valley`,e.add(r);let i=_7();r.add(i.group);let a=x7();r.add(a);let o=[],s=[],c=[];for(let e=0;e<p8.length;e++){let t=p8[e];if(t.m===`player_stand`||t.m===`house_residence`)continue;let n=wy(t.m,{seed:t.seed??e+1,...t.variant?{variant:t.variant}:{}});n.position.set(t.x,0,t.z),n.rotation.y=t.ry??0,r.add(n);let i=ev[t.m];if(!t.m.startsWith(`npc_`)&&i.h>t9&&o.push(n),t.m.startsWith(`npc_`)){let a=t7(`npc`);a.position.set(t.x,i.h+.75,t.z),r.add(a),s.push({obj:a,baseY:i.h+.75,phase:e*.9}),c.push({kind:`npc`,obj:n,baseY:0,phase:e*1.1})}else if(t.m.startsWith(`stall_`)||t.m in m8&&!(t.m in tx)){let n=t7(t.m in m8?`door`:`stall`);n.position.set(t.x,i.h+.85,t.z),r.add(n),s.push({obj:n,baseY:i.h+.85,phase:e*.7})}else if(t.m in tx&&t.m!==`gateway_zigzag`){let n=t7(`wonder`),a=Math.max(2.2,i.h+1.1);n.position.set(t.x,a,t.z),r.add(n),s.push({obj:n,baseY:a,phase:e*.55})}else if(t.m===`coracle`)n.position.y=-.22,c.push({kind:`coracle`,obj:n,baseY:-.22,phase:.4});else if(t.m===`warhorse`)c.push({kind:`horse`,obj:n,baseY:0,phase:1.7});else if(t.m===`coracle_jetty`||t.m===`anegundi_bastion`){let a=n.getObjectByName(t.m===`coracle_jetty`?`boat`:`banner`);if(a&&c.push({kind:t.m===`coracle_jetty`?`boat`:`banner`,obj:a,baseY:a.position.y,phase:e*.8}),t.m===`coracle_jetty`){let n=t7(`door`);n.position.set(t.x,i.h+.85,t.z),r.add(n),s.push({obj:n,baseY:i.h+.85,phase:e*.7})}}}let l=l7();r.add(l.group),o.push(...l.solid);let u=r.getObjectByName(`garlands`),d=wy(`npc_broker`,{seed:5,variant:`musician`});d.position.z=-.9,u.add(d);let f=s7();r.add(f.group);let p=m7();r.add(p.group);let m=e7();e.add(m.group);let h=n7();r.add(h.group);let g=new Map,_=null,v=new K(2759960),y=new K(Y.sand),b=new K(Y.sand),x=new K,S=new K(0xffe2b0),C=new K(0xffe2b0),w=n.position.clone(),T=0,E=new W(0,Math.sin(mb),Math.cos(mb)),D=new hp,O=new W,k=0,A={scene:e,player:m,onBarLift:()=>{},setInside(t,n){if(_&&e.remove(_.group),_=null,t){let r=t===`home`?`home:${n}`:t;_=g.get(r)??wx(t,n),g.set(r,_),e.add(_.group)}return r.visible=!_,_},update(r,a,d,g,A,ee,j=!0){if(T+=r,m.sync(a,d,g,A,ee,r,_!==null),_){m.setHidden(!1),k=0,_.update(T,a),e.background=v,e.fog instanceof _i&&(e.fog.color.copy(v),e.fog.density=4e-4),rv.glow.emissiveIntensity=1.6;return}(k-=r)<=0&&(k=n9,D.set(O.copy(m.group.position).setY(m.group.position.y+t9),E),m.setHidden(D.intersectObjects(o,!0).length>0)),i.update(T);let M=t4(a);f.update(r,M),l.update(r,T,a),u.visible=a.stands.hampi_bazaar!==void 0,p.update(r,T,a,d,g);let N=j?o5(a):null;h.sync(N&&{x:N.x,z:N.z,h:N.place?ev[N.place.m].h:4,turn:h5(N,d,g)},d,g,T,r);for(let e of s)e.obj.position.y=e.baseY+Math.sin(T*3+e.phase)*.18,e.obj.rotation.y=T*1.6+e.phase;for(let e of c)if(e.kind===`coracle`)e.obj.position.y=e.baseY+Math.sin(T*1.8+e.phase)*.06,e.obj.rotation.z=Math.sin(T*1.1)*.05;else if(e.kind===`npc`){let t=e.obj.getObjectByName(`head`);t&&(t.rotation.y=Math.sin(T*1.2+e.phase)*.16)}else if(e.kind===`horse`){let t=e.obj.getObjectByName(`head`);t&&(t.rotation.x=Math.sin(T*1.5+e.phase)*.08)}else e.kind===`boat`?(e.obj.position.y=e.baseY+Math.sin(T*1.8+e.phase)*.06,e.obj.rotation.z=Math.sin(T*1.1+e.phase)*.05):e.obj.rotation.y=Math.sin(T*1.6+e.phase)*.14;let P=S7[Math.max(0,Math.min(4,a.watches))]??S7[3],F=C7[n4(a.day)];b.setHex(P.skyColor).lerp(x.setHex(F.sky),F.mix),C.setHex(P.sunColor).lerp(x.setHex(F.sun),F.mix),M===1&&b.lerp(w7,.16),M===4&&(b.lerp(T7,.3),C.lerp(E7,.3));let I=1-Math.exp(-r*.65);y.lerp(b,I),S.lerp(C,I),e.background=y,e.fog instanceof _i&&(e.fog.color.copy(y),e.fog.density+=(Math.max(F.fog,M===4?.0015:8e-4)-e.fog.density)*I),n.color.copy(S),n.intensity+=(P.sunIntensity*F.light-n.intensity)*I,t.intensity+=(P.hemiIntensity*F.light-t.intensity)*I,w.set(...P.sunPos).multiplyScalar(e9),n.position.lerp(w,I),rv.glow.emissiveIntensity+=(P.glowIntensity+F.glow-rv.glow.emissiveIntensity)*I}};return p.onLift=e=>A.onBarLift(e),A}var i9={coin:`🪙`,worth:`💰`,maryada:`★`,watch:`⏳`,heat:`🔥`,load:`🎒`,day:`☀`},a9=e=>e<0?`−${-e}`:`+${e}`,o9=e=>[e.watches&&`${i9.watch}${e.watches}`,e.coin&&i9.coin+a9(e.coin),e.maryada&&i9.maryada+a9(e.maryada),e.heat&&i9.heat+a9(e.heat)].filter(Boolean).join(` `),s9={1:{mark:`🏛 I`,name:`Timber & Scaffolds`},2:{mark:`🏛 II`,name:`Coronation Boom`},3:{mark:`🏛 III`,name:`Golden Metropolis`},4:{mark:`🏛 IV`,name:`The Long Dusk`}},c9={summer:{icon:`☀️`,name:`Summer`,note:`Coast ships crowd Vitthala: pepper sells high, imports come cheaper.`},monsoon:{icon:`🌧️`,name:`Monsoon`,note:`The river swells and the ferry costs double; betel lush, cloth and pepper tight.`},festival:{icon:`🪔`,name:`Mahanavami`,note:`The Royal Centre pays a fifth more, and every stand booms.`},harvest:{icon:`🌾`,name:`Harvest`,note:`Granaries full: betel and cloth cheap, and the river calm.`}},l9={betel:{icon:`🍃`,name:`Betel`,note:`wilts overnight`},pepper:{icon:`⚫`,name:`Pepper`},textile:{icon:`🧵`,name:`Cloth`},porcelain:{icon:`🏺`,name:`Porcelain`},gem:{icon:`💎`,name:`Gems`},horse:{icon:`🐎`,name:`Warhorse`,note:`eats 🪙10 a day`}},u9={hampi_bazaar:`Hampi Bazaar`,krishna_bazaar:`Krishna Bazaar`,pan_supari:`Pan Supari & Royal Centre`,moorish_quarter:`Moorish Quarter`,vitthala_bazaar:`Vitthala Bazaar`,soolai_bazaar:`Soolai Bazaar`,kamalapura:`Kamalapura`,anegundi:`Anegundi Citadel`},d9={hampi_bazaar:`Hemakuta Garland Stand`,krishna_bazaar:`Canal Cloth Stand`,pan_supari:`Royal Betel Stand`,moorish_quarter:`Caravan Road Stand`,vitthala_bazaar:`Chariot Street Stand`,soolai_bazaar:`Gem Row Stand`,kamalapura:`Caravan Yard Stand`,anegundi:`Anegundi Citadel Stand`},f9={rent:{prompt:`🧺 Stand to rent`,line:`Pilgrims come and go; the rent comes every night.`},tender:{prompt:`📜 Sealed tender`,line:`One sealed bid: the guild weighs your coin and your name.`},auction:{prompt:`🔨 Open auction`,line:`Bid aloud, and know when to walk away.`}},p9=[`Bellary Syndicate`,`Chetti Guild`],m9={moorish_quarter:`Hormuz Factor`,vitthala_bazaar:`Goan Horse Cartel`,anegundi:`Goan Horse Cartel`},h9={"Bellary Syndicate":`Bellary: “Coin is loud, but our name is older.”`,"Goan Horse Cartel":`The Cartel: “Horses, harbours, stands: we buy whatever moves.”`},g9=[`A fair corner. I open!`,`My ship paid for bigger corners than this!`,`My last word, and my uncle will weep!`],_9={volume:{icon:`⚡`,name:`Volume`},fair:{icon:`⚖`,name:`Fair`},luxury:{icon:`✨`,name:`Luxury`}},v9={loft:{name:`Pilgrims’ Loft`,line:`A mat, a lamp, and Virupaksha’s bells for a clock.`},canal:{name:`Canal House`,line:`Cool walls by the water, and a chest with a lock.`},townhouse:{name:`Gem Row Townhouse`,line:`Two floors, a carved door, and neighbours who bow first.`},haveli:{name:`Royal Haveli`,line:`A courtyard, a swing, and the palace drums at dusk.`}},y9=[`A Persian swears this city is bigger than Rome. Nobody here has seen Rome.`,`The elephants get breakfast before the ministers. They also complain less.`,`Honna sold the same river fish twice before noon.`,`Dom Gaspar’s parrot now bargains better than Dom Gaspar.`,`Somebody paid in pepper at the bath-house. Everyone sneezed.`,`The stone chariot does not roll. Pilgrims push it every year.`,`A Nayaka lost his sandals at the temple and left with better ones.`],b9={monsoon_flood:{rumour:`Heavy clouds over the Ghats: betel may run short.`,happened:`The Ghats flooded, and betel is dear everywhere!`},malabar_convoy:{rumour:`A hundred bullocks of pepper are climbing the western road.`,happened:`The convoy is in: pepper is cheap in Hampi and Soolai!`},portuguese_galleon:{rumour:`Sailors swear a horse ship just anchored off Bhatkal.`,happened:`Fresh warhorses landed: cheaper in Vitthala and the Moorish Quarter!`},portuguese_pepper_bid:{rumour:`Dom Gaspar means to fill a whole ship with pepper.`,happened:`Goa is bidding high for pepper in Vitthala!`},deccan_skirmish:{rumour:`War drums by the river: captains may want horses.`,happened:`A border fight! The Royal Centre pays dearly for warhorses.`},royal_preemption:{rumour:`Clerks say the Raya may fix the price of horses.`,happened:`The Raya has fixed the price of horses, and it is low.`},ming_cargo_glut:{rumour:`Crates of blue-and-white are on the road to Vitthala.`,happened:`Ming bowls are stacked to the roof in Vitthala: cheap!`},golconda_find:{rumour:`They are digging bright stones at Vajrakarur.`,happened:`A diamond strike! Gems are cheap in Soolai.`},coromandel_cyclone:{rumour:`Weavers fear a storm along the east coast.`,happened:`A cyclone sank the cloth ships: cloth is dear everywhere!`},flight_to_gems:{rumour:`Nervous nobles are quietly buying stones.`,happened:`Nobles want wealth they can carry: gems are dear everywhere!`}},x9={gauramma_settiti:{name:`Akkamma Settiti`,title:`Elder of the Guild`,greetings:[`Work a little, buy a little, and follow the golden arrow, child.`,`Coin you can borrow; Maryada you must grow, slowly, like areca.`,`Pay what you owe, and watch which doors stay open.`],services:[`guild`,`hundi`]},devanna_saraf:{name:`Sannappa the Touchstone`,title:`Gold-assayer`,greetings:[`Buy a little at a time: each sack makes the next one dearer.`,`Always keep some coin loose for the toll.`,`Panicked men sell at seventy for the hundred. Do not be one.`],services:[`trade`,`hundi`]},basavanna_kadirampura:{name:`Channappa of the Sluice`,title:`Betel grower`,greetings:[`My betel is cheap, but a quarter of it wilts overnight.`,`Every noble at Pan Supari chews our betel.`,`Good harvests fill bellies, even now.`],services:[`trade`]},bibi_zaynab:{name:`Zubeida Bibi`,title:`Master of the looms`,greetings:[`Cloth is cheapest at my door; take some back to Hampi.`,`Never put the whole monsoon in one boat.`,`War is unkind to slow, heavy goods.`],services:[`trade`]},pattanaswami_timmanna:{name:`Pattanaswami Kempanna`,title:`Warden of the Sunka gates`,greetings:[`Every cart into Vitthala pays; an honoured name pays less.`,`One gate for honest men, and no gate for the rest.`,`My guards sleep lightly these days. Keep clean books.`],services:[`trade`]},allasani_peddana:{name:`Allasani Peddana`,title:`Poet of the Raya’s court`,greetings:[`Trade fairly, pedlar, and come back when the new Raya sits.`,`Bring wealth, honour and clean hands on Day ${Q.courtDay}; I will speak.`,`The golden court has passed into poetry.`],services:[`seat`]},kunjali_kozhikode:{name:`Marakkar Moideen`,title:`Spice caravaneer of Calicut`,greetings:[`Monsoon or Portuguese, someone always gets paid to carry pepper.`,`All Mahanavami season, everything here sells a fifth dearer!`,`The coast is thick with permits. Listen before you load.`],services:[`trade`]},khwaja_mir_hasan:{name:`Khwaja Behruz of Hormuz`,title:`Banker`,greetings:[`Peace upon your ledger, friend.`,`My paper fills your cart today, but it grows at night.`,`Clear your debts before the court or the ship asks.`],services:[`hundi`,`trade`]},lim_wei_chen:{name:`Master Tan Boon-Huat`,title:`Porcelain factor of Malacca`,greetings:[`Tap the bowl, not the seller.`,`Nobles at Pan Supari pay double for my blue-and-white.`,`Kings fall; good bowls hold their price.`],services:[`trade`]},nayaka_venkatarama:{name:`Dalavayi Tirumala Nayaka`,title:`Master of the royal stables`,greetings:[`The horse dealers sit north, past Bhima’s Gate.`,`Bring me sound Arab horses, and the crown will pay.`,`The frontier stirs. Be quick with what you own.`],services:[`trade`]},ramaswamy_road_crier:{name:`Singappa the Bell-Crier`,title:`Scout of the southern road`,greetings:[`Kamalapura feeds the city; Vitthala pays for houses!`,`Never cross a toll gate with an empty cart!`,`The road south to Chandragiri stands ready, should the walls break.`],services:[`trade`]},duarte_vaz:{name:`Dom Gaspar de Noronha`,title:`Horse factor from Goa`,greetings:[`Warhorses are not for pedlars, amigo. Earn a name first.`,`Eighteen left Hormuz, fifteen arrived. Shall we discuss the fifteen?`,`When crowns set prices, the bargaining is over.`],services:[`trade`]},marco_aniello_ferraro:{name:`Messer Lorenzo Carafa`,title:`Spice merchant of Venice and Naples`,greetings:[`First your name, amico, then we haggle!`,`You have an eye. One day I sail home, perhaps with a partner.`,`My ship waits until Day ${Q.voyageTo}. Come and see my quiet mountain!`],services:[`voyage`,`trade`]},malla_coracle_ferryman:{name:`Honna of the Coracle`,title:`River boatman`,greetings:[`Anegundi was old before any Raya; mind the boulders.`,`The river takes its fee, and twice over in the monsoon.`,`The northern bank has gone strangely quiet.`],services:[`trade`]},chinnadevi_veena:{name:`Ranganayaki of the Veena`,title:`Virtuoso of Soolai`,greetings:[`Listen at dawn: three whispers in four come true.`,`Nobles linger here for music and gems.`,`When lords trade cloth for diamonds, they are packing.`],services:[`trade`]},nagappa_assayer:{name:`Kallappa of Vajrakarur`,title:`Diamond grader`,greetings:[`Breathe on it: glass keeps your breath, diamond gives it back.`,`Gems are cheapest here, for anyone with ★20.`,`You cannot eat a diamond, but you can run with one.`],services:[`trade`]}},S9={council:{icon:`👑`,name:`Court`,epilogue:`In the temple lists, a patron’s name is still read aloud.`},voyage:{icon:`⛵`,name:`Voyage`,epilogue:`Somewhere in Napoli, a ledger still misspells your name.`},shadow:{icon:`🌙`,name:`Shadow`,epilogue:`On the night road, they still tell stories about you.`},survivor:{icon:`🐂`,name:`Open Road`,epilogue:`Your brass scales still balance, wherever you set them down.`}},C9=[{title:`First Coin`,task:`⚒ Work a shift`,beat:`Dawn at Virupaksha: follow the golden arrow to your first honest coin.`},{title:`First Sack`,task:`⚫ Buy 2 pepper`,beat:`Akkamma nods: carry pepper south, where it sells dear.`},{title:`The South Road`,task:`▲ Sell for a profit`,beat:`The south bar lifts, and the whole road smells of profit.`},{title:`Canal Looms`,task:`Grow richer`,beat:`Weavers along Hiriya Canal now hail you by name.`},{title:`First Crossroads`,task:`Grow richer`,beat:`A temple priest and a street broker both want your hand.`},{title:`Hilltop Pilgrims`,task:`🪔 Climb Hemakuta Hill`,beat:`Thirsty pilgrims climb Hemakuta, and nobody sells them garlands yet.`},{title:`Royal Streets`,task:`🥁 Enter Pan Supari`,beat:`Drums roll from the Mahanavami Dibba: the royal city is open.`},{title:`The Guild Doors`,task:`🚪 Enter the Guild Hall`,beat:`Akkamma swings the great doors wide: carts, helpers, contracts.`},{title:`Soolai Gems`,task:`Grow richer`,beat:`Ranganayaki sings of diamonds, and of those who chase them.`},{title:`Second Crossroads`,task:`Choose your friends`,beat:`A new Raya is crowned, and three strangers know your name.`},{title:`The Sunka Gate`,task:`🚧 Cross into Vitthala`,beat:{council:`The scribe’s seal makes Kempanna bow, then count your coin anyway.`,voyage:`Lorenzo waits beyond the gate with strong wine and a long map.`,shadow:`Your map marks a night road that Kempanna’s guards pretend not to see.`,survivor:`Beyond Kempanna’s gate, half the world is shouting prices.`}},{title:`Foreign Wares`,task:`🏺 Buy porcelain or a horse`,beat:`Ming bowls, Arab horses, singing stones: the sea has come to Hampi.`},{title:`A Bigger Cart`,task:`Grow richer`,beat:{council:`Temple clerks now borrow your weights as the honest measure.`,voyage:`Lorenzo writes your name in his ledger: misspelt, but underlined.`,shadow:`After dusk, men without names bow to you.`,survivor:`Your cart now creaks louder than the temple bells.`}},{title:`The Golden Age`,task:`Grow richer`,beat:`Krishnadevaraya builds canals, and the Bellary Syndicate buys up every barge.`},{title:`The Emperor’s Eyes`,task:`Grow richer`,beat:{council:`Peddana asks how your name would sit in a royal verse.`,voyage:`Lorenzo taps his map where a quiet mountain overlooks a bay.`,shadow:`The Raya’s spies count your carts, and come up one short.`,survivor:`An old bullock-driver shows you the quiet road to Chandragiri.`}},{title:`Mahanavami Fever`,task:`Grow richer`,beat:`Lamps, elephants, silver: all season long the royal city overpays.`},{title:`The Eight Seats`,task:`Grow richer`,beat:`Seven seats are filled, and the Bellary Syndicate already eyes the eighth.`},{title:`The Imperial Court`,task:`👑 Pan Supari on Day ${Q.courtDay}`,beat:{council:`One seat stands empty, and the whole court is looking at you.`,voyage:`The court calls your name, but your eyes keep finding the river.`,shadow:`Come before the throne with clean hands, or do not come.`,survivor:`The drums summon every honest merchant to the throne.`}},{title:`Lorenzo’s Ship`,task:`⛵ Find Lorenzo by Day ${Q.voyageTo}`,beat:{council:`The poets have moved on, but Lorenzo’s ship has not.`,voyage:`The ship is loaded, and one berth carries your misspelt name.`,shadow:`The Goan Horse Cartel owns the harbour, and a ship asks fewer questions.`,survivor:`One ship leaves before the storm, and it has room.`}},{title:`Twilight of Hampi`,task:`🐂 Hold on until Day ${Q.days}`,beat:{council:`The poets have fled; only your ledgers still speak for Hampi.`,voyage:`The last sail is gone, and the Goan Horse Cartel sells to both armies.`,shadow:`No guards are left to dodge, only smoke over Talikota.`,survivor:`Smoke climbs over Talikota, but your oxen already face south.`}}],w9=e=>{let{beat:t}=C9[e.level-1];return typeof t==`string`?t:t[r3(e)]},T9={patron:{icon:`🪔`,label:`Patron’s Oath`,echo:`Your name is chalked beside the lamp.`},hustler:{icon:`🎲`,label:`Street Hustler`,echo:`The broker grins, and the guards notice.`},scribe:{icon:`🪶`,label:`Scribe’s Seal`,echo:`A palace clerk learns to spell your name.`},letter:{icon:`✉`,label:`Venetian Letter`,echo:`Lorenzo kisses both your cheeks.`},nightmap:{icon:`🗺`,label:`Smuggler’s Map`,echo:`The night road is safer for you now.`},waterworks:{icon:`💧`,label:`Sponsor a Canal`,echo:`Water reaches forty new fields.`},corner:{icon:`🐪`,label:`Corner a Caravan`,echo:`Nobody else eats pepper this week.`},syndicate:{icon:`⚓`,label:`Sailors’ Syndicate`,echo:`Twelve captains now drink to you.`},oath:{icon:`👑`,label:`Swear to the Raya`,echo:`Your old sins are struck from the book.`},berth:{icon:`⛵`,label:`Buy a Berth`,echo:`Lorenzo hangs your hammock himself.`},nightking:{icon:`🌙`,label:`Rule the Night Road`,echo:`The court will not seat you now.`},oxen:{icon:`🐂`,label:`Ready the Oxen`,echo:`Whatever falls, your house will travel.`}},E9=e=>o9(c2[e]),eS={worth:i9.worth,maryada:i9.maryada,worked:``,bought:``,sales:``},tS=e=>e.id in eS?`${eS[e.id]}${Math.min(e.have,e.need)}/${e.need}`:``,nS=e=>n3(e).map(tS).filter(Boolean).join(` · `),rS={krishna_locked:i2.krishna_bazaar,city_locked:i2.pan_supari,kamalapura_locked:i2.kamalapura,vitthala_locked:i2.vitthala_bazaar,anegundi_locked:i2.anegundi},iS=e=>e in rS,aS=e=>`🔒 Level ${rS[e]}`,oS={cart:`🛒 Carts`,hire:`🤝 Helpers`,stands:`🧺 Stands`,contracts:`📜 Contracts`,credit:`🏦 Loans`,auctions:`🔨 Auctions`},sS=e=>e===1?[]:[...t2.filter(t=>i2[t]===e).map(e=>`🔓 ${u9[e].split(` &`)[0]}`),...Ty.filter(t=>Z[t].level===e).map(e=>`${l9[e].icon} ${l9[e].name}`),...Object.keys(oS).filter(t=>a2[t]===e).map(e=>oS[e]),...h2.canal.level===e?[`🏠 Homes`]:[]],cS={banished:{badge:`ENDING 1 OF 4 · RUIN`,title:`Beyond the Granite Walls`,story:`Kempanna drops the bar behind you, and no guild knows your name.`,history:`Guilds such as the Ayyavole could blacklist a trader, and Sunka toll-farmers were harsh. A ruined merchant had no safety net.`},chandragiri:{badge:`ENDING 2 OF 4 · EXILE`,title:`The Road South to Chandragiri`,story:`You join the long column south, brass scales wrapped in your shawl.`,rich:`Your oxen carry a whole household safely south to Chandragiri.`,history:`After the Battle of Talikota (23 January 1565) the court left Vijayanagara for Penukonda, and later Chandragiri. In 1567 Cesare Federici found the great bazaars standing silent.`},vesuvius:{badge:`ENDING 3 OF 4 · THE VOYAGE`,title:`The Mountain Across the Sea`,story:`You climb Lorenzo’s quiet mountain for the view, and the mountain coughs.`,history:`Vesuvius buried Pompeii in AD 79 and erupted again in 1631. Between them, in September 1538, Monte Nuovo rose overnight across the Bay of Naples. In 1748 the diggers at Pompeii found no Vijayanagara gold, as far as they admitted.`},council:{badge:`ENDING 4 OF 4 · GLORY`,title:`The Eighth Elephant`,story:`Peddana sings your fair weights, and the Raya offers the eighth seat.`,history:`Krishnadevaraya’s Ashtadiggajas, the “eight elephants” of his court, were Telugu poets, Allasani Peddana among them. In the Amuktamalyada he urged kings to improve harbours and welcome foreign merchants.`}};function lS(e){let t=v2.slice(0,v2.indexOf(n4(e.day))+1).map(e=>c9[e].icon).join(``),n=S9[r3(e)];return`🏠 ${v9[e.home].name} · 🧺 ${Object.keys(e.stands).length} · ${t} · ${n.icon} ${n.name}`}var uS={time_for_money:{title:`Time for Money`,lesson:`A wage is certain, but a day has only four watches.`,modern:`salaries are steady; savings put to work can grow.`},employer_risk:{title:`Employer’s Risk`,lesson:`Your worker is paid on slow days too, and you are not.`,modern:`payroll is owed whether or not customers come.`},spatial_arbitrage:{title:`Spatial Arbitrage`,lesson:`The pepper did not change; the place did.`,modern:`supply chains earn by closing gaps between places.`},liquidity_vs_solvency:{title:`Liquidity vs. Solvency`,lesson:`You are rich in cargo and cannot pay for dinner.`,modern:`profitable firms still fail when the cash runs out.`},leverage_spiral:{title:`Leverage`,lesson:`The loan grew while you slept.`,modern:`interest multiplies good luck and bad alike.`},comparative_advantage:{title:`Opportunity Cost`,lesson:`Every load of betel is a load of cloth you left behind.`,modern:`the true price of anything is the next best thing.`},monopoly_preemption:{title:`State Pre-emption`,lesson:`One buyer, and he owns the army.`,modern:`a price is only free when someone else may bid.`},carrying_cost:{title:`Carrying Cost`,lesson:`Stock is not savings: betel rots and horses eat.`,modern:`warehouses, waste and delay all cost money.`},asymmetric_information:{title:`Asymmetric Information`,lesson:`Someone knew that ship was not coming.`,modern:`ask who profits when you believe a rumour.`},fixed_overhead:{title:`Fixed Overhead`,lesson:`The rent comes whether or not the pilgrims do.`,modern:`a busy shop still fails when rent eats the margin.`},sealed_bid:{title:`Sealed Bidding`,lesson:`A good name is worth coin in a sealed envelope.`,modern:`contracts go to trust as well as to price.`},winners_curse:{title:`The Winner’s Curse`,lesson:`Whoever wins an auction has guessed the highest, and often too high.`,modern:`set your limit before the bidding starts.`},social_capital:{title:`Social Capital`,lesson:`No coin opened the gem guild; kept promises did.`,modern:`a good credit record opens doors that cash cannot.`}},dS={lamps:`🪔 Light a lamp`,scribe:`🪶 Keep accounts`,water:`💧 Pay a water-carrier`,sluice:`🧮 Count tolls`,errand:`📜 Run an errand`,groom:`🐘 Groom elephants`,translate:`🗣 Interpret`,guide:`🚶 Guide pilgrims`},fS=e=>`${dS[e]} · ${o9(_2[e])}`,pS={ended:`This tale is already told.`,destitute:`You have nothing left.`,level_locked:`Not yet.`,already_hired:`Already working for you.`,not_hired:`They do not work for you.`,licence:`They want a better name first.`,vitthala_only:`Sold only in Vitthala.`,cash:`Not enough 🪙.`,capacity:`Your 🎒 is full.`,stock:`None to sell.`,not_adjacent:`Too far for one walk.`,no_watches:`Day is done. Sleep [N].`,toll:`Not enough 🪙 for the toll. Sell something.`,fare:`Not enough 🪙 for the ferry. Sell something.`,credit:`No one will lend to you now.`,max:`No cart is grander than yours.`,contract:`Not possible now.`,choice:`That road has closed.`,stand:`No such bid to make here.`,stand_owned:`This stand is already yours.`,stand_tried:`One bid a day. Try again tomorrow.`,pledge:`You pledged fair prices to the guild.`,deed_done:`Done for today.`,deed_away:`You must be there.`,home_owned:`You live here already.`,home_full:`Too much in store. Sell some first.`,chest_none:`The loft has no chest. Rent a better home.`,chest_horse:`A warhorse will not go in a chest.`,chest_full:`The chest is full.`,porter:`No daylight left.`,nightRun:`No daylight left.`,seat:`The court is not ready for you.`,voyage:`The ship is not ready for you.`};function $(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}var mS=e=>e.replaceAll(`🪙`,`<i class="ht-coin">🪙</i>`),hS=`<button class="ht-btn" data-act="close" aria-label="Close">✕</button>`,gS=(e,t=``)=>`<div class="ht-modal-head"><div><div class="ht-modal-title">${e}</div>${t&&`<div class="ht-sub">${t}</div>`}</div>${hS}</div>`,_S=(e,t=!0,n=640)=>`<div class="ht-backdrop" ${t?`data-act="close-backdrop"`:``}><div class="ht-panel ht-modal" style="max-width:${n}px;">${e}</div></div>`,vS=e=>{let t=b2.find(t=>t.id===e);return`${l9[t.good].icon} ${t.shock>0?`▲`:`▼`}`},yS={hampi_bazaar:`Hampi`,krishna_bazaar:`Krishna`,pan_supari:`Royal`,moorish_quarter:`Moorish`,vitthala_bazaar:`Vitthala`,soolai_bazaar:`Soolai`,kamalapura:`Kamalapura`,anegundi:`Anegundi`},bS=(e,t)=>Math.max(1,Math.ceil(Z[e].base*p2[e][t]*(1+Q.spread))),xS=(e,t)=>Math.max(1,Math.floor(Z[e].base*p2[e][t]*Math.exp(-Z[e].impact)*(1-Q.spread)));function SS(e,t,n){let r=t2.map((e,t)=>({d:e,i:t})).filter(({d:t})=>!x4(e,t));if(r.length<2)return``;let i=t2.indexOf(e.at),a=a4(e,t),o=o4(e,t),s=Math.round(e.avgCost[t]),c=null,l=null;for(let{d:n,i}of r){if(n===e.at)continue;let r=xS(t,i),a=bS(t,i);(!c||r>c.p)&&(c={d:n,p:r}),(!Z[t].importOnly||n===`vitthala_bazaar`)&&(!l||a<l.p)&&(l={d:n,p:a})}return e.inv[t]>0?c&&c.p>Math.max(o,s)?`<div class="ht-sub ht-route">▲ ${yS[c.d]}</div>`:``:n!==`vitthala_only`&&c&&c.p>a?`<div class="ht-sub ht-route">→ ▲ ${yS[c.d]}</div>`:n!==`vitthala_only`&&l&&l.p<a&&xS(t,i)>l.p?`<div class="ht-sub">▼ ${yS[l.d]}</div>`:``}function CS(e){let t=t2.map((e,t)=>({d:e,i:t})).filter(({d:t})=>!x4(e,t)),n=new Map;for(let{d:e}of t)n.set(e,{cheap:``,dear:``,carry:``});if(t.length<2)return n;for(let r of h3(e)){let i=null,a=null;for(let{d:e,i:n}of t){let t=bS(r,n),o=xS(r,n);(!Z[r].importOnly||e===`vitthala_bazaar`)&&(!i||t<i.p)&&(i={d:e,p:t}),(!a||o>a.p)&&(a={d:e,p:o})}if(!i||!a||a.d===i.d||a.p<=i.p)continue;let o=l9[r].icon;n.get(i.d).cheap+=o,e.inv[r]>0&&a.d!==e.at?n.get(a.d).carry+=o:n.get(a.d).dear+=o}return n}var wS=class{root;cb;panel={kind:`title`,hasSave:!1,seed:1509};toastText=``;toastUntil=0;storyDue=!1;audio=fb(null);assist=`adaptive`;pinnedCue=null;discoveredWonders=new Set;lastNearby=null;lastState=null;lastSeed=1509;shareFeedback=``;pledge=!1;tender=null;constructor(e,t){this.root=e,this.cb=t,this.root.addEventListener(`click`,e=>this.handleClick(e))}setSeed(e){this.lastSeed=e}resetSessionMeta(){this.shareFeedback=``,this.pledge=!1,this.tender=null,this.storyDue=!0}recordWonder(e){e in tx&&!this.discoveredWonders.has(e)&&(this.discoveredWonders.add(e),this.toast(`Wonder found: ${tx[e].title} (${this.discoveredWonders.size}/${nx.length})`,3400))}getDiscoveredWonderCount(){return this.discoveredWonders.size}setPanel(e,t=this.lastState){e.kind===`none`&&t&&(this.storyDue||t3(t).length)&&(e={kind:`story`}),[`none`,`story`,`wonder`,`gate`].includes(e.kind)||(this.toastText=``),this.panel=e,this.cb.onPanelChanged(e),t&&this.render(t,this.lastNearby)}dismiss(){this.panel.kind===`story`&&(this.storyDue=!1),this.setPanel({kind:`none`})}toast(e,t=2800){this.toastText=e,this.toastUntil=performance.now()+t,this.lastState&&this.render(this.lastState,this.lastNearby)}onSimEvents(e,t){let n=e=>{this.panel=e,this.cb.onPanelChanged(e)};for(let r of e)if(r.t===`refused`)this.toast(iS(r.reason)?aS(r.reason):pS[r.reason]??r.reason);else if(r.t===`worked`)this.toast(o9({coin:r.wage}));else if(r.t===`deed`)this.toast(o9(r));else if(r.t===`chose`)this.storyDue=!1,this.panel.kind===`story`&&n({kind:`none`}),this.toast(`${T9[r.id].icon} ${T9[r.id].echo}`,4200);else if(r.t===`levelUp`)this.storyDue=!0,[`stand`,`ledger`,`home`,`chest`,`tavern`,`destitute`,`ending`].includes(this.panel.kind)||n({kind:`story`});else if(r.t===`hired`)this.toast(`${l2[r.worker].name} hired.`);else if(r.t===`fired`)this.toast(`${l2[r.worker].name} let go.`);else if(r.t===`tender`){let e=p9.map((e,t)=>`${e.split(` `)[0]} ${r.rivals[t]}`);this.tender={day:t.day,at:r.at,text:`📜 You ${r.mine} · ${e.join(` · `)}`},r.won||this.toast(`Outbid by ${p9[r.rivals[0]>=r.rivals[1]?0:1]}. Coin back, try again tomorrow.`,4200)}else if(r.t===`outbid`)this.toast(`${m9[r.at]} bids higher!`);else if(r.t===`walkedAway`)this.toast(`You walk away, purse intact. A new sale tomorrow.`,4200);else if(r.t===`stand`){let e={rent:`🧺 Your stand is open!`,tender:`📜 You won the charter!`,auction:`🔨 Sold to you!`}[u2[r.at].kind];this.toast(`${r.open?e:`Stand given up.`} ${o9(r)}`,4200)}else if(r.t===`home`)this.panel.kind!==`home`&&this.toast(`🏠 ${v9[r.id].name} ${o9({coin:r.coin})}`,4200);else if(r.t===`stashed`)this.toast(`${l9[r.good].icon}×${r.qty} → ${r.to===`chest`?`🧰`:i9.load}`);else if(r.t===`traded`){let e=`${l9[r.good].icon}×${r.qty}`;this.toast(r.side===`buy`?`${e} · ${o9({coin:-r.total})}`:`${e} · ${r.profit<0?`Loss`:`Profit`} 🪙${a9(r.profit)}`)}else if(r.t===`moved`)this.toast(u9[r.to]+(r.toll>0?` · ${o9({coin:-r.toll})}`:``));else if(r.t===`caught`)this.toast(`Caught! Cargo gone · ${o9({coin:-r.fine,maryada:-20})}`,4200);else if(r.t===`defaulted`)this.toast(`Loan unpaid! Goods seized · ${o9({maryada:-25})}`,4200);else if(r.t===`dayEnded`){let i=e.find(e=>e.t===`news`),{costs:a,spoiled:o,payroll:s,stands:c,walkout:l}=r,u={costs:a,spoiled:o,payroll:s,stands:c,walkout:l,news:i&&(i.happened?b9[i.event].happened:`Yesterday’s whisper was only a whisper.`)};t.ending||n(t.destitute?{kind:`destitute`}:{kind:`ledger`,lastSummary:u})}else if(r.t===`destitute`)t.ending||n({kind:`destitute`});else if(r.t===`ending`)n({kind:`ending`});else if(r.t===`ok`){let e={borrowed:`🏦 Repay within ${Q.loanTerm} days.`,repaid:`🏦 Debt cleared!`,endowed:o9({maryada:6}),contract:`📜 Contract taken.`,delivered:`📜 Delivered! ${o9({maryada:5})}`,handcart:`🛒 A handcart of your own!`,oxcart:`🐂 An ox-cart of your own!`,porter:o9({coin:Q.porterWage}),nightRun:o9({coin:Q.nightPay,heat:2})};e[r.what]&&this.toast(e[r.what])}this.render(t,this.lastNearby)}tick(e,t){let n=!1;this.toastText&&performance.now()>this.toastUntil&&(this.toastText=``,n=!0);let r=e=>e?`${e.kind}:${e.label}`:``;r(this.lastNearby)!==r(t)&&(this.lastNearby=t,n=!0),n&&this.panel.kind===`none`&&this.render(e,t)}render(e,t){this.lastState=e,this.lastNearby=t;let n=[];if(this.panel.kind===`title`)n.push(this.renderTitle(this.panel.hasSave,this.panel.seed)),this.root.innerHTML=n.join(``);else{switch(this.panel.kind!==`ending`&&n.push(this.renderHud(e,t)),this.toastText&&n.push(`<div class="ht-toast">${$(this.toastText)}</div>`),this.panel.kind){case`story`:n.push(this.renderStory(e));break;case`trade`:n.push(this.renderTrade(e));break;case`work`:n.push(this.renderWorkHire(e));break;case`guild`:n.push(this.renderGuild(e));break;case`stand`:n.push(this.renderStand(e,this.panel.at));break;case`npc`:n.push(this.renderNpc(e,this.panel.npcId));break;case`wonder`:n.push(this.renderWonder(e,this.panel.wonderId));break;case`codex`:n.push(this.renderCodex());break;case`home`:n.push(this.renderHome(e,this.panel.id));break;case`chest`:n.push(this.renderChest(e));break;case`tavern`:n.push(this.renderTavern(e,this.panel.table));break;case`gate`:n.push(this.renderGate(e,this.panel.portalEvent));break;case`map`:n.push(this.renderMap(e));break;case`ledger`:n.push(this.renderLedger(e,this.panel.lastSummary));break;case`destitute`:n.push(this.renderDestitute(e));break;case`ending`:n.push(this.renderEnding(e))}this.root.innerHTML=mS(n.join(``))}}renderTitle(e,t){return`
      <div class="ht-title-overlay">
        <div class="ht-panel ht-title-banner">
          <h1>SCALES OF PAMPAPURA</h1>
          <div class="ht-sub" style="margin-top:4px;">A trader’s life in old Hampi, 1505.</div>
        </div>
        <div class="ht-panel ht-title-card">
          <div class="ht-row" style="justify-content:center;">
            ${e?`<button class="ht-btn ht-btn-primary" data-act="continue">Continue</button>`:``}
            <button class="ht-btn ${e?``:`ht-btn-primary`}" data-act="start-new">New Game</button>
          </div>
          <div class="ht-sub">Walk: drag, arrows or WASD · Act: <b>E</b></div>
          <details class="ht-sub">
            <summary>Choose a market</summary>
            <div class="ht-row" style="justify-content:center;margin-top:6px;">
              <input id="ht-seed" class="ht-input" type="number" aria-label="Market number" value="${t}" min="1" max="99999999" />
              <button class="ht-btn" data-act="daily-seed">Today’s</button>
            </div>
          </details>
        </div>
      </div>
    `}renderHud(e,t){let n=Array.from({length:Q.watches},(t,n)=>`<span class="ht-pip ${n<e.watches?`on`:``}"></span>`).join(``),r=e.contract,i=[e.loan&&`<span class="ht-badge ht-badge-warn" title="Loan">🏦 ${e.loan.owed} · Day ${e.loan.dueDay}</span>`,e.heat&&`<span class="ht-badge ht-badge-warn" title="Heat: the guards are watching">${i9.heat} ${e.heat}</span>`,r&&`<span class="ht-badge ht-badge-good" title="Contract">📜 ${l9[r.good].icon}×${r.qty} → ${u9[r.to].split(` `)[0]} · Day ${r.byDay}</span>`].filter(Boolean).join(``),a=E4(e,`map`),o=C5(e,this.assist),s=(e,t,n=``)=>`<button class="ht-btn ${n}" data-act="${e}">${t}</button>`,c=e=>o===e?`ht-glow`:``;return`
      <div class="ht-hud-top">
        <div class="ht-panel ht-hud-card">
          <div class="ht-row">
            <span class="ht-title-tag">Day ${e.day}/${Q.days}</span>
            <span class="ht-season" title="${c9[n4(e.day)].name}">${c9[n4(e.day)].icon}</span>
            <span class="ht-pips" title="Watches left today">${n}</span>
          </div>
          <div class="ht-sub"><b>${$(u9[e.at])}</b> <span class="ht-tier" title="City: ${$(s9[t4(e)].name)}">${s9[t4(e)].mark}</span></div>
          ${i?`<div class="ht-row">${i}</div>`:``}
        </div>
        <div class="ht-panel ht-hud-card ht-purse">
          <span class="ht-title-tag" title="Coin">${i9.coin} ${e.cash}</span>
          <span title="Worth: coin, cargo and carts">${i9.worth} ${f4(e)}</span>
          ${a?`<span title="Maryada: your good name">${i9.maryada} ${e.maryada}</span>`:``}
          <span title="Load">${i9.load} ${s4(e)}/${m2[e.cart].cap}</span>
          ${e.rumour?`<span title="Rumour for tomorrow">👂 ${vS(e.rumour.event)}</span>`:``}
        </div>
      </div>
      ${this.panel.kind===`none`?`<div class="ht-hud-bottom">
              ${this.goalStrip(e)}
              ${t?`<button class="ht-prompt" data-act="interact">[E] ${$(this.promptText(t,e))}</button>`:``}
              <div class="ht-actionbar">
                ${s(`open-trade`,`Trade`,`ht-btn-primary ${c(`trade`)}`)}
                ${s(`open-work`,E4(e,`hire`)?`Work &amp; Hire`:`Work`,`ht-btn-good ${c(`work`)}`)}
                ${a?s(`open-map`,`Map [M]`)+s(`open-ledger`,`Ledger [L]`):``}
                ${s(`end-day`,`Sleep [N]`,c(`sleep`))}
                <button class="ht-btn" data-act="audio" data-bus="muted" aria-label="Sound">${this.audio.muted?`🔇`:`🔊`}</button>
              </div>
            </div>`:``}
    `}goalStrip(e){let t=e.level>=18?{18:`council`,19:`voyage`}[e.level]:void 0,n=n3(e),r=Math.max(0,...n.map(e=>Math.min(1,e.have/e.need)));return`<button class="ht-panel ht-goal" data-act="open-story">
        <b class="ht-level">${e.level}</b>
        <span>${e.level!==8&&a5(e)?.place.m===`guild_hall`?`🛒 Buy a bigger cart`:$(C9[e.level-1].task)}</span>
        <b>${t?this.door(e,t,!1):nS(e)}</b>
        ${n.length?`<i style="width:${Math.round(r*100)}%"></i>`:``}
      </button>`}door(e,t,n=!0){let r=(t,n)=>`${i9.worth}${f4(e)}/${t} · ${i9.maryada}${e.maryada}/${n}${e.loan?` · 🏦✗`:``}`,i={council:()=>[n&&`Day ${Q.courtDay}, Pan Supari`,r(Q.seatWorth,Q.seatMaryada)+(e.heat?` · ${i9.heat}✗`:``)],voyage:()=>[n&&`Days ${Q.voyageFrom}–${Q.voyageTo}, Vitthala`,r(Q.voyageWorth,Q.voyageMaryada)],shadow:()=>[`Night road`,`${Math.round(i3(e)*100)}% caught`],survivor:()=>[`Day ${Q.days}, the road south`]}[t]();return[n&&S9[t].icon,i.filter(Boolean).join(` · `)].filter(Boolean).join(` `)}renderStory(e){let{level:t}=e,n=t3(e),r=sS(t);return`
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue ht-story">
          <div class="ht-steps" aria-label="Level ${t} of ${s2.length}">${s2.map((e,n)=>`<i class="${n<t?`on`:``}${[0,5,12,17].includes(n)?` act`:``}"></i>`).join(``)}</div>
          <div class="ht-modal-title">${t} · ${$(C9[t-1].title)}</div>
          <div class="ht-beat">${$(w9(e))}</div>
          ${r.length?`<div class="ht-row ht-center">${r.map(e=>`<span class="ht-badge ht-badge-good">${e}</span>`).join(``)}</div>`:``}
          ${t>=15&&!n.length?`<div class="ht-center"><b>${this.door(e,r3(e))}</b></div>`:``}
          ${n.length?`<div class="ht-grid-2">${n.map(t=>`<button class="ht-btn ht-choice" data-act="choose" data-choice="${t}" ${e.cash+c2[t].coin<0?`disabled`:``}>
                  <span>${T9[t].icon}</span>${$(T9[t].label)}<b>${E9(t)}</b></button>`).join(``)}</div>`:`<button class="ht-btn ht-btn-primary ht-glow" data-act="close">▶ Go</button>`}
        </div>
      </div>
    `}promptText(e,t){let n=e.portalIndex!==void 0&&S4(t,i8[e.portalIndex].edge);if(n)return aS(n);let r=e.kind===`npc`&&x9[e.place?.id??``];if(r)return r.name;if(e.kind===`stand`){let n=e.place.id,r=t.stands[n];return r?`${_9[r.mode].icon} Your stand`:E3(t,n)?f9[u2[n].kind].prompt:`🔒 Level ${T3(n)}`}if(e.kind===`door`){let n=e.place.m===`house_residence`&&e.place.id;return n&&n!==t.home?`🏠 ${v9[n].name}${t.level<h2[n].level?` · 🔒 Level ${h2[n].level}`:` · to let`}`:`🚪 Enter ${n?`your home`:e.label}`}return e.kind===`stall`?w5(t)===`work`?`⚒ Work here`:`Trade`:e.wonderId&&tx[e.wonderId]?.title||e.label}renderWonder(e,t){let n=tx[t]??tx.gopuram_virupaksha,r=n.deeds.map(t=>{let r=y3(e,t);return r===`deed_away`?``:`<button class="ht-btn ${n.deeds[0]===t?`ht-btn-primary`:`ht-btn-good`}" data-act="deed" data-deed="${t}" ${r?`disabled`:``}>${r===`deed_done`?`✓ `:``}${fS(t)}</button>`}).join(``),i=t===`hemakuta_hill`&&E3(e,`hampi_bazaar`)?`<button class="ht-btn ht-btn-primary" data-act="open-stand" data-at="hampi_bazaar">${e.stands.hampi_bazaar?`🌼 Your garland stand`:`🌼 Rent the garland stand`}</button>`:``,a=t===`musical_hall`?`<div class="ht-box">
          <b>🎵 Strike a pillar</b>
          <div class="ht-row" style="margin-top:6px;">
            <button class="ht-btn ${this.pinnedCue===null?`ht-btn-primary`:``}" data-act="pin-music" data-cue="">Auto</button>
            ${eb.map(e=>`<button class="ht-btn ${this.pinnedCue===e.id?`ht-btn-primary`:``}" data-act="pin-music" data-cue="${e.id}" title="${$(e.raga)} · ${$(e.place)}">${$(e.title)}</button>`).join(``)}
          </div>
        </div>`:``;return`
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          ${gS($(n.title))}
          <div>${$(n.line)}</div>
          ${a}
          <div class="ht-row">${r}${i}${t in m8?`<button class="ht-btn ht-btn-primary" data-act="enter" data-kind="${m8[t]}">🚪 Go in</button>`:``}</div>
        </div>
      </div>
    `}renderCodex(){let e=nx.map(e=>{let t=tx[e],n=this.discoveredWonders.has(e);return`
        <details class="ht-box" style="${n?`background:#fff6dc;`:``}">
          <summary><b>${n?`★ `:``}${$(t.title)}</b> <span class="ht-sub">${$(t.category)}</span></summary>
          <div class="ht-sub">${$(t.asiNumber)} · ${$(t.eraNote)}</div>
          <div>${$(t.greatness)}</div>
          <div>${$(t.cityPlanning)}</div>
          <div class="ht-quote">${$(t.culturalConnections)}</div>
        </details>
      `}).join(``);return _S(gS(`Wonders of Hampi ${this.discoveredWonders.size}/${nx.length}`)+e)}renderTrade(e){let t=m2[e.cart],n=h3(e).map(n=>{let{icon:r,name:i,note:a}=l9[n],o=e.inv[n],s=a3(e,n),c=_3(e,n),l=c===`vitthala_only`?`🔒 Vitthala`:c===`licence`?`🔒 ★${Z[n].minMaryada}`:n===`horse`&&t.horses===0?`🔒 🛒`:``,u=(e,t,r,i=``)=>`<button class="ht-btn ${i}" data-act="${e}" data-good="${n}" data-qty="${t}" ${(e===`buy`?c:!o)?`disabled`:``}>${r}</button>`;return`
        <tr>
          <td><b>${r} ${i}</b>${SS(e,n,c)}${a?`<div class="ht-sub">${a}</div>`:``}</td>
          <td>
            <b>🪙${a4(e,n)}</b> ${s===`buy`?`<span class="ht-tag ht-tag-buy">▼ BUY</span>`:``}
            <div class="ht-row ht-tight">${l?`<span class="ht-sub">${l}</span>`:u(`buy`,1,`+1`)+u(`buy`,5,`+5`)+u(`buy`,999,`Max`,s===`buy`?`ht-btn-good`:``)}</div>
          </td>
          <td>
            <b>🪙${o4(e,n)}</b> ${s===`sell`?`<span class="ht-tag ht-tag-sell">▲ SELL!</span>`:``}
            <div class="ht-row ht-tight">${u(`sell`,1,`−1`)}${u(`sell`,999,`All`,s===`sell`?`ht-btn-gold`:``)}</div>
          </td>
          <td><b>${o}</b>${o?`<div class="ht-sub">paid ${Math.round(e.avgCost[n])}</div>`:``}</td>
        </tr>
      `}).join(``),r=e.contract;return _S(`
      ${gS($(u9[e.at]),`${i9.coin} <b>${e.cash}</b> · ${i9.load} <b>${s4(e)}/${t.cap}</b>`)}
      ${r&&r.to===e.at&&e.inv[r.good]>=r.qty?this.deliverButton(e):``}
      <table class="ht-table">
        <thead><tr><th></th><th>Buy</th><th>Sell</th><th>${i9.load}</th></tr></thead>
        <tbody>${n}</tbody>
      </table>
      ${this.guildOpen(e)?`<div class="ht-row ht-end"><button class="ht-btn" data-act="open-guild">🛒 Guild Hall</button></div>`:``}
    `)}deliverButton(e){let t=e.contract;return`<button class="ht-btn ht-btn-good" data-act="deliver-contract">📜 Deliver ${l9[t.good].icon}×${t.qty} · ${o9({coin:t.reward,maryada:5})}</button>`}guildOpen(e){return[`cart`,`endow`,`contracts`,`credit`].some(t=>E4(e,t))}renderWorkHire(e){let t={hampi_bazaar:`Haul pepper`,krishna_bazaar:`Tend the sluices`,pan_supari:`Carry festival timber`,moorish_quarter:`Carry bales`,vitthala_bazaar:`Unload crates`,soolai_bazaar:`Sweep the gem row`,kamalapura:`Load caravans`,anegundi:`Pole coracles`}[e.at],n=Ey.filter(t=>v3(e,t)!==`level_locked`).map(t=>{let n=l2[t],r=e.workers.includes(t),i=v3(e,t);return`
        <div class="ht-box ${r?`ht-owned`:``}">
          <b>${$(n.name)}</b>
          <div>🪙+${n.revMin} to +${n.revMax} a night<br/>wage 🪙−${n.dailyWage}, always</div>
          ${r?`<button class="ht-btn" data-act="fire-worker" data-worker="${t}">Let go</button>`:`<button class="ht-btn ht-btn-primary" data-act="hire-worker" data-worker="${t}" ${i?`disabled`:``}>${i===`licence`?`🔒 ★${n.minMaryada}`:`Hire · ${o9({coin:-n.hireCost})}`}</button>`}
        </div>
      `}).join(``),r=t2.filter(t=>e.stands[t]||t===e.at&&E3(e,t)).map(t=>{let n=e.stands[t];return`<button class="ht-btn ${n?`ht-owned`:`ht-btn-primary`}" data-act="open-stand" data-at="${t}">${n?_9[n.mode].icon:`➕`} ${yS[t]}</button>`}).join(``);return _S(`
      ${gS(n?`Work &amp; Hire`:`Work`,`${i9.coin} <b>${e.cash}</b> · ${i9.watch} <b>${e.watches}/${Q.watches}</b>`)}
      <button class="ht-btn ht-btn-good ht-big" data-act="do-work" ${e.watches<1?`disabled`:``}>⚒ ${t} · ${o9({watches:1,coin:m3(e)})}</button>
      ${r?`<div class="ht-row ht-tight"><b>🧺 Stands</b>${r}</div>`:``}
      ${n?`<div class="ht-grid-2">${n}</div>`:``}
      ${f3(e)?`<div class="ht-sub">Keep 🪙<b>${p3(e)+f3(e)}</b> tonight, or unpaid helpers walk out.</div>`:``}
    `)}renderStand(e,t){let{kind:n,price:r,dues:i}=u2[t],a=e.stands[t],o=(...n)=>_S(gS(`🧺 ${d9[t]}`,`${i9.coin} <b>${e.cash}</b> · ${i9.maryada} <b>${e.maryada}</b>`)+n.join(``),!0,480),s=(e,t,n=!1,r=`ht-btn-primary`,i=``)=>`<button class="ht-btn ${r}" data-act="${e}" ${i} ${n?`disabled`:``}>${t}</button>`;if(!E3(e,t))return o(`<div>🔒 Opens at Level ${T3(t)}.</div>`);let c=this.tender?.at===t&&this.tender.day===e.day?`<b>${this.tender.text}</b>`:``;if(a)return o(c,`<b>Tonight’s prices</b>`,`<div class="ht-grid-3">${f2.map(n=>{let[r,o]=r6(e,t,n),c=a.mode===n;return s(`pricing`,`<span>${_9[n].icon}</span>${_9[n].name}<b>🪙${a9(r-i)} to ${a9(o-i)}</b>${o9({maryada:d2[n].maryada})}`,a.pledge&&n!==`fair`,`ht-choice ${c?`ht-btn-good`:``}`,`data-at="${t}" data-mode="${n}" aria-pressed="${c}"`)}).join(``)}</div>`,a.pledge?`<div class="ht-sub">⚖ ${pS.pledge}</div>`:``,`<div class="ht-row ht-end">${s(`close-stand`,`Give up · ${o9({coin:e6(e,t)})}`,!1,``,`data-at="${t}"`)}</div>`);let l=`<div>${f9[n].line}</div>`,u=n=>t===e.at?a6(e,n):`deed_away`,[d,f]=r6(e,t,`volume`);if(n===`rent`)return o(l,`<div>Takes 🪙<b>${d} to ${f}</b> a night · rent 🪙<b>−${i}</b></div>`,s(`rent-stand`,`Open · ${o9({coin:-r})} deposit`,!!u(r),`ht-btn-primary ht-big`));let p=i6(e,t),m=`<div>Worth about 🪙<b>${p}</b> by Day ${Q.days}</div>`,h=e.auction?.at===t?e.auction:null;if(n===`auction`&&h){let n=c6(t),i=h.high+n;return o(`<div class="ht-beat ht-center">🔨 ${m9[t]} <b>🪙${h.high}</b></div>`,`<div class="ht-center">“${g9[Math.round((h.high-r)/(2*n))]}”</div>`,m,`<div class="ht-grid-2">${s(`walk-away`,`Walk away`,!1,`ht-big`)}${s(`raise`,`Bid 🪙${i} (+${n})`,e.cash<i,`ht-big ${i>p?`ht-btn-danger`:`ht-btn-primary`}`)}</div>`)}if(u(0))return o(l,c,`<div>${pS[u(0)]}</div>`);let g=e=>h9[e]?`<div class="ht-sub">${$(h9[e])}</div>`:``;return n===`auction`?o(l,m,g(m9[t]),s(`open-auction`,`🔨 Face the ${m9[t]} · from 🪙${r}`,!!u(r+c6(t)),`ht-btn-primary ht-big`)):o(l,`<div>Worth about 🪙<b>${p}</b> by Day ${Q.days}</div>`,g(p9[0]),s(`pledge`,`${this.pledge?`☑`:`☐`} ⚖ Pledge fair prices · 📜+${s6(e,t,0,!0)-s6(e,t,0,!1)}`,!1,this.pledge?`ht-btn-good`:``,`aria-pressed="${this.pledge}"`),`<div class="ht-grid-3">${o6(t).map((n,r)=>s(`tender`,`<b>Bid 🪙${n}</b><b>📜 ${s6(e,t,n,this.pledge)}</b>`,!!u(n),`ht-choice ht-btn-primary`,`data-bid="${r}"`)).join(``)}</div>`)}renderHome(e,t){let n=t??e.home,r=h2[n],i=h2[e.home],a=e=>`🌙 ${o9({coin:-e.rent})} · 🧰 ${e.chest}${e.maryada?` · ${o9({maryada:e.maryada})}`:``}`,o=x3(e,n),s=g2[g2.indexOf(n)+1];return _S(gS(`🏠 ${v9[n].name}`,`${i9.coin} <b>${e.cash}</b> · ${i9.maryada} <b>${e.maryada}</b>`)+`<div>${v9[n].line}</div><div><b>${a(r)}</b> <span class="ht-sub">each night</span></div>`+(o===`home_owned`?`${s?`<div class="ht-box"><b>${v9[s].name}, ${yS[h2[s].at]}${e.level<h2[s].level?` · 🔒 Level ${h2[s].level}`:``}</b><div>${a(h2[s])} · deposit 🪙${h2[s].deposit}</div></div>`:``}
          <div class="ht-row ht-end">${t?`<button class="ht-btn ht-btn-primary ht-glow" data-act="enter" data-kind="home">🚪 Go in</button>`:`<button class="ht-btn ht-btn-primary" data-act="open-ledger">📖 Ledger</button>`}</div>`:`<div class="ht-sub">${v9[e.home].name} now: ${a(i)}</div>
          <button class="ht-btn ht-btn-primary ht-big" data-act="rent-home" data-home="${n}" ${o?`disabled`:``}>🗝 Move in · ${o9({coin:i.deposit-r.deposit})||`🪙0`}</button>
          <div class="ht-sub">${o?o===`level_locked`?`🔒 Level ${r.level}`:pS[o]:r.deposit?`Deposit 🪙${r.deposit}, all yours again when you leave.`:`Your deposit comes back in full.`}</div>`),!0,440)}renderChest(e){let t=S3(e),n=(e,t,n,r,i)=>`<button class="ht-btn" data-act="${e}" data-good="${t}" data-qty="${n}" aria-label="${e===`stash`?`Store`:`Take`} ${n>1?`all`:`one`} ${l9[t].name}" ${i?``:`disabled`}>${r}</button>`,r=Ty.filter(t=>t!==`horse`&&e.inv[t]+e.chest[t]>0).map(t=>{let[r,i]=[e.inv[t],e.chest[t]];return`<tr><td><b>${l9[t].icon} ${l9[t].name}</b></td>
        <td><b>${r}</b> <span class="ht-pips">${n(`stash`,t,1,`1 ▸`,r)}${n(`stash`,t,999,`All ▸`,r)}</span></td>
        <td><b>${i}</b> <span class="ht-pips">${n(`unstash`,t,1,`◂ 1`,i)}${n(`unstash`,t,999,`◂ All`,i)}</span></td></tr>`}).join(``);return _S(gS(`🧰 Your chest`,`Nothing spoils here, and no guard looks inside.`)+(t?`<div>${pS[t]}</div>`:r?`<table class="ht-table"><thead><tr><th></th><th>${i9.load} ${s4(e)}/${m2[e.cart].cap}</th><th>🧰 ${u4(e)}/${h2[e.home].chest}</th></tr></thead><tbody>${r}</tbody></table>`:`<div>Empty. Buy something worth keeping.</div>`),!0,440)}renderTavern(e,t){let{tip:n}=e,r=C3(e);return _S(t?gS(`🍲 Traveler’s table`)+`<div>“${y9[e.day%y9.length]}”</div><button class="ht-btn ht-btn-good ht-big" data-act="open-work">⚒ Work board</button>`:gS(`🍵 Krishna Chatram`,`${i9.coin} <b>${e.cash}</b>`)+(n?`<div>“Hot from the road, and true until tonight:”</div><div class="ht-beat ht-center"><b>${l9[n.good].icon} ${l9[n.good].name} sells at 🪙${n.price} in ${yS[n.at]}</b></div>`:`<div>“Sit, trader. One cup, one honest price.”</div><button class="ht-btn ht-btn-primary ht-big" data-act="tea" ${r?`disabled`:``}>🍵 Spiced tea · ${o9({coin:-Q.tea})}</button>`),!0,420)}renderGuild(e){let t=u3(e),n=m2[e.cart+1],r=d3(e),i=e=>`<div>${l9[e.good].icon}×${e.qty} → <b>${u9[e.to]}</b> by Day ${e.byDay}</div><div><b>${o9({coin:e.reward,maryada:5})}</b></div>`,a=(e,t)=>`<div class="ht-box"><b>${e}</b>${t}</div>`,o=(e,t,n,r=``)=>`<button class="ht-btn ht-btn-primary" data-act="${e}" ${r} ${n?`disabled`:``}>${t}</button>`,s=e.contract,c=[E4(e,`cart`)&&a(n?`🛒 ${n.id===`handcart`?`Handcart`:`Ox-cart`}`:`🛒 Carts`,n?`<div>${i9.load}${n.cap} · 💎${n.gems} · 🐎${n.horses} · ⚒+${n.workBonus}</div>${o(`upgrade-cart`,`Buy · ${o9({coin:-n.price})}`,e.cash<n.price)}`:`<div>The grandest in the city!</div>`),E4(e,`endow`)&&a(`🪔 Temple gift`,o(`endow`,`Give · ${o9({coin:-r,maryada:6})}`,e.cash<r)),E4(e,`contracts`)&&a(`📜 Contract`,s?i(s)+(s.to===e.at&&e.inv[s.good]>=s.qty?this.deliverButton(e):``):e.board?i(e.board)+o(`accept-contract`,`Take it`,!1):`<div>Nothing today.</div>`),E4(e,`credit`)&&a(`🏦 Loan`,e.loan?`<div>Owed 🪙<b>${e.loan.owed}</b> by Day ${e.loan.dueDay}</div>${o(`repay`,`Repay · ${o9({coin:-e.loan.owed})}`,e.cash<e.loan.owed)}`:`<div>Grows 3% a night. Due in ${Q.loanTerm} days.</div>
           <div class="ht-row">${[.5,1].map(e=>Math.floor(t*e)).map(e=>o(`borrow`,o9({coin:e})||`🪙0`,e<20,`data-amt="${e}"`)).join(``)}</div>`)].filter(Boolean).join(``);return _S(gS(`Guild Hall`,c&&`${i9.coin} <b>${e.cash}</b> · ${i9.maryada} <b>${e.maryada}</b>`)+(c?`<div class="ht-grid-2">${c}</div>`:`<div>🔒 Carts arrive at Level ${a2.cart}.</div>`))}renderNpc(e,t){let n=x9[t]??x9.gauramma_settiti,r=e=>n.services.includes(e),i=E4(e,`credit`),a=r(`seat`)&&i&&e.day<=Q.courtDay?`council`:r(`voyage`)&&i&&e.day<=Q.voyageTo?`voyage`:null;return`
      <div class="ht-dialogue-wrap">
        <div class="ht-panel ht-dialogue">
          ${gS($(n.name),$(n.title))}
          <div>“${$(n.greetings[e4(e.day)-1])}”</div>
          ${a?`<b>${this.door(e,a)}</b>`:``}
          <div class="ht-row ht-end">
            ${r(`trade`)?`<button class="ht-btn ht-btn-primary" data-act="open-trade">Trade</button>`:``}
            ${r(`guild`)&&this.guildOpen(e)||r(`hundi`)&&E4(e,`credit`)?`<button class="ht-btn" data-act="open-guild">🛒 Guild Hall</button>`:``}
            ${r(`seat`)&&d6(e)?`<button class="ht-btn ht-btn-good ht-glow" data-act="accept-seat">👑 Take the eighth seat</button>`:``}
            ${r(`voyage`)&&f6(e)?`<button class="ht-btn ht-btn-good ht-glow" data-act="accept-voyage">⛵ Sail to Italy</button>`:``}
          </div>
        </div>
      </div>
    `}renderGate(e,t){let n=t.portal.ferry===!0,r=n?w4(e):C4(e),i=Math.round(i3(e)*100),a=c9[n4(e.day)];return _S(`
      <div class="ht-modal-head"><div class="ht-modal-title">${n?`🛶 Coracle ferry ${a.icon}`:`🚧 ${$(t.portal.gate??`Sunka`)} gate`}</div><span>${i9.coin} <b>${e.cash}</b></span></div>
      <div>${n?`Pay Honna, or row the Smuggler Cove by moonlight for nothing.`:`Pay the guards, or sneak past by night for nothing.`}</div>
      <div class="ht-sub">Caught: cargo gone, a fine, ★−20. Cannot pay it? Banished.</div>
      <div class="ht-row ht-end">
        <button class="ht-btn" data-act="gate-cancel">Back</button>
        <button class="ht-btn ht-btn-danger" data-act="gate-night">🌙 ${n?`Smuggler Cove`:`Sneak`} · ${i}% caught</button>
        <button class="ht-btn ht-btn-primary" data-act="gate-pay" ${e.cash<r?`disabled`:``}>Pay · ${o9({coin:-r})}</button>
      </div>
    `,!1,480)}renderMap(e){let t=a5(e)?.at,n=CS(e),r=t2.map(r=>{let i=v4(e.at,r),a=x4(e,r),o=i===1?y4(e.at,r):null,s=a?null:n.get(r),c=s&&(s.cheap||s.dear||s.carry)?`<div class="ht-row ht-tight">${s.cheap?`<span class="ht-tag ht-tag-sm ht-tag-buy" title="Cheap to buy here">▼ ${s.cheap}</span>`:``}${s.carry?`<span class="ht-tag ht-tag-sm ht-tag-sell" title="Sell your cargo high here">▲ ${s.carry}</span>`:``}${s.dear?`<span class="ht-tag ht-tag-sm ht-tag-dear" title="Sells high here">▲ ${s.dear}</span>`:``}</div>`:``,l=r===e.at?`<span class="ht-badge ht-badge-good">Here</span>`:a?`<span class="ht-sub">${aS(a)}</span>`:i===1?`<button class="ht-btn ${o?`ht-btn-danger`:`ht-btn-primary`} ${r===t?`ht-glow`:``}" data-act="fast-travel" data-to="${r}" ${e.watches<1?`disabled`:``}>${o===`toll`?`🚧 Toll`:o===`ferry`?`🛶 Ferry`:`Go`} · ${i9.watch}1</button>`:`<span class="ht-sub">${i} stops away</span>`;return`<div class="ht-panel ht-map-node ${r===e.at?`current`:``}"><b>${r===t?`➤ `:``}${$(u9[r])}${e.stands[r]?` 🧺`:``}${h2[e.home].at===r?` 🏠`:``}</b>${c}<div>${l}</div></div>`}).join(``);return`
      <div class="ht-map-overlay">
        <div class="ht-map-head">${this.goalStrip(e)}<button class="ht-btn ht-btn-primary" data-act="close">✕ [M]</button></div>
        <div class="ht-map-grid">${r}</div>
      </div>
    `}renderLedger(e,t){let n=Object.entries(t?.spoiled??{}).filter(([,e])=>e).map(([e,t])=>`−${t} ${l9[e].icon}`),r=[`council`,`voyage`,`survivor`].filter(t=>t!==`council`||e.day<=Q.courtDay).filter(t=>t!==`voyage`||e.day<=Q.voyageTo),i=t?t.stands.length>6?(()=>{let e=t.stands.reduce((e,t)=>e+t.net,0);return`<div>🧺 ${t.stands.length} stands <b class="${e<0?`ht-bad`:`ht-ok`}">🪙${a9(e)}</b></div>`})():t.stands.map(e=>`<div>🧺 ${yS[e.at]} <b class="${e.net<0?`ht-bad`:`ht-ok`}">🪙${a9(e.net)}</b>${e.dues?` <span class="ht-sub">${e.take} − ${e.dues}</span>`:``}</div>`).join(``):``;return _S(`
      ${gS(`Day ${e.day}/${Q.days}`,`${s9[t4(e)].mark} · ${$(s9[t4(e)].name)}`)}
      <div class="ht-sub">${c9[n4(e.day)].icon} <b>${c9[n4(e.day)].name}.</b> ${$(c9[n4(e.day)].note)}</div>
      ${t?`<div class="ht-box"><b>🌙 Last night</b>
              ${t.payroll.map(e=>`<div>${$(l2[e.worker].name)} <b class="${e.net<0?`ht-bad`:`ht-ok`}">🪙${a9(e.net)}</b></div>`).join(``)}
              ${i}
              <div>Rent and upkeep <b>🪙−${t.costs}</b></div>
              ${t.walkout?`<b class="ht-bad">Unpaid helpers left! ${o9({maryada:-10})}</b>`:``}
              ${n.length?`<b class="ht-bad">Wilted: ${n.join(` `)}</b>`:``}
              ${t.news?`<div>📣 ${$(t.news)}</div>`:``}
            </div>`:``}
      ${e.rumour?`<div class="ht-box"><b>👂 Tomorrow, 3 in 4: ${vS(e.rumour.event)}</b><div>${$(b9[e.rumour.event].rumour)}</div></div>`:``}
      ${E4(e,`map`)?`<div>${i9.maryada} <b>${e.maryada}</b> Maryada: fair trade and gifts raise it.</div>`:``}
      ${E4(e,`credit`)?`<div class="ht-box"><b>Three doors</b>${r.map(t=>`<div>${this.door(e,t)}</div>`).join(``)}</div>`:``}
      ${this.trail(e)}
      ${E4(e,`hire`)?this.reflections(e):``}
      <div class="ht-row">
        ${[`music`,`sfx`].map(e=>`<button class="ht-btn" data-act="audio" data-bus="${e}">${e===`music`?`Music`:`Effects`} ${`▮`.repeat(this.audio.muted?0:this.audio[e]).padEnd(3,`▯`)}</button>`).join(``)}
        <button class="ht-btn" data-act="assist" title="Movement guide assistance">🧭 ${_5[this.assist]}</button>
        <button class="ht-btn" data-act="open-codex">Wonders ${this.discoveredWonders.size}/${nx.length}</button>
        <button class="ht-btn" data-act="toggle-handheld">Pocket Mode</button>
        <button class="ht-btn ht-btn-primary" data-act="close">▶ Go</button>
      </div>
    `)}trail(e){if(!e.choices.length)return``;let t=S9[r3(e)];return`<div class="ht-row"><b>Your road</b> ${e.choices.map(e=>`<span title="${$(T9[e].label)}">${T9[e].icon}</span>`).join(` › `)} <span class="ht-badge">${t.icon} ${t.name}</span></div>`}reflections(e){return e.insights.length?`<details class="ht-box"><summary><b>Reflections</b> <span class="ht-sub">${e.insights.length}</span></summary>${e.insights.map(e=>uS[e]).map(e=>`<div><b>${$(e.title)}.</b> ${$(e.lesson)} <span class="ht-sub">Today: ${$(e.modern)}</span></div>`).join(``)}</details>`:``}renderDestitute(e){let t=Math.round(Math.min(.8,.45+.12*e.heat)*100);return _S(`
      <div class="ht-modal-title ht-bad">Nothing left</div>
      <div>Reach 🪙${Q.recoverAt} and you may trade again.</div>
      <button class="ht-btn ht-btn-good ht-big" data-act="porter">⚒ Carry loads · ${o9({coin:Q.porterWage})}</button>
      <button class="ht-btn ht-btn-danger ht-big" data-act="night-run">🌙 Smuggle · ${o9({coin:Q.nightPay})} · ${t}% banished</button>
    `,!1,420)}renderEnding(e){let t=e.ending??`chandragiri`,n=cS[t],r=f4(e),i=r>=1500||e.choices.includes(`oxen`);return _S(`
      <div class="ht-sub ht-bad"><b>${$(n.badge)}</b></div>
      <div class="ht-modal-title">${$(n.title)}</div>
      <div class="ht-beat">${$(t===`chandragiri`&&i?n.rich:n.story)}</div>
      <div class="ht-beat">${$(S9[r3(e)].epilogue)}</div>
      <div class="ht-legacy"><b>${$(lS(e))}</b></div>
      ${this.trail(e)}
      <div class="ht-row">
        <span class="ht-badge">Level ${e.level}</span>
        <span class="ht-badge">Day ${e.day}</span>
        <span class="ht-badge">${i9.worth} ${r}</span>
        <span class="ht-badge">${i9.maryada} ${e.maryada}</span>
        <span class="ht-badge">Seed #${this.lastSeed}</span>
      </div>
      <details class="ht-box"><summary><b>What really happened</b></summary><div class="ht-sub">${$(n.history)}</div></details>
      ${this.reflections(e)}
      ${this.shareFeedback?`<div class="ht-sub"><b>${$(this.shareFeedback)}</b></div>`:``}
      <div class="ht-row ht-end">
        <button class="ht-btn" data-act="share-ending">Share</button>
        <button class="ht-btn ht-btn-primary" data-act="play-again">Play again</button>
      </div>
    `,!1)}handleClick(e){let t=e.target?.closest(`[data-act]`);if(!t)return;let n=t.dataset.act;if(n!==`close-backdrop`||e.target===t)switch(n){case`start-new`:{let e=this.root.querySelector(`#ht-seed`),t=Math.max(1,Math.floor(Number(e?.value)||this.lastSeed));this.cb.onStartNew(t);break}case`daily-seed`:{let e=new Date,t=e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate(),n=this.root.querySelector(`#ht-seed`);n&&(n.value=String(t));break}case`continue`:this.cb.onContinue();break;case`play-again`:this.cb.onStartNew(Math.floor(1e3+Math.random()*8999));break;case`interact`:this.cb.onInteractPrompt();break;case`open-trade`:this.setPanel({kind:`trade`});break;case`open-work`:this.setPanel({kind:`work`});break;case`open-story`:this.setPanel({kind:`story`});break;case`choose`:this.cb.onCommand({t:`choose`,id:t.dataset.choice});break;case`do-work`:this.cb.onCommand({t:`work`});break;case`deed`:this.cb.onCommand({t:`deed`,id:t.dataset.deed});break;case`hire-worker`:{let e=t.dataset.worker;e&&this.cb.onCommand({t:`hire`,worker:e});break}case`fire-worker`:{let e=t.dataset.worker;e&&this.cb.onCommand({t:`fire`,worker:e});break}case`open-stand`:this.setPanel({kind:`stand`,at:t.dataset.at});break;case`enter`:this.cb.onEnter(t.dataset.kind);break;case`rent-home`:this.cb.onCommand({t:`rentHome`,id:t.dataset.home});break;case`stash`:case`unstash`:this.cb.onCommand({t:n,good:t.dataset.good,qty:Number(t.dataset.qty)});break;case`tea`:this.cb.onCommand({t:`tea`});break;case`rent-stand`:this.cb.onCommand({t:`rentStand`});break;case`pledge`:this.pledge=!this.pledge,this.lastState&&this.render(this.lastState,this.lastNearby);break;case`tender`:this.cb.onCommand({t:`tender`,bid:Number(t.dataset.bid),pledge:this.pledge});break;case`open-auction`:this.cb.onCommand({t:`openAuction`});break;case`raise`:this.cb.onCommand({t:`raise`});break;case`walk-away`:this.cb.onCommand({t:`walkAway`});break;case`pricing`:this.cb.onCommand({t:`pricing`,at:t.dataset.at,mode:t.dataset.mode});break;case`close-stand`:this.cb.onCommand({t:`closeStand`,at:t.dataset.at});break;case`pin-music`:{let e=t.dataset.cue||null;this.pinnedCue=e,this.cb.onPinMusic?.(e),this.lastState&&this.render(this.lastState,this.lastNearby);break}case`open-guild`:this.setPanel({kind:`guild`});break;case`open-map`:this.cb.onToggleMap();break;case`open-ledger`:this.cb.onOpenLedger();break;case`open-codex`:this.cb.onOpenCodex();break;case`toggle-handheld`:this.cb.onToggleHandheld();break;case`end-day`:this.cb.onCommand({t:`endDay`});break;case`audio`:{let e=t.dataset.bus;this.audio=this.cb.onAudio(e),this.lastState&&this.render(this.lastState,this.lastNearby),this.root.querySelector(`[data-act="audio"][data-bus="${e}"]`)?.focus();break}case`assist`:this.cb.onCycleAssist&&(this.assist=this.cb.onCycleAssist()),this.lastState&&this.render(this.lastState,this.lastNearby),this.root.querySelector(`[data-act="assist"]`)?.focus();break;case`close`:case`close-backdrop`:this.dismiss();break;case`buy`:case`sell`:{let e=t.dataset.good,r=Number(t.dataset.qty)||1,i=n===`buy`&&r>5&&this.lastState?Math.max(1,o3(this.lastState,e)):r;this.cb.onCommand({t:n,good:e,qty:i});break}case`borrow`:this.cb.onCommand({t:`borrow`,amount:Number(t.dataset.amt)||0});break;case`repay`:this.cb.onCommand({t:`repay`});break;case`upgrade-cart`:this.cb.onCommand({t:`upgradeCart`});break;case`endow`:this.cb.onCommand({t:`endow`});break;case`accept-contract`:this.cb.onCommand({t:`acceptContract`});break;case`deliver-contract`:this.cb.onCommand({t:`deliverContract`});break;case`accept-seat`:this.cb.onCommand({t:`acceptSeat`});break;case`accept-voyage`:this.cb.onCommand({t:`acceptVoyage`});break;case`porter`:this.cb.onCommand({t:`porter`}),this.lastState&&!this.lastState.ending&&this.cb.onCommand({t:`endDay`});break;case`night-run`:!this.cb.onCommand({t:`nightRun`}).some(e=>e.t===`ending`)&&this.lastState&&!this.lastState.ending&&this.cb.onCommand({t:`endDay`});break;case`gate-pay`:case`gate-night`:case`gate-cancel`:if(this.panel.kind===`gate`){let e=n===`gate-pay`?`pay`:n===`gate-night`?`night`:`cancel`;this.cb.onGateResolve(this.panel.portalEvent,e,this.panel.fromMap)}break;case`fast-travel`:{let e=t.dataset.to;e&&this.cb.onFastTravel(e);break}case`share-ending`:this.cb.onShareEnding().then(e=>{this.shareFeedback=e===`copied`?`Copied!`:e===`shared`?`Shared!`:`Share your seed to challenge a friend.`,this.lastState&&this.render(this.lastState,this.lastNearby)})}}},TS=`hampi.save.v7`,ES=`hampi.audio.v1`,eC=`hampi.assist.v1`,tC=document.querySelector(`#view`),nC=document.querySelector(`#ui`),rC=document.querySelector(`#handheld-deck`),iC=new URLSearchParams(location.search),aC=iC.get(`view`);`serviceWorker`in navigator&&(location.protocol===`https:`||location.hostname===`localhost`||location.hostname===`127.0.0.1`)&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`,{scope:`./`}).catch(()=>{})}),aC===`gallery`?function(e,t){let n=Object.keys(ev),r=e&&e in ev?e:n[0],i=t,a=new S0({canvas:tC,antialias:!0});a.setPixelRatio(Math.min(devicePixelRatio,2)),a.shadowMap.enabled=!0;let o=new vi;o.background=new K(Y.sand),o.add(new uf(0xfff4dd,9068610,1.6));let s=new ep(0xffe7bd,2.4);s.position.set(-18,28,20),s.castShadow=!0,o.add(s);let c=new us(new cc(16,16,.4,32),new fd({color:Y.verdigris,roughness:.9}));c.position.y=-.2,c.receiveShadow=!0,o.add(c);let l=new li;o.add(l);let u=new Sf(28,1,.2,400),d=()=>{l.clear();let e=ev[r],t=i&&e.variants.includes(i)?i:e.variants[0];i=t;let a=wy(r,{seed:7,variant:t});l.add(a);let o=Math.max(e.w,e.d,e.h+e.below,2.5),s=o*2.5;u.position.set(0,o*1.15,s),u.lookAt(0,(e.h-e.below)*.4,0),nC.innerHTML=`
      <div class="ht-panel" style="position:fixed;top:10px;left:10px;padding:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <b>3D Model Gallery</b>
        <select id="gal-id" class="ht-input" style="width:200px;">
          ${n.map(e=>`<option value="${e}" ${e===r?`selected`:``}>${e}</option>`).join(``)}
        </select>
        <select id="gal-var" class="ht-input" style="width:120px;">
          ${e.variants.map(e=>`<option value="${e}" ${e===t?`selected`:``}>${e}</option>`).join(``)}
        </select>
        <span class="ht-sub">${e.label} (${e.w}×${e.d}×${e.h})</span>
        <a class="ht-btn" href="./" style="text-decoration:none;">Back to Game</a>
      </div>
    `,nC.querySelector(`#gal-id`)?.addEventListener(`change`,e=>{r=e.target.value,i=void 0,d()}),nC.querySelector(`#gal-var`)?.addEventListener(`change`,e=>{i=e.target.value,d()})};d();let f=performance.now(),p=e=>{let t=Math.min(.05,(e-f)/1e3);f=e,l.rotation.y+=t*.45,a.setSize(tC.clientWidth,tC.clientHeight,!1),u.aspect=tC.clientWidth/Math.max(1,tC.clientHeight),u.updateProjectionMatrix(),a.render(o,u),requestAnimationFrame(p)};requestAnimationFrame(p)}(iC.get(`id`),iC.get(`variant`)??void 0):async function(e){let t=new S0({canvas:tC,antialias:!0}),n=Math.min(devicePixelRatio,2);t.setPixelRatio(n),t.shadowMap.enabled=!0,t.shadowMap.type=2;let r=r9();r.onBarLift=()=>a.stinger(`barLift`);let i=new yb,a=new pb(fb(await Sb.load(ES))),o=v5(await Sb.load(eC)),s=0,c=``,l=()=>{s=x5(m.level)},u=Cb(),d=u??function(){let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()}(),f=null,p=await Sb.load(TS);if(p)try{let e=JSON.parse(p);e.state?.version===7&&!e.state.ending&&(f=e.state,!u&&e.seed&&(d=e.seed))}catch{f=null}let m=E2(d),h=new px(m.at),g=e=>S4(m,i8[e].edge)!==null;h.portalClosed=g;let _=null,v=null,y=[h.x,h.z],b=(t=!1)=>{let n=j.panel.kind===`title`&&f?f:m,r=e?r8:r8.filter(e=>!x4(n,e.id)),a=1/0,o=-1/0,s=1/0,c=-1/0;for(let e of r)a=Math.min(a,e.x-e.w/2),o=Math.max(o,e.x+e.w/2),s=Math.min(s,e.z-e.d/2),c=Math.max(c,e.z+e.d/2);let l=Math.max(o-a,c-s,48);i.setOverviewBounds((a+o)/2,(s+c)/2,l,t)},x=e=>{if(v)return;let t=p8.filter(t=>m8[t.m]===e&&(e!==`home`||t.id===m.home)),n=e=>Math.hypot(e.x-h.x,e.z-h.z);y=h8(t.reduce((e,t)=>n(t)<n(e)?t:e)),v=r.setInside(e,m.home),i.roomDepth=v.depth,[h.x,h.z]=v.spawn,h.vx=h.vz=0,h.heading=Math.PI,j.setPanel({kind:`none`},m),e===`guild`&&O({t:`visit`,id:`guild_hall`})},S=()=>{v&&(v=r.setInside(null),[h.x,h.z]=y,h.vx=h.vz=0,h.heading=0)},C=()=>{S(),j.setPanel({kind:`none`},m)},w=rC?.querySelector(`[data-hh="select"]`),T=e=>{w&&(w.hidden=!E4(m,`map`));let t={work:`work`,trade:`b`,sleep:`endday`,none:``}[C5(m,o,s)??`none`];for(let n of rC?.querySelectorAll(`[data-hh]`)??[])n.classList.toggle(`ht-glow`,e.kind===`none`&&n.dataset.hh===t&&!(v&&t===`b`));b(!1),a.updateContext({mode:e.kind===`title`?`title`:`play`,district:m.at,watches:m.watches,era:e4(m.day),tier:function(e,t,n){return e<i2.pan_supari?e<i2.krishna_bazaar?0:1:e>=i2.vitthala_bazaar&&t>=Q.voyageWorth&&n>=Q.voyageMaryada?3:2}(m.level,f4(m),m.maryada),ending:m.ending,pinnedCue:_})},E=()=>{m.ending?Sb.remove(TS):Sb.save(TS,JSON.stringify({seed:d,state:m}))},D=e=>{for(let t of e)t.t===`traded`?a.coin(t.side===`buy`||t.profit>=0):t.t===`deed`||t.t===`stand`?a.coin(t.coin>=0):t.t===`dayEnded`?a.bell():t.t===`caught`||t.t===`defaulted`||t.t===`refused`||t.t===`outbid`||t.t===`tender`&&!t.won?a.warn():t.t===`moved`?t.toll>0?a.stinger(`gateCross`):a.click():t.t===`chose`?a.insight():t.t===`levelUp`?e3(t.level).length||[...Object.values(i2),...Object.values(a2),18,19,20].includes(t.level)?a.stinger(`stageUp`):a.insight():t.t===`ending`&&a.stinger(t.id===`council`||t.id===`vesuvius`?`endingGood`:`endingBad`)},O=e=>{let t=m.home,n=h6(m,e);return v?.kind===`home`&&m.home!==t&&S(),D(n),j.onSimEvents(n,m),T(j.panel),n[0]?.t!==`refused`&&E(),n},k=()=>{a.click(),matchMedia(`(max-width: 760px) and (orientation: portrait)`).matches?document.body.classList.toggle(`desktop-force`):document.body.classList.toggle(`handheld-mode`)},A=(e,t)=>{a.gate(),j.recordWonder(`gateway_zigzag`),j.setPanel({kind:`gate`,portalEvent:e,fromMap:t},m)},ee=()=>{if(j.panel.kind!==`none`)return;if(v){let e=e5(v,h.x,h.z);if(!e)return;a.click(),e.open===`exit`?C():e.open===`sleep`?O({t:`endDay`}):j.setPanel(e.open,m);return}let e=h.findNearestInteractable(m.at);if(e){if(a.click(),e.kind===`stall`)j.setPanel({kind:w5(m)},m);else if(e.kind===`stand`)j.setPanel({kind:`stand`,at:e.place.id},m);else if(e.kind===`door`){let{m:t,id:n}=e.place;t===`house_residence`&&n!==m.home?j.setPanel({kind:`home`,id:n},m):x(m8[t])}else if(e.kind===`npc`)j.setPanel({kind:`npc`,npcId:e.place?.id??`gauramma_settiti`},m);else if(e.kind===`wonder`&&e.wonderId&&e.place){a.insight(),j.recordWonder(e.wonderId);let t=e.wonderId;(t===`hemakuta_hill`||t===`musical_hall`)&&O({t:`visit`,id:t});let n=ev[e.place.m];i.focusMonument(e.place.x,e.place.z,n.h),j.setPanel({kind:`wonder`,wonderId:e.wonderId},m)}else if(e.kind===`gate`&&e.portal&&e.targetDistrict&&e.portalIndex!==void 0){if(g(e.portalIndex)){O({t:`travel`,to:e.targetDistrict});return}A({portalIndex:e.portalIndex,portal:e.portal,targetDistrict:e.targetDistrict})}}},j=new wS(nC,{onStartNew(e){a.bell(),S(),d=e,m=E2(e),h.teleportToDistrict(m.at),j.setSeed(e),j.resetSessionMeta(),i.setMode(`play`),j.setPanel({kind:`none`},m),E()},onContinue(){f&&(a.bell(),S(),m=f,h.teleportToDistrict(m.at),j.setSeed(d),j.resetSessionMeta(),i.setMode(`play`),j.setPanel(m.destitute?{kind:`destitute`}:{kind:`none`},m))},onCommand:O,onGateResolve(e,t,n){t===`cancel`?(n||h.pushBackFromPortal(e.portal,m.at),j.setPanel(n?{kind:`map`}:{kind:`none`},m)):O({t:`travel`,to:e.targetDistrict,night:t===`night`}).some(e=>e.t===`moved`)?(n?h.teleportToDistrict(e.targetDistrict):h.stepThroughPortal(e.portal,e.targetDistrict),m.ending||j.setPanel({kind:`none`},m)):m.ending||(n||h.pushBackFromPortal(e.portal,m.at),j.setPanel({kind:`none`},m))},onFastTravel(e){if(S(),!x4(m,e)&&y4(m.at,e)){let t=s8(m.at,e);if(t>=0){A({portalIndex:t,portal:i8[t],targetDistrict:e},!0);return}}O({t:`travel`,to:e}).some(e=>e.t===`moved`)&&(h.teleportToDistrict(e),j.setPanel({kind:`none`},m))},onInteractPrompt:ee,onEnter:x,onToggleMap(){j.panel.kind!==`title`&&j.panel.kind!==`ending`&&j.panel.kind!==`destitute`&&(a.click(),j.setPanel(j.panel.kind===`map`?{kind:`none`}:{kind:`map`},m))},onOpenLedger(){j.panel.kind!==`title`&&j.panel.kind!==`ending`&&(a.click(),j.setPanel(j.panel.kind===`ledger`?{kind:`none`}:{kind:`ledger`},m))},onOpenCodex(){j.panel.kind!==`title`&&j.panel.kind!==`ending`&&(a.click(),j.setPanel(j.panel.kind===`codex`?{kind:`none`}:{kind:`codex`},m))},onToggleHandheld:k,onAudio(e){return e===`muted`?a.configure({muted:!a.muted}):a.cycle(e),a.click(),Sb.save(ES,JSON.stringify(a.settings)),a.settings},onCycleAssist(){return o=g5[(g5.indexOf(o)+1)%g5.length],a.click(),o===`adaptive`&&l(),Sb.save(eC,o),T(j.panel),o},onPinMusic(e){_=e,j.pinnedCue=e,a.click(),T(j.panel)},async onShareEnding(){let e=cS[m.ending??`chandragiri`].title,t=`${location.origin}${location.pathname}?seed=${d}`,n=`Scales of Pampapura · Day ${m.day} · ${e} · ${f4(m)} panam · Maryada ${m.maryada} · ${j.getDiscoveredWonderCount()}/${nx.length} Wonders. Beat my market (Seed #${d}):`;return Sb.share({text:n,url:t})},onPanelChanged(e){e.kind===`none`&&l(),T(e),e.kind===`title`?i.setMode(`title`):e.kind===`map`?(S(),i.setMode(`map`)):e.kind!==`wonder`&&i.setMode(v?`interior`:`play`)}});j.setSeed(d),j.audio=a.settings,j.assist=o;let M=new bb(tC,rC,{onInteract(){j.panel.kind===`none`?ee():[`npc`,`ledger`,`wonder`,`story`,`chest`].includes(j.panel.kind)&&j.dismiss()},onSecondary(){j.panel.kind===`none`?(a.click(),v?C():j.setPanel({kind:`trade`},m)):j.panel.kind!==`title`&&j.panel.kind!==`ending`&&j.panel.kind!==`destitute`&&(j.panel.kind===`gate`&&!j.panel.fromMap&&h.pushBackFromPortal(j.panel.portalEvent.portal,m.at),j.dismiss())},onMap(){j.panel.kind!==`title`&&j.panel.kind!==`ending`&&j.panel.kind!==`destitute`&&(a.click(),j.setPanel(j.panel.kind===`map`?{kind:`none`}:{kind:`map`},m))},onLedger(){j.panel.kind!==`title`&&j.panel.kind!==`ending`&&j.panel.kind!==`destitute`&&(a.click(),j.setPanel(j.panel.kind===`ledger`?{kind:`none`}:{kind:`ledger`},m))},onWonders(){j.panel.kind!==`title`&&j.panel.kind!==`ending`&&j.panel.kind!==`destitute`&&(a.click(),j.setPanel(j.panel.kind===`codex`?{kind:`none`}:{kind:`codex`},m))},onWork(){j.panel.kind!==`title`&&j.panel.kind!==`ending`&&j.panel.kind!==`destitute`&&(a.click(),j.setPanel(j.panel.kind===`work`?{kind:`none`}:{kind:`work`},m))},onEndDay(){j.panel.kind===`none`&&O({t:`endDay`})},onBack(){j.panel.kind!==`none`&&j.panel.kind!==`title`&&j.panel.kind!==`ending`&&j.panel.kind!==`destitute`?(j.panel.kind===`gate`&&!j.panel.fromMap&&h.pushBackFromPortal(j.panel.portalEvent.portal,m.at),j.dismiss()):j.panel.kind===`none`&&v&&(a.click(),C())},onToggleHandheld:k});if(e)b(!0),i.setMode(`map`),nC.innerHTML=`<div class="ht-panel" style="position:fixed;top:10px;left:10px;padding:8px 12px;pointer-events:auto;"><b>Hampi Valley Model (?view=map)</b> <a class="ht-btn" style="margin-left:8px;text-decoration:none;" href="./">Play Game</a></div>`;else{i.setMode(`title`),j.setPanel({kind:`title`,hasSave:!!f,seed:d},m),b(!0);let e=()=>a.unlock();for(let t of[`pointerdown`,`keydown`,`click`])window.addEventListener(t,e,{capture:!0,once:!0})}let N=document.querySelector(`#screen-frame`),P=document.createElement(`div`);P.id=`museum-flags`,N.appendChild(P);let F=_8.map(e=>{let t=document.createElement(`div`);return t.className=`ht-flag`,t.innerHTML=`<span>${e.label}</span>`,P.appendChild(t),{f:e,el:t}}),I=new W,L=0,te=performance.now(),ne=!1,re=0,ie=u=>{let d=u-te,p=Math.min(.05,d/1e3);if(te=u,d>24?(L+=p)>2.2&&(L=0,n>1?(n=Math.max(1,n-.5),t.setPixelRatio(n)):t.shadowMap.enabled&&(t.shadowMap.enabled=!1)):L=Math.max(0,L-p),j.panel.kind===`story`){let e=M.getMoveVector();e.x===0&&e.z===0?ne=!0:ne&&!t3(m).length&&j.dismiss()}else ne=!1;if(!e&&j.panel.kind===`none`&&!m.ending){let e=M.getMoveVector();if(v){if(Ex(v,h,e.x,e.z,p))a.click(),C();else{let e=e5(v,h.x,h.z);j.tick(m,e&&{kind:`station`,label:e.label,dist:e.dist})}}else{h.cart=m.cart;let t=h.wading,n=h.step(p,e.x,e.z,m.at);h.wading&&!t?(a.splash(),re=.45):h.wading&&Math.hypot(h.vx,h.vz)>.5&&(re-=p)<=0&&(a.splash(!1),re=.45),n&&(g(n.portalIndex)?O({t:`travel`,to:n.targetDistrict}):n.portal.gate||n.portal.ferry?(h.pushBackFromPortal(n.portal,m.at),A(n)):O({t:`travel`,to:n.targetDistrict}).some(e=>e.t===`moved`)?h.stepThroughPortal(n.portal,n.targetDistrict):h.pushBackFromPortal(n.portal,m.at));let r=h.findNearestInteractable(m.at);j.tick(m,r)}}let _=`${m.level}:${m.at}`;_!==c&&(c=_,l()),j.panel.kind===`none`&&!m.ending&&(s=Math.max(0,s-p));let y=Math.hypot(h.vx,h.vz);r.update(p,m,h.x,h.z,h.heading,y,S5(m,o,s));let b=tC.clientWidth,x=Math.max(1,tC.clientHeight);t.setSize(b,x,!1),i.update(p,b/x,h.x,h.z,h.vx,h.vz),t.render(r.scene,i.camera);let S=!v&&(e||j.panel.kind===`map`||j.panel.kind===`title`);if(P.style.display=S?``:`none`,S){let t=j.panel.kind===`title`&&f?f:m,n=e?r8:r8.filter(e=>!x4(t,e.id));for(let{f:t,el:r}of F)e||n.some(e=>Math.abs(t.x-e.x)<=e.w/2+4&&Math.abs(t.z-e.z)<=e.d/2+4)?(I.set(t.x,t.y,t.z).project(i.camera),I.z>1||I.x<-1.05||I.x>1.05||I.y<-1.05||I.y>1.05?r.style.display=`none`:(r.style.display=``,r.style.left=`${(I.x*.5+.5)*100}%`,r.style.top=`${(-I.y*.5+.5)*100}%`)):r.style.display=`none`}requestAnimationFrame(ie)};requestAnimationFrame(ie)}(aC===`map`);
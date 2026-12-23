var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1006,o=1008,s=1009,c=1012,l=1014,u=1015,d=1016,f=1017,p=1018,m=1020,h=1023,g=1026,_=1027,v=1028,y=1029,b=1030,x=1031,S=1033,C=2300,w=2301,T=2302,E=2303,D=2400,ee=2401,te=2402,O=`srgb`,ne=`srgb-linear`,re=`linear`,k=`srgb`,A=7680,ie=35044,ae=2e3;function oe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function j(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function se(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ce(){let e=se(`canvas`);return e.style.display=`block`,e}var le={};function ue(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function de(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function M(...e){e=de(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function N(...e){e=de(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fe(...e){let t=e.join(` `);t in le||(le[t]=!0,M(...e))}function pe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var me={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},he=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ge=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_e=1234567,ve=Math.PI/180,ye=180/Math.PI;function be(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ge[e&255]+ge[e>>8&255]+ge[e>>16&255]+ge[e>>24&255]+`-`+ge[t&255]+ge[t>>8&255]+`-`+ge[t>>16&15|64]+ge[t>>24&255]+`-`+ge[n&63|128]+ge[n>>8&255]+`-`+ge[n>>16&255]+ge[n>>24&255]+ge[r&255]+ge[r>>8&255]+ge[r>>16&255]+ge[r>>24&255]).toLowerCase()}function xe(e,t,n){return Math.max(t,Math.min(n,e))}function Se(e,t){return(e%t+t)%t}function Ce(e,t,n){return(1-n)*e+n*t}function we(e){return 2**Math.floor(Math.log2(e))}function Te(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Ee(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Te(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function et(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Te(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var tt={DEG2RAD:ve,RAD2DEG:ye,generateUUID:be,clamp:xe,euclideanModulo:Se,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Ce,damp:function(e,t,n,r){return Ce(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Se(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(_e=e);let t=_e+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ve},radToDeg:function(e){return e*ye},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:we,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:M(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:et,denormalize:Ee},P=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:M(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(it.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(it.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this.z=xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this.z=xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rt.copy(this).projectOnVector(e),this.sub(rt)}reflect(e){return this.sub(rt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rt=new F,it=new nt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ot.makeScale(e,t)),this}rotate(e){return fe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ot.makeRotation(-e)),this}translate(e,t){return fe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ot.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ot=new at,st=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ct=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),lt=function(){let e={enabled:!0,workingColorSpace:ne,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ut(e.r),e.g=ut(e.g),e.b=ut(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=dt(e.r),e.g=dt(e.g),e.b=dt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?re:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ne]:{primaries:t,whitePoint:r,transfer:re,toXYZ:st,fromXYZ:ct,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:O},outputColorSpaceConfig:{drawingBufferColorSpace:O}},[O]:{primaries:t,whitePoint:r,transfer:k,toXYZ:st,fromXYZ:ct,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:O}}}),e}();function ut(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function dt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ft,pt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ft===void 0&&(ft=se(`canvas`)),ft.width=e.width,ft.height=e.height;let t=ft.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ft}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=se(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ut(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ut(t[e]/255)*255):t[e]=ut(t[e]);return{data:t,width:e.width,height:e.height}}return M(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},mt=0,ht=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mt++}),this.uuid=be(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(I(r[t].image)):e.push(I(r[t]))}else e=I(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function I(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(M(`Texture: Unable to serialize Texture.`),{})}var gt=0,_t=new F,vt=class r extends he{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,d=h,f=s,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gt++}),this.uuid=be(),this.name=``,this.source=new ht(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_t).x}get height(){return this.source.getSize(_t).y}get depth(){return this.source.getSize(_t).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){M(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?M(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null,vt.DEFAULT_MAPPING=300,vt.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this.z=xe(this.z,e.z,t.z),this.w=xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this.z=xe(this.z,e,t),this.w=xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},L=class extends he{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new vt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ht(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},bt=class extends L{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xt=class extends vt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},St=class extends vt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ct=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wt.setFromMatrixColumn(e,0).length(),i=1/wt.setFromMatrixColumn(e,1).length(),a=1/wt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Et,e,en)}lookAt(e,t,n){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),tn.crossVectors(n,rn),tn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),tn.crossVectors(n,rn)),tn.normalize(),nn.crossVectors(rn,tn),r[0]=tn.x,r[4]=nn.x,r[8]=rn.x,r[1]=tn.y,r[5]=nn.y,r[9]=rn.y,r[2]=tn.z,r[6]=nn.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],te=r[2],O=r[6],ne=r[10],re=r[14],k=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*te+c*k,i[4]=a*S+o*E+s*O+c*A,i[8]=a*C+o*D+s*ne+c*ie,i[12]=a*w+o*ee+s*re+c*ae,i[1]=l*x+u*T+d*te+f*k,i[5]=l*S+u*E+d*O+f*A,i[9]=l*C+u*D+d*ne+f*ie,i[13]=l*w+u*ee+d*re+f*ae,i[2]=p*x+m*T+h*te+g*k,i[6]=p*S+m*E+h*O+g*A,i[10]=p*C+m*D+h*ne+g*ie,i[14]=p*w+m*ee+h*re+g*ae,i[3]=_*x+v*T+y*te+b*k,i[7]=_*S+v*E+y*O+b*A,i[11]=_*C+v*D+y*ne+b*ie,i[15]=_*w+v*ee+y*re+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,te=_*ee-v*D+y*E+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/te;return e[0]=(o*ee-s*D+c*E)*O,e[1]=(r*D-n*ee-i*E)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*ee-c*w)*O,e[5]=(t*ee-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*D-o*T+c*C)*O,e[9]=(n*T-t*D-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*E-s*C)*O,e[13]=(t*E-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=wt.set(r[0],r[1],r[2]).length(),o=wt.set(r[4],r[5],r[6]).length(),s=wt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Tt.copy(this);let c=1/a,l=1/o,u=1/s;return Tt.elements[0]*=c,Tt.elements[1]*=c,Tt.elements[2]*=c,Tt.elements[4]*=l,Tt.elements[5]*=l,Tt.elements[6]*=l,Tt.elements[8]*=u,Tt.elements[9]*=u,Tt.elements[10]*=u,t.setFromRotationMatrix(Tt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ae,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ae,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wt=new F,Tt=new Ct,Et=new F(0,0,0),en=new F(1,1,1),tn=new F,nn=new F,rn=new F,an=new Ct,on=new nt,sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:M(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return an.makeRotationFromQuaternion(e),this.setFromRotationMatrix(an,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return on.setFromEuler(this),this.setFromQuaternion(on,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER=`XYZ`;var cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ln=0,un=new F,dn=new nt,fn=new Ct,pn=new F,mn=new F,hn=new F,gn=new nt,_n=new F(1,0,0),vn=new F(0,1,0),yn=new F(0,0,1),bn={type:`added`},xn={type:`removed`},Sn={type:`childadded`,child:null},Cn={type:`childremoved`,child:null},wn=!0,Tn=!0,En=class e extends he{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ln++}),this.uuid=be(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new sn,r=new nt,i=new F(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new at}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=wn,this.matrixWorldAutoUpdate=Tn,this.matrixWorldNeedsUpdate=!1,this.layers=new cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis(_n,e)}rotateY(e){return this.rotateOnAxis(vn,e)}rotateZ(e){return this.rotateOnAxis(yn,e)}translateOnAxis(e,t){return un.copy(e).applyQuaternion(this.quaternion),this.position.add(un.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_n,e)}translateY(e){return this.translateOnAxis(vn,e)}translateZ(e){return this.translateOnAxis(yn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pn.copy(e):pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(mn,pn,this.up):fn.lookAt(pn,mn,this.up),this.quaternion.setFromRotationMatrix(fn),r&&(fn.extractRotation(r.matrixWorld),dn.setFromRotationMatrix(fn),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(N(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null):N(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,e,hn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,gn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fe(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fe(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tn=e}};En.DEFAULT_UP=new F(0,1,0);var er=class extends En{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tr={type:`move`},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new er;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ir={h:0,s:0,l:0},ar={h:0,s:0,l:0};function or(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var R=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=O){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=Se(e,1),t=xe(t,0,1),n=xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=or(i,r,e+1/3),this.g=or(i,r,e),this.b=or(i,r,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=O){function n(t){t!==void 0&&parseFloat(t)<1&&M(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:M(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);M(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=O){let n=rr[e.toLowerCase()];return n===void 0?M(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ut(e.r),this.g=ut(e.g),this.b=ut(e.b),this}copyLinearToSRGB(e){return this.r=dt(e.r),this.g=dt(e.g),this.b=dt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=O){return lt.workingToColorSpace(sr.copy(this),e),Math.round(xe(sr.r*255,0,255))*65536+Math.round(xe(sr.g*255,0,255))*256+Math.round(xe(sr.b*255,0,255))}getHexString(e=O){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(sr.copy(this),t);let n=sr.r,r=sr.g,i=sr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(sr.copy(this),t),e.r=sr.r,e.g=sr.g,e.b=sr.b,e}getStyle(e=O){lt.workingToColorSpace(sr.copy(this),e);let t=sr.r,n=sr.g,r=sr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(ar),ir.s===0&&(ir.h=ar.h),ar.s===0&&(ar.h=ir.h);let n=Ce(ir.h,ar.h,t),r=Ce(ir.s,ar.s,t),i=Ce(ir.l,ar.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sr=new R;R.NAMES=rr;var cr=class extends En{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lr=new F,ur=new F,dr=new F,fr=new F,pr=new F,mr=new F,hr=new F,gr=new F,_r=new F,vr=new F,yr=new yt,br=new yt,xr=new yt,Sr=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),lr.subVectors(e,t),r.cross(lr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){lr.subVectors(r,t),ur.subVectors(n,t),dr.subVectors(e,t);let a=lr.dot(lr),o=lr.dot(ur),s=lr.dot(dr),c=ur.dot(ur),l=ur.dot(dr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fr)!==null&&fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fr.x),s.addScaledVector(a,fr.y),s.addScaledVector(o,fr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return yr.setScalar(0),br.setScalar(0),xr.setScalar(0),yr.fromBufferAttribute(e,t),br.fromBufferAttribute(e,n),xr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yr,i.x),a.addScaledVector(br,i.y),a.addScaledVector(xr,i.z),a}static isFrontFacing(e,t,n,r){return lr.subVectors(n,t),ur.subVectors(e,t),lr.cross(ur).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lr.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),lr.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pr.subVectors(r,n),mr.subVectors(i,n),gr.subVectors(e,n);let s=pr.dot(gr),c=mr.dot(gr);if(s<=0&&c<=0)return t.copy(n);_r.subVectors(e,r);let l=pr.dot(_r),u=mr.dot(_r);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(pr,a);vr.subVectors(e,i);let f=pr.dot(vr),p=mr.dot(vr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cr=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Tr):Tr.fromBufferAttribute(r,t),Tr.applyMatrix4(e.matrixWorld),this.expandByPoint(Tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Tr),Tr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oi),si.subVectors(this.max,oi),ei.subVectors(e.a,oi),ti.subVectors(e.b,oi),ni.subVectors(e.c,oi),!di(ui,ei,ti,ni,si)))return!1;ri.subVectors(ti,ei),ii.subVectors(ni,ti),ai.subVectors(ei,ni);let t=[0,-ri.z,ri.y,0,-ii.z,ii.y,0,-ai.z,ai.y,ri.z,0,-ri.x,ii.z,0,-ii.x,ai.z,0,-ai.x,-ri.y,ri.x,0,-ii.y,ii.x,0,-ai.y,ai.x,0];return di(t,ei,ti,ni,si)?(ci.crossVectors(ri,ii),t=[ci.x,ci.y,ci.z],di(t,ei,ti,ni,si)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wr=[new F,new F,new F,new F,new F,new F,new F,new F],Tr=new F,Er=new Cr,ei=new F,ti=new F,ni=new F,ri=new F,ii=new F,ai=new F,oi=new F,si=new F,ci=new F,li=new F,ui=[1,0,0,0,1,0,0,0,1];function di(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){li.fromArray(e,a);let o=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),s=t.dot(li),c=n.dot(li),l=r.dot(li);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fi=new F,pi=new P,mi=0,hi=class extends he{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ie,this.updateRanges=[],this.gpuType=u,this.version=0,this._normalizationScale=e===void 0?void 0:Te(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix3(e),this.setXY(t,pi.x,pi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix3(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ee(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?et(e,this.array):Math.round(e*t)}},gi=class extends hi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_i=class extends hi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vi=class extends hi{constructor(e,t,n){super(new Float32Array(e),t,n)}},yi=new Cr,bi=new F,xi=new F,Si=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bi.subVectors(e,this.center);let t=bi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bi.copy(e.center).add(xi)),this.expandByPoint(bi.copy(e.center).sub(xi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=0,wi=new Ct,Ti=new En,Ei=new F,ea=new Cr,ta=new Cr,na=new F,ra=new F,ia=new F,aa=class e extends he{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=be(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(oe(e)?_i:gi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new at().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Ti.lookAt(e),Ti.updateMatrix(),this.applyMatrix4(Ti.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&M(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)N(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ea.setFromBufferAttribute(n),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,ea.min),ia.addVectors(this.boundingBox.max,ea.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(ia)):(this.boundingBox.expandByPoint(ea.min),this.boundingBox.expandByPoint(ea.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&N(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)N(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);else if(e){let n=this.boundingSphere.center;if(ea.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ta.setFromBufferAttribute(n),this.morphTargetsRelative?(ra.addVectors(ea.min,ta.min),ia.addVectors(ea.max,ta.max),ea.expandByPoint(ra),ea.expandByPoint(ia)):(ea.expandByPoint(ta.min),ea.expandByPoint(ta.max))}ea.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)na.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(na));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)na.fromBufferAttribute(a,t),o&&(Ei.fromBufferAttribute(e,t),na.add(Ei)),r=Math.max(r,n.distanceToSquared(na))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&N(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){N(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let l=new F,u=new F,d=new F,f=new P,p=new P,m=new P,h=new F,g=new F;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new F,b=new F,x=new F,S=new F;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)na.fromBufferAttribute(e,t),na.normalize(),e.setXYZ(t,na.x,na.y,na.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hi(a,r,i)}if(this.index===null)return M(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},oa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ie,this.updateRanges=[],this.version=0,this.uuid=be()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sa(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sa(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sa(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=be()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ca=new F,la=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Te(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix4(e),this.setXYZ(t,ca.x,ca.y,ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyNormalMatrix(e),this.setXYZ(t,ca.x,ca.y,ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.transformDirection(e),this.setXYZ(t,ca.x,ca.y,ca.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ue(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new hi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ue(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ee(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?et(e,this.data.array):Math.round(e*t)}},ua=new F,da=new F,fa=new at,pa=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ua.subVectors(n,t).cross(da.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ua),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fa.getNormalMatrix(e),r=this.coplanarPoint(ua).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ma=0,ha=class extends he{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=be(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=A,this.stencilZFail=A,this.stencilZPass=A,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){M(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?M(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new R().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new pa().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ga=class extends ha{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new R(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_a,va=new F,ya=new F,ba=new F,xa=new P,Sa=new P,Ca=new Ct,wa=new F,Ta=new F,Ea=new F,eo=new P,to=new P,no=new P,ro=class extends En{constructor(e=new ga){if(super(),this.isSprite=!0,this.type=`Sprite`,_a===void 0){_a=new aa;let e=new oa(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute(`position`,new la(e,3,0,!1)),_a.setAttribute(`uv`,new la(e,2,3,!1))}this.geometry=_a,this.material=e,this.center=new P(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&N(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ya.setFromMatrixScale(this.matrixWorld),Ca.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-ba.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;io(wa.set(-.5,-.5,0),ba,a,ya,r,i),io(Ta.set(.5,-.5,0),ba,a,ya,r,i),io(Ea.set(.5,.5,0),ba,a,ya,r,i),eo.set(0,0),to.set(1,0),no.set(1,1);let o=e.ray.intersectTriangle(wa,Ta,Ea,!1,va);if(o===null&&(io(Ta.set(-.5,.5,0),ba,a,ya,r,i),to.set(0,1),(o=e.ray.intersectTriangle(wa,Ea,Ta,!1,va))===null))return;let s=e.ray.origin.distanceTo(va);s<e.near||s>e.far||t.push({distance:s,point:va.clone(),uv:Sr.getInterpolation(va,wa,Ta,Ea,eo,to,no,new P),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function io(e,t,n,r,i,a){xa.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Sa.copy(xa):(Sa.x=a*xa.x-i*xa.y,Sa.y=i*xa.x+a*xa.y),e.copy(t),e.x+=Sa.x,e.y+=Sa.y,e.applyMatrix4(Ca)}var ao=new F,oo=new F,so=new F,co=new F,lo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ao)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ao.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ao.copy(this.origin).addScaledVector(this.direction,t),ao.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oo.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),co.copy(this.origin).sub(oo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=co.dot(this.direction),s=-co.dot(so),c=co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oo).addScaledVector(so,d),f}intersectSphere(e,t){if(e.radius<0)return null;ao.subVectors(e.center,this.origin);let n=ao.dot(this.direction),r=ao.dot(ao)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ao)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,te,O,ne,re,k;if(y>=b&&y>=x?(w=s,D=u,O=p,k=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,te=h,ne=_,re=v):(S=l,C=c,T=f,E=d,ee=h,te=m,ne=v,re=_)):b>=x?(w=c,D=d,O=m,k=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,te=p,ne=v,re=g):(S=s,C=l,T=u,E=f,ee=p,te=h,ne=g,re=v)):(w=l,D=f,O=h,k=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,te=m,ne=g,re=_):(S=c,C=s,T=d,E=u,ee=m,te=p,ne=_,re=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*D,j=E-ie*D,se=ee-A*O,ce=te-ie*O,le=ne-A*k,ue=re-ie*k,de=le*ce-ue*se,M=oe*ue-j*le,N=se*j-ce*oe;if(r){if(de<0||M<0||N<0)return null}else if((de<0||M<0||N<0)&&(de>0||M>0||N>0))return null;let fe=de+M+N;if(fe===0)return null;let pe=ae*(de*D+M*O+N*k);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uo=class extends ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fo=new Ct,po=new lo,mo=new Si,ho=new F,go=new F,_o=new F,vo=new F,yo=new F,bo=new F,xo=new F,So=new P,Co=new P,wo=new P,To=new yt,Eo=new yt,es=new F,ts=new F,z=class extends En{constructor(e=new aa,t=new uo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Eo.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(To.fromBufferAttribute(a[e],t),o?Eo.addScaledVector(To,r):Eo.addScaledVector(To.sub(n),r))}n.add(Eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),po.copy(e.ray).recast(e.near),mo.containsPoint(po.origin)===!1&&(po.intersectSphere(mo,ho)===null||po.origin.distanceToSquared(ho)>(e.far-e.near)**2)||(fo.copy(i).invert(),po.copy(e.ray).applyMatrix4(fo),(n.boundingBox===null||po.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,po)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ns(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ts.copy(s),ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ts);return c<n.near||c>n.far?null:{distance:c,point:ts.clone(),object:e}}function rs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,go),e.getVertexAttribute(`position`,c,_o),e.getVertexAttribute(`position`,l,vo);let u=ns(e,t,n,r,go,_o,vo,es);if(u){let t=new F;Sr.getBarycoord(es,go,_o,vo,t),i&&(e.getVertexAttribute(`uv`,s,So),e.getVertexAttribute(`uv`,c,Co),e.getVertexAttribute(`uv`,l,wo),u.uv=new P().addScaledVector(So,t.x).addScaledVector(Co,t.y).addScaledVector(wo,t.z)),a&&(e.getVertexAttribute(`uv1`,s,So),e.getVertexAttribute(`uv1`,c,Co),e.getVertexAttribute(`uv1`,l,wo),u.uv1=new P().addScaledVector(So,t.x).addScaledVector(Co,t.y).addScaledVector(wo,t.z)),o&&(e.getVertexAttribute(`normal`,s,yo),e.getVertexAttribute(`normal`,c,bo),e.getVertexAttribute(`normal`,l,xo),u.normal=new F().addScaledVector(yo,t.x).addScaledVector(bo,t.y).addScaledVector(xo,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new F,materialIndex:0};Sr.getNormal(go,_o,vo,n.normal),u.face=n,u.barycoord=t}return u}var is=class extends vt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},as=class extends hi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new Ct,ss=new Ct,cs=[],ls=new Cr,us=new Ct,ds=new z,fs=new Si,ps=class extends z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,us)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),ls.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(ls)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),fs.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),e.ray.intersectsSphere(fs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,os),ss.multiplyMatrices(n,os),ds.matrixWorld=ss,ds.raycast(e,cs);for(let e=0,n=cs.length;e<n;e++){let n=cs[e];n.instanceId=i,n.object=this,t.push(n)}cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(r*this.count),r,this.count,v,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new Si,hs=new P(.5,.5),gs=new F,_s=class{constructor(e=new pa,t=new pa,n=new pa,r=new pa,i=new pa,a=new pa){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ae,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476+hs.distanceTo(e.center),ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gs.x=r.normal.x>0?e.max.x:e.min.x,gs.y=r.normal.y>0?e.max.y:e.min.y,gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vs=new Ct,ys=class e{constructor(){this.coordinateSystem=ae,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _s),n[e].setFromProjectionMatrix(vs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _s),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bs=class extends ha{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new R(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xs=new F,Ss=new F,Cs=new Ct,ws=new lo,Ts=new Si,Es=new F,ec=new F,tc=class extends En{constructor(e=new aa,t=new bs){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xs.fromBufferAttribute(t,e-1),Ss.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xs.distanceTo(Ss);e.setAttribute(`lineDistance`,new vi(n,1))}else M(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(r),Ts.radius+=i,e.ray.intersectsSphere(Ts)===!1)return;Cs.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Cs);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=nc(this,e,ws,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=nc(this,e,ws,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=nc(this,e,ws,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=nc(this,e,ws,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function nc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xs.fromBufferAttribute(s,i),Ss.fromBufferAttribute(s,a),n.distanceSqToSegment(xs,Ss,Es,ec)>r)return;Es.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Es);if(!(c<t.near||c>t.far))return{distance:c,point:ec.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var rc=new F,ic=new F,ac=class extends tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)rc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+rc.distanceTo(ic);e.setAttribute(`lineDistance`,new vi(n,1))}else M(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},oc=class extends ha{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new R(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sc=new Ct,cc=new lo,lc=new Si,uc=new F,dc=class extends En{constructor(e=new aa,t=new oc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),lc.radius+=i,e.ray.intersectsSphere(lc)===!1)return;sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);uc.fromBufferAttribute(l,n),fc(uc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)uc.fromBufferAttribute(l,a),fc(uc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fc(e,t,n,r,i,a,o){let s=cc.distanceSqToPoint(e);if(s<n){let n=new F;cc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pc=class extends vt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mc=class extends vt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hc=class extends vt{constructor(e,t,n=l,i,a,o,s=r,c=r,u,d=g,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ht(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gc=class extends hc{constructor(e,t=l,n=301,i,a,o=r,s=r,c,u=g){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_c=class extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vc=class e extends aa{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vi(c,3)),this.setAttribute(`normal`,new vi(l,3)),this.setAttribute(`uv`,new vi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yc=class e extends aa{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new F,g=new F;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new vi(o,3)),this.setAttribute(`normal`,new vi(s,3)),this.setAttribute(`uv`,new vi(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bc=class e extends aa{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new vi(a,3)),this.setAttribute(`normal`,new vi(o,3)),this.setAttribute(`uv`,new vi(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xc=class e extends aa{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new vi(u,3)),this.setAttribute(`normal`,new vi(d,3)),this.setAttribute(`uv`,new vi(f,2));function _(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class e extends xc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class e extends aa{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new vi(i,3)),this.setAttribute(`normal`,new vi(i.slice(),3)),this.setAttribute(`uv`,new vi(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wc=class e extends Cc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){M(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new P:new F);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new Ct;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(xe(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(xe(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ec=class extends Tc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},el=class extends Ec{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function tl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nl=new F,rl=new F,il=new tl,al=new tl,ol=new tl,sl=class extends Tc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(rl.subVectors(r[0],r[1]).add(r[0]),c=rl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(nl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=nl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),il.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),al.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ol.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(il.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),al.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ol.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(il.calc(s),al.calc(s),ol.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ll(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ul(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var dl=class extends Tc{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ul(e,r.x,i.x,a.x,o.x),ul(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Tc{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ul(e,r.x,i.x,a.x,o.x),ul(e,r.y,i.y,a.y,o.y),ul(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Tc{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Tc{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Tc{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ll(e,r.x,i.x,a.x),ll(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Tc{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ll(e,r.x,i.x,a.x),ll(e,r.y,i.y,a.y),ll(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Tc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(cl(o,s.x,c.x,l.x,u.x),cl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:sl,CubicBezierCurve:dl,CubicBezierCurve3:fl,EllipseCurve:Ec,LineCurve:pl,LineCurve3:ml,QuadraticBezierCurve:hl,QuadraticBezierCurve3:gl,SplineCurve:_l}),yl=class extends Tc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bl=class extends yl{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pl(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hl(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new dl(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _l([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ec(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class extends bl{constructor(e){super(e),this.uuid=be(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bl().fromJSON(n))}return this}};function Sl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=ru(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tl(a,o,n,s,c,l,0),o}function Cl(e,t,n,r,i){let a;if(i===ed(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wu(i/r|0,e[i],e[i+1],a);return a&&gu(a,a.next)&&(Tu(a),a=a.next),a}function wl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(gu(n,n.next)||hu(n.prev,n,n.next)===0)){if(Tu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&cu(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?eu(e,r,i,a):El(e))t.push(c.i,e.i,l.i),Tu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=tu(wl(e),t),Tl(e,t,n,r,i,a,2)):o===2&&nu(e,t,n,r,i,a):Tl(wl(e),t,n,r,i,a,1);break}}}function El(e){let t=e.prev,n=e,r=e.next;if(hu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&pu(i,s,a,c,o,l,m.x,m.y)&&hu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function eu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(hu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=uu(p,m,t,n,r),v=uu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pu(s,u,c,d,l,f,y.x,y.y)&&hu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pu(s,u,c,d,l,f,b.x,b.y)&&hu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pu(s,u,c,d,l,f,y.x,y.y)&&hu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pu(s,u,c,d,l,f,b.x,b.y)&&hu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!gu(r,i)&&_u(r,n,n.next,i)&&xu(r,i)&&xu(i,r)&&(t.push(r.i,n.i,i.i),Tu(n),Tu(n.next),n=e=i),n=n.next}while(n!==e);return wl(n)}function nu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&mu(o,e)){let s=Cu(o,e);o=wl(o,o.next),s=wl(s,s.next),Tl(o,t,n,r,i,a,0),Tl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ru(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(du(o))}i.sort(iu);for(let e=0;e<i.length;e++)n=au(i[e],n);return n}function iu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function au(e,t){let n=ou(e,t);if(!n)return t;let r=Cu(n,e);return wl(r,r.next),wl(n,n.next)}function ou(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(gu(e,n))return n;do{if(gu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&fu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&su(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function su(e,t){return hu(e.prev,e,t.prev)<0&&hu(t.next,e,e.next)<0}function cu(e,t,n,r){let i=e;do i.z===0&&(i.z=uu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,lu(i)}function lu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function uu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function du(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function fu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function pu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&fu(e,t,n,r,i,a,o,s)}function mu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!bu(e,t)&&(xu(e,t)&&xu(t,e)&&Su(e,t)&&(hu(e.prev,e,t.prev)||hu(e,t.prev,t))||gu(e,t)&&hu(e.prev,e,e.next)>0&&hu(t.prev,t,t.next)>0)}function hu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function gu(e,t){return e.x===t.x&&e.y===t.y}function _u(e,t,n,r){let i=yu(hu(e,t,n)),a=yu(hu(e,t,r)),o=yu(hu(n,r,e)),s=yu(hu(n,r,t));return!!(i!==a&&o!==s||i===0&&vu(e,n,t)||a===0&&vu(e,r,t)||o===0&&vu(n,e,r)||s===0&&vu(n,t,r))}function vu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function yu(e){return e>0?1:e<0?-1:0}function bu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_u(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function xu(e,t){return hu(e.prev,e,e.next)<0?hu(e,t,e.next)>=0&&hu(e,e.prev,t)>=0:hu(e,t,e.prev)<0||hu(e,e.next,t)<0}function Su(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Cu(e,t){let n=Eu(e.i,e.x,e.y),r=Eu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wu(e,t,n,r){let i=Eu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Tu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Eu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ed(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var td=class{static triangulate(e,t,n=2){return Sl(e,t,n)}},nd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];rd(e),id(n,e);let a=e.length;t.forEach(rd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,id(n,t[e]);let o=td.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function rd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function id(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ad=class e extends aa{constructor(e=new xl([new P(.5,.5),new P(-.5,.5),new P(-.5,-.5),new P(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new vi(r,3)),this.setAttribute(`uv`,new vi(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?od:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new F,b=new F,x=new F}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;nd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];nd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||N(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let te=C.length;function O(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new P(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new P(r/a,i/a)}let ne=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ne[e]=O(D[e],D[n],D[r]);let re=[],k,A=ne.concat();for(let e=0,t=E;e<t;e++){let t=w[e];k=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),k[e]=O(t[e],t[r],t[i]);re.push(k),A=A.concat(k)}let ie;if(p===0)ie=nd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],ne[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];k=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],k[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ie=nd.triangulateShape(e,t)}let ae=ie.length,oe=d+f;for(let e=0;e<te;e++){let t=l?ee(C[e],A[e],oe):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<te;t++){let n=l?ee(C[t],A[t],oe):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],ne[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];k=re[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],k[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=te*e;for(let e=0;e<ae;e++){let n=ie[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=te*e;for(let e=0;e<ae;e++){let n=ie[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ae;e++){let t=ie[e];ce(t[2],t[1],t[0])}for(let e=0;e<ae;e++){let t=ie[e];ce(t[0]+te*s,t[1]+te*s,t[2]+te*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;j(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];j(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function j(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=te*e,a=te*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return sd(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vl[i.type]().fromJSON(i)),new e(r,t.options)}},od={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new P(a,o),new P(s,c),new P(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new P(o,1-c),new P(l,1-d),new P(f,1-m),new P(h,1-_)]:[new P(s,1-c),new P(u,1-d),new P(p,1-m),new P(g,1-_)]}};function sd(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var cd=class e extends Cc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ld=class e extends aa{constructor(e=[new P(0,-.5),new P(.5,0),new P(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=xe(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new F,d=new P,f=new F,p=new F,m=new F,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new vi(a,3)),this.setAttribute(`uv`,new vi(o,2)),this.setAttribute(`normal`,new vi(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ud=class e extends aa{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vi(p,3)),this.setAttribute(`normal`,new vi(m,3)),this.setAttribute(`uv`,new vi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},dd=class e extends aa{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new F,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new vi(s,3)),this.setAttribute(`normal`,new vi(c,3)),this.setAttribute(`uv`,new vi(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fd=class e extends aa{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new vi(p,3)),this.setAttribute(`normal`,new vi(m,3)),this.setAttribute(`uv`,new vi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pd=class e extends aa{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new vi(c,3)),this.setAttribute(`normal`,new vi(l,3)),this.setAttribute(`uv`,new vi(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},md=class e extends aa{constructor(e=new gl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,s=new F,c=new P,l=new F,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new vi(u,3)),this.setAttribute(`normal`,new vi(d,3)),this.setAttribute(`uv`,new vi(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new vl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_d(i))i.isRenderTargetTexture?(M(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_d(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gd(e){let t={};for(let n=0;n<e.length;n++){let r=hd(e[n]);for(let e in r)t[e]=r[e]}return t}function _d(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:lt.workingColorSpace}var bd={clone:hd,merge:gd},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cd=class extends ha{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hd(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new R().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new at().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ct().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wd=class extends Cd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Td=class extends ha{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new R(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ed=class extends ha{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new R(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ef=class extends ha{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tf=class extends ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nf=class extends ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function af(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var of=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sf=class extends of{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D,endingEnd:D}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ee:i=e,o=2*t-n;break;case te:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ee:a=e,s=2*n-t;break;case te:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends of{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pf(n,t,g,y,r);i[p]=df(x,o,_,b,m)}return i}};function df(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ff(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=df(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ff(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rf(t,this.TimeBufferType),this.values=rf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rf(e.times,Array),values:rf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),af(e.settings)&&(n.settings={inTangents:rf(e.settings.inTangents,Array),outTangents:rf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case C:t=this.InterpolantFactoryMethodDiscrete;break;case w:t=this.InterpolantFactoryMethodLinear;break;case T:t=this.InterpolantFactoryMethodSmooth;break;case E:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return M(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C;case this.InterpolantFactoryMethodLinear:return w;case this.InterpolantFactoryMethodSmooth:return T;case this.InterpolantFactoryMethodBezier:return E}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;af(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;af(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(N(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(N(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){N(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){N(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&j(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){N(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===T,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,af(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mf.prototype.ValueTypeName=``,mf.prototype.TimeBufferType=Float32Array,mf.prototype.ValueBufferType=Float32Array,mf.prototype.DefaultInterpolation=w;var _f=class extends mf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`bool`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=C,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`color`;var yf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`number`;var bf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)nt.slerpFlat(i,0,a,c-o,a,c,s);return i}},xf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};xf.prototype.ValueTypeName=`quaternion`,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends mf{constructor(e,t,n){super(e,t,n)}};Sf.prototype.ValueTypeName=`string`,Sf.prototype.ValueBufferType=Array,Sf.prototype.DefaultInterpolation=C,Sf.prototype.InterpolantFactoryMethodLinear=void 0,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`vector`;var wf=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new R(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tf=class extends wf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ef=new Ct,ep=new F,tp=new F,np=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rp=new F,ip=new nt,ap=new F,op=class extends En{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=ae,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rp,ip,ap),ap.x===1&&ap.y===1&&ap.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rp,ip,ap.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rp,ip,ap),ap.x===1&&ap.y===1&&ap.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rp,ip,ap.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sp=new F,cp=new P,lp=new P,up=class extends op{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ye*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ve*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ye*2*Math.atan(Math.tan(ve*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sp.x,sp.y).multiplyScalar(-e/sp.z),sp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sp.x,sp.y).multiplyScalar(-e/sp.z)}getViewSize(e,t){return this.getViewBounds(e,cp,lp),t.subVectors(lp,cp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ve*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dp=class extends op{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fp=class extends np{constructor(){super(new dp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pp=class extends wf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new fp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mp=-90,hp=1,gp=class extends En{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new up(mp,hp,e,t);r.layers=this.layers,this.add(r);let i=new up(mp,hp,e,t);i.layers=this.layers,this.add(i);let a=new up(mp,hp,e,t);a.layers=this.layers,this.add(a);let o=new up(mp,hp,e,t);o.layers=this.layers,this.add(o);let s=new up(mp,hp,e,t);s.layers=this.layers,this.add(s);let c=new up(mp,hp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_p=class extends up{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vp=RegExp(`[\\[\\]\\.:\\/]`,`g`),yp=`[^\\[\\]\\.:\\/]`,bp=`((?:WC+[\\/:])*)`.replace(`WC`,yp),xp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yp),Sp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yp),Cp=RegExp(`^`+bp+`([^\\[\\]:\\/]+)?`+xp+Sp+`$`),wp=[`material`,`materials`,`bones`,`map`],Tp=[`__proto__`,`constructor`,`prototype`],Ep=class{constructor(e,t,n){let r=n||em.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},em=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vp,``)}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){M(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Tp.includes(r)||Tp.includes(n.objectIndex)||Tp.includes(i)||Tp.includes(a)){N(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){N(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){N(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){N(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){N(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){N(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){N(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){N(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){N(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){N(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){N(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){N(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};em.Composite=Ep,em.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},em.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},em.prototype.GetterByBindingType=[em.prototype._getValue_direct,em.prototype._getValue_array,em.prototype._getValue_arrayElement,em.prototype._getValue_toArray],em.prototype.SetterByBindingTypeAndVersioning=[[em.prototype._setValue_direct,em.prototype._setValue_direct_setNeedsUpdate,em.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[em.prototype._setValue_array,em.prototype._setValue_array_setNeedsUpdate,em.prototype._setValue_array_setMatrixWorldNeedsUpdate],[em.prototype._setValue_arrayElement,em.prototype._setValue_arrayElement_setNeedsUpdate,em.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[em.prototype._setValue_fromArray,em.prototype._setValue_fromArray_setNeedsUpdate,em.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tm=new Ct,nm=class{constructor(e,t,n=0,r=1/0){this.ray=new lo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):N(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tm),this}intersectObject(e,t=!0,n=[]){return im(e,this,n,t),n.sort(rm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)im(e[r],this,n,t);return n.sort(rm),n}};function rm(e,t){return e.distance-t.distance}function im(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)im(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function am(e,t,n,r){let i=om(r);switch(n){case 1021:return e*t;case v:case y:return e*t/i.components*i.byteLength;case b:case x:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case h:case S:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function om(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case c:case 1011:case d:return{byteLength:2,components:1};case f:case p:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?M(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var lm={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},um=class extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vc(5,5,5),i=new Cd({name:`CubemapFromEquirect`,uniforms:hd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new z(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new gp(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gp(1,10,null),this._boxMesh=new z(new vc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fm(e,t,n){return new um(e,{minFilter:o,generateMipmaps:t,type:d,colorSpace:ne,depthBuffer:n})}function pm(e,t,n){return new Cd({name:e,uniforms:t,vertexShader:lm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mm(e){return pm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hm(e){return pm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gm=256,_m=256,vm=512,ym=class{constructor(e){this._cubeMapGenerator=new dm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(we(6/i),16),gm),s=Math.min(2*o,_m),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=fm(o,!1,!1),n.texture.minFilter=a);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bm());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(we(n),_m),vm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bm(){return pm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var B={common:{diffuse:{value:new R(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new R(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new R(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},xm={basic:{uniforms:gd([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:lm.meshbasic_vert,fragmentShader:lm.meshbasic_frag},lambert:{uniforms:gd([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new R(0)},envMapIntensity:{value:1}}]),vertexShader:lm.meshlambert_vert,fragmentShader:lm.meshlambert_frag},phong:{uniforms:gd([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new R(0)},specular:{value:new R(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lm.meshphong_vert,fragmentShader:lm.meshphong_frag},standard:{uniforms:gd([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new R(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lm.meshphysical_vert,fragmentShader:lm.meshphysical_frag},toon:{uniforms:gd([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new R(0)}}]),vertexShader:lm.meshtoon_vert,fragmentShader:lm.meshtoon_frag},matcap:{uniforms:gd([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:lm.meshmatcap_vert,fragmentShader:lm.meshmatcap_frag},points:{uniforms:gd([B.points,B.fog]),vertexShader:lm.points_vert,fragmentShader:lm.points_frag},dashed:{uniforms:gd([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lm.linedashed_vert,fragmentShader:lm.linedashed_frag},depth:{uniforms:gd([B.common,B.displacementmap]),vertexShader:lm.depth_vert,fragmentShader:lm.depth_frag},normal:{uniforms:gd([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:lm.meshnormal_vert,fragmentShader:lm.meshnormal_frag},sprite:{uniforms:gd([B.sprite,B.fog]),vertexShader:lm.sprite_vert,fragmentShader:lm.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lm.background_vert,fragmentShader:lm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lm.backgroundCube_vert,fragmentShader:lm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lm.cube_vert,fragmentShader:lm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lm.equirect_vert,fragmentShader:lm.equirect_frag},distance:{uniforms:gd([B.common,B.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lm.distance_vert,fragmentShader:lm.distance_frag},shadow:{uniforms:gd([B.lights,B.fog,{color:{value:new R(0)},opacity:{value:1}}]),vertexShader:lm.shadow_vert,fragmentShader:lm.shadow_frag}};xm.physical={uniforms:gd([xm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new R(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new R(0)},specularColor:{value:new R(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lm.meshphysical_vert,fragmentShader:lm.meshphysical_frag};var Sm={r:0,b:0,g:0},Cm=new Ct,wm=new at;wm.set(-1,0,0,0,1,0,0,0,1);function Tm(e,t,n,r,i,a){let o=new R(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ym(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Sm,yd(e)),n.buffers.color.setClear(Sm.r,Sm.g,Sm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new z(new vc(1,1,1),new Cd({name:`BackgroundCubeMaterial`,uniforms:hd(xm.backgroundCube.uniforms),vertexShader:xm.backgroundCube.vertexShader,fragmentShader:xm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wm),l.material.toneMapped=lt.getTransfer(i.colorSpace)!==k,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new z(new ud(2,2),new Cd({name:`BackgroundMaterial`,uniforms:hd(xm.background.uniforms),vertexShader:xm.background.vertexShader,fragmentShader:xm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=lt.getTransfer(i.colorSpace)!==k,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Em(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function eh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(M(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&M(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&M(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function nh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pa,s=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rh=256,ih=3,ah=20,oh=256,sh=16,ch=3,lh=new F,uh=new R,dh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(uh));let h=new gp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rh,we(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fm(e,!1,!1),n=Math.log2(e)-ih;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fh(),this._integrationMaterial=ph());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ch)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(oh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function fh(){return pm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oh}u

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
	`)}function ph(){return pm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sh}},`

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
	`)}function mh(){return pm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ah}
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
	`)}function hh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new um(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new dh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _h(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_i:gi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:N(`WebGLInfo: Unknown draw mode:`,r)}}}}function bh(e,t,n){let r=new WeakMap,i=new yt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new xt(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new P(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function xh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Sh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ch(e,t,n,r,i,a){let o=new bt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new aa;u.setAttribute(`position`,new vi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vi([0,2,0,0,2,0],2));let f=new wd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new z(u,f),h=new dp(-1,1,1,-1,0,1),g=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new bt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}),c=new bt(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hc(t,n),a===!0&&(l.format=_,l.type=m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||v!==e.toneMapping){g=e.outputColorSpace,v=e.toneMapping,f.defines={},lt.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Sh[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var wh=new vt,Th=new hc(1,1),Eh=new gc(1),eg=new xt,tg=new St,ng=new pc,rg=[],ig=[],ag=new Float32Array(16),og=new Float32Array(9),sg=new Float32Array(4);function cg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rg[i];if(a===void 0&&(a=new Float32Array(i),rg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ug(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dg(e,t){let n=ig[t];n===void 0&&(n=new Int32Array(t),ig[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2fv(this.addr,t),ug(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lg(n,t))return;e.uniform3fv(this.addr,t),ug(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4fv(this.addr,t),ug(n,t)}}function gg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;sg.set(r),e.uniformMatrix2fv(this.addr,!1,sg),ug(n,r)}}function _g(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;og.set(r),e.uniformMatrix3fv(this.addr,!1,og),ug(n,r)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;ag.set(r),e.uniformMatrix4fv(this.addr,!1,ag),ug(n,r)}}function yg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2iv(this.addr,t),ug(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lg(n,t))return;e.uniform3iv(this.addr,t),ug(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4iv(this.addr,t),ug(n,t)}}function Cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2uiv(this.addr,t),ug(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lg(n,t))return;e.uniform3uiv(this.addr,t),ug(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4uiv(this.addr,t),ug(n,t)}}function e_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?e_(Th):wh,n.setTexture2D(t||a,i)}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tg,i)}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?e_(Eh):ng,n.setTextureCube(t||a,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||eg,i)}function a_(e){switch(e){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return hg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return xg;case 35669:case 35673:return Sg;case 5125:return Cg;case 36294:return wg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return i_}}function o_(e,t){e.uniform1fv(this.addr,t)}function s_(e,t){let n=cg(t,this.size,2);e.uniform2fv(this.addr,n)}function c_(e,t){let n=cg(t,this.size,3);e.uniform3fv(this.addr,n)}function l_(e,t){let n=cg(t,this.size,4);e.uniform4fv(this.addr,n)}function u_(e,t){let n=cg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d_(e,t){let n=cg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f_(e,t){let n=cg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p_(e,t){e.uniform1iv(this.addr,t)}function m_(e,t){e.uniform2iv(this.addr,t)}function h_(e,t){e.uniform3iv(this.addr,t)}function g_(e,t){e.uniform4iv(this.addr,t)}function __(e,t){e.uniform1uiv(this.addr,t)}function v_(e,t){e.uniform2uiv(this.addr,t)}function y_(e,t){e.uniform3uiv(this.addr,t)}function b_(e,t){e.uniform4uiv(this.addr,t)}function x_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i),o;lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?e_(Th):wh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function S_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i);lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tg,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i),o;lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?e_(Eh):ng;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i);lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||eg,a[e])}function T_(e){switch(e){case 5126:return o_;case 35664:return s_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return h_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return w_}}var E_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a_(t.type)}},e1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T_(t.type)}},t1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n1=/(\w+)(\])?(\[|\.)?/g;function r1(e,t){e.seq.push(t),e.map[t.id]=t}function i1(e,t,n){let r=e.name,i=r.length;for(n1.lastIndex=0;;){let a=n1.exec(r),o=n1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r1(n,l===void 0?new E_(s,e,t):new e1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t1(s),r1(n,e)),n=e}}}var a1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s1=37297,c1=0;function l1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var u1=new at;function d1(e){lt._getMatrix(u1,lt.workingColorSpace,e);let t=`mat3( ${u1.elements.map(e=>e.toFixed(4))} )`;switch(lt.getTransfer(e)){case re:return[t,`LinearTransferOETF`];case k:return[t,`sRGBTransferOETF`];default:return M(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function f1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+l1(e.getShaderSource(t),r)}return i}var p1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m1=new F;function h1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function g1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _1(e){return e!==``}function v1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function x1(e){return e.replace(b1,S1)}function S1(e,t){let n=lm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x1(n)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w1(e){return e.replace(C1,T1)}function T1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var e0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},t0={302:`ENVMAP_MODE_REFRACTION`},n0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return e0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_1).join(`
`),p=h1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_1).join(`
`)).length>0&&(g+=`
`)):(h=[E1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_1).join(`
`),g=[E1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p1[t];return n===void 0?(M(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lm.colorspace_pars_fragment,function(e,t){let n=d1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(lt.getLuminanceCoefficients(m1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m1.x.toFixed(4)}, ${m1.y.toFixed(4)}, ${m1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_1).join(`
`)),o=x1(o),o=v1(o,n),o=y1(o,n),s=x1(s),s=v1(s,n),s=y1(s,n),o=w1(o),s=w1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=o1(i,i.VERTEX_SHADER,v),x=o1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f1(i,b,`vertex`),n=f1(i,x,`fragment`);N(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):M(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new a1(i,m),w=g1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,s1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var i0=0,a0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o0(e),t.set(e,n)),n}},o0=class{constructor(e){this.id=i0++,this.code=e,this.usedTimes=0}};function s0(e,t,n,r,i,a){let o=new cn,s=new a0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&M(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,te,O;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xm[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,N=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,P=be&&!!i.sheenColorMap,nt=be&&!!i.sheenRoughnessMap,F=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=xe&&!!i.transmissionMap,ot=xe&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:k,instancingColor:k&&m.instanceColor!==null,instancingMorph:k&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?mt.length-1:null,envMapSize:j?mt[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:N,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:P,sheenRoughnessMap:nt,specularMap:F,specularColorMap:rt,specularIntensityMap:it,transmission:xe,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:N&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:P&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:N&&i.emissiveMap.isVideoTexture===!0&&lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xm[t];n=bd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l0),r.length>1&&r.sort(t||u0),i.length>1&&i.sort(t||u0)}}}function f0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d0,e.set(t,[i])):n>=r.length?(i=new d0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new R};break;case`SpotLight`:n={position:new F,direction:new F,color:new R,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new R,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new R,groundColor:new R};break;case`RectAreaLight`:n={color:new R,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function m0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var h0=0;function g0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _0(e){let t=new p0,n=m0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,a=new Ct,o=new Ct;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(g0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=h0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function v0(e){let t=new _0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function y0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new v0(e),t.set(n,[a])):r>=i.length?(a=new v0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`,S0=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],C0=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],w0=new Ct,T0=new F,E0=new F;function ev(e,t,n){let i=new _s,o=new P,s=new P,c=new yt,f=new tf,p=new nf,m={},h=n.maxTextureSize,_={0:1,1:0,2:2},v=new Cd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:b0,fragmentShader:x0}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let x=new aa;x.setAttribute(`position`,new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new z(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(M(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){M(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){M(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new bt(o.x,o.y,{format:b,type:d,minFilter:a,magFilter:a,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new hc(o.x,o.y,u),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=g,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new um(o.x),_.map.depthTexture=new gc(o.x,l)):(_.map=new bt(o.x,o.y),_.map.depthTexture=new hc(o.x,o.y,l)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=g,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=a,_.map.depthTexture.magFilter=a):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),T0.setFromMatrixPosition(m.matrixWorld),e.position.copy(T0),E0.copy(e.position),E0.add(S0[t]),e.up.copy(C0[t]),e.lookAt(E0),e.updateMatrixWorld(),n.makeTranslation(-T0.x,-T0.y,-T0.z),w0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(w0,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(c)}i=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new bt(o.x,o.y,{format:b,type:d}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function tv(e,t){let n=new function(){let t=!1,n=new yt,r=null,i=new yt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=me[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new R(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),O=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),O=ne>=1);let k=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new yt().fromArray(ie),j=new yt().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),pe(!1),he(1),le(e.CULL_FACE),fe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let M={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:N(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:N(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:N(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:N(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(M[r],M[i],M[o],M[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:he,setLineWidth:function(t){t!==E&&(O&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),k!==t&&(e.activeTexture(t),k=t)},bindTexture:function(t,n,r){r===void 0&&(r=k===null?e.TEXTURE0+te-1:k);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(k!==r&&(e.activeTexture(r),k=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[k];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},k=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new R(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function nv(s,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new P,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):se(`canvas`)}function E(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),M(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&M(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(e){s.generateMipmap(e)}function te(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(e,t,n,r,i,a=!1){if(e!==null){if(s[e]!==void 0)return s[e];M(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=c.get(`EXT_texture_norm16`))||M(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===s.RED&&(n===s.FLOAT&&(l=s.R32F),n===s.HALF_FLOAT&&(l=s.R16F),n===s.UNSIGNED_BYTE&&(l=s.R8),n===s.UNSIGNED_SHORT&&o&&(l=o.R16_EXT),n===s.SHORT&&o&&(l=o.R16_SNORM_EXT)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.R8UI),n===s.UNSIGNED_SHORT&&(l=s.R16UI),n===s.UNSIGNED_INT&&(l=s.R32UI),n===s.BYTE&&(l=s.R8I),n===s.SHORT&&(l=s.R16I),n===s.INT&&(l=s.R32I)),t===s.RG&&(n===s.FLOAT&&(l=s.RG32F),n===s.HALF_FLOAT&&(l=s.RG16F),n===s.UNSIGNED_BYTE&&(l=s.RG8),n===s.UNSIGNED_SHORT&&o&&(l=o.RG16_EXT),n===s.SHORT&&o&&(l=o.RG16_SNORM_EXT)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RG8UI),n===s.UNSIGNED_SHORT&&(l=s.RG16UI),n===s.UNSIGNED_INT&&(l=s.RG32UI),n===s.BYTE&&(l=s.RG8I),n===s.SHORT&&(l=s.RG16I),n===s.INT&&(l=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGB8UI),n===s.UNSIGNED_SHORT&&(l=s.RGB16UI),n===s.UNSIGNED_INT&&(l=s.RGB32UI),n===s.BYTE&&(l=s.RGB8I),n===s.SHORT&&(l=s.RGB16I),n===s.INT&&(l=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(l=s.RGBA16UI),n===s.UNSIGNED_INT&&(l=s.RGBA32UI),n===s.BYTE&&(l=s.RGBA8I),n===s.SHORT&&(l=s.RGBA16I),n===s.INT&&(l=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_SHORT&&o&&(l=o.RGB16_EXT),n===s.SHORT&&o&&(l=o.RGB16_SNORM_EXT),n===s.UNSIGNED_INT_5_9_9_9_REV&&(l=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(l=s.R11F_G11F_B10F)),t===s.RGBA){let e=a?re:lt.getTransfer(i);n===s.FLOAT&&(l=s.RGBA32F),n===s.HALF_FLOAT&&(l=s.RGBA16F),n===s.UNSIGNED_BYTE&&(l=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT&&o&&(l=o.RGBA16_EXT),n===s.SHORT&&o&&(l=o.RGBA16_SNORM_EXT),n===s.UNSIGNED_SHORT_4_4_4_4&&(l=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(l=s.RGB5_A1)}return(l===s.R16F||l===s.R32F||l===s.RG16F||l===s.RG32F||l===s.RGBA16F||l===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function ne(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,M(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function k(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function ie(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ae(e){j(e.target)}function oe(e){ce(e.target)}function j(e){e.removeEventListener(`dispose`,ae),ie(e),le(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function ce(e){e.removeEventListener(`dispose`,oe),ie(e),de(e)}function le(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ue(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function ue(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],p.memory.textures--}function de(e){let t=u.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&j(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=u.get(r[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),p.memory.textures--),u.remove(r[e])}u.remove(e)}let pe=0;function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(e,t){let n=u.get(e);if(e.isVideoTexture&&function(e){let t=p.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)M(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)M(`WebGLRenderer: Texture marked for update but image is incomplete`);else{we(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function ge(e,t){let n=u.get(e);e.version>0&&n.__version!==e.version?Te(n,e,t):l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let _e={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},ve={[r]:s.NEAREST,[i]:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},ye={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function be(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&fe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),s.texParameteri(e,s.TEXTURE_WRAP_S,_e[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,_e[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,_e[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,ve[n]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,ve[a]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,ye[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function xe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ae),A(t));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=me(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ue(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ce(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Se(r.start,t.width,4),c=Se(n.start,t.width,4);r.start<=o+1&&s===c&&Se(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(s.UNPACK_ROW_LENGTH),c=l.getParameter(s.UNPACK_SKIP_PIXELS),u=l.getParameter(s.UNPACK_SKIP_ROWS);l.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;l.pixelStorei(s.UNPACK_SKIP_PIXELS,u),l.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(s.UNPACK_ROW_LENGTH,o),l.pixelStorei(s.UNPACK_SKIP_PIXELS,c),l.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function we(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=xe(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){if(l.activeTexture(s.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=lt.getPrimaries(lt.workingColorSpace),n=t.colorSpace===``?null:lt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment);let c=E(t.image,!1,d.maxTextureSize);c=at(t,c);let u=f.convert(t.format,t.colorSpace),p=f.convert(t.type),m=O(t.internalFormat,u,p,t.normalized,t.colorSpace,t.isVideoTexture);be(r,t);let h,g=t.mipmaps,v=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=k(t,c);if(t.isDepthTexture)m=ne(t.format===_,t.type),b&&(v?l.texStorage2D(s.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(t.isDataTexture){if(g.length>0){v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data);t.generateMipmaps=!1}else v?(b&&l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height),x&&Ce(t,c,u,p)):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){v&&b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(u!==null){if(v){if(x){if(t.layerUpdates.size>0){let n=am(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,u,t)}}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,h.data,0,0)}else M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,u,p,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data):u===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(v){if(b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(t.layerUpdates.size>0){let e=am(c.width,c.height,t.format,t.type);for(let n of t.layerUpdates){let t=c.data.subarray(n*e/c.data.BYTES_PER_ELEMENT,(n+1)*e/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,c.width,c.height,1,u,p,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(t.isData3DTexture)v?(b&&l.texStorage3D(s.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(s.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(t.isFramebufferTexture){if(b){if(v)l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height);else{let e=c.width,t=c.height;for(let n=0;n<S;n++)l.texImage2D(s.TEXTURE_2D,n,m,e,t,0,u,p,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof s.texElementSubImage2D==`function`){let n=s.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==n){n.appendChild(c),y.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(b||e.__width!==i||e.__height!==a)&&(l.texImage2D(s.TEXTURE_2D,0,s.RGBA8,i,a,0,s.RGBA,s.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,c,{width:i,height:a}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&b){let e=ot(g[0]);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,u,p,h):l.texImage2D(s.TEXTURE_2D,e,m,u,p,h);t.generateMipmaps=!1}else if(v){if(b){let e=ot(c);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}x&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(s.TEXTURE_2D,0,m,u,p,c);D(t)&&t.mipmapsAutoUpdate===!0&&ee(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Te(e,t,n){if(t.image.length!==6)return;let r=xe(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=lt.getPrimaries(lt.workingColorSpace),o=t.colorSpace===``?null:lt.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=at(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),v=f.convert(t.type),y=O(t.internalFormat,g,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=k(t,h),w;if(be(s.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=ne(t.format===_,t.type),x){if(b)l.texStorage2D(s.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,g,v,null)}}else if(u){b&&x&&l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,v,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,g,v,r.data):g===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=ot(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,v,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,g,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,v,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,g,v,n.data)}}else{b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,v,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,g,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,v,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,g,v,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&ee(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ee(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=O(n.internalFormat,o,c,n.normalized,n.colorSpace),p=u.get(t),h=u.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),it(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,h.__webglTexture,0,rt(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,h.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function et(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ne(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;it(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt(t),a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt(t),a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=O(i.internalFormat,a,o,i.normalized,i.colorSpace);it(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt(t),c,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt(t),c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function tt(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=u.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ge(t.depthTexture,0):he(t.depthTexture,0);let o=i.__webglTexture,c=rt(t),d=r?s.TEXTURE_CUBE_MAP_POSITIVE_X+n:s.TEXTURE_2D,f=t.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)it(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else if(t.depthTexture.format===1027)it(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function nt(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)tt(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?tt(t.__webglFramebuffer[0],e,0):tt(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),et(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),et(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}l.bindFramebuffer(s.FRAMEBUFFER,null)}let F=[];function rt(e){return Math.min(d.maxSamples,e.samples)}function it(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&M(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):N(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=pe;return e>=d.maxTextures&&M(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),pe+=1,e},this.resetTextureUnits=function(){pe=0},this.getTextureUnits=function(){return pe},this.setTextureUnits=function(e){pe=e},this.setTexture2D=he,this.setTexture2DArray=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?we(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?we(n,e,t):l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)},this.setTextureCube=ge,this.rebindTextures=function(e,t,n){let r=u.get(e);t!==void 0&&Ee(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&nt(e)},this.setupRenderTarget=function(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,oe),A(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),p.memory.textures++)}if(e.samples>0&&it(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=O(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=rt(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),et(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),be(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ee(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ee(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?ee(s.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),be(o,r),Ee(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),D(r)&&ee(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),be(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ee(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else Ee(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);D(t)?ee(i):t.mipmaps.length>0&&s.texParameteri(i,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}e.depthBuffer&&nt(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),ee(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(it(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),h===!0&&(F.length=0,F.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&F.push(a),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,F))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&h){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=it,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ce(t):j(t))}S.clear(),y.clear()}}function rv(e,t){return{convert:function(n,r=``){let i,a=lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,ov=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cd({vertexShader:iv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new ud(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sv=class extends he{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new ov,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],ee=new P,te=null,O=null,ne=new up;ne.viewport=new yt;let re=new up;re.viewport=new yt;let k=[ne,re],A=new _p,ie=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new nr,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new nr,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new nr,E[e]=t),t.getHandSpace()};function oe(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ie=null,ae=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,p=null,f=null,r=null,T=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(ee.width,ee.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?v:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),C.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(ee),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?_:g,a=C.stencil?m:l);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new bt(p.textureWidth,p.textureHeight,{format:h,type:s,depthTexture:new hc(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new bt(v.framebufferWidth,v.framebufferHeight,{format:h,type:s,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),A.near=re.near=ne.near=t,A.far=re.far=ne.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,ne.layers.mask=A.layers.mask&-5,re.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(ne.projectionMatrix),A.projectionMatrixInverse.copy(ne.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),le(e,A,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ye*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(p!==null||v!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(A)},this.getCameraTexture=function(e){return S[e]};let ue=null,de=new sm;de.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=k[n];o===void 0&&(o=new up,o.layers.enable(n),o.viewport=new yt,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new _c,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},cv=new Ct,lv=new at;lv.set(-1,0,0,0,1,0,0,0,1);function uv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(lv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function dv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?M(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):M(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pv=null;function mv(){return pv===null&&(pv=new is(fv,16,16,b,d),pv.name=`DFG_LUT`,pv.minFilter=a,pv.magFilter=a,pv.wrapS=t,pv.wrapT=t,pv.generateMipmaps=!1,pv.needsUpdate=!0),pv}var hv=class{constructor(e={}){let{canvas:t=ce(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:b=!1,outputBufferType:C=s}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=a;let T=C,E=new Set([S,x,y]),D=new Set([s,l,c,m,f,p]),ee=new Uint32Array(4),te=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},re=null,k=null,A=[],ie=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,le=null,de=null,fe=null,me=null;this._outputColorSpace=O;let he=0,ge=0,_e=null,ve=-1,ye=null,be=new yt,xe=new yt,Se=null,Ce=new R(0),we=0,Te=t.width,Ee=t.height,et=1,tt=null,P=null,nt=new yt(0,0,Te,Ee),rt=new yt(0,0,Te,Ee),it=!1,at=new _s,ot=new ys,st=!1,ct=!1,ut=new Ct,dt=new F,ft=new yt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return _e===null?et:1}let I=n;function gt(e,n){return t.getContext(e,n)}let _t,vt,L,xt,St,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn;try{let e={alpha:!0,depth:r,stencil:i,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vn,!1),t.addEventListener(`webglcontextrestored`,yn,!1),t.addEventListener(`webglcontextcreationerror`,bn,!1),I===null){let t=`webgl2`;if((I=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gn()}catch(e){throw t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,bn,!1),N(`WebGLRenderer: `+e.message),e}function gn(){_t=new gh(I),_t.init(),pn=new rv(I,_t),vt=new th(I,_t,e,pn),L=new tv(I,_t),vt.reversedDepthBuffer&&b&&L.buffers.depth.setReversed(!0),de=I.createFramebuffer(),fe=I.createFramebuffer(),me=I.createFramebuffer(),xt=new yh(I),St=new c0,wt=new nv(I,_t,L,St,vt,pn,xt),Tt=new hh(j),Et=new cm(I),mn=new Em(I,Et),en=new _h(I,Et,xt,mn),tn=new xh(I,en,Et,mn,xt),un=new bh(I,vt,wt),sn=new nh(St),nn=new s0(j,Tt,_t,vt,mn,sn),rn=new uv(j,St),an=new f0,on=new y0(_t),ln=new Tm(j,Tt,L,tn,w,h),cn=new ev(j,tn,vt),hn=new dv(I,xt,vt,L),dn=new eh(I,_t,xt),fn=new vh(I,_t,xt),xt.programs=nn.programs,j.capabilities=vt,j.extensions=_t,j.properties=St,j.renderLists=an,j.shadowMap=cn,j.state=L,j.info=xt}T!==1009&&(oe=new Ch(T,t.width,t.height,u,r,i));let _n=new sv(j,I);this.xr=_n,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(e){e!==void 0&&e!==et&&(et=e,this.setSize(Te,Ee,!1))},this.getSize=function(e){return e.set(Te,Ee)},this.setSize=function(e,n,r=!0){_n.isPresenting?M(`WebGLRenderer: Can't change size while VR device is presenting.`):(Te=e,Ee=n,t.width=Math.floor(e*et),t.height=Math.floor(n*et),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Te*et,Ee*et).floor()},this.setDrawingBufferSize=function(e,n,r){Te=e,Ee=n,et=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)N(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){M(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(be)},this.getViewport=function(e){return e.copy(nt)},this.setViewport=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),L.viewport(be.copy(nt).multiplyScalar(ht()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),L.scissor(xe.copy(rt).multiplyScalar(ht()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){L.setScissorTest(it=e)},this.setOpaqueSort=function(e){tt=e},this.setTransparentSort=function(e){P=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(_e!==null){let t=_e.texture.format;e=E.has(t)}if(e){let e=_e.texture.type,t=D.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,I.clearBufferuiv(I.COLOR,0,ee)):(te[0]=i,te[1]=a,te[2]=o,te[3]=r,I.clearBufferiv(I.COLOR,0,te))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),le=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,bn,!1),oe!==null&&oe.dispose(),ln.dispose(),an.dispose(),on.dispose(),wt.dispose(),St.dispose(),Tt.dispose(),tn.dispose(),en.dispose(),mn.dispose(),hn.dispose(),nn.dispose(),_n.dispose(),_n.removeEventListener(`sessionstart`,wn),_n.removeEventListener(`sessionend`,Tn),En.stop()};function vn(e){e.preventDefault(),ue(`WebGLRenderer: Context Lost.`),se=!0}function yn(){ue(`WebGLRenderer: Context Restored.`),se=!1;let e=xt.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;gn(),xt.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function bn(e){N(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xn(e){let t=e.target;t.removeEventListener(`dispose`,xn),function(e){(function(e){let t=St.get(e).programs;t!==void 0&&(t.forEach(function(e){nn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nn.releaseShaderCache(e)})(e),St.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ur(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=en.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mn.setup(i,r,s,n,c);let h,g=dn;if(c!==null&&(h=Et.get(c),(g=fn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ht()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ht()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Et.get(c).bytesPerElement:1,o=St.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Sn(e,t,n,r){le!==null&&e.isNodeMaterial&&le.setObject(r,e),st===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,or(e,t,r),e.side=0,e.needsUpdate=!0,or(e,t,r),e.side=2):or(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),le!==null&&le.renderStart(e,t,n),k=on.get(n),k.init(t),ie.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),le!==null&&le.updateLights(k.state.lightsArray),ct=this.localClippingEnabled,(st=sn.init(this.clippingPlanes,ct))===!0&&sn.setGlobalState(this.clippingPlanes,t),le!==null&&cn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Sn(o,n,t,e),r.add(o)}else Sn(i,n,t,e),r.add(i)}}),k=ie.pop(),le!==null&&le.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=St.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Cn=null;function wn(){En.stop()}function Tn(){En.start()}let En=new sm;En.setAnimationLoop(function(e){Cn&&Cn(e)}),typeof self<`u`&&En.setContext(self),this.setAnimationLoop=function(e){Cn=e,_n.setAnimationLoop(e),e===null?En.stop():En.start()},_n.addEventListener(`sessionstart`,wn),_n.addEventListener(`sessionend`,Tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){N(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;le!==null&&le.renderStart(e,t);let n=_n.enabled===!0&&_n.isPresenting===!0,r=oe!==null&&(_e===null||n)&&oe.begin(j,_e);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_n.enabled===!0&&_n.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(_n.cameraAutoUpdate===!0&&_n.updateCamera(t),t=_n.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,_e),k=on.get(e,ie.length),k.init(t),k.state.textureUnits=wt.getTextureUnits(),ie.push(k),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ot.setFromArrayCamera(t):at.setFromProjectionMatrix(ut,ae,t.reversedDepth),ct=this.localClippingEnabled,st=sn.init(this.clippingPlanes,ct),re=an.get(e,A.length),re.init(),A.push(re),this.info.render.frame++,_n.enabled===!0&&_n.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&er(e,t,-1/0,j.sortObjects)}er(e,t,0,j.sortObjects),re.finish(),le!==null&&le.updateLights(k.state.lightsArray),j.sortObjects===!0&&re.sort(tt,P),(mt=_n.enabled===!1||_n.isPresenting===!1||_n.hasDepthSensing()===!1)&&ln.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),st===!0&&sn.beginShadows();let i=k.state.shadowsArray;if(cn.render(i,e,t),st===!0&&sn.endShadows(),(r&&oe.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nr(n,r,e,i[t]);mt&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tr(re,e,n,n.viewport)}}else r.length>0&&nr(n,r,e,t),mt&&ln.render(e),tr(re,e,t)}_e!==null&&ge===0&&(wt.updateMultisampleRenderTarget(_e),wt.updateRenderTargetMipmap(_e)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),mn.resetDefaultState(),ve=-1,ye=null,ie.pop(),ie.length>0?(k=ie[ie.length-1],wt.setTextureUnits(k.state.textureUnits),st===!0&&sn.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,A.pop(),re=A.length>0?A[A.length-1]:null,le!==null&&le.renderEnd()};function er(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ft.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let i=tn.update(e),a=e.material;a.visible&&re.push(e,i,a,n,ft.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ot:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ft.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ft.copy(e.boundingSphere.center)),ft.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,ft.z,s,t)}}else a.visible&&re.push(e,i,a,n,ft.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)er(i[e],t,n,r)}function tr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),st===!0&&sn.setGlobalState(j.clippingPlanes,n),r&&L.viewport(be.copy(r)),i.length>0&&rr(i,t,n),a.length>0&&rr(a,t,n),o.length>0&&rr(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function nr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new bt(1,1,{generateMipmaps:!0,type:e?d:s,minFilter:o,samples:Math.max(4,vt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],c=r.viewport||be;a.setSize(c.z*j.transmissionResolutionScale,c.w*j.transmissionResolutionScale);let l=j.getRenderTarget(),u=j.getActiveCubeFace(),f=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(Ce),(we=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),mt&&ln.render(n);let p=j.toneMapping;j.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),st===!0&&sn.setGlobalState(j.clippingPlanes,r),rr(e,n,r),wt.updateMultisampleRenderTarget(a),wt.updateRenderTargetMipmap(a),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ir(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(wt.updateMultisampleRenderTarget(a),wt.updateRenderTargetMipmap(a))}j.setRenderTarget(l,u,f),j.setClearColor(Ce,we),m!==void 0&&(r.viewport=m),j.toneMapping=p}function rr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ir(o,t,n,s,l,c)}}function ir(e,t,n,r,i,a){le!==null&&i.isNodeMaterial&&le.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function or(e,t,n){t.isScene!==!0&&(t=pt);let r=St.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=nn.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=nn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lr(e,s),d}else s.uniforms=nn.getUniforms(e),le!==null&&e.isNodeMaterial&&le.build(e,n,s),e.onBeforeCompile(s,j),d=nn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),lr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sr(e,t,n,r,i){let a=St.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=or(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function cr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lr(e,t){let n=St.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ur(e,t,n,r,i){t.isScene!==!0&&(t=pt),wt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=_e===null?j.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=St.get(r),y=k.state.lights;if(st===!0&&(ct===!0||e!==ye)){let t=e===ye&&r.id===ve;sn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==sn.numPlanes||v.numIntersection!==sn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ar(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?sr(r,t,i,s,h):or(r,t,i),le&&r.isNodeMaterial&&le.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==ve&&(ve=r.id,w=!0),C||ye!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,dt.setFromMatrixPosition(e.matrixWorld)),vt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ye!==e&&(ye=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,wt),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,wt),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,wt),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,wt)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,wt))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,wt),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,wt),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,wt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&un.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=mv()),w){if(E.setValue(I,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&dr(D,T),a&&r.fog===!0&&rn.refreshFogUniforms(D,a),rn.refreshMaterialUniforms(D,r,et,Ee,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ne,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}a1.upload(I,cr(v),D,wt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a1.upload(I,cr(v),D,wt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];hn.update(n,S),hn.bind(n,S)}}return S}function dr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return ge},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(e,t,n){let r=St.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),St.get(e.texture).__webglTexture=t,St.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=St.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){_e=e,he=t,ge=n;let r=null,i=!1,a=!1;if(e){let o=St.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),be.copy(e.viewport),xe.copy(e.scissor),Se=e.scissorTest,L.viewport(be),L.scissor(xe),L.setScissorTest(Se),ve=-1;return}if(o.__webglFramebuffer===void 0)wt.setupRenderTarget(e);else if(o.__hasExternalTextures)wt.rebindTextures(e,St.get(e.texture).__webglTexture,St.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&St.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);wt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=St.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&wt.useMultisampledRTT(e)===!1?St.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,be.copy(e.viewport),xe.copy(e.scissor),Se=e.scissorTest}else be.copy(nt).multiplyScalar(et).round(),xe.copy(rt).multiplyScalar(et).round(),Se=it;if(n!==0&&(r=de),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(be),L.scissor(xe),L.setScissorTest(Se),i){let r=St.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=St.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=St.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ve=-1};function fr(e){let t=St.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=vt.textureFormatReadable(e.format),t.__typeReadable=vt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=St.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=fr(o);if(u.__formatReadable===!1){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,pn.convert(c),pn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=St.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=fr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,pn.convert(u),pn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pe(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;wt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pn.convert(t.format),_=pn.convert(t.type),v;t.isData3DTexture?(wt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(wt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(wt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=St.get(e),r=St.get(t),h=St.get(n.__renderTarget),g=St.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||St.has(e)){let n=St.get(e),r=St.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,fe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,me);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){St.get(e).__webglFramebuffer===void 0&&wt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?wt.setTextureCube(e,0):e.isData3DTexture?wt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?wt.setTexture2DArray(e,0):wt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){he=0,ge=0,_e=null,L.reset(),mn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ae}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}},gv=[{name:`Çayır`,color:`#8fce5a`},{name:`Çöl`,color:`#f2bd62`},{name:`Bataklık`,color:`#58a89a`},{name:`Buzul`,color:`#a9dcf5`},{name:`Kızıl Orman`,color:`#ee8a45`,heal:1,gift:`Kızıl Orman’da her tur 1 can iyileşir.`},{name:`Kül Vadisi`,color:`#ff7a3c`,atk:1,gift:`Kül Vadisi’nde +1 saldırı alır.`}],_v=(e,t)=>e===6?[0,1,4,5,2,3][t]:t,vv={gece:{n:1,color:`#a08bff`},nobet:{n:2,color:`#ff6a3a`},cs2:{n:3,color:`#ffc83d`},uyku:{n:4,color:`#5ab8ff`}},yv=[{id:`arhan`,photo:`friends/arhan.webp`,frame:.72,name:`Arhan`,title:`Çelik Beden`,color:`#ff8a1f`,joke:`BAAASSS ULAN BAASS!`,biome:0,cost:6,atk:4,hp:7,look:{skin:`#b97a50`,shirt:`#b97a50`,hair:`band`,hairColor:`#e8283c`,eye:`#ffb03a`,mood:`grin`,coat:`none`,trim:`#e8283c`,pants:`#2a2230`,glove:`#e8283c`,prop:`barbell`,build:1.32},power:{kind:`skill`,act:`pump`,amount:1,cost:2,name:`Protein Tozu`,text:`Protein tozunu tek seferde diker, kalıcı +1 saldırı kazanır.`},trait:`Bir kartı devirince de +1 alır. Hasan’la aynı yoldaysa ikisi de 1 az hasar alır.`,rage:1,bond:`hasan`},{id:`hasan`,photo:`friends/hasan.webp`,frame:.86,name:`Hasan`,title:`Kitapta mı Pastaymış`,color:`#ff5fb0`,joke:`İlk sınavı 48. Hocaya da aynı espriyi yaptı.`,biome:0,cost:4,atk:2,hp:5,look:{skin:`#f0c4a4`,shirt:`#4a1734`,hair:`swept`,hairColor:`#331a20`,eye:`#ff7ac8`,mood:`grin`,coat:`jacket`,coatColor:`#b83a7c`,trim:`#ffd23d`,prop:`cake`},power:{kind:`stand`,act:`barrage`,amount:4,turns:2,cost:3,name:`Arhan`,as:`arhan`,text:`LoL RP’si karşılığında Arhan’ı çağırır. Arhan 4 hasarlık yumruk atar, artanı arkaya geçer.`,color:`#ff9d2e`},trait:`İlk ölümünde sınıfta kalır, eline döner. Arhan’la aynı yoldaysa ikisi de 1 az hasar alır.`,repeats:!0,bond:`arhan`},{id:`emre`,photo:`friends/emre.webp`,frame:.86,name:`Emre`,title:`Alkolün Hükümdarı`,color:`#8f6bff`,joke:`Haftaya sınavı var ama hâlâ dışarıda ayyaş ayyaş geziyor.`,biome:3,cost:4,atk:2,hp:7,look:{skin:`#f0cdb0`,shirt:`#15102a`,hair:`curtain`,hairColor:`#2a1d5c`,eye:`#a98bff`,mood:`smirk`,coat:`long`,coatColor:`#2b2160`,trim:`#a98bff`,prop:`bottle`},power:{kind:`domain`,style:`gece`,scope:`map`,turns:2,cost:4,name:`Bitmeyen Gece`,text:`Gözünü açamayacak kadar içer, şafak sökene kadar sokakta millete saldırır. Kartların +1, rakibinkiler −1 saldırı.`,allyAtk:1,foeAtk:-1},trait:`Eray’la aynı yolda kavga eder: +2 saldırı, her tur −1 can.`,rival:`eray`,brawl:1},{id:`eray`,photo:`friends/eray.webp`,frame:.86,name:`Eray`,title:`Nöbetçi Amiri`,color:`#dcc383`,joke:`Nöbet listesini o yazar. Kendi adı hiç çıkmaz.`,biome:2,cost:4,atk:2,hp:6,look:{skin:`#e3ac84`,shirt:`#2f3a22`,hair:`beret`,hairColor:`#7a1a24`,eye:`#ffb03a`,mood:`flat`,coat:`jacket`,coatColor:`#4f5e34`,trim:`#c9a552`,pants:`#3a4628`,prop:`clipboard`,build:1.1},power:{kind:`domain`,style:`nobet`,scope:`map`,turns:2,cost:5,name:`Gece İçtiması`,text:`Nöbet listesine bütün rakip takımı yazar, kendini yine yazmaz. Yazılanlar her turunun sonunda 2 hasar alır.`,pulse:2},trait:`Emre’yle aynı yolda kavga eder: +2 saldırı, her tur −1 can.`,rival:`emre`,brawl:1},{id:`serhat`,photo:`friends/serhat.webp`,frame:.86,name:`Serhat`,title:`Counter Strike Fedaisi`,color:`#ffc21a`,joke:`CS2 için YKS’yi silen adam.`,biome:1,cost:3,atk:4,hp:3,look:{skin:`#d49a70`,shirt:`#2a2f22`,hair:`hood`,hairColor:`#4d5a34`,eye:`#ffd23d`,mood:`grin`,coat:`jacket`,coatColor:`#4d5a34`,trim:`#ffc21a`,prop:`crate`},power:{kind:`domain`,style:`cs2`,scope:`lane`,turns:3,cost:2,name:`Kafadan Vuruş`,text:`İnternet kafede daha güçlü monitöre geçer, artık headshot atar. Buradaki kartların yarı ihtimalle 2x hasar vurur.`,gamble:!0},trait:`Öndeyken kime vuracağını seçer. Arda Baz’la aynı yolda +2 saldırı.`,aims:!0,rival:`ardabaz`,feud:`CS mi, LoL mü?`},{id:`kubilay`,photo:`friends/kubilay.webp`,frame:1,name:`Kubilay`,title:`Yapışkan Fırlatıcı`,color:`#4aa8ff`,joke:`Kadınlardan korkuyor.`,biome:2,cost:3,atk:1,hp:7,look:{skin:`#f3d5ba`,shirt:`#1b2550`,hair:`curtain`,hairColor:`#16204a`,eye:`#7fd0ff`,mood:`flat`,coat:`cape`,coatColor:`#2f56a8`,trim:`#dfeaff`,sleeve:`#1b2550`,prop:`phone`},power:{kind:`domain`,style:`uyku`,scope:`lane`,turns:2,cost:3,name:`Derin Uyku`,text:`Discord’da kamera açıp uyur. Bu koridordaki rakip kartlar da dalıp gider, saldıramaz.`,sleep:!0},trait:`Her vuruştan 1 az hasar alır.`,armor:1},{id:`emir`,away:!0,name:`Emir`,title:`Kadın Mühendisi`,color:`#ffd93d`,joke:`Her devreyi çözer, bir kadınla iki cümle kuramaz.`,biome:3,cost:4,atk:2,hp:5,look:{skin:`#ecc09a`,shirt:`#2a1c14`,hair:`swept`,hairColor:`#3a2616`,eye:`#ffe14d`,mood:`smirk`,coat:`long`,coatColor:`#f1ead8`,trim:`#d9a520`,prop:`plug`},power:{kind:`stand`,act:`charge`,amount:3,turns:2,cost:1,name:`Jeneratör`,text:`Sana hemen 3 enerji verir.`,color:`#ffe14d`,crest:`bolt`}},{id:`ardabaz`,photo:`friends/ardabaz.webp`,frame:.86,name:`Arda Baz`,title:`LoL Canavarı`,color:`#6fd14a`,joke:`LoL’e laf ettirmez. Akif’le kavgası hiç bitmez.`,biome:0,cost:3,atk:1,hp:6,look:{skin:`#d8a478`,shirt:`#2c3a16`,hair:`fedora`,hairColor:`#b98a3c`,eye:`#c8f24a`,mood:`flat`,coat:`jacket`,coatColor:`#4c6a1e`,trim:`#ffd34d`,prop:`scythe`},power:{kind:`stand`,act:`guard`,amount:4,turns:2,cost:2,name:`Nexus Savunması`,text:`Bayıla bayıla LoL oynar, lose streak’e girer. Buradaki kartlarına 4 kalkan verir.`,color:`#7dff6a`},trait:`Akif ya da Serhat’la aynı yolda laf atışır: +2 saldırı. Samet’le aynı yolda ikisi de 1 az hasar alır.`,rival:[`akif`,`serhat`],bond:`samet`},{id:`samet`,photo:`friends/samet.webp`,frame:.9,name:`Samet`,title:`Yemeksepeti Canavarı`,color:`#a6d62e`,joke:`Hunharca yemek yer.`,biome:2,cost:1,atk:1,hp:3,look:{skin:`#e8b890`,shirt:`#22181a`,hair:`swept`,hairColor:`#5c4424`,eye:`#c8f24a`,mood:`grin`,coat:`jacket`,coatColor:`#5a7a1e`,trim:`#ff7a2e`,prop:`fork`,build:.86},power:{kind:`skill`,act:`drain`,amount:1,cost:1,name:`Bir Tane Alayım`,text:`Karnı acıkır, gözünü rakibin enerjisine diker. Rakip sonraki turuna 1 enerji eksik başlar.`},trait:`Tur başında 1 can iyileşir. Arda Baz’la aynı yolda ikisi de 1 az hasar alır.`,regen:1,bond:`ardabaz`},{id:`cekmen`,photo:`friends/cekmen.webp`,frame:.86,name:`Çekmen`,title:`Kumarbaz`,color:`#ff7a2e`,joke:`Yazın kazandığını kışın kumarda yer.`,biome:1,cost:2,atk:2,hp:3,look:{skin:`#c98d62`,shirt:`#f6f3fb`,hair:`flame`,hairColor:`#2a1a12`,eye:`#ff9a4d`,mood:`smirk`,coat:`jacket`,coatColor:`#1c1826`,trim:`#ff7a2e`,prop:`tray`},power:{kind:`skill`,act:`coupon`,amount:2,cost:1,name:`Kumar`,text:`Tüm mal varlığını yasadışı kumar sitelerine yatırır. Yarı ihtimalle 2 kart çeker, yatarsa 1 can kaybedersin.`},trait:`Tur başı yarı ihtimalle +1 enerji.`,wage:.5},{id:`akif`,photo:`friends/akif.webp`,frame:.86,name:`Akif`,title:`Namussuz Satıcı`,color:`#9fb4d8`,joke:`5 dakika uğrar. Alman arkadaşları yazınca uçarak onların yanına gider.`,biome:3,cost:4,atk:5,hp:9,look:{skin:`#e2ab84`,shirt:`#1b2233`,hair:`band`,hairColor:`#ffce1f`,eye:`#cfe2ff`,mood:`grin`,coat:`jacket`,coatColor:`#3a4660`,trim:`#ffce1f`,prop:`banner`,build:1.42},trait:`Akif’in canı sıkılır: yarı ihtimalle satış koyar, o tur saldırmaz. Arda Baz’la aynı yoldaysa +2 saldırı.`,flaky:.5,rival:`ardabaz`}],bv=yv.filter(e=>!e.away),xv=[{id:`kopya`,type:`event`,act:`draw`,amount:2,cost:2,color:`#ffd93d`,name:`Sınav Kopyası`,title:`Hasan'ın Son Umudu`,text:`2 kart çekersin.`,joke:`Kopyayla girdi, yine 48 aldı. Yanlış dersin kopyasıymış.`},{id:`durum`,type:`event`,act:`heal`,amount:3,cost:2,color:`#ff8a3a`,name:`Gece Dürümü`,title:`Samet'in Gözü Sende`,text:`Bütün kartların 3 can iyileşir.`,joke:`Yarısını Samet yedi.`},{id:`kesinti`,type:`event`,act:`blackout`,draws:1,cost:2,color:`#8a7cff`,name:`Şalter Attı`,title:`Karanlıkta Kaldın`,text:`Rakibin açık bütün alanları kapanır. 1 kart çekersin.`,joke:`Faturayı kim ödeyecekti?`},{id:`siber`,type:`event`,act:`freeze`,cost:3,color:`#4fd6ff`,name:`Siber Saldırı`,title:`Ping 999`,text:`Rakibin kartları 1 tur donar: vuramaz, kayamaz, yetenek kullanamaz. Üst üste donmazlar.`,joke:`LoL gitti, CS2 gitti, Bannerlord gitti.`},{id:`burs`,type:`event`,act:`energy`,amount:2,cost:0,color:`#f2c14e`,name:`KYK Bursu`,title:`Hesaba Yattı`,text:`Bu tur 2 fazla enerjin olur.`,joke:`Sabah yattı, akşama bitti.`},{id:`butunleme`,type:`event`,act:`revive`,cost:1,color:`#ff7a3a`,name:`Bütünleme`,title:`Son Bir Şans`,text:`En son devrilen kartın eline geri döner.`,joke:`Hasan bu kartı her yaz oynuyor.`},{id:`degis`,type:`event`,act:`swap`,draws:1,cost:1,color:`#5fb8ff`,name:`Yer Değiştir`,title:`Hoca Öyle Dedi`,text:`Rakibin iki kartını seç, yer değiştirsinler. 1 kart çekersin.`,joke:`Yan yana oturunca kopya çekiyorlardı.`},{id:`cs`,type:`place`,atkUp:2,draws:1,cost:2,color:`#ffb52e`,name:`CS Turnuvası`,title:`Dört Kişiyiz, Gel`,text:`Bu yoldaki kartların +2 saldırı kazanır. Kurunca 1 kart çekersin.`,joke:`Akif gelecekti, satış koydu.`},{id:`kafe`,type:`place`,energy:1,draws:1,cost:1,color:`#ff5fd0`,name:`İnternet Kafe`,title:`Serhat'ın İkinci Evi`,text:`Her turuna 1 fazla enerjiyle başlarsın. Kurunca 1 kart çekersin.`,joke:`Süre bitti, Serhat kalkmıyor.`},{id:`ev`,type:`place`,guard:3,draws:1,cost:2,color:`#ffb36b`,name:`Öğrenci Evi`,title:`Arhan ile Hasan'ın Evi`,text:`Tur başında bu yoldaki kartlarının kalkanı 3'e tamamlanır. Kurunca 1 kart çekersin.`,joke:`Dolapta protein tozu ve pasta var.`}];for(let e of xv)e.photo=`destek/${e.id}.webp`;var Sv=e=>e.split(`+`)[0],V=Object.fromEntries([...yv,...xv].map(e=>[e.id,e])),Cv=[{name:`Gece Nöbeti`,text:`Alan açar, rakibi yavaş yavaş eritir.`,cards:[`emre`,`eray`,`kubilay`,`serhat`,`ardabaz`,`akif`,`degis`,`siber`,`durum`,`kopya`]},{name:`LoL Evi`,text:`Dayanıklıdır. Kankalar aynı yolda güçlenir.`,cards:[`hasan`,`arhan`,`ardabaz`,`samet`,`kubilay`,`emre`,`serhat`,`cs`,`kafe`,`ev`]},{name:`Son Param`,text:`Ucuz kartlar, bol kart çekme, biraz kumar.`,cards:[`serhat`,`samet`,`cekmen`,`akif`,`eray`,`hasan`,`durum`,`cs`,`kafe`,`kopya`]}],wv=[`front`,`back`],Tv=2,Ev=1,ey=new Set([...bv,...xv].map(e=>e.id)),ty=e=>Array.isArray(e)&&e.length===10&&new Set(e).size===10&&e.every(e=>ey.has(e));function ny(e,t){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e}function ry(e=Math.random,t=[Cv[0].cards,Cv[1].cards],n=[]){let r=t.length>2?[[],[3],[],[2]]:[[],n.length?[3]:[2,2,1]],i=t.length>2?30:25,a=(t,a)=>{let o=n[a]??{},s=a%2==1,c=ny([,,].fill(t).flat(),e),l=(s?5:4)+(o.hand??0),u=e=>!V[e].type;for(let e=0,t=2-c.slice(0,l).filter(u).length;e<l&&t>0;e++){let n=u(c[e])?-1:c.findIndex((e,t)=>t>=l&&u(e));n>0&&([c[e],c[n]]=[c[n],c[e]],t--)}return{hp:o.hp??i,full:o.full??i,exam:o.exam??0,energy:0,drained:-(o.energy??0),gift:r[a],cards:t,deck:c,fallen:[],open:!0,hand:c.splice(0,l)}},o=Array(t.length>2?6:4).fill(null),s=()=>o.map(()=>({front:null,back:null})),c=t.map(a),l={rng:e,turn:0,active:0,half:0,winner:null,uid:1,maxHp:i,late:n.length?12:0,seats:c,players:c.slice(0,2),board:[s(),s()],places:[[...o],[...o]],domains:[...o]};return s2(l,0,[]),l}var iy=e=>e.domains.map((e,t)=>t),ay=(e,t)=>+(t>=e.domains.length/2),oy=(e,t,n)=>t.biome===_v(e.domains.length,n),sy=(e,t)=>e.domains[t]?{}:gv[_v(e.domains.length,t)],cy=(e,t,n)=>e.seats.length>2?t+2*ay(e,n):t,ly=(e,t)=>e.seats.length<3||ay(e,t)===e.half,uy=e=>e.active+2*e.half,dy=e=>Math.ceil(e.turn/e.seats.length),fy=(e,t)=>e.board[t].flatMap(e=>wv.map(t=>e[t]).filter(Boolean)),py=(e,t)=>[...fy(e,0),...fy(e,1)].find(e=>e.uid===t),my=e=>fy(e,e.active).filter(t=>ly(e,t.lane)),hy=e=>[...new Set(e.domains.filter(Boolean))],gy=(e,t)=>iy(e).filter(n=>e.domains[n]===t);function _y(e,t,n){let r=e.domains[n];return e.places[t][n]&&(!r||r.owner===t)?V[e.places[t][n]]:null}var vy=(e,t)=>e.board.flatMap(e=>wv.map(n=>e[t.lane][n])).find(e=>e&&[V[t.id].rival].flat().includes(Sv(e.id)));function yy(e,t){let n=V[t.id],r=e.domains[t.lane],i=n.atk+(oy(e,n,t.lane)&&!r?1:0)+(sy(e,t.lane).atk??0)+(t.stand?2:0)+t.buff+(_y(e,t.owner,t.lane)?.atkUp??0);return vy(e,t)&&(i+=Tv),r&&(i+=(r.owner===t.owner?r.power.allyAtk:r.power.foeAtk)??0),Math.max(0,i)}var by=(e,t)=>wv.map(n=>e.board[t.owner][t.lane][n]).find(e=>e&&Sv(e.id)===V[t.id].bond),xy=(e,t)=>(V[t.id].armor??0)+(by(e,t)?Ev:0),Sy=(e,t)=>{let n=by(e,t),r=vy(e,t);return[...n?[{t:`bond`,uids:[t.uid,n.uid]}]:[],...r?[{t:`feud`,uids:[t.uid,r.uid],text:V[t.id].brawl?`Kavga çıktı!`:[t,r].map(e=>V[e.id].feud).find(Boolean)??`Laf atışması!`}]:[]]},Cy=(e,t)=>{let n=e.domains[t.lane];return!!n&&n.owner!==t.owner&&!!n.power.sleep},wy=(e,t)=>fy(e,t).filter(e=>!e.stun&&!e.thawed),Ty=(e,t)=>t.stun?`dondu`:Cy(e,t)?`uyuyor`:t.fresh?`yeni`:``,Ey=(e,t,n)=>e.board[1-t][n].front??e.board[1-t][n].back,e2=(e,t)=>t.aim&&py(e,t.aim)||Ey(e,t.owner,t.lane);function t2(e,t,n,r){if(e.winner!==null)return;let i=Math.max(0,e.players[t].hp-n);e.seats.forEach((e,n)=>{n%2===t&&(e.hp=i)}),r.push({t:`hero`,p:t,n,hp:e.players[t].hp}),e.players[t].hp===0&&(e.winner=1-t,r.push({t:`win`,p:e.winner}))}function n2(e,t,n,r){n=Math.max(0,n-xy(e,t));let i=Math.min(t.shield,n);if(t.shield-=i,t.hp=Math.max(0,t.hp-(n-i)),r.push({t:`hit`,uid:t.uid,n:n-i,blocked:i,hp:t.hp,shield:t.shield}),t.hp>0)return;e.board[t.owner][t.lane][t.row]=null;let a=e.seats[cy(e,t.owner,t.lane)];V[t.id].repeats&&!a.repeated&&a.hand.length<7?(a.repeated=!0,a.hand.push(t.id),r.push({t:`note`,uid:t.uid,text:`Sınıfta kaldı!`})):a.fallen.push(t.id),r.push({t:`death`,uid:t.uid});for(let n of hy(e))n.uid===t.uid&&r2(e,n,r)}function r2(e,t,n){let r=gy(e,t);for(let t of r)e.domains[t]=null;n.push({t:`domainEnd`,uid:t.uid,lanes:r})}function i2(e,t,n){let r=Math.min(V[e.id].hp,e.hp+t);r>e.hp&&n.push({t:`heal`,uid:e.uid,hp:e.hp=r})}var a2=(e,t,n)=>[...e.players[t].hand,...e.players[t].deck,...my(e).map(e=>e.id),...e.places[t].filter((t,n)=>ly(e,n))].filter(e=>e===n).length;function o2(e,t,n){let r=e.players[t];r.deck.length||(r.deck=ny(r.cards.flatMap(n=>Array(Math.max(0,2-a2(e,t,n))).fill(n)),e.rng),r.fallen=[]);let i=r.deck.pop();if(!i)return;let a=r.hand.length>=7;a||r.hand.push(i),n.push({t:`draw`,p:t,seat:uy(e),id:i,burned:a})}function s2(e,t,n){let r=e.seats.length,i=t%2;e.half=t>>1,e.active=i,e.players[i]=e.seats[t],e.players[1-i]=e.seats[(t+1)%r],e.slid=!1,e.turn++;let a=e.players[i];a.maxEnergy=Math.min(8,2+dy(e));let o=iy(e).map(t=>ly(e,t)?_y(e,i,t):null);a.energy=Math.max(0,a.maxEnergy-a.drained+(a.gift.shift()??0)+o.reduce((e,t)=>e+(t?.energy??0),0)),a.drained=0,n.push({t:`turn`,p:i,seat:t,energy:a.energy,maxEnergy:a.maxEnergy});for(let r of hy(e))r.seat===t&&--r.turns<=0&&r2(e,r,n);for(let t of my(e)){t.stand&&--t.stand===0&&n.push({t:`standEnd`,uid:t.uid});let{regen:r=0,wage:i}=V[t.id],s=r+(sy(e,t.lane).heal??0);s&&i2(t,s,n),i&&e.rng()<i&&(a.energy++,n.push({t:`note`,uid:t.uid,text:`Yevmiye +1`,good:!0}));let c=o[t.lane];c?.guard>t.shield&&n.push({t:`shield`,uid:t.uid,shield:t.shield=c.guard})}o2(e,i,n),a.exam&&c2(e,i,a.exam,n),e.late&&dy(e)>e.late&&(n.push({t:`late`}),t2(e,i,dy(e)-e.late,n))}function c2(e,t,n,r){let i=fy(e,1-t),a=dy(e)%n;if(a===n-1&&i.length){let t=i.reduce((t,n)=>yy(e,n)>yy(e,t)?n:t);t.called=!0,r.push({t:`exam`,uid:t.uid})}let o=a===0&&i.find(e=>e.called);if(!o)return;let s=e.players[1-t];e.board[o.owner][o.lane][o.row]=null,s.hand.length<7?s.hand.push(o.id):s.deck.unshift(o.id),r.push({t:`fail`,uid:o.uid});for(let t of hy(e))t.uid===o.uid&&r2(e,t,r)}function l2(e,t,n,r,i){if(e.winner!==null||e.active!==t||!(n in e.players[t].hand)||!e.board[t][r])return!1;let a=V[e.players[t].hand[n]];if(a.cost>e.players[t].energy)return!1;if(a.type===`place`)return ly(e,r)&&e.places[t][r]!==a.id;if(a.act===`blackout`)return e.domains.some(e=>e&&e.owner!==t);if(a.act===`revive`)return e.players[t].fallen.length>0;if(a.act===`swap`)return fy(e,1-t).some((t,n,r)=>r.some((r,i)=>i>n&&u2(e,t,r)));if(a.act===`freeze`)return wy(e,1-t).length>0;if(a.type===`event`)return!0;if(!ly(e,r))return!1;let o=e.board[t][r][i];return o===null||!!o&&!o.fresh}var u2=(e,t,n)=>cy(e,t.owner,t.lane)===cy(e,n.owner,n.lane);function d2(e,t,n){[t.lane,t.row,n.lane,n.row]=[n.lane,n.row,t.lane,t.row];for(let r of[t,n])e.board[r.owner][r.lane][r.row]=r}var f2=e=>e.winner===null&&e.players[e.active].open;function p2(e,t){let n=e.players[e.active],r=[...new Set(t)];if(!f2(e)||!r.every(e=>Number.isInteger(e)&&e in n.hand)||(n.open=!1,!r.length))return[];let i=e=>!V[e].type,a=r.map(e=>n.hand[e]);for(let e of r)n.hand[e]=null;for(let e of r)[n.hand[e]]=n.deck.splice(n.hand.filter(e=>e&&i(e)).length<2?n.deck.findLastIndex(i):-1,1);return n.deck.push(...a),ny(n.deck,e.rng),[{t:`redraw`,seat:uy(e),n:r.length}]}function m2(e,t,n,r,i){let a=e.active;if(!l2(e,a,t,n,r))return[];let o=V[e.players[a].hand[t]].act===`swap`&&fy(e,1-a).filter(e=>i?.includes(e.uid));if(o&&(o.length!==2||!u2(e,...o)))return[];let[s]=e.players[a].hand.splice(t,1),c=V[s];if(e.players[a].open=!1,e.players[a].energy-=c.cost,c.type===`place`){e.places[a][n]=s;let t=[{t:`place`,p:a,lane:n,id:s}];for(let n=0;n<(c.draws??0);n++)o2(e,a,t);return t}if(c.type===`event`){let t=[{t:`event`,p:a,id:s}];if(c.act===`energy`&&(e.players[a].energy+=c.amount),c.act===`revive`){let n=e.players[a].fallen.pop();e.players[a].hand.push(n),t.push({t:`draw`,p:a,seat:uy(e),id:n,burned:!1})}if(o){d2(e,...o);for(let e of o)e.row===`back`&&(e.aim=null);t.push({t:`swap`,uids:o.map(e=>e.uid)},...o.flatMap(t=>Sy(e,t)).slice(0,1))}if(c.act===`draw`)for(let n=0;n<c.amount;n++)o2(e,a,t);if(c.act===`heal`)for(let n of fy(e,a))i2(n,c.amount,t);if(c.act===`freeze`)for(let t of wy(e,1-a))t.stun=!0;if(c.act===`blackout`)for(let n of hy(e))n.owner!==a&&r2(e,n,t);for(let n=0;n<(c.draws??0);n++)o2(e,a,t);return t}let l=[],u=e.board[a][n][r];if(u){let{deck:t}=e.players[a];e.board[a][n][r]=null,t.splice(Math.floor(e.rng()*(t.length+1)),0,u.id),l.push({t:`leave`,uid:u.uid});for(let t of hy(e))t.uid===u.uid&&r2(e,t,l)}let d={uid:e.uid++,id:s,owner:a,lane:n,row:r,hp:c.hp,shield:0,buff:0,stand:0,stun:!1,thawed:!1,used:!1,fresh:!0,aim:null};return e.board[a][n][r]=d,[...l,{t:`play`,...d},...Sy(e,d)]}var h2=(e,t)=>e.active===t.owner&&ly(e,t.lane);function g2(e,t,n){return e.winner===null&&h2(e,t)&&ly(e,n)&&!e.slid&&!Ty(e,t)&&e.players[t.owner].energy>=1&&Math.abs(n-t.lane)===1&&e.board[t.owner][n]?.[t.row]===null}function _2(e,t,n){return g2(e,t,n)?(--e.players[t.owner].energy,e.slid=!0,e.board[t.owner][t.lane][t.row]=null,e.board[t.owner][n][t.row]=t,t.lane=n,t.fresh=!0,[{t:`slide`,uid:t.uid,lane:n},...Sy(e,t)]):[]}var v2=(e,t)=>!!V[t.id].aims&&t.row===`front`&&e.winner===null&&h2(e,t)&&!Ty(e,t);function y2(e,t,n){return!v2(e,t)||!n||n.owner===t.owner?[]:(t.aim=t.aim===n.uid?null:n.uid,[{t:`aim`,uid:t.uid,target:t.aim}])}function b2(e,t){let n=V[t.id].power;return!!n&&e.winner===null&&h2(e,t)&&!t.used&&!t.stun&&!t.stand&&n.cost<=e.players[t.owner].energy&&!e.domains.some(e=>e?.uid===t.uid)}function x2(e,t){if(!b2(e,t))return[];let n=V[t.id].power,r=t.owner,i=[];if(e.players[r].energy-=n.cost,t.used=!0,n.kind===`domain`){let i=n.scope===`map`?iy(e):[t.lane],a={uid:t.uid,owner:r,seat:uy(e),turns:n.turns,power:n};for(let t of i)e.domains[t]=a;return[{t:`domain`,uid:t.uid,lanes:i}]}let a=wv.map(n=>e.board[r][t.lane][n]).filter(Boolean);if(n.kind===`stand`){t.stand=n.turns;let o=Ey(e,r,t.lane);i.push({t:`stand`,uid:t.uid,act:n.act,target:o?.uid??null,mates:a.map(e=>e.uid)})}else i.push({t:`skill`,uid:t.uid,act:n.act});if(n.act===`barrage`){let a=n.amount;for(let n;a>0&&(n=Ey(e,r,t.lane));){let t=Math.min(a,n.hp+n.shield+xy(e,n));n2(e,n,t,i),a-=t}a>0&&t2(e,1-r,a,i)}if(n.act===`timestop`)for(let t of wy(e,1-r))t.stun=!0;if(n.act===`guard`)for(let e of a)i.push({t:`shield`,uid:e.uid,shield:e.shield+=n.amount});if(n.act===`heal`)for(let e of a)i2(e,n.amount,i);if(n.act===`draw`)for(let t=0;t<n.amount;t++)o2(e,r,i);if(n.act===`pump`&&(t.buff+=n.amount,i.push({t:`buff`,uid:t.uid,n:n.amount})),n.act===`charge`&&(e.players[r].energy+=n.amount,i.push({t:`note`,uid:t.uid,text:`+${n.amount} enerji`,good:!0})),n.act===`coupon`){let a=e.rng()<.5;if(i.push({t:`note`,uid:t.uid,text:a?`Kumar tuttu!`:`Kumarda battı`,good:a}),a)for(let t=0;t<n.amount;t++)o2(e,r,i);else t2(e,r,1,i)}if(n.act===`drain`&&(e.players[1-r].drained+=n.amount),n.act===`zap`){let a=Ey(e,r,t.lane);a?n2(e,a,n.amount,i):t2(e,1-r,n.amount,i)}return i}function S2(e){let t=[];if(e.winner!==null)return t;let n=e.active;e.players[n].open=!1;for(let r of hy(e)){if(r.seat!==uy(e)||!r.power.pulse)continue;let i=gy(e,r);t.push({t:`pulse`,lanes:i,style:r.power.style});for(let a of fy(e,1-n))i.includes(a.lane)&&n2(e,a,r.power.pulse,t)}for(let r of my(e)){let i=yy(e,r);if(r.row===`back`&&(i=Math.ceil(i/2)),e.winner!==null||r.fresh||r.stun||Cy(e,r)||i===0)continue;if(e.rng()<(V[r.id].flaky??0)){t.push({t:`note`,uid:r.uid,text:`Satış koydu`});continue}let a=e.domains[r.lane],o=a?.owner===n&&!!a.power.gamble&&e.rng()<.5;o&&(i*=2);let{rage:s,strikes:c=1,splits:l}=V[r.id],u=a=>{t.push({t:`attack`,uid:r.uid,target:a?.uid??null,lucky:o}),a?n2(e,a,i,t):t2(e,1-n,i,t),s&&a?.hp===0&&(r.buff+=s,t.push({t:`buff`,uid:r.uid,n:s}))},d=e2(e,r);u(d);for(let t=1;t<c&&e.winner===null;t++)u(e2(e,r));let f=l&&e.winner===null&&fy(e,1-n).filter(e=>e!==d).sort((e,t)=>e.hp-t.hp)[0];f&&u(f)}for(let n of my(e))e.winner===null&&V[n.id].brawl&&vy(e,n)&&(t.push({t:`brawl`,uid:n.uid}),n2(e,n,V[n.id].brawl,t));for(let t of my(e))t.thawed=t.stun,t.stun=t.fresh=!1;return e.winner===null&&s2(e,(uy(e)+1)%e.seats.length,t),t}function C2(e){let t=structuredClone({...e,rng:null});t.rng=()=>.99;let n={hits:[],loss:{},dead:[],hero:0},r=null;for(let i of S2(t)){if(i.t===`turn`)break;if(i.t===`brawl`&&(r=null),i.t===`attack`){let t=py(e,i.uid),a=e.domains[t.lane];n.hits.push(r={uid:i.uid,target:i.target,n:0,maybe:!!V[t.id].flaky,twice:a?.owner===t.owner&&!!a.power.gamble})}i.t===`hit`&&(n.loss[i.uid]=(n.loss[i.uid]??0)+i.n,r&&(r.n=i.n)),i.t===`hero`&&(n.hero+=i.n,r&&(r.n=i.n)),i.t===`death`&&n.dead.push(i.uid)}return n}function w2(e,t,n){let r=t=>wv.reduce((r,i)=>{let a=e.board[t][n][i];return a&&!Cy(e,a)?r+(i===`back`?Math.ceil(yy(e,a)/2):yy(e,a)):r},0),i=Ey(e,1-t,n),a=Ey(e,t,n),o=r(t),s=r(1-t);return o*(a?.6:1)-(i?s*.5+(s>=i.hp+i.shield?3:0):s*1.2)}function T2(e){let t=e.active;if(f2(e)){let n=({cost:e,act:t,type:n})=>e>4||n===`event`&&[`revive`,`blackout`,`swap`,`freeze`].includes(t),r=e.players[t].hand.flatMap((e,t)=>n(V[e])?[t]:[]);if(r.length)return()=>p2(e,r)}let n=fy(e,1-t),r=[];for(let i of fy(e,t)){if(!b2(e,i))continue;let a=V[i.id].power,o=a.scope===`map`||a.act===`timestop`?n.length:n.filter(e=>e.lane===i.lane).length,s=wv.map(n=>e.board[t][i.lane][n]).filter(Boolean),c=0;a.kind===`domain`?c=a.scope===`map`?o*2.5:a.gamble?4:o*5:a.act===`barrage`?c=7:a.act===`timestop`?c=o*2.2:a.act===`guard`?c=o*3:a.act===`heal`?c=s.reduce((e,t)=>e+Math.min(a.amount,V[t.id].hp-t.hp),0):a.act===`draw`?c=e.players[t].hand.length<5?3:0:a.act===`zap`||a.act===`pump`?c=4:a.act===`drain`?c=2:a.act===`charge`?c=6:a.act===`coupon`&&(c=e.players[t].hand.length<5&&e.players[t].hp>3?3:0),a.kind===`domain`&&e.domains.some((n,r)=>n?.owner===t&&n.seat!==uy(e)&&(a.scope===`map`||r===i.lane))&&(c=0),c>0&&r.push({v:c+e.rng(),run:()=>x2(e,i)})}if(n.length)for(let i of fy(e,t)){if(!v2(e,i))continue;let a=yy(e,i),o=n=>{if(!n)return a>=e.players[1-t].hp?99:a;let r=a-xy(e,n);return r>=n.hp+n.shield?4+V[n.id].cost+yy(e,n):r*.6},s=n.reduce((e,t)=>o(t)>o(e)?t:e,e2(e,i));s!==e2(e,i)&&r.push({v:.01,run:()=>y2(e,i,s)})}for(let n of fy(e,t))for(let i of[n.lane-1,n.lane+1]){if(!g2(e,n,i))continue;let a=n.lane,o=()=>w2(e,t,a)+w2(e,t,i),s=r=>{e.board[t][n.lane][n.row]=null,e.board[t][r][n.row]=n,n.lane=r},c=o();s(i);let l=o()-c;s(a),l>2&&r.push({v:l+e.rng(),run:()=>_2(e,n,i)})}return e.players[t].hand.forEach((i,a)=>{let o=V[i];if(o.type===`event`){if(!l2(e,t,a,0,`front`))return;if(o.act===`swap`){let i=()=>iy(e).reduce((n,r)=>n+w2(e,t,r),0),o=i(),s=2.5,c=null;n.forEach((t,r)=>n.slice(r+1).forEach(n=>{if(!u2(e,t,n))return;d2(e,t,n);let r=i()-o;d2(e,t,n),r>s&&([s,c]=[r,[t.uid,n.uid]])})),c&&r.push({v:s+e.rng(),run:()=>m2(e,a,0,`front`,c)});return}let i=o.act===`draw`?e.players[t].hand.length<5?5:0:o.act===`heal`?fy(e,t).reduce((e,t)=>e+Math.min(o.amount,V[t.id].hp-t.hp),0):o.act===`freeze`?wy(e,1-t).length*2.2-1:o.act===`energy`?e.players[t].hand.some(n=>V[n].cost>e.players[t].energy&&V[n].cost<=e.players[t].energy+o.amount)?12:0:o.act===`revive`?e.players[t].hand.length<6?1+V[e.players[t].fallen.at(-1)].cost:0:e.domains.filter(e=>e&&e.owner!==t).length*3;i>2&&r.push({v:i+e.rng(),run:()=>m2(e,a,0,`front`)})}else if(o.type===`place`)for(let n of iy(e)){if(e.places[t][n]||!l2(e,t,a,n,`front`))continue;let i=wv.filter(r=>e.board[t][n][r]).length;(i||o.energy)&&r.push({v:(o.energy?5:i*3)+e.rng(),run:()=>m2(e,a,n,`front`)})}else for(let n of iy(e))for(let o of wv){if(!l2(e,t,a,n,o))continue;let s=V[i],c=e.board[t][n],l=!c.front&&Ey(e,t,n),u=2+s.cost+(oy(e,s,n)?1.5:+!!gv[_v(e.domains.length,n)].gift)+(s.bond&&wv.some(e=>c[e]&&Sv(c[e].id)===s.bond)?4:0);if(u+=o===`front`?l?3:1.5:c.front?0:-4,c[o]){let t=c[o];if((u=1+s.cost-V[t.id].cost*t.hp/V[t.id].hp-t.buff-(t.stand?2:0)-(t.used||!V[t.id].power?0:1)-(e.domains.some(e=>e?.uid===t.uid)?6:0))<2)continue;u-=1.5}r.push({v:u+e.rng()*1.5,run:()=>m2(e,a,n,o)})}}),r.sort((e,t)=>t.v-e.v)[0]?.run??null}var E2=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296};function e4(e,t){if(t?.t===`play`&&Number.isInteger(t.i)&&Number.isInteger(t.lane)&&wv.includes(t.row))return m2(e,t.i,t.lane,t.row,Array.isArray(t.picks)?t.picks:null);if(t?.t===`use`){let n=py(e,t.uid);return n?x2(e,n):[]}if(t?.t===`slide`){let n=py(e,t.uid);return n?_2(e,n,t.lane):[]}if(t?.t===`aim`){let n=py(e,t.uid);return n?y2(e,n,py(e,t.target)):[]}return t?.t===`redraw`&&Array.isArray(t.picks)?p2(e,t.picks):t?.t===`end`?S2(e):[]}var t4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},n4=new dp(-1,1,1,-1,0,1),r4=new class extends aa{constructor(){super(),this.setAttribute(`position`,new vi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new vi([0,2,0,0,2,0],2))}},i4=class{constructor(e){this._mesh=new z(r4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,n4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},a4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},o4={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new R(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},s4=class e extends t4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new P(256,256):new P(e.x,e.y),this.clearColor=new R(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(i,a,{type:d,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new bt(i,a,{type:d,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new bt(i,a,{type:d,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=o4;this.highPassUniforms=bd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cd({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bd.clone(a4.uniforms),this.blendMaterial=new Cd({uniforms:this.copyUniforms,vertexShader:a4.vertexShader,fragmentShader:a4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new R,this._oldClearAlpha=1,this._basic=new uo,this._fsQuad=new i4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new P(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Cd({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new P(.5,.5)},direction:{value:new P(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Cd({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};s4.BlurDirectionX=new P(1,0),s4.BlurDirectionY=new P(0,1);var c4={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},l4=class extends t4{constructor(){super(),this.isOutputPass=!0,this.uniforms=bd.clone(c4.uniforms),this.material=new wd({name:c4.name,uniforms:this.uniforms,vertexShader:c4.vertexShader,fragmentShader:c4.fragmentShader}),this._fsQuad=new i4(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},u4={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new P(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[ EDGE_STEP_COUNT ] = float[ EDGE_STEP_COUNT ]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D tex2D, vec2 uv ) {

			return textureLod( tex2D, uv, 0.0 );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2( uOffset, vOffset );
			return SampleLuminance( tex2D, uv );

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv, 0.0, 1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv, 1.0, 0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv, 0.0, - 1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, - 1.0, 0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv, 1.0, 1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, - 1.0, 1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv, 1.0, - 1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, - 1.0, - 1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if ( pGradient < nGradient ) {

				e.pixelStep = - e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if ( e.isHorizontal ) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[ 0 ];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[ i ];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[ 0 ];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[ i ];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );

			if ( ! ShouldSkipPixel( luminance ) ) {

				float pixelBlend = DeterminePixelBlendFactor( luminance );
				EdgeData edge = DetermineEdge( texSize, luminance );
				float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
				float finalBlend = max( pixelBlend, edgeBlend );

				if ( edge.isHorizontal ) {

					uv.y += edge.pixelStep * finalBlend;

				} else {

					uv.x += edge.pixelStep * finalBlend;

				}

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},d4=class extends t4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Cd?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bd.clone(e.uniforms),this.material=new Cd({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new i4(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},f4=class extends d4{constructor(){super(u4)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};function p4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new aa;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=m4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=m4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function m4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?u:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new hi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var h4=new Float64Array(1),g4=new Int32Array(h4.buffer);function _4(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)h4[0]=u[e+t],n^=g4[0]^g4[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,v4(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>v4(e,y,b));return x.setIndex(v>65535?new _i(_.buffer,1):new gi(_,1)),x}function v4(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var y4=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 hex(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
float stars(vec2 p,float dens){vec2 i=floor(p),f=fract(p)-.5;float r=h21(i+.5);
  vec2 o=(vec2(h21(i+7.3),h21(i+13.7))-.5)*.6;
  return step(1.-dens,r)*smoothstep(.13,.0,length(f-o))*(.65+.35*sin(uTime*2.5+r*400.));}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 tint(float st){
  if(st<.5) return vec3(1.,.93,.7);
  if(st<1.5) return hex(160.,139.,255.);
  if(st<2.5) return hex(255.,70.,70.);
  if(st<3.5) return hex(255.,200.,61.);
  return hex(90.,184.,255.);}
`,b4=new F;function x4(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;b4.copy(t),b4[r]=0,b4.normalize();let l=.5*o/(o+s),u=1-b4.angleTo(e)/c;return Math.sign(b4[n])===1?u*l:s/(o+s)+l+l*(1-u)}var S4=class e extends vc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new F,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=x4(m,c,`z`,`y`,i,n),f[a+1]=1-x4(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-x4(m,c,`z`,`y`,i,n),f[a+1]=1-x4(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-x4(m,c,`x`,`z`,i,e),f[a+1]=x4(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-x4(m,c,`x`,`z`,i,e),f[a+1]=1-x4(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-x4(m,c,`x`,`y`,i,e),f[a+1]=1-x4(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=x4(m,c,`x`,`y`,i,e),f[a+1]=1-x4(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},C4=new Set,w4=new Set,T4={t:0,speed:1,world:1},E4=matchMedia(`(prefers-reduced-motion: reduce)`).matches,H={io:e=>e<.5?4*e**3:1-(-2*e+2)**3/2,out:e=>1-(1-e)**3,in:e=>e**3,back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,lin:e=>e},U=(e,t,n=H.io)=>new Promise(r=>C4.add({t:0,sec:e,fn:t,e:n,done:r})),W=e=>U(e,()=>{},H.lin);function e3(e){e*=T4.speed;for(let t of C4){t.t+=e;let n=Math.min(1,t.t/t.sec);t.fn(t.e(n)),n===1&&(C4.delete(t),t.done())}T4.t+=e*T4.world;for(let t of w4)t(e,T4.t)}var t3=[{name:`Sıradan`,odds:60,gold:20,price:100,color:`#5b8dff`},{name:`Nadir`,odds:27,gold:50,price:250,color:`#a66bff`},{name:`Destansı`,odds:10,gold:130,price:650,color:`#ff4fa3`},{name:`Efsanevi`,odds:3,gold:300,price:1500,color:`#ffc23d`}],n3={arhan:{kungfu:{name:`Kung Fu Arhan`,tier:3,color:`#ffd36a`,frame:.86}},hasan:{motorcu:{name:`Motorcu Hasan`,tier:2,color:`#ff8a3d`},pastaci:{name:`Pastacı Hasan`,tier:0,color:`#ff8fc0`}},emre:{ayyas:{name:`Ayyaş Emre`,tier:1,color:`#d06bff`},kasket:{name:`Mafya Emre`,tier:2,color:`#7fb0e8`},maske:{name:`Maskeli Emre`,tier:3,color:`#a98bff`}},eray:{cinema:{name:`Absolute Cinema Eray`,tier:3,color:`#e8e8ee`,frame:.96}},serhat:{fragger:{name:`Top Fragger Serhat`,tier:1,color:`#ff9a3d`}},kubilay:{jumpscare:{name:`Jumpscare Kubilay`,tier:2,color:`#ff4040`},blok:{name:`Roblox Kubilay`,tier:2,color:`#35c8ff`}},ardabaz:{damat:{name:`Damat Arda Baz`,tier:2,color:`#ffcf9a`},sera:{name:`Sera Ağası Arda Baz`,tier:0,color:`#8fd16a`}},samet:{yilbasi:{name:`Yılbaşı Samet`,tier:0,color:`#ff5a4a`}},cekmen:{komi:{name:`Komi Çekmen`,tier:0,color:`#4fd6d0`},krupiye:{name:`Krupiyer Çekmen`,tier:3,color:`#ffc04a`},ressam:{name:`Ressam Çekmen`,tier:1,color:`#6f8cff`}},akif:{tesisat:{name:`Tesisatçı Akif`,tier:0,color:`#4fb4ff`},lord:{name:`Bannerlord Lordu Akif`,tier:1,color:`#ffa25a`}}},r3=(e,t)=>n3[e]?.[t],i3=Object.entries(n3).flatMap(([e,t])=>Object.keys(t).map(t=>({id:e,look:t}))),a3=bv.map(e=>e.id),o3=()=>({fill:0,boxes:1,gold:0,own:{},on:{}}),s3=(e,t,n)=>e.own[t]?.includes(n)??!1,c3=e=>Object.fromEntries(a3.filter(t=>e&&Object.hasOwn(e,t)&&Object.hasOwn(n3,t)&&Object.hasOwn(n3[t],e[t])).map(t=>[t,e[t]])),l3=e=>Number.isInteger(e)&&e>0?e:0;function u3(e){if(!e||typeof e!=`object`)return o3();let t={};for(let n of a3)if(Array.isArray(e.own?.[n])){let r=Object.keys(n3[n]??{}).filter(t=>e.own[n].includes(t));r.length&&(t[n]=r)}let n={fill:l3(e.fill)%100,boxes:l3(e.boxes),gold:l3(e.gold),own:t,on:{}};return n.on=Object.fromEntries(Object.entries(c3(e.on)).filter(([e,t])=>s3(n,e,t))),n}var d3=t3.map((e,t)=>({...e,list:i3.filter(e=>r3(e.id,e.look).tier===t)})).filter(e=>e.list.length),f3=d3.reduce((e,t)=>e+t.odds,0);function p3(e=Math.random){let t=e()*f3,n=0;for(;n<d3.length-1&&(t-=d3[n].odds)>=0;)n++;let{list:r}=d3[n];return r[Math.floor(e()*r.length)]}var m3=[[5,2],[3,10]];function h3(e,t=Math.random){if(!e.boxes)return null;e.boxes--;let n=t()*100,r=1;for(let[e,t]of m3){if(n<t){r=e;break}n-=t}return Array.from({length:r},()=>{let n=p3(t),r=s3(e,n.id,n.look);return r?e.gold+=t3[r3(n.id,n.look).tier].gold:(e.own[n.id]??=[]).push(n.look),{...n,old:r}})}function g3(e,t,n){n?s3(e,t,n)&&(e.on[t]=n):delete e.on[t]}var _3=(e,t)=>{let n=Sv(e);return t?.[n]?`${n}-${t[n]}`:n};function G(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1]){let a=e.index?e.toNonIndexed():e;for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&a.deleteAttribute(e);a.applyMatrix4(new Ct().compose(new F(...n),new nt().setFromEuler(new sn(...r)),new F(...i)));let o=Array.isArray(t)?new R(...t):new R(t),s=new Float32Array(a.attributes.position.count*3);for(let e=0;e<s.length;e+=3)o.toArray(s,e);return a.setAttribute(`color`,new hi(s,3)),a}var v3=e=>p4(e),y3=new is(new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),3,1);y3.minFilter=y3.magFilter=r,y3.needsUpdate=!0;var b3=(e=>new Ed({gradientMap:y3,...e}))({vertexColors:!0,side:2}),x3=new Cd({side:1,vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.02,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(.018,.01,.04,1.);}`});function S3(e,t=[]){let n=v3([...e,...t]),r=new er,i=new z(n,b3);return i.castShadow=!0,r.add(i,new z(t.length?v3(e):n,x3)),r}var C3=e=>new F(...e),w3=(e,t=18,n=14)=>new fd(e,t,n),T3=(e,t,n,r=.05)=>new S4(e,t,n,2,Math.min(r,e/2.1,t/2.1,n/2.1)),E3=(e,t,n,r=14)=>new xc(e,t,n,r),e6=(e,t)=>new md(new sl(e.map(C3)),10,t,7),t6=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)),n6=new F(0,1,0),r6=e=>{let t=new sn().setFromQuaternion(new nt().setFromUnitVectors(n6,C3(e).normalize()));return[t.x,t.y,t.z]},i6=(e,t,n,r,i)=>{let a=t.map((t,n)=>t-e[n]);return G(E3(r,n,Math.hypot(...a),10),i,e.map((e,t)=>e+a[t]/2),r6(a))},a6=(e,t,n,r,i,a=.55)=>{let o=C3(t).normalize().multiplyScalar(n*.42);return G(new Sc(r,n,5),i,[e[0]+o.x,e[1]+o.y,e[2]+o.z],r6(t),[1,1,a])},o6=(e,t,n,r=.02)=>G(new ad(new xl(e.map(([e,t])=>new P(e,t))),{depth:r,bevelEnabled:!1}),t,n),s6=1.92,c6=(e,t)=>G(new ld([[0,-.31],[.07,-.3],[.15,-.2],[.225,-.05],[.245,.08],[.215,.2],[.12,.28],[0,.3]].map(([e,t])=>new P(e,t)),22),e,[0,s6,0],[0,0,0],[t,1,1]),l6=(e,t=1)=>G(new fd(.278*t,18,10,0,6.3,0,1.75),e,[0,1.9749999999999999,-.02],[-.55,0,0]),u6={none:()=>[],curtain:e=>[l6(e),...t6(9,(t,n)=>a6([Math.sin(t)*.2,2.12,Math.cos(t)*.17-.03],[Math.sin(t)*1.1,.35+n%3*.25,Math.cos(t)*.9-.3],.34,.1,e)),a6([-.05,2.16,.17],[-.45,-1,.42],.42,.1,e),a6([.09,2.17,.17],[.5,-.75,.45],.3,.085,e),a6([-.17,2.1,.1],[-.5,-1,.25],.44,.09,e),...[-.16,0,.16].map(t=>a6([t,s6,-.18],[t,-1,-.5],.5,.11,e))],flame:e=>[l6(e),...t6(10,(t,n)=>a6([Math.sin(t)*.17,2.1,Math.cos(t)*.15-.03],[Math.sin(t)*.75,1.1,Math.cos(t)*.55-.25],.44+n%3*.1,.11,e)),a6([0,2.16,0],[.1,1,-.2],.58,.13,e),a6([.07,2.17,.17],[.35,-.5,.6],.26,.07,e)],swept:e=>[l6(e),...t6(11,(t,n)=>a6([Math.sin(t)*.19,2.08+n%2*.05,Math.cos(t)*.14],[.55+Math.sin(t)*.4,.45+n%3*.22,-.95],.48+n%3*.1,.11,e)),a6([-.1,2.17,.17],[-.6,-.65,.5],.3,.08,e)],long:e=>[l6(e,1.03),...[-.21,-.11,0,.11,.21].map((t,n)=>a6([t,1.97,-.15],[t*1.4+.12,-1,-.35],1.05+n%2*.14,.13,e)),a6([-.2,2.1,.09],[-.32,-1,.12],.62,.08,e),a6([.2,2.1,.09],[.32,-1,.12],.62,.08,e),a6([.03,2.17,.18],[-.6,-.65,.45],.32,.08,e)],bun:e=>[l6(e,1.02),G(w3(.15,12,10),e,[0,2.32,-.12]),...[-1,1].map(e=>i6([e*-.22,2.2199999999999998,-.12],[e*.26,2.48,-.12],.014,.014,`#ffd23d`)),a6([-.2,2.1,.1],[-.3,-1,.15],.5,.06,e),a6([.12,2.17,.16],[.6,-.7,.4],.32,.08,e)],fedora:e=>[l6(`#1a1420`),G(E3(.44,.47,.035,26),e,[0,2.09,.02],[.12,0,-.1]),G(E3(.2,.27,.27,20),e,[.02,2.23,-.01],[.05,0,-.1]),G(E3(.272,.28,.07,20),`#d61f3a`,[.012,2.14,0],[.05,0,-.1])],hood:e=>[G(new fd(.33,20,14,2.15,5.1),e,[0,1.94,-.05],[0,0,0],[1,1.1,1.1]),a6([0,2.19,-.2],[0,.35,-1],.42,.2,e,.9),G(new pd(.3,.05,8,24,4.6),e,[0,s6,.06],[0,0,5.55],[1,1.12,1]),a6([-.06,2.14,.2],[-.4,-.9,.35],.26,.07,`#c9d8ff`),a6([.08,2.14,.2],[.5,-.8,.35],.22,.06,`#c9d8ff`)],band:e=>[l6(`#20120c`),...t6(7,e=>a6([Math.sin(e)*.14,2.12,Math.cos(e)*.12-.03],[Math.sin(e)*.6,1,Math.cos(e)*.6-.2],.24,.1,`#20120c`)),G(new pd(.247,.036,8,26),e,[0,2.04,0],[1.5,0,0]),a6([.06,2.02,-.23],[.7,-.15,-.9],.75,.07,e,.3),a6([.02,2.02,-.23],[.9,-.55,-.7],.62,.06,e,.3)],beret:e=>[l6(`#1f1510`,.97),G(w3(.33,20,12),e,[.05,2.12,-.02],[-.1,0,-.22],[1,.42,1]),G(new pd(.25,.03,7,26),`#120d18`,[0,2.05,0],[1.5,0,0]),G(w3(.05,10,8),`#ffd23d`,[-.12,2.11,.24],[0,0,0],[1,1.2,.5])],chef:e=>[l6(`#2a1a12`),G(E3(.255,.25,.14,20),e,[0,2.12,-.02],[-.12,0,-.08]),...t6(7,t=>G(w3(.155,10,8),e,[Math.cos(t)*.16+.06,2.3,Math.sin(t)*.16-.05])),a6([-.13,2.08,.17],[-.5,-.8,.3],.26,.06,`#2a1a12`)]},d6=(e,t,n,r)=>G(E3(n,n,t-e,8),r,[0,(e+t)/2,0]),f6={none:()=>[],telescope:()=>[G(E3(.13,.17,.75,16),`#33285e`,[.02,.42,.16],[.75,0,-.15]),G(E3(.21,.2,.32,16),`#e0b23c`,[.1,.78,.5],[.75,0,-.15]),G(E3(.16,.16,.33,16),`#c9b8ff`,[.103,.8,.52],[.75,0,-.15]),G(E3(.08,.1,.3,12),`#e0b23c`,[-.06,.08,-.16],[.75,0,-.15])],pen:()=>[d6(-.75,.85,.055,`#d61f3a`),G(E3(.062,.062,.1,10),`#e8e8f4`,[0,-.78,0]),G(new Sc(.06,.34,8),`#1a1420`,[0,1.02,0]),G(T3(.03,.6,.03,.01),`#e8e8f4`,[.075,-.4,0])],dice:()=>[[.06,.24,.1,.2],[.3,.52,-.04,.17],[-.08,.66,.02,.14]].flatMap(([e,t,n,r],i)=>[G(T3(r,r,r,.03),`#ffffff`,[e,t,n],[.5+i,.6+i,.2]),G(w3(r*.2,7,6),`#d61f3a`,[e,t+.01,n+r*.6])]),scythe:()=>[d6(-.8,1.05,.035,`#2a3a7a`),G(new pd(.42,.075,8,22,2.5),`#dfeaff`,[-.1,.72,0],[0,0,.6],[1,1,.45]),G(w3(.09,10,8),`#5ab8ff`,[0,1.08,0])],barbell:()=>[G(E3(.032,.032,1.75,8),`#d5daf0`,[-.32,.62,-.18],[0,0,1.5]),...[-1.12,-.99,.35,.48].map((e,t)=>G(E3(t%3?.26:.2,t%3?.26:.2,.1,18),t%3?`#d61f3a`:`#22222e`,[e,.62+e*.07,-.18],[0,0,1.5]))],clockblade:()=>[G(E3(.2,.2,.07,24),`#e0b23c`,[0,.12,.02],[1.57,0,0]),G(E3(.155,.155,.09,24),`#fff8e0`,[0,.12,.02],[1.57,0,0]),G(E3(.035,.03,.3,8),`#33241a`,[0,-.16,0]),G(new Sc(.1,1.2,4),`#1a1420`,[0,.88,.02],[0,.78,0],[1,1,.4]),G(new pd(.075,.025,6,16),`#e0b23c`,[0,.62,.02])],slipper:()=>[G(T3(.27,.78,.07,.06),`#ff5fa8`,[.02,.4,.05],[-.15,0,-.2]),G(T3(.29,.26,.2,.08),`#ffffff`,[.07,.6,.13],[-.15,0,-.2]),G(T3(.27,.78,.03,.01),`#7a1f4c`,[.02,.4,0],[-.15,0,-.2])],ladle:()=>[d6(-.75,.9,.035,`#d5daf0`),G(new fd(.27,18,9,0,6.3,1.5,1.7),`#d5daf0`,[0,1.06,.16],[.35,0,0]),G(E3(.24,.24,.03,18),`#ff7a2e`,[0,1.07,.16],[.35,0,0])],phone:()=>[G(T3(.3,.54,.06,.03),`#1a1420`,[.03,.26,.07],[-.15,-.35,-.1]),G(T3(.25,.46,.065,.01),[.9,1.5,2.2],[.03,.26,.075],[-.15,-.35,-.1])],gamepad:()=>[G(e6([[0,0,.05],[.16,-.35,.1],[.32,-.15,.1],[.36,.32,.08]],.018),`#1a1420`),...[[0,.05,.1],[.36,.46,.08]].flatMap(([e,t,n],r)=>[G(T3(.4,.2,.12,.06),r?`#e2472f`:`#f4f4fb`,[e,t,n],[0,0,r*.5]),G(w3(.09,9,7),r?`#e2472f`:`#f4f4fb`,[e-.16,t-.1,n]),G(w3(.09,9,7),r?`#e2472f`:`#f4f4fb`,[e+.16,t-.06,n])])],fork:()=>[d6(-.8,.8,.035,`#e0b23c`),G(T3(.36,.07,.06,.02),`#e0b23c`,[0,.8,0]),...[-.15,0,.15].map(e=>G(new Sc(.035,.42,6),`#e0b23c`,[e,1.03,0])),G(T3(.1,.5,.1,.02),`#ffd34d`,[.02,1.1,.02],[.2,.3,.5]),G(T3(.1,.4,.1,.02),`#ffc21a`,[-.04,.98,.04],[.1,.8,-.6])],cake:()=>[G(new xc(.34,.34,.24,14,1,!1,0,1),`#f6d9a8`,[-.12,.16,0]),G(new xc(.36,.36,.08,14,1,!1,0,1),`#ff5fb0`,[-.12,.31,0]),G(new xc(.35,.35,.05,14,1,!1,0,1),`#ffffff`,[-.12,.16,0]),G(w3(.07,10,8),`#d61f3a`,[.02,.41,.14]),G(E3(.3,.24,.04,20),`#ffffff`,[0,.03,.08])],bottle:()=>[G(E3(.1,.1,.42,14),`#1f7a4a`,[0,.16,.05]),G(E3(.035,.1,.14,14),`#1f7a4a`,[0,.44,.05]),G(E3(.035,.035,.18,10),`#1f7a4a`,[0,.58,.05]),G(E3(.045,.045,.06,10),`#ffd23d`,[0,.68,.05]),G(E3(.104,.104,.18,14),`#f4f1fb`,[0,.15,.05])],wrench:()=>[G(T3(.12,1.05,.07,.03),`#c9d2e6`,[0,.3,0]),G(new pd(.17,.07,6,18,4.4),`#c9d2e6`,[0,.96,0],[0,0,2.5]),G(new pd(.1,.05,6,16),`#c9d2e6`,[0,-.28,0])],clipboard:()=>[G(T3(.52,.72,.05,.03),`#7a4a26`,[.02,.26,.1],[-.2,-.3,-.05]),G(T3(.44,.6,.055,.01),`#fbf6ff`,[.02,.23,.105],[-.2,-.3,-.05]),G(T3(.2,.08,.09,.02),`#c9d2e6`,[.03,.6,.05],[-.2,-.3,-.05]),...[.4,.28,.16,.04].map((e,t)=>G(T3(.32,.03,.062,.005),t%2?`#d61f3a`:`#4f5e34`,[.02,e,.108-(e-.23)*.2],[-.2,-.3,-.05]))],crate:()=>[G(T3(.62,.42,.4,.04),`#5a6470`,[.06,.16,.16]),G(T3(.65,.09,.43,.02),`#ffc21a`,[.06,.26,.16]),...[-.17,.29].map(e=>G(T3(.07,.45,.43,.02),`#2a2f38`,[e,.16,.16])),G(T3(.12,.14,.05,.02),`#ffe9a0`,[.06,.18,.38])],plug:()=>[G(e6([[0,0,0],[.3,-.4,.1],[.1,-.75,0],[-.25,-.6,-.1]],.035),`#1a1420`),G(T3(.24,.3,.2,.06),`#1a1420`,[0,.16,.04]),...[-.06,.06].map(e=>G(E3(.022,.022,.22,8),`#e8e8f4`,[e,.4,.04])),G(o6([[.02,.36],[-.13,.04],[-.01,.06],[-.05,-.2],[.14,.14],[.02,.12]].reverse(),`#ffe14d`,[0,0,0],.04),[1.6,1.3,.3],[0,.78,.04])],banner:()=>[d6(-.8,1.15,.035,`#5a3a1e`),...[`#1a1420`,`#d61f3a`,`#ffce1f`].map((e,t)=>G(T3(.7,.18,.03,.01),e,[.36,.98-t*.18,0])),G(new Sc(.06,.2,6),`#ffd23d`,[0,1.24,0])],tray:()=>[G(E3(.42,.36,.05,26),`#d5daf0`,[.04,.12,.08]),...[[-.1,0],[.18,.12]].flatMap(([e,t])=>[G(E3(.085,.06,.26,12),`#ff9a4d`,[e,.28,t]),G(E3(.012,.012,.3,6),`#f4f4fb`,[e+.03,.44,t],[0,0,-.25])]),G(w3(.06,8,7),`#ffd23d`,[.24,.42,.12])],door:()=>[G(T3(.82,1.62,.09,.02),`#7a4a26`,[.12,0,.16],[0,.2,0]),...[.42,-.36].flatMap(e=>G(T3(.56,.58,.12,.02),`#94602f`,[.12,e,.165],[0,.2,0])),G(w3(.055,10,8),`#ffd23d`,[-.18,0,.29])]};function p6(e,t){let n=`#120d18`,r=new R(e.eye).multiplyScalar(2.6),i=[];for(let a of[-1,1]){let o=e=>a<0?e.map(([e,t])=>[-e,t]).reverse():e,s=[a*.032*t,1.9249999999999998,.212];i.push(o6(o([[0,-.028],[.02,-.062],[.11,-.05],[.155,.045],[.02,.005]]),n,s),o6(o([[.022,-.026],[.036,-.048],[.096,-.038],[.126,.018]]),r,[s[0],s[1],.22])),i.push(o6(o([[-.012,.018],[0,-.004],[.17,.072],[.165,.102]]),e.brow??n,[s[0],s[1]+.012,.224]))}let a=1.755;return e.mood===`grin`?i.push(o6([[-.075,.012],[0,-.022],[.09,.034],[.012,-.052],[-.05,-.034]].reverse(),n,[0,a,.168]),o6([[-.05,-.002],[0,-.022],[.066,.012],[.01,-.038]].reverse(),`#ffffff`,[0,a,.176])):e.mood===`smirk`?i.push(o6([[-.05,0],[.02,-.012],[.082,.03],[.022,.004]].reverse(),n,[0,a,.178])):i.push(o6([[-.055,-.014],[.055,-.014],[.04,.002],[-.04,.002]],n,[0,a,.178])),i.push(a6([0,1.89,.225],[0,-.55,.5],.09,.028,e.skin,1)),i}var m6=(e,t,n,r,i,a,o=.7)=>G(new xc(e,t,n-r,22,3,!0,i,Math.PI*2-i*2),a,[0,(n+r)/2,0],[0,0,0],[1,1,o]),h6={none:()=>[],jacket:(e,t,n)=>[m6(.33*n,.31*n,1.52,.98,.42,e,.75),G(new pd(.17,.055,7,18,4.9),e,[0,1.57,-.02],[1.35,0,2.27])],long:(e,t,n)=>[m6(.33*n,.3*n,1.52,1,.4,e,.76),m6(.3*n,.52*n,1,.22,.55,e,.85),m6(.525*n,.535*n,.27,.2,.55,t,.85),m6(.17,.27,1.78,1.5,.75,e,.95)],cape:(e,t,n)=>[m6(.3*n,.74*n,1.56,.16,1.45,e,.9),m6(.745*n,.755*n,.21,.14,1.45,t,.9),G(new pd(.2,.07,8,20),t,[0,1.56,-.02],[1.4,0,0])]},g6={},_6=e=>Promise.all(e.filter(e=>e.photo).map(async e=>{let t=new Image;try{await new Promise((n,r)=>{t.onload=n,t.onerror=r,t.src=e.photo}),g6[e.id]=t}catch{console.warn(`Fotoğraf yüklenemedi: ${e.photo} (${e.name})`)}})),v6=e=>Promise.all(Object.keys(e).filter(t=>!g6[_3(t,e)]).map(t=>{let n=new Image,r=_3(t,e);return new Promise(e=>{n.onload=()=>{g6[r]=n,e()},n.onerror=e,n.src=`friends/${r}.webp`})})),y6=`float gl=(vMapUv.x*.7+vMapUv.y*.3-fract(uT*.16)*3.+.5)/.09;diffuseColor.rgb+=(diffuseColor.rgb*.9+.12)*vec3(1.,.9,.62)*exp(-gl*gl);`,b6={value:0},x6=26;function S6(e,t){let n=Object.assign(document.createElement(`canvas`),{width:e.width+52,height:e.height+x6});return n.getContext(`2d`).drawImage(e,x6,x6),rb(n,t,.86)}var C6={},w6={},T6=new F(0,0,1);function E6(e,t){let n=t?.[Sv(e.id)],r=g6[_3(e.id,t)]?_3(e.id,t):Sv(e.id),i=g6[r],a=(i.width+52)/(i.height+x6),o=e.type?Math.min(1.1,1.3/a):Math.min(1.65,2.2/(r!==Sv(e.id)&&r3(Sv(e.id),n).frame||(e.frame??.8)),2.3/a),s=o*a;w6[r]||(w6[r]=new mc(S6(i,r===Sv(e.id)?e.color:r3(Sv(e.id),n).color)),w6[r].colorSpace=O);let c=new uo({map:w6[r],transparent:!0,alphaTest:.04,toneMapped:!1});r!==Sv(e.id)&&r3(Sv(e.id),n).tier===t3.length-1&&(c.onBeforeCompile=e=>{e.uniforms.uT=b6,e.fragmentShader=`uniform float uT;
${e.fragmentShader}`.replace(`#include <map_fragment>`,`#include <map_fragment>
${y6}`)},c.customProgramCacheKey=()=>`efsane`);let l=new z(new ud(s,o).translate(0,o/2,0),c),u=new F,d=new F,f=new F,p=new nt,m=new nt;l.onBeforeRender=(e,t,n)=>{b6.value=T4.t,l.parent.matrixWorld.decompose(u,p,f),d.setFromMatrixPosition(n.matrixWorld);let r=1-Math.min(.5,2.2*Math.max(0,n.matrixWorld.elements[9])/d.distanceTo(u));u.sub(d).multiplyScalar(r).add(d),f.multiplyScalar(r),n.getWorldQuaternion(p).multiply(m.setFromAxisAngle(T6,l.parent.rotation.z)),l.matrixWorld.compose(u,p,f)};let h=new er().add(l);for(let e of[`armL`,`armR`,`head`])h.add(h.userData[e]=new er);return h}function eb(e,t){if(e.photo&&g6[Sv(e.id)])return E6(e,t);let n=e.look,r=n.build??1,i=n.pants??`#1c1826`,a=`#0f0c16`,o=.33*r,s=S3([...[-1,1].flatMap(e=>{let t=[e*.1*r,.92,0],n=[e*.19*r,.5,e<0?.1:-.02],o=[e*.24*r,.1,e<0?.04:-.12];return[i6(t,n,.125*r,.09*r,i),G(w3(.092*r,10,8),i,n),i6(n,o,.09*r,.07*r,i),i6([o[0],.3,o[2]],o,.1*r,.085*r,a),G(T3(.15*r,.12,.3,.05),a,[o[0],.06,o[2]+.06],[0,e*.25,0])]}),G(E3(.3*r,.185*r,.52,16),n.shirt,[0,1.25,0],[0,0,0],[1,1,.66]),G(w3(.3*r,16,10),n.shirt,[0,1.49,0],[0,0,0],[1,.4,.66]),G(E3(.19*r,.2*r,.15,16),i,[0,.95,0],[0,0,0],[1,1,.75]),G(E3(.2*r,.2*r,.06,16),n.trim,[0,1.02,0],[0,0,0],[1,1,.76]),G(T3(.1,.09,.05,.015),`#ffd23d`,[0,1.02,.155*r]),G(E3(.085,.11,.2,10),n.skin,[0,1.6,0]),...h6[n.coat](n.coatColor,n.trim,r)]),c=S3([c6(n.skin,r>1.15?1.08:1),...u6[n.hair](n.hairColor)],p6(n,1));c.children.forEach(e=>e.position.y=-1.66),c.position.y=1.66,c.rotation.x=-.2;let l=n.coat===`none`||n.coat===`cape`?n.sleeve??n.skin:n.coatColor,u=(e,t)=>{let i=e<0?[-.2,-.3,-.06]:[.17,-.3,-.03],a=e<0?[-.09,-.56,.12]:[.27,-.48,.2],s=S3([G(w3(.125*r,12,10),l,[0,0,0]),i6([0,0,0],i,.1*r,.08*r,l),G(w3(.08*r,10,8),l,i),i6(i,a,.085*r,.065*r,l),i6([a[0]-(a[0]-i[0])*.25,a[1]-(a[1]-i[1])*.25,a[2]-(a[2]-i[2])*.25],a,.082*r,.082*r,n.trim),G(T3(.13*r,.13*r,.14*r,.045),n.glove??n.skin,a),...t.map(e=>e.translate(...a))]);return s.position.set(e*o,1.47,0),s},d=new er,f=u(-1,[]),p=u(1,f6[n.prop]());return d.add(s,c,f,p),d.userData={armL:f,armR:p,head:c},d}var tb={horns:()=>[-1,1].map(e=>G(e6([[e*.2,2.42,0],[e*.46,2.6,0],[e*.42,2.95,.1]],.07),`#ffffff`)).concat(G(T3(.5,.1,.1,.04),`#ffffff`,[0,2.33,.27])),bolt:()=>[G(o6([[.06,.5],[-.3,-.02],[-.05,0],[-.14,-.4],[.3,.14],[.04,.12]],`#ffffff`,[0,0,0],.08),`#ffffff`,[0,3.05,0]),...[-1,1].map(e=>G(new pd(.3,.04,6,24),`#ffffff`,[e*.74,2.15,0],[1.57,0,0]))],clock:()=>[G(new pd(.5,.055,8,36),`#ffffff`,[0,2.4,-.18]),G(new pd(.66,.025,6,40),`#ffffff`,[0,2.4,-.18]),...t6(12,e=>G(T3(.05,.17,.05,.01),`#ffffff`,[Math.cos(e)*.58,2.4+Math.sin(e)*.58,-.18],[0,0,e-1.57]))]};function nb(e,t){let n={uColor:{value:new R(e.color)},uAlpha:{value:1},uTime:t},r=e=>new Cd({uniforms:n,transparent:!0,vertexColors:!0,side:2,defines:e?{TAIL:1}:{},vertexShader:`varying vec3 vN,vV,vL;varying vec3 vC;void main(){vC=color;vL=position;vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
vec4 m=modelViewMatrix*p;vN=normalize(normalMatrix*n);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`
    uniform vec3 uColor;uniform float uAlpha,uTime;varying vec3 vN,vV,vL,vC;${y4}
    void main(){
      float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),1.8);
      float fade=1.;
      #ifdef TAIL
      fade=smoothstep(-.1,.75,vL.y);
      #endif
      float key=smoothstep(.1,.16,dot(normalize(vN),normalize(vec3(-.4,.7,.6))));
      vec3 c=vC*uColor*(.08+.5*key)+uColor*f*2.5;
      c+=uColor*smoothstep(.62,.8,fbm(vL.xy*3.-vec2(0.,uTime*1.6)))*.6;
      gl_FragColor=vec4(c,uAlpha*(.8+.2*f)*fade);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),i=`#7d6bb0`,a=`#ffffff`,o=r(!1),s=()=>[G(T3(.38,.36,.4,.1),a),...[-.13,-.04,.05,.14].map(e=>G(T3(.085,.13,.12,.03),i,[e,.08,.2]))];if(g6[e.as]){let t=g6[e.as],r=(t.width+52)/(t.height+x6),i=Math.min(2,2.9/r),a=C6[e.as+e.color]??=Object.assign(new mc(S6(t,e.color,!0)),{colorSpace:O}),c=new z(new ud(i*r,i).translate(0,.6+i/2,0),new Cd({uniforms:{...n,uMap:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform sampler2D uMap;uniform vec3 uColor;uniform float uAlpha,uTime;varying vec2 vUv;${y4}
      void main(){
        vec4 t=texture2D(uMap,vUv);
        vec3 c=mix(t.rgb,uColor*dot(t.rgb,vec3(.3,.59,.11))*2.4,.6);
        c+=uColor*smoothstep(.55,.8,fbm(vUv*vec2(${(5*r).toFixed(2)},5.)-vec2(0.,uTime*1.2)))*.45;
        gl_FragColor=vec4(c,t.a*uAlpha*.92*smoothstep(0.,.09,vUv.x)*smoothstep(1.,.91,vUv.x));
        #include <colorspace_fragment>
      }`})),l=new er,u=new er,d=new F,f=new F,p=new nt,m=new nt;c.onBeforeRender=(e,t,n)=>{c.parent.matrixWorld.decompose(d,p,f),n.getWorldQuaternion(p).multiply(m.setFromAxisAngle(T6,(l.rotation.x-u.rotation.x)*.06)),c.matrixWorld.compose(d,p,f)},c.frustumCulled=!1;let h=new er().add(c,l,u);return h.userData={armL:l,armR:u,mat:o,u:n,fistGeo:v3(s()),rest:{pos:[.78,.35,-.55],scale:.75}},h}if(e.as){let t=eb({...V[e.as],photo:null}),i=r(!0),{armL:a,armR:c}=t.userData;for(let e of t.children)e.remove(e.children[1]),e.children[0].material=e===t.children[0]?i:o,e.children[0].castShadow=!1;return t.userData={armL:a,armR:c,mat:o,u:n,fistGeo:v3(s())},t}let c=new z(v3([G(w3(.62,22,16),i,[0,1.55,0],[0,0,0],[1.05,.78,.66]),G(w3(.3,14,10),a,[-.27,1.65,.27],[0,0,0],[1,.75,.6]),G(w3(.3,14,10),a,[.27,1.65,.27],[0,0,0],[1,.75,.6]),G(E3(.42,.26,.6,18),i,[0,1.05,0],[0,0,0],[1,1,.75]),G(new pd(.3,.07,8,22),a,[0,.82,0],[1.57,0,0],[1,.8,1]),G(e6([[0,.85,0],[.12,.5,-.05],[-.1,.2,-.12],[.05,-.1,-.2]],.24),i),G(E3(.16,.2,.25),i,[0,2.05,0]),G(new yc(.27,.18,6,16),a,[0,2.32,.02]),G(T3(.42,.09,.12,.03),`#1a1030`,[0,2.36,.24]),...[-1,1].flatMap(e=>[G(w3(.3,14,10),a,[e*.74,1.8,0]),G(new Sc(.12,.4,6),a,[e*.88,2.08,0],[0,0,-e*.5])]),...tb[e.crest]()]),r(!0)),l=e=>{let t=new z(v3([G(e6([[0,0,0],[e*.18,-.35,.05],[e*.05,-.72,.35]],.15),i),G(E3(.21,.17,.3),a,[e*.1,-.58,.24],[-.8,0,0]),...s().map(t=>t.translate(e*.03,-.8,.48))]),o);return t.position.set(e*.76,1.78,0),t},u=new er,d=l(-1),f=l(1);return u.add(c,d,f),u.userData={armL:d,armR:f,mat:o,u:n,fistGeo:v3(s())},u}function rb(e,t,n=.7){let r=e.width,i=e.height,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`);o.shadowColor=t,o.shadowBlur=r*.045,o.drawImage(e,0,0),o.shadowBlur=0,o.globalCompositeOperation=`source-atop`,o.globalAlpha=.07,o.fillStyle=t,o.fillRect(0,0,r,i),o.globalAlpha=.07,o.fillStyle=`#05030c`;for(let e=0;e<i;e+=6)o.fillRect(0,e,r,2);o.globalAlpha=1,o.globalCompositeOperation=`destination-in`;let s=o.createLinearGradient(0,i*n,0,i);return s.addColorStop(0,`#000`),s.addColorStop(1,`transparent`),o.fillStyle=s,o.fillRect(0,0,r,i),a}var ib=!!history.state?.team,ab=ib?6:4,ob=ab/2,sb=Array.from({length:ab},(e,t)=>t),cb=10.7,lb=ib?4.5:4.7,ub=(ob-1)*lb+(ib?2.4:1.9),db=ib?ub+3.6:cb,fb=db/cb,pb=sb.map(e=>e===0?-ub:e===ab-1?ub:(e+.5-ob)*lb),mb=[ub+1.6,6.2],hb=ib?2.8:cb,gb=db-hb,_b=cb-hb,vb=(e,t)=>{let n=Math.abs(e)-gb,r=Math.abs(t)-_b;return hb-Math.hypot(Math.max(n,0),Math.max(r,0))-Math.min(Math.max(n,r),0)},yb=`float inset(vec2 p){vec2 q=abs(p)-vec2(${gb.toFixed(4)},${_b.toFixed(4)});return ${hb.toFixed(4)}-length(max(q,0.))-min(max(q.x,q.y),0.);}`,bb=e=>_b+Math.sqrt(Math.max(hb*hb-Math.max(Math.abs(e)-gb,0)**2,0)),xb=e=>.19*Math.sin(e*1.15+.8)+.09*Math.sin(e*2.6+2)+.035*Math.sin(e*5.3),Sb=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},Cb=e=>e*e*(3-2*e),wb=e=>Math.min(1,Math.max(0,e));function Tb(e,t){let n=Math.floor(e),r=Math.floor(t),i=Cb(e-n),a=Cb(t-r);return(Sb(n,r)*(1-i)+Sb(n+1,r)*i)*(1-a)+(Sb(n,r+1)*(1-i)+Sb(n+1,r+1)*i)*a}var Eb=(e,t)=>Tb(e,t)*.52+Tb(e*2.03+9,t*2.03+4)*.27+Tb(e*4.1+3,t*4.1+8)*.14+Tb(e*8.3,t*8.3)*.07,e8=(e,t)=>{let n=(e,t)=>1-Math.abs(Tb(e,t)*2-1);return n(e,t)**2*.62+n(e*2.1+5,t*2.1)**2*.26+n(e*4.3,t*4.3+7)*.12},t8=[(e,t)=>.12+1.25*Math.max(0,Eb(e*.55,t*.55)-.22),(e,t)=>{let n=Cb(wb((Eb(e*.6+40,t*.6+3)-.47)*9));return .12+.28*(1-Math.abs(Math.sin(t*1.5+Eb(e*.7,t*.7)*5)))+.75*n},(e,t)=>.03+.3*Math.max(0,Eb(e*.9+20,t*.9)-.42),(e,t)=>.1+2.5*e8(e*.42+2.6,t*.42+1.2)**1.7,(e,t)=>.12+1.1*Math.max(0,Eb(e*.5+60,t*.5+11)-.25),(e,t)=>.06+1.5*e8(e*.5+21,t*.5+4)**1.8];function n8(e,t){let n=Cb(wb(Math.hypot(Math.max(Math.abs(e)-mb[0],0),Math.max(Math.abs(t)-mb[1],0))/1.9));if(!n)return 0;let r=Math.min(ab-.51,Math.max(-.49,e/lb+ob-.5)),i=Math.max(0,Math.floor(r)),a=Math.min(ab-1,i+1),o=Cb(wb((r-i-.5)*2.4+.5)),s=t8[_v(ab,i)](e,t)*(1-o)+t8[_v(ab,a)](e,t)*o;return n*(t>0?1-.65*wb(t/5):1)*s*Cb(wb(vb(e,t)/1.5))}function r8(e,t){let n=e===0?-db:(e-ob)*lb,r=e===ab-1?db:(e+1-ob)*lb,i=Math.round((r-n)/t),a=Math.round(cb*2/t),o=[],s=[],c=[],l=.04;for(let t=0;t<=i;t++){let u=t/i,d=n+(r-n)*u,f=(e===0?u:1)*(e===ab-1?1-u:1);for(let e=0;e<=a;e++){let n=2*e/a-1,r=d-f*xb(n*bb(d)),u=n*bb(r),p=new F(n8(r-l,u)-n8(r+l,u),2*l,n8(r,u-l)-n8(r,u+l)).normalize();if(o.push(r,n8(r,u),u),s.push(p.x,p.y,p.z),t<i&&e<a){let n=t*(a+1)+e,r=n+a+1;c.push(n,n+1,r,r,n+1,r+1)}}}let u=new aa;return u.setAttribute(`position`,new vi(o,3)),u.setAttribute(`normal`,new vi(s,3)),u.setIndex(c),u}var i8=`
vec3 land(vec2 p){
  float ln=clamp(floor((p.x+wob(p))/${lb.toFixed(2)}+${ob}.),0.,${ab-1}.),id=${ib?`ln<1.5?ln:ln<3.5?ln+2.:ln-2.`:`ln`},h=vW.y,cliff=smoothstep(.12,.34,1.-normalize(vN).y);
  float a=fbm(p*.62+id*13.),b=fbm(p*3.3+id*5.);
  if(id<.5){ // çayır: otlak, koruluk gölgesi, ekili tarlalar
    vec3 c=mix(hex(78.,112.,46.),hex(146.,160.,78.),smoothstep(.3,.68,a));
    vec2 q=rot(.35)*p*.95,i=floor(q),f=abs(fract(q)-.5);float r=h21(i+3.);
    float farm=step(.62,r)*smoothstep(.47,.44,max(f.x,f.y));
    vec3 crop=mix(hex(176.,160.,84.),hex(98.,128.,52.),step(.8,r))*(.86+.14*sin((r>.75?q.x:q.y)*52.));
    c=mix(c,crop,farm*.75);
    c=mix(c,hex(54.,82.,38.),smoothstep(.5,.72,b)*.5*(1.-farm));
    bump=b*.07+farm*.01;
    return mix(c,hex(120.,112.,96.)*(.7+.6*b),cliff);
  }
  if(id<1.5){ // çöl: rüzgâr izleri, katmanlı kaya
    float w=sin(p.y*15.+a*22.+p.x*2.5);
    vec3 c=mix(hex(204.,150.,86.),hex(236.,194.,128.),smoothstep(.25,.7,a))*(.93+.1*b);
    c*=1.+.055*w;bump=w*.012+b*.03;
    vec3 rock=mix(hex(158.,88.,52.),hex(212.,142.,88.),.5+.5*sin(h*34.+b*3.));
    return mix(c,rock,cliff);
  }
  if(id<2.5){ // bataklık: yosunlu çamur ve durgun su
    vec3 c=mix(hex(50.,58.,36.),hex(98.,104.,56.),smoothstep(.3,.7,b));
    c=mix(c,hex(74.,92.,44.),smoothstep(.45,.6,a)*.5);
    float w=fbm(p*.62+30.)-h*1.4;wet=smoothstep(.525,.545,w);
    bump=b*.08*(1.-wet);
    c=mix(c,hex(34.,40.,26.),smoothstep(.49,.53,w)*.7); // ıslak kıyı
    return mix(c,hex(30.,70.,68.),wet);
  }
  if(id>3.5&&id<4.5){ // kızıl orman: toprak yol, dökülmüş yapraklar
    vec3 c=mix(hex(74.,60.,36.),hex(122.,96.,54.),smoothstep(.3,.7,a));
    c=mix(c,hex(82.,88.,42.),smoothstep(.5,.72,b)*.5);
    vec2 q=p*5.5;float cov=smoothstep(.36,.66,fbm(p*.9+21.));
    for(int i=0;i<2;i++){vec2 n=floor(q),o=(vec2(h21(n+4.),h21(n+9.))-.5)*.5;float r=h21(n+1.);vec2 f=rot(r*6.)*(fract(q)-.5-o);
      float lf=smoothstep(.3,.22,length(f*vec2(1.,1.9)))*step(r,.35+.6*cov);
      c=mix(c,mix(hex(168.,58.,26.),hex(224.,140.,48.),h21(n+17.))*(.75+.4*b),lf*.85);bump+=lf*.012;q=rot(1.1)*q*1.27+7.;}
    bump+=b*.06;
    return mix(c,hex(112.,98.,84.)*(.7+.6*b),cliff);
  }
  if(id>4.5){ // kül vadisi: kararmış bazalt levhalar, aralarında kor
    vec2 q=p*.8+rot(.6)*vec2(b,a)*.5,n=floor(q),f=fract(q);float d1=9.,d2=9.;
    for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=vec2(h21(n+g+5.),h21(n+g+57.));
      float d=length(g+o-f);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}
    float w=d2-d1,hot=smoothstep(.42,.62,fbm(p*.5+70.));
    vec3 c=mix(hex(44.,40.,44.),hex(86.,78.,78.),smoothstep(.25,.75,a*.5+b*.5));
    c=mix(c,hex(118.,108.,104.),smoothstep(.55,.75,fbm(p*1.4+33.))*.5); // kül birikintisi
    c*=.7+.3*smoothstep(.0,.12,w);
    c=mix(c,mix(hex(190.,52.,14.),hex(255.,170.,60.),smoothstep(.05,.0,w)),smoothstep(.09,.02,w)*hot);
    bump=b*.07+smoothstep(.0,.14,w)*.07;
    return mix(c,hex(62.,54.,56.)*(.7+.7*b),cliff*.8);
  }
  // buzul: çatlaklı buz, üstünde kar, yamaçlarda çıplak kaya
  vec2 q=p*.9,n=floor(q),f=fract(q);float d1=9.,d2=9.;
  for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=vec2(h21(n+g),h21(n+g+31.));
    float d=length(g+o-f);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}
  float crack=smoothstep(.05,.0,d2-d1);
  vec3 ice=mix(hex(108.,158.,188.),hex(170.,206.,222.),b)+crack*.16;
  float snow=clamp(smoothstep(.4,.6,a+b*.25)+smoothstep(.05,.3,h),0.,1.);
  bump=b*.06*snow-crack*.03*(1.-snow);
  vec3 c=mix(ice,hex(218.,226.,234.)*(.9+.12*b),snow);
  return mix(c,mix(hex(82.,92.,110.),hex(130.,138.,152.),b),smoothstep(.25,.5,1.-normalize(vN).y+b*.12-.06)*step(.12,h));
}
`,a8=`
float wob(vec2 p){return .19*sin(p.y*1.15+.8)+.09*sin(p.y*2.6+2.)+.035*sin(p.y*5.3);}
vec4 ink(vec2 p){
  float c=vW.y*7.,line=smoothstep(1.3,.4,abs(fract(c+.5)-.5)/max(fwidth(c),.0001))*step(.35,c)*.22;
  float x=p.x+wob(p),bx=abs(x-clamp(floor(x/${lb.toFixed(2)}+.5),-${ob-1}.,${ob-1}.)*${lb.toFixed(2)});
  float dash=smoothstep(.0,.06,abs(fract(p.y/.62)-.5)-.17);
  float edge=smoothstep(.034,.018,bx)*dash;
  float y=p.y+(vn(vec2(p.x*.9,3.))-.5)*.2,front=smoothstep(.045,.025,abs(y));
  float k=p.x/1.05,dir=mod(floor(k),2.)*2.-1.,ty=y*dir; // askerî haritalardaki cephe dişleri
  front=max(front,step(0.,ty)*smoothstep(0.,.03,(.21-ty)*.75-abs(fract(k)-.5)*1.05));
  return vec4(line,edge,front,smoothstep(.09,.03,bx));
}
`;async function o8(e){let t=e.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();do await new Promise(e=>setTimeout(e,15));while(t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED);t.deleteSync(n)}async function s8(e,t,n,r,i,a={},s=1){let c=Math.min(2048,e.capabilities.maxTextureSize),l=new bt(c,c,{count:2,generateMipmaps:!0,minFilter:o,anisotropy:Math.min(4,e.capabilities.getMaxAnisotropy())}),u=new Cd({glslVersion:`300 es`,side:2,uniforms:{uTime:{value:0},...a},vertexShader:`out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=vec4(position.x/${(n*s).toFixed(4)},-position.z/${n.toFixed(2)},-position.y*.02,1.);}`,fragmentShader:`uniform float uTime;in vec3 vW,vN;layout(location=0) out vec4 oC;layout(location=1) out vec4 oN;${y4}float bump=0.,wet=0.;${r}
      void main(){
        vec3 c;${i}
        vec3 n=normalize(vN),sx=dFdx(vW),sy=dFdy(vW),r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);
        n=normalize(abs(det)*n-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));
        oC=vec4(sqrt(clamp(c,0.,1.)),wet);oN=vec4(n*.5+.5,1.);
      }`}),d=new cr;for(let e of t){let t=new z(e,u);t.frustumCulled=!1,d.add(t)}let f=e.shadowMap.needsUpdate,p=new op;return e.setRenderTarget(l),e.compile(d,p),e.setRenderTarget(null),await o8(e),e.setRenderTarget(l),e.render(d,p),e.setRenderTarget(null),e.shadowMap.needsUpdate=f,u.dispose(),l.textures}async function c8(e,t){let n=1024,r=Object.assign(document.createElement(`canvas`),{width:n,height:n}),i=r.getContext(`2d`),a=n/2/cb;i.fillRect(0,0,n,n),i.setTransform(1/fb,0,0,1,n/2,n/2);for(let[e,t,n]of vx){let r=e*a,o=t*a,s=(n*1.35+.07)*a,c=i.createRadialGradient(r,o,0,r,o,s);c.addColorStop(0,`rgba(255,255,255,.75)`),c.addColorStop(.55,`rgba(255,255,255,.5)`),c.addColorStop(1,`rgba(255,255,255,0)`),i.fillStyle=c,i.fillRect(r-s,o-s,2*s,2*s)}let o=new mc(r),s=await s8(e,t,cb,a8+i8+`uniform sampler2D tFoot;`,`
  c=land(vW.xz);c*=1.-.46*smoothstep(.32,.85,dot(c,vec3(.33))); // kum ve buz göz almasın
  c*=1.-texture(tFoot,vec2(.5)+vec2(vW.x/${fb.toFixed(5)},-vW.z)/${(cb*2).toFixed(2)}).r*vec3(.62,.58,.5);
  vec4 k=ink(vW.xz);
  c=mix(c,hex(58.,40.,24.),max(k.x,k.w*.5));
  c=mix(c,hex(246.,232.,198.),max(k.y*.75,k.z*.8));`,{tFoot:{value:o}},fb);return o.dispose(),s}var l8=23,u8=()=>(l8=l8*16807%0x7fffffff)/0x7fffffff,d8=(e,t)=>e+u8()*(t-e),f8=e=>e[Math.floor(u8()*e.length)],p8=(e,t,n,r=12)=>new xc(e,t,n,r),m8=(e,t,n)=>new vc(e,t,n);function K(e,t,n,r,i,a){e.computeBoundingBox();let{min:o,max:s}=e.boundingBox,c=e.index?e.toNonIndexed():e,l=c.attributes.position,u=Array.from({length:l.count},(e,t)=>(l.getY(t)-o.y)/(s.y-o.y||1)),d=G(c,`#fff`,r,i,a),f=new R(t),p=new R(n),m=new R;return u.forEach((e,t)=>m.lerpColors(f,p,e).toArray(d.attributes.color.array,t*3)),d}function h8(e,t,n=3){let r=e.attributes.position,i=new F,a=u8()*50;for(let e=0;e<r.count;e++)i.fromBufferAttribute(r,e),i.multiplyScalar(1+(Tb(i.x*n+a,i.y*n+i.z*n*1.7+a)-.5)*t),r.setXYZ(e,i.x,i.y,i.z);return e.computeVertexNormals(),e}var g8=e=>h8(h8(new fd(e,15,11),.5,2.6/e),.3,8/e);function _8(e,t){let n=new Sc(e,t,16,3,!0),r=n.attributes.position,i=u8()*9;for(let e=0;e<r.count;e++){let n=.5-r.getY(e)/t,a=Math.atan2(r.getZ(e),r.getX(e)),o=1+n*(.2*Math.cos(a*8)+.25*(Tb(Math.cos(a)*2+i,Math.sin(a)*2+i)-.5));r.setXYZ(e,r.getX(e)*o,r.getY(e)-n*n*.12*t*Math.cos(a*8),r.getZ(e)*o)}return n.computeVertexNormals(),n}var v8=e=>()=>{let t=d8(.3,.46),[n,r]=f8(e);return[K(p8(.022,.035,t*.6,6),`#4a3526`,`#6d4f38`,[0,t*.25,0]),K(g8(t*.42),n,r,[0,t*.72,0],[0,u8()*6,0],[1,.95,1]),K(g8(t*.27),n,r,[t*.26,t*.56,t*.1])]},y8=v8([[`#2c4a22`,`#7c9a44`],[`#30502a`,`#8ba850`],[`#3a5524`,`#a0a94e`]]),b8=v8([[`#6a1f16`,`#d8562c`],[`#7a3414`,`#ec8c34`],[`#6e4a14`,`#e8b444`],[`#5c1a1c`,`#c23e2e`]]),x8=e=>()=>{let t=d8(.42,.72),n=e?[`#2f4a4c`,`#dfeaf0`]:[`#1f3a26`,`#4f7a42`];return[K(p8(.02,.035,t*.3,6),`#3f2f26`,`#5c4636`,[0,t*.12,0]),...[[.3,.28,.36],[.48,.23,.34],[.66,.17,.32],[.84,.1,.32]].map(([e,r,i])=>K(_8(t*r,t*i),n[0],n[1],[0,t*e,0],[0,u8()*6,0]))]},S8=()=>{let e=d8(.24,.4),t=[`#35603c`,`#7fa862`];return[K(new yc(e*.12,e*.8,4,9),...t,[0,e*.5,0]),K(new yc(e*.075,e*.3,4,8),...t,[e*.27,e*.68,0]),K(new yc(e*.07,e*.16,4,8),...t,[e*.14,e*.52,0],[0,0,1.57]),K(new yc(e*.07,e*.2,4,8),...t,[-e*.24,e*.52,0]),K(new yc(e*.065,e*.1,4,8),...t,[-e*.12,e*.4,0],[0,0,1.57])]},C8=()=>{let e=d8(.45,.65);return[K(new md(new sl([[0,0,0],[.04,e*.5,0],[.13,e,0]].map(e=>new F(...e))),8,.022,7),`#5a4028`,`#947048`),...Array.from({length:7},(t,n)=>{let r=n*.9;return K(new fd(.17,8,5),`#3f6a30`,`#86a84c`,[.13+Math.cos(r)*.13,e-.02,Math.sin(r)*.13],[0,-r,-.45],[1,.12,.28])})]},w8=(e,t)=>()=>{let n=d8(.05,.13);return[K(h8(new fd(n,16,12),.7,2/n),e,t,[0,n*.35,0],[0,u8()*6,0],[1.2,.75,1])]},T8=()=>Array.from({length:5},()=>{let e=d8(.16,.34);return K(p8(.005,.011,e,5),`#4c5a2c`,`#a3a45c`,[d8(-.07,.07),e/2,d8(-.07,.07)],[d8(-.2,.2),0,d8(-.2,.2)])}),E8=(e,t)=>new md(new sl(e.map(e=>new F(...e))),9,t,7),ex=()=>{let e=[`#2c2426`,`#6b5a52`];return[K(E8([[0,0,0],[.03,.2,0],[-.04,.4,.02],[.05,.64,0]],.03),...e),K(E8([[-.02,.32,0],[-.16,.42,.03],[-.2,.6,0]],.016),...e),K(E8([[0,.22,0],[.15,.32,.03],[.22,.5,.02]],.015),...e),K(E8([[.02,.52,0],[.14,.62,-.05],[.13,.76,-.04]],.012),...e)]},tx=()=>{let e=d8(.7,1.25);return[K(p8(.02*e,.032*e,.16*e,8),`#9c9078`,`#ddd2b8`,[0,.07*e,0]),K(new fd(.095*e,14,8,0,6.3,0,1.7),`#7c2f58`,`#c4648f`,[0,.13*e,0],[0,0,.12],[1,.8,1])]},nx=()=>Array.from({length:4},()=>{let e=d8(.16,.5);return K(new Sc(e*.16,e,6),`#5f9cc0`,`#e8f6fc`,[d8(-.13,.13),e*.42,d8(-.1,.1)],[d8(-.35,.35),u8()*3,d8(-.35,.35)])}),rx=[`#756e66`,`#b9b0a2`],ix=[`#6d2c22`,`#a9503a`],ax=(e,t,n,r,i=ix)=>[K(p8(r,r*1.12,n,16),...rx,[e,n/2,t]),K(p8(r*1.22,r*1.05,.07,16),...rx,[e,n,t]),K(new Sc(r*1.35,r*2.6,16),...i,[e,n+r*1.3,t])],ox=()=>[K(m8(.9,.34,.7),...rx,[0,.17,0]),...Array.from({length:7},(e,t)=>[-.35,.35].map(e=>K(m8(.07,.07,.05),...rx,[-.39+t*.13,.37,e]))).flat(),K(m8(.36,.78,.34),...rx,[.05,.39,-.05]),K(new Sc(.31,.34,4),...ix,[.05,.95,-.05],[0,Math.PI/4,0]),K(m8(.15,.2,.03),`#2a1c14`,`#4a3324`,[0,.1,.355]),...ax(-.45,.35,.52,.1),...ax(.45,.35,.52,.1),...ax(-.45,-.35,.62,.11),...ax(.45,-.35,.58,.11),K(p8(.007,.007,.34,5),`#4a3324`,`#6a4a34`,[.05,1.26,-.05]),K(m8(.17,.1,.012),`#c08a2c`,`#ecc05c`,[.14,1.37,-.05])],sx=()=>{let e=d8(.8,1.15);return[K(m8(.2*e,.13*e,.15*e),`#a0907a`,`#e4d8c0`,[0,.065*e,0]),K(p8(.001,.125*e,.11*e,4),...ix,[0,.18*e,0],[0,Math.PI/4,0],[1.25,1,.95])]},cx=e=>()=>[K(new Sc(.62*e,.72*e,4,9),`#a87444`,`#eccb90`,[0,.35*e,0],[0,Math.PI/4+.2,0]),...[.12,.27,.42,.56].map(t=>K(new Sc((.64-t*.86)*e,.03,4),`#8d5f38`,`#c99a62`,[0,t*e,0],[0,Math.PI/4+.2,0]))],lx=()=>{let e=f8([[`#7a3a2c`,`#c87a4c`],[`#8a7a5c`,`#e6d4a8`]]);return[K(new Sc(.15,.19,9),...e,[0,.09,0]),K(p8(.006,.006,.1,5),`#4a3324`,`#6a4a34`,[0,.22,0])]},ux=()=>[...[-.13,.13].flatMap(e=>[-.1,.1].map(t=>K(p8(.013,.016,.26,6),`#2e241c`,`#5c4836`,[e,.13,t]))),K(m8(.36,.03,.3),`#3f3226`,`#6b5540`,[0,.26,0]),K(m8(.26,.19,.21),`#4c3c2c`,`#85694c`,[0,.37,0]),K(p8(.001,.25,.22,4),`#3f4226`,`#8a8650`,[0,.57,0],[0,Math.PI/4,0],[1.1,1,.95]),K(m8(.06,.08,.01),`#ffb24a`,`#ffdf90`,[0,.36,.111])],dx=()=>[0,1.1,2.3,3.6,5].flatMap((e,t)=>[K(h8(m8(.1,t===2?.2:.36,.07),.25,9),`#474a42`,`#8f9280`,[Math.cos(e)*.3,t===2?.1:.18,Math.sin(e)*.3],[t===3?.3:0,-e,0])]),fx=()=>[K(p8(.2,.25,.8,18),`#5f7486`,`#c4d6e2`,[0,.4,0]),K(p8(.26,.21,.09,18),`#8fa8ba`,`#e6f0f6`,[0,.82,0]),K(new Sc(.25,.5,18),`#33597c`,`#9cc6e0`,[0,1.1,0]),K(m8(.5,.26,.36),`#5f7486`,`#c4d6e2`,[.28,.13,.06]),...ax(.52,.16,.42,.085,[`#33597c`,`#9cc6e0`]),...[0,2.1,4.2].map(e=>K(m8(.04,.09,.02),`#ffb24a`,`#ffdf90`,[Math.sin(e+.5)*.215,.55,Math.cos(e+.5)*.215],[0,e+.5,0]))],px=()=>{let e=new ld([[.98,0],[.74,.2],[.5,.52],[.33,.86],[.25,1.02],[.17,.98],[.14,.86],[0,.84]].reverse().map(([e,t])=>new P(e,t)),48),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=Math.atan2(t.getZ(e),t.getX(e)),r=1+.09*Math.sin(n*9+t.getY(e)*3)*(1-t.getY(e)*.6)+.12*(Tb(Math.cos(n)*2+5,Math.sin(n)*2+t.getY(e)*3)-.5);t.setX(e,t.getX(e)*r),t.setZ(e,t.getZ(e)*r)}e.computeVertexNormals();let n=(e,t)=>new md(new sl([[.2,1],[.32,.88],[.5,.55],[.72,.24],[t,.03]].map(([t,n],r)=>new F(Math.cos(e+Math.sin(r*1.7)*.13)*t,n,Math.sin(e+Math.sin(r*1.7)*.13)*t))),22,.035,7);return[K(e,`#2b2629`,`#7c6c68`),K(p8(.17,.17,.02,20),`#ff8a2a`,`#ffd070`,[0,.92,0]),...[1.2,2.3,4.6].map((e,t)=>K(n(e,.95+t*.08),`#e2480f`,`#ffc050`))]},mx=()=>Array.from({length:4},()=>{let e=d8(.14,.42);return K(new Sc(e*.2,e,5),`#1c181f`,`#7a6f84`,[d8(-.13,.13),e*.42,d8(-.1,.1)],[d8(-.35,.35),u8()*3,d8(-.35,.35)])}),hx=[{one:[[ox,-9.35,-3.7,1.15,.5],[sx,-8.95,1.1,1.1,.3],[sx,-9.22,1.45,1.1,1.2],[sx,-8.84,1.7,1,2.2],[sx,-9.28,.8,1.05,.9],[sx,-9.05,2.1,1.1,0]],many:[[[y8,y8,x8()],-6.4,-8,1.6,1.3,46],[[y8,x8()],-9.42,-1.4,.9,.9,20],[[y8],-9.55,4,.8,1.6,22],[[y8],-6.6,8,1.6,.9,18],[[y8],-4.9,0,.12,.5,4],[[y8],-8.2,3.2,.12,1.6,6],[[y8],-8.2,-3.2,.12,1.4,6]]},{one:[[cx(1.1),-3.36,-8,1,0],[cx(.7),-1.81,-7.6,1,.1],[lx,-.94,-8.4,1.2,0],[lx,-.6,-8,1,0],[lx,-1.28,-7.95,1,0],[C8,-.81,7.7,1,0],[C8,-.47,8.2,1.1,2],[C8,-1.21,8.4,.9,4]],many:[[[S8,S8,w8(`#7a4a2c`,`#d09a62`)],-2.55,-7.2,1.4,.6,9],[[w8(`#7a4a2c`,`#d09a62`),S8],-4.5,2.6,.12,1.4,6],[[w8(`#7a4a2c`,`#d09a62`)],-4.5,-4.2,.12,.8,5],[[S8],-1.88,7.7,1,.7,6]]},{one:[[ux,1.54,-7.8,1.25,.2],[dx,3.49,-8.2,1.1,0],[ex,.81,-7.4,1.1,0],[ex,2.55,-7.2,.95,2],[ex,.67,-8.7,1.2,4],[ex,4.03,-7.1,.9,1],[ex,.94,7.6,1,0]],many:[[[T8,T8,tx],2.42,-7.6,1.4,.9,26],[[T8,tx],.16,-4,.1,1.2,7],[[T8],.16,2.6,.1,1.4,7],[[T8,tx],2.28,7.6,1.4,.8,16]]},{one:[[fx,8.95,-1.1,1.1,-.5]],many:[[[x8(!0)],6.1,-7.3,1.2,.7,20],[[x8(!0)],8.61,1.6,.5,1.2,14],[[x8(!0)],8.57,-3.6,.4,1.4,12],[[nx],4.85,-4,.1,1.3,5],[[nx,w8(`#7f94a6`,`#dfeaf2`)],4.85,2.8,.1,1.5,6],[[x8(!0)],6.6,7.8,1.6,.8,14],[[nx],8.2,4,.12,1.2,4]]},{one:[[ux,-1.3,-8.3,1.15,.4],[dx,-3.4,-8.6,1.1,.5],[sx,-2.9,8.1,1.1,.4],[sx,-2.35,8.45,1,1.5]],many:[[[b8],-2.25,-8.1,1.9,1.1,40],[[b8],-2.25,8.3,1.9,.8,24],[[b8,b8,tx],-4.35,3,.1,1.5,7],[[b8],-4.35,-3.4,.1,1.5,7]]},{one:[[px,2.5,-8.5,1.35,.3],[ex,1,-7.6,1,0],[ex,4,-7.5,1.1,2],[ex,1.2,8,.9,1]],many:[[[mx,w8(`#2a2629`,`#7d7076`)],2.25,-7.7,1.8,.9,16],[[mx,w8(`#2a2629`,`#7d7076`)],2.25,8,1.8,.8,14],[[w8(`#2a2629`,`#7d7076`),mx],.15,3,.1,1.5,6],[[mx],.15,-3.6,.1,1.4,5]]}],gx=e=>{let t=_v(ab,e);return t>3?0:pb[e]-[-6.6,-2.35,2.35,6.6][t]},_x=[-1,1].flatMap(e=>sb.map(t=>[pb[t]+1.34,e*3.2])),vx=[];function yx(e){let t=[],n=(e,n,r,i,a)=>{if(vb(n,r)<.45||_x.some(([e,t])=>Math.hypot(n-e,r-t)<1.05)||pb.some(e=>[1.65,4.75].some(t=>Math.hypot(n-e,Math.abs(r)-t)<1.4)))return;let o=new Ct().compose(new F(n,n8(n,r)-.02,r),new nt().setFromAxisAngle(new F(0,1,0),a),new F(i,i,i)),s=e().map(e=>e.applyMatrix4(o)),c=new Cr;for(let e of s)e.computeBoundingBox(),c.union(e.boundingBox);vx.push([n,r,Math.max(c.max.x-c.min.x,c.max.z-c.min.z)*.5]),t.push(...s)},r=hx[_v(ab,e)],i=gx(e);for(let[e,t,...a]of r.one)n(e,t+i,...a);for(let[e,t,a,o,s,c]of r.many)for(let r=0;r<c;r++)n(f8(e),t+i+d8(-o,o),a+d8(-s,s),d8(.85,1.2),u8()*6.3);return t}function bx(e,t,n,r,i,a=``){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vN,vL;uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vL=position;`+a).replace(`#include <project_vertex>`,`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;vN=mat3(modelMatrix)*objectNormal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vN,vL;
`+n).replace(`#include <color_fragment>`,`#include <color_fragment>
`+r).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+i)},e.customProgramCacheKey=()=>n+r+i+a,e}var xx=db-cb,Sx=(gb+_b+hb*Math.PI/2)/(Math.PI/2),Cx=`float around(vec2 p){vec2 q=abs(p)-vec2(${gb.toFixed(4)},${_b.toFixed(4)});
    float s=q.x<0.&&q.y>q.x?q.x+${gb.toFixed(4)}:q.y<0.?${(gb+hb*Math.PI/2).toFixed(4)}-q.y:${gb.toFixed(4)}+${hb.toFixed(4)}*atan(q.x,q.y);
    float a=s/${Sx.toFixed(4)};return sign(p.x+1e-6)*(p.y<0.?a:3.14159-a);}`,wx=e=>{let t=e.attributes.position,n=e=>Math.abs(e)<1e-4?0:Math.sign(e);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getZ(e),a=Math.hypot(r,i),o=Math.min(1,a/cb),s=(a-(cb-hb)*o)/a;t.setX(e,n(r)*gb*o+r*s),t.setZ(e,n(i)*_b*o+i*s)}return e},Tx=-4.4,Ex=-60,e5=`
uniform float uClock,uDay,uDusk,uCloud;
vec3 orbDir(float a){return normalize(vec3(cos(a)*.85,sin(a)*.33,-1.));}
vec3 air(vec3 d){
  float y=max(d.y,0.);
  vec3 c=mix(mix(hex(62.,70.,126.),hex(12.,14.,44.),smoothstep(0.,.42,y)),mix(hex(172.,204.,230.),hex(58.,120.,194.),smoothstep(0.,.34,y)),uDay);
  float s=max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(cos(uClock)*.85,0.,-1.))),0.);
  return mix(c,mix(hex(236.,122.,78.),hex(98.,62.,126.),smoothstep(0.,.38,y)),uDusk*(.35+.6*s*s));
}
// Yukarıdan bakılan bulut denizi.
vec3 clouds(vec2 p,float dist){
  vec2 q=p*.016+vec2(uCloud,uCloud*.3);
  float w=vn(q*.8+4.)*1.6,n=fbm(q+w),m=fbm(q+w+vec2(-.22,.16));
  float lit=clamp((n-m)*3.2+.55,0.,1.);
  vec3 lo=mix(hex(34.,38.,86.),hex(134.,158.,190.),uDay),hi=mix(hex(112.,124.,190.),hex(226.,230.,234.),uDay);
  lo=mix(lo,hex(92.,56.,112.),uDusk*.7);hi=mix(hi,hex(246.,158.,112.),uDusk*.75);
  vec3 c=mix(lo,hi,lit);
  return mix(mix(hex(22.,28.,62.),hex(84.,118.,146.),uDay),c,smoothstep(.24,.44,n)); // seyrek yerde aşağıdaki vadi
}
`,t5=(e,t,n)=>new vc(e,t,n),n5=118,r5=34,i5=(e,t)=>{let n=0,r=.5,i=1;for(let a=0;a<5;a++){let a=(1-Math.abs(Tb(e,t)*2-1))**2;n+=a*r*i,i=wb(a*1.6),e=e*2.07+11.3,t=t*2.07+5.7,r*=.5}return n};function a5(e,t){let n=Math.hypot(e,t),r=n5+(Tb(e*.04+7,t*.04)-.5)*46;return Tx+Cb(wb((n-r5)/40))*((Tb(e*.045,t*.045)-.45)*3.6+(Tb(e*.16,t*.16)-.5)*1.3)-Math.max(0,n-r+12)**1.6*.55}function o5(e,t){let n=Math.hypot(e,t),r=Cb(wb((n-230)/190))*(1-.35*Cb(wb((n-720)/160))),i=Tb(e*.006+3,t*.006+9)*.7;return-96+r*(44+128*i5(e*.0046+i+2.3,t*.0046-i+6.1)**1.35+34*Math.exp(-((e-60)**2+(t+520)**2)/14e3))}function s5(e,t,n,r,i=0,a=Math.PI*2){let o=[],s=[],c=[],l=new F;t.forEach((t,u)=>{for(let d=0;d<=n;d++){let f=i+d/n*(a-i),p=Math.sin(f)*t,m=Math.cos(f)*t,h=e(p,m);if(o.push(p,h,m),l.set(h-e(p+r,m),r,h-e(p,m+r)).normalize(),s.push(l.x,l.y,l.z),u&&d<n){let e=u*(n+1)+d,t=e-n-1;c.push(t,e,t+1,t+1,e,e+1)}}});let u=new aa;return u.setAttribute(`position`,new vi(o,3)),u.setAttribute(`normal`,new vi(s,3)),u.setIndex(c),u}var c5=7,l5=()=>(c5=c5*16807%0x7fffffff)/0x7fffffff,u5=(e,t)=>e+l5()*(t-e);function d5(e,t,n,r,i,a){let o=new ud(1,1,e,t),s=o.attributes.position,c=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXYZ(e,...n(c.getX(e),c.getY(e)));o.computeVertexNormals();let l=Array.from({length:o.index.count},(e,t)=>[c.getX(o.index.getX(t)),c.getY(o.index.getX(t))]),u=K(o,r,i);return a&&l.forEach(([e,t],n)=>{let r=a(e,t);r&&r.toArray(u.attributes.color.array,n*3)}),u}var f5=e=>new R(e),p5=[`#3a2a1e`,`#7d5c40`],m5=[`#1c1a20`,`#5a5660`],h5=[`#8a5c22`,`#e6b659`],g5=(e,t,n,r=.16)=>[K(p8(r*.8,r,n,10),...p5,[e,n/2,t]),K(new fd(r*1.9,14,10),...h5,[e,n,t])],_5=(e,t,n,r)=>{let i=f5(n),a=f5(r),o=f5(`#17101a`),s=f5(`#c8963e`),c=t*.42,l=(e,t)=>e.clone().multiplyScalar(t),u=e=>Math.floor(e*12*2)%2?i:a,d=e=>Math.abs(Math.sin(e*Math.PI*12));return[d5(96,14,(n,r)=>{let i=n*6.2832,a=e*1.12*(1-r)**1.35+.15,o=1-.035*d(n)*(1-r);return[Math.sin(i)*a*o,c+(t-c)*r-.35*d(n)*(1-r),Math.cos(i)*a*o]},n,r,(e,t)=>t<.05?s:l(u(e),.72+.28*t)),d5(96,3,(t,n)=>{let r=t*6.2832;return[Math.sin(r)*e*1.13,c-.3*d(t)-(1-n)*(.7+.8*d(t*2)),Math.cos(r)*e*1.13]},n,r,(e,t)=>t<.3?s:u(e)),d5(120,6,(t,n)=>{let r=t*6.2832,i=e*(.97+.025*Math.sin(t*6.2832*12*3));return[Math.sin(r)*i,c*n,Math.cos(r)*i]},n,r,(e,t)=>Math.abs(e-.5)>.5-.035*(1.25-t)?o:l(u(e),.45+.4*t)),...g5(0,0,t+2.4,.17),d5(10,2,(e,n)=>[e*3.4,t+.9+(n-.5)*(1.3-e*1.2)+Math.sin(e*5)*.12,Math.sin(e*6)*.25],...h5)]},v5=(e,t,n)=>{let r=[`#6e6250`,`#cdbd9c`];return[...[-1,1].map(i=>d5(16,8,(r,a)=>[(r-.5)*e,n*a-Math.sin(r*Math.PI)*.35*a,i*t*(1-a)*(1+.16*Math.sin(a*Math.PI))+i*.03],...r)),...[-1,1].map(i=>d5(8,8,(r,a)=>{let o=n*a*(1-Math.abs(r-.5)*.02);return[i*e*.485,o,(r-.5)*2*t*(1-a)]},...r,(e,t)=>i>0&&Math.abs(e-.5)<.16*(1-t*.6)?f5(`#1a1418`):null)),K(p8(.13,.13,e+1.2,8),...p5,[0,n,0],[0,0,Math.PI/2])]},y5=()=>[K(new ld([[0,0],[1.35,0],[1.62,.9],[1.72,2],[1.62,3.1],[1.35,4],[1.2,4],[1.2,3.85],[0,3.85]].map(([e,t])=>new P(e,t)),26),...p5,[0,0,0]),...[[.45,1.5],[1.3,1.7],[2.7,1.7],[3.55,1.5]].map(([e,t])=>K(new pd(t,.07,6,30),...m5,[0,e,0],[Math.PI/2,0,0],[1,1,2.4]))],b5=e=>[K(t5(3*e,3*e,3*e),`#4a3626`,`#8a6848`,[0,1.5*e,0]),...[-1,1].flatMap(t=>[-1,1].flatMap(n=>[K(t5(.4*e,3.1*e,.4*e),...p5,[t*1.4*e,1.5*e,n*1.4*e]),K(t5(3.1*e,.36*e,.4*e),...p5,[0,(1.5+t*1.36)*e,n*1.42*e]),K(t5(.4*e,.36*e,3.1*e),...p5,[t*1.42*e,(1.5+n*1.36)*e,0])]))],x5=()=>[...[-4,4].flatMap(e=>[-.5,.5].map(t=>K(p8(.17,.2,7,8),...p5,[e,3.2,0],[t,0,0]))),K(p8(.16,.16,9.4,8),...p5,[0,5.6,0],[0,0,Math.PI/2]),...[-3,-1.7,-.4,.9,2.2,3.4].flatMap((e,t)=>{let n=11+t%3*.8;return[K(p8(.09,.1,n,8),...p5,[e,n*.49,.45],[-.13,0,0]),K(new Sc(.26,1.5,4,1),`#6c6e78`,`#d4d8e0`,[e,n*.98+.5,.45-n*.064],[-.13,.78,0],[1,1,.45])]}),...[[-2.4,`#4a2a5c`,`#7a4c94`],[1.6,`#6c2028`,`#a84440`]].flatMap(([e,t,n])=>[K(new fd(1.75,26,12,0,6.3,0,1.1),t,n,[e,1.75,.95],[1.32,0,0],[1,.42,1]),K(new pd(1.56,.12,8,34),...h5,[e,1.85,1.35],[-.25,0,0]),K(new fd(.4,14,8),...h5,[e,1.95,2])])],S5=()=>[...[0,2.09,4.19].map(e=>K(p8(.1,.13,4.7,8),...m5,[Math.sin(e)*.75,2.2,Math.cos(e)*.75],[Math.cos(e)*.24,0,-Math.sin(e)*.24])),K(new ld([[0,0],[.8,.12],[1.35,.6],[1.55,1.25],[1.68,1.3],[1.68,1.42],[1.45,1.42],[1.2,.95],[0,.95]].map(([e,t])=>new P(e,t)),30),...m5,[0,3.9,0]),K(new pd(.85,.07,6,24),...m5,[0,1.8,0],[Math.PI/2,0,0]),...Array.from({length:9},()=>K(h8(new fd(.34,8,6),.5,5),`#2a0f08`,`#e2561c`,[u5(-.8,.8),4.98,u5(-.8,.8)]))],C5=()=>[K(p8(1.5,1.42,.35,24),`#5a2028`,`#8c3a3c`,[0,2.5,0]),K(new pd(1.48,.07,6,28),...h5,[0,2.6,0],[Math.PI/2,0,0]),...[.5,2.07,3.64,5.21].map(e=>K(p8(.13,.17,2.5,8),...p5,[Math.sin(e)*1.05,1.2,Math.cos(e)*1.05],[-Math.cos(e)*.16,0,Math.sin(e)*.16]))],w5=()=>{let e=u5(17,34),t=Math.round(e/1.75),n=e*u5(.17,.22);return[K(p8(e*.006,e*.016,e,7),`#2c2019`,`#5c4636`,[0,e/2,0]),...Array.from({length:t},(r,i)=>{let a=i/t,o=n*(1-a)**.85+.35,s=e*(.12+.86*a),c=l5()*6,l=12+i%4;return d5(l*2,2,(t,n)=>{let r=t*6.2832+c,a=(1-n)*o*(Math.round(t*l*2)%2?.86+.14*Math.sin(t*40+i*9):.6);return[Math.sin(r)*a,s-(1-n)**1.5*o*.55+n*e*.05,Math.cos(r)*a]},`#4a6340`,`#182b22`)})]},T5=e=>[K(h8(new fd(e,22,15),.75,1.7/e),`#4d4a4c`,`#a09a94`,[0,e*.25,0],[0,l5()*6,0],[1.25,.72,1])],E5=()=>new Promise(e=>setTimeout(e));async function e7(e,t,n){let r=new z(wx(new ld([[cb-.02,-.2],[cb-.02,.1],[cb+.06,.18],[cb+1.3,.18],[cb+1.42,.12],[cb+1.46,0],[cb+1.46,-.5],[cb+1.3,-.62],[cb+1.3,-.78],[cb+.9,-1],[cb-1.6,-1.35],[5.6,-2.1],[4.9,-2.9],[5.1,-3.7],[6,-4.15],[6.1,Tx]].map(([e,t])=>new P(e,t)).reverse(),128)),bx(new ef,t,`uniform float uTime;`+y4+e5+yb+Cx,`
    vec2 p=vW.xz;float r=${cb.toFixed(2)}-inset(p),an=around(p),ra=r+${(Sx-cb).toFixed(4)},top=smoothstep(.6,.9,vN.y);
    vec2 m=vec2(an*11.+vW.y*.6,mix(vW.y*2.2,r,top));
    float a=fbm(m*1.1),b=fbm(m*4.3+9.),vein=smoothstep(.035,.0,abs(fbm(m*.7+30.)-.5));
    vec3 c=mix(hex(46.,42.,52.),hex(92.,86.,94.),a*.8+b*.35)+vein*.05;
    float t=an/6.2832*120.,f=abs(fract(t+.5)-.5)*6.2832*ra/120.,n=floor(t+.5);
    float ten=step(abs(mod(n+.5,10.)-.5),.4),five=step(abs(mod(n+.5,5.)-.5),.4);
    float gold=smoothstep(.022,.008,f)*step(${(cb+1.1).toFixed(2)}-ten*.45-five*(1.-ten)*.25-.1,r)*step(r,${(cb+1.1).toFixed(2)});
    gold=max(gold,smoothstep(.03,.012,min(abs(r-${(cb+.2).toFixed(2)}),abs(r-${(cb+1.12).toFixed(2)}))));
    float q=an/1.5708,w=abs(fract(q+.5)-.5)*1.5708*ra; // dört yönün okları
    gold=max(gold,smoothstep(.0,.03,(r-${(cb+.32).toFixed(2)})*.42-w)*step(r,${(cb+.95).toFixed(2)})*step(.05,abs(w-(r-${(cb+.32).toFixed(2)})*.18)));
    gold*=top;gold=max(gold,smoothstep(.03,.015,abs(vW.y+.25)-.06)*(1.-top)*step(${cb.toFixed(1)},r)*step(.25,fract(an*19.)));
    c*=.72+.28*smoothstep(-1.4,.0,vW.y);
    diffuseColor.rgb=mix(c,hex(206.,158.,78.)*(.75+.4*b),gold);`,`
    // ibre: güneş gündüz altın, ay gece gümüş rengi iz bırakarak kenarda döner
    float at=mod(uClock-an-1.5708,6.2832);
    totalEmissiveRadiance+=mix(hex(190.,205.,255.),hex(255.,190.,80.),uDay)*top*(exp(-at*3.)*.32+smoothstep(.03,.01,min(at,6.2832-at))*1.6);`));r.receiveShadow=!0,r.castShadow=!0,e.add(r);let i=`float bump=0.;uniform float uFrom,uTo,uR,uTime,uDim;${y4}${e5}
    float dw(){return length(vW.xz)+(vn(vW.xz*.7+uTime*.6)-.5)*2.5;}`,a=`float d_=dw(),R_=uR*30.+uR*uR*uR*uR*9.;if((d_<R_?uTo:uFrom)>.5)discard;`,o=`if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;`,s=(t,n=1)=>(t.renderOrder=n,e.add(t),t),c=(e,t)=>Math.floor((Math.atan2(e,t)/(Math.PI*2)+1)*12)%12,l=Array.from({length:24},()=>[]),u=[],d=[],f=(e,t,n,r=0,i=1,a=0)=>{let o=new Ct().compose(new F(t,a5(t,n)-.05,n),new nt().setFromAxisAngle(new F(0,1,0),r),new F(i,i,i));l[c(t,n)+(Math.hypot(t,n)>45?12:0)].push(...e.map(e=>e.applyMatrix4(o))),a&&Math.hypot(t,n)<38&&d.push([t,n,a])},p=(e,t)=>[Math.sin(e*Math.PI/180)*(t+(t<45?xx:0)),-Math.cos(e*Math.PI/180)*t],m=e=>-e*Math.PI/180;for(let[e,t,n,r,i,a]of[[-25,76,11,17,`#4b3468`,`#cbbd9e`],[29,80,12,18,`#7a2a30`,`#cbbd9e`],[-58,72,9,14,`#cbbd9e`,`#7d6a4c`],[66,70,9,14,`#2f4a5e`,`#cbbd9e`]])f(_5(n,r,i,a),...p(e,t),m(e));for(let[e,t,n]of[[-41,60,1.2],[-9,92,1.9],[13,96,1.1],[44,58,2],[-80,52,1.4],[88,50,1.9],[-100,62,1.7],[108,60,1.3]])f(v5(11,4.4,7),...p(e,t),m(e)-Math.PI/2+(n-1.55));for(let e of[-31,31,-66,66,-112,112]){let[t,n]=p(e,20.5);f(S5(),t,n,e,1,2.4),u.push([t,.5999999999999996,n,3.4])}for(let[e,t,n]of[[-49,26,.2],[50,27,-.25]])f(x5(),...p(e,t),m(e)+n,1,4.6);for(let[e,t,n]of[[74,25,0],[81,27.5,0],[78,23,1],[-84,26,1],[-78,24,0],[-90,23.5,.8],[99,24,1.1]])f(n?b5(n):y5(),...p(e,t),e,1,2.6);f(b5(.7).map(e=>e.translate(.2,3,.1)),...p(78,23),.4);for(let e of[-94,-133,91,131])f(C5(),...p(e,15.2),e,1,1.9);for(let e=0;e<26;e++){let t=u5(27,104),n=u5(14,160)*(e%2?1:-1);f(T5(u5(.5,2.6)),...p(n,t),0,1,1.6)}for(let e=0;e<46;e++){let t=(e%2?1:-1)*(15+e/46*135+u5(-3,3));f(w5(),...p(t,u5(92,112)),l5()*6)}await E5();let h=[];for(let[e,t,n]of[[-17,44,`#4b3468`],[18,44,`#7a2a30`],[-38,40,`#7a2a30`],[38,40,`#4b3468`],[-58,37,`#4b3468`],[58,37,`#7a2a30`]]){let[r,i]=p(e,t),a=m(e);f([...g5(0,0,13.5,.17),K(p8(.1,.1,4.6,8),...p5,[0,12.5,.1],[0,0,Math.PI/2]),K(p8(.7,.9,.3,16),...m5,[0,.15,0])],r,i,a,1,1.3),h.push(d5(16,30,(e,t)=>[(e-.5)*4,12.4-(1-t)*7.6-(1-Math.abs(e-.5)*2)*(1-t)*1.4,.3],`#fff`,`#fff`,(e,t)=>new R(e,t,+(n===`#7a2a30`))).applyMatrix4(new Ct().makeRotationY(a).setPosition(r,a5(r,i),i)))}await E5();let g=(e,t,n,r=1)=>Array.from({length:n+1},(i,a)=>e+(t-e)*(a/n)**r),[_,v]=await s8(n,[new bc(35,48).rotateX(-Math.PI/2)],r5,`
    vec3 turf(vec2 p){ // yayla çimeni: açık koyu yamalar, kuru ot, toprak
      float a=fbm(p*.11),b=fbm(p*.9+7.),d=vn(p*vec2(7.,3.));
      vec3 c=mix(hex(66.,84.,44.),hex(128.,132.,76.),smoothstep(.25,.75,a*.6+b*.4));
      c=mix(c,hex(150.,136.,92.),smoothstep(.55,.8,b)*.45);
      return c*(.78+.36*d);
    }`+yb,`
    vec2 p=vW.xz;float r=length(p);
    c=turf(p);bump=fbm(p*2.4)*.16+vn(p*vec2(9.,4.))*.05;
    float mud=smoothstep(29.,19.,r+(fbm(p*.35)-.5)*16.); // çiğnenmiş toprak
    vec3 soil=mix(hex(84.,66.,48.),hex(132.,108.,80.),fbm(p*1.3))*(.8+.35*vn(p*8.));
    c=mix(c,soil,mud*.9);bump=mix(bump,fbm(p*1.7)*.22,mud);
    vec2 g=p*1.1,i=floor(g);float pr=h21(i),pb=length(fract(g)-.5-(vec2(h21(i+3.),h21(i+8.))-.5)*.5)-.08-.14*pr; // çakıl
    float peb=smoothstep(.03,.0,pb)*step(.62,pr);c=mix(c,mix(hex(104.,98.,94.),hex(160.,150.,140.),h21(i+5.)),peb);bump+=peb*.08;
    // halı: bordo zemin, lacivert ve altın bordür, baklava dizisi
    vec2 H=vec2(${(17.4+xx).toFixed(2)},15.2),e=H-abs(p);float in_=min(e.x,e.y);
    c*=mix(1.,.55,smoothstep(1.3,.0,-in_)*step(in_,0.)); // halının dibindeki gölge
    float fr=step(0.,e.y)*step(-.75,e.x)*step(e.x,0.)*step(.45,fract(p.y*3.2)); // saçak
    c=mix(c,hex(190.,168.,124.),fr);
    if(in_>0.){
      float wv=.86+.14*sin(p.x*38.)*sin(p.y*38.),old=fbm(p*.8+40.);
      vec3 red=mix(hex(74.,18.,26.),hex(108.,32.,36.),old),navy=hex(28.,30.,58.),gold=hex(184.,138.,70.);
      c=red;
      vec2 q=p/1.9,f=abs(fract(q)-.5);float dia=f.x+f.y;
      c=mix(c,navy,smoothstep(.2,.18,dia));c=mix(c,gold,smoothstep(.02,.008,abs(dia-.24)-.008)*.75);c=mix(c,gold,smoothstep(.07,.055,dia)*.8);
      float s_=e.x<e.y?p.y:p.x,k=abs(fract(s_/1.25)-.5);
      if(in_<2.6){c=navy;c=mix(c,gold,smoothstep(.03,.0,abs(k*1.25+abs(in_-1.3)*.9-.5)-.05));c=mix(c,red*1.2,smoothstep(.3,.27,k*1.25+abs(in_-1.3)*.9));}
      c=mix(c,gold,smoothstep(.05,.02,min(abs(in_-.35),min(abs(in_-2.6),abs(in_-2.85)))-.05));
      c=mix(vec3(dot(c,vec3(.33))),c,.8)*wv*(.5+.36*old);bump=wv*.02+fbm(p*.5)*.12;
      c=mix(c,soil,smoothstep(.56,.78,fbm(p*1.1+12.))*.35);
    }
    c*=mix(.3,1.,smoothstep(-5.7,4.8,-inset(p))); // masanın altı loş
    ${d.map(([e,t,n])=>`c*=mix(.42,1.,smoothstep(${(n*.35).toFixed(2)},${(n*1.25).toFixed(2)},length(p-vec2(${(e+.4).toFixed(2)},${(t-.3).toFixed(2)}))));`).join(`
`)}`);s(new z(s5(a5,g(4,140,46,1.5),160,.4),bx(new ef,{...t,tCol:{value:_},tNor:{value:v}},i+`uniform sampler2D tCol,tNor;
    vec3 turf(vec2 p){ // yayla çimeni: açık koyu yamalar, kuru ot, toprak
      float a=fbm(p*.11),b=fbm(p*.9+7.),d=vn(p*vec2(7.,3.));
      vec3 c=mix(hex(66.,84.,44.),hex(128.,132.,76.),smoothstep(.25,.75,a*.6+b*.4));
      c=mix(c,hex(150.,136.,92.),smoothstep(.55,.8,b)*.45);
      return c*(.78+.36*d);
    }`,`${a}
    vec2 p=vW.xz;float r=length(p),k=smoothstep(${29 .toFixed(1)},${33 .toFixed(1)},r);vec2 uv=vec2(.5)+vec2(p.x,-p.y)*${(.5/r5).toFixed(6)};vec3 c=vec3(0.);
    if(k<1.){c=texture2D(tCol,uv).rgb;c*=c;}
    if(k>0.){vec3 t=turf(p);t=mix(t,mix(hex(88.,82.,80.),hex(140.,132.,124.),vn(p*.8+vW.y)),smoothstep(.2,.4,1.-normalize(vN).y));c=mix(c,t,k);}
    diffuseColor.rgb=c;`,`if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;if(k<1.)normal=normalize(mix((viewMatrix*vec4(texture2D(tNor,uv).xyz*2.-1.,0.)).xyz,normal,k));`))).receiveShadow=!0,await E5();let y=`${a}{float gr=vn(vec2(vL.x+vL.z*.7,vL.y*.35)*6.)*.6+vn(vL.xy*2.3+vL.z)*.4;diffuseColor.rgb*=.74+.5*gr;}`,b=()=>new ef({vertexColors:!0,side:2}),x=bx(b(),t,i,y,o);for(let e of l)e.length&&s(new z(v3(e),x));s(new z(v3(h),bx(b(),t,i,`${a}
    vec2 q=vec2(abs(vColor.r-.5)*4.,(vColor.g-.56)*8.2);vec3 gold=hex(206.,158.,78.);
    vec3 c=mix(hex(66.,46.,96.),hex(118.,38.,44.),vColor.b)*(.72+.35*vColor.g);
    float hx=max(q.x*.866+abs(q.y)*.5,abs(q.y)),lo=(vColor.g+.18*(1.-q.x*.5))*7.6; // altıgen arma, sivri uç
    float g=max(smoothstep(1.76,1.8,q.x),smoothstep(.03,.01,abs(q.x-1.58)-.03));
    g=max(g,smoothstep(.04,.015,abs(hx-1.12)-.07));g=max(g,smoothstep(.03,.0,q.x+abs(q.y)*.55-.42));g=max(g,step(.97,vColor.g));
    diffuseColor.rgb=mix(c,gold,g)*(.86+.2*vn(vL.xy*16.));`,o,`{float w=smoothstep(1.,.1,color.g);transformed.z+=w*(1.1+sin(uTime*1.9+color.g*6.+position.x*.5)*.6+sin(uTime*3.1+color.r*5.+color.g*9.)*.18);transformed.x+=w*sin(uTime*1.3+position.z+color.g*4.)*.25;}`))).frustumCulled=!1,await E5();let S=Array.from({length:12},()=>({position:[],color:[],normal:[]})),C=f5(`#3c5228`),w=f5(`#a0a45c`),T=new R;for(let e=0;e<2600;e++){let e=l5()*6.2832,t=21+62*l5()**1.5,n=Math.sin(e)*t,r=Math.cos(e)*t;if(Math.abs(n)<18.5+xx&&Math.abs(r)<16||Tb(n*.35,r*.35)<.4)continue;T.lerpColors(C,w,l5());let{position:i,color:a,normal:o}=S[c(n,r)];for(let e=0;e<3;e++){let e=l5()*6.2832,t=u5(.6,1.7),s=n+u5(-.4,.4),c=r+u5(-.4,.4),l=a5(s,c)-.05,u=.07,d=Math.cos(e),f=Math.sin(e),p=t*u5(.2,.5),m=[s-f*p*.35,l+t*.6,c+d*p*.35],h=[s-f*p,l+t,c+d*p];i.push(s-d*u,l,c-f*u,s+d*u,l,c+f*u,...m,s-d*u*.2,l,c-f*u*.2,...m,...h),i.splice(-9,9,m[0]-d*u*.7,m[1],m[2]-f*u*.7,m[0]+d*u*.7,m[1],m[2]+f*u*.7,...h);for(let e of[C,C,T,T,T,T])a.push(e.r,e.g,e.b);for(let e=0;e<6;e++)o.push(0,1,0)}}let E=bx(b(),t,i,a,o);for(let e of S){let t=new aa;for(let n in e)t.setAttribute(n,new vi(e[n],3));s(new z(t,E))}await E5();let D=[],ee=[];for(let[e,t,n,r]of u)for(let[i,a]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])D.push(e,t,n),ee.push(i,a,r);let te=new aa;te.setAttribute(`position`,new vi(D,3)),te.setAttribute(`aQ`,new vi(ee,3)),s(new z(te,new Cd({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 aQ;uniform float uDay;varying vec3 vW;varying vec2 vQ;
      void main(){vQ=aQ.xy;vW=position;vec4 m=modelViewMatrix*vec4(position,1.);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz+vec3(0.,.35,0.));
      m.xyz+=vec3(1.,0.,0.)*aQ.x*aQ.z*.5+up*(aQ.y*aQ.z*mix(1.35,1.,uDay)-.35);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 vW;varying vec2 vQ;uniform float uFrom,uTo,uR,uTime,uDim;${y4}${e5}
      void main(){if((length(vW.xz)<uR*30.+uR*uR*uR*uR*9.?uTo:uFrom)>.5)discard;
      float o=vW.x*3.,y=vQ.y;vec2 q=vec2(vQ.x*1.5+o,y*2.2-uTime*2.4);float n=fbm(q)*.75+vn(q*3.1)*.25;
      float w=(1.-y)*(.35+.65*smoothstep(0.,.22,y)),f=smoothstep(.0,.5,w-abs(vQ.x+(n-.5)*.7*y)*1.25-(n-.35)*y*1.1);
      vec3 c=mix(vec3(1.3,.2,.02),vec3(2.4,1.35,.4),smoothstep(.35,1.,f));
      gl_FragColor=vec4(c*f*mix(1.2,.75,uDay)*(1.-uDim*.6),1.);}`})),3).frustumCulled=!1;let O=bx(new ef,t,i,`${a}
    float r=length(vW.xz),ny=normalize(vN).y;
    if(vW.y<${Ex.toFixed(1)}+fbm(vW.xz*.03+uCloud*2.)*16.)discard;
    float a=fbm(vW.xz*.045),b=fbm(vec2(vW.x+vW.z,vW.y*1.6)*.16);bump=(b*1.8+a*2.5)*smoothstep(900.,300.,r);
    vec3 rock=mix(hex(48.,50.,62.),hex(124.,116.,112.),smoothstep(.2,.75,b*.75+.25*a))*(.86+.14*sin(vW.y*.9+a*14.));
    vec3 wood=mix(hex(34.,52.,40.),hex(76.,88.,54.),a);
    vec3 c=mix(rock,wood,smoothstep(6.,-24.,vW.y+(a-.5)*40.)*smoothstep(.42,.66,ny));
    c=mix(c,hex(222.,228.,236.),smoothstep(2.,26.,vW.y+(a-.5)*40.)*smoothstep(.5,.62,ny+(b-.5)*.5));
    float hz=clamp(r/2600.+smoothstep(14.,${Ex.toFixed(1)},vW.y)*.62,0.,.95);
    diffuseColor.rgb=c*(1.-hz);`,`totalEmissiveRadiance+=air(vec3(vW.x,18.,vW.z)/r)*hz*(1.-uDim);
    {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
    normal=normalize(abs(det)*normal-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));}if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;`);for(let e=0;e<12;e++)s(new z(s5(o5,g(210,930,56,1.15),32,2.5,e/12*Math.PI*2,(e+1)/12*Math.PI*2),O))}var t7=6.4,n7={front:1.65,back:4.75},r7=e=>pb[e],i7=(e,t,n)=>new F(r7(t),0,n7[n]*(e===0?1:-1)),a7=new cr,o7=new up(38,1,.3,1400),s7=new hv({antialias:!1,depth:!1,powerPreference:`high-performance`});s7.toneMapping=7,s7.shadowMap.enabled=!0,s7.shadowMap.autoUpdate=!1;var c7=new pp(`#d3dbff`,1.75);c7.position.set(-7,14,6),c7.castShadow=!0,c7.shadow.mapSize.set(2048,2048),Object.assign(c7.shadow.camera,{left:-1.7-db,right:db+1.7,top:12.4,bottom:-12.4,far:44+(db-cb)*2}),c7.shadow.bias=-6e-4,c7.shadow.normalBias=.03;var l7=new Tf(`#a9b0ee`,`#5b4488`,1.15);a7.add(c7,l7);var u7={2:{sun:`#ffeee8`,si:2.3,sky:`#ffd0c6`,gr:`#a04a60`,hi:1.6},3:{sun:`#ffd98a`,si:2.1,sky:`#ffe2a0`,gr:`#7a5228`,hi:1.6},4:{sun:`#d5ebff`,si:2.1,sky:`#7fc4ff`,gr:`#2a2a90`,hi:1.8}},d7={value:0};w4.add((e,t)=>d7.value=t);var f7=`
uniform float uLane,uMid,uFrom,uTo,uR,uTime;uniform vec2 uOrigin,uCF,uCT; uniform vec4 uHi;uniform vec3 uOwn;uniform vec2 uEdge;uniform sampler2D tLand,tNorm;
${y4}${a8}${yb}
vec2 mapUv(vec2 p){return vec2(.5,.5)+vec2(p.x/${fb.toFixed(5)},-p.y)*${(.5/cb).toFixed(6)};}
vec3 domain(float st,vec2 p){
  float r=length(p);
  if(st<2.5){ // nöbet: kamuflaj toprak, kızgın çatlaklar, gezen projektörler
    float a=fbm(p*.75+4.),b=fbm(p*.9+60.);
    vec3 c=mix(hex(44.,48.,26.),hex(84.,86.,44.),step(.5,a));
    c=mix(c,hex(28.,26.,20.),step(.56,b));
    c=mix(c,hex(112.,92.,54.),step(.62,fbm(p*.8+110.)));
    c+=hex(255.,90.,30.)*smoothstep(.035,.0,abs(fbm(p*.9-uTime*.03+20.)-.5))*.55;
    float lit=0.;
    for(int i=0;i<3;i++){float n=float(i);vec2 o=vec2(sin(uTime*.55+n*2.1)*6.,cos(uTime*.4+n*1.7)*5.);
      float r=length(p-o);lit+=smoothstep(1.55,1.4,r)*.8+smoothstep(2.6,1.4,r)*.2;}
    return c*.8+c*lit*1.5+hex(255.,226.,150.)*lit*.16;
  }
  if(st<3.5){ // cs2: kumtaşı döşeme, sprey boyalı A bölgesi, kurşun delikleri
    vec2 q=p*1.25;q.x+=.5*mod(floor(q.y),2.);vec2 i=floor(q),f=abs(fract(q)-.5);
    vec3 c=mix(hex(96.,70.,40.),hex(140.,106.,62.),h21(i));
    c*=.8+.4*fbm(p*2.2);
    c=mix(c,hex(50.,34.,20.),smoothstep(.44,.49,max(f.x,f.y))*.8);
    c=mix(c,hex(158.,122.,74.),smoothstep(.52,.72,fbm(p*.7+9.))*.6); // köşelere dolan kum
    vec2 a=vec2(abs(p.x),-p.y); // A: iki bacak ve bir kuşak
    float leg=abs(dot(a-vec2(0.,.72),normalize(vec2(1.25,.5))));
    float ink=smoothstep(.12,.08,leg)*step(-.62,a.y)*step(a.y,.76);
    ink=max(ink,smoothstep(.1,.06,abs(a.y+.18))*step(a.x,.36));
    ink=max(ink,smoothstep(.1,.06,abs(r-1.22)));
    c=mix(c,hex(226.,220.,204.),ink*smoothstep(.28,.5,fbm(p*4.+30.))*.85);
    vec2 g=p*1.7,h=floor(g);float o=length(fract(g)-.5-(vec2(h21(h),h21(h+7.))-.5)*.6);
    c*=1.-step(.86,h21(h+3.))*(smoothstep(.13,.07,o)*.85);
    return c*.85;
  }
  // uyku: derin su
  float a=0.;vec2 q=p*1.1;
  for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.3+uTime*.5),cos(q.x*1.2-uTime*.4))*.6;a+=1.-abs(sin(q.x+q.y));}
  vec3 c=mix(hex(12.,18.,74.),hex(38.,82.,176.),fbm(p*.5+uTime*.05));
  return c+hex(110.,200.,255.)*pow(a/3.,5.)*1.1+stars(p*2.2,.1)*vec3(.8,.9,1.3);
}
float edgeDist(vec2 p){return length(p-uOrigin)+(vn(p*1.4+uTime*.6)-.5)*1.1;}
vec3 ground(vec2 p,out vec3 glow){
  float d=edgeDist(p);
  bool inside=d<uR;
  float st=inside?uTo:uFrom;
  glow=vec3(0.);
  vec3 base;
  if(st<1.5){
    vec4 t=texture2D(tLand,mapUv(p));base=t.rgb*t.rgb;
    if(t.a>.02){ // bataklık suyu: kayan parıltı ve kabarcıklar
      float sheen=smoothstep(.5,.8,vn(p*1.6+vec2(uTime*.12,-uTime*.08)));
      vec2 i=floor(p*1.7);float r=h21(i+2.),life=fract(uTime*.3+r*7.);
      vec3 V=normalize(cameraPosition-vW),n=normalize(vec3(vn(p*7.+uTime*.35)-.5,3.2,vn(p*7.+40.-uTime*.3)-.5)),R=reflect(-V,n);
      float fr=.05+.95*pow(1.-max(dot(V,n),0.),4.);
      base=mix(base,mix(hex(150.,170.,190.),hex(92.,128.,176.),clamp(R.y,0.,1.)),t.a*fr*.75)+t.a*hex(255.,236.,200.)*pow(max(dot(R,vec3(-.42,.78,.46)),0.),220.)*1.6;
      base+=t.a*(hex(56.,104.,96.)*sheen*.35+smoothstep(.03,.0,abs(length(fract(p*1.7)-.5)-life*.35))*(1.-life)*step(.7,r)*.12);
    }
    if(st>.5){ // bitmeyen gece: ay ışığı, hızla geçen bulut gölgeleri, yerde yıldız yansımaları
      base*=vec3(.6,.68,.98)*(.55+.75*fbm(p*.28+vec2(uTime*.45,uTime*.12)));
      glow+=hex(170.,185.,255.)*(stars(p*2.1,.13)+stars(p*4.3,.1)*.5)*.75;
    }
  }
  else{glow=domain(st,p-(inside?uCT:uCF))*(.45+.55*clamp(dot(normalize(vN),vec3(-.4,.77,.5))*1.3,0.,1.));base=vec3(.05);}
  if(uR>.01) glow+=tint(uTo<.5?uFrom:uTo)*exp(-abs(d-uR)*3.2)*3.2;
  vec3 pen=st<.5?vec3(1.):tint(st);
  float lx=p.x-uMid;
  if(st>.5){vec4 k=ink(p);glow+=pen*max(k.y*.55,k.z*.5);}
  // Alanın çevresi: sahibinin renginde nabız gibi atan şerit. uEdge: alan solda ve sağda bitiyor mu.
  float e=min(inset(p)-.12,min(uEdge.x>.5?p.x+wob(p)-(uLane-${ob}.)*${lb.toFixed(2)}:9.,uEdge.y>.5?(uLane+1.-${ob}.)*${lb.toFixed(2)}-p.x-wob(p):9.));
  float beat=.5+.5*sin(uTime*3.);
  glow=mix(glow,uOwn*(.3+.75*beat),smoothstep(.075,.05,e)*step(.5,st))+uOwn*exp(-max(e,0.)*(11.-4.*beat))*(.06+.24*beat)*step(.5,st);
  vec4 zs=vec4(-4.75,-1.65,1.65,4.75);
  for(int i=0;i<4;i++){
    float b=length(vec2(lx,p.y-zs[i]))-1.24;
    float line=smoothstep(.045,.015,abs(b));
    base=mix(base,hex(246.,232.,198.),line*.5*step(st,.5));
    glow+=pen*line*.35*step(.5,st);
    float hi=uHi[i]*(.75+.25*sin(uTime*5.));
    glow+=hex(255.,214.,80.)*hi*(line*1.6+smoothstep(0.,-.5,b)*.12+step(b,0.)*.1);
  }
  return base;
}
`,p7=sb.map(e=>({uLane:{value:e},uMid:{value:pb[e]},uFrom:{value:0},uTo:{value:0},uR:{value:0},uTime:d7,uOrigin:{value:new P},uCF:{value:new P},uCT:{value:new P},uHi:{value:new yt(0,0,0,0)},uOwn:{value:new R},uEdge:{value:new P}})),m7=f7.replace(/vec3 domain\([^]*?\n}/,`vec3 domain(float st,vec2 p){return vec3(0.);}`),h7=[],g7=sb.map(e=>_4(v3(yx(e)))),_7={value:null},v7={value:null};for(let e of sb){Object.assign(p7[e],{tLand:_7,tNorm:v7});let t=t=>bx(new ef,p7[e],t,`vec3 lit;diffuseColor.rgb=ground(vW.xz,lit);`,`totalEmissiveRadiance+=lit;normal=normalize((viewMatrix*vec4(texture2D(tNorm,mapUv(vW.xz)).xyz*2.-1.,0.)).xyz);`),n=new z(r8(e,.2),t(m7));h7.push([n,t(f7)]);let r=new z(g7[e],bx(new ef({vertexColors:!0}),p7[e],f7,`float d_=edgeDist(vW.xz);if((d_<uR?uTo:uFrom)>1.5)discard;
    // Yeşiller yaprak kümesi, kalanı taş, sıva ve ahşap pürüzü alır.
    float leaf=smoothstep(1.1,1.5,vColor.g/max(vColor.r,vColor.b)),g1=vn(vL.xz*30.+vL.y*37.),g2=vn(vL.xy*74.+vL.z*61.);
    float rough=mix(g1*.004+g2*.002,g1*.022+g2*.012,leaf);
    diffuseColor.rgb*=mix(.82+.24*g1+.12*g2,.5+.55*g1+.42*g2,leaf);`,`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
      normal=normalize(abs(det)*normal-sign(det)*(dFdx(rough)*r1+dFdy(rough)*r2));}if(uR>.01)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-uR)*3.)*2.;`));for(let e of[n,r])e.castShadow=e.receiveShadow=!0,a7.add(e)}var y7=2.1,b7=y7+Math.PI,x7={uTime:d7,uFrom:{value:0},uTo:{value:0},uR:{value:0},uDim:{value:0},uClock:{value:y7},uDay:{value:1},uDusk:{value:0},uCloud:{value:0}};w4.add(e=>x7.uCloud.value+=e*(.012+.09*(1-x7.uDay.value)));var S7=new z(new fd(1200,48,32),new Cd({side:1,depthWrite:!1,uniforms:x7,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
  uniform float uTime,uFrom,uTo,uR,uDim;varying vec3 vD;${y4}${e5}
  vec3 look(float st,vec3 d){
    vec2 p=d.xz/(abs(d.y)+.35)*2.2;
    if(st<.5){ // günün saati: güneş ya da ay, akan bulutlar, aşağıda bulut denizi
      vec3 s=air(d),o=orbDir(uClock);float m=length(d-o);
      s+=mix(hex(255.,214.,150.),hex(255.,120.,60.),uDusk)*exp(-m*5.)*.5*smoothstep(-.12,.0,o.y);
      vec3 n=orbDir(uClock-3.14159);float mn=length(d-n);
      s+=hex(130.,145.,220.)*exp(-mn*6.)*.5*(1.-uDay);
      if(d.y<0.){
        float t=(cameraPosition.y-(${(-60).toFixed(1)}))/max(-d.y,.02);
        return mix(clouds(cameraPosition.xz+d.xz*t,t),s,smoothstep(200.,1100.,t));
      }
      float dark=1.-uDay;
      vec2 q=rot(uCloud*.35)*vec2(d.x,d.y-.45)/(1.3-d.z);
      s+=(stars(q*62.,.16)*1.2+stars(q*120.,.14)*.8)*vec3(.85,.9,1.1)*dark*smoothstep(.02,.16,d.y);
      s+=mix(hex(255.,214.,150.),hex(255.,120.,60.),uDusk)*smoothstep(.075,.066,m)*1.4;
      s=mix(s,hex(232.,232.,226.)*(.82+.3*vn(d.xy*38.)),smoothstep(.068,.063,mn)*dark);
      float id=floor(uTime/1.7),f=fract(uTime/1.7)*2.2; // kayan yıldız
      vec2 a=vec2(h21(vec2(id,3.))*1.4-.7,.2+h21(vec2(id,8.))*.22),v=vec2(d.x,d.y)/max(-d.z,.2)-a-vec2(.5,-.16)*f;
      float along=dot(v,vec2(-.952,.305)),off=abs(dot(v,vec2(.305,.952)));
      s+=vec3(1.1,1.2,1.5)*smoothstep(.004,.0,off)*smoothstep(.22,.0,along)*step(0.,along)*step(f,1.)*dark*step(d.z,0.);
      float c=fbm(vec2(atan(d.x,-d.z)*2.6+uCloud*2.2,d.y*11.-uCloud*.3));
      vec3 cl=mix(mix(hex(52.,58.,110.),hex(240.,242.,244.),uDay),hex(255.,150.,104.),uDusk*.7);
      return mix(s,cl,smoothstep(.46,.72,c)*smoothstep(.0,.07,d.y)*smoothstep(.75,.3,d.y)*.8);
    }
    if(st<2.5) return mix(hex(38.,4.,18.),hex(150.,20.,40.),floor(fbm(p*1.2-uTime*.04)*6.)/6.);
    if(st<3.5){ // çöl akşamı: ufukta toz
      vec3 s=mix(hex(196.,128.,66.),hex(74.,60.,92.),smoothstep(-.02,.45,d.y));
      return s+hex(255.,190.,110.)*fbm(vec2(p.x*1.5-uTime*.05,p.y*5.))*smoothstep(.3,.0,abs(d.y))*.25;
    }
    return mix(hex(8.,14.,60.),hex(40.,90.,180.),fbm(p+uTime*.03))+stars(p*8.,.15);
  }
  void main(){
    vec3 d=normalize(vD);
    float a=acos(clamp(-d.y,-1.,1.))+(vn(d.xz*6.)-.5)*.25;
    vec3 c=look(a<uR?uTo:uFrom,d);
    if(uR>.01)c+=tint(max(uTo,uFrom))*exp(-abs(a-uR)*9.)*1.6;
    gl_FragColor=vec4(c*(1.-uDim),1.);
  }`}));S7.renderOrder=2,a7.add(S7);async function C7(e,t,n,r,i){let a=t?vv[t].n:0;for(let t of e){let e=p7[t];e.uTo.value=a,e.uOrigin.value.set(n.x,n.z),e.uCT.value.set(r.x,r.z)}await U(i,t=>e.forEach(e=>p7[e].uR.value=.02+t*21*fb),e=>e**1.7);for(let t of e){let e=p7[t];e.uFrom.value=a,e.uCF.value.copy(e.uCT.value),e.uR.value=0}}var w7=e=>new R(e),T7=(e,t,n)=>tt.smoothstep(n,e,t),E7=0,e9=0,t9=0,n9=0;function r9(){let e=Math.sin(x7.uClock.value),t=x7.uDay.value=T7(-.12,.3,e),n=x7.uDusk.value=Math.exp(-((e*3.4)**2));return{sun:w7(`#9fb4ff`).lerp(w7(`#fff0d6`),T7(-.02,.02,e)).lerp(w7(`#ff9450`),e>0?n*.8:0),si:e>0?2.3*T7(0,.3,e):1.25*T7(0,.3,-e),sky:w7(`#5a69b4`).lerp(w7(`#c2d8f4`),t),gr:w7(`#2c2858`).lerp(w7(`#8c8072`),t),hi:.85+.27*t}}function i9(){let e=r9(),t=u7[e9]??e,n=u7[t9]??e,r=n9,i=x7.uDim.value;c7.color.set(t.sun).lerp(w7(n.sun),r),l7.color.set(t.sky).lerp(w7(n.sky),r),l7.groundColor.set(t.gr).lerp(w7(n.gr),r),c7.intensity=(t.si+(n.si-t.si)*r)*(1-i*.75),l7.intensity=(t.hi+(n.hi-t.hi)*r)*(1-i*.6);let a=Math.sin(x7.uClock.value)>0?x7.uClock.value:x7.uClock.value-Math.PI;c7.position.set(Math.cos(a)*12,4+Math.sin(a)*11.5,6)}i9();async function a9(e,t){let n=e?vv[e].n:0;if(n===E7)return;let r=n===1,i=E7===1;E7=n;let a=r?0:n,o=x7.uFrom.value,s=x7.uClock.value,c=r?Math.PI*(E4?1:5):i&&a===0?Math.PI:0;x7.uTo.value=t9=a;let l=0;await U(t,e=>{a!==o&&(x7.uR.value=.01+Math.min(1,e*(r?3:1))*3.5,n9=e);let t=c*e*e*(3-2*e);x7.uClock.value=s+t,x7.uCloud.value+=(t-l)*.32,l=t,i9()},H.lin),x7.uFrom.value=e9=a,x7.uR.value=n9=0,x7.uClock.value=r?b7:y7,i9()}async function o9(e,t){if(e&&E7>1&&await a9(null,.6),E7)return;let n=x7.uClock.value,r=e?Math.PI-.13:y7;await U(t,e=>{x7.uClock.value=n+(r-n)*e,i9()})}function s9(e,t){let n=x7.uDim.value;return U(t,t=>{x7.uDim.value=n+(e-n)*t,i9()})}var c9={pos:new F,look:new F,shake:0},l9={pos:new F,look:new F},u9=!0;async function d9(e,t,n,r=H.io){u9=!1;let i=c9.pos.clone(),a=c9.look.clone();E4&&(n=Math.min(n,.01)),await U(n,n=>{c9.pos.lerpVectors(i,e,n),c9.look.lerpVectors(a,t,n)},r)}async function f9(e=.9){await d9(l9.pos,l9.look,e),u9=!0}var p9=()=>l9.pos.length()/19,m9=e=>{E4||(c9.shake=Math.max(c9.shake,e))},h9=new bt(1,1,{type:d});h9.depthTexture=new hc(1,1,l);var g9=new bt(1,1,{depthBuffer:!1}),_9=new bt(1,1,{depthBuffer:!1,format:v}),v9=new i4(new Cd({depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:h9.depthTexture},uInv:{value:o7.projectionMatrixInverse},uK:{value:1},uAsp:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
  uniform sampler2D tDepth;uniform mat4 uInv;uniform float uK,uAsp;varying vec2 vUv;
  vec3 at(vec2 u){vec4 v=uInv*vec4(vec3(u,texture2D(tDepth,u).r)*2.-1.,1.);return v.xyz/v.w;}
  void main(){
    vec3 p=at(vUv);float far=-p.z;
    if(far>70.){gl_FragColor=vec4(1.);return;}
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    vec2 c=mod(gl_FragCoord.xy,4.);float turn=(c.x*4.+c.y)*2.399,sum=0.,R=.55;
    for(int i=0;i<6;i++){
      float k=(float(i)+.5)/6.,a=float(i)*2.399+turn;
      vec3 d=at(vUv+vec2(cos(a),sin(a)*uAsp)*k*R*uK/far)-p;float l2=dot(d,d);
      sum+=max(dot(d,n)/sqrt(l2+.0001)-.12-.004*far,0.)*max(1.-l2/(R*R),0.);
    }
    gl_FragColor=vec4(mix(clamp(1.-sum*.45,.25,1.),1.,smoothstep(40.,70.,far)));
  }`})),y9=new s4(new P(1,1),.55,.6,1.15);y9.blendMaterial.visible=!1;var b9=new l4,x9=Object.assign(b9.uniforms,{tGlow:{value:null},tNear:{value:_9.texture},uPx:{value:new P},uGray:{value:0},uFlash:{value:0},uAb:{value:0},uAspect:{value:1},uC:{value:new P(.5,.5)}}),S9=`gl_FragColor = texture2D( tDiffuse, vUv );`;if(!b9.material.fragmentShader.includes(S9))throw Error(`OutputPass değişmiş, efektler eklenemedi`);b9.material.fragmentShader=b9.material.fragmentShader.replace(`varying vec2 vUv;`,`varying vec2 vUv;
  uniform sampler2D tGlow,tNear;uniform vec2 uPx;uniform float uGray,uFlash,uAb,uAspect;uniform vec2 uC;
  vec3 seen(vec2 p){return texture2D(tDiffuse,p).rgb+texture2D(tGlow,p).rgb;}
  float nook(vec2 p){return (texture2D(tNear,p+uPx).r+texture2D(tNear,p-uPx).r+texture2D(tNear,p+vec2(uPx.x,-uPx.y)).r+texture2D(tNear,p-vec2(uPx.x,-uPx.y)).r)*.25;}`).replace(S9,`
    vec3 c=texture2D(tDiffuse,vUv).rgb*nook(vUv)+texture2D(tGlow,vUv).rgb;
    if(uAb+uGray+uFlash>0.){
      vec2 v=vUv-uC;float r=length(v*vec2(uAspect,1.));
      c.r=seen(vUv-v*uAb).r;c.b=seen(vUv+v*uAb).b;
      float on=step(.001,uGray);
      float g=dot(c,vec3(.2126,.7152,.0722));
      c=mix(c,g*vec3(.8,.9,1.15),smoothstep(uGray,uGray-.04,r)*on);
      float ring=exp(-abs(r-uGray)*26.)*on;
      c=mix(c,vec3(1.)-clamp(c,0.,1.),ring);
      c=mix(c,vec3(1.),uFlash);
    }
    gl_FragColor=vec4(c,1.);`);var C9=new f4,w9=`gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );`;C9.material.fragmentShader=C9.material.fragmentShader.replace(w9,`${w9}
  vec3 c=gl_FragColor.rgb,n=texture2D(tDiffuse,vUv+vec2(0.,resolution.y)).rgb,s=texture2D(tDiffuse,vUv-vec2(0.,resolution.y)).rgb,
    e=texture2D(tDiffuse,vUv+vec2(resolution.x,0.)).rgb,w=texture2D(tDiffuse,vUv-vec2(resolution.x,0.)).rgb;
  gl_FragColor.rgb=clamp(c+(c-(n+s+e+w)*.25)*.7,min(c,min(min(n,s),min(e,w))),max(c,max(max(n,s),max(e,w))));`),C9.renderToScreen=!0;var T9=(e,t)=>E4?Promise.resolve():U(t,t=>x9.uFlash.value=e*.6*(1-t),H.out),E9=!1,eS=0;function tS(){let e=innerWidth,t=innerHeight;eS>.001?o7.setViewOffset(e,t,e>t?-e*.23*eS:0,e>t?0:t*.27*eS,e,t):o7.clearViewOffset()}function nS(e){E9=e,e?(eS=1,tS()):U(1.2,e=>{eS=1-e,tS()})}function rS(e,t){let n=eS;return U(t,t=>{eS=n+(e-n)*t,tS()})}var iS=[1,.88,.76,.62],aS=()=>Math.min(devicePixelRatio,Math.max(1.5,Math.sqrt(21e5/(innerWidth*innerHeight)))),oS=0,sS=0,cS=0,lS=0,uS=0,dS=6;function fS(e){if(e>250||(cS+=e>(aS()>1.5?40:20),++sS<90))return;let t=cS/sS;sS=cS=0,lS=t>.6?lS+1:0,uS=t<.1?uS+1:0,lS>=3&&oS<iS.length-1&&(oS<2||aS()*iS[oS+1]>=1.5)?(oS++,lS=uS=0,mS()):uS>=dS&&oS>0&&(oS--,dS*=2,lS=uS=0,mS())}var pS={big:1};function mS(){let e=innerWidth,t=innerHeight;s7.setPixelRatio(aS()*iS[oS]),s7.setSize(e,t);let[n,r]=[s7.domElement.width,s7.domElement.height];h9.setSize(n,r),g9.setSize(n,r),_9.setSize(n/2,r/2),x9.uPx.value.set(2/n,2/r),y9.setSize(n/3,r/3),C9.setSize(n,r),o7.aspect=x9.uAspect.value=e/t,tS(),o7.updateProjectionMatrix();let i=Math.min(1,Math.max(0,(1-o7.aspect)/.4)),a=(e,t)=>e+(t-e)*i,o=Math.max(ab>4?1.2:1,a(1.4,ab>4?1.4:1.26)*db/cb/o7.aspect);pS.big=a(1,1.4),l9.look.set(0,0,a(1.35,.7)*o),l9.pos.set(0,a(16,18.3)*o,l9.look.z+a(11.6,7.4)*o),u9&&(c9.pos.copy(l9.pos),c9.look.copy(l9.look))}async function hS(e){s7.setRenderTarget(h9);let t=s7.compileAsync(e,o7,a7);s7.setRenderTarget(null),await o8(s7),await t}var gS=0;function _S(e,t=!0){if(E9){let e=(E4?0:Math.sin(d7.value*.13)*.42)-.12,t=14.5*Math.max(1,1.25/o7.aspect);c9.pos.set(Math.sin(e)*t,4.9,Math.cos(e)*t),c9.look.set(0,1.5,-1)}c9.shake*=Math.exp(-e*5);let n=()=>(Math.random()-.5)*c9.shake;o7.position.set(c9.pos.x+n(),c9.pos.y+n(),c9.pos.z+n()),o7.lookAt(c9.look),S7.position.copy(o7.position),s7.shadowMap.needsUpdate=++gS%(t?2:30)==0,s7.setRenderTarget(h9),s7.render(a7,o7),v9.material.uniforms.uK.value=o7.projectionMatrix.elements[0]/2,v9.material.uniforms.uAsp.value=o7.aspect,s7.setRenderTarget(_9),v9.render(s7),y9.render(s7,null,h9),x9.tGlow.value=y9.renderTargetsHorizontal[0].texture,b9.render(s7,g9,h9),C9.render(s7,null,g9)}var vS=new nm,yS=new pa(new F(0,1,0),0);function bS(e,t){vS.setFromCamera(new P(e/innerWidth*2-1,1-t/innerHeight*2),o7);let n=vS.ray.intersectPlane(yS,new F);return!n||vb(n.x,n.z)<0?null:{p:n.z>0?0:1,lane:Math.min(ab-1,Math.max(0,Math.floor((n.x+xb(n.z))/lb+ob))),row:Math.abs(n.z)<3.2?`front`:`back`}}function xS(e){let t=e.clone().project(o7);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}function SS(e,t){e.forEach((n,r)=>{n&&(p7[r].uOwn.value.setRGB(...t(n)),p7[r].uEdge.value.set(+(r>0&&e[r-1]!==n),+(r<ab-1&&e[r+1]!==n)))})}function CS(e){for(let e of p7)e.uHi.value.set(0,0,0,0);for(let t of e){let e=t.p===0?t.row===`front`?2:3:+(t.row===`front`);p7[t.lane].uHi.value.setComponent(e,t.level)}}var wS=`./ses/`,TS=.42,ES={menu:[[`mac-2`,83.9]],mac:[[`mac-1`,TS],[`mac-2`,TS]],son:[[`son`,.1]],alan:[[`alan-muzik`,.3]]},eC=4,tC={tap:[2.66,.14,2.6,`tik`],pick:[1.88,.13,2.6,`tik`],land:[5.79,.27,1.5,`tik`],shuffle:[6.57,1.05,2.4,`tik`],end:[8.79,.18,1.5,`tik`],domain:[.03,4,1.6,`alan`],hit1:[.05,.326],hit2:[.456,.364],hit3:[.9,.396],agir1:[1.376,.604],agir2:[2.06,.533],agir3:[2.673,.582],yum1:[3.335,.268],yum2:[3.683,.245],yum3:[4.008,.267],yum4:[4.355,.33],kon:[4.765,.445],cam:[5.291,.57],dokul:[5.94,.763],kalkan:[6.783,.435],para:[7.298,.515],kapi:[7.893,.394],kilic:[8.367,.32],ruzgar:[8.767,.473],yuksel:[9.32,1.92],patla:[11.32,.704],gok:[12.104,2.4],kaybet:[14.584,1.408],sifa:[16.072,1.6],don:[17.752,1.959],ruh:[19.79,2.2],cokus:[22.07,2.011],mars:[24.161,1.459],kazan:[25.7,1.1],tas:[26.88,.62],tik:[27.57,.1],ak:[.05,1.293,1,`vurus`],isir:[1.423,.45,1,`vurus`],krema:[1.953,.509,1,`vurus`],su:[2.542,1.2,1,`vurus`],buhar:[3.822,1.294,1,`vurus`],motor:[5.196,.9,1,`vurus`],boru:[6.176,.9,1,`vurus`]},nC={music:60,sfx:80};try{Object.assign(nC,JSON.parse(localStorage.getItem(`ses`)))}catch{}var rC=e=>fetch(`${wS}${e}.mp3`).then(e=>e.arrayBuffer()).then(e=>new OfflineAudioContext(1,1,44100).decodeAudioData(e)).then(t=>iC[e]=t).catch(()=>{}),iC={};[`tik`,`alan`,`efekt`,`vurus`].forEach(rC);var aC,oC,sC,cC,lC=0,uC=null,dC={menu:0,mac:0,son:0,alan:0},fC={},pC=(e,t,n)=>{e.cancelScheduledValues(aC.currentTime),e.setTargetAtTime(t,aC.currentTime,n/3)},mC=e=>(nC[e]/100)**1.6;function hC(e,t){nC[e]=t;try{localStorage.setItem(`ses`,JSON.stringify(nC))}catch{}aC&&pC(oC[e].gain,mC(e),.1)}function gC(){if(!aC){aC=new AudioContext;let e=new DynamicsCompressorNode(aC,{threshold:-8,ratio:12,attack:.002,release:.15});e.connect(new GainNode(aC,{gain:.6})).connect(aC.destination),oC={music:new GainNode(aC,{gain:mC(`music`)}),sfx:new GainNode(aC,{gain:mC(`sfx`)})},(sC=new BiquadFilterNode(aC,{type:`lowpass`,frequency:2e4,Q:.4})).connect(oC.music).connect(e),oC.sfx.connect(e),cC=[0,1].map(e=>{let t=new Audio,n=new GainNode(aC,{gain:0});return t.preload=`none`,aC.createMediaElementSource(t).connect(n).connect(sC),t.ontimeupdate=()=>{lC===e&&t.duration-t.currentTime<eC&&_C()},{el:t,gain:n,stop:0}}),uC&&_C(.4)}aC.state!==`running`&&!document.hidden&&aC.resume(),uC&&cC[lC].el.paused&&cC[lC].el.play().catch(()=>{})}for(let e of[`pointerdown`,`pointerup`,`keydown`])addEventListener(e,gC,!0);document.addEventListener(`visibilitychange`,()=>{aC&&(document.hidden?aC.suspend():aC.resume())});function _C(e=2){let t=cC[lC],n=cC[lC^=1],r=ES[uC];pC(t.gain.gain,0,e),t.stop=setTimeout(()=>t.el.pause(),e*2e3),clearTimeout(n.stop),fC[uC]&&dC[uC]--;let[i,a]=r[dC[uC]++%r.length];n.el.src=`${wS}${i}.mp3`,n.el.currentTime=fC[uC]??a,delete fC[uC],pC(n.gain.gain,1,e),n.el.play().catch(()=>{})}function vC(e){wC||uC===e||(aC&&uC!==`menu`&&(fC[uC]=cC[lC].el.currentTime),uC=e,aC&&_C())}function yC(e,t=420){aC&&(pC(sC.frequency,t,.25),sC.frequency.setTargetAtTime(2e4,aC.currentTime+e,.35))}function q(e,t=1,n=0,r=1,i=0){let[a,o,s=1,c=`efekt`]=tC[Array.isArray(e)?e[Math.floor(Math.random()*e.length)]:e];if(!iC[c])return;let l=new AudioBufferSourceNode(aC,{buffer:iC[c],playbackRate:r*(1+(Math.random()-.5)*i)});l.connect(new GainNode(aC,{gain:s*t})).connect(oC.sfx),l.start(aC.currentTime+n,a,o)}var bC=[`hit1`,`hit2`,`hit3`],xC=[`agir1`,`agir2`,`agir3`],SC=[`yum1`,`yum2`,`yum3`,`yum4`],CC={tap:()=>{q(`tap`),q(`tik`,.35)},pick:()=>q(`pick`),land:()=>{q(`land`),q(`kon`,.8)},shuffle:()=>q(`shuffle`),end:()=>{q(`end`),q(`tas`,.7)},cutin:()=>{q(`kilic`,.45),q(`ruzgar`,.7)},hit:(e=2)=>{let t=Math.min(1.2,.6+e*.1);q(bC,t,0,1,.14),e>=4&&q(xC,t,0,.9,.1)},head:()=>{q(`kalkan`,.7,0,1.7),q(`tik`,.8,.03,1.4)},burst:()=>q(`ak`,.85),throw:()=>{q(`ruzgar`,.55,0,1.5,.2),q(`kilic`,.15,0,.8)},slam:()=>{q(xC,1,0,.8,.1),q(`patla`,.6,0,.8),q(`dokul`,.35,.05)},splat:()=>{q(`krema`,1,0,1,.1),q(`kon`,.3,0,.7)},thud:()=>{q(`agir1`,.9,0,1.15),q(`kapi`,.5)},slap:()=>{q(`yum1`,.8,0,1.3),q(`kon`,.5,0,1.3)},glass:()=>{q(`cam`,.9),q(`patla`,.4,0,1.2)},chomp:()=>q(`isir`,1.1,0,1,.1),card:()=>q(`kilic`,.28,0,1.7,.25),tick:()=>q(`tik`,.8,0,1.2,.2),clang:()=>{q(`boru`,.9,0,1,.08),q(`agir2`,.4)},steam:()=>{q(`su`,.9),q(`buhar`,.45,.1)},clap:()=>{q(`kapi`,1.2,0,1.4),q(`agir3`,.7)},engine:()=>q(`motor`,.8),scare:()=>{q(`cam`,1,0,.6),q(`patla`,1,0,.6),q(`kilic`,.8,0,.5)},punch:()=>q(SC,.6,0,1.1,.25),death:()=>{q(`cam`,.6),q(`kon`,.8,0,.8),q(`dokul`,.3,.12)},shield:()=>q(`kalkan`,.55),heal:()=>q(`sifa`,.5),coin:()=>q(`para`,.6),reel:()=>q(`tik`,.3,0,1.25,.12),fail:()=>q(`kapi`,1),charge:()=>{q(`yuksel`,1.1),q(`ruzgar`,.4,0,.5)},boom:()=>{q(`patla`,1.3),q(xC,1,0,.7),q(`gok`,.6,.05)},domain:()=>{q(`domain`),q(`patla`,.9)},collapse:()=>q(`cokus`,1),pulse:()=>q(`mars`,.9),stand:()=>q(`ruh`,1),stop:()=>q(`don`,.8),firework:()=>q(`patla`,.3,0,1.25,.5),fall:()=>{q(`kon`,.7,0,.8,.2),q(`dokul`,.25)},win:()=>q(`kazan`,.9),lose:()=>q(`kaybet`,.9)},wC=!1,TC=e=>{wC=e};function J(e,t){!wC&&aC?.state===`running`&&CC[e](t)}var EC=(e,t,n)=>new F(e,t,n),ew=e=>{e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),[e.material??[]].flat().forEach(e=>e.dispose())})},tw=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`#fff`),n.addColorStop(.35,`rgba(255,255,255,.85)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new mc(e)})();function nw(e,t,n=22,r=4,i=.3){let a=new Float32Array(n*3),o=[];for(let t=0;t<n;t++)e.toArray(a,t*3),o.push(EC(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(r*(.4+Math.random())));let s=new aa().setAttribute(`position`,new hi(a,3)),c=new oc({color:new R(t).multiplyScalar(2),map:tw,size:i,transparent:!0,depthWrite:!1,blending:2}),l=new dc(s,c);l.frustumCulled=!1,a7.add(l),U(.6,t=>{for(let r=0;r<n;r++)for(let n=0;n<3;n++)a[r*3+n]=e.getComponent(n)+o[r].getComponent(n)*t*.6-(n===1?2.2*t*t:0);s.attributes.position.needsUpdate=!0,c.opacity=1-t},H.out).then(()=>ew(l))}function rw(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new mc(r);return i.colorSpace=O,i}var iw={gece:()=>({geo:new fd(.035,6,5),per:16,mat:new uo({color:new R(2.4,2.1,.9),transparent:!0}),move:(e,t,n)=>{e.position.set(t.x+Math.sin(n*(.5+t.a)+t.b*9)*.6,.5+t.b*1.7+Math.sin(n*.9+t.a*9)*.25,t.z+Math.cos(n*(.4+t.b)+t.a*7)*.6),e.scale.setScalar(Math.max(0,Math.sin(n*(1.2+t.a)+t.b*20)))}}),uyku:()=>({geo:new ud(.55,.55),per:14,mat:new uo({transparent:!0,depthWrite:!1,map:rw(96,96,e=>{e.font=`78px "Dela Gothic One"`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=9,e.strokeStyle=`#1b2a86`,e.strokeText(`Z`,48,50),e.fillStyle=`#d5efff`,e.fillText(`Z`,48,50)})}),move:(e,t,n)=>{let r=(n*(.35+t.b*.35)+t.a*3.6)%3.6;e.position.set(t.x+Math.sin(n+t.a*9)*.3,r+.1,t.z),e.rotation.set(-.85,0,Math.sin(n*1.2+t.b*9)*.35),e.scale.setScalar(Math.min(1,r,(3.6-r)*1.2)*(.5+t.b*.8))}})};function aw(e,t){let n=new Td({roughness:.8,map:rw(128,128,e=>{e.fillStyle=`#8a5f33`,e.fillRect(0,0,128,128),e.fillStyle=`#6d4825`;for(let t=1;t<5;t++)e.fillRect(0,t*25.6-2,128,4);e.strokeStyle=`#a97a45`,e.lineWidth=17,e.strokeRect(8,8,112,112),e.beginPath(),e.moveTo(14,114),e.lineTo(114,14),e.stroke(),e.strokeStyle=`#4a2f17`,e.lineWidth=2,e.strokeRect(17,17,94,94)})}),r=new er;r.position.x=e;for(let[e,t,i,a,o]of[[-1.36,.29,-.12,.58,.12],[-1.38,.76,-.1,.36,.5],[1.38,.25,.1,.5,-.2]]){let s=new z(new vc(a,a,a),n);s.position.set(e,t,i),s.rotation.y=o,s.castShadow=!0,r.add(s)}let i=rw(256,128,e=>{e.fillStyle=`#2b2f26`,e.fillRect(0,0,256,128),e.fillStyle=`#0c1a0e`,e.fillRect(20,24,216,80),e.fillStyle=`#7dff8a`,e.font=`700 50px monospace`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`7355608`,128,66)}),a=new Td({color:`#2b2f26`,roughness:.6}),o=new z(new vc(.84,.16,.42),[a,a,new uo({map:i}),a,a,a]);o.position.y=.09;let s=new z(new fd(.06,10,8),new uo({color:`#7dff8a`}));s.position.set(.5,.12,0);let c=new z(new ud(1,1),new uo({transparent:!0,depthWrite:!1,depthTest:!1,map:rw(128,128,e=>{for(let[t,n]of[[14,`#06210c`],[8,`#6dff86`]]){e.strokeStyle=n,e.lineWidth=t,e.beginPath();for(let[t,n,r,i]of[[64,8,64,44],[64,84,64,120],[8,64,44,64],[84,64,120,64]])e.moveTo(t,n),e.lineTo(r,i);e.stroke()}})}));c.rotation.x=-.85,c.renderOrder=5,r.add(o,s,c);let l=[[0,1.65],[0,4.75],[.8,3.2],[0,1.65],[-.7,4.2]];return{group:r,step(e,n){r.scale.setScalar(n||.001),s.visible=e%1<.5;let i=Math.floor(e/1.4),a=Math.min(1,e%1.4*5),o=l[i%5],u=l[(i+1)%5],d=1-(1-a)**3;c.position.set(o[0]+(u[0]-o[0])*d,1.3,t*(o[1]+(u[1]-o[1])*d)),c.scale.setScalar(1.35-.45*d)}}}function ow(e,t,n){let{geo:r,mat:i,per:a,move:o}=iw[e]?.()??{per:0},s=t.flatMap(e=>Array.from({length:a},()=>({l:e,a:Math.random(),b:Math.random(),x:r7(e)+(Math.random()-.5)*(lb-.7),z:(Math.random()-.5)*t7*1.9}))),c=new ps(r,i,s.length);c.frustumCulled=!1;let l=new er;a&&l.add(c);let u=new En,d=new Set(t),f=0,p=e===`cs2`?aw(r7(t[0]),n):null;p&&l.add(p.group);let m=(e,t)=>{s.forEach((e,n)=>{o(u,e,t),d.has(e.l)||u.scale.setScalar(0),u.scale.multiplyScalar(f),u.updateMatrix(),c.setMatrixAt(n,u.matrix)}),c.instanceMatrix.needsUpdate=!0,p?.step(t,f)};return w4.add(m),{group:l,mask:e=>d=new Set(e),open:()=>U(2.2,e=>f=e,H.out),close:async()=>{await U(.5,e=>f=1-e),w4.delete(m)}}}function sw(){let e=nb({as:`eray`,color:`#d8c874`},d7),{armL:t,armR:n,u:r,fistGeo:i}=e.userData;i.dispose();let a=new er().add(e);e.position.set(0,-9,-cb-3),e.scale.setScalar(5.6);let o=0,s=(r,i)=>{t.rotation.set(-.2,0,-.35-Math.sin(i*1.2)*.04),n.rotation.set(-.5-1.6*o,0,.25+.5*o),e.rotation.y=Math.sin(i*.5)*.16};return w4.add(s),{group:a,mask(){},open:()=>U(2,t=>{e.position.y=-9+5.3*t},H.out),async hit(){await U(.18,e=>o=e,H.out),U(.5,e=>o=1-e)},async close(){await U(.7,t=>{r.uAlpha.value=1-t,e.position.y=-3.7-4*t},H.in),w4.delete(s)}}}function cw(e,t){let n=new Cd({uniforms:{uTime:d7,uA:{value:0},uC:{value:new R(t)}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uTime,uA;uniform vec3 uC;varying vec2 vUv;
      void main(){float n=sin(vUv.x*40.+uTime*2.)*sin(vUv.x*23.-uTime*1.3)*.5+.5;float y=clamp(vUv.y,0.,1.);
      float a=pow(1.-y,2.5)*(.35+.65*n)*.7+smoothstep(.03,0.,y)*1.2;gl_FragColor=vec4(uC*a*uA,1.);}`}),r=new er;for(let t of[-1,1]){if(e+t<0||e+t>=ab)continue;let i=(e+.5-ob+t/2)*lb,a=new ud(bb(i)*2,1.9,80,1),o=a.attributes.position;for(let e=0;e<o.count;e++)o.setZ(e,-xb(-o.getX(e)));let s=new z(a,n);s.position.set(i,.95,0),s.rotation.y=Math.PI/2,r.add(s)}return{group:r,set:e=>n.uniforms.uA.value=e}}var lw=new Map;function uw(){return[...lw.values()].filter(e=>e.power.scope===`map`).at(-1)?.power.style??null}async function dw(e){let t=e.wall&&U(.5,t=>e.wall.set(1-t)).then(()=>ew(e.wall.group));await Promise.all([e.decor.close(),t]),ew(e.decor.group)}var fw=[];function pw(e){fw=a7.children.filter(t=>t.userData.unit&&e(t.position));for(let e of lw.values())fw.push(e.decor.group);for(let e of fw)e.visible=!1}function mw(){for(let e of fw)e.visible=!0;fw=[]}var hw=(e,t=2.5)=>new Cd({uniforms:{uC:{value:new R(e)},uA:{value:1}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec3 vN,vV;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uC;uniform float uA;varying vec3 vN,vV;void main(){float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),${t.toFixed(1)});gl_FragColor=vec4(uC*f*uA*1.6,1.);}`});async function gw(e,t,n,r){let{power:i}=e.card,a=vv[i.style].color,o=i.scope===`map`,s=e.group.position,c=o?0:r7(e.lane),l=p9();yC(2.1),J(`charge`),n({kind:`Alan genişletme`,name:i.name,sub:o?`Bütün harita`:`Tek koridor`,color:a}),s9(.72,.6);let u=e.fig.userData,d=(e,t)=>{let n=u.armL.rotation.z,r=u.armR.rotation.z;return U(t,t=>{u.armL.rotation.z=n+(-e-n)*t,u.armR.rotation.z=r+(e*.22-r)*t},H.back)};d(1.8,.8),pw(e=>e.z>s.z+.5),await d9(EC(s.x-.5,.95,s.z+5.9*Math.max(1,l*.9)),EC(s.x-1.1/l,1.65,s.z),.75);let f=new z(new fd(1,28,20),new uo({color:new R(a).lerp(new R(`#fff`),.6).multiplyScalar(2.2)}));f.position.set(s.x,3.05,s.z);let p=new Float32Array(960),m=Array.from({length:160},()=>({d:EC(Math.random()-.5,Math.random()-.4,Math.random()-.5).normalize(),o:Math.random()})),h=new ac(new aa().setAttribute(`position`,new hi(p,3)),new bs({color:new R(a).multiplyScalar(1.8),transparent:!0,blending:2,depthWrite:!1}));h.frustumCulled=!1,a7.add(f,h),await U(1.1,e=>{f.scale.setScalar(.02+.2*e+Math.sin(e*60)*.012),m.forEach(({d:t,o:n},r)=>{let i=3.4*(1-(e*2.6+n)%1)+.15;for(let e=0;e<2;e++)for(let n=0;n<3;n++)p[r*6+e*3+n]=f.position.getComponent(n)+t.getComponent(n)*(i+e*(.12+i*.16))}),h.geometry.attributes.position.needsUpdate=!0,h.material.opacity=Math.min(1,e*3),m9(.05*e)},H.lin),ew(h),await U(.16,e=>f.scale.setScalar(.22*(1-e)+.01),H.in),mw(),T9(.55,.5),J(`domain`),vC(`alan`),m9(.55),E4||U(.9,e=>x9.uAb.value=.035*(1-e),H.out),ew(f),s9(0,1.6),nw(EC(s.x,2.2,s.z),a,60,9,.35);let g=[];for(let[e,n]of lw)t.forEach(e=>n.lanes.delete(e)),n.lanes.size?n.decor.mask(n.lanes):(lw.delete(e),g.push(dw(n)));let _={power:i,lanes:new Set(t),decor:i.style===`nobet`?sw():ow(i.style,t,e.side===0?-1:1),wall:o?null:cw(e.lane,a)};W(1.3).then(()=>n(`out`)),_.decor.mask(_.lanes),lw.set(e.uid,_),a7.add(_.decor.group),r();let v=new z(new fd(1,48,32),hw(a));v.position.copy(s),a7.add(v),U(1.5,e=>{v.scale.setScalar(.3+e*19),v.material.uniforms.uA.value=1-e},H.out).then(()=>ew(v)),_.wall&&(a7.add(_.wall.group),U(1.4,e=>_.wall.set(e))),i.style===`nobet`?d9(EC(3*l,4.5*l,17*l),EC(0,2.8,-6),1.7,H.out):i.style===`gece`?d9(EC(2.6*l,3.4*l,15.5*l),EC(-.4,5.8,-6),1.2,H.out):d9(o?EC(5.5*l,11*l,15.5*l):EC(c*.4+5*l,9.5*l,13*l),EC(c*.8,.3,0),1.7,H.out),await Promise.all([C7(t,i.style,s,EC(c,0,0),1.7),a9(uw(),i.style===`gece`?4.2:1.7),_.decor.open(),...g]),n(null),d(0,.5),await f9(.9)}async function _w(e,t){let n=lw.get(e);n&&(lw.delete(e),J(`collapse`),await Promise.all([C7(t,null,EC(t.length>1?0:r7(t[0]),0,0),EC(0,0,0),1.1),a9(uw(),1.1),dw(n)]))}function vw(e,t){let n=rw(128,128,e=>{e.font=`96px "Dela Gothic One"`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=16,e.strokeStyle=`#241a3a`,e.strokeText(`ゴ`,64,66),e.fillStyle=t,e.fillText(`ゴ`,64,66)});[[-1.5,.7],[-1.75,1.7],[-1.35,2.7],[1.45,.9],[1.8,1.9],[1.4,2.9]].forEach(([t,r],i)=>{let a=new ro(new ga({map:n,transparent:!0,depthTest:!1,opacity:0}));a.renderOrder=5,a.position.set(e.x+t,r,e.z),a7.add(a),U(2.3,n=>{let r=Math.min(1,Math.max(0,n*5-i*.35));a.material.opacity=r*(1-Math.max(0,n*6-5)),a.scale.setScalar(.55+.35*r),a.position.x=e.x+t*(1+n*.15)+Math.sin(n*70+i)*.025,a.material.rotation=Math.sin(n*60+i*2)*.06-t*.08},H.lin).then(()=>{a.removeFromParent(),a.material.dispose()})})}var yw={pos:[.6,.5,-.75],scale:1.16};async function bw(e,t,n){let r=e.card.power,i=e.group.position.clone(),a=nb(r,d7),{armL:o,armR:s,u:c,mat:l,fistGeo:u}=a.userData,d=Math.max(1,p9()*.9),f=e.side===0?-1:1;e.stand=a,yC(1.6),J(`stand`),n({kind:`Ruh`,name:`「${r.name}」`,color:r.color}),s9(.6,.4),d9(EC(i.x-1.9,.95,i.z+6.6*d),EC(i.x-1.3/d,1.75,i.z),.6),vw(i,r.color),pw(e=>e.z>i.z+.5),a7.add(a);let p=new z(new xc(.95,1.15,4.4,40,1,!0),hw(r.color,1.6));p.position.set(i.x,2,i.z-.3),a7.add(p),nw(EC(i.x,.2,i.z),r.color,40,5),await U(.85,e=>{a.position.set(i.x+.42*e,-1.4+1.95*e,i.z-.3-.6*e),a.scale.setScalar(.35+1*e),c.uAlpha.value=Math.min(1,e),o.rotation.set(-.5*e,0,-.75*e),s.rotation.set(-1.3*e,0,.35*e),p.material.uniforms.uA.value=Math.sin(Math.min(1,e)*Math.PI),p.rotation.y=e*3},H.back),ew(p),m9(.2),await W(.75),n(`out`),mw(),r.act===`barrage`?await xw(a,t,f,u,l,r.color,d):u.dispose(),r.act===`timestop`&&await Sw(a,i,d),n(null),s9(0,.6),e.group.add(a),a.position.sub(i);let m=a.position.clone(),h=a.scale.x,g=a.rotation.y,_=o.rotation.clone(),v=s.rotation.clone(),y=a.userData.rest??yw;U(.7,e=>{a.position.lerpVectors(m,EC(...y.pos),e),a.scale.setScalar(h+(y.scale-h)*e),a.rotation.y=g*(1-e),o.rotation.set(_.x+(-.4-_.x)*e,_.y*(1-e),_.z+(-.5-_.z)*e),s.rotation.set(v.x+(-.4-v.x)*e,v.y*(1-e),v.z+(.5-v.z)*e),c.uAlpha.value=1-.1*e}),await f9(.7)}async function xw(e,t,n,r,i,a,o){let{armL:s,armR:c}=e.userData,l=e.position.clone(),u=EC(t.x,.35,t.z-n*2.1),d=EC((u.x+t.x)/2,1.85,(u.z+t.z)/2);pw(e=>Math.abs(e.x-t.x)>1),d9(EC(d.x+7*o,3.1,d.z+3.2*o),d,.35,H.out),await U(.35,t=>{e.position.lerpVectors(l,u,t),e.rotation.y=n<0?Math.PI*t:0},H.in);let f=new ps(r,i,34),p=new En;f.frustumCulled=!1,a7.add(f);let m=Array.from({length:34},()=>({o:Math.random(),v:7+Math.random()*5,x:0,y:0,last:1})),h=0;await U(1.7,e=>{m.forEach((t,r)=>{let i=(e*t.v+t.o)%1;i<t.last&&(t.x=(Math.random()-.5)*1.5,t.y=.6+Math.random()*1.7),t.last=i,p.position.set(u.x+t.x*(.5+i*.5),1.7+(t.y-1.7)*i,u.z+n*(.4+i*1.5)),p.rotation.set(0,n<0?Math.PI:0,t.o*6),p.scale.setScalar(.65+Math.sin(i*Math.PI)*.45),p.updateMatrix(),f.setMatrixAt(r,p.matrix)}),f.instanceMatrix.needsUpdate=!0,s.rotation.x=-1.2+Math.sin(e*90)*.7,c.rotation.x=-1.2-Math.sin(e*90)*.7,e>h&&(h=e+.05,nw(EC(t.x+(Math.random()-.5)*.9,.5+Math.random()*1.2,t.z-n*.35),Math.random()<.5?`#ffffff`:a,9,5,.34),J(`punch`),m9(.14))},H.lin),f.removeFromParent(),f.dispose(),await U(.28,t=>{c.rotation.x=-1.2+2*t,e.rotation.x=-.25*t},H.out),await U(.09,t=>{c.rotation.x=.8-2.5*t,e.position.z=u.z+n*.7*t,e.rotation.x=-.25+.5*t},H.in),r.dispose(),T9(.5,.4),J(`boom`),m9(.7),nw(EC(t.x,1,t.z),a,70,10,.4),await W(.35),mw(),e.rotation.x=0,await U(.35,t=>e.position.lerpVectors(u,l,t))}async function Sw(e,t,n){let{armL:r,armR:i}=e.userData;await U(.25,e=>{r.rotation.set(-.5-e,0,-.75-.9*e),i.rotation.set(-1.3-.2*e,0,.35+1.3*e)},H.back),await Cw(t,n)}async function Cw(e=EC(0,0,0),t=Math.max(1,p9()*.9)){let n=()=>{let[t,n]=xS(EC(e.x,1.8,e.z));x9.uC.value.set(t/innerWidth,1-n/innerHeight)};yC(2.2,90),J(`stop`),m9(.4),d9(EC(0,13*t,14*t),EC(0,0,.6),1.1,H.out),await U(1.1,e=>{n(),x9.uGray.value=.02+e*2.4,T4.world=1-e},H.io),await W(.8),await U(.7,e=>{x9.uGray.value=2.4*(1-e),T4.world=e}),x9.uGray.value=0,T4.world=1}async function ww(e){let t=e.stand;if(!t)return;e.stand=null;let n=t.userData.u.uAlpha.value,r=t.position.y;await U(.5,e=>{t.userData.u.uAlpha.value=n*(1-e),t.position.y=r+e*.8}),t.userData.fistGeo.dispose(),ew(t)}async function Tw(e,t,n=.6){let r=new z(new cd(1.15,2),hw(t,1.4));r.position.set(e.x,.95,e.z),a7.add(r),await U(n,e=>{r.scale.setScalar(H.back(Math.min(1,e*2.5))||.01),r.material.uniforms.uA.value=1-e**3,r.rotation.y=e*2},H.lin),ew(r)}async function Ew(e,t){let n=vv[t].color,r=[...lw.values()].find(e=>e.power.style===t&&e.decor.hit);if(r){let e=Math.max(1,p9()*.9);await d9(EC(0,5.5*e,16*e),EC(0,2.6,-6),.45),await r.decor.hit()}for(let t of e)for(let e=0;e<3;e++)nw(EC(r7(t)+(Math.random()-.5)*2,.4,(Math.random()-.5)*t7*1.7),n,14,5);J(`pulse`),m9(.3),await W(.35),r&&await f9(.45)}var eT=Math.PI*2,tT=Math.random,nT=(e,t=.5,n=0,r)=>new Td({color:e,roughness:t,metalness:n,...r}),rT={side:2},iT=(e,t,n,r=.02)=>new S4(e,t,n,2,Math.min(r,e/3,t/3,n/3)),aT=(e,t,n,r=28)=>new xc(e,t,n,r),oT=(e,t=40)=>new ld(e.map(([e,t])=>new P(e,t)),t);function sT(e){let t=new er;for(let[n,r,i=[0,0,0],a=[0,0,0],o=1]of e){let e=new z(n,r);e.position.set(...i),e.rotation.set(...a),typeof o==`number`?e.scale.setScalar(o):e.scale.set(...o),e.castShadow=!0,t.add(e)}return t}var cT,lT=()=>cT??=rw(8,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#fff`),r.addColorStop(.35,`#888`),r.addColorStop(1,`#000`),e.fillStyle=r,e.fillRect(0,0,t,n)}),uT={halter(){let e=nT(`#d6dbe4`,.28,.45),t=nT(`#23242b`,.62),n=nT(`#e2372f`,.45),r=nT(`#f0c45a`,.3,.4),i=oT([[.1,-.09],[.52,-.09],[.6,-.11],[.68,-.09],[.7,0],[.68,.09],[.6,.11],[.52,.09],[.1,.09]],48).rotateZ(Math.PI/2),a=[[aT(.045,.045,3.1,16).rotateZ(Math.PI/2),e]];for(let e of[-1,1]){a.push([i,t,[e*.98,0,0]],[i,t,[e*1.2,0,0]],[i,t,[e*1.38,0,0],[0,0,0],[.7,.72,.72]]);for(let t of[.87,1.31])a.push([new pd(.46,.035,10,44).rotateY(Math.PI/2),n,[e*t,0,0]]);a.push([aT(.1,.1,.62,20).rotateZ(Math.PI/2),r,[e*1.2,0,0]])}return sT(a)},pasta(){let e=nT(`#fff3e2`,.45),t=nT(`#5a2d18`,.38),n=nT(`#ff7fae`,.4),r=nT(`#d4122c`,.18),i=nT(`#dfe5ee`,.25,.4),a=[[oT([[0,-.03],[.6,-.03],[.7,.03],[.68,.05],[0,.02]]),i],[oT([[0,0],[.54,0],[.56,.03],[.56,.3],[.52,.34],[0,.34]]),t,[0,.03,0]],[aT(.57,.57,.07,44),e,[0,.19,0]],[oT([[0,0],[.34,0],[.36,.03],[.36,.24],[.32,.28],[0,.28]]),n,[0,.37,0]],[oT([[0,0],[.13,.02],[.15,.08],[.09,.13],[.1,.17],[.03,.26],[0,.29]],20),e,[0,.64,0]],[new fd(.09,20,14),r,[0,.93,0]]],o=oT([[0,0],[.075,.01],[.085,.05],[.04,.09],[0,.14]],14);for(let t=0;t<14;t++){let n=t/14*eT;a.push([o,e,[Math.cos(n)*.47,.36,Math.sin(n)*.47]])}for(let t=0;t<9;t++){let n=t/9*eT;a.push([o,e,[Math.cos(n)*.27,.64,Math.sin(n)*.27],[0,0,0],.8])}for(let e=0;e<18;e++){let n=e/18*eT,r=.07+.09*Math.abs(Math.sin(e*2.7));a.push([new yc(.035,r,4,8),t,[Math.cos(n)*.355,.64-r/2,Math.sin(n)*.355]])}return sT(a)},disko(){let e=rw(1024,512,(e,t,n)=>{e.fillStyle=`#3a3d55`,e.fillRect(0,0,t,n);let r=[`#ffffff`,`#cfe2ff`,`#ffd0f0`,`#fff1b8`,`#b9fff2`,`#8f9ac0`,`#6c7498`];for(let i=0;i<22;i++)for(let a=0;a<44;a++)e.fillStyle=r[Math.floor(tT()*r.length)],e.fillRect(t/44*a+2,n/22*i+2,t/44-4,n/22-4)}),t=nT(`#c9ced8`,.3,.4),n=sT([[new fd(.62,44,22),new Td({map:e,emissive:`#ffffff`,emissiveMap:e,emissiveIntensity:.55,roughness:.2,metalness:.3,flatShading:!0})],[aT(.09,.12,.12,18),t,[0,.66,0]],[aT(.012,.012,7,6),t,[0,4.2,0]]]),r=aT(.04,.6,5.4,24).translate(0,-2.7,0);return[`#ff3d9a`,`#35d6ff`,`#ffd23d`,`#7dff6a`,`#a06bff`,`#ff7a2e`].forEach((e,t)=>{let i=new z(r,new uo({color:e,transparent:!0,opacity:.75,alphaMap:lT(),depthWrite:!1,side:2}));i.rotation.set(.95,t/6*eT,0,`YXZ`),n.add(i)}),n},liste(){let e=rw(384,512,(e,t,n)=>{e.fillStyle=`#f7f1df`,e.fillRect(0,0,t,n),e.fillStyle=`#b3261e`,e.font=`700 50px "Barlow Condensed", sans-serif`,e.textAlign=`center`,e.fillText(`NÖBET LİSTESİ`,t/2,92),e.textAlign=`left`,e.font=`600 30px "Barlow Condensed", sans-serif`;for(let n=0;n<8;n++){let r=150+n*42;e.fillStyle=`#c9bfa2`,e.fillRect(28,r+12,t-56,2),e.fillStyle=`#2b2a26`,e.fillText(`${String(n*3).padStart(2,`0`)}.00`,34,r),e.fillText(`Sen`,150,r),e.strokeStyle=`#b3261e`,e.lineWidth=6,e.beginPath(),e.moveTo(300,r-22),e.lineTo(324,r+2),e.moveTo(324,r-22),e.lineTo(300,r+2),e.stroke()}}),t=nT(`#6b4526`,.6),n=nT(`#ccd2db`,.28,.45),r=new Td({map:e,roughness:.85,...rT});return sT([[iT(1.02,1.36,.06,.03),t],[new ud(.9,1.2),r,[0,-.03,.034]],[new ud(.9,1.2),r,[0,-.03,-.034],[0,Math.PI,0]],[iT(.42,.13,.1,.03),n,[0,.62,.05]],[aT(.05,.05,.46,14).rotateZ(Math.PI/2),n,[0,.69,.05]]])},corap(){let e=rw(512,128,(e,t,n)=>{e.fillStyle=`#ece8dc`,e.fillRect(0,0,t,n);for(let[t,r]of[[34,`#2f6fe0`],[66,`#d63a34`],[98,`#2f6fe0`]])e.fillStyle=r,e.fillRect(t,0,18,n);e.fillStyle=`#b9b4a4`,e.fillRect(440,0,72,n),e.fillRect(268,34,60,60);for(let t=0;t<26;t++)e.fillStyle=`rgba(${100+tT()*40},${104+tT()*30},60,${.08+tT()*.16})`,e.beginPath(),e.ellipse(180+tT()*330,tT()*n,8+tT()*26,6+tT()*16,tT()*3,0,eT),e.fill();e.strokeStyle=`rgba(70,64,48,.16)`,e.lineWidth=1.5;for(let r=0;r<n;r+=6){e.beginPath();for(let n=0;n<=t;n+=6)e.lineTo(n,r+(n%12?3:0));e.stroke()}}),t=new sl([[0,.78,0],[.01,.4,0],[0,.06,0],[.09,-.2,0],[.36,-.3,0],[.66,-.31,0],[.8,-.3,0]].map(e=>new F(...e))),n=new md(t,48,1,20),r=n.attributes.position,i=new F,a=new F;for(let e=0;e<=48;e++){let n=e/48,o=(.2+.05*Math.exp(-(((n-.56)/.13)**2))-.02*n)*Math.sqrt(Math.max(1e-4,1-Math.max(0,(n-.86)/.14)**2))*(1+.05*Math.sin(n*40)*(n<.55?1:.3));t.getPointAt(n,i);for(let t=0;t<=20;t++){let n=e*21+t;a.fromBufferAttribute(r,n).sub(i).multiplyScalar(o).add(i),r.setXYZ(n,a.x,a.y,a.z*.72)}}return n.computeVertexNormals(),sT([[n,new Td({map:e,roughness:.95,...rT})],[new pd(.2,.035,10,28).rotateX(Math.PI/2),nT(`#ddd8ca`,.95),[0,.78,0],[0,0,0],[1,1,.72]]])},kart:()=>dT(`#f8f4ea`,`#c3182b`,`#c3182b`,`K`),altinKart:()=>dT(`#17121f`,`#f3c65a`,`#f3c65a`,`A`),boru(){let e=nT(`#c9703a`,.5,.25),t=nT(`#d9ab4c`,.45,.25),n=nT(`#d6322b`,.4),r=new yl,i=(e,t)=>new F(e,t,0);r.add(new ml(i(-.95,.12),i(.42,.12))),r.add(new gl(i(.42,.12),i(.72,.12),i(.72,-.2))),r.add(new ml(i(.72,-.2),i(.72,-.62)));let a=[[new md(r,60,.12,22),e,[0,0,0]]];for(let[e,n,r]of[[-.93,.12,Math.PI/2],[.36,.12,Math.PI/2],[.72,-.24,0],[.72,-.6,0]])a.push([aT(.19,.19,.13,6),t,[e,n,0],[0,0,r]]);a.push([aT(.04,.04,.3,12),t,[-.25,.32,0]],[new pd(.19,.038,10,28).rotateX(Math.PI/2),n,[-.25,.46,0]]);for(let e=0;e<2;e++)a.push([aT(.025,.025,.38,8).rotateZ(Math.PI/2),n,[-.25,.46,0],[0,e*Math.PI/2,0]]);return sT(a)},klaket(){let e=new Td({map:rw(512,64,(e,t,n)=>{e.fillStyle=`#15151a`,e.fillRect(0,0,t,n),e.fillStyle=`#f4f2ec`;for(let t=-1;t<7;t++)e.beginPath(),e.moveTo(t*90,n),e.lineTo(t*90+45,n),e.lineTo(t*90+85,0),e.lineTo(t*90+40,0),e.fill()}),roughness:.4}),t=nT(`#17171c`,.5),n=new Td({roughness:.5,map:rw(640,448,(e,t,n)=>{e.fillStyle=`#1b1b21`,e.fillRect(0,0,t,n),e.strokeStyle=e.fillStyle=`#f4f2ec`,e.lineWidth=5,e.strokeRect(18,18,t-36,n-36),e.textAlign=`center`,e.font=`104px "Dela Gothic One", sans-serif`,e.fillText(`ABSOLUTE`,t/2,170,560),e.fillText(`CINEMA`,t/2,290,560),e.beginPath(),e.moveTo(18,328),e.lineTo(t-18,328),e.stroke(),e.font=`700 44px "Barlow Condensed", sans-serif`,e.fillText(`YÖNETMEN: ERAY`,t/2,390)})}),r=new er,i=sT([[iT(1.7,1.2,.08),t],[new ud(1.64,1.14),n,[0,0,.045]],[iT(1.7,.2,.1),t,[0,.7,0]],[new ud(1.66,.18),e,[0,.7,.055]]]),a=sT([[iT(1.7,.2,.1),t,[.85,.1,0]],[new ud(1.66,.18),e,[.85,.1,.055]]]);return a.position.set(-.85,.8,0),r.add(i,a)},teker(){let e=nT(`#26262c`,.75),t=nT(`#d9dee7`,.25,.45),n=nT(`#ff7a22`,.35),r=[[new pd(.72,.2,18,56),e],[new pd(.53,.05,12,48),t],[aT(.13,.13,.34,22).rotateX(Math.PI/2),t],[new pd(.3,.035,8,36),n,[0,0,.12]]];for(let t=0;t<36;t++){let n=t/36*eT;for(let t of[-1,1])r.push([iT(.1,.05,.13,.015),e,[Math.cos(n)*.915,Math.sin(n)*.915,t*.075],[0,t*.35,n+Math.PI/2]])}for(let e=0;e<10;e++){let n=e/10*eT;r.push([aT(.028,.034,.44,10),t,[Math.cos(n)*.32,Math.sin(n)*.32,0],[0,0,n-Math.PI/2]])}let i=sT(r);return i.children.forEach(e=>{e.geometry=e.geometry.clone().applyQuaternion(e.quaternion).translate(...e.position).rotateY(Math.PI/2),e.position.set(0,0,0),e.quaternion.identity()}),i},kasket(){let e=new Td({roughness:.95,...rT,map:rw(256,256,(e,t,n)=>{e.fillStyle=`#6a6d7c`,e.fillRect(0,0,t,n),e.lineWidth=3;for(let r=0;r<t;r+=16)for(let t=-16;t<n;t+=8)e.strokeStyle=t/8%2?`#8c90a4`:`#4c4f5e`,e.beginPath(),e.moveTo(r,t),e.lineTo(r+8,t+8),e.lineTo(r+16,t),e.stroke()})}),t=new xc(.62,.62,.05,40,1,!1,-1.15,2.3);return sT([[oT([[.5,0],[.63,.06],[.68,.16],[.6,.27],[.36,.33],[0,.35]],44),e,[0,0,0],[-.1,0,0],[1,1,1.12]],[aT(.52,.52,.07,40),e],[t,nT(`#4d505e`,.9),[0,0,.26],[.16,0,0]],[new fd(.05,14,10),e,[0,.36,-.03]]])},buket(){let e=nT(`#d5173a`,.55,0,rT),t=nT(`#9d0b28`,.6,0,rT),n=nT(`#3f8a3a`,.6,0,rT),r=nT(`#fdf6ee`,.7,0,rT),i=nT(`#f2c25a`,.35,.2),a=new fd(.17,14,10,0,2.3,.35,1.5),o=[[oT([[.06,-.85],[.14,-.5],[.34,-.1],[.56,.1]],30),r],[new pd(.15,.035,10,24).rotateX(Math.PI/2),i,[0,-.46,0]]],s=(n,r,i,s)=>{for(let c=0;c<9;c++){let l=c<3?.45:c<6?.75:1;o.push([a,c%2?e:t,[n,r,i],[l*.25,c*2.2,0],[s*l,s*(1.25-l*.3),s*l]])}};s(0,.26,0,1.15);for(let e=0;e<7;e++){let t=e/7*eT;s(Math.cos(t)*.33,.13,Math.sin(t)*.33,1.05),o.push([new fd(.17,12,8),n,[Math.cos(t+.45)*.5,.06,Math.sin(t+.45)*.5],[0,-t,.5],[1,.12,.5]])}return sT(o)},tugla(){let e=nT(`#e23a30`,.3),t=[[iT(1.7,1,1.1,.05),e]];for(let n of[-.56,0,.56])for(let r of[-.27,.27])t.push([aT(.17,.17,.16,26),e,[n,.57,r]]);return sT(t)}};function dT(e,t,n,r){let i=rw(256,360,(i,a,o)=>{i.fillStyle=e,i.fillRect(0,0,a,o),i.strokeStyle=n,i.lineWidth=7,i.strokeRect(14,14,a-28,o-28),i.fillStyle=t,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`150px serif`,i.fillText(`♦`,a/2,o/2+6);for(let e of[0,Math.PI])i.save(),i.translate(a/2,o/2),i.rotate(e),i.font=`700 58px serif`,i.fillText(r,-86,-132),i.restore()}),a=new Td({map:i,roughness:.35,emissive:`#ffffff`,emissiveMap:i,emissiveIntensity:.18}),o=nT(n,.5);return sT([[new vc(.56,.8,.02),[o,o,o,o,a,a]]])}var fT={},pT=e=>fT[e]??=uT[e]();function mT(e){let t=pT(e).clone();return a7.add(t),t}async function hT(e,t=.2){let n=e.scale.x;t&&await U(t,t=>e.scale.setScalar(n*(1-t)||.001)),e.removeFromParent()}var gT=(e,t,n)=>{let r=new ud(e,t,4,4),i=r.attributes.position;for(let r=0;r<i.count;r++)i.setZ(r,n*(i.getX(r)/e)**2*4+n*.5*(i.getY(r)/t)**2*4);return r.computeVertexNormals(),r},_T=(e,t=128,n=128)=>new Td({map:rw(t,n,e),roughness:.8,...rT}),vT={shell:{n:48,life:3.2,g:13,y:.07,size:1.15,tip:1,make:()=>[oT([[0,-.15],[.065,-.15],[.065,-.12],[.05,-.11],[.055,.06],[.035,.1],[.035,.15]],10),nT(`#e0a13a`,.3,.5,{emissive:`#7a4300`,emissiveIntensity:.9,...rT})]},rock:{n:40,life:1.6,g:15,y:.08,size:1,make:()=>[new wc(.14,1),nT(`#8d7a62`,.95)]},cream:{n:40,life:1.3,g:11,y:.05,size:1,dead:1,colors:[`#fff3e2`,`#fff3e2`,`#ff8fb8`,`#5a2d18`],make:()=>[new fd(.12,12,8).scale(1,.75,1),nT(`#ffffff`,.4)]},mirror:{n:48,life:1.5,g:9,y:.05,size:1,colors:[`#ffffff`,`#ff8ad0`,`#7fe4ff`,`#ffe37a`,`#a9ff9a`],make:()=>[new vc(.15,.15,.03),nT(`#ffffff`,.15,.2,{emissive:`#ffffff`,emissiveIntensity:.25})]},paper:{n:20,life:2,g:5,slow:1.3,y:.05,size:1,make:()=>[gT(.42,.56,.05),_T((e,t,n)=>{e.fillStyle=`#f7f1df`,e.fillRect(0,0,t,n),e.fillStyle=`#b3261e`,e.fillRect(24,14,80,9),e.fillStyle=`#8a8270`;for(let t=0;t<7;t++)e.fillRect(14,36+t*12,100-t%3*14,4)})]},bill:{n:24,life:2,g:5,slow:1.2,y:.05,size:1,make:()=>[gT(.56,.28,.05),_T((e,t,n)=>{e.fillStyle=`#6fae7c`,e.fillRect(0,0,t,n),e.strokeStyle=`#2f6b42`,e.lineWidth=8,e.strokeRect(8,6,t-16,n-12),e.fillStyle=`#2f6b42`,e.beginPath(),e.arc(t/2,n/2,17,0,eT),e.fill()},128,64)]},petal:{n:48,life:2,g:5,slow:1.1,y:.05,size:1,colors:[`#e01a40`,`#b50f30`,`#ff5a7a`,`#fff1ee`],make:()=>[gT(.24,.28,.06),nT(`#ffffff`,.6,0,rT)]},drop:{n:64,life:.95,g:12,y:.03,size:1,dead:1,make:()=>[new fd(.075,10,8),nT(`#8fd6ff`,.1,0,{emissive:`#2f8fd6`,emissiveIntensity:.5})]},chip:{n:32,life:1.9,g:12,y:.05,size:1,colors:[`#ffd25a`,`#d6232f`,`#ffd25a`,`#1f1a26`],make:()=>[aT(.15,.15,.05,24),nT(`#ffffff`,.3,.15)]},brick:{n:40,life:1.9,g:13,y:.1,size:1,colors:[`#e23a30`,`#ffd12e`,`#2f7fe8`,`#3cb44a`,`#ff8a1f`],make:()=>[iT(.3,.2,.3,.03),nT(`#ffffff`,.3)]}},yT=new En,bT=new R,xT={};function ST(e){if(xT[e])return xT[e];let t=vT[e],[n,r]=t.make(),i=new ps(n,r,t.n);i.frustumCulled=i.visible=!1,yT.scale.setScalar(0),yT.updateMatrix();for(let e=0;e<t.n;e++)i.setMatrixAt(e,yT.matrix),t.colors&&i.setColorAt(e,bT.set(t.colors[e%t.colors.length]));return a7.add(i),xT[e]={...t,m:i,next:0,bits:Array.from({length:t.n},()=>({age:t.life,p:new F,v:new F,r:new F,w:0,k:1}))}}function CT(e,t,n,{push:r=[0,3,0],wide:i=2.4,size:a=1}={}){let o=ST(e);o.m.visible=!0;for(let e=0;e<n;e++){let e=o.bits[o.next++%o.n];e.age=-tT()*.04,e.p.copy(t),e.v.set(r[0]+(tT()-.5)*2*i,r[1]*(.6+tT()*.7),r[2]+(tT()-.5)*2*i),e.r.set(tT()*6,tT()*6,tT()*6),e.w=6+tT()*10,e.k=a*(.7+tT()*.6)}}w4.add(e=>{for(let t of Object.values(xT)){if(!t.m.visible)continue;let n=!1;t.bits.forEach((r,i)=>{r.age>t.life||(r.age+=e,n=!0,r.v.y-=t.g*e,t.slow&&r.v.y<-t.slow&&(r.v.y=-t.slow,r.v.x+=Math.sin(r.age*6+i)*3*e,r.v.x*=.97,r.v.z*=.96),r.p.addScaledVector(r.v,e),r.p.y<t.y&&(r.p.y=t.y,r.v.set(r.v.x*.5,t.dead||t.slow||r.v.y>-1.2?0:-r.v.y*.42,r.v.z*.5),r.w*=t.slow?0:.5,t.tip||t.slow)&&(r.r.x=Math.PI/2),r.r.x+=r.p.y>t.y+.01?r.w*e:0,r.r.z+=r.w*.6*e,yT.position.copy(r.p),yT.rotation.set(r.r.x,r.r.y,r.r.z),yT.scale.setScalar(t.size*r.k*Math.max(0,Math.min(1,(t.life-r.age)*3))),yT.updateMatrix(),t.m.setMatrixAt(i,yT.matrix))}),t.m.instanceMatrix.needsUpdate=!0,t.m.visible=n}});var wT=(e,t,n,r,i,a=0)=>{e.beginPath();for(let o=0;o<n*2;o++){let s=(o%2?i:r)*(1-.18*(o*7%5)/5),c=a+o/(n*2)*eT;e.lineTo(t/2+Math.cos(c)*s,t/2+Math.sin(c)*s)}e.closePath()},TT=(e,t)=>{e.fillStyle=`#fffdf6`,e.strokeStyle=`#2a1a2e`,e.lineWidth=t*.022,e.lineJoin=`round`;for(let[n,r]of[[.12,.4],[.31,.78],[.5,.5],[.69,.78],[.88,.4]]){let i=n*t,a=t*.095,o=t*.1,s=o+r*t;e.beginPath(),e.moveTo(i-a,o),e.quadraticCurveTo(i,o-t*.06,i+a,o),e.quadraticCurveTo(i+a*.9,o+r*t*.6,i,s),e.quadraticCurveTo(i-a*.9,o+r*t*.6,i-a,o),e.closePath(),e.fill(),e.stroke()}},ET={duman:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,.85)`),n.addColorStop(.5,`rgba(255,255,255,.4)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},alev:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);n.addColorStop(0,`#fff`),n.addColorStop(.2,`#ffe08a`),n.addColorStop(.6,`rgba(255,140,30,.9)`),n.addColorStop(1,`rgba(255,110,0,0)`),e.fillStyle=n,wT(e,t,7,t*.48,t*.19),e.fill()},vurus:(e,t)=>{e.fillStyle=`#ff9a1f`,wT(e,t,9,t*.49,t*.25,.2),e.fill(),e.fillStyle=`#ffe27a`,wT(e,t,9,t*.38,t*.19,.2),e.fill(),e.fillStyle=`#fff`,wT(e,t,9,t*.25,t*.12,.2),e.fill()},catlak:(e,t)=>{let n=t/2;for(let[r,i]of[[11,`rgba(24,16,12,.92)`],[4,`rgba(120,88,58,.75)`]]){e.strokeStyle=i,e.lineWidth=r,e.lineJoin=`round`;for(let r=0;r<13;r++){let i=r/13*eT,a=t*.09,o=n+Math.cos(i)*a,s=n+Math.sin(i)*a;e.beginPath(),e.moveTo(o,s);for(let n=1;n<6;n++)i+=Math.sin(r*5.3+n*2.9)*.32,a=t*(.05+(.02+.045*(r*3%4)/3)),o+=Math.cos(i)*a,s+=Math.sin(i)*a,e.lineTo(o,s);e.stroke()}}},krema:(e,t)=>{let n=t/2,r=(r,i,a)=>{e.beginPath(),e.arc(n+r*t,n*.94+i*t,a*t,0,eT),e.fill()},i=i=>{r(0,0,.23*i);for(let e=0;e<11;e++){let t=e/11*eT+e%3*.13,n=.2+.035*(e*5%4);r(Math.cos(t)*n*i,Math.sin(t)*n*i,(.055+.018*(e*7%3))*i)}for(let[r,a,o]of[[-.17,.2,.17],[.02,.24,.24],[.17,.18,.13]])e.beginPath(),e.roundRect(n+r*t-t*.035*i,n+(a-.12)*t,t*.07*i,(o+.1)*t*i,t*.035),e.fill()};e.fillStyle=`#e3c7a4`,i(1.05),e.fillStyle=`#fff8ec`,i(.96),e.fillStyle=`#ff8fb8`;for(let[r,i,a]of[[-.12,-.1,.045],[.13,-.03,.035],[.02,.08,.05]])e.beginPath(),e.arc(n+r*t,n+i*t,a*t,0,eT),e.fill();e.fillStyle=`#d4122c`,e.beginPath(),e.arc(n+.03*t,n-.15*t,.05*t,0,eT),e.fill()},ustdis:(e,t)=>TT(e,t),altdis:(e,t)=>{e.translate(0,t),e.scale(1,-1),TT(e,t)},rune:(e,t)=>{let n=t/2;e.strokeStyle=`#ff3a2e`,e.fillStyle=`#ffb199`,e.shadowColor=`#ff2010`,e.shadowBlur=16;for(let[r,i]of[[.46,9],[.4,4],[.2,6]])e.lineWidth=i,e.beginPath(),e.arc(n,n,r*t,0,eT),e.stroke();e.lineWidth=6;for(let r of[0,Math.PI]){e.beginPath();for(let i=0;i<4;i++){let a=r+i/3*eT-Math.PI/2;e.lineTo(n+Math.cos(a)*t*.4,n+Math.sin(a)*t*.4)}e.stroke()}for(let r=0;r<18;r++){let i=r/18*eT;e.save(),e.translate(n+Math.cos(i)*t*.43,n+Math.sin(i)*t*.43),e.rotate(i),e.fillRect(-5,-9,10,5),e.fillRect(-5,r%3?0:4,10,5),e.restore()}},iz:(e,t)=>{e.fillStyle=`rgba(18,14,14,.85)`;for(let n=0;n<16;n++)for(let r of[-1,1])e.save(),e.translate(t/2+r*t*.2,(n+.5)*(t/16)),e.rotate(r*.5),e.fillRect(-t*.17,-t*.018,t*.34,t*.036),e.restore()},halka:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,t*.3,t/2,t/2,t*.5);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.72,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},kungfu:(e,t)=>{e.font=`900 ${t*.46}px "Yu Mincho", "SimSun", "Songti SC", "Noto Serif CJK SC", serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=20,e.strokeStyle=`#7a3200`,e.strokeText(`功夫`,t/2,t/2),e.fillStyle=`#ffd766`,e.fillText(`功夫`,t/2,t/2)},yarasa:(e,t)=>{e.fillStyle=`#140d1f`,e.strokeStyle=`#8a63d6`,e.lineWidth=5,e.beginPath();let n=t/100;for(let[t,r]of[[50,34],[46,26],[43,36],[34,40],[24,28],[4,30],[12,42],[14,56],[24,52],[31,62],[38,56],[50,74],[62,56],[69,62],[76,52],[86,56],[88,42],[96,30],[76,28],[66,40],[57,36],[54,26]])e.lineTo(t*n,r*n);e.closePath(),e.stroke(),e.fill(),e.fillStyle=`#fff`;for(let t of[47,53])e.beginPath(),e.arc(t*n,41*n,1.5*n,0,eT),e.fill()},kalp:(e,t)=>{e.fillStyle=`#ff4f7d`,e.strokeStyle=`#fff`,e.lineWidth=9;let n=t/2;e.beginPath(),e.moveTo(n,t*.85),e.bezierCurveTo(-t*.1,t*.5,t*.18,t*.02,n,t*.3),e.bezierCurveTo(t*.82,t*.02,t*1.1,t*.5,n,t*.85),e.stroke(),e.fill()}},eE={},tE=e=>eE[e]??=rw(256,256,ET[e]),nE=new ud(1,1).rotateX(-Math.PI/2);function rE(e,t,n,{flat:r=!1,color:i=`#ffffff`,turn:a=0,tall:o=1,front:s=!0}={}){let c={map:tE(e),color:i,transparent:!0,depthWrite:!1},l=r?new z(nE,new uo(c)):new ro(new ga({...c,depthTest:!s,rotation:a}));return l.position.copy(t),r&&(l.rotation.y=a),l.scale.set(n,r?1:n*o,n*o),l.renderOrder=r?1:6,a7.add(l),l.userData.off=async(e=.3)=>{await U(e,e=>l.material.opacity=1-e),l.removeFromParent(),l.material.dispose()},l}function iE(e,t,n=6,r=1,i=.9){for(let a=0;a<n;a++){let n=e.clone().add(new F((tT()-.5)*r,(tT()-.3)*r*.6,(tT()-.5)*r)),a=new F((tT()-.5)*r,i*(.6+tT()),(tT()-.5)*r),o=rE(`duman`,n,.1,{color:t,front:!1});U(.7+tT()*.5,e=>{o.position.copy(n).addScaledVector(a,e),o.scale.setScalar(r*(.4+e)),o.material.opacity=.75*(1-e)}).then(()=>{o.removeFromParent(),o.material.dispose()})}}var aE=(e,t,n)=>new F(e,t,n),oE=Math.random,sE=e=>e;function cE(e,t,n,r,{arc:i=0,spin:a=[0,0,0],side:o=0,e:s=sE,step:c}={}){let l=[e.rotation.x,e.rotation.y,e.rotation.z];return U(r,r=>{e.position.lerpVectors(t,n,r);let s=Math.sin(r*Math.PI);e.position.y+=s*i,e.position.x+=s*o,e.rotation.set(l[0]+a[0]*r,l[1]+a[1]*r,l[2]+a[2]*r),c?.(r)},s)}var lE=(e,t=.3)=>{let n=e.group.position.clone();return U(t,t=>e.group.position.lerpVectors(n,e.home,t))};async function uE({v:e,dir:t},n=1){await U(.13,r=>{e.group.position.z=e.home.z-t*.32*n*r}),J(`throw`),U(.1,r=>{e.group.position.z=e.home.z+t*(-.32+.6*r)*n}).then(()=>lE(e))}var dE=({v:e,dir:t})=>e.home.clone().add(aE(.35,1.15,t*.35)),fE=({to:e},t=1)=>aE(e.x,t,e.z).lerp(o7.position,.085),pE=(e,t=.16)=>{if(!e)return;let n=e.home.x;U(.25,r=>{e.group.position.x=n+Math.sin(r*26)*t*(1-r)})},mE=(e,t,n,r=1)=>cE(e,e.position.clone(),aE(e.position.x+t,.2,e.position.z+n),.45,{arc:r,spin:[3,2,5]}).then(()=>hT(e)),hE=6,gE,_E,vE=[[0,-.25],[.02,-.1],[-.05,.1],[.04,.32],[.16,.5],[.3,.58],[.2,.62],[-.08,.6],[-.3,.64],[-.36,.58]],yE=(e,t,n)=>async r=>{await uE(r);let i=dE(r);await Promise.all(Array.from({length:t},async(a,o)=>{await W(o*.07);let s=mT(e),c=t>1?o/(t-1)-.5:0,l=fE(r,.95+o%3*.28).add(aE(c*.95,0,0));o&&J(`card`),s.rotation.set(-1.45,0,oE()*3),await cE(s,i,l,.2,{side:c*1.5,spin:[0,0,14]}),s.rotation.set(-.35+oE()*.3,c*1.2,-c*1.3+(oE()-.5)*.5),J(`tick`),m9(.08),n&&CT(`chip`,l,3,{push:[0,4,-r.dir],wide:2}),W(.55+oE()*.25).then(()=>cE(s,l,aE(l.x+c,.1,l.z-r.dir*.5),.3,{spin:[2,1,3],e:H.in})).then(()=>hT(s,.12))})),pE(r.foe)},bE={serhat:async function({v:e,foe:t,to:n,dir:r}){if(!gE){let e=new vc(.09,.09,1),t=new uo({color:new R(4,2.3,.5)});gE=Array.from({length:hE},()=>{let n=new z(e,t);return n.visible=!1,a7.add(n),n}),(_E=rE(`alev`,aE(0,0,0),1)).material.color.setScalar(2.2),_E.visible=!1}let i=e.home.clone().add(aE(.5,1.05,r*.35)),a=e.fig.rotation.z;await U(.14,t=>{e.group.position.z=e.home.z+r*.18*t}),J(`burst`),vE.forEach(async([o,s],c)=>{await W(c*.08),m9(.05),CT(`shell`,i,1,{push:[1.9,3.2,0],wide:.7}),_E.visible=!0,_E.position.copy(i),_E.material.rotation=oE()*6,_E.scale.setScalar(1.3+oE()*.6),e.fig.rotation.z=a+(oE()-.5)*.09,e.group.position.z=e.home.z+r*(.18-oE()*.12),W(.045).then(()=>{_E.visible=!1});let l=n.clone().add(aE(o,1.05+s*.8,0)),u=gE[c%hE];u.visible=!0,u.scale.z=1.5,u.position.copy(i),u.lookAt(l),await U(.09,e=>u.position.lerpVectors(i,l,e),sE),u.visible=!1,t&&(t.group.position.x=t.home.x+(oE()-.5)*.12),c%2&&nw(l,`#ffc83d`,6,2.6,.2)}),await W(vE.length*.08+.12),e.fig.rotation.z=a,t&&(t.group.position.x=t.home.x),lE(e)},arhan:async function(e){let t=mT(`halter`),n=aE(e.to.x,5.2,e.to.z),r=aE(e.to.x,.75,e.to.z);t.position.copy(n),U(.24,t=>{e.v.group.position.y=.45*Math.sin(t*Math.PI)}),await U(.26,e=>{t.scale.setScalar(.2+.95*e),t.rotation.z=(1-e)*1.6},H.back),J(`throw`),await cE(t,n,r,.17,{e:H.in}),J(`slam`),m9(.45);let i=rE(`catlak`,aE(e.to.x,.06,e.to.z),4.2,{flat:!0,turn:oE()*6});W(1.1).then(()=>i.userData.off(.5)),CT(`rock`,aE(e.to.x,.2,e.to.z),18,{push:[0,5,0],wide:3}),iE(aE(e.to.x,.3,e.to.z),`#cdb99a`,7,1.1,.5),cE(t,r,aE(r.x,.75,r.z),.28,{arc:.5,spin:[0,0,.12]}).then(()=>hT(t,.25))},hasan:async function(e){await uE(e);let t=mT(`pasta`),n=fE(e,1.15);t.scale.setScalar(1.15),await cE(t,dE(e),n,.4,{arc:1.3,spin:[e.dir*1.5,5,0]}),hT(t,0),J(`splat`),m9(.2),CT(`cream`,n,26,{push:[0,3.6,-e.dir*1.2],wide:2.6});let r=rE(`krema`,n,.6);U(.16,e=>r.scale.setScalar(.6+1.7*e),H.back).then(()=>U(.8,e=>{r.position.y=n.y-.35*e*e})).then(()=>r.userData.off(.35))},emre:async function(e){let t=mT(`disko`),n=aE(e.to.x,6.4,e.to.z),r=aE(e.to.x,3.1,e.to.z);s9(.5,.2),J(`charge`),await cE(t,n,r,.28,{spin:[0,2,0],e:H.out}),await U(.45,e=>{t.rotation.y=2+e*7,t.scale.setScalar(1+Math.sin(e*12)*.05)},sE),t.children[2].visible=!1,await cE(t,r,aE(e.to.x,1.2,e.to.z),.14,{spin:[0,1.5,0],e:H.in}),hT(t,0),J(`glass`),m9(.35),T9(.25,.3),s9(0,.6),CT(`mirror`,aE(e.to.x,1.3,e.to.z),44,{push:[0,4.5,0],wide:3.4,size:1.35});for(let t of[`#ff3d9a`,`#35d6ff`,`#ffd23d`])nw(aE(e.to.x,1.4,e.to.z),t,12,5,.3)},eray:async function(e){await uE(e);let t=mT(`liste`),n=fE(e,1.25);t.rotation.x=-1.2,await cE(t,dE(e),n,.34,{arc:.35,spin:[0,0,19],side:.5}),J(`slap`),m9(.22),CT(`paper`,n,11,{push:[0,3.4,-e.dir*.8],wide:2.2}),pE(e.foe),t.rotation.set(-.5,0,.12),W(.4).then(()=>mE(t,.7,-e.dir*.8,.6))},kubilay:async function(e){await uE(e);let t=mT(`corap`),n=fE(e,1.3);t.scale.setScalar(1.15),await cE(t,dE(e),n,.36,{arc:.9,spin:[0,0,11],step:e=>{oE()<.3&&iE(t.position,`#9fbf3a`,1,.4,.2)}}),J(`thud`),m9(.28),pE(e.foe,.24),nw(n,`#fff1c4`,12,4),iE(n,`#94b82e`,9,1,1.1),mE(t,1,-e.dir*.9,1.1)},ardabaz:async function(e){let t=aE(e.to.x,.08,e.to.z),n=rE(`rune`,t,.2,{flat:!0,color:`#ffffff`});n.material.color.setRGB(1.25,.1,.07),J(`charge`),U(.24,t=>{e.v.group.position.y=.35*Math.sin(t*Math.PI)}),await U(.42,e=>{let t=.2+3.3*e;n.scale.set(t,1,t),n.rotation.y=e*2.4},H.out);let r=[[`#ff2414`,.34],[`#e00a06`,.85]].map(([e,t])=>{let n=new z(new xc(t,t,9,30,1,!0),t<.5?new uo({color:new R(e).multiplyScalar(1.15),transparent:!0,opacity:.9,depthWrite:!1}):hw(e,.7));return a7.add(n),n});await U(.13,e=>r.forEach(n=>n.position.set(t.x,13.5-9*e,t.z)),H.in),J(`slam`),m9(.42),nw(aE(t.x,.8,t.z),`#ff3a22`,34,7,.36),CT(`rock`,aE(t.x,.2,t.z),8,{push:[0,4,0],wide:2.4}),U(.42,e=>{n.rotation.y=2.4+e;for(let t of r)t.scale.set(1-e||.001,1,1-e||.001)}).then(()=>{for(let e of r)e.removeFromParent(),e.geometry.dispose(),e.material.dispose();n.userData.off(.3)})},samet:async function(e){let t=fE(e,1.05),n=aE(0,1,0).applyQuaternion(o7.quaternion),r=[[`ustdis`,1],[`altdis`,-1]].map(([e,n])=>({s:n,m:rE(e,t,2.3,{tall:.5})})),i=e=>r.forEach(({s:r,m:i})=>i.position.copy(t).addScaledVector(n,r*e));await U(.18,e=>{i(.5+.6*e),r.forEach(({m:t})=>t.material.opacity=e)},H.out),await W(.08),await U(.08,e=>i(1.1-.98*e),H.in),J(`chomp`),m9(.3),pE(e.foe),nw(t,`#fff3d6`,12,4),W(.16).then(()=>r.forEach(({m:e})=>e.userData.off(.18)))},cekmen:yE(`kart`,5),akif:async function(e){await uE(e,1.2);let t=mT(`boru`),n=fE(e,1.2);await cE(t,dE(e),n,.36,{arc:.7,spin:[0,2,-13]}),J(`clang`),m9(.32),pE(e.foe,.22),nw(n,`#ffd08a`,12,5),mE(t,-.9,-e.dir*.9,1.2),J(`steam`);for(let t=0;t<7;t++)W(t*.06).then(()=>CT(`drop`,aE(e.to.x,.9,e.to.z),9,{push:[0,6.2,0],wide:1.5}));iE(aE(e.to.x,1.3,e.to.z),`#ffffff`,7,1.1,1.6)},"arhan-kungfu":async function(e){let{v:t,foe:n,to:r,dir:i}=e,a=aE(r.x-.15,0,r.z-i*(n?1.05:.4)),o=t.group.position.clone();s9(.45,.2),J(`charge`);let s=rE(`kungfu`,aE(r.x,2.7,r.z),.4,{tall:1});U(.3,e=>s.scale.setScalar(.4+2.6*e),H.back),await W(.22),J(`throw`),await U(.14,e=>{t.group.position.lerpVectors(o,a,e),nw(t.group.position.clone().setY(1),`#ffc84a`,3,1.5,.3)},H.in);for(let e=0;e<7;e++){let o=rE(`vurus`,aE(r.x+(oE()-.5)*.9,.7+oE()*.9,r.z-i*.2),.5,{turn:oE()*6});J(`punch`),m9(.12),U(.07,e=>o.scale.setScalar(.5+.8*e)).then(()=>o.userData.off(.12)),t.group.position.x=a.x+(e%2?.16:-.16),n&&(n.group.position.x=n.home.x+(e%2?-.1:.1)),await W(.075)}n&&(n.group.position.x=n.home.x),await W(.14),J(`slam`),m9(.5),T9(.3,.3),s9(0,.7);for(let e of[0,.12])W(e).then(()=>{let e=rE(`halka`,aE(r.x,.1,r.z),.4,{flat:!0});e.material.color.setRGB(2.4,1.6,.5),U(.5,t=>{let n=.4+7*t;e.scale.set(n,1,n),e.material.opacity=1-t},H.out).then(()=>e.userData.off(0))});nw(aE(r.x,1.1,r.z),`#ffce54`,44,8,.36),W(.35).then(()=>{s.userData.off(.35),lE(t,.35)})},"eray-cinema":async function(e){let t=aE(e.to.x,0,e.to.z),n=document.body;s9(.8,.25),n.classList.add(`sinema`);let r=new xc(.12,1.25,9,32,1,!0).translate(0,-4.5,0),i=new uo({color:new R(1.5,1.45,1.3),transparent:!0,opacity:0,alphaMap:lT(),depthWrite:!1,side:2,blending:2}),a=[-1,1].map(e=>{let n=new z(r,i);return n.position.set(t.x+e*3.6,7.9,t.z-1),n.rotation.z=-e*.9,a7.add(n),n});J(`tick`),await U(.4,e=>{i.opacity=.5*e,a.forEach((t,n)=>{t.rotation.z=(n?-1:1)*(.9-.47*e)})});let o=mT(`klaket`),s=o.children[1],c=aE(t.x,2.75,t.z).lerp(o7.position,.12);o.position.copy(c),o.quaternion.copy(o7.quaternion),s.rotation.z=.6,await U(.24,e=>o.scale.setScalar(.2+1.05*e),H.back),await W(.3),await U(.08,e=>{s.rotation.z=.6*(1-e)},H.in),J(`clap`),m9(.45),T9(.6,.4),nw(aE(t.x,1.2,t.z),`#ffffff`,40,7,.34),W(.45).then(async()=>{n.classList.remove(`sinema`),s9(0,.5),hT(o,.2),await U(.35,e=>{i.opacity=.5*(1-e)}),a.forEach(e=>e.removeFromParent()),r.dispose(),i.dispose()})},"emre-kasket":async function(e){await uE(e);let t=mT(`kasket`),n=fE(e,1.35),r=dE(e);t.scale.setScalar(1.1),await cE(t,r,n,.34,{side:1.5,arc:.2,spin:[0,20,0]}),J(`slap`),m9(.26),pE(e.foe,.2),nw(n,`#9fc4f0`,14,5),CT(`bill`,n,18,{push:[0,4.4,-e.dir],wide:2.4}),cE(t,n,r,.42,{side:-1.5,arc:.4,spin:[0,22,0]}).then(()=>{J(`tick`),hT(t,.1)})},"emre-maske":async function(e){let{v:t,foe:n,to:r,dir:i}=e,a=t.home.clone().setY(1.1),o=aE(r.x,1.1,r.z);s9(.72,.25),J(`stop`),iE(a,`#4b2d78`,8,1.1,.8);let s=Array.from({length:22},(e,t)=>({m:rE(`yarasa`,a,.1),a:oE()*6.3,r:.5+oE()*1.1,y:oE()*1.7-.5,late:t/22*.35,s:.55+oE()*.45})),c=(e,t,n)=>e.m.scale.set(n*e.s*(.55+.45*Math.abs(Math.sin(t*22+e.a))),n*e.s,1),l=t.fig.scale.x;U(.24,e=>t.group.scale.setScalar(1-e||.001)),await U(.62,e=>s.forEach(t=>{let n=Math.min(1,Math.max(0,(e-t.late)/.65)),r=n*n*(3-2*n),i=t.a+e*9;t.m.position.lerpVectors(a,o,r).add(aE(Math.cos(i)*t.r*(.95+Math.sin(n*Math.PI)),t.y+Math.sin(n*Math.PI)*1.1,Math.sin(i)*t.r*.6)),c(t,e,Math.min(1,e*5)*1.1)}),sE),t.group.position.set(r.x+1,0,r.z+.25),U(.1,e=>t.group.scale.setScalar(e||.001)),await W(.12),J(`slam`),m9(.46),T9(.25,.3),pE(n,.22),nw(o,`#a07bff`,38,7,.36),s9(0,.7),U(.7,e=>s.forEach(t=>{t.m.position.add(aE(Math.cos(t.a)*.11,.06,Math.sin(t.a)*.07)),c(t,e,1.1),t.m.material.opacity=Math.min(1,(1-e)*2)}),sE).then(()=>s.forEach(e=>e.m.userData.off(0))),W(.4).then(async()=>{iE(t.group.position.clone().setY(1),`#4b2d78`,6,1,.8),await U(.12,e=>t.group.scale.setScalar(1-e||.001)),t.group.position.copy(t.home),iE(a,`#4b2d78`,6,1,.8),await U(.16,e=>t.group.scale.setScalar(e||.001))}),t.fig.scale.setScalar(l)},"hasan-motorcu":async function(e){let{v:t,to:n,dir:r}=e,i=mT(`teker`),a=t.home.clone().add(aE(-1.9,.92,r*.5)),o=aE(n.x,.92,n.z-r*.2),s=aE(n.x+(n.x-a.x)*.8,.92,n.z+r*1.9),c=a.distanceTo(o),l=Math.atan2(o.x-a.x,o.z-a.z),u=rE(`iz`,aE(0,.07,0),1,{flat:!0});i.rotation.order=`YXZ`,i.rotation.y=l,i.position.copy(a),u.rotation.y=l,J(`engine`),await U(.3,e=>{i.scale.setScalar(.2+.8*e),i.rotation.x=e*9,oE()<.6&&iE(aE(a.x,.2,a.z),`#d8d4cf`,1,.8,.5)},H.out),J(`throw`);let d=()=>{let e=rE(`alev`,i.position.clone().add(aE((oE()-.5)*.4,-.35+oE()*.7,0)),1,{turn:oE()*6,front:!1}),t=.8+oE()*.6;U(.4,n=>{e.scale.setScalar(t*(1-.75*n)),e.position.y+=.03,e.material.opacity=1-n*n},sE).then(()=>e.userData.off(0))};await cE(i,a,o,.24,{spin:[c/.92+4,0,0],e:H.in,step:e=>{d(),u.scale.set(.75,1,c*e||.001),u.position.set(a.x+(o.x-a.x)*e/2,.07,a.z+(o.z-a.z)*e/2)}}),J(`slam`),m9(.42),pE(e.foe,.2),nw(aE(n.x,1,n.z),`#ff8a2a`,34,7,.38),cE(i,o,s,.4,{arc:1.3,spin:[9,0,0],step:d}).then(()=>hT(i,.15)),W(1).then(()=>u.userData.off(.5))},"kubilay-jumpscare":async function(e){let{v:t,foe:n,to:r}=e,i=t.fig.children.find(e=>e.material?.map),a=i?.geometry.parameters;if(s9(.9,.12),J(`stop`),await W(.3),i&&!E4){let e=new ro(new ga({map:i.material.map,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),t=aE(r.x,1.2,r.z),n=Math.min(5.6,12*Math.tan(o7.fov*Math.PI/360)*o7.aspect*1.1*(a.height/a.width));e.renderOrder=20,a7.add(e),J(`scare`);let o=o7.position.clone().add(o7.getWorldDirection(aE(0,0,0)).multiplyScalar(6));await U(.16,r=>{e.position.lerpVectors(t,o,r);let i=1+(n-1)*r;e.scale.set(i*a.width/a.height,i,1)},H.in);let s=e.position.clone(),c=e.scale.clone();await U(.34,t=>{e.position.set(s.x+(oE()-.5)*.22,s.y-.4+(oE()-.5)*.22,s.z),e.scale.copy(c).multiplyScalar(1+.12*t),e.material.color.setRGB(1,oE()<.35?.35:1,oE()<.35?.35:1)},sE),e.removeFromParent(),e.material.dispose()}s9(0,.35),J(`slam`),m9(.5),pE(n,.3),nw(aE(r.x,1.2,r.z),`#ff3030`,30,7,.34)},"kubilay-blok":async function(e){let t=mT(`tugla`),n=aE(e.to.x,6.2,e.to.z),r=aE(e.to.x,1.1,e.to.z);t.position.copy(n),U(.24,t=>{e.v.group.position.y=.45*Math.sin(t*Math.PI)}),await U(.24,e=>{t.scale.setScalar(.2+.95*e),t.rotation.y=1.2*(1-e)},H.back),J(`throw`),await cE(t,n,r,.2,{e:H.in}),hT(t,0),J(`slam`),J(`card`),m9(.42),pE(e.foe),CT(`brick`,aE(e.to.x,1.1,e.to.z),36,{push:[0,5,0],wide:3.4}),nw(aE(e.to.x,1.1,e.to.z),`#4fd0ff`,26,7,.3)},"ardabaz-damat":async function(e){await uE(e);let t=mT(`buket`),n=fE(e,1.2);t.scale.setScalar(1.2),await cE(t,dE(e),n,.44,{arc:1.7,spin:[e.dir*6.5,2,0],step:()=>{oE()<.5&&CT(`petal`,t.position,1,{push:[0,.5,0],wide:.6})}}),hT(t,.08),J(`slap`),J(`coin`),m9(.26),pE(e.foe),CT(`petal`,n,40,{push:[0,4.6,0],wide:3}),nw(n,`#ffd9e2`,16,5);for(let e=0;e<5;e++){let t=n.clone().add(aE((e-2)*.45,.2,0)),r=rE(`kalp`,t,.1);U(.9,n=>{r.position.y=t.y+1.5*n+e%2*.3,r.scale.setScalar(.1+.45*Math.min(1,n*4)),r.material.opacity=Math.min(1,(1-n)*2.5)},sE).then(()=>r.userData.off(0))}},"cekmen-krupiye":yE(`altinKart`,8,!0)},xE=`uniform float uTime;${y4}float bump=0.;
vec3 n0(){return normalize(cross(dFdx(vL),dFdy(vL)));}
vec2 face(vec3 n){n=abs(n);return n.y>.8?vL.xz:n.x>n.z?vec2(vL.z,vL.y):vec2(vL.x,vL.y);}`,SE=`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
  normal=normalize(abs(det)*normal-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));}`,CE=(e,t,n=``)=>bx(new Td({vertexColors:!0,roughness:e,metalness:0,side:2}),{uTime:d7},xE,t,n+SE),wE={wall:CE(.95,`
    vec2 q=face(n0());float a=fbm(q*4.5+vL.z*2.),b=vn(q*38.);
    vec2 br=q/vec2(.092,.04);br.x+=.5*mod(floor(br.y),2.);vec2 i=floor(br),f=abs(fract(br)-.5);
    float joint=max(smoothstep(.4,.47,f.x),smoothstep(.32,.44,f.y));
    vec3 brick=mix(mix(hex(122.,52.,38.),hex(176.,92.,62.),h21(i)),hex(150.,138.,124.),joint)*(.75+.4*b);
    float bare=smoothstep(.62,.65,a+smoothstep(.3,.08,vL.y)*.07); // sıvanın döküldüğü yer
    vec3 pl=vec3(1.)*(.82+.3*b*a+.12*vn(q*9.));
    pl*=mix(vec3(1.),vec3(.62,.56,.48),smoothstep(.45,.8,vn(vec2(q.x*16.,q.y*1.6)))*.5); // akıntı izi
    pl=mix(pl,vec3(.34,.4,.22),smoothstep(.22,.05,vL.y+a*.12)*.6); // dipte yosun
    bump=mix(b*.0035,-joint*.01,bare)-smoothstep(.0,.5,bare)*.006;
    diffuseColor.rgb=mix(diffuseColor.rgb*pl,brick*(.55+.45*diffuseColor.r),bare);`),stone:CE(.9,`
    vec2 q=face(n0()),br=q/vec2(.19,.1);br.x+=.5*mod(floor(br.y),2.);vec2 i=floor(br),f=abs(fract(br)-.5);
    float joint=max(smoothstep(.45,.49,f.x),smoothstep(.41,.47,f.y)),b=vn(q*30.);
    bump=b*.004-joint*.012;diffuseColor.rgb*=(.7+.35*h21(i)+.25*b)*(1.-joint*.55);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.14,.05),smoothstep(.55,.75,fbm(q*4.))*.5);`),brick:CE(.95,`
    vec2 q=face(n0()),br=q/vec2(.075,.036);br.x+=.5*mod(floor(br.y),2.);vec2 i=floor(br),f=abs(fract(br)-.5);
    float joint=max(smoothstep(.38,.47,f.x),smoothstep(.3,.44,f.y));bump=-joint*.01;
    diffuseColor.rgb*=mix(.7+.6*h21(i),1.25,joint)*(.8+.35*vn(q*40.));`),tile:CE(.7,`
    vec3 n=n0();vec2 q=vec2(abs(n.x)>abs(n.z)?vL.z:vL.x,vL.y/max(length(n.xz),.2));
    vec2 t=q/vec2(.074,.062);t.x+=.5*mod(floor(t.y),2.)+.06*h21(floor(t.yy));vec2 i=floor(t),f=fract(t);
    float r=h21(i),gap=max(smoothstep(.06,.0,min(f.x,1.-f.x)),smoothstep(.14,.0,f.y));
    vec3 c=diffuseColor.rgb*(.62+.75*r)*(.85+.3*vn(q*60.));
    c=mix(c,vec3(.13,.17,.07),smoothstep(.58,.75,fbm(q*5.+3.))*.55); // yosun
    bump=(1.-f.y)*.014+r*.004-gap*.012;diffuseColor.rgb=c*(1.-gap*.7);`),sheet:CE(.42,`
    vec3 n=n0();float x=abs(n.x)>abs(n.z)?vL.z:vL.x;float w=sin(x*125.);bump=w*.0045;
    float rust=smoothstep(.5,.68,fbm(vec2(x*7.,vL.y*5.)+5.));
    float seam=smoothstep(.012,.004,abs(fract(vL.y*4.6)-.5)/4.6);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.8+.25*w),vec3(.2,.075,.035),rust*.6)*(1.-seam*.5);`),trim:CE(.55,`float g=vn(vec2(vL.x*9.+vL.z*50.,vL.y*50.+vL.x*30.));bump=g*.002;diffuseColor.rgb*=.78+.4*g;`),glow:bx(new ef({vertexColors:!0,side:2}),{uTime:d7},xE,`vec3 lamp=vColor.rgb;diffuseColor.rgb=vec3(0.);`,`totalEmissiveRadiance+=lamp*(.94+.06*sin(uTime*9.+floor(vL.x*7.)*4.));`)},TE=bx(new ef({side:2}),{uTime:d7},xE,`diffuseColor.rgb=vec3(.01);`,`{
  vec2 p=vec2(vL.x,(vL.y-.72)*1.05);vec3 c=mix(hex(12.,26.,58.),hex(30.,84.,150.),fbm(p*5.+uTime*.12))*.8;
  c+=hex(255.,176.,60.)*smoothstep(.18,.6,fbm(p*4.+vec2(-uTime*.2,3.)))*smoothstep(-.1,.6,p.x)*.5;
  vec2 o=p-vec2(sin(uTime*.7)*.22,cos(uTime*.9)*.06);float r=length(o);
  float x=smoothstep(.008,.003,min(abs(o.x),abs(o.y)))*step(.025,r)*step(r,.12)+smoothstep(.007,.002,abs(r-.085));
  c+=vec3(.5,2.6,1.)*x;
  for(int i=0;i<5;i++){float k=float(i);vec2 b=abs(p-vec2(-.5+k*.055,.2))-vec2(.018,.014);c+=(i<4?vec3(.3,.9,2.4):vec3(2.4,1.4,.3)*(.6+.4*sin(uTime*4.)))*step(max(b.x,b.y),0.);}
  totalEmissiveRadiance+=c*(.85+.15*sin(vL.y*420.));}`),Y=(e,t,n,r=.008)=>new S4(e,t,n,1,Math.min(r,e/3,t/3,n/3)),EE=(e,t,n=24,r=!1)=>new md(new sl(e.map(e=>new F(...e)),r),n,t,7,r),eD=(e,t)=>`#${new R(e).getHexString()}|${t}`,tD=[`#17131a`,`#3a323c`],nD=[`#2c1c12`,`#6e4a30`],rD=[`#8a7c66`,`#d8c8a8`],iD=[`#4c4a4a`,`#8e8a84`];function aD(){let e={},t={lists:e};for(let n in wE)e[n]=[],t[n]=(t,[r,i],...a)=>{let[o,s]=String(r).split(`|`),c=K(t,o,String(i??r).split(`|`)[0],...a);if(s)for(let e=0,t=c.attributes.color.array;e<t.length;e++)t[e]*=+s;e[n].push(c)};return t}function oD(e,t,n,r,i=.03){let a=[e,t,n,r].map(e=>new F(...e)),o=a[1].clone().sub(a[0]).cross(a[3].clone().sub(a[0])).normalize().multiplyScalar(i),s=a.map(e=>e.clone().sub(o)),c=(e,t,n,r)=>[e,t,n,e,n,r],l=new aa().setFromPoints([...c(...a),...c(s[3],s[2],s[1],s[0]),...[0,1,2,3].flatMap(e=>c(s[e],s[(e+1)%4],a[(e+1)%4],a[e]))]);return l.computeVertexNormals(),l}var sD=(e,t,n)=>new ad(new xl([[-e/2,0],[e/2,0],[0,t]].map(e=>new P(...e))),{depth:n,bevelEnabled:!1}).translate(0,0,-n/2);function cD(e,t,n,r,i,a,o=[1,1]){let s=new Ct().makeRotationY(i).setPosition(...r),c=(t,n,r,i)=>e[t](n.translate(...i).applyMatrix4(s),r);c(`glow`,new ud(t,n,1,4),a,[0,0,.006]);let l=.022;for(let e of[-1,1])c(`trim`,Y(l,n+l*2,.035),nD,[e*(t/2+l/2),0,.01]),c(`trim`,Y(t+l*2,l,.035),nD,[0,e*(n/2+l/2),.01]);for(let e=1;e<=o[0];e++)c(`trim`,Y(.01,n,.018),nD,[-t/2+t*e/(o[0]+1),0,.012]);for(let e=1;e<=o[1];e++)c(`trim`,Y(t,.01,.018),nD,[0,-n/2+n*e/(o[1]+1),.012]);c(`trim`,Y(t+.09,.022,.06),iD,[0,-n/2-l-.01,.022])}function lD(e,t,n,r){e.trim(EE([[t,n+.08,r-.08],[t,n+.11,r-.03],[t,n+.06,r]],.006),tD),e.trim(new Sc(.032,.03,6),tD,[t,n+.045,r]),e.glow(p8(.02,.015,.05,6),[eD(`#ffb14a`,3.2)],[t,n,r]),e.trim(p8(.02,.024,.012,6),tD,[t,n-.03,r])}function uD(e,t,n,r,i){let a=new Ct().makeRotationFromEuler(new sn(-.5,i,0,`YXZ`)).setPosition(t,n,r);e.trim(new fd(.12,22,8,0,6.2832,0,.85).rotateX(-Math.PI/2).translate(0,0,.1).applyMatrix4(a),[`#8d8a84`,`#d6d2c8`]),e.trim(p8(.004,.004,.12,6).rotateX(Math.PI/2).translate(0,0,.06).applyMatrix4(a),tD),e.trim(new fd(.014,10,8).translate(0,0,.12).applyMatrix4(a),tD)}function dD(e,t,n,r,i,a,o){let s=new Ct().compose(new F(t,r,n),new nt().setFromAxisAngle(new F(0,1,0),i),new F(a,a,a)),c=(t,n)=>e.trim(t.applyMatrix4(s),n);for(let e=0;e<5;e++){let t=e*1.2566;c(Y(.1,.012,.02).translate(.05,.03,0).rotateY(t),tD),c(new fd(.014,8,6).translate(Math.cos(t)*.1,.014,-Math.sin(t)*.1),tD)}c(p8(.012,.014,.1,8).translate(0,.08,0),tD),c(Y(.17,.045,.16,.015).translate(0,.15,0),o),c(Y(.15,.24,.04,.015).rotateX(.12).translate(0,.29,.085),o),c(Y(.09,.05,.03,.012).rotateX(.12).translate(0,.385,.075),tD);for(let e of[-1,1])c(Y(.03,.2,.05,.01).rotateX(.12).translate(e*.08,.28,.07),o),c(Y(.024,.016,.11).translate(e*.105,.225,.01),tD),c(Y(.012,.08,.014).translate(e*.105,.185,.02),tD)}var fD={ev(){let e=aD();e.stone(Y(1.42,.08,1.16),iD,[0,.04,.02]),e.stone(Y(.5,.05,.16),iD,[-.2,.025,.66]),e.wall(Y(1.16,.72,.78,.004),rD,[0,.44,-.08]);for(let t of[-1,1])e.wall(sD(.78,.42,.04),rD,[t*.56,.8,-.08],[0,Math.PI/2,0]);let t=[`#39404a`,`#5c6674`];e.tile(oD([-.68,.755,.41],[.68,.755,.41],[.68,1.25,-.08],[-.68,1.25,-.08]),t),e.tile(oD([.68,.755,-.57],[-.68,.755,-.57],[-.68,1.25,-.08],[.68,1.25,-.08]),t),e.trim(Y(1.38,.035,.05,.015),[`#2a2e36`,`#4a5260`],[0,1.255,-.08]),e.wall(Y(.54,.72,.2,.004),rD,[.27,.44,.36]),e.wall(sD(.54,.4,.52),rD,[.27,.8,.2]),e.tile(oD([-.06,.755,-.05],[-.06,.755,.55],[.27,1.225,.55],[.27,1.225,-.05]),t),e.tile(oD([.6,.755,.55],[.6,.755,-.05],[.27,1.225,-.05],[.27,1.225,.55]),t),e.trim(Y(.05,.035,.62,.015),[`#2a2e36`,`#4a5260`],[.27,1.232,.25]);for(let t of[-1,1])e.trim(Y(.03,.56,.025),nD,[.27+t*.165,.975,.545],[0,0,t*.612]);let n=[eD(`#ff9a2e`,1.3),eD(`#ffce6a`,2.1)],r=[`#1a1712`,`#4a3a24`];cD(e,.22,.24,[.27,.86,.462],0,n),cD(e,.26,.24,[.27,.4,.462],0,r,[2,1]),cD(e,.15,.17,[-.42,.62,.312],0,r);for(let[t,i]of[[-.25,n],[.08,r]])cD(e,.17,.2,[.582,.5,t],Math.PI/2,i);for(let t of[-.25,.08])cD(e,.17,.2,[-.582,.5,t],-Math.PI/2,r);e.trim(Y(.2,.36,.03),nD,[-.2,.26,.315]),e.trim(Y(.165,.33,.03),[`#541510`,`#9c3426`],[-.2,.25,.324]);for(let[t,n]of[[-.04,.33],[.04,.33],[-.04,.19],[.04,.19]])e.trim(Y(.055,.1,.012),[`#6c1e16`,`#b04432`],[-.2+t,n,.34]);e.trim(new fd(.01,10,8),[`#8a5c22`,`#e6b659`],[-.135,.25,.345]),e.tile(oD([-.4,.45,.55],[-.4,.45,.3],[-.2,.57,.3],[-.2,.57,.55],.02),t),e.tile(oD([0,.45,.3],[0,.45,.55],[-.2,.57,.55],[-.2,.57,.3],.02),t);for(let t of[-1,1])e.trim(Y(.022,.2,.022),nD,[-.2+t*.15,.37,.39],[.75,0,0]);lD(e,-.2,.42,.44),e.brick(Y(.17,.62,.17,.004),[`#5c2a20`,`#a05a42`],[-.42,1.18,-.24]),e.brick(Y(.21,.05,.21,.004),[`#6c3428`,`#b06a50`],[-.42,1.49,-.24]);for(let t of[-1,1])e.trim(p8(.028,.034,.1,14),[`#6a3020`,`#c0684a`],[-.42+t*.045,1.56,-.24]);e.trim(EE([[-.68,.74,.42],[-.06,.74,.42]],.016),tD),e.trim(EE([[-.6,.74,.42],[-.6,.68,.36],[-.6,.5,.33],[-.6,.1,.33]],.013),tD),uD(e,.68,.8,.3,.7),e.trim(p8(.008,.008,.2,8),[`#8a8a90`,`#c8c8d0`],[.08,.13,.55],[0,.3,Math.PI/2]);for(let t of[-1,1])for(let[n,r]of[[.075,.045],[.093,.035]])e.trim(p8(r,r,.016,20),tD,[.08+t*n*.955,.13,.55-t*n*.3],[0,.3,Math.PI/2]);for(let[t,n,r,i]of[[-.42,.5,.2,`#a83a34`],[-.37,.52,-.1,`#a83a34`],[-.47,.44,.9,`#3c5a80`],[-.5,.52,.4,`#3c5a80`]])e.trim(Y(.03,.028,.075,.01),[`#e0dcd0`,i],[t,.094,n],[0,r,0]);return e.trim(Y(.14,.018,.14,.003),[`#8a6238`,`#c89a62`],[.44,.09,.53],[0,.25,0]),e.trim(Y(.14,.14,.008,.003),[`#8a6238`,`#d0a46c`],[.425,.155,.46],[-.3,.25,0]),e.trim(p8(.055,.055,.006,20),[`#b0481c`,`#f0b040`],[.44,.102,.53]),{...e,light:[`#ff9a3a`,-.2,.62],flag:[.62,1,-.5]}},kafe(){let e=aD(),t=[`#a8937a`,`#ecd9b4`];e.stone(Y(1.46,.09,1.24),iD,[0,.045,.02]),e.stone(Y(.34,.05,.14),iD,[.44,.025,.69]),e.wall(Y(1.24,.6,.05,.004),t,[0,.39,-.5]),e.wall(Y(.05,.6,1.02,.004),t,[-.6,.39,0]),e.wall(Y(.05,.6,1.02,.004),t,[.6,.39,0]),e.wall(Y(.8,.15,.05,.004),t,[-.2,.165,.5]),e.wall(Y(1.24,.1,.05,.004),t,[0,.64,.5]),e.wall(Y(.4,.6,.05,.004),t,[.42,.39,.5]),e.trim(Y(1.16,.01,.96),[`#0c1018`,`#121a28`],[0,.1,0]),e.glow(new ud(1.14,.55,1,3),[eD(`#0c2a58`,.7),eD(`#2f7fd0`,.9)],[0,.37,-.47]);for(let[t,n]of[[.28,4],[-.02,4],[-.32,4]]){e.trim(Y(.9,.02,.15),nD,[-.12,.25,t]);for(let r=0;r<n;r++){let n=-.45+r*.22;e.trim(Y(.17,.115,.012),tD,[n,.34,t-.008]),e.glow(new ud(.15,.095),[eD(`#1f7cff`,1.3),eD(`#7fe0ff`,2.3)],[n,.34,t+.001])}}for(let t of[-.45,-.1,.25])e.glow(p8(.03,.05,.03,14),[eD(`#4ab8ff`,2)],[t,.63,.3]);for(let t of[-.42,-.2,.02])dD(e,t,.4,.09,0,.42,tD);for(let[t,n]of[[-.46,.22],[-.2,.22],[.06,.22]])e.glow(new ud(n,.1),[eD(`#2a7cff`,.9),eD(`#7fd8ff`,1.5)],[t,.555,.505]);for(let t of[-.585,-.33,-.07,.19])e.trim(Y(.026,.4,.05),tD,[t,.42,.515]);e.trim(Y(.82,.026,.07),tD,[-.2,.245,.52]),e.trim(Y(.8,.012,.03),tD,[-.2,.5,.515]);for(let t of[-.62,.62])for(let n of[-.52,.52])e.trim(Y(.075,.64,.075),tD,[t,.41,n]),e.trim(Y(.1,.05,.1),tD,[t,.115,n]);cD(e,.3,.26,[.628,.42,.12],Math.PI/2,[eD(`#1c66d8`,1),eD(`#6fd0ff`,1.7)],[2,1]),cD(e,.3,.26,[-.628,.42,.12],-Math.PI/2,[eD(`#1c66d8`,1),eD(`#6fd0ff`,1.7)],[2,1]),e.trim(Y(.22,.42,.03),tD,[.42,.3,.53]),e.trim(Y(.18,.39,.03),nD,[.42,.29,.54]),e.glow(new ud(.12,.17),[eD(`#2a86ff`,1.2),eD(`#8fe4ff`,2)],[.42,.37,.557]),e.trim(Y(.012,.17,.01),nD,[.42,.37,.56]),e.trim(Y(.12,.012,.01),nD,[.42,.37,.56]),e.trim(EE([[.345,.24,.56],[.345,.26,.58],[.345,.34,.58],[.345,.36,.56]],.006),[`#8a5c22`,`#e6b659`]),e.sheet(oD([.24,.5,.72],[.6,.5,.72],[.6,.6,.52],[.24,.6,.52],.014),[`#8a3a74`,`#cc82b4`]),lD(e,.66,.42,.62),dD(e,.62,.5,.09,2.6,.62,[`#241c1c`,`#4e3e3a`]);let n=[`#7a3468`,`#c47aae`],r=[[.69,.7,.59],[.53,.8,.44],[.37,.96,.29],[.26,1.1,.19]];for(let t=0;t<3;t++){let[i,a,o]=r[t],[s,c,l]=r[t+1],u=.02;e.sheet(oD([-i,a,o],[i,a,o],[s,c,l],[-s,c,l],u),n),e.sheet(oD([i,a,-o],[-i,a,-o],[-s,c,-l],[s,c,-l],u),n),e.sheet(oD([i,a,o],[i,a,-o],[s,c,-l],[s,c,l],u),n),e.sheet(oD([-i,a,-o],[-i,a,o],[-s,c,l],[-s,c,-l],u),n)}for(let t of[-1,1])for(let n of[-1,1])e.trim(EE(r.map(([e,r,i])=>[t*e,r+.01,n*i]),.018),tD),e.trim(new Sc(.028,.13,8),tD,[t*.68,.79,n*.58]),e.trim(new fd(.026,12,8),tD,[t*.68,.725,n*.58]);e.trim(Y(.54,.03,.4),tD,[0,1.105,0]);for(let t of[-.585,.585])e.trim(Y(1.4,.045,.03),tD,[0,.69,t]);for(let t of[-.685,.685])e.trim(Y(.03,.045,1.18),tD,[t,.69,0]);let i=new Ct().makeRotationX(-.78).setPosition(.02,.98,.44),a=[eD(`#ff3fb4`,2.7)],o=(e,t,n=28)=>Array.from({length:n},(r,i)=>{let a=i/n*6.2832,o=1/(Math.abs(Math.cos(a))**3+Math.abs(Math.sin(a))**3)**(1/3);return[Math.cos(a)*e*o,Math.sin(a)*t*o,0]});e.trim(Y(.74,.46,.02,.006).translate(0,0,-.035).applyMatrix4(i),[`#1a0c1c`,`#2c142c`]),e.glow(EE(o(.32,.18),.018,90,!0).applyMatrix4(i),a),e.glow(EE([[-.02,.18,0],[-.05,0,0],[-.02,-.18,0]],.013).applyMatrix4(i),a),e.glow(EE([[-.05,0,0],[-.32,0,0]],.013).applyMatrix4(i),a),e.glow(EE(o(.055,.026,16).map(([e,t])=>[e-.18,t,.004]),.008,40,!0).applyMatrix4(i),[eD(`#ffc0ea`,1.6)]),e.glow(EE([[.32,0,0],[.4,.05,0],[.38,.17,0],[.3,.27,0],[.18,.34,-.06]],.013).applyMatrix4(i),a),e.trim(Y(.24,.17,.16),[`#6c6660`,`#b4aca0`],[-.36,1.06,-.18]),e.trim(new pd(.058,.007,6,24),tD,[-.38,1.06,-.096]),e.trim(new bc(.055,20),[`#0c0a0c`,`#1a161a`],[-.38,1.06,-.098]);for(let t=0;t<4;t++)e.trim(Y(.105,.012,.004),[`#4a4644`,`#7a7470`],[-.38,1.06,-.094],[0,0,t*.785]);e.trim(EE([[-.36,1,-.28],[-.52,.95,-.36],[-.68,.76,-.36],[-.67,.6,-.36],[-.66,.1,-.36]],.014,40),tD),uD(e,.12,1.22,-.08,.5),e.trim(p8(.007,.009,.42,7),tD,[-.08,1.32,-.1]);for(let[t,n]of[[1.38,.2],[1.44,.15],[1.5,.1]])e.trim(Y(n,.007,.007,.002),tD,[-.08,t,-.1],[0,.4,0]);return{...e,light:[`#38a4ff`,-.15,.72],flag:[.5,.95,-.42]}},cs(){let e=aD(),t=[`#3a3450`,`#6c6488`],n=[`#77757f`,`#c8c6d0`],r=[eD(`#ffb030`,2.8)],i=[eD(`#2f8cff`,2.4)];e.trim(Y(1.5,.1,1.2,.012),t,[0,.05,0]),e.trim(Y(1.4,.05,1.08,.01),[`#544a70`,`#7c709c`],[0,.12,-.02]);for(let t of[-.555,.525])e.glow(Y(1.36,.012,.012,.003),t>0?r:i,[0,.147,t]);for(let t of[-.695,.695])e.glow(Y(.012,.012,1.06,.003),r,[t,.147,-.015]);for(let[n,r]of[[.033,.67],[.066,.63]])e.trim(Y(.4,.034,.1),t,[0,n,r]);for(let t=-3;t<=3;t++)e.trim(Y(.006,.004,1.04,.001),[`#120e18`,`#1a1622`],[t*.2,.146,-.02]);e.trim(Y(1.34,.78,.07,.012),t,[0,.55,-.5]),e.trim(Y(1.24,.5,.02),tD,[0,.72,-.462]);for(let t of[-.6,.6])for(let n=0;n<3;n++)e.trim(Y(.1,.1,.09),tD,[t,.25+n*.105,-.44]),e.trim(p8(.036,.03,.012,18),[`#28242c`,`#5a5460`],[t,.25+n*.105,-.392],[Math.PI/2,0,0]);let a=(t,r,i)=>{let a=new F(...t),o=new F(...r),s=o.clone().sub(a),c=Math.abs(s.y)>.5?new F(1,0,0):new F(0,1,0),l=c.clone().multiplyScalar(.032),u=s.clone().normalize().cross(c).multiplyScalar(.032),d=(t,r,i)=>e.trim(EE([t.toArray(),r.toArray()],i,1),n),f=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([e,t])=>l.clone().multiplyScalar(e).add(u.clone().multiplyScalar(t)));for(let e of f)d(a.clone().add(e),o.clone().add(e),.0075);for(let e=0;e<i;e++)for(let t=0;t<4;t++)d(a.clone().addScaledVector(s,e/i).add(f[(t+e)%4]),a.clone().addScaledVector(s,(e+1)/i).add(f[(t+e+1)%4]),.0045)};for(let t of[-.69,.69])a([t,.1,-.42],[t,1.16,-.42],8),a([t,1.16,-.42],[t,1.16,.2],5),e.trim(Y(.12,.03,.12),tD,[t,.12,-.42]);a([-.69,1.16,-.42],[.69,1.16,-.42],10),a([-.69,1.16,.2],[.69,1.16,.2],10);for(let[t,n]of[[-.45,i],[-.15,i],[.15,i],[.45,r]])e.trim(p8(.03,.042,.08,16),tD,[t,1.09,.2],[.4,0,0]),e.glow(new bc(.036,18),n,[t,1.05,.216],[Math.PI/2+.4,0,0]);for(let t=0;t<5;t++){let n=(t-2)/2,a=n*.54,o=-.04+n*n*.1,s=-n*.32,c=t===4,l=new Ct().makeRotationY(s).setPosition(a,.145,o),u=e=>e.applyMatrix4(l);e.trim(u(Y(.28,.018,.18).translate(0,.2,0)),nD);for(let t of[-1,1])e.trim(u(Y(.016,.2,.15).translate(t*.115,.1,0)),tD);e.glow(u(Y(.27,.006,.006,.002).translate(0,.195,.092)),c?r:i),e.trim(u(Y(.2,.125,.014).rotateX(-.12).translate(0,.31,-.045)),tD),e.trim(u(Y(.02,.05,.02).translate(0,.23,-.05)),tD),e.glow(u(new ud(.184,.108).rotateX(-.12).translate(0,.31,-.036)),c?[eD(`#ff8a14`,1.6),eD(`#ffd05a`,2.4)]:[eD(`#1f6cff`,1.4),eD(`#7fd4ff`,2.2)]),e.trim(u(Y(.13,.01,.045,.003).translate(-.02,.213,.045)),[`#1c1a22`,`#54505c`]),e.trim(u(Y(.022,.012,.034,.005).translate(.08,.214,.045)),tD),dD(e,a+(c?.03:0),o+.24,.145,s+(c?.75:0),.78,c?[`#a8701c`,`#ffd268`]:[`#3c3450`,`#8a80a4`])}let o=new z(new ud(1.2,.46).translate(0,.72,-.449),TE);return{...e,light:[`#ffae3a`,0,.7],flag:[-.69,1.12,-.42],extra:o}}},pD=bx(new ef({vertexColors:!0,side:2}),{uTime:d7},xE,`vec3 fl=vColor.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33))),.25)*(.8+.25*sin(vL.x*40.-uTime*5.));`,`totalEmissiveRadiance+=fl*.16;`,`{float w=smoothstep(0.,.28,position.x);transformed.z+=w*sin(position.x*16.-uTime*5.)*.035;transformed.y+=w*sin(position.x*9.-uTime*4.)*.012;}`),mD=e=>new Cd({uniforms:{uC:{value:new R(e)}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 uC;varying vec2 vP;void main(){vec2 q=abs(vP)-vec2(.66,.54);float d=length(max(q,0.))+min(max(q.x,q.y),0.);
    float s=.62*pow(1.-clamp(d/.36,0.,1.),2.),l=pow(clamp(1.-length((vP-vec2(0.,.62))*vec2(1.,1.5))/.62,0.,1.),2.)*.3;gl_FragColor=vec4(uC*l,s*(1.-l));}`}),hD={},gD=e=>hD[e]??=(()=>{let{lists:t,...n}=fD[e]();return{geos:Object.entries(t).filter(([,e])=>e.length).map(([e,t])=>[_4(v3(t)),wE[e]]),...n}})();function _D(e,t){let{geos:n,light:r,flag:i,extra:a}=gD(e),o=new er;for(let[t,r]of n){let n=new z(t,r);n.receiveShadow=r!==wE.glow,n.castShadow=n.receiveShadow&&(r!==wE.trim||e===`cs`),o.add(n)}a&&o.add(a.clone());let s=new z(v3([K(p8(.009,.012,.62,8),...nD,[0,.31,0]),K(new fd(.022,12,8),`#8a5c22`,`#e6b659`,[0,.63,0])]),wE.trim),c=new z(K(new ud(.28,.17,14,3).translate(.14,.52,0),t,t),pD);for(let e of[s,c])e.position.set(...i),e.castShadow=!0,o.add(e);let l=new z(new ud(2.3,2.3).rotateX(-Math.PI/2),mD(r[0]));return l.position.y=.015,o.add(l),o}var vD=(e,t,n)=>new F(e,t,n),yD=[`#6e4412`,`#f0c060`],bD=[`#25222e`,`#6c6878`],xD={x:1.15,z:-.75,scale:.95};function SD(e,t,n){let r=(e,t)=>.86+.28*Math.abs(Math.sin(n+e*12.9+t*78.2)*43.7%1),i=e.map(([e,n],i)=>Array.from({length:t},(a,o)=>{let s=(o+i%2*.5)/t*Math.PI*2,c=n*r(o,i);return vD(Math.cos(s)*c,e+(n?(r(i,o)-1)*.16*n:0),Math.sin(s)*c)})),a=[];for(let e=0;e<i.length-1;e++)for(let n=0;n<t;n++){let r=i[e],o=i[e+1],s=(n+1)%t;e%2?a.push(r[n],o[s],r[s],r[n],o[n],o[s]):a.push(r[n],o[n],r[s],r[s],o[n],o[s])}let o=new aa().setFromPoints(a);return o.computeVertexNormals(),o}var CD=SD([[.3,0],[.62,.17],[1.18,.33],[1.62,.2],[1.98,0]],7,3),wD=SD([[-.17,0],[-.02,.06],[.06,.055],[.2,0]],5,9),TD=(e,t)=>new Cd({uniforms:e,transparent:!0,side:2,defines:t?{ORBIT:1}:{},vertexShader:`uniform float uTime;varying vec3 vN,vV,vL;
    mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    void main(){vec3 p=position,n=normal;vL=p;
      #ifdef ORBIT
      p=(instanceMatrix*vec4(p,1.)).xyz;n=mat3(instanceMatrix)*n;float k=float(gl_InstanceID);
      p.y+=sin(uTime*1.3+k*2.1)*.06;mat2 r=r2(-uTime*.55);
      #else
      p.y+=sin(uTime*1.1)*.035;mat2 r=r2(uTime*.35);
      #endif
      p.xz=r*p.xz;n.xz=r*n.xz;
      vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vV=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uColor;uniform float uAlpha,uTime,uCrack;varying vec3 vN,vV,vL;${y4}
    void main(){
      vec3 v=normalize(vV),n=normalize(vN);if(dot(n,v)<0.)n=-n;
      vec3 r=reflect(-v,n);float f=pow(1.-dot(n,v),2.6);
      vec2 q=vec2(atan(vL.x,vL.z)*1.6,vL.y*3.)+r.xy*.7; // yansımayla kayan iç damarlar derinlik verir
      float in1=fbm(q+vec2(0.,-uTime*.25)),vein=smoothstep(.07,.0,abs(fbm(q*1.7+9.)-.5));
      float core=exp(-3.2*abs(vL.y-1.15))*pow(dot(n,v),2.);
      vec3 c=uColor*(.16+1.1*in1*in1+1.3*vein*in1);
      c+=mix(uColor,vec3(1.),.3)*core*(1.5+.3*sin(uTime*2.3));
      c+=vec3(1.,.95,.85)*pow(max(dot(r,normalize(vec3(-.45,.75,.5))),0.),22.)*1.6; // güneş parıltısı
      c+=mix(uColor,vec3(.75,.9,1.),.5)*(smoothstep(-.2,.9,r.y)*.16+f*.95);
      #ifdef ORBIT
      c+=mix(uColor,vec3(1.),.25)*(.45+.5*dot(n,v)); // küçük parçalar kendi ışığını taşır
      #endif
      float cr=smoothstep(.055*uCrack,.0,abs(fbm(vL.xy*4.2+vL.z*3.)-.5))*step(.01,uCrack);
      c=mix(c,vec3(3.2,2.7,2.2),cr)+vec3(1.,.8,.7)*pow(uCrack,4.)*1.2;
      gl_FragColor=vec4(c,uAlpha*(.9+.1*f));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function ED(e){let t=new sl([[.5,.12],[.62,.42],[.58,.82],[.4,1.16],[.36,1.32]].map(([e,t])=>vD(e,t,0))),n=new md(t,26,.075,8),r=n.attributes.position,i=vD(0,0,0),a=vD(0,0,0);for(let e=0;e<r.count;e++){let n=Math.floor(e/9)/26;t.getPointAt(n,a),i.fromBufferAttribute(r,e).sub(a).multiplyScalar(1.05-n).add(a),r.setXYZ(e,i.x,i.y,i.z)}return n.computeVertexNormals(),n.rotateY(e)}var eO=e=>{let t=aD();return e(t),Object.entries(t.lists).filter(([,e])=>e.length).map(([e,t])=>[v3(t),wE[e]])},tO=eO(e=>{e.stone(p8(.74,.86,.09,8),bD,[0,.045,0]),e.stone(p8(.6,.68,.09,8),bD,[0,.135,0]);for(let[t,n]of[[.75,.092],[.61,.182]])e.trim(new pd(t,.016,6,8).rotateX(Math.PI/2),yD,[0,n,0]);e.trim(new ld([[.44,.17],[.46,.22],[.34,.26],[.2,.25],[0,.2]].map(e=>new P(...e)),32),yD);for(let t=0;t<4;t++){let n=Math.PI/4+t*Math.PI/2,r=Math.cos(n),i=-Math.sin(n);e.trim(ED(n),yD),e.trim(Y(.2,.17,.17,.02),bD,[r*.55,.2,i*.55],[0,n,0]),e.trim(new pd(.068,.014,8,18),bD,[r*.605,.62,i*.605],[Math.PI/2,0,0])}}),nO=eO(e=>{e.stone(p8(.2,.28,.12,8),iD,[0,.06,0]),e.stone(p8(.13,.18,.72,10),iD,[0,.46,0]),e.trim(new pd(.155,.014,6,20).rotateX(Math.PI/2),yD,[0,.5,0]),e.stone(p8(.21,.14,.12,10),iD,[0,.86,0]);for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.stone(Y(.09,.1,.06,.01),iD,[Math.cos(n)*.175,.96,Math.sin(n)*.175],[0,Math.PI/2-n,0])}for(let t=0;t<3;t++){let n=t/3*Math.PI*2;e.trim(new Sc(.024,.26,6),yD,[Math.cos(n)*.075,1,Math.sin(n)*.075],[Math.sin(n)*.2,0,-Math.cos(n)*.2])}}),rO=e=>{let t=new er;for(let[n,r]of e){let e=new z(n,r);e.castShadow=e.receiveShadow=!0,t.add(e)}return t},iO=new bc(1.7,40).rotateX(-Math.PI/2),aO=e=>new Cd({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 uColor;uniform float uAlpha,uTime;varying vec2 vP;void main(){float d=length(vP)/1.7;gl_FragColor=vec4(uColor*pow(max(1.-d,0.),2.)*uAlpha*(.42+.08*sin(uTime*2.3)),1.);}`});function oO(e){let t={uColor:{value:new R(e)},uAlpha:{value:1},uCrack:{value:0},uTime:d7},n=rO(tO),r=TD(t,!1),i=TD(t,!0),a=new er,o=new ps(wD,i,7),s=new En;for(let e=0;e<7;e++){let t=e/7*Math.PI*2;s.position.set(Math.cos(t)*(.62+e%3*.07),1.35+Math.sin(e*2.4)*.3,Math.sin(t)*(.62+e%3*.07)),s.rotation.set(Math.sin(e*3)*.4,e,Math.cos(e*5)*.4),s.scale.setScalar(.7+e%3*.25),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}o.frustumCulled=!1,a.add(new z(CD,r),o);let c=new z(iO,aO(t));return c.position.y=.03,n.add(a,c),n.userData={u:t,heart:a,free:()=>{n.removeFromParent(),o.dispose();for(let e of[r,i,c.material])e.dispose()},rest:{still:!0}},n}function sO(e){let t=rO(nO),n=new z(wD,TD({...e,uCrack:{value:0}},!1));return n.position.y=1.22,n.scale.setScalar(.9),t.add(n),t.userData.free=()=>{t.removeFromParent(),n.material.dispose()},t}var cO=e=>vD(e.x+xD.x,0,e.z+xD.z);function lO(e,t,n){let r=t.clone().sub(e),i=new z(new xc(.05,.09,r.length(),10,1,!0),hw(n,.6));i.position.copy(e).addScaledVector(r,.5),i.quaternion.setFromUnitVectors(vD(0,1,0),r.normalize()),a7.add(i),U(.75,e=>{i.scale.x=i.scale.z=Math.sin(Math.min(1,e*1.15)*Math.PI)*(1+.25*Math.sin(e*60))||.001},H.lin).then(()=>{i.removeFromParent(),i.geometry.dispose(),i.material.dispose()})}async function uO(e,t,n,r){let i=e.card.power,a=e.group.position.clone(),o=Math.max(1,p9()*.9),s=1.75,c=oO(r),{u:l}=c.userData,u=a.z-1.75;e.stand=c;let d=[-1,1].map(e=>{let t=sO(l);return t.position.set(a.x+e*1.65,-2.6,u+.75),t.scale.setScalar(1.55),t});yC(1.8),J(`stand`),n({kind:`Ruh`,name:`「${i.name}」`,color:i.color}),s9(.55,.4),pw(e=>e.z>a.z+.5||e.distanceTo(a)>.1&&Math.abs(e.x-a.x)<2.4&&e.z<a.z),d9(vD(a.x-2.3,1.15,a.z+7.2*o),vD(a.x-1/o,2.05,a.z),.7),c.position.set(a.x,-3.8,u),c.scale.setScalar(s),a7.add(c,...d),await W(.3);for(let e=0;e<4;e++)nw(vD(a.x+(e-1.5)*.6,.1,u+.6),e%2?r:`#c8a878`,22,4.5);m9(.35),J(`land`),await U(1.15,e=>{c.position.y=-3.8*(1-e),c.position.x=a.x+(E4?0:Math.sin(e*70)*.03*(1-e))},H.out),J(`boom`),m9(.3),nw(vD(a.x,2.3,u),r,60,7,.4);let f=new z(new fd(1,32,20),hw(r,4));f.position.set(a.x,2.1,u),a7.add(f),U(.8,e=>{f.scale.setScalar(.4+e*4.5),f.material.uniforms.uA.value=1-e},H.out).then(()=>{f.removeFromParent(),f.geometry.dispose(),f.material.dispose()}),await Promise.all(d.map(async(e,t)=>{await W(t*.16),await U(.4,t=>e.position.y=-2.6*(1-t),H.back),J(`land`),m9(.12)})),await W(.45),n(`out`),mw(),d9(vD(a.x-3*o,5*o,a.z+10*o),vD(a.x,1,a.z),.45,H.out),await W(.35),J(`shield`);let p=[vD(a.x,2.2,u),...d.map(e=>e.position.clone().setY(1.9))];await Promise.all(t.map(e=>{for(let t of p)lO(t,e.clone().setY(.9),r);return Tw(e,r,.95)})),n(null),s9(0,.6);let m=cO(a),h=xD.scale*pS.big;U(.7,e=>{c.position.set(a.x+(m.x-a.x)*e,0,u+(m.z-u)*e),c.scale.setScalar(s+(h-s)*e);for(let t of d)t.position.y=-2.6*e},H.io).then(()=>{for(let e of d)e.userData.free();c.userData.settled=!0}),await f9(.7)}var dO=SD([[-.13,0],[0,.07],[.12,0]],4,5);async function fO(e,t,n){let r=e.stand;if(!r)return;e.stand=null;let{u:i,heart:a,free:o}=r.userData,s=r.position.clone(),c=r.scale.x,l=Math.max(1,p9()*.9);r.userData.settled=!1,n&&(s9(.5,.3),d9(vD(s.x+1.6,1.7,s.z+6.4*l),vD(s.x+.5/l,1.2,s.z),.5),J(`stop`)),await U(n?.95:.3,e=>{i.uCrack.value=e,E4||(r.position.x=s.x+Math.sin(e*90)*.035*e)},H.lin),a.visible=!1;let u=vD(s.x,s.y+1.2*c,s.z);J(n?`boom`:`death`),n&&(T9(.35,.4),m9(.55)),nw(u,`#${i.uColor.value.getHexString()}`,70,8,.4);let d=TD({...i,uAlpha:{value:1},uCrack:{value:0},uTime:{value:0}},!0),f=new ps(dO,d,42),p=new En;f.frustumCulled=!1;let m=Array.from({length:42},()=>({d:vD(Math.random()-.5,Math.random()*.9-.15,Math.random()-.5).normalize().multiplyScalar(2.2+Math.random()*3.6),s:(.6+Math.random()*1.5)*c,r:Math.random()*9}));f.position.copy(u),a7.add(f),n&&(t({kind:`Bir maç daha gitti`,name:`YENİLGİ`,color:`#ff4257`}),J(`lose`)),U(.5,e=>{i.uAlpha.value=1-e}),await U(1.15,e=>{m.forEach(({d:t,s:n,r},i)=>{p.position.set(t.x*e,Math.max(.05-u.y,t.y*e*1.2-4.4*e*e),t.z*e),p.rotation.set(r+e*9,r*2+e*6,r),p.scale.setScalar(n*(1-e**4)||.001),p.updateMatrix(),f.setMatrixAt(i,p.matrix)}),f.instanceMatrix.needsUpdate=!0},H.lin),f.removeFromParent(),f.dispose(),d.dispose(),n&&(await W(.35),t(null),s9(0,.5),f9(.6)),await U(.45,e=>r.position.y=s.y-1.6*c*e,H.in),o()}var pO=(e,t)=>`<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${t}"/></svg>`,mO=pO(`bolt`,`M14 1 4 14h6l-2 9L20 9h-7z`),hO=pO(`sword`,`M22 2l-1 6L11.5 17.5l2 2-2 2-3-3L4 23l-3-3 4.5-4.5-3-3 2-2 2 2L16 3z`),gO=pO(`heart`,`M12 22C4 16 1 12 1 7.5 1 4 3.5 2 6.5 2 9 2 11 3.5 12 5.5 13 3.5 15 2 17.5 2 20.5 2 23 4 23 7.5 23 12 20 16 12 22z`),_O={arhan:`M6 12h12M7 6v12M4 8.5v7M1.5 11v2M17 6v12M20 8.5v7M22.5 11v2`,hasan:`M3 13.5L17 6c2.5 1.600 4 4.300 4 7.500zM3 13.500V19h18v-5.500M3 16.200h18M14.500 5a1.800 1.800 0 1 1 3-1.500`,emre:`M10 2h4v5c0 2.500 3 3 3 6.500V22H7v-8.500C7 10 10 9.500 10 7zM7 14h10M7 18h10`,eray:`M6 4H5v18h14V4h-1M9 2h6v4H9zM8.500 11h7M8.500 14.500h7M8.500 18h4`,serhat:`M12 2v6M12 16v6M2 12h6M16 12h6M5 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 11.5v1`,kubilay:`M7 2h10v20H7zM10.500 19h3M10 9.500a2 2 0 0 1 4 0c0 1.500-2 1.500-2 3.500M12 15.500v.1`,emir:`M8 2v6M16 2v6M5 8h14v3.500a7 7 0 0 1-14 0zM12 18.500V22`,ardabaz:`M12 3v18M7.500 21h9M4 6.500h16M4 6.500L1.500 14h5zM20 6.500L17.500 14h5zM1.500 14c.8 2 4.200 2 5 0M17.500 14c.8 2 4.200 2 5 0`,samet:`M6 2v5.500a3 3 0 0 0 6 0V2M9 2v20M17.500 2c-2.500 3-2.500 8 0 11zM17.500 13v9`,cekmen:`M2.500 6.500h19V10a2 2 0 0 0 0 4v3.500h-19V14a2 2 0 0 0 0-4zM15 7v2M15 11v2M15 15v2M6 10.500h5M6 13.500h4`,akif:`M3 3h8.500L21.500 13 13 21.500 3 11.500zM7.500 7.500v.1M11 13.500l3-3`,kopya:`M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 14.500h7M9 18h4`,durum:`M7.500 9.500l8.500-3 1.500 4.500L12 22 9.500 21zM7.500 9.500C6.500 6 8.500 3 11.500 3.500c1-2 4.500-1 4.500 3M9 14l6.500-2`,kesinti:`M9.500 18h5M10.500 21.500h3M9.500 18c0-4-3-4.500-3-8.500a5.500 5.500 0 0 1 11 0c0 4-3 4.500-3 8.500M3 21L21 3`,siber:`M12 2.500a8 8 0 0 0-8 8c0 3 1.500 4.500 3 5.500v4h10v-4c1.500-1 3-2.500 3-5.500a8 8 0 0 0-8-8zM8.500 9.500v2.500M15.500 9.500v2.500M10.500 20v-2.500M13.500 20v-2.500`,burs:`M3 7.500h16.500V20H3zM3 7.500L16 3.500v4M19.500 11.500H15a2.200 2.200 0 0 0 0 4.500h4.500M15.500 13.700v.1`,butunleme:`M12 21V9M7.500 13L12 8.500l4.500 4.500M4.500 9a8 8 0 0 1 15 0M3.500 4.500l1 4.500 4.500-1`,degis:`M3 8h16M15 4l4 4-4 4M21 16H5M9 12l-4 4 4 4`,cs:`M8 2.500h8l1 10H7zM4.500 9.500v5.500h15V9.500M12 15v4M7 21.500l5-2.500 5 2.500`,kafe:`M3 4h18v12H3zM8 20.500h8M12 16v4.500M7 8l2.500 2L7 12M12 12.500h4`,ev:`M2.500 11.500L12 3l9.500 8.500M5 9.500V21h14V9.500M10 21v-6.500h4V21M16 3.500v3`,energy:`M4 9h13v5a6.500 6.500 0 0 1-13 0zM17 10.500h2a2.200 2.200 0 0 1 0 4.500h-2.500M8 2.500c-1 1.500 1 2 0 3.500M12.500 2.500c-1 1.500 1 2 0 3.500`,hand:`M6 8h12v13H6zM9 8V5.500a3 3 0 0 1 6 0V8M9 13h6v4H9z`,full:`M3 11h18a9 8 0 0 1-18 0zM2 11h20M8 7.500c-1.200-1.500 1.200-2.500 0-4M12 7.500c-1.200-1.500 1.200-2.500 0-4M16 7.500c-1.200-1.500 1.200-2.500 0-4`,kantin:`M3 9l1.500-5h15L21 9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v9h14v-9M9 21v-5h6v5`,kupon:`M2.500 6.500h19V10a2 2 0 0 0 0 4v3.500h-19V14a2 2 0 0 0 0-4zM15 7v2M15 11v2M15 15v2M6 10.500h5M6 13.500h4`,play:`M8 4.500v15L19.500 12z`,kasa:`M3 9.500l2.500-5h13l2.500 5V20H3zM3 9.500h18M12 13l2.200 1.300v2.500L12 18l-2.200-1.200v-2.500zM7 4.500v5M17 4.500v5`,sefer:`M5 21V3M5 4h13l-3 4 3 4H5M12 17.500h.1M16 19.500h.1M20 17.500h.1`,solo:`M5 8h14v10H5zM12 4v4M12 3v.1M9.500 12v1.500M14.500 12v1.500M8 18v3M16 18v3M2.500 11v4M21.500 11v4`,team:`M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1.500 20c0-4 2-6.500 5.500-6.500 2.500 0 4 1 5 3 1-2 2.500-3 5-3 3.500 0 5.500 2.500 5.500 6.500`,multi:`M8.500 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M16 4.500a3.300 3.300 0 0 1 0 6M18 14.500c2.500.8 4 2.500 4 5.500`,hostDraft:`M9 4h6v9H9zM2.500 7.500l4-1M2.500 7.500l2 8M21.500 7.500l-4-1M21.500 7.500l-2 8M12 16v5M9.500 18.500L12 21l2.500-2.500`,decks:`M4 8h11v13H4zM7.500 8V5H18v13h-3M11 5V2h10v13h-3`,myDeck:`M4 8h11v13H4zM7.500 8V5H18v13h-3M11 5V2h10v13h-3`,cards:`M3 6l9.500-2.500 4 15L7 21zM15 5l6 2-3.500 11.500`,help:`M8 8.500a4 4 0 0 1 8 0c0 3-4 3-4 6.500M12 19.500v.1`,host:`M5 21V3h11v18M2.500 21h19M12.500 12v.1M16 6h3v15`,join:`M8 16a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12.500 11.500H22M18.500 11.500v3.500M22 11.500V14`,duo:`M4 3h16v18H4zM4 12h16M9 8l3-3 3 3M9 16l3 3 3-3`},vO=e=>`<span class="seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${_O[e.split(`+`)[0]]??``}"/></svg></span>`,yO=[`wss://138-2-189-50.sslip.io/discord-the-gathering`,`wss://broker.hivemq.com:8884/mqtt`,`wss://broker.emqx.io:8084/mqtt`],bO=`discord-the-gathering/2/`,xO=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,SO=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),e=>xO[e%31]).join(``),CO=()=>SO(5),wO=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,5),TO=2e3,EO=25e3,ek=9e4,tk=6e4,nk=new TextEncoder,rk=new TextDecoder,ik=e=>{let t=nk.encode(e);return[t.length>>8,t.length&255,...t]};function ak(e,t){let n=[e],r=t.length;do n.push(r&127|(r>127?128:0)),r>>=7;while(r);return new Uint8Array([...n,...t])}function ok(e,t,n,r){let i,a,o,s=!1,c=()=>{let l=i=new WebSocket(e,`mqtt`),u=[];a=!1,o=0,l.binaryType=`arraybuffer`,l.onopen=()=>l.send(ak(16,[...ik(`MQTT`),4,2,0,180,...ik(`dtg`+SO(16))])),l.onclose=()=>{i===l&&!s&&setTimeout(()=>i===l&&!s&&c(),1500)},l.onmessage=e=>{if(!(i!==l||s))for(o=0,u.push(...new Uint8Array(e.data));;){let e=0,i=1;do{if(i>=u.length)return;e|=(u[i]&127)<<7*(i-1)}while(u[i++]&128);if(u.length<i+e)return;let o=u[0]>>4,s=u.slice(i,i+e);u=u.slice(i+e),o===2&&s[1]===0?l.send(ak(130,[0,1,...ik(t),0])):o===9?(a=!0,r()):o===3&&n(rk.decode(new Uint8Array(s.slice(2+(s[0]<<8)+s[1]))))}}};return c(),{put(e){a&&i.readyState===1&&i.send(ak(48,[...ik(t),...nk.encode(e)]))},beat(){a&&++o>4&&(i.close(),c())},close(){s=!0,i.close()}}}var sk=null,ck=e=>sk?.push(e),lk=()=>sk?.end(),uk=()=>sk?.hold(),dk=()=>sk?.state();function fk(e,t,n,r){lk();let i=r?.id??SO(12),a=r?.sent??[],o=r?.peer??null,s=r?.got??0,c=Date.now()-ek+tk,l=!1,u=!1,d=[],f=e=>{u!==e&&(u=e,n.away?.(e))},p=(e,t=o)=>{for(let n of d)n.put(JSON.stringify({s:i,to:t,...e}))},m={push(e){p({t:`m`,n:a.push(e)-1,m:e})},hold(){p({t:`away`})},state:()=>({code:e,hosting:t,id:i,peer:o,sent:a,got:s}),end(e){sk===m&&(sk=null,clearInterval(_),clearTimeout(v),o&&p({t:`bye`}),setTimeout(()=>d.forEach(e=>e.close()),400),e&&n.fail(e))}};sk=m;let h=e=>{let r;try{r=JSON.parse(e)}catch{return}if(sk===m&&r&&r.s!==i){if(r.t===`hi`&&t){if(o&&o!==r.s)return p({t:`full`},r.s);let e=!o;o=r.s,c=Date.now(),f(!1),p({t:`ok`}),e&&(clearTimeout(v),n.open())}else if(r.to===i){if(r.t===`ok`&&!t&&!o)return o=r.s,c=Date.now(),clearTimeout(v),n.open();if(r.t===`full`&&!o)return m.end(`Bu oda dolu.`);if(r.s===o){if(r.t===`away`)return c=Date.now()-ek+tk,f(!0);if(c=Date.now(),f(!1),r.t===`bye`)m.end(`Rakip oyundan ayrıldı.`);else if(r.t===`m`&&r.n===s)s++,n.msg(r.m);else if(r.t===`beat`){for(let e=r.k;e<a.length;e++)p({t:`m`,n:e,m:a[e]});r.re||p({t:`beat`,k:s,re:1})}}}}},g=()=>{!t&&!o&&p({t:`hi`})},_=setInterval(()=>{if(o&&Date.now()-c>ek)return m.end(`Rakibin bağlantısı koptu.`);o&&Date.now()-c>12e3&&f(!0);for(let e of d)e.beat();o||t?p({t:`beat`,k:s}):g()},TO),v=r?0:setTimeout(()=>{l?t||m.end(`Oda bulunamadı. Kodu kontrol et; kankan da oyunun sayfasını açık tutsun.`):m.end(`Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.`)},EO);d=yO.map(r=>ok(r,bO+e,h,()=>{sk===m&&(l||(l=!0,t&&n.ready()),g())}))}var pk=`aadaadadad`;function mk(e){let t=(pk[e.length]===`d`?xv:bv).map(e=>e.id).filter(t=>!e.includes(t));return Array.from({length:3},()=>t.splice(Math.floor(Math.random()*t.length),1)[0])}function hk(){let e=[];for(;e.length<10;)e.push(mk(e)[0]);return e}var gk=(e,t,n)=>new F(e,t,n),_k=new P,vk=`uniform float uH;float px(float w,vec4 m){return w*projectionMatrix[1][1]*uH*.5/-m.z;}`,yk=`float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),1.6);`,bk=(e,t,n,r)=>{let i=new dc(e,new Cd({uniforms:{uH:{value:1},...t},vertexShader:n,fragmentShader:r,transparent:!0,depthWrite:!1,blending:2}));return i.frustumCulled=!1,i.onBeforeRender=()=>{i.material.uniforms.uH.value=s7.getDrawingBufferSize(_k).y},i},xk=120,Sk=7;function Ck(){let e=[],t=[];for(let n=0;n<xk;n++){let r=1-2*(n+.5)/xk,i=Math.sqrt(1-r*r),a=n*2.39996,o=.82+Math.random()*.3,s=Math.random();for(let n=0;n<Sk;n++)e.push(Math.cos(a)*i*o,r*o,Math.sin(a)*i*o),t.push(n/Sk,s)}return new aa().setAttribute(`position`,new vi(e,3)).setAttribute(`info`,new vi(t,2))}var wk=e=>bk(e,{uAge:{value:9},uAt:{value:gk(0,0,0)},uC:{value:new R},uPow:{value:1}},`
  uniform float uAge,uPow;uniform vec3 uAt;attribute vec2 info;varying float vA,vK;${vk}
  void main(){
    float t=uAge-info.x*.34;vec3 p=uAt;float w;
    if(uAge<0.){t=uAge-info.x*.22-info.y*.06;p.y-=26.*t*t;p.x+=sin(t*22.)*.14;w=.5;vA=(1.-info.x)*.03;vK=1.;}
    else{
      t=max(t,0.);p+=position*uPow*(1.-exp(-t*2.1));p.y-=1.5*t*t;w=.62*(1.-info.x*.6);
      vK=exp(-t*3.);
      // İlk anda bütün kıvılcımlar üst üste: kısılmazsa parlama ekranı beyazlatır.
      vA=min(1.,.012+uAge*uAge*9.)*(1.-smoothstep(1.1+info.y*.5,2.3,uAge))*(1.-info.x)*(uAge>1.?.55+.45*sin(uAge*34.+info.y*40.):1.);
    }
    vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(px(w,m),1.5);
  }`,`uniform vec3 uC;varying float vA,vK;void main(){${yk}gl_FragColor=vec4(mix(uC*2.6,vec3(3.4,3.1,2.6),vK)*a*vA,1.);}`),Tk=[`#ffc24a`,`#ff5a5a`,`#6aa2ff`,`#b98bff`,`#5fe0a0`,`#ffe9b8`];function Ek(){let e=Ck(),t=new er,n=Array.from({length:6},()=>wk(e));t.add(...n);let r=0,i=0;return{group:t,step(e){for(let t of n){let n=t.material.uniforms,r=n.uAge.value;n.uAge.value+=e,t.visible=n.uAge.value<2.4,r<0&&n.uAge.value>=0&&i<16&&J(`firework`)}if((r-=e)>0)return;let t=n.find(e=>!e.visible);if(!t)return;let a=t.material.uniforms,o=i%2?1:-1;a.uAge.value=-.75,a.uAt.value.set(o*(7+Math.random()*17),15+Math.random()*9,-42-Math.random()*14),a.uC.value.set(Tk[i%Tk.length]),a.uPow.value=6.5+Math.random()*4.5,t.visible=!0,r=i++<9?.22+Math.random()*.25:.7+Math.random()*.8}}}function eA(){let e=[],t=[];for(let n=0;n<420;n++)e.push((Math.random()-.5)*30,Math.random()*13,11-Math.random()*27),t.push(Math.random(),Math.random());let n=new aa().setAttribute(`position`,new vi(e,3)).setAttribute(`info`,new vi(t,2)),r={value:0};return{group:bk(n,{uTime:d7,uIn:r},`
      uniform float uTime,uIn;attribute vec2 info;varying float vA,vH;${vk}
      void main(){
        vec3 p=position;float t=uTime*(.35+info.x*.6);p.y=mod(p.y-t,13.);
        p.x+=sin(uTime*.6+info.y*30.)*.7;p.z+=cos(uTime*.5+info.x*30.)*.5;
        vH=step(.72,info.y);vA=uIn*smoothstep(0.,1.2,p.y)*smoothstep(13.,10.,p.y)*(vH>.5?.6+.4*sin(uTime*7.+info.x*50.):.5);
        vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px(.07+.1*info.x,m);
      }`,`varying float vA,vH;void main(){${yk}gl_FragColor=vec4(mix(vec3(.42,.4,.44),vec3(3.2,.9,.22),vH)*a*vA,1.);}`),step(e){r.value=Math.min(1,r.value+e*.8)}}}function tA(e){let t={value:0};return{mesh:new z(new ud(64,64),new Cd({uniforms:{uTime:d7,uIn:t,uC:{value:new R(e)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vP;void main(){vP=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uTime,uIn;uniform vec3 uC;varying vec2 vP;
      void main(){
        float r=length(vP),a=atan(vP.y,vP.x),t=uTime*.12;
        float s=pow(.5+.5*sin(a*9.+t*3.),3.)*.6+pow(.5+.5*sin(a*14.-t*4.+1.7),4.)*.5;
        float f=smoothstep(1.,.1,r)*(s*.55+.5*exp(-r*4.5));
        gl_FragColor=vec4(uC*f*uIn,1.);
      }`})),uIn:t}}var nA=null;async function rA({won:e,id:t,winners:n,losers:r,edge:i}){let a=e?`#ffc65c`:`#ff3b46`,o=Math.max(1,p9()*.9);pw(()=>!1),J(`boom`),T9(.9,.5),m9(.8);for(let t=-2;t<=2;t++)nw(gk(t*2.6,.5,i*6.4),e?`#ffd9a0`:`#ff5a4a`,30,8);let s=r.map(async(e,t)=>{await W(.35+t*.11),nw(e.home.clone().setY(.6),`#b8a8a0`,22,4),e.stand&&(e.stand.visible=!1),J(`fall`),await U(.7,t=>{e.group.position.y=-3.4*t},H.in),e.group.visible=!1}),c=d9(gk(0,5.2*o,15.5*o),gk(0,3.1,-6),2.2),l=e?a9(`gece`,2.6):Promise.all([o9(!0,2),s9(.5,1.6)]),u=new er,d=nb({as:t,color:a},d7),f=tA(a),p=e?Ek():eA(),{u:m,armL:h,armR:g}=d.userData;d.userData.fistGeo.dispose(),d.position.set(0,-11,-cb-3),d.scale.setScalar(e?5.8:6.3),f.mesh.position.set(0,5,-cb-8),u.add(f.mesh,d,p.group),a7.add(u);let _=0,v=t=>{_+=t,(!e||_>1.1)&&p.step(t),h.rotation.x=Math.sin(_*(e?1.6:.7))*.5,E4||n.forEach((e,t)=>{e.group.position.y=Math.max(0,Math.sin(_*5.2-t*.7))*.42*Math.min(1,_/2)*pS.big})};w4.add(v),nA={group:u,step:v,u:m,giant:d,glow:f,winners:n},g.rotation.x=0,await W(.8),J(`charge`);let y=U(1.5,t=>{d.position.y=-11+(e?7.4:6.9)*t,f.uIn.value=t*(e?.6:.5)},H.out);await Promise.all([y,c,l,...s])}var iA=()=>rS(1,.9);async function aA(){if(!nA)return;let{group:e,step:t,u:n,giant:r,glow:i,winners:a}=nA,o=r.position.y,s=i.uIn.value;nA=null,rS(0,.6),mw();for(let e of a)e.group.position.y=0;await Promise.all([s9(0,.6),a9(null,.8).then(()=>o9(!1,.4)),U(.6,e=>{r.position.y=o-5*e,n.uAlpha.value=1-e,i.uIn.value=s*(1-e)},H.in)]),w4.delete(t),e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.()})}function oA(e,t){let n=new Map,r=[],i=new Map,a=[0,0],o=[0,0],s=[t,t].flat(),c=null,l=(e,t,n)=>{c&&e!==c.owner&&(a[c.owner]+=t,o[c.owner]+=n,c.sum.dmg+=t,c.sum.down+=n)};for(let t of e)if(t.t===`play`){let e=t.owner+t.id;i.has(e)||i.set(e,{id:t.id,owner:t.owner,dmg:0,down:0}),n.set(t.uid,{owner:t.owner,sum:i.get(e)})}else if(t.t===`domain`)for(let e of t.lanes)r[e]=t.uid;else[`attack`,`stand`,`skill`].includes(t.t)?c=n.get(t.uid):t.t===`brawl`||t.t===`late`?c=null:t.t===`pulse`?c=n.get(r[t.lanes[0]]):t.t===`hit`?l(n.get(t.uid)?.owner,t.n,0):t.t===`death`?l(n.get(t.uid)?.owner,0,1):t.t===`hero`&&(l(t.p,s[t.p]-t.hp,0),s[t.p]=t.hp);return{dmg:a,down:o,star:e=>[...i.values()].filter(t=>t.owner===e).sort((e,t)=>t.dmg+t.down*3-e.dmg-e.down*3)[0]??null}}var sA={arhan:{say:`turda iki kere vurur`,strikes:2,trait:`Turda iki kere vurur. Bir kartı devirince +1 alır.`},hasan:{say:`Arhan 8 hasar atar`,power:{amount:8,text:`LoL RP’si karşılığında Arhan’ı çağırır. Arhan 8 hasarlık yumruk atar, artanı arkaya geçer.`}},emre:{say:`gecesi iki kat işler`,power:{allyAtk:2,foeAtk:-2,text:`Şafak sökene kadar sokakta millete saldırır. Kartların +2, rakibinkiler −2 saldırı.`}},eray:{say:`yazılanlar 4 hasar alır`,power:{pulse:4,text:`Bütün rakip takımı nöbete yazar. Yazılanlar her turunun sonunda 4 hasar alır.`}},serhat:{say:`iki hedefe birden sıkar`,splits:!0,trait:`Hedefini seçer, en zayıf karta da sıkar. Arda Baz’la +2 saldırı.`},kubilay:{say:`her vuruştan 2 az hasar alır`,armor:2,trait:`Her vuruştan 2 az hasar alır.`},ardabaz:{say:`8 kalkan verir`,power:{amount:8,text:`Bayıla bayıla LoL oynar. Buradaki kartlarına 8 kalkan verir.`}},samet:{say:`2 enerji yer, turda 2 can iyileşir`,regen:2,trait:`Tur başında 2 can iyileşir.`,power:{amount:2,text:`Gözünü rakibin enerjisine diker. Rakip sonraki turuna 2 enerji eksik başlar.`}},cekmen:{say:`her tur kesin 1 enerji getirir`,wage:1,trait:`Her tur başı +1 enerji.`},akif:{say:`artık satış koymaz`,flaky:0,trait:`Artık satış koymaz. Arda Baz’la aynı yoldaysa +2 saldırı.`}};for(let e of bv)for(let t=2;t<=3;t++){let n=`${e.id}+${t}`,{say:r,power:i,...a}=t===3?sA[e.id]:{};V[n]={...e,...a,id:n,lv:t,atk:e.atk+t-1,hp:e.hp+(t-1)*2,power:e.power&&{...e.power,...i}}}var cA=e=>V[e].lv??1,lA=e=>`${Sv(e)}+${cA(e)+1}`,uA=e=>!V[e].type&&cA(e)<3,dA=e=>`${cA(e)+1}. seviye: +1 saldırı, +2 can${cA(e)+1===3?`, ${sA[Sv(e)].say}`:``}`,fA=20,pA={serhat:[`serhat`,`samet`,`cekmen`,`kopya`,`durum`,`burs`],arhan:[`arhan`,`hasan`,`samet`,`cekmen`,`kopya`,`burs`],emre:[`emre`,`serhat`,`arhan`,`samet`,`kopya`,`burs`]},mA={akif:{name:`Akif`,title:`Namussuz Satıcı`,color:`#9fb4d8`,hp:12,cards:[`akif`,`samet`,`cekmen`,`kopya`,`durum`,`burs`],say:[`Almanlar çevrimdışı, sana kaldım.`,`Almanlar yazdı, ben kaçar!`]},kubilay:{name:`Kubilay`,title:`Kamerası Açık`,color:`#4aa8ff`,hp:15,cards:[`kubilay+2`,`ardabaz`,`eray`,`samet`,`ev`,`durum`],say:[`Kameram açık. Uyursam kızma.`,`Uyuyordum, bu sayılmaz.`]},arhan:{name:`Arhan`,title:`Çelik Beden`,color:`#ff8a1f`,hp:20,cards:[`arhan`,`hasan`,`samet`,`cekmen`,`durum`,`kopya`],say:[`BAAASSS ULAN BAASS!`,`Son set. Bırakmam!`]},eray:{name:`Eray`,title:`Nöbetçi Amiri`,color:`#dcc383`,hp:15,cards:[`eray+2`,`emre`,`kubilay`,`samet`,`kesinti`,`siber`],say:[`Adını nöbet listesine yazdım.`,`Bu gece nöbet sende!`]},hasan:{name:`Hasan`,title:`Final Haftası`,color:`#ff4a3a`,hp:38,exam:3,cards:[`hasan+2`,`eray+2`,`arhan+2`,`kubilay+2`,`siber`,`kopya`],say:[`Ben 48 aldım, sen de alacaksın.`,`Kitapta mı? Pastaymış!`]}},hA={energy:{name:`Sabah Kahvaltısı`,text:`Her kavganın ilk turuna 2 fazla enerjiyle başlarsın.`},hand:{name:`Dolu Çanta`,text:`Her kavgaya elinde 1 fazla kartla başlarsın.`},full:{name:`Anne Yemeği`,text:`En fazla canın 6 artar, hemen 6 can kazanırsın.`}},gA={kantin:{name:`Kantin`,text:`8 can kazanırsın.`},kupon:{name:`Çekmen’in Kuponu`,text:`Yarı ihtimalle bir kartın bedava seviye atlar. Yatarsa 5 can gider.`}},_A=(e,t)=>e[Math.floor(t()*e.length)];function vA(e,t=Math.random){return{hero:e,deck:[...pA[e]],hp:fA,full:fA,energy:0,hand:0,foes:[`akif`,_A([`kubilay`,`arhan`,`eray`].filter(t=>t!==e),t),`hasan`],at:0,step:`fight`,offer:null}}function yA(e,t,n=Math.random){e.hp=t,e.at===e.foes.length-1?e.step=`done`:(e.step=`reward`,e.offer=bA(e,n))}function bA(e,t){let n=new Set(e.deck.map(Sv)),r=e.deck.find(t=>Sv(t)===e.hero),i=e.deck.filter(uA),a=uA(r)?r:_A(i,t),o=_A(bv.filter(e=>!n.has(e.id)),t).id,s=[...Object.keys(hA).map(e=>({t:`perk`,id:e})),...xv.filter(e=>!n.has(e.id)).map(e=>({t:`new`,id:e.id})),...i.filter(e=>e!==a).map(e=>({t:`up`,id:e}))];return[{t:`up`,id:a},{t:`new`,id:o},_A(s,t)]}var xA=(e,t)=>{e.deck[e.deck.indexOf(t)]=lA(t)};function SA(e,{t,id:n}){t===`up`?xA(e,n):t===`new`?e.deck.push(n):n===`full`?(e.full+=6,e.hp+=6):e[n]+={energy:2,hand:1}[n],e.at++,e.offer=null,e.step=e.at===e.foes.length-1?`door`:`fight`}function CA(e,t,n=Math.random){if(e.step=`fight`,t===`kantin`)return e.hp=Math.min(e.full,e.hp+8),null;let r=e.deck.filter(uA);if(r.length&&n()<.5){let t=_A(r,n);return xA(e,t),{won:!0,id:lA(t)}}return e.hp=Math.max(1,e.hp-5),{won:!1}}var wA=e=>!!e&&e.hero in pA&&Array.isArray(e.deck)&&e.deck.every(e=>e in V)&&e.foes?.every(e=>e in mA)&&e.at in e.foes&&e.hp>0&&[`fight`,`reward`,`door`].includes(e.step)&&(e.step!==`reward`||Array.isArray(e.offer)),TA=(e,t,n)=>new F(e,t,n),EA=e=>e.map(e=>new P(...e)),ej=`#e02a2a`,tj=(e,t,n)=>{let r=Object.assign(document.createElement(`canvas`),{width:e,height:t});return n(r.getContext(`2d`),e,t),Object.assign(new mc(r),{colorSpace:O,anisotropy:4})};function nj(e,t,n,r){e.save(),e.translate(t,n),e.rotate(-.14),e.strokeStyle=e.fillStyle=ej,e.lineWidth=r*.1,e.lineCap=`round`;for(let t of[1,1.09])e.beginPath(),e.ellipse(0,0,r*1.25*t,r*t,.1,.4*t,6.5*t),e.stroke();e.font=`400 ${r*1.15}px "Dela Gothic One", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`48`,0,r*.06),e.restore()}function rj(e,t,n){let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#f4ecd6`),r.addColorStop(1,`#d6c8a4`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(70, 110, 170, .38)`,e.lineWidth=2;for(let r=n*.1;r<n;r+=n*.052)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();e.strokeStyle=`rgba(200, 50, 50, .45)`,e.beginPath(),e.moveTo(t*.13,0),e.lineTo(t*.13,n),e.stroke()}var ij=()=>tj(256,340,(e,t,n)=>{rj(e,t,n),e.strokeStyle=`rgba(30, 40, 90, .75)`,e.lineWidth=3;for(let r=3;r<14;r++){e.beginPath();for(let i=.18;i<.4+r*37%50/100;i+=.02)e.lineTo(t*i,n*(.1+r*.052-.012-.012*Math.sin(i*90+r)));e.stroke()}nj(e,t*.76,n*.12,n*.07)}),aj=`uniform float uTime;${y4}`,oj=()=>bx(new Td({vertexColors:!0,roughness:.6}),{uTime:d7},aj,`diffuseColor.rgb*=.75+.45*fbm(vL.xy*7.+vL.z*5.);`,``),sj=`#c8912e`,cj=`#6b3417`,lj=()=>v3([G(new ld(new _l(EA([[0,1.42],[.14,1.4],[.21,1.28],[.2,1.14],[.1,1],[.085,.74],[.13,.5],[.24,.42]])).getPoints(42),40),cj),G(new xc(.25,.27,.07,32),sj,[0,.4,0]),G(new xc(.5,.56,.24,40),cj,[0,.25,0]),G(new pd(.555,.022,8,48),sj,[0,.14,0],[Math.PI/2,0,0]),G(new xc(.54,.54,.13,40),ej,[0,.065,0])]),uj=26;function dj(){let e=new ud(.42,.56,4,4),t=e.attributes.position,n=new En;for(let e=0;e<t.count;e++)t.setZ(e,Math.sin(t.getX(e)*7)*.03+t.getY(e)**2*.25);e.computeVertexNormals();let r=new ps(e,new Td({map:ij(),roughness:1,side:2}),uj);return r.frustumCulled=!1,r.step=e=>{for(let t=0;t<uj;t++){let i=e*(.32+t%3*.05)+t*2.4,a=2.05+t%5*.22;n.position.set(Math.cos(i)*a,.5+t*.37%1*3+Math.sin(e*.9+t)*.16,Math.sin(i)*a),n.rotation.set(Math.sin(e*.8+t)*.5,-i+Math.PI/2+Math.sin(t)*.6,Math.sin(e*.6+t*2)*.6),n.updateMatrix(),r.setMatrixAt(t,n.matrix)}r.instanceMatrix.needsUpdate=!0},r.step(0),r}var fj=e=>{e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),e.isInstancedMesh&&(e.material.map.dispose(),e.dispose()),e.material?.dispose()})};async function pj(e,t,{name:n,title:r,color:i}){let a=Math.max(1,p9()*.9),o=new er,s=nb({as:t,color:i},d7),c=dj();s.userData.fistGeo.dispose(),s.scale.setScalar(2),o.add(s,c),o.scale.setScalar(3.1),o.position.set(0,-14,-cb-3),a7.add(o);let l=(e,t)=>{c.step(t),s.userData.armL.rotation.x=Math.sin(t*.8)*.4};w4.add(l),yC(2.6),J(`stand`),s9(.45,.8);let u=d9(TA(0,4.6*a,14.5*a),TA(0,4.2,-6),1.3);for(let e=-2;e<=2;e++)nw(TA(e*2.4,.5,-cb+.4),e%2?`#f4ecd6`:`#ff5a3a`,26,6);m9(.4),await Promise.all([u,U(1.6,e=>{o.position.y=-14+10.4*e},H.out)]),e({kind:r,name:n,color:i}),await W(.5),await _j(TA(4.2,0,.5),3.2),await W(.9),e(null),s9(0,.9),await Promise.all([U(.9,e=>{o.position.y=-3.6-12*e},H.in),f9(1)]),w4.delete(l),fj(o)}var mj=(()=>{let e;return()=>e??=tj(256,256,(e,t)=>{e.clearRect(0,0,t,t),nj(e,t/2,t/2,t*.34)})})(),hj=(e,t)=>{let n=new z(new ud(e,e).rotateX(-Math.PI/2),new uo({map:mj(),transparent:!0,depthWrite:!1,opacity:t,toneMapped:!1}));return n.renderOrder=2,n};function gj(e){let t=hj(.95,0);t.rotation.x=.75,t.material.depthTest=!1,t.position.set(.95,2.25,.2),e.add(t),J(`stop`);let n=(e,r)=>{t.parent?.parent?(t.material.opacity=.8+.2*Math.sin(r*5),t.scale.setScalar(1+.06*Math.sin(r*5))):(w4.delete(n),t.geometry.dispose(),t.material.dispose())};w4.add(n)}async function _j(e,t,n=()=>{},r=()=>{}){let i=oj(),a=new z(lj(),i),o=hj(t*1.17,.95);a.castShadow=!0,a.scale.setScalar(t),a.rotation.set(.12,.4,-.1),a7.add(a),J(`charge`),await U(.55,t=>{a.position.set(e.x,11-6.2*t,e.z),n(t)},H.out),await U(.13,e=>{a.position.y=4.8-4.7*e,r(e)},H.in),J(`boom`),m9(.6),T9(.25,.3),nw(TA(e.x,.3,e.z),ej,46,7),nw(TA(e.x,.3,e.z),`#f4ecd6`,26,5),o.position.set(e.x,.09,e.z),a7.add(o),await W(.35),await U(.4,e=>{a.position.y=.1+11*e},H.in),a.removeFromParent(),a.geometry.dispose(),i.dispose(),U(2.2,e=>{o.material.opacity=.95*(1-Math.max(0,e*2-1))},H.lin).then(()=>{o.removeFromParent(),o.geometry.dispose(),o.material.dispose()})}function vj({group:e}){let t=e.position.clone();return _j(t,2.3,n=>{E4||(e.position.x=t.x+Math.sin(n*60)*.04*n)},t=>{e.scale.y=Math.max(.04,1-Math.max(0,t-.45)*1.8),t===1&&(e.visible=!1)})}var yj,bj=()=>yj??=(()=>{let e=new er().add(dj(),new z(lj(),oj()),hj(1,.5));return hS(e).then(()=>e.children.slice().forEach(fj))})(),X=e=>document.getElementById(e),xj=`bot`,Z=0,Sj=+(Math.random()<.5),Cj=[],wj=``,Tj=null,Ej=!1,eM=e=>e===Z?0:1,tM=e=>xj===`duo`?e:eM(e),nM=e=>xj===`team`?[`Siz`,`Rakipler`][e]:xj===`duo`?`${e+1}. oyuncu`:e===Z?`Sen`:wj||`Rakip`,rM=e=>xj===`team`?[`Sıra sende`,`1. rakip oynuyor`,`Kankan oynuyor`,`2. rakip oynuyor`][uy(Q)]:xj===`duo`?`${nM(e)} oynuyor`:e===Z?`Sıra sende`:`${nM(e)} oynuyor`,iM=[`#2f6bff`,`#ff2f4a`],aM=8,Q,oM=()=>xj===`team`?0:Z,sM=()=>Q.seats[oM()],cM=()=>uy(Q)===oM(),lM=!0,uM=null,dM=null,fM=[],pM,mM=[],hM=[],gM=new Map,_M=new Map,vM=()=>{try{let e=localStorage.getItem(`kasa`);return e?u3(JSON.parse(e)):o3()}catch{return o3()}},yM=vM(),bM={},xM=e=>xj===`duo`||e===Z?yM.on:xj===`net`?bM:{};function SM(e){yM=vM();let t=e(yM);try{localStorage.setItem(`kasa`,JSON.stringify(yM))}catch{}return t}await Promise.all([_6([...bv,...xv]),document.fonts.load(`40px "Dela Gothic One"`,`ゴAığ`),document.fonts.load(`600 40px "Grenze"`,`Aığ`)]);var CM=(e,t)=>`kart/${_3(e,t)}.webp`;X(`view`).append(s7.domElement),addEventListener(`resize`,()=>{mS(),Q&&(wN(null),SN())}),mS();var wM={domain:`Alan`,stand:`Ruh`,skill:`Yetenek`};function TM(e,t){let n=e.power,r=e.type?{event:`Olay, bir kerelik`,place:`Mekân, bir yola`}[e.type]:n?wM[n.kind]+(n.turns?`, ${n.turns} tur`:``)+(n.scope?n.scope===`map`?`, harita`:`, koridor`:``):`Hep açık`,i=`${n?`${n.text} `:``}${e.trait??(e.type?e.text:``)}`;return`<span class="art"><img src="${CM(e.id,t)}" alt="" draggable="false"></span><span class="cost" title="Oynamak için enerji">${mO}${e.cost}</span>${e.lv?`<span class="lv">${e.lv}. seviye</span>`:``}
    <div class="mid">${e.type?``:`<b class="a" title="Saldırı">${hO}${e.atk}</b>`}${vO(e.id)}${e.type?``:`<b class="h" title="Can">${gO}${e.hp}</b>`}</div>
    <div class="who"><h3>${e.name}</h3><small>${e.title}</small></div>
    <div class="kind"><span>${r}</span>${e.type?``:`<span title="Bu koridorda +1 saldırı">${gv[e.biome].name}</span>`}</div>
    <p${i.length>100?` class="long${i.length>138?` full`:``}"`:``}>${n?`<b class="use" title="Kullanmak için enerji">${mO}${n.cost}</b> `:``}${i}</p>`}function EM(e,t=`div`,n=yM.on){let r=document.createElement(t);r.className=`card ${e.type??e.power?.kind??``}`,r.style.setProperty(`--c`,e.color),e.type||r.style.setProperty(`--b`,gv[e.biome].color),r.innerHTML=TM(e,n);let i=r3(Sv(e.id),n[Sv(e.id)]);return i&&(r.dataset.tier=i.tier,r.style.setProperty(`--k`,t3[i.tier].color),r.style.setProperty(`--c`,i.color),r.querySelector(`h3`).textContent=i.name,r.querySelector(`h3`).classList.toggle(`long`,i.name.length>13)),r}function eN(){X(`round`).innerHTML=`<small>Tur</small>${dy(Q)}`;for(let e of[0,1]){let t=e===Z?sM():Q.players[e],n=X(`plate`+e);n.classList.toggle(`me`,!tM(e)),n.classList.toggle(`foe`,!!tM(e));let r=pM[e]/Q.players[e].full;n.firstChild||(n.innerHTML=`<div class="life"><span><i class="lag"></i><i></i></span><em></em><b></b></div><div class="pips"></div><div class="mate" hidden></div><div class="zones"></div>`),n.querySelectorAll(`.life i`).forEach(e=>e.style.transform=`scaleX(${r})`),n.querySelector(`.life b`).textContent=pM[e],Tj&&e!==Z&&!n.querySelector(`.rival`)&&n.insertAdjacentHTML(`beforeend`,`<img class="rival" src="${CM(Tj.foes[Tj.at])}" alt="">`),n.querySelector(`.life em`).textContent=nM(e)+(Ej&&e!==Z?` bekleniyor`:``);let i=n.querySelector(`.pips`);if(i.setAttribute(`aria-label`,`${t.energy} enerji`),i.innerHTML=`<b>${mO}${t.energy}</b>`+Array.from({length:Math.max(t.maxEnergy??3,t.energy)},(e,n)=>`<i class="${n<t.energy?`on`:``}"></i>`).join(``),xj===`team`&&e===Z){let{hand:e,energy:t}=Q.seats[2],r=n.querySelector(`.mate`);r.hidden=!1,r.innerHTML=`<span>Kankan</span>${uy(Q)===2?`<b>${mO}${t}</b>`:``}<i class="faces">${e.map(e=>`<img src="${CM(e)}" alt="${V[e].name}" title="${V[e].name}, ${V[e].cost} enerji" style="--c:${V[e].color}">`).join(``)}</i>`}let a=[...new Set(Q.domains.filter(t=>t?.owner===e))].map(e=>`<p style="--z:${vv[e.power.style].color}"><span>${e.power.name}, ${e.turns} tur</span></p>`).join(``),o=n.querySelector(`.zones`);o.dataset.now!==a&&(o.dataset.now=a,o.innerHTML=a)}}var tN=()=>SS(Q.domains,e=>nP[tM(e.owner)]),nN=()=>vC(Q.winner===null?Q.domains.some(Boolean)?`alan`:Math.min(...pM)<=aM?`son`:`mac`:`menu`);function rN(e,t){pM[e]=t;let n=X(`plate`+e);n.querySelectorAll(`.life i`).forEach(n=>n.style.transform=`scaleX(${t/Q.players[e].full})`),n.querySelector(`.life b`).textContent=t,n.classList.remove(`hurt`),n.offsetWidth,n.classList.add(`hurt`)}function iN(){let{hand:e,energy:t}=sM(),n=[...e];for(let e of mM){let t=n.indexOf(e);t>=0&&(n[t]=null)}mM=[...e],X(`hand`).style.setProperty(`--n`,e.length),X(`hand`).replaceChildren(...e.map((r,i)=>{let a=V[r],o=EM(a,`button`);return o.type=`button`,o.style.setProperty(`--d`,i-(e.length-1)/2),o.setAttribute(`aria-label`,a.type?`${a.name}, destek kartı, ${a.cost} enerji. ${a.text}`:`${a.name}, ${a.cost} enerji, ${a.atk} saldırı, ${a.hp} can. ${a.power?.text??``}`),o.classList.toggle(`dear`,a.cost>t),o.classList.toggle(`sel`,i===uM),o.classList.toggle(`new`,!!n[i]),o.dataset.i=i,o}))}function aN(e){X(`hint`).textContent=e||X(`hint`).textContent,e&&X(`hint`).classList.toggle(`low`,!!(vN||fN)),X(`hint`).classList.toggle(`on`,!!e)}function oN(e){if(uM===null)return[];if(fN)return fy(Q,1-Z).filter(pN).map(e=>({p:1,lane:e.lane,row:e.row,level:fN.picks.includes(e.uid)?2.4:1}));let t=[],n=cN??e;for(let e of sb)for(let r of wv)l2(Q,Z,uM,e,r)&&t.push({p:0,lane:e,row:r,level:n?.p===0&&n.lane===e&&n.row===r?2.4:1,old:!!sN({lane:e,row:r})});let r=t.some(e=>!e.old);return t.filter(e=>!e.old||!r||e.level>1)}var sN=e=>V[sM().hand[uM]].type?null:Q.board[Z][e.lane][e.row],cN=null;function lN(e){if(cN?.el.remove(),cN=null,!e)return;let t=sN(e),n=V[sM().hand[uM]],r=document.createElement(`button`);r.type=`button`,r.className=`slide over`,r.innerHTML=`Yerine koy<b>${mO}${n.cost}</b>`,r.setAttribute(`aria-label`,`${V[t.id].name} yerine ${n.name} koy, ${n.cost} enerji`),cN={p:0,lane:e.lane,row:e.row,el:r},r.onclick=()=>eF(e);let[i,a]=xS(hP(gM.get(t.uid)));r.style.left=i+`px`,r.style.top=a+`px`,X(`labels`).append(r),CS(oN()),aN(`${V[t.id].name} destene döner${Q.domains.some(e=>e?.uid===t.uid)?`, açtığı alan kapanır`:``}. ${n.name} gelir ama bu tur vurmaz.`)}function uN(e){if(uM=e,e!==null&&J(`pick`),wN(null),lN(null),mN(e!==null&&V[sM().hand[e]].act===`swap`&&l2(Q,Z,e,0,`front`)),document.querySelectorAll(`#hand .card`).forEach((t,n)=>t.classList.toggle(`sel`,n===e)),CS(oN()),wR(),e===null)return aN(``);let t=V[sM().hand[e]],n=sM().energy,r=sb.findIndex(e=>_v(ab,e)===t.biome),i=fy(Q,Z).filter(e=>cy(Q,Z,e.lane)===oM()).length===(xj===`team`?2*ob:8);aN(cM()?t.cost>n?`${t.name} ${t.cost} enerji istiyor, sende ${n} var.`:fN?`Yerleri değişecek iki rakip kartı seç.`:t.type===`event`?l2(Q,Z,e,0,`front`)?`Kullanmak için kendi tarafına bırak.`:dN[t.act]:t.type===`place`?`Kuracağın yolu seç. O yoldaki eski mekânının yerine geçer.`:`${i?`Tahtan dolu: yerine koyacağın kartını seç, eskisi destene döner.`:`Parlayan bir yuva seç.`} ${xj===`team`&&r>=ob?``:`${gv[t.biome].name} koridorunda +1 saldırı alır.`}${xj===`team`?` ${gv[4].gift}`:``}${t.aims?` Öne koyarsan sonraki turdan itibaren kime vuracağını seçersin.`:``}`:`Sıra sende değil.`)}var dN={blackout:`Rakibin açık alanı yok, şimdi işe yaramaz.`,revive:`Henüz devrilen kartın yok.`,swap:`Bir rakibin tahtada en az iki kartı olmalı.`,freeze:`Şu an donabilecek rakip kart yok.`},fN=null,pN=e=>fN?.picks.length?u2(Q,e,py(Q,fN.picks[0])):fy(Q,1-Z).some(t=>t!==e&&u2(Q,t,e));function mN(e){fN?.els.forEach(e=>e.remove()),fN=null,e&&(fN={picks:[],els:fy(Q,1-Z).filter(pN).map(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`aim swap`,t.dataset.uid=e.uid,t.innerHTML=vO(`degis`),t.setAttribute(`aria-label`,`${V[e.id].name} yer değiştirsin`),t.onclick=()=>hN(e.uid);let[n,r]=xS(hP(gM.get(e.uid)));return t.style.left=n+`px`,t.style.top=r+`px`,X(`labels`).append(t),t})})}function hN(e){if(fN.picks=fN.picks.includes(e)?[]:[...fN.picks,e],fN.picks.length===2)return wP({t:`play`,i:uM,lane:0,row:`front`,picks:fN.picks});for(let e of fN.els){e.hidden=!pN(py(Q,+e.dataset.uid));let t=fN.picks.includes(+e.dataset.uid);e.classList.toggle(`on`,t),e.setAttribute(`aria-pressed`,t)}CS(oN()),aN(fN.picks.length?`Şimdi ikincisini seç.`:`Yerleri değişecek iki rakip kartı seç.`)}var gN=[];function _N(e){let t=gN.length;for(let{el:e}of gN)e.remove();let n=e&&!lM&&e.owner===Z&&py(Q,e.uid);gN=n?[n.lane-1,n.lane+1].filter(e=>g2(Q,n,e)).map(t=>{let r=document.createElement(`button`);r.type=`button`,r.className=`slide`,r.innerHTML=`Kaydır<b>${mO}1</b>`,r.title=`Turda bir kez. Kayan kart bu tur vurmaz.`,r.setAttribute(`aria-label`,`${e.card.name} kartını ${gv[_v(ab,t)].name} yoluna kaydır, 1 enerji. ${r.title}`),r.onclick=()=>wP({t:`slide`,uid:n.uid,lane:t});let[i,a]=xS(i7(0,t,n.row));return r.style.left=i+`px`,r.style.top=a+`px`,X(`labels`).append(r),{el:r,slot:{p:0,lane:t,row:n.row,level:1}}}):[],(t||gN.length)&&CS(gN.map(e=>e.slot))}var vN=null;function yN(e){vN?.els.forEach(e=>e.remove()),vN&&uM===null&&aN(``);let t=e&&!lM&&e.owner===Z&&py(Q,e.uid),n=t&&v2(Q,t)?fy(Q,1-Z):[];return(vN=n.length?{v:e,els:n.map(n=>{let r=document.createElement(`button`);r.type=`button`,r.className=`aim`,r.classList.toggle(`on`,t.aim===n.uid),r.innerHTML=vO(`serhat`),r.setAttribute(`aria-label`,`${e.card.name}: ${V[n.id].name} ${t.aim===n.uid?`kartından nişanı kaldır`:`kartına nişan al`}`),r.onclick=()=>wP({t:`aim`,uid:t.uid,target:n.uid});let[i,a]=xS(hP(gM.get(n.uid)));return r.style.left=i+`px`,r.style.top=a+`px`,X(`labels`).append(r),r})}:null)&&aN(`${e.card.name} kime vursun? Kartını okumak için ona yeniden dokun.`),!!vN}var bN=!1,xN=1;function SN(){if(X(`labels`).querySelectorAll(`.peek`).forEach(e=>e.remove()),!bN||lM||!Q||!cM()||Q.winner!==null)return;let e=C2(Q),t=innerWidth,n=innerHeight,r=e=>xS(hP(gM.get(e))),i=e.hits.map(e=>{let[t,n]=r(e.uid),[i,a]=e.target?r(e.target):xS(new F(gM.get(e.uid).home.x,0,-6.6)),o=Math.hypot(i-t,a-n)||1,s=(i-t)/o,c=(a-n)/o,[l,u]=[i-s*30,a-c*30],d=Math.min(26,o*.16)*(gM.get(e.uid).row===`back`?1:-1);return`<path class="${e.maybe?`maybe`:``}" d="M${t+s*26} ${n+c*26}Q${(t+l)/2+d} ${(n+u)/2} ${l} ${u}" marker-end="url(#tip)"/>`}).join(``),a=document.createElement(`div`);a.className=`peek`,a.innerHTML=`<svg width="${t}" height="${n}" aria-hidden="true"><defs><marker id="tip" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0 10 5 0 10z"/></marker></defs>${i}</svg>`;let o=(e,n,r,i,o)=>{let s=document.createElement(`p`),c=[i&&`Devrilir`,o.some(e=>e.maybe)&&`satış koyabilir`,o.some(e=>e.twice)&&`iki kat olabilir`].filter(Boolean).join(`, `);s.innerHTML=`<b>${r?`−${r}`:`Kalkan tutar`}</b>${c?`<span>${c}</span>`:``}`,s.style.left=Math.min(t-60,Math.max(60,e))+`px`,s.style.top=n+`px`,a.append(s)};for(let[t,n]of Object.entries(e.loss))o(...r(+t),n,e.dead.includes(+t),e.hits.filter(e=>e.target===+t));if(e.hero){let t=X(`plate`+(1-Z)).getBoundingClientRect();o(t.left+t.width/2,t.bottom+16,e.hero,e.hero>=Q.players[1-Z].hp,e.hits.filter(e=>!e.target))}X(`labels`).append(a),!e.hits.length&&!Object.keys(e.loss).length&&aN(`Bu tur hiçbir kartın vurmuyor.`)}function CN(e){e!==bN&&(bN=e,uM===null&&aN(``),SN())}function wN(e){if(dM=e,yN(null),_N(e),X(`inspect`).hidden=!e,X(`inspect`).classList.toggle(`left`,e?.lane>=ob),!e)return;let t=document.createElement(`p`);t.className=`joke`,t.textContent=e.card.joke,X(`inspect`).replaceChildren(EM(e.card,`div`,xM(e.owner)),t)}function TN(e){let t=X(`banner`);t.textContent=e,t.classList.remove(`on`),t.offsetWidth,t.classList.add(`on`)}function EN(e){let t=X(`title`);if(e===`out`)return t.classList.add(`out`);document.body.classList.toggle(`cine`,!!e),e?(t.classList.remove(`out`),t.style.setProperty(`--t`,e.color),t.innerHTML=`<div class="k">${e.kind}</div><div class="n">${e.name}</div>${e.sub?`<div class="s">${e.sub}</div>`:``}`):(T4.speed=xN,t.classList.add(`out`))}function eP(e,t,n=``){let r=document.createElement(`div`);r.className=`pop `+n,r.textContent=t;let[i,a]=xS(e);r.style.top=a+`px`,r.onanimationend=()=>r.remove(),X(`labels`).append(r);let o=r.offsetWidth/2+6;r.style.left=Math.min(innerWidth-o,Math.max(o,i))+`px`}var tP=.13,nP=[[.12,.6,3.2],[3.2,.16,.4]],rP=new ld([[0,.13],[.95,.13],[.985,.12],[1,.095],[1,.02],[.98,0]].map(([e,t])=>new P(e,t)).reverse(),72),iP=nP.map(e=>bx(new ef,{uC:{value:new R(...e)}},`uniform vec3 uC;const float uTime=0.;${y4}`,`
  float r=length(vL.xz),an=atan(vL.x,vL.z),top=step(.5,vN.y);
  float a=fbm(vL.xz*2.6+4.),b=fbm(vL.xz*11.+9.),t=an/6.2832*48.,f=abs(fract(t+.5)-.5)*6.2832*r/48.;
  vec3 st=mix(hex(50.,46.,56.),hex(104.,98.,106.),a*.8+b*.35)+smoothstep(.04,.0,abs(fbm(vL.xz*1.8+30.)-.5))*.05;
  float big=step(abs(mod(floor(t+.5)+.5,12.)-.5),.4);
  float gold=max(smoothstep(.016,.006,abs(r-.8)-.006),smoothstep(.012,.005,f)*step(.8,r)*step(r,.86+big*.03));
  diffuseColor.rgb=mix(st,hex(206.,158.,78.)*(.75+.4*b),gold*top);`,`totalEmissiveRadiance+=uC*(smoothstep(.022,.008,abs(length(vL.xz)-.925))*step(.5,vN.y)*.8+smoothstep(.02,.008,abs(vL.y-.055))*step(vN.y,.5)*.6);`)),aP=new dd(1.06,1.12,72).rotateX(-Math.PI/2),oP=e=>new z(rP,iP[e]),sP=1.06;async function cP(e,t){let n=X(`cutin`),r=r3(Sv(e.id),xM(t)[Sv(e.id)]);n.style.setProperty(`--c`,r?.color??e.color),n.innerHTML=`<div class="band"><div class="fill"><i></i><img src="${CM(e.id,xM(t))}" alt=""></div><div class="txt"><small>${e.title}</small><b>${r?.name??e.name}</b></div></div>`,n.className=`on p${t}`,J(`cutin`),await W(.95),n.className=``,T4.speed=xN}function lP(e){let t=t=>e.label.querySelector(t);t(`.hp`).classList.toggle(`low`,e.hp<e.card.hp),t(`.hp b`).textContent=e.hp,t(`.sh`).textContent=e.shield?`+${e.shield}`:``;let n=py(Q,e.uid);if(!n)return;t(`.mark`).hidden=!fy(Q,1-n.owner).some(e=>e.aim===n.uid);let r=yy(Q,n);t(`.atk`).textContent=r,t(`.atk`).className=`atk ${r>e.card.atk?`up`:r<e.card.atk?`down`:``} ${n.fresh?`rest`:``}`;let i=Q.domains.find(e=>e?.uid===n.uid);t(`.state`).textContent={dondu:`Dondu`,uyuyor:`Dalıp gitti`}[Ty(Q,n)]??(n.called?`Sınav!`:null)??(n.stand?`Ruh, ${n.stand} tur`:i?`Alan, ${i.turns} tur`:n.thawed&&Q.active!==n.owner?`Donmaz`:``);let a=t(`.target`),o=n.aim&&py(Q,n.aim);a.hidden=lM||n.owner!==Z||!v2(Q,n)||!fy(Q,1-n.owner).length,a.classList.toggle(`on`,!!o),a.innerHTML=`${vO(`serhat`)}<span>${o?V[o.id].name:`Nişan al`}</span>`,a.title=o?`Hedef ${V[o.id].name}. Değiştirmek için bas.`:`Tur sonunda kime vuracağını seç. Seçmezsen karşısındakine vurur.`,a.setAttribute(`aria-label`,`${e.card.name}: ${a.title}`);let s=t(`.use`);s.hidden=lM||n.owner!==Z||!b2(Q,n),e.halo.visible=!s.hidden,s.hidden||(s.innerHTML=`<span>${wM[e.card.power.kind]}</span><b>${mO}${e.card.power.cost}</b>`,s.title=`${e.card.power.name}: ${e.card.power.text}`,s.setAttribute(`aria-label`,`${e.card.name}, ${s.title} ${e.card.power.cost} enerji`))}w4.add((e,t)=>{for(let e of gM.values()){let n=/Dalıp|Dondu/.test(e.label.querySelector(`.state`).textContent),r=Math.sin(t*(n?1:2.6)+e.phase);if(e.fig.scale.set(1-r*.006,1+r*.012,1-r*.006).multiplyScalar(sP*pS.big),e.fig.rotation.z=n?.14:0,e.halo.material.opacity=.55+.35*Math.sin(t*4),e.stand?.userData.settled){let t=cO(e.home);e.stand.position.x+=(t.x-e.stand.position.x)*.15,e.stand.position.z+=(t.z-e.stand.position.z)*.15}else e.stand?.parent===e.group&&(e.stand.position.y=(e.stand.userData.rest?.pos[1]??.5)+Math.sin(t*1.8+e.phase)*.08)}});var uP=(e,t)=>{let[n,r]=_x[(e===0?ab:0)+t];return new F(n,0,r)};function dP(){for(let e of _M.values()){let t=!!_y(Q,e.owner,e.lane);e.group.position.copy(uP(eM(e.owner),e.lane)).setY(t?0:-.3),e.group.rotation.z=t?0:.22}}function fP(e){let t=_M.get(e);t&&(_M.delete(e),t.group.removeFromParent())}var pP=(e,t)=>[..._M.values()].find(n=>{let[r,i]=xS(n.group.position.clone().setY(.6));return Math.hypot(r-e,i-t)<40});function mP(){for(let e of gM.values()){let t=e.side===1&&e.row===`back`,[n,r]=xS(e.group.position.clone().add(new F(0,.12,t?.1:.62)));e.label.style.transform=`translate(${n.toFixed(1)}px,${r.toFixed(1)}px) translate(-50%,-10px)`}}var hP=e=>e.group.position.clone().setY(1),gP=e=>new F(0,.8,eM(e)===0?7:-7),_P=null,vP={play:async function(e){let t=V[e.id];await cP(t,e.owner);let n=new er;n.userData.unit=!0;let r=eb(t,xM(e.owner));r.position.y=tP,r.scale.setScalar(sP*pS.big);let i=oP(tM(e.owner));i.castShadow=i.receiveShadow=!0;let a=new z(aP,new uo({color:new R(t.color).multiplyScalar(2.2),transparent:!0,depthWrite:!1}));a.position.y=.03,a.visible=!1,n.add(i,r,a);let o=i7(eM(e.owner),e.lane,e.row),s=document.createElement(`div`);s.className=`tag`,s.style.setProperty(`--side`,iM[tM(e.owner)]),s.style.setProperty(`--c`,t.color),s.innerHTML=`<div class="stats"><span class="at">${hO}<span class="atk"></span></span><span class="hp">${gO}<b></b></span><span class="sh"></span><span class="mark" title="Nişan alındı" hidden>${vO(`serhat`)}</span></div><span class="state"></span><button type="button" class="use" hidden></button><button type="button" class="target" hidden></button>`;let c={uid:e.uid,owner:e.owner,side:eM(e.owner),lane:e.lane,row:e.row,card:t,group:n,fig:r,halo:a,home:o,label:s,hp:e.hp,shield:0,stand:null,phase:Math.random()*6};s.querySelector(`.use`).onclick=()=>{wP({t:`use`,uid:c.uid})},s.querySelector(`.target`).onclick=()=>{let e=vN?.v===c;wN(null),e||yN(c)},gM.set(e.uid,c),a7.add(n),lP(c),X(`labels`).append(s),await U(.34,e=>{n.position.set(o.x,5*(1-e),o.z),n.rotation.y=(1-e)*4},H.in),m9(.18),J(`land`),nw(o.clone().setY(.15),gv[_v(ab,e.lane)].color,16,3),U(.35,e=>n.scale.set(1+.25*(1-e),.7+.3*e,1+.25*(1-e)),H.back),await W(.2)},async exam(e){let t=gM.get(e.uid);gj(t.group),lP(t),eP(hP(t).setY(1.9),`Sınavın var!`,`crit`),aN(`Sınava çağrılan: ${t.card.name}. Rakibin sıradaki turunda 48 alıp eline döner. Yerine başka kart koyarsan kurtulur.`),await W(1.4)},async fail(e){let t=gM.get(e.uid);gM.delete(e.uid),dM===t&&wN(null),t.label.remove(),t.stand&&(t.stand.userData.rest?.still?fO(t,EN):ww(t)),await vj(t),t.group.removeFromParent(),iN(),aN(`${t.card.name} 48 aldı, eline döndü.`),await W(.5)},async late(){TN(`Uzatma: her tur canlar azalır`),await W(.6)},async turn(e){xj===`duo`&&await pL(e.p),eN(),TN(rM(e.p)),await W(.75)},async aim(e){J(`pick`);for(let e of gM.values())lP(e);e.target&&nw(hP(gM.get(e.target)),`#6dff86`,8,2),await W(.25)},async slide(e){let t=gM.get(e.uid),n=t.home.clone();t.lane=e.lane,t.home=i7(t.side,t.lane,t.row),J(`pick`),await U(.34,e=>{t.group.position.lerpVectors(n,t.home,e),t.group.position.y=Math.sin(e*Math.PI)*.35}),J(`land`),m9(.08),nw(t.home.clone().setY(.1),gv[_v(ab,t.lane)].color,10,2)},async swap(e){let t=e.uids.map(e=>gM.get(e)),n=t.map(e=>e.home.clone());for(let e of t){let t=py(Q,e.uid);Object.assign(e,{lane:t.lane,row:t.row,home:i7(e.side,t.lane,t.row)})}J(`pick`),await U(.6,e=>t.forEach((t,r)=>{t.group.position.lerpVectors(n[r],t.home,e),t.group.position.y=Math.sin(e*Math.PI)*(r?.5:1.9)})),J(`land`),m9(.12);for(let e of t)nw(e.home.clone().setY(.1),`#5fb8ff`,12,2),lP(e);await W(.2)},async redraw(e){if(J(`shuffle`),e.seat===oM())return iN();(xj===`net`||xj===`bot`)&&(aN(`${nM(1-Z)} ${e.n} kart değiştirdi.`),await W(1.2),aN(``))},async draw(e){e.seat===oM()&&iN(),e.seat===oM()&&e.burned&&aN(`Elin dolu, ${V[e.id].name} yandı.`)},async attack(e){let t=gM.get(e.uid),n=gM.get(e.target),r=n?n.group.position:new F(t.home.x,0,t.side===0?-6.6:6.6),i=t.side===0?-1:1,a=new F(r.x,0,r.z-i*(n?1.05:0)),o=t.side===0?Math.PI:0;_P={v:t,lucky:e.lucky,at:a.clone().setY(1.2)};let s=bE[_3(t.card.id,xM(e.by??t.owner))]??bE[Sv(t.card.id)];if(s)return s({v:t,foe:n,to:r,dir:i});await U(.16,e=>{t.group.position.z=t.home.z-i*.35*e,t.fig.rotation.y=o*e,t.fig.userData.armR.rotation.x=1.1*e});let c=t.group.position.clone();await U(.17,e=>{t.group.position.lerpVectors(c,a,e),t.group.position.y=Math.sin(e*Math.PI)*.7,t.fig.userData.armR.rotation.x=1.1-2.8*e},H.in),U(.4,e=>{t.group.position.lerpVectors(a,t.home,e),t.group.position.y=Math.sin(e*Math.PI)*.5,t.fig.rotation.y=o*(1-e),t.fig.userData.armR.rotation.x=-1.7*(1-e)})},async hit(e){let t=gM.get(e.uid),n=_P?.lucky;_P=null,t.hp=e.hp,t.shield=e.shield,lP(t),eP(hP(t).setY(1.7),e.n?n?`Kafadan! ${e.n}`:e.n:`Kalkan`,e.n?n?`crit head`:``:`block`),J(e.n?`hit`:`shield`,e.n),n&&J(`head`),nw(hP(t),e.n?`#ffd9a0`:`#ff7ac8`,18,4),m9(.08+e.n*.03);let r=t.fig.rotation.x;U(.3,e=>t.fig.rotation.x=r-Math.sin(e*Math.PI)*.35),await W(.3)},async hero(e){let t=_P?.lucky,n=_P?_P.at:gP(e.p);_P=null,rN(e.p,e.hp),Tj&&e.p!==Z&&e.hp>0&&e.hp<=Q.players[e.p].full*.4&&fL(),J(`hit`,e.n+3),t&&J(`head`),nN(),eP(n,t?`Kafadan! ${e.n}`:e.n,t?`crit head`:`crit`),nw(n,iM[tM(e.p)],30,6),m9(.3),await W(.4)},async death(e){let t=gM.get(e.uid);gM.delete(e.uid),dM===t&&wN(null),t.label.remove(),J(`death`),nw(hP(t),iM[tM(t.owner)],34,5),t.stand&&(t.stand.userData.rest?.still?fO(t,EN):ww(t)),await U(.35,e=>{t.group.scale.setScalar(1-e||.001),t.group.rotation.y=e*5,t.group.position.y=e*.9},H.in),t.group.removeFromParent(),t.fig.traverse(e=>e.geometry?.dispose())},async leave(e){let t=gM.get(e.uid);gM.delete(e.uid),dM===t&&wN(null),t.label.remove(),J(`pick`),eP(hP(t),t.owner===Z?`Destene döndü`:`Destesine döndü`,`block`),t.stand&&(t.stand.userData.rest?.still?fO(t,EN):ww(t));let n=t.group.position.clone(),r=n.clone().add(new F(1.6,1.4,t.side===0?3.4:-3.4));await U(.4,e=>{t.group.position.lerpVectors(n,r,e),t.group.position.y+=Math.sin(e*Math.PI)*.9,t.group.scale.setScalar(1-e||.001),t.group.rotation.y=e*4},H.in),t.group.removeFromParent(),t.fig.traverse(e=>e.geometry?.dispose())},async shield(e){let t=gM.get(e.uid);t.shield=e.shield,lP(t),J(`shield`),eP(hP(t),`Kalkan`,`block`)},async feud(e){J(`hit`),eP(hP(gM.get(e.uids[0])),e.text),m9(.25),await Promise.all(e.uids.map(e=>{let{fig:t}=gM.get(e);return U(.4,e=>t.rotation.z=Math.sin(e*19)*.12*(1-e))}))},async brawl(e){J(`punch`),eP(hP(gM.get(e.uid)),`Kavga`,`block`),await W(.25)},async bond(e){let t=e.uids.map(e=>gM.get(e)),n=t.some(e=>e.card.id===`arhan`);J(`shield`),eP(hP(t[0]),n?`Ev arkadaşları!`:`Ayrılmaz ikili!`,`heal`),await Promise.all(t.map(e=>Tw(e.group.position,n?`#ffd27a`:`#ff8ab8`,.7)))},async heal(e){let t=gM.get(e.uid),n=e.hp-t.hp;t.hp=e.hp,lP(t),J(`heal`),eP(hP(t),`+${n}`,`heal`),await Tw(t.group.position,`#4dffa8`,.55)},async buff(e){let t=gM.get(e.uid);lP(t),J(`heal`),eP(hP(t),`+${e.n} saldırı`,`heal`),await Tw(t.group.position,t.card.color,.55)},async event(e){let t=V[e.id];await cP(t,e.p),TN(t.name),t.act===`freeze`?(await Cw(),await f9(.6)):t.act===`blackout`?(J(`collapse`),await s9(.92,.12),await W(.45),s9(0,.9)):(J(`heal`),await W(.4))},async place(e){let t=V[e.id],n=`${e.p}-${e.lane}`;await cP(t,e.p),fP(n);let r=_D(t.id,iM[tM(e.p)]);r.userData.unit=!0,r.rotation.y=-.3,r.scale.setScalar(1.12),_M.set(n,{owner:e.p,lane:e.lane,card:t,group:r}),a7.add(r);let i=uP(eM(e.p),e.lane);r.position.set(i.x,-2,i.z);let a=p9();d9(new F(i.x+1.6*a,2.6*a,i.z+4.6*a),new F(i.x-.15,.55,i.z),.55),await W(.3),J(`land`),m9(.12);for(let n=0;n<3;n++)nw(i.clone().add(new F((n-1)*.5,.05,.4)),n%2?t.color:gv[_v(ab,e.lane)].color,14,2.4);await U(.75,e=>{r.position.y=-1.7*(1-e),r.position.x=i.x+(1-e)*Math.sin(e*60)*.02},H.out),await W(.75),await f9(.6),dP(),await W(.25)},async note(e){let t=gM.get(e.uid);eN(),J(e.good?`coin`:`fail`),eP(hP(t),e.text,e.good?`heal`:`block`),await W(.6)},async skill(e){let t=gM.get(e.uid);TN(t.card.power.name),J(`cutin`);let{armL:n,armR:r}=t.fig.userData;nw(hP(t).setY(2),gv[t.card.biome].color,26,4),await U(.55,e=>{let i=Math.sin(e*Math.PI);t.group.position.y=i*.6,t.fig.rotation.y=e*Math.PI*2,n.rotation.z=-2*i,r.rotation.z=2*i}),t.fig.rotation.y=0},domain:e=>gw(gM.get(e.uid),e.lanes,EN,tN),domainEnd:e=>(tN(),_w(e.uid,e.lanes)),pulse:e=>Ew(e.lanes,e.style),stand(e){let t=gM.get(e.uid),n=gM.get(e.target),r=n?n.group.position.clone():new F(t.home.x,0,t.side===0?-6.2:6.2);return e.act===`guard`?uO(t,e.mates.map(e=>gM.get(e).group.position),EN,iM[tM(t.owner)]):bw(t,r,EN)},async standEnd(e){let t=gM.get(e.uid);t?.stand?.userData.rest?.still?await fO(t,EN,!0):t&&ww(t)},async win(e){let t=xj===`duo`||e.p===Z,n=oA(hM,fM),r=n.star(e.p);if(vR(),wN(null),aN(``),Tj&&t&&(yA(Tj,Q.players[Z].hp),wI(),Tj.step===`reward`))return mI(!1),uL();Tj&&TI(),await W(.35),X(`banner`).classList.remove(`on`),document.body.classList.add(`cine`);let i=[...gM.values()];try{await rA({won:t,id:_3(r?.id??`arhan`,xM(e.p)),winners:i.filter(t=>t.owner===e.p),losers:i.filter(t=>t.owner!==e.p),edge:eM(1-e.p)?-1:1})}finally{EN(null),document.body.classList.add(`home`),J(t?`win`:`lose`),vC(`menu`),uI(t,n,r)}}};async function yP(e){hM.push(...e);for(let t of e)try{await vP[t.t](t)}catch(e){console.error(`"${t.t}" animasyonu hata verdi`,e),EN(null),T4.world=1}nN(),bP()}function bP(){eN(),iN();for(let e of gM.values())lP(e);dP(),X(`end`).disabled=lM||!cM(),X(`end`).textContent=cM()||xj===`duo`?`Turu bitir`:Q.active===Z?`Kankanda`:`Rakipte`,!lM&&ez!==Q.turn&&(ez=Q.turn,ER=Date.now()+TR*1e3),_R(),SN(),wR(),!lM&&cM()&&f2(Q)&&!$.open&&xP()}function xP(){let{hand:e}=sM();uF(`redraw`,`<h1>Açılış elin</h1><p>İstemediğin kartlara dokun, yerlerine destenden yenileri gelir. Maçta bir kez yapabilirsin.</p><div class="offer"></div><button type="button" class="go">Elim iyi</button>`);let t=$.querySelector(`.go`),n=new Set;$.querySelector(`.offer`).append(...e.map((e,r)=>{let i=document.createElement(`button`);return i.type=`button`,i.className=`take`,i.setAttribute(`aria-pressed`,!1),i.setAttribute(`aria-label`,`${V[e].name}, ${V[e].cost} enerji`),i.append(EM(V[e])),i.onclick=()=>{n.delete(r)||n.add(r),i.setAttribute(`aria-pressed`,n.has(r)),t.textContent=n.size?`${n.size} kartı değiştir`:`Elim iyi`},i})),t.onclick=async()=>{dF(),await wP({t:`redraw`,picks:[...n]}),xj===`team`&&aN(`${innerWidth<innerHeight?`Telefonu yan çevirirsen tahta büyür. `:``}Soldaki üç yol senin, sağdakiler kankanın. Canınız ortak.`)},t.focus()}async function SP(e){if(lM)return;lM=!0,uN(null),aN(``);let t=e();bP(),await yP(t),lM=!1,await CP(),bP(),TP()}async function CP(){for(;(xj===`bot`||xj===`team`)&&Q.winner===null&&!cM();)await EP()}function wP(e){if(!lM)return gR&&(gR.moves.push(e),ck(e)),xR&&(xR[e.t]=!0),SP(()=>e4(Q,e))}function TP(){xj===`net`&&!lM&&Q.winner===null&&Q.active!==Z&&Cj.length&&SP(()=>e4(Q,Cj.shift()))}async function EP(){lM=!0,T4.speed=xN=xj===`team`?1.6:1,bP(),await W(.4);for(let e;e=T2(Q);)await yP(e()),await W(.35);await yP(S2(Q)),T4.speed=xN=1,lM=!1}function eF(e){if(!fN){if(sN(e)&&(cN?.lane!==e.lane||cN.row!==e.row))return lN(e);wP({t:`play`,i:uM,lane:e.lane,row:e.row})}}var tF=e=>{let t=Q.board[1-Z][e.lane][e.row];return t&&hN(t.uid),!!t};function nF(e,t){let n=null,r=-1/0;for(let i of gM.values()){let a=new F().setFromMatrixColumn(o7.matrixWorld,1).multiplyScalar(1.45*sP*pS.big).add(i.group.position),[o,s]=xS(i.group.position),c=xS(a)[1];t<s&&t>c&&Math.abs(e-o)<(s-c)*.4&&s>r&&([n,r]=[i,s])}return n}var rF=null;X(`hand`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.card`);if(!t||lM)return;let n=+t.dataset.i;rF={i:n,el:t,x:e.clientX,y:e.clientY,was:uM===n,ghost:null}}),X(`hand`).addEventListener(`keydown`,e=>{let t=e.target.closest(`.card`);!t||lM||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),uN(uM===+t.dataset.i?null:+t.dataset.i))}),addEventListener(`keydown`,e=>{if(e.key===`Enter`&&!EL.hidden&&document.activeElement===document.body)return e.preventDefault(),iR(!0);if(e.key===`Escape`&&(uN(null),wN(null)),lM||uM===null)return;let t=[`Digit1`,`Digit2`,`Digit3`,`Digit4`,`KeyQ`,`KeyW`,`KeyE`,`KeyR`].indexOf(e.code);if(t<0)return;let n={lane:t%4,row:t<4?`front`:`back`};l2(Q,Z,uM,n.lane,n.row)&&eF(n)}),addEventListener(`pointermove`,e=>{rF&&!rF.ghost&&Math.hypot(e.clientX-rF.x,e.clientY-rF.y)>9&&!lM&&(uN(rF.i),rF.ghost=EM(V[sM().hand[rF.i]]),rF.ghost.classList.add(`ghost`),rF.el.classList.add(`drag`),document.body.append(rF.ghost)),rF?.ghost&&(rF.ghost.style.left=e.clientX+`px`,rF.ghost.style.top=e.clientY+`px`),uM!==null&&CS(oN(iF(e.clientX,e.clientY)))});function iF(e,t){let n=bS(e,t);if(fN||n?.p===0&&l2(Q,Z,uM,n.lane,n.row)&&!sN(n))return n;let r=nF(e,t);return r?.owner===Z?{p:0,lane:r.lane,row:r.row}:n}var aF=e=>{if(!rF)return;let t=rF;if(rF=null,t.ghost?.remove(),t.el.classList.remove(`drag`),lM)return;if(!t.ghost)return uN(t.was?null:t.i);let n=e.type===`pointerup`&&iF(e.clientX,e.clientY);if(fN)return void(n?.p===1&&tF(n));n&&n.p===0&&l2(Q,Z,uM,n.lane,n.row)?eF(n):V[sM().hand[uM]].cost<=sM().energy&&uN(null)};addEventListener(`pointerup`,aF),addEventListener(`pointercancel`,aF),s7.domElement.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`cine`)||X(`cutin`).classList.contains(`on`)){T4.speed=4;return}let t=uM!==null&&!lM?iF(e.clientX,e.clientY):bS(e.clientX,e.clientY);if(uM!==null&&!lM){if(fN&&t?.p===1&&tF(t))return;if(t?.p===0&&l2(Q,Z,uM,t.lane,t.row))return eF(t);uN(null)}let n=t?.p===0&&gN.find(e=>e.slot.lane===t.lane&&e.slot.row===t.row);if(n)return n.el.click();let r=pP(e.clientX,e.clientY);if(r)return wN(r===dM?null:r);let i=t&&Q.board[t.p===0?Z:1-Z][t.lane][t.row],a=nF(e.clientX,e.clientY)??(i&&gM.get(i.uid));if(vN&&a&&a.owner!==Z)return wP({t:`aim`,uid:vN.v.uid,target:a.uid});let o=a&&vN?.v===a;wN(a===dM||!a?null:a),a&&!o&&dM===a&&yN(a)&&(dM=null,X(`inspect`).hidden=!0)});var oF=0;X(`end`).addEventListener(`pointerdown`,e=>{oF=e.pointerType===`mouse`?0:e.timeStamp}),X(`end`).onclick=e=>{let t=oF&&e.timeStamp-oF>400;oF=0,e.detail&&X(`end`).blur(),t||wP({t:`end`})},X(`end`).addEventListener(`contextmenu`,e=>e.preventDefault());var sF=e=>CN(document.elementFromPoint(e.clientX,e.clientY)===X(`end`));addEventListener(`pointermove`,sF),addEventListener(`pointerdown`,sF),addEventListener(`pointerup`,e=>{e.pointerType!==`mouse`&&CN(!1)}),addEventListener(`pointercancel`,()=>CN(!1)),X(`end`).addEventListener(`focus`,()=>{X(`end`).matches(`:focus-visible`)&&CN(!0)}),X(`end`).addEventListener(`blur`,()=>CN(!1)),X(`help`).onclick=()=>cI();var $=X(`menu`),cF=!1;$.addEventListener(`input`,e=>{e.target.id===`ad`&&function(e){gL=hL(e);try{localStorage.setItem(`ad`,gL)}catch{}}(e.target.value),e.target.dataset.vol&&hC(e.target.dataset.vol,+e.target.value)}),$.addEventListener(`change`,e=>{e.target.dataset.vol===`sfx`&&J(`land`)}),addEventListener(`click`,e=>{let t=e.target.closest?.(`button`);t&&J(t.id===`end`?`end`:`tap`)},!0);var lF=()=>`<div class="sound">${[[`music`,`Müzik`],[`sfx`,`Efekt`]].map(([e,t])=>`<label>${t}<input type="range" min="0" max="100" value="${nC[e]}" data-vol="${e}"></label>`).join(``)}</div>`;function uF(e,t,n=!0){document.body.append(EL),$.className=e,$.innerHTML=t,Q&&$.append(EL),cF=n,$.open||$.showModal(),$.scrollTop=0}function dF(){cF=!1,$.close(),document.body.append(EL)}$.addEventListener(`close`,()=>{cF?$.showModal():$.open||document.body.append(EL)}),$.addEventListener(`click`,e=>{$.classList.contains(`end`)&&$.classList.add(`now`);let t=e.target.closest(`[data-go]`)?.dataset.go;t&&dI[t]()});var fF=([e,t,n])=>`<button type="button" data-go="${e}">${vO(e)}<b>${t}</b>${n?`<span>${n}</span>`:``}</button>`,pF=(e,t)=>`<button type="button" data-go="${e}">${t}</button>`,mF=e=>`<div class="lineup" aria-hidden="true">${e.map((e,t)=>`<figure style="--c:${e.color};--i:${t};--v:${t%2?1:-1}"><img src="${CM(e.id)}" alt=""></figure>`).join(``)}</div>`,hF=[`arhan`,`emre`,`hasan`,`akif`].map(e=>V[e]),gF=(()=>{let e=s7.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return/Windows/.test(navigator.userAgent)&&/Intel(?!.*Arc)|Radeon(\(TM\))? (Vega|\d+M|Graphics)/i.test(n)})();function _F(){uF(`home front`,`<div class="say"><h1 class="logo"><img src="logo.webp" alt="Discord: The Gathering"></h1><nav>
    ${[[`play`,`Oyna`],[`sefer`,`Sefer`,EI()&&`Yarım kalan seferin var`],[`kasa`,`Envanter`,yM.boxes&&`${yM.boxes} kasan açılmayı bekliyor`]].map(fF).join(``)}</nav>
    <div class="foot">${pF(`help`,`Nasıl oynanır`)}${pF(`options`,`Ayarlar`)}</div></div>`)}function vF(){uF(`home`,`<div class="say"><h1>Oyna</h1><nav>
    ${[[`solo`,`Bota karşı`],[`team`,`2'ye 2`,`Kankan bot, iki bota karşı`],[`multi`,`Kankana karşı`,`Online ya da aynı ekranda`]].map(fF).join(``)}</nav>
    <div class="row">${pF(`home`,`Geri`)}</div></div>`)}function yF(e=``){lk(),TF=null,uF(`home`,`<div class="say"><h1>Kankana karşı</h1><p class="error" role="alert">${e}</p>${_L()}<nav>
    ${[[`host`,`Oda kur`],[`join`,`Odaya katıl`],[`hostDraft`,`Seçmece odası`,`Desteyi ikiniz de o an kurarsınız`],[`duo`,`Aynı ekranda`,`Sırayla, tek cihazda`]].map(fF).join(``)}</nav>
    <div class="row">${pF(`play`,`Geri`)}${pF(`myDeck`,`Deste: ${xF(EF().name)}`)}</div></div>`)}var bF=e=>`<header><h1>Envanter</h1><div class="tabs">${[[`kasa`,`Kostümler`],[`decks`,`Desteler`],[`cards`,`Kartlar`]].map(([t,n])=>`<button type="button" data-go="${t}"${t===e?` aria-current="page"`:``}>${n}</button>`).join(``)}</div>${pF(`kasaBack`,`Geri`)}</header>`,xF=e=>e.replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),SF=6,CF={sel:0,own:[]};try{let e=JSON.parse(localStorage.getItem(`desteler`));CF={sel:e.sel|0,own:e.own.filter(e=>typeof e.name==`string`&&ty(e.cards)).slice(0,SF)}}catch{}var wF=()=>[...Cv,...CF.own],TF=null,EF=()=>TF??wF()[CF.sel]??Cv[0],eI=()=>{try{localStorage.setItem(`desteler`,JSON.stringify(CF))}catch{}},tI=null,nI=()=>TF?hk():Cv[Math.floor(Math.random()*Cv.length)].cards,rI=()=>xj===`team`?[EF().cards,nI(),nI(),nI()]:xj===`bot`?[EF().cards,nI()]:tI,iI;function aI(e,t,n,r,i=!1){iI={title:e,ok:t,done:n,back:r,can:i,draft:!1},TF=null,wF()[CF.sel]||(CF.sel=0);let a=pF(`deckEdit`,``)+pF(`deckNew`,`Yeni deste`);uF(`cards decks${t?``:` inv`}`,`${t?`<header><h1>${e}</h1><div class="row">${pF(`deckDone`,t)}${a}${pF(`deckBack`,`Geri`)}</div></header>`:`${bF(`decks`)}<div class="row tools">${a}</div>`}
    <div class="shelf" role="radiogroup" aria-label="Desteler">${i?`<label class="deck"><input type="radio" name="deck" value="-1"><b>Seçmece</b><span>Hazır deste yok: önüne üç kart gelir, birini alırsın. 10 seçimde desten hazır.</span></label>`:``}${wF().map((e,t)=>`<label class="deck"><input type="radio" name="deck" value="${t}" ${t===CF.sel?`checked`:``}>
      <b>${xF(e.name)}</b><span>${e.text??`Kendi desten.`}</span><i class="faces">${e.cards.map(e=>`<img src="${CM(e,yM.on)}" alt="${xF(V[e].name)}" title="${xF(V[e].name)}" style="--c:${V[e].color}">`).join(``)}</i></label>`).join(``)}</div>`);let o=()=>{let e=CF.sel>=Cv.length,t=CF.own.length>=SF;Object.assign($.querySelector(`[data-go=deckEdit]`),{textContent:e?`Düzenle`:`Kopyala ve değiştir`,disabled:iI.draft||!e&&t}),$.querySelector(`[data-go=deckNew]`).disabled=t};o(),$.querySelector(`.shelf`).onchange=e=>{iI.draft=+e.target.value<0,iI.draft||(CF.sel=+e.target.value,eI()),J(`pick`),o()}}function oI(e,t){let n=[];TF=null;let r=()=>{uF(`cards decks draft`,`<header><h1>Seçmece</h1><output aria-live="polite">${n.length+1}/10</output><div class="row">${pF(``,`Vazgeç`)}</div></header>
      <p>Birini al. Destene ikişer tane girer.</p><div class="offer"></div><i class="faces">${Array.from({length:10},(e,t)=>n[t]?`<img src="${CM(n[t])}" alt="${xF(V[n[t]].name)}" style="--c:${V[n[t]].color}">`:`<span></span>`).join(``)}</i>`),$.querySelector(`.row button`).onclick=t;let i=mk(n).map(t=>{let i=Object.assign(document.createElement(`button`),{type:`button`,className:`take`});return i.append(EM(V[t])),i.onclick=()=>{if(n.push(t),J(`pick`),n.length<10)return r();TF={name:`Seçmece`,cards:n},e()},i});$.querySelector(`.offer`).append(...i),i[0].focus({focusVisible:!1})};r()}function sI(e,t){let n=new Set(t.cards),r=CF.own[e];uF(`cards build`,`<header><input class="name" aria-label="Destenin adı" maxlength="22" value="${xF(t.name)}"><output></output>
    <div class="row">${pF(``,`Kaydet`)}${r?pF(``,`Sil`):``}${pF(``,`Vazgeç`)}</div></header><p>10 kart seç. Desteye her birinden iki tane girer, deste bitince kullandıkların yeniden karılır.</p><div class="grid"></div>`);let[i,...a]=$.querySelectorAll(`.row button`),o=$.querySelector(`.grid`),s=$.querySelector(`.name`),c=e=>{let t=document.createElement(`label`);return t.className=`pick`,t.innerHTML=`<input type="checkbox" value="${e.id}" aria-label="${xF(e.name)}" ${n.has(e.id)?`checked`:``}>`,t.append(EM(e)),t};o.append(...bv.map(c),Object.assign(document.createElement(`h2`),{textContent:`Destek kartları`}),...xv.map(c));let l=()=>{let e=n.size,t=[...n].reduce((e,t)=>e+V[t].cost,0)/(e||1);$.querySelector(`output`).textContent=`${e}/10 kart, ortalama ${t.toFixed(1).replace(`.`,`,`)} enerji`,i.disabled=e!==10;for(let t of o.querySelectorAll(`input`))t.disabled=e===10&&!t.checked};o.onchange=e=>{n[e.target.checked?`add`:`delete`](e.target.value),J(`pick`),l()};let u=()=>{eI(),aI(iI.title,iI.ok,iI.done,iI.back,iI.can)};i.onclick=()=>{CF.own[e]={name:s.value.trim()||`Adsız deste`,cards:[...n]},CF.sel=Cv.length+e,u()},a.at(-1).onclick=u,r&&(a[0].onclick=()=>{if(a[0].textContent===`Sil`)return void(a[0].textContent=`Emin misin?`);CF.own.splice(e,1),CF.sel=0,u()}),l()}function cI(){uF(`split`,`<div class="say"><h1>Nasıl oynanır</h1><p>${xj===`team`?`Soldaki üç yol senin, sağdakiler kankanın. ${Q.maxHp} canınız ortak, eliniz ve enerjiniz ayrı.`:Tj?`Rakibin canını bitiren kavgayı kazanır, kalan canın sonraki kavgaya taşınır.`:`Rakibin 25 canını bitiren kazanır.`} Destendeki her karttan ikişer tane var.</p><p class="key"><span>${mO}Enerji, kartın bedeli</span><span>${hO}Saldırı</span><span>${gO}Can</span></p><ul>
    <li><b>Kart koy.</b> Her koridorda bir ön, bir arka yuvan var. Kart kendi biyomunda +1 saldırı alır; ${xj===`team`?`Kızıl Orman her karta tur başı 1 can, Kül Vadisi +1 saldırı verir; `:``}üstüne alan açılırsa bu bonus kapanır. Duran kartının üstüne yenisini de koyabilirsin, eskisi destene döner.</li>
    <li><b>Alan aç, ruh çağır.</b> Alan koridoru ya da bütün haritayı ele geçirir. Ruh durduğu sürece +2 saldırı verir. Her kart yeteneğini tahtada bir kez kullanır.</li>
    <li><b>Kaydır.</b> Turda bir kez, 1 enerjiye tahtadaki kartını yandaki boş yuvaya geçir: karta dokun, parlayan yuvayı seç. Kayan kart o tur vurmaz.</li>
    <li><b>Destek ver.</b> Olay kartı bir kez işler; Yer Değiştir'i seçince iki rakip karta dokun. Mekân bir yola kurulup kalır, üstünde rakibin alanı varken çalışmaz.</li>
    <li><b>Turu bitir.</b> Kartların kendiliğinden vurur, konduğu tur vurmaz; ön cephe tam, arka cephe yarım güçle. Koridor boşsa hasarı rakip yer. Düğmenin üstünde dur ya da basılı tut, kimin kime vuracağını gör.</li>
    <li><b>Nişan al.</b> Serhat öndeyken hedefini sen seçersin: yeşil düğmeye bas.</li>
    <li><b>Alanı kır.</b> Açan kartı yok et ya da üstüne kendi alanını aç; en son açılan kazanır.</li></ul>
    ${lF()}<div class="row">${Q?pF(`back`,`Oyuna dön`)+pF(`quit`,`Maçı bırak`):pF(`back`,`Geri`)}</div></div>${mF(hF)}`,!Q)}var lI=e=>`<h1 aria-label="${e}">${[...e].map((e,t)=>`<span aria-hidden="true" style="--i:${t}">${e===` `?`&nbsp;`:e}</span>`).join(``)}</h1>`;function uI(e,t,n){let r=mI(e);if($.open&&cF)return;let i=Q.winner,[a,o]=xj===`duo`?[0,1]:[Z,1-Z],s=n&&V[n.id],c=Tj,l=(e,t)=>`<tr><td>${t(a)}</td><th scope="row">${e}</th><td>${t(o)}</td></tr>`;uF(`end ${e?`won`:`lost`}`,`<div class="say">${lI(xj===`duo`?`${nM(i)} kazandı`:xj===`team`?e?`Kazandınız`:`Kaybettiniz`:e?c?`Sefer senin`:`Kazandın`:`Kaybettin`)}
    ${c?`<p class="trip">${e?`${wj} devrildi. Üç kavganın üçünü de kazandın.`:`${c.at?`${c.at} kavga kazandın, `:``}${wj} seni durdurdu.`}</p>`:``}
    ${s?`<div class="star" style="--c:${s.color}"><img src="${CM(s.id,xM(i))}" alt=""><p><span>${e?`Maçın yıldızı`:xj===`team`?`Sizi bitiren`:`Seni bitiren`}</span><b>${r3(Sv(s.id),xM(i)[Sv(s.id)])?.name??s.name}</b><span>${n.dmg} hasar verdi${n.down?`, ${n.down} kart devirdi`:``}</span></p></div>`:``}
    <table><thead><tr><th scope="col"></th><td>${dy(Q)}. turda bitti</td><th scope="col"></th></tr></thead><tbody>${l(`Verilen hasar`,e=>t.dmg[e])}${l(`Devrilen rakip`,e=>t.down[e])}${l(`Kalan can`,e=>Math.max(0,Q.players[e].hp))}</tbody></table>
    ${gI(r)}
    <div class="row">${pF(`again`,c?`Yeni sefer`:`Yeniden oyna`)}${yM.boxes?pF(`kasa`,`Kasayı aç`):``}${pF(`quit`,`Ana menü`)}</div></div>`),$.querySelectorAll(`thead th`).forEach((e,t)=>{e.textContent=nM([a,o][t])}),W(E4?0:1.1).then(iA)}var dI={solo:()=>aI(`Desteni seç`,`Kapış`,()=>nz(`bot`),vF,!0),sefer:()=>aL(),kasa:()=>vI(),kasaOpen:()=>CI(),kasaBack:()=>Q?dI.quit():_F(),seferOn:()=>{Tj=EI(),oL()},team:()=>aI(`Desteni seç`,`Kapış`,()=>{history.replaceState({team:{name:EF().name,cards:EF().cards,drafted:!!TF}},``),location.reload()},vF,!0),duo:()=>aI(`1. oyuncu, desteni seç`,`Devam`,()=>{let e=EF().cards;aI(`2. oyuncu, desteni seç`,`Kapış`,()=>{tI=[e,EF().cards],nz(`duo`)},()=>dI.duo(),!0)},yF,!0),decks:()=>aI(`Desteler`,``,_F,_F),joinDeck:()=>{let e=X(`code`).value,t=()=>TL(e);aI(`Desten`,`Tamam`,t,t)},myDeck:()=>aI(`Desten`,`Tamam`,yF,yF),deckDone:()=>{let e=iI;e.draft?oI(e.done,()=>aI(e.title,e.ok,e.done,e.back,e.can)):e.done()},deckBack:()=>iI.back(),deckNew:()=>sI(CF.own.length,{name:`${CF.own.length+1}. destem`,cards:[]}),deckEdit:()=>{let e=CF.sel-Cv.length;e<0?sI(CF.own.length,{name:`${EF().name} 2`,cards:EF().cards}):sI(e,EF())},multi:()=>yF(),home:_F,play:vF,options:function(){uF(`home`,`<div class="say"><h1>Ayarlar</h1>${lF()}${gF?`<button type="button" class="tip" data-go="gpu">Oyun kasıyor mu? Hızlandır</button>`:``}<div class="row">${pF(`home`,`Geri`)}</div></div>`)},join:TL,cards:function(){uF(`cards inv`,`${bF(`cards`)}<div class="grid"></div>`),$.querySelector(`.grid`).append(...bv.map(e=>EM(e)),Object.assign(document.createElement(`h2`),{textContent:`Destek kartları`}),...xv.map(e=>EM(e)))},host:()=>wL(!1),hostDraft:()=>wL(!0),help:cI,gpu:function(){uF(`split`,`<div class="say"><h1>Oyun kasıyor mu?</h1><p>Tarayıcın oyunu işlemcinin içindeki zayıf ekran kartıyla çalıştırıyor. Bilgisayarında NVIDIA ya da AMD kartı da varsa oyunu ona geçirebilirsin.</p><ul>
    <li><b>Grafik ayarını aç.</b> Windows'ta Ayarlar, Sistem, Ekran, Grafik.</li>
    <li><b>Tarayıcını seç.</b> Listede yoksa "Masaüstü uygulaması ekle" ile bul.</li>
    <li><b>Yüksek performans yap.</b> Seçenekler'e bas, bunu işaretle, kaydet.</li>
    <li><b>Tarayıcıyı kapatıp aç.</b> Bütün pencereleri kapat, sonra oyuna dön.</li></ul>
    <p>Tek ekran kartın varsa bu ayar bir şey değiştirmez.</p><div class="row">${pF(`options`,`Geri`)}</div></div>${mF(hF)}`)},back:()=>Q?dF():_F(),again:()=>{if(xj===`net`)return pR(!0);if(Tj)return aL();let e=()=>{dF(),rz()};TF&&xj!==`duo`?oI(e,()=>dI.quit()):e()},quit:()=>{vR(),lk(),location.reload()}},fI=`<svg class="ic coin" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.500a10.500 10.500 0 1 0 0 21 10.500 10.500 0 0 0 0-21zm0 3.500l6 3.500v7L12 19l-6-3.500v-7z"/></svg>`,pI=(e,t)=>t3[r3(e,t).tier],mI=e=>SM(t=>{let n=t.fill,r=e?50:25;return{from:n,add:r,n:function(e,t){e.fill+=t;let n=Math.floor(e.fill/100);return e.fill-=n*100,e.boxes+=n,n}(t,r)}}),hI=(e,t)=>`<div class="meter" role="progressbar" aria-label="Kasa" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${t}"><i style="--from:${e/100};--to:${t/100}"></i></div>`,gI=({from:e,add:t,n})=>`<div class="paid"><img src="kasa/kapali.webp" alt="">${hI(e,n?100:e+t)}<b>${n?`Kasa doldu`:`Kasa %${e+t}`}</b></div>`,_I=0;function vI(){uF(`cards kasa inv`,`${bF(`kasa`)}
    <section class="vault"><img class="box" src="kasa/kapali.webp" alt=""><div><h2>${yM.boxes?`${yM.boxes} kasan var`:`Kasa %${yM.fill}`}</h2>${yM.boxes?``:`${hI(yM.fill,yM.fill)}<p>Kazanınca %50, kaybedince %25 dolar.</p>`}</div>
      ${yM.boxes?pF(`kasaOpen`,`Kasayı aç`):``}<b class="gold">${fI}${yM.gold} altın</b></section>
    <div class="shelf">${bv.filter(e=>n3[e.id]).map(e=>{let t=Object.keys(n3[e.id]),n=t.filter(t=>s3(yM,e.id,t)).length,r=yM.on[e.id];return`<button type="button" class="thumb" data-id="${e.id}" style="--t:${r?pI(e.id,r).color:`var(--gold)`}" aria-label="${e.name}, ${t.length} kostümden ${n} tanesi sende"><img src="${CM(e.id,yM.on)}" alt="" loading="lazy"><b>${e.name}</b><span>${n}/${t.length}</span></button>`}).join(``)}</div>
    <details class="odds"><summary>Kasadan ne çıkar?</summary><table><thead><tr><th scope="col">Kostüm</th><th scope="col">İhtimal</th><th scope="col">Aynısı çıkarsa</th></tr></thead><tbody>${d3.map(e=>`<tr style="--t:${e.color}"><th scope="row">${e.name}</th><td>%${Math.round(e.odds/f3*100)}</td><td>${fI}${e.gold}</td></tr>`).join(``)}</tbody></table>
      <p>Kasadan bir kostüm çıkar. ${[...m3].reverse().map(([e,t])=>`%${t} ihtimalle ${e}`).join(`, `)} tane birden çıkar. Kostümler yalnız süstür, kartın gücünü değiştirmez.</p></details>`),$.scrollTop=_I,_I=0,$.querySelectorAll(`.thumb`).forEach(e=>{e.onclick=()=>{_I=$.scrollTop,yI(e.dataset.id)}})}function yI(e,t=yM.on[e]??``){let n=t=>!t||s3(yM,e,t),r=(yM.on[e]??``)===t,i=t&&pI(e,t),a=n(t)?0:Math.max(0,i.price-yM.gold),o=t=>t?r3(e,t).name:V[e].name;uF(`loot look`,`<div class="offer"></div><div class="pickside"><h1>${o(t)}</h1><div class="looks">${[``,...Object.keys(n3[e])].map(r=>`<button type="button" class="thumb${n(r)?``:` no`}" data-l="${r}" style="--t:${r?pI(e,r).color:`var(--gold)`}" aria-pressed="${r===t}" aria-label="${o(r)}${r?`, ${pI(e,r).name}`:``}${n(r)?``:`, sende yok`}" title="${o(r)}"><img src="${CM(e,{[e]:r})}" alt=""></button>`).join(``)}</div>
    ${n(t)?``:`<p>Sende ${yM.gold} altın var${a?`, ${a} daha lazım`:``}.</p>`}
    <div class="row"><button type="button" class="do"${r||a?` disabled`:``}>${r?`Takılı`:n(t)?`Tak`:`Satın al, ${i.price} altın`}</button>${pF(`kasa`,`Geri`)}</div></div>`),$.querySelector(`.offer`).append(bI(e,t)),$.querySelectorAll(`.thumb`).forEach(t=>{t.onclick=()=>{yI(e,t.dataset.l),$.querySelector(`[data-l="${t.dataset.l}"]`).focus({focusVisible:!1})}}),$.querySelector(`.do`).onclick=()=>{let r=n(t);SM(n=>{(r||function(e,t,n){let{price:r}=t3[r3(t,n).tier];return e.gold<r||s3(e,t,n)?!1:(e.gold-=r,(e.own[t]??=[]).push(n),!0)}(n,e,t))&&g3(n,e,t)}),J(r?`pick`:`coin`),yI(e,t)}}function bI(e,t,n=``){let r=Object.assign(document.createElement(`div`),{className:`prize`});return t&&r.style.setProperty(`--t`,pI(e,t).color),r.append(EM(V[e],`div`,{[e]:t})),r.insertAdjacentHTML(`beforeend`,`<b>${t?pI(e,t).name:`Asıl kart`}</b>${n?`<span>${n}</span>`:``}`),r}var xI=38,SI=33;async function CI(){let e=SM(e=>h3(e));if(!e)return vI();let t=({id:e,look:t})=>`<i style="--c:${V[e].color};--t:${pI(e,t).color}"><img src="${CM(e,{[e]:t})}" alt=""><span>${r3(e,t).name}</span></i>`;uF(`opening`,`<img class="box" src="kasa/kapali.webp" alt=""><img class="box lit" src="kasa/acik.webp" alt=""><h1>${e.length>1?`${e.length} kostüm birden!`:``}</h1>
    <div class="reels" style="--n:${e.length}">${e.map(e=>`<div class="reel"><div>${Array.from({length:xI},(n,r)=>t(r===SI?e:p3())).join(``)}</div></div>`).join(``)}</div>`);let n=$.firstElementChild,r=()=>n.isConnected,i,a=new Promise(e=>{i=e});$.onclick=()=>i(!0);let o=Promise.all([...$.querySelectorAll(`.reel img`)].map(e=>e.decode().catch(()=>{})));if(J(`charge`),await Promise.race([Promise.all([W(E4?0:1.1),Promise.race([o,W(3)])]),a]),!r()||($.classList.add(`burst`),J(`boom`),await Promise.race([W(E4?0:.75),a]),!r())||($.classList.add(`spin`),E4||await Promise.race([a,Promise.all([...$.querySelectorAll(`.reel`)].map(async(t,n)=>{let i=t.firstElementChild,a=i.children[1].offsetLeft-i.children[0].offsetLeft,o=i.children[0].offsetWidth,s=SI*a+o*(.2+Math.random()*.6)-t.clientWidth/2,c=r3(e[n].id,e[n].look).tier,l=-1;await U(4.4+n*.7,e=>{let n=s*e,o=Math.floor((n+t.clientWidth/2)/a);i.style.transform=`translateX(${-n}px)`,o!==l&&r()&&(l=o,J(`reel`))},e=>1-(1-e)**4),r()&&(i.children[SI].classList.add(`hit`),J(c>1?`win`:`coin`),await W(.8))}))]),$.onclick=null,!r()))return;let s=e.length===1&&e[0];uF(`loot fresh`,`<h1>${s?s.old?`Bu sende vardı`:r3(s.id,s.look).name:`Kasadan çıkanlar`}</h1><div class="offer"></div>
    <div class="row">${yM.boxes?pF(`kasaOpen`,`Bir kasa daha aç`):``}${pF(`kasa`,`Envantere git`)}</div>`),$.querySelector(`.offer`).append(...e.map(e=>{let t=bI(e.id,e.look,e.old?`Sende vardı, +${pI(e.id,e.look).gold} altın`:``);if(e.old)return t;let n=Object.assign(document.createElement(`button`),{type:`button`,className:`put`,textContent:`Tak`});return n.onclick=()=>{SM(t=>g3(t,e.id,e.look)),J(`pick`),n.textContent=`Takıldı`,n.disabled=!0},t.append(n),t}))}var wI=()=>{try{localStorage.setItem(`sefer`,JSON.stringify(Tj))}catch{}},TI=()=>{try{localStorage.removeItem(`sefer`)}catch{}};function EI(){try{let e=JSON.parse(localStorage.getItem(`sefer`));return wA(e)?e:null}catch{return null}}var eL=e=>`<i class="faces">${e.map(e=>`<img src="${CM(e,yM.on)}" alt="${V[e].name}" title="${V[e].name}${cA(e)>1?`, ${cA(e)}. seviye`:``}" ${cA(e)>1?`data-lv="${cA(e)}"`:``} style="--c:${V[e].color}">`).join(``)}</i>`,tL=e=>`<ol class="trail" aria-label="Rakipler">${e.foes.map((t,n)=>`<li class="${n<e.at?`done`:n===e.at?`now`:``}" style="--c:${mA[t].color}"><img src="${CM(t)}" alt=""><span>${n>e.at&&n<e.foes.length-1?`?`:mA[t].name}</span></li>`).join(``)}</ol>`,nL=e=>`<div class="bag"><b class="hp">${gO}${e.hp}/${e.full}</b>${eL(e.deck)}</div>`;function rL(e){$.querySelector(`.offer`).append(...e.map(({el:e,text:t,go:n})=>{let r=Object.assign(document.createElement(`button`),{type:`button`,className:`take`});return r.append(e,Object.assign(document.createElement(`span`),{className:`why`,textContent:t})),r.onclick=()=>{J(`pick`),n()},r}))}var iL=(e,{name:t,text:n})=>{let r=Object.assign(document.createElement(`div`),{className:`tile`});return r.innerHTML=`${vO(e)}<b>${t}</b><p>${n}</p>`,r};function aL(){let e=EI();Tj=null,bj(),uF(`sefer`,`<h1>Sefer</h1><p>Bir arkadaşını seç, küçük destesiyle yola çık. Üç rakip var, sonuncusu patron. Canın kavgadan kavgaya taşınır, her galibiyette desten güçlenir. Buradaki güçler yalnız seferde geçer.</p>
    ${e?`<div class="row">${pF(`seferOn`,`Devam et: ${V[e.hero].name}, ${e.at+1}. kavga`)}</div>`:``}<div class="offer"></div><div class="row">${pF(Q?`quit`:`home`,`Geri`)}</div>`),rL(Object.entries(pA).map(([e,t])=>({el:EM(V[e]),text:`Yanında: ${t.slice(1).map(e=>V[e].name).join(`, `)}`,go:()=>{Tj=vA(e),wI(),oL()}})))}function oL(){({fight:lL,reward:sL,door:cL})[Tj.step]()}function sL(){uF(`sefer`,`<h1>Ödülünü seç</h1>${tL({...Tj,at:Tj.at+1})}<div class="offer"></div>${nL(Tj)}`),rL(Tj.offer.map(e=>{let t=()=>{SA(Tj,e),wI(),oL()};return e.t===`perk`?{el:iL(e.id,hA[e.id]),text:`Bütün sefer boyunca`,go:t}:e.t===`new`?{el:EM(V[e.id]),text:`Yeni kart: destene iki tane girer`,go:t}:{el:EM(V[`${Sv(e.id)}+${cA(e.id)+1}`]),text:dA(e.id),go:t}}))}function cL(){uF(`sefer doors`,`<h1>Patrondan önce iki kapı</h1>${tL(Tj)}<div class="offer"></div>${nL(Tj)}`),rL(Object.entries(gA).map(([e,t])=>({el:iL(e,t),text:e===`kantin`?`Canın ${Tj.hp}, ${Math.min(Tj.full,Tj.hp+8)} olur`:`Risk senin`,go:()=>{let t=CA(Tj,e);if(wI(),!t)return J(`heal`),lL();J(t.won?`win`:`lose`),uF(`sefer`,`<h1>${t.won?`Kupon tuttu!`:`Kupon yattı`}</h1><p>${t.won?`${V[t.id].name} artık ${cA(t.id)}. seviye.`:`5 can gitti, ${Tj.hp} canın kaldı. Çekmen “haftaya kesin” diyor.`}</p><div class="offer"></div><div class="row"><button type="button">Patrona git</button></div>`),$.querySelector(`.offer`).append(EM(V[t.won?t.id:`cekmen`])),$.querySelector(`.row button`).onclick=lL}})))}async function lL(){let e=Tj.foes[Tj.at],t=mA[e],n=V[Tj.hero],[r,i]=[Tj.at+1,Tj.foes.length];wj=t.name;let a=(e,t,n,r,i)=>`<div class="half ${e}" style="--c:${n}"><img src="friends/${t}.webp" alt=""><p><small>${r}</small><b>${i}</b></p></div>`;uF(`duel`,`${a(`a`,Tj.hero,n.color,`Sen, ${Tj.hp} can`,n.name)}${a(`b`,e,t.color,`${t.title}, ${t.hp} can`,t.name)}<strong>VS</strong><q>${t.say[0]}</q><span class="no">${r}/${i}</span>`),J(`cutin`);let o;await Promise.race([new Promise(e=>setTimeout(e,3400)),new Promise(e=>(o=e,$.querySelectorAll(`.half`).forEach(e=>e.onclick=o)))]),Q?(dF(),rz()):nz(`bot`)}async function uL(){J(`win`),EN({kind:`${Tj.at+1}. kavga senin`,name:`${wj} devrildi`,color:`#ffc65c`});let e=[...gM.values()];await Promise.all(e.map(async(e,t)=>{if(e.owner===Z)return U(1.5,n=>{e.group.position.y=Math.abs(Math.sin(n*9-t*.6))*.45*(1-n)});await W(.1*t),nw(hP(e),`#b8a8a0`,20,4),await U(.6,t=>{e.group.position.y=-3.2*t},H.in),e.group.visible=!1})),await W(.5),EN(null),document.body.classList.add(`home`),sL()}var dL=!1;function fL(){if(dL)return;dL=!0;let e=Object.assign(document.createElement(`q`),{textContent:mA[Tj.foes[Tj.at]].say[1]});X(`plate1`).append(e),setTimeout(()=>e.remove(),5e3)}async function pL(e){await W(.5),uF(`pass p${e}`,`<div class="say"><h1>Sıra ${e+1}. oyuncuda</h1><p>Ekranı ona ver. Hazır olunca elini açsın.</p><button type="button">Elimi aç</button></div>`),Z=e,wN(null);for(let e of gM.values())e.side=eM(e.owner),e.home=i7(e.side,e.lane,e.row),e.group.position.copy(e.home);dP(),X(`hand`).replaceChildren(),mM=[],await new Promise(e=>$.querySelector(`button`).onclick=e),dF(),iN()}var mL=14,hL=e=>[...String(e??``).replace(/\p{C}/gu,``).trim()].slice(0,mL).join(``),gL=``;try{gL=hL(localStorage.getItem(`ad`))}catch{}var _L=()=>`<label class="who">Adın<input id="ad" maxlength="${mL}" autocomplete="nickname" spellcheck="false" placeholder="Rakibin bunu görür" value="${xF(gL)}"></label>`,vL=[...JSON.stringify([bv,xv])].reduce((e,t)=>e*31+t.charCodeAt(0)|0,18),yL=!1,bL=+(Math.random()<.5),xL=[!1,!1],SL=e=>uF(`home room`,`<div class="say">${e}</div>`),CL=!1;function wL(e){let t=CO();CL=e,SL(`<h1>Oda açılıyor</h1><div class="row">${pF(`multi`,`Vazgeç`)}</div>`),yL=!0,fk(t,!0,{...hR,ready(){SL(`<h1>Oda hazır</h1><output class="code" aria-label="Oda kodu">${t}</output><p>Kodu kankana gönder, bu sayfayı açık tut. Girdiği an maç başlar.</p>
        <div class="row"><button type="button" class="copy">Daveti kopyala</button>${pF(`multi`,`Vazgeç`)}</div>`),$.querySelector(`.copy`).onclick=async e=>{let n=e.target;try{await navigator.clipboard.writeText(`Discord: The Gathering oda kodu: ${t}
${location.origin}${location.pathname}?oda=${t}`),n.textContent=`Kopyalandı`}catch{n.textContent=`Kodu elle yaz`}}},open:sR})}function TL(e=``){lk(),SL(`<h1>Odaya katıl</h1><form><label for="code">Kankanın gönderdiği 5 harfli kod</label>
    <input id="code" class="code" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${wO(e)}">${_L()}
    <div class="row"><button>Katıl</button>${pF(`joinDeck`,`Deste: ${xF(EF().name)}`)}${pF(`multi`,`Geri`)}</div></form>`);let t=X(`code`),n=$.querySelector(`form button`);t.oninput=()=>{t.value=wO(t.value),n.disabled=t.value.length<5},t.oninput(),t.focus(),$.querySelector(`form`).onsubmit=e=>{e.preventDefault(),n.disabled=t.disabled=!0,n.textContent=`Bağlanıyor`,yL=!1,fk(t.value,!1,hR)}}var EL=X(`chat`),eR=EL.querySelector(`ol`),tR=EL.querySelector(`input`),nR=X(`talk`),rR=0;function iR(e){EL.classList.toggle(`open`,e),nR.setAttribute(`aria-expanded`,e),rR=0,nR.textContent=e?`Kapat`:`Sohbet`,eR.scrollTop=eR.scrollHeight,e?tR.focus():document.activeElement?.blur()}function aR(e,t){let n=document.createElement(`li`),r=document.createElement(`b`);r.textContent=e?wj||`Rakip`:`Sen`,n.className=e?`foe new`:`me new`,n.append(r,` `+t),eR.append(n),eR.children.length>60&&eR.firstChild.remove(),eR.scrollTop=eR.scrollHeight,setTimeout(()=>n.classList.remove(`new`),9e3),e&&(J(`pick`),EL.classList.contains(`open`)||(nR.textContent=`Sohbet (${++rR})`))}nR.onclick=()=>iR(!EL.classList.contains(`open`)),EL.querySelector(`form`).onsubmit=e=>{e.preventDefault();let t=tR.value.trim();t&&(tR.value=``,ck({t:`chat`,x:t}),aR(0,t),_R())},EL.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Escape`&&(e.preventDefault(),iR(!1))});var oR=null;function sR(){if(!CL)return uR();cR=[!1,!1],ck({t:`draft`,v:vL}),lR()}var cR=[!1,!1];function lR(){vR();let e=Q?`quit`:`multi`;oI(()=>{cR[0]=!0,yL||ck({t:`drafted`}),SL(`<h1>Desten hazır</h1><p>Rakibin hâlâ seçiyor, bitirince maç başlar.</p><div class="row">${pF(e,`Vazgeç`)}</div>`),yL&&cR[1]&&uR()},()=>dI[e]())}function uR(){let[e]=crypto.getRandomValues(new Uint32Array(1));oR={seed:e,seat:bL},ck({t:`start`,seed:e,you:1-bL,v:vL,deck:EF().cards,name:gL,on:yM.on}),bL=1-bL}function dR(e,t){if(Z=t,gR={seed:e,moves:[]},Cj=[],xL=[!1,!1],!Q)return nz(`net`,E2(e));dF(),rz(.1,E2(e))}var fR=`Kartlarınız aynı sürüm değil. İkiniz de sayfayı yenileyin.`;function pR(e){if(xL[+!e]=!0,e){ck({t:`again`});let e=$.querySelector(`[data-go=again]`);e.disabled=!0,e.textContent=`Rakip bekleniyor`}yL&&xL[0]&&xL[1]&&sR()}function mR(e){if(vR(),!Q)return yF(e);tR.disabled=!0,tR.placeholder=`Rakip yok`,uF(`split`,`<div class="say"><h1>Maç bitti</h1><p>${e}</p><div class="row">${pF(`quit`,`Ana menü`)}</div></div>${mF(hF)}`)}var hR={ready(){},open(){},msg:function(e){if(e?.t===`start`&&!yL){if(e.v!==vL||!ty(e.deck))return lk(),mR(fR);let t=e.you===0?0:1,n=EF().cards;ck({t:`deck`,deck:n,name:gL,on:yM.on}),bM=c3(e.on),wj=hL(e.name),tI=t?[e.deck,n]:[n,e.deck],dR(e.seed|0,t)}else if(e?.t===`deck`&&yL&&oR){if(!ty(e.deck))return lk(),mR(fR);tI=oR.seat?[e.deck,EF().cards]:[EF().cards,e.deck],bM=c3(e.on),wj=hL(e.name);let{seed:t,seat:n}=oR;oR=null,dR(t,n)}else if(e?.t===`draft`&&!yL){if(e.v!==vL)return lk(),mR(fR);lR()}else e?.t===`drafted`&&yL?(cR[1]=!0,cR[0]&&uR()):e?.t===`again`?pR(!1):e?.t===`chat`?aR(1,String(e.x).slice(0,200)):gR&&(gR.moves.push(e),Cj.push(e),TP());_R()},fail:mR,away(e){Ej=e,gR&&Q&&(eN(),aN(e?`${nM(1-Z)} bağlantısını kaybetti, geri dönmesi bekleniyor.`:``))}},gR=null;function _R(){if(gR)try{sessionStorage.setItem(`mac`,JSON.stringify({...gR,v:vL,me:Z,pair:tI,rival:wj,theirs:bM,seat:bL,drafting:CL,drafted:TF,due:ER,turn:ez,chat:eR.innerHTML,net:dk()}))}catch{}}function vR(){gR=null;try{sessionStorage.removeItem(`mac`)}catch{}}addEventListener(`pagehide`,()=>gR?uk():lk());var yR=!1;async function bR(e){if(!yR){for(yR=!0,TC(!0);e();)e3(.1),await new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=e,t.port2.postMessage(0)});TC(!1),yR=!1,nN()}}var xR=null;function SR(){xR=null;try{localStorage.setItem(`rehber`,`1`)}catch{}wR()}function CR(){if(!xR||lM||fN||f2(Q)||Q?.winner!==null||!cM())return null;if(!xR.asked)return{text:`<b>İlk maçın mı?</b> Oynarken adım adım göstereyim.`,ok:`Göster`,no:`Atla`,done:()=>{xR.asked=!0,wR()}};let{hand:e}=sM(),t=e=>sb.some(t=>wv.some(n=>l2(Q,Z,e,t,n)));return!xR.play&&e.some((e,n)=>t(n))?uM===null||!t(uM)?{at:`hand`,text:`<b>Elinden bir kart seç.</b> Köşesindeki ${mO} bedeli, senin enerjin can barının altında. Gri kartlara enerjin yetmiyor.`}:{text:V[e[uM]].type===`event`?`<b>Kartı oyna.</b> Olay kartını kendi tarafına bırak.`:`<b>Parlayan bir yere koy.</b> Ön sıra arkayı korur, arka sıra yarım güçle vurur.`}:xR.end?xR.use?{text:`<b>Hazırsın.</b> Rakibin 25 canını bitiren kazanır. "Turu bitir"in üstünde durursan ya da telefonda basılı tutarsan kimin kime vuracağını görürsün. Kalanı Menü'de, "Nasıl oynanır"da.`,ok:`Anladım`,done:SR}:fy(Q,Z).some(e=>b2(Q,e))?{at:`use`,text:`<b>Yeteneğini kullan.</b> Parlayan kartın yanındaki düğmeye bas. Her kart tahtada bunu bir kez yapabilir.`}:null:{at:`end`,text:`<b>${xR.play?`Şimdi turu bitir.`:`Bu tur kart koyacak enerjin yok, turu bitir.`}</b> Kartların tur sonunda karşısındakine kendiliğinden vurur, ama konduğu tur beklerler.`}}function wR(){let e=X(`guide`),t=CR();if(e.hidden=!t,document.body.dataset.guide=t?.at??``,!t||e.dataset.text===t.text)return;e.dataset.text=t.text,e.innerHTML=`<p>${t.text}</p><div>${t.ok?`<button type="button" class="ok">${t.ok}</button>`:``}${t.done===SR?``:`<button type="button" class="no">${t.no??`Rehberi kapat`}</button>`}</div>`,t.ok&&(e.querySelector(`.ok`).onclick=t.done);let n=e.querySelector(`.no`);n&&(n.onclick=SR)}var TR=75,ER=0,ez=-1;setInterval(()=>{xj===`net`&&Q&&lM&&document.hidden&&bR(()=>lM&&document.hidden);let e=!!gR&&Q?.winner===null&&ez===Q.turn,t=e?Math.max(0,Math.ceil((ER-Date.now())/1e3)):-1,n=X(`end`);if(+n.dataset.left===t)return e&&!t&&(lM||Q.active!==Z||($.classList.contains(`redraw`)&&dF(),aF({type:`pointercancel`}),wP({t:`end`}),TN(`Süren doldu`)),void 0);n.dataset.left=t,n.style.setProperty(`--left`,t/TR),n.classList.toggle(`timed`,e),n.classList.toggle(`late`,e&&t<=15),e&&Q.active===Z&&(t===15&&!lM&&TN(`Son 15 saniye`),t&&t<=5&&J(`tap`))},250);var tz=[[`akif`,1,0,`front`],[`arhan`,0,0,`front`],[`emre`,2,0,`front`],[`eray`,3,0,`back`],[`serhat`,1,1,`back`],[`hasan`,2,1,`front`],[`kubilay`,3,1,`back`]].map(([e,t,n,r])=>{let i=new er().add(oP(n),eb(V[e]));return i.children[1].scale.setScalar(sP),i.children[1].position.y=tP,i.position.copy(i7(n,t,r)),i.traverse(e=>e.castShadow=!0),a7.add(i),i});function nz(e,t,n){xj=e,EL.hidden=e!==`net`,document.body.classList.toggle(`big`,ib),dF();for(let e of tz)e.removeFromParent(),e.children[1].traverse(e=>e.geometry?.dispose());nS(!1),rz(1.3,t,n)}async function rz(e=.1,t,n){var r,i;lM=!0;let a=Q;if(hM=[],await Promise.all([aA(),Promise.race([Promise.all([v6(yM.on),v6(xM(1-Z))]),new Promise(e=>setTimeout(e,1500))])]),a){let e=[...new Set(a.domains.filter(Boolean))];await Promise.all(e.map(e=>_w(e.uid,sb.filter(t=>a.domains[t]===e)))),await Promise.all([...gM.keys()].map(e=>vP.death({uid:e})));for(let e of[..._M.keys()])fP(e)}let o=Tj&&(r=Tj,i=mA[r.foes[r.at]],{decks:[r.deck,i.cards],rules:[{hp:r.hp,full:r.full,energy:r.energy,hand:r.hand},{hp:i.hp,full:i.hp,exam:i.exam}]}),s=!1;try{s=!a&&!n&&!Tj&&xj!==`duo`&&xj!==`team`&&!localStorage.getItem(`rehber`)}catch{}xj===`bot`&&!Tj&&!s?(Z=Sj,Sj=1-Z):xj!==`net`&&(Z=0);let c=o?o.decks:rI();if(Q=ry(t,xj===`bot`&&Z?[c[1],c[0]]:c,o?.rules),fM=pM=Q.players.map(e=>e.hp),pM=[...pM],dL=!1,X(`plate1`).querySelector(`.rival`)?.remove(),mM=[],xR=s?{}:null,[ez,ER]=n?[n.turn,Math.max(n.due,Date.now()+2e4)]:[-1,0],X(`banner`).classList.remove(`on`),vC(`mac`),J(`shuffle`),n){uF(`home room curtain`,`<div class="say"><h1>Maça dönülüyor</h1><p>Hamleler yeniden oynatılıyor.</p><div class="row">${pF(`quit`,`Maçı bırak`)}</div></div>`);let t=!1,r=bR(()=>!t);await f9(e);for(let e of n.moves)await yP(e4(Q,e));t=!0,await r,Q.winner===null&&dF()}else await f9(e);xj===`duo`&&await pL(0),o&&Q.players[1].exam&&await pj(EN,Tj.foes[Tj.at],mA[Tj.foes[Tj.at]]),document.body.classList.remove(`home`),Q.winner===null&&TN(rM(Q.active)),await CP(),lM=!1,bP(),TP()}var iz=performance.now(),az=!1;s7.setAnimationLoop(e=>{if(!az)return void(iz=e);if(e-iz<12)return;let t=Math.min(.05,Math.max(0,(e-iz)/1e3));fS(e-iz),iz=e,yR||(e3(t),_S(t,Q?lM||Q.domains.some(Boolean):!1),mP())}),nS(!0),vC(`menu`);var oz=new URLSearchParams(location.search).get(`oda`);if(oz)history.replaceState(null,``,location.pathname),vR(),TL(oz);else if(ib){let e=history.state.team;history.replaceState(null,``),TF=e.drafted?e:null,nz(`team`)}else(function(){let e;try{e=JSON.parse(sessionStorage.getItem(`mac`))}catch{}if(!e?.net)return!1;if(e.v!==vL)return vR(),yF(`Oyun güncellendi, yarım kalan maça dönülemiyor.`),!0;({me:Z,pair:tI,rival:wj,seat:bL,drafting:CL,drafted:TF}=e),bM=c3(e.theirs),yL=e.net.hosting,gR={seed:e.seed,moves:[...e.moves]},eR.innerHTML=e.chat;for(let e of eR.children)e.classList.remove(`new`);return fk(e.net.code,yL,hR,e.net),nz(`net`,E2(e.seed),e),!0})()||_F();X(`load`).className=`arena`,await new Promise(e=>setTimeout(e,60)),await async function(){[_7.value,v7.value]=await c8(s7,sb.map(e=>r8(e,.1))),await e7(a7,x7,s7)}(),await hS(a7).catch(()=>{}),az=!0,document.body.classList.add(`shown`),X(`load`).remove(),await new Promise(e=>setTimeout(e,1500)),async function(){await hS(new z(h7[0][0].geometry,h7[0][1]));for(let[e,t]of h7)e.material.dispose(),e.material=t}().then(async function(){for(let e in fD)await new Promise(e=>setTimeout(e,400)),await hS(_D(e,`#ffffff`))}).then(function(){let e=new er;for(let t in uT)e.add(pT(t));for(let t in vT)e.add(ST(t).m.clone());for(let e in ET)tE(e);return e.add(new ro(new ga({map:tE(`vurus`),transparent:!0,depthWrite:!1,depthTest:!1})),new z(nE,new uo({map:tE(`rune`),transparent:!0,depthWrite:!1}))),hS(e)}).then(function(){let e=oO(`#ffffff`),t=sO(e.userData.u);return hS(new er().add(e,t)).then(()=>{e.userData.free(),t.userData.free()})}).then(function(){let e=[Ek().group,eA().group,tA(`#fff`).mesh],t=new er().add(...e);return hS(t).then(()=>t.traverse(e=>{e.geometry?.dispose()}))});
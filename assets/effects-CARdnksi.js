var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1006,o=1008,s=1009,c=1012,l=1014,u=1015,d=1016,f=1017,p=1018,m=1020,h=1023,g=1026,_=1027,v=1028,y=1029,b=1030,x=1031,S=1033,C=2300,w=2301,T=2302,E=2303,D=2400,O=2401,ee=2402,k=`srgb`,te=`srgb-linear`,ne=`linear`,A=`srgb`,j=7680,re=35044,ie=2e3;function ae(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function M(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function oe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function se(){let e=oe(`canvas`);return e.style.display=`block`,e}var ce={};function le(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ue(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function N(...e){e=ue(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function P(...e){e=ue(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function de(...e){let t=e.join(` `);t in ce||(ce[t]=!0,N(...e))}function fe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},me=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},he=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ge=1234567,_e=Math.PI/180,ve=180/Math.PI;function ye(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(he[e&255]+he[e>>8&255]+he[e>>16&255]+he[e>>24&255]+`-`+he[t&255]+he[t>>8&255]+`-`+he[t>>16&15|64]+he[t>>24&255]+`-`+he[n&63|128]+he[n>>8&255]+`-`+he[n>>16&255]+he[n>>24&255]+he[r&255]+he[r>>8&255]+he[r>>16&255]+he[r>>24&255]).toLowerCase()}function F(e,t,n){return Math.max(t,Math.min(n,e))}function be(e,t){return(e%t+t)%t}function xe(e,t,n){return(1-n)*e+n*t}function Se(e){return 2**Math.floor(Math.log2(e))}function Ce(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function we(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ce(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Te(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Ce(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ee={DEG2RAD:_e,RAD2DEG:ve,generateUUID:ye,clamp:F,euclideanModulo:be,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:xe,damp:function(e,t,n,r){return xe(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(be(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ge=e);let t=ge+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*_e},radToDeg:function(e){return e*ve},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Se,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:N(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Te,denormalize:we},I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=F(this.x,e.x,t.x),this.y=F(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=F(this.x,e,t),this.y=F(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(F(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:N(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(F(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=F(this.x,e.x,t.x),this.y=F(this.y,e.y,t.y),this.z=F(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=F(this.x,e,t),this.y=F(this.y,e,t),this.z=F(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tt.copy(this).projectOnVector(e),this.sub(tt)}reflect(e){return this.sub(tt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(F(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tt=new L,nt=new et,R=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return de(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(rt.makeScale(e,t)),this}rotate(e){return de(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(rt.makeRotation(-e)),this}translate(e,t){return de(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(rt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rt=new R,it=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),at=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ot=function(){let e={enabled:!0,workingColorSpace:te,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=st(e.r),e.g=st(e.g),e.b=st(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ct(e.r),e.g=ct(e.g),e.b=ct(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ne:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[te]:{primaries:t,whitePoint:r,transfer:ne,toXYZ:it,fromXYZ:at,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:k},outputColorSpaceConfig:{drawingBufferColorSpace:k}},[k]:{primaries:t,whitePoint:r,transfer:A,toXYZ:it,fromXYZ:at,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:k}}}),e}();function st(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ct(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lt,ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lt===void 0&&(lt=oe(`canvas`)),lt.width=e.width,lt.height=e.height;let t=lt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=oe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=st(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(st(t[e]/255)*255):t[e]=st(t[e]);return{data:t,width:e.width,height:e.height}}return N(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dt=0,ft=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dt++}),this.uuid=ye(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(z(r[t].image)):e.push(z(r[t]))}else e=z(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function z(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(N(`Texture: Unable to serialize Texture.`),{})}var pt=0,mt=new L,ht=class r extends me{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,d=h,f=s,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pt++}),this.uuid=ye(),this.name=``,this.source=new ft(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mt).x}get height(){return this.source.getSize(mt).y}get depth(){return this.source.getSize(mt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){N(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ht.DEFAULT_IMAGE=null,ht.DEFAULT_MAPPING=300,ht.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=F(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=F(this.x,e.x,t.x),this.y=F(this.y,e.y,t.y),this.z=F(this.z,e.z,t.z),this.w=F(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=F(this.x,e,t),this.y=F(this.y,e,t),this.z=F(this.z,e,t),this.w=F(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},B=class extends me{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ht({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ft(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_t=class extends B{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vt=class extends ht{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yt=class extends ht{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},bt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xt.setFromMatrixColumn(e,0).length(),i=1/xt.setFromMatrixColumn(e,1).length(),a=1/xt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ct,e,wt)}lookAt(e,t,n){let r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Tt.crossVectors(n,en),Tt.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Tt.crossVectors(n,en)),Tt.normalize(),Et.crossVectors(en,Tt),r[0]=Tt.x,r[4]=Et.x,r[8]=en.x,r[1]=Tt.y,r[5]=Et.y,r[9]=en.y,r[2]=Tt.z,r[6]=Et.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xt.set(r[0],r[1],r[2]).length(),o=xt.set(r[4],r[5],r[6]).length(),s=xt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),St.copy(this);let c=1/a,l=1/o,u=1/s;return St.elements[0]*=c,St.elements[1]*=c,St.elements[2]*=c,St.elements[4]*=l,St.elements[5]*=l,St.elements[6]*=l,St.elements[8]*=u,St.elements[9]*=u,St.elements[10]*=u,t.setFromRotationMatrix(St),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ie,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ie,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xt=new L,St=new bt,Ct=new L(0,0,0),wt=new L(1,1,1),Tt=new L,Et=new L,en=new L,tn=new bt,nn=new et,rn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(F(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-F(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(F(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-F(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(F(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-F(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:N(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nn.setFromEuler(this),this.setFromQuaternion(nn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER=`XYZ`;var an=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},on=0,sn=new L,cn=new et,ln=new bt,un=new L,dn=new L,fn=new L,pn=new et,mn=new L(1,0,0),hn=new L(0,1,0),gn=new L(0,0,1),_n={type:`added`},vn={type:`removed`},yn={type:`childadded`,child:null},bn={type:`childremoved`,child:null},xn=!0,Sn=!0,Cn=class e extends me{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:on++}),this.uuid=ye(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new rn,r=new et,i=new L(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new R}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=xn,this.matrixWorldAutoUpdate=Sn,this.matrixWorldNeedsUpdate=!1,this.layers=new an,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.multiply(cn),this}rotateOnWorldAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.premultiply(cn),this}rotateX(e){return this.rotateOnAxis(mn,e)}rotateY(e){return this.rotateOnAxis(hn,e)}rotateZ(e){return this.rotateOnAxis(gn,e)}translateOnAxis(e,t){return sn.copy(e).applyQuaternion(this.quaternion),this.position.add(sn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mn,e)}translateY(e){return this.translateOnAxis(hn,e)}translateZ(e){return this.translateOnAxis(gn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?un.copy(e):un.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(dn,un,this.up):ln.lookAt(un,dn,this.up),this.quaternion.setFromRotationMatrix(ln),r&&(ln.extractRotation(r.matrixWorld),cn.setFromRotationMatrix(ln),this.quaternion.premultiply(cn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(P(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null):P(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vn),bn.child=e,this.dispatchEvent(bn),bn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,e,fn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,pn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return de(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){de(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return de(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Sn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){de(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Sn=e}};Cn.DEFAULT_UP=new L(0,1,0);var wn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Tn={type:`move`},En=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},er={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},tr={h:0,s:0,l:0},nr={h:0,s:0,l:0};function rr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=k){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=be(e,1),t=F(t,0,1),n=F(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rr(i,r,e+1/3),this.g=rr(i,r,e),this.b=rr(i,r,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=k){function n(t){t!==void 0&&parseFloat(t)<1&&N(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:N(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);N(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=k){let n=er[e.toLowerCase()];return n===void 0?N(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=st(e.r),this.g=st(e.g),this.b=st(e.b),this}copyLinearToSRGB(e){return this.r=ct(e.r),this.g=ct(e.g),this.b=ct(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=k){return ot.workingToColorSpace(ir.copy(this),e),Math.round(F(ir.r*255,0,255))*65536+Math.round(F(ir.g*255,0,255))*256+Math.round(F(ir.b*255,0,255))}getHexString(e=k){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(ir.copy(this),t);let n=ir.r,r=ir.g,i=ir.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(ir.copy(this),t),e.r=ir.r,e.g=ir.g,e.b=ir.b,e}getStyle(e=k){ot.workingToColorSpace(ir.copy(this),e);let t=ir.r,n=ir.g,r=ir.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(nr),tr.s===0&&(tr.h=nr.h),nr.s===0&&(nr.h=tr.h);let n=xe(tr.h,nr.h,t),r=xe(tr.s,nr.s,t),i=xe(tr.l,nr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ir=new V;V.NAMES=er;var ar=class extends Cn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},or=new L,sr=new L,cr=new L,lr=new L,ur=new L,dr=new L,fr=new L,pr=new L,mr=new L,hr=new L,gr=new gt,_r=new gt,vr=new gt,yr=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),or.subVectors(e,t),r.cross(or);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){or.subVectors(r,t),sr.subVectors(n,t),cr.subVectors(e,t);let a=or.dot(or),o=or.dot(sr),s=or.dot(cr),c=sr.dot(sr),l=sr.dot(cr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,lr)!==null&&lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,lr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,lr.x),s.addScaledVector(a,lr.y),s.addScaledVector(o,lr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gr.setScalar(0),_r.setScalar(0),vr.setScalar(0),gr.fromBufferAttribute(e,t),_r.fromBufferAttribute(e,n),vr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gr,i.x),a.addScaledVector(_r,i.y),a.addScaledVector(vr,i.z),a}static isFrontFacing(e,t,n,r){return or.subVectors(n,t),sr.subVectors(e,t),or.cross(sr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),or.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ur.subVectors(r,n),dr.subVectors(i,n),pr.subVectors(e,n);let s=ur.dot(pr),c=dr.dot(pr);if(s<=0&&c<=0)return t.copy(n);mr.subVectors(e,r);let l=ur.dot(mr),u=dr.dot(mr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ur,a);hr.subVectors(e,i);let f=ur.dot(hr),p=dr.dot(hr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(dr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},br=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sr):Sr.fromBufferAttribute(r,t),Sr.applyMatrix4(e.matrixWorld),this.expandByPoint(Sr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Sr),Sr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ri),ii.subVectors(this.max,ri),wr.subVectors(e.a,ri),Tr.subVectors(e.b,ri),Er.subVectors(e.c,ri),!ci(si,wr,Tr,Er,ii)))return!1;ei.subVectors(Tr,wr),ti.subVectors(Er,Tr),ni.subVectors(wr,Er);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-ni.z,ni.y,ei.z,0,-ei.x,ti.z,0,-ti.x,ni.z,0,-ni.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-ni.y,ni.x,0];return ci(t,wr,Tr,Er,ii)?(ai.crossVectors(ei,ti),t=[ai.x,ai.y,ai.z],ci(t,wr,Tr,Er,ii)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xr=[new L,new L,new L,new L,new L,new L,new L,new L],Sr=new L,Cr=new br,wr=new L,Tr=new L,Er=new L,ei=new L,ti=new L,ni=new L,ri=new L,ii=new L,ai=new L,oi=new L,si=[1,0,0,0,1,0,0,0,1];function ci(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oi.fromArray(e,a);let o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),s=t.dot(oi),c=n.dot(oi),l=r.dot(oi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var li=new L,ui=new I,di=0,fi=class extends me{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:di++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=re,this.updateRanges=[],this.gpuType=u,this.version=0,this._normalizationScale=e===void 0?void 0:Ce(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXY(t,ui.x,ui.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?we(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Te(e,this.array):Math.round(e*t)}},pi=class extends fi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mi=class extends fi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},H=class extends fi{constructor(e,t,n){super(new Float32Array(e),t,n)}},hi=new br,gi=new L,_i=new L,vi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?hi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gi.subVectors(e,this.center);let t=gi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(gi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_i.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gi.copy(e.center).add(_i)),this.expandByPoint(gi.copy(e.center).sub(_i))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=0,bi=new bt,xi=new Cn,Si=new L,Ci=new br,wi=new br,Ti=new L,Ei=new L,ea=new L,ta=class e extends me{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yi++}),this.uuid=ye(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ae(e)?mi:pi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return xi.lookAt(e),xi.updateMatrix(),this.applyMatrix4(xi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new H(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&N(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Ei.addVectors(this.boundingBox.min,Ci.min),ea.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Ei),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&P(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ei.addVectors(Ci.min,wi.min),ea.addVectors(Ci.max,wi.max),Ci.expandByPoint(Ei),Ci.expandByPoint(ea)):(Ci.expandByPoint(wi.min),Ci.expandByPoint(wi.max))}Ci.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ti.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ti));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ti.fromBufferAttribute(a,t),o&&(Si.fromBufferAttribute(e,t),Ti.add(Si)),r=Math.max(r,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&P(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){P(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fi(a,r,i)}if(this.index===null)return N(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=re,this.updateRanges=[],this.version=0,this.uuid=ye()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ra(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ra(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ra(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ye()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ia=new L,aa=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ce(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix4(e),this.setXYZ(t,ia.x,ia.y,ia.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyNormalMatrix(e),this.setXYZ(t,ia.x,ia.y,ia.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.transformDirection(e),this.setXYZ(t,ia.x,ia.y,ia.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){le(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){le(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?we(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Te(e,this.data.array):Math.round(e*t)}},oa=new L,sa=new L,ca=new R,la=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oa.subVectors(n,t).cross(sa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(oa),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ca.getNormalMatrix(e),r=this.coplanarPoint(oa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ua=0,da=class extends me{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=ye(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=j,this.stencilZFail=j,this.stencilZPass=j,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){N(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?N(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new la().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fa=class extends da{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa,ma=new L,ha=new L,ga=new L,_a=new I,va=new I,ya=new bt,ba=new L,xa=new L,Sa=new L,Ca=new I,wa=new I,Ta=new I,Ea=class extends Cn{constructor(e=new fa){if(super(),this.isSprite=!0,this.type=`Sprite`,pa===void 0){pa=new ta;let e=new na(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute(`position`,new aa(e,3,0,!1)),pa.setAttribute(`uv`,new aa(e,2,3,!1))}this.geometry=pa,this.material=e,this.center=new I(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&P(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ha.setFromMatrixScale(this.matrixWorld),ya.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ha.multiplyScalar(-ga.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;eo(ba.set(-.5,-.5,0),ga,a,ha,r,i),eo(xa.set(.5,-.5,0),ga,a,ha,r,i),eo(Sa.set(.5,.5,0),ga,a,ha,r,i),Ca.set(0,0),wa.set(1,0),Ta.set(1,1);let o=e.ray.intersectTriangle(ba,xa,Sa,!1,ma);if(o===null&&(eo(xa.set(-.5,.5,0),ga,a,ha,r,i),wa.set(0,1),(o=e.ray.intersectTriangle(ba,Sa,xa,!1,ma))===null))return;let s=e.ray.origin.distanceTo(ma);s<e.near||s>e.far||t.push({distance:s,point:ma.clone(),uv:yr.getInterpolation(ma,ba,xa,Sa,Ca,wa,Ta,new I),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function eo(e,t,n,r,i,a){_a.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?va.copy(_a):(va.x=a*_a.x-i*_a.y,va.y=i*_a.x+a*_a.y),e.copy(t),e.x+=va.x,e.y+=va.y,e.applyMatrix4(ya)}var to=new L,no=new L,ro=new L,io=new L,ao=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,to)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=to.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(to.copy(this.origin).addScaledVector(this.direction,t),to.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){no.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),io.copy(this.origin).sub(no);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=io.dot(this.direction),s=-io.dot(ro),c=io.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(no).addScaledVector(ro,d),f}intersectSphere(e,t){if(e.radius<0)return null;to.subVectors(e.center,this.origin);let n=to.dot(this.direction),r=to.dot(to)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,to)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,se=ee-re*k,ce=te-j*A,le=ne-re*A,ue=ce*se-le*oe,N=ae*le-M*ce,P=oe*M-se*ae;if(r){if(ue<0||N<0||P<0)return null}else if((ue<0||N<0||P<0)&&(ue>0||N>0||P>0))return null;let de=ue+N+P;if(de===0)return null;let fe=ie*(ue*D+N*k+P*A);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oo=class extends da{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},so=new bt,co=new ao,lo=new vi,uo=new L,fo=new L,po=new L,mo=new L,ho=new L,go=new L,_o=new L,vo=new I,yo=new I,bo=new I,xo=new gt,So=new gt,Co=new L,wo=new L,U=class extends Cn{constructor(e=new ta,t=new oo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){So.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xo.fromBufferAttribute(a[e],t),o?So.addScaledVector(xo,r):So.addScaledVector(xo.sub(n),r))}n.add(So)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),co.copy(e.ray).recast(e.near),lo.containsPoint(co.origin)===!1&&(co.intersectSphere(lo,uo)===null||co.origin.distanceToSquared(uo)>(e.far-e.near)**2)||(so.copy(i).invert(),co.copy(e.ray).applyMatrix4(so),(n.boundingBox===null||co.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,co)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Eo(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Eo(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Eo(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Eo(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function To(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wo.copy(s),wo.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wo);return c<n.near||c>n.far?null:{distance:c,point:wo.clone(),object:e}}function Eo(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fo),e.getVertexAttribute(`position`,c,po),e.getVertexAttribute(`position`,l,mo);let u=To(e,t,n,r,fo,po,mo,Co);if(u){let t=new L;yr.getBarycoord(Co,fo,po,mo,t),i&&(e.getVertexAttribute(`uv`,s,vo),e.getVertexAttribute(`uv`,c,yo),e.getVertexAttribute(`uv`,l,bo),u.uv=new I().addScaledVector(vo,t.x).addScaledVector(yo,t.y).addScaledVector(bo,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vo),e.getVertexAttribute(`uv1`,c,yo),e.getVertexAttribute(`uv1`,l,bo),u.uv1=new I().addScaledVector(vo,t.x).addScaledVector(yo,t.y).addScaledVector(bo,t.z)),o&&(e.getVertexAttribute(`normal`,s,ho),e.getVertexAttribute(`normal`,c,go),e.getVertexAttribute(`normal`,l,_o),u.normal=new L().addScaledVector(ho,t.x).addScaledVector(go,t.y).addScaledVector(_o,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new L,materialIndex:0};yr.getNormal(fo,po,mo,n.normal),u.face=n,u.barycoord=t}return u}var es=class extends ht{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ts=class extends fi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ns=new bt,rs=new bt,is=[],as=new br,os=new bt,ss=new U,cs=new vi,ls=class extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,os)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new br),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),as.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(as)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),cs.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ns),rs.multiplyMatrices(n,ns),ss.matrixWorld=rs,ss.raycast(e,is);for(let e=0,n=is.length;e<n;e++){let n=is[e];n.instanceId=i,n.object=this,t.push(n)}is.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(r*this.count),r,this.count,v,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new vi,ds=new I(.5,.5),fs=new L,ps=class{constructor(e=new la,t=new la,n=new la,r=new la,i=new la,a=new la){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ie,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476+ds.distanceTo(e.center),us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fs.x=r.normal.x>0?e.max.x:e.min.x,fs.y=r.normal.y>0?e.max.y:e.min.y,fs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ms=new bt,hs=class e{constructor(){this.coordinateSystem=ie,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ms.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ps),n[e].setFromProjectionMatrix(ms,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ps),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gs=class extends da{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_s=new L,vs=new L,ys=new bt,bs=new ao,xs=new vi,Ss=new L,Cs=new L,ws=class extends Cn{constructor(e=new ta,t=new gs){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_s.fromBufferAttribute(t,e-1),vs.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_s.distanceTo(vs);e.setAttribute(`lineDistance`,new H(n,1))}else N(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),xs.radius+=i,e.ray.intersectsSphere(xs)===!1)return;ys.copy(r).invert(),bs.copy(e.ray).applyMatrix4(ys);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ts(this,e,bs,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ts(this,e,bs,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ts(this,e,bs,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ts(this,e,bs,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ts(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_s.fromBufferAttribute(s,i),vs.fromBufferAttribute(s,a),n.distanceSqToSegment(_s,vs,Ss,Cs)>r)return;Ss.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ss);if(!(c<t.near||c>t.far))return{distance:c,point:Cs.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Es=new L,ec=new L,tc=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Es.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Es.distanceTo(ec);e.setAttribute(`lineDistance`,new H(n,1))}else N(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},nc=class extends da{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rc=new bt,ic=new ao,ac=new vi,oc=new L,sc=class extends Cn{constructor(e=new ta,t=new nc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),ac.radius+=i,e.ray.intersectsSphere(ac)===!1)return;rc.copy(r).invert(),ic.copy(e.ray).applyMatrix4(rc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);oc.fromBufferAttribute(l,n),cc(oc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)oc.fromBufferAttribute(l,a),cc(oc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cc(e,t,n,r,i,a,o){let s=ic.distanceSqToPoint(e);if(s<n){let n=new L;ic.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lc=class extends ht{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends ht{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dc=class extends ht{constructor(e,t,n=l,i,a,o,s=r,c=r,u,d=g,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ft(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fc=class extends dc{constructor(e,t=l,n=301,i,a,o=r,s=r,c,u=g){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pc=class extends ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mc=class e extends ta{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hc=class e extends ta{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new H(o,3)),this.setAttribute(`normal`,new H(s,3)),this.setAttribute(`uv`,new H(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gc=class e extends ta{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`normal`,new H(o,3)),this.setAttribute(`uv`,new H(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_c=class e extends ta{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function _(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class e extends _c{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class e extends ta{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new H(i,3)),this.setAttribute(`normal`,new H(i.slice(),3)),this.setAttribute(`uv`,new H(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bc=class e extends yc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){N(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new I:new L);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new bt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(F(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(F(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sc=class extends xc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cc=class extends Sc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function wc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tc=new L,Ec=new L,el=new wc,tl=new wc,nl=new wc,rl=class extends xc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Ec.subVectors(r[0],r[1]).add(r[0]),c=Ec);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Tc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Tc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),el.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),tl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),nl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(el.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),tl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),nl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(el.calc(s),tl.calc(s),nl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function il(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function al(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ol(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var sl=class extends xc{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ol(e,r.x,i.x,a.x,o.x),ol(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends xc{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ol(e,r.x,i.x,a.x,o.x),ol(e,r.y,i.y,a.y,o.y),ol(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends xc{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends xc{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends xc{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(al(e,r.x,i.x,a.x),al(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends xc{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(al(e,r.x,i.x,a.x),al(e,r.y,i.y,a.y),al(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends xc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(il(o,s.x,c.x,l.x,u.x),il(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:Cc,CatmullRomCurve3:rl,CubicBezierCurve:sl,CubicBezierCurve3:cl,EllipseCurve:Sc,LineCurve:ll,LineCurve3:ul,QuadraticBezierCurve:dl,QuadraticBezierCurve3:fl,SplineCurve:pl}),hl=class extends xc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ml[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gl=class extends hl{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ll(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new dl(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sl(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Sc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_l=class extends gl{constructor(e){super(e),this.uuid=ye(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gl().fromJSON(n))}return this}};function vl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=El(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xl(a,o,n,s,c,l,0),o}function yl(e,t,n,r,i){let a;if(i===Cu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=bu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=bu(i/r|0,e[i],e[i+1],a);return a&&fu(a,a.next)&&(xu(a),a=a.next),a}function bl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fu(n,n.next)||du(n.prev,n,n.next)===0)){if(xu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&iu(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cl(e,r,i,a):Sl(e))t.push(c.i,e.i,l.i),xu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wl(bl(e),t),xl(e,t,n,r,i,a,2)):o===2&&Tl(e,t,n,r,i,a):xl(bl(e),t,n,r,i,a,1);break}}}function Sl(e){let t=e.prev,n=e,r=e.next;if(du(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&lu(i,s,a,c,o,l,m.x,m.y)&&du(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(du(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ou(p,m,t,n,r),v=ou(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&lu(s,u,c,d,l,f,y.x,y.y)&&du(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&lu(s,u,c,d,l,f,b.x,b.y)&&du(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&lu(s,u,c,d,l,f,y.x,y.y)&&du(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&lu(s,u,c,d,l,f,b.x,b.y)&&du(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fu(r,i)&&pu(r,n,n.next,i)&&_u(r,i)&&_u(i,r)&&(t.push(r.i,n.i,i.i),xu(n),xu(n.next),n=e=i),n=n.next}while(n!==e);return bl(n)}function Tl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&uu(o,e)){let s=yu(o,e);o=bl(o,o.next),s=bl(s,s.next),xl(o,t,n,r,i,a,0),xl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function El(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(su(o))}i.sort(eu);for(let e=0;e<i.length;e++)n=tu(i[e],n);return n}function eu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function tu(e,t){let n=nu(e,t);if(!n)return t;let r=yu(n,e);return bl(r,r.next),bl(n,n.next)}function nu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fu(e,n))return n;do{if(fu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&cu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_u(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ru(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ru(e,t){return du(e.prev,e,t.prev)<0&&du(t.next,e,e.next)<0}function iu(e,t,n,r){let i=e;do i.z===0&&(i.z=ou(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,au(i)}function au(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ou(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function su(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function lu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&cu(e,t,n,r,i,a,o,s)}function uu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!gu(e,t)&&(_u(e,t)&&_u(t,e)&&vu(e,t)&&(du(e.prev,e,t.prev)||du(e,t.prev,t))||fu(e,t)&&du(e.prev,e,e.next)>0&&du(t.prev,t,t.next)>0)}function du(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fu(e,t){return e.x===t.x&&e.y===t.y}function pu(e,t,n,r){let i=hu(du(e,t,n)),a=hu(du(e,t,r)),o=hu(du(n,r,e)),s=hu(du(n,r,t));return!!(i!==a&&o!==s||i===0&&mu(e,n,t)||a===0&&mu(e,r,t)||o===0&&mu(n,e,r)||s===0&&mu(n,t,r))}function mu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hu(e){return e>0?1:e<0?-1:0}function gu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&pu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function _u(e,t){return du(e.prev,e,e.next)<0?du(e,t,e.next)>=0&&du(e,e.prev,t)>=0:du(e,t,e.prev)<0||du(e,e.next,t)<0}function vu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function yu(e,t){let n=Su(e.i,e.x,e.y),r=Su(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function bu(e,t,n,r){let i=Su(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function xu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Su(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var wu=class{static triangulate(e,t,n=2){return vl(e,t,n)}},Tu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Eu(e),ed(n,e);let a=e.length;t.forEach(Eu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ed(n,t[e]);let o=wu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Eu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ed(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var td=class e extends ta{constructor(e=new _l([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new H(r,3)),this.setAttribute(`uv`,new H(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?nd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new L,b=new L,x=new L}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Tu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Tu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||P(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new I(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new I(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,j=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),j=j.concat(A)}let re;if(p===0)re=Tu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=Tu.triangulateShape(e,t)}let ie=re.length,ae=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=re[e];se(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;M(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];M(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function M(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return rd(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ml[i.type]().fromJSON(i)),new e(r,t.options)}},nd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new I(a,o),new I(s,c),new I(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new I(o,1-c),new I(l,1-d),new I(f,1-m),new I(h,1-_)]:[new I(s,1-c),new I(u,1-d),new I(p,1-m),new I(g,1-_)]}};function rd(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var id=class e extends yc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ad=class e extends ta{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=F(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`uv`,new H(o,2)),this.setAttribute(`normal`,new H(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},od=class e extends yc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sd=class e extends ta{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cd=class e extends ta{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new L,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new H(s,3)),this.setAttribute(`normal`,new H(c,3)),this.setAttribute(`uv`,new H(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ld=class e extends ta{constructor(e=new _l([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new H(r,3)),this.setAttribute(`normal`,new H(i,3)),this.setAttribute(`uv`,new H(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Tu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Tu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Tu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ud(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ud(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var dd=class e extends ta{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fd=class e extends yc{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pd=class e extends ta{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},md=class e extends ta{constructor(e=new fl(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new I,l=new L,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_d(i))i.isRenderTargetTexture?(N(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_d(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gd(e){let t={};for(let n=0;n<e.length;n++){let r=hd(e[n]);for(let e in r)t[e]=r[e]}return t}function _d(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ot.workingColorSpace}var bd={clone:hd,merge:gd},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cd=class extends da{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hd(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new gt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new bt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wd=class extends Cd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Td=class extends da{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ed=class extends da{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new V(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ef=class extends da{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tf=class extends da{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nf=class extends da{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function af(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var of=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sf=class extends of{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D,endingEnd:D}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case O:i=e,o=2*t-n;break;case ee:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case O:a=e,s=2*n-t;break;case ee:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends of{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pf(n,t,g,y,r);i[p]=df(x,o,_,b,m)}return i}};function df(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ff(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=df(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ff(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rf(t,this.TimeBufferType),this.values=rf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rf(e.times,Array),values:rf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),af(e.settings)&&(n.settings={inTangents:rf(e.settings.inTangents,Array),outTangents:rf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case C:t=this.InterpolantFactoryMethodDiscrete;break;case w:t=this.InterpolantFactoryMethodLinear;break;case T:t=this.InterpolantFactoryMethodSmooth;break;case E:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return N(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C;case this.InterpolantFactoryMethodLinear:return w;case this.InterpolantFactoryMethodSmooth:return T;case this.InterpolantFactoryMethodBezier:return E}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;af(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;af(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(P(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(P(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){P(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){P(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&M(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){P(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===T,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,af(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mf.prototype.ValueTypeName=``,mf.prototype.TimeBufferType=Float32Array,mf.prototype.ValueBufferType=Float32Array,mf.prototype.DefaultInterpolation=w;var _f=class extends mf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`bool`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=C,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`color`;var yf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`number`;var bf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)et.slerpFlat(i,0,a,c-o,a,c,s);return i}},xf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};xf.prototype.ValueTypeName=`quaternion`,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends mf{constructor(e,t,n){super(e,t,n)}};Sf.prototype.ValueTypeName=`string`,Sf.prototype.ValueBufferType=Array,Sf.prototype.DefaultInterpolation=C,Sf.prototype.InterpolantFactoryMethodLinear=void 0,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`vector`;var wf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Tf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Tf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Tf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ef=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ep=class{constructor(e){this.manager=e===void 0?Ef:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ep.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var tp=new WeakMap,np=class extends ep{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=tp.get(a);e===void 0&&(e=[],tp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=oe(`img`);function s(){l(),t&&t(this);let n=tp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}tp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),wf.remove(`image:${e}`);let n=tp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}tp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},rp=class extends ep{constructor(e){super(e)}load(e,t,n,r){let i=new ht,a=new np(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ip=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ap=class extends ip{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},op=new bt,sp=new L,cp=new L,lp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){op.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(op,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(op)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},up=new L,dp=new et,fp=new L,pp=class extends Cn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ie,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(up,dp,fp),fp.x===1&&fp.y===1&&fp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(up,dp,fp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(up,dp,fp),fp.x===1&&fp.y===1&&fp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(up,dp,fp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mp=new L,hp=new I,gp=new I,_p=class extends pp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ve*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_e*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ve*2*Math.atan(Math.tan(_e*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mp.x,mp.y).multiplyScalar(-e/mp.z),mp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mp.x,mp.y).multiplyScalar(-e/mp.z)}getViewSize(e,t){return this.getViewBounds(e,hp,gp),t.subVectors(gp,hp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_e*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vp=class extends pp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yp=class extends lp{constructor(){super(new vp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bp=class extends ip{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new yp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xp=class extends ta{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Sp=-90,Cp=1,wp=class extends Cn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _p(Sp,Cp,e,t);r.layers=this.layers,this.add(r);let i=new _p(Sp,Cp,e,t);i.layers=this.layers,this.add(i);let a=new _p(Sp,Cp,e,t);a.layers=this.layers,this.add(a);let o=new _p(Sp,Cp,e,t);o.layers=this.layers,this.add(o);let s=new _p(Sp,Cp,e,t);s.layers=this.layers,this.add(s);let c=new _p(Sp,Cp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tp=class extends _p{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ep=RegExp(`[\\[\\]\\.:\\/]`,`g`),em=`[^\\[\\]\\.:\\/]`,tm=`((?:WC+[\\/:])*)`.replace(`WC`,em),nm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,em),rm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,em),im=RegExp(`^`+tm+`([^\\[\\]:\\/]+)?`+nm+rm+`$`),am=[`material`,`materials`,`bones`,`map`],om=[`__proto__`,`constructor`,`prototype`],sm=class{constructor(e,t,n){let r=n||cm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ep,``)}static parseTrackName(e){let t=im.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);am.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){N(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(om.includes(r)||om.includes(n.objectIndex)||om.includes(i)||om.includes(a)){P(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){P(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){P(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){P(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){P(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){P(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){P(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){P(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cm.Composite=sm,cm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},cm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},cm.prototype.GetterByBindingType=[cm.prototype._getValue_direct,cm.prototype._getValue_array,cm.prototype._getValue_arrayElement,cm.prototype._getValue_toArray],cm.prototype.SetterByBindingTypeAndVersioning=[[cm.prototype._setValue_direct,cm.prototype._setValue_direct_setNeedsUpdate,cm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cm.prototype._setValue_array,cm.prototype._setValue_array_setNeedsUpdate,cm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cm.prototype._setValue_arrayElement,cm.prototype._setValue_arrayElement_setNeedsUpdate,cm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cm.prototype._setValue_fromArray,cm.prototype._setValue_fromArray_setNeedsUpdate,cm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lm=new bt,um=class{constructor(e,t,n=0,r=1/0){this.ray=new ao(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new an,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):P(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lm),this}intersectObject(e,t=!0,n=[]){return fm(e,this,n,t),n.sort(dm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)fm(e[r],this,n,t);return n.sort(dm),n}};function dm(e,t){return e.distance-t.distance}function fm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)fm(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function pm(e,t,n,r){let i=mm(r);switch(n){case 1021:return e*t;case v:case y:return e*t/i.components*i.byteLength;case b:case x:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case h:case S:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function mm(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case c:case 1011:case d:return{byteLength:2,components:1};case f:case p:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?N(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var _m={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},vm=class extends _t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mc(5,5,5),i=new Cd({name:`CubemapFromEquirect`,uniforms:hd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new U(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new wp(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ym=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wp(1,10,null),this._boxMesh=new U(new mc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bm(e,t,n){return new vm(e,{minFilter:o,generateMipmaps:t,type:d,colorSpace:te,depthBuffer:n})}function xm(e,t,n){return new Cd({name:e,uniforms:t,vertexShader:_m.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sm(e){return xm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cm(e){return xm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wm=256,Tm=256,Em=512,eh=class{constructor(e){this._cubeMapGenerator=new ym(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(Se(6/i),16),wm),s=Math.min(2*o,Tm),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=bm(o,!1,!1),n.texture.minFilter=a);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=th());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Se(n),Tm),Em);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function th(){return xm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},nh={basic:{uniforms:gd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:_m.meshbasic_vert,fragmentShader:_m.meshbasic_frag},lambert:{uniforms:gd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:_m.meshlambert_vert,fragmentShader:_m.meshlambert_frag},phong:{uniforms:gd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_m.meshphong_vert,fragmentShader:_m.meshphong_frag},standard:{uniforms:gd([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_m.meshphysical_vert,fragmentShader:_m.meshphysical_frag},toon:{uniforms:gd([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new V(0)}}]),vertexShader:_m.meshtoon_vert,fragmentShader:_m.meshtoon_frag},matcap:{uniforms:gd([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:_m.meshmatcap_vert,fragmentShader:_m.meshmatcap_frag},points:{uniforms:gd([W.points,W.fog]),vertexShader:_m.points_vert,fragmentShader:_m.points_frag},dashed:{uniforms:gd([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_m.linedashed_vert,fragmentShader:_m.linedashed_frag},depth:{uniforms:gd([W.common,W.displacementmap]),vertexShader:_m.depth_vert,fragmentShader:_m.depth_frag},normal:{uniforms:gd([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:_m.meshnormal_vert,fragmentShader:_m.meshnormal_frag},sprite:{uniforms:gd([W.sprite,W.fog]),vertexShader:_m.sprite_vert,fragmentShader:_m.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_m.background_vert,fragmentShader:_m.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:_m.backgroundCube_vert,fragmentShader:_m.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_m.cube_vert,fragmentShader:_m.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_m.equirect_vert,fragmentShader:_m.equirect_frag},distance:{uniforms:gd([W.common,W.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_m.distance_vert,fragmentShader:_m.distance_frag},shadow:{uniforms:gd([W.lights,W.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:_m.shadow_vert,fragmentShader:_m.shadow_frag}};nh.physical={uniforms:gd([nh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:_m.meshphysical_vert,fragmentShader:_m.meshphysical_frag};var rh={r:0,b:0,g:0},ih=new bt,ah=new R;ah.set(-1,0,0,0,1,0,0,0,1);function oh(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new eh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(rh,yd(e)),n.buffers.color.setClear(rh.r,rh.g,rh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new mc(1,1,1),new Cd({name:`BackgroundCubeMaterial`,uniforms:hd(nh.backgroundCube.uniforms),vertexShader:nh.backgroundCube.vertexShader,fragmentShader:nh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ih.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ah),l.material.toneMapped=ot.getTransfer(i.colorSpace)!==A,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new sd(2,2),new Cd({name:`BackgroundMaterial`,uniforms:hd(nh.background.uniforms),vertexShader:nh.background.vertexShader,fragmentShader:nh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ot.getTransfer(i.colorSpace)!==A,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ch(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(N(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&N(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&N(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function uh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new la,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dh=256,fh=3,ph=20,mh=256,hh=16,gh=3,_h=new L,vh=new V,yh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ym(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_h}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vh));let h=new wp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dh,Se(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bm(e,!1,!1),n=Math.log2(e)-fh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bh(),this._integrationMaterial=xh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bh(){return xm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mh}u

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
	`)}function xh(){return xm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hh}},`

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
	`)}function Sh(){return xm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ph}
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
	`)}function Ch(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new vm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new yh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&de(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Th(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mi:pi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Eh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function eg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}}}function tg(e,t,n){let r=new WeakMap,i=new gt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new vt(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new I(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function ng(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ig(e,t,n,r,i,a){let o=new _t(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ta;u.setAttribute(`position`,new H([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new H([0,2,0,0,2,0],2));let f=new wd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new U(u,f),h=new vp(-1,1,1,-1,0,1),g=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new _t(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}),c=new _t(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dc(t,n),a===!0&&(l.format=_,l.type=m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||v!==e.toneMapping){g=e.outputColorSpace,v=e.toneMapping,f.defines={},ot.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=rg[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var ag=new ht,og=new dc(1,1),sg=new fc(1),cg=new vt,lg=new yt,ug=new lc,dg=[],fg=[],pg=new Float32Array(16),mg=new Float32Array(9),hg=new Float32Array(4);function gg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dg[i];if(a===void 0&&(a=new Float32Array(i),dg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _g(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yg(e,t){let n=fg[t];n===void 0&&(n=new Int32Array(t),fg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_g(n,t))return;e.uniform2fv(this.addr,t),vg(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_g(n,t))return;e.uniform3fv(this.addr,t),vg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_g(n,t))return;e.uniform4fv(this.addr,t),vg(n,t)}}function wg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_g(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vg(n,t)}else{if(_g(n,r))return;hg.set(r),e.uniformMatrix2fv(this.addr,!1,hg),vg(n,r)}}function Tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_g(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vg(n,t)}else{if(_g(n,r))return;mg.set(r),e.uniformMatrix3fv(this.addr,!1,mg),vg(n,r)}}function Eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_g(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vg(n,t)}else{if(_g(n,r))return;pg.set(r),e.uniformMatrix4fv(this.addr,!1,pg),vg(n,r)}}function e_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_g(n,t))return;e.uniform2iv(this.addr,t),vg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_g(n,t))return;e.uniform3iv(this.addr,t),vg(n,t)}}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_g(n,t))return;e.uniform4iv(this.addr,t),vg(n,t)}}function i_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_g(n,t))return;e.uniform2uiv(this.addr,t),vg(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_g(n,t))return;e.uniform3uiv(this.addr,t),vg(n,t)}}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_g(n,t))return;e.uniform4uiv(this.addr,t),vg(n,t)}}function c_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function l_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?c_(og):ag,n.setTexture2D(t||a,i)}function u_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lg,i)}function d_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?c_(sg):ug,n.setTextureCube(t||a,i)}function f_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cg,i)}function p_(e){switch(e){case 5126:return bg;case 35664:return xg;case 35665:return Sg;case 35666:return Cg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return r_;case 5125:return i_;case 36294:return a_;case 36295:return o_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(e,t){e.uniform1fv(this.addr,t)}function h_(e,t){let n=gg(t,this.size,2);e.uniform2fv(this.addr,n)}function g_(e,t){let n=gg(t,this.size,3);e.uniform3fv(this.addr,n)}function __(e,t){let n=gg(t,this.size,4);e.uniform4fv(this.addr,n)}function v_(e,t){let n=gg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function y_(e,t){let n=gg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function b_(e,t){let n=gg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function x_(e,t){e.uniform1iv(this.addr,t)}function S_(e,t){e.uniform2iv(this.addr,t)}function C_(e,t){e.uniform3iv(this.addr,t)}function w_(e,t){e.uniform4iv(this.addr,t)}function T_(e,t){e.uniform1uiv(this.addr,t)}function E_(e,t){e.uniform2uiv(this.addr,t)}function e1(e,t){e.uniform3uiv(this.addr,t)}function t1(e,t){e.uniform4uiv(this.addr,t)}function n1(e,t,n){let r=this.cache,i=t.length,a=yg(n,i),o;_g(r,a)||(e.uniform1iv(this.addr,a),vg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?c_(og):ag;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r1(e,t,n){let r=this.cache,i=t.length,a=yg(n,i);_g(r,a)||(e.uniform1iv(this.addr,a),vg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lg,a[e])}function i1(e,t,n){let r=this.cache,i=t.length,a=yg(n,i),o;_g(r,a)||(e.uniform1iv(this.addr,a),vg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?c_(sg):ug;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function a1(e,t,n){let r=this.cache,i=t.length,a=yg(n,i);_g(r,a)||(e.uniform1iv(this.addr,a),vg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cg,a[e])}function o1(e){switch(e){case 5126:return m_;case 35664:return h_;case 35665:return g_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return b_;case 5124:case 35670:return x_;case 35667:case 35671:return S_;case 35668:case 35672:return C_;case 35669:case 35673:return w_;case 5125:return T_;case 36294:return E_;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return a1}}var s1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}},c1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}},l1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u1=/(\w+)(\])?(\[|\.)?/g;function d1(e,t){e.seq.push(t),e.map[t.id]=t}function f1(e,t,n){let r=e.name,i=r.length;for(u1.lastIndex=0;;){let a=u1.exec(r),o=u1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d1(n,l===void 0?new s1(s,e,t):new c1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l1(s),d1(n,e)),n=e}}}var p1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h1=37297,g1=0;function _1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var v1=new R;function y1(e){ot._getMatrix(v1,ot.workingColorSpace,e);let t=`mat3( ${v1.elements.map(e=>e.toFixed(4))} )`;switch(ot.getTransfer(e)){case ne:return[t,`LinearTransferOETF`];case A:return[t,`sRGBTransferOETF`];default:return N(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function b1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_1(e.getShaderSource(t),r)}return i}var x1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},S1=new L;function C1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function w1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function T1(e){return e!==``}function E1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function n0(e){return e.replace(t0,r0)}function r0(e,t){let n=_m[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n0(n)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(e){return e.replace(i0,o0)}function o0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var c0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l0={302:`ENVMAP_MODE_REFRACTION`},u0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T1).join(`
`),p=C1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T1).join(`
`)).length>0&&(g+=`
`)):(h=[s0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T1).join(`
`),g=[s0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_m.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=x1[t];return n===void 0?(N(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_m.colorspace_pars_fragment,function(e,t){let n=y1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ot.getLuminanceCoefficients(S1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${S1.x.toFixed(4)}, ${S1.y.toFixed(4)}, ${S1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T1).join(`
`)),o=n0(o),o=E1(o,n),o=e0(o,n),s=n0(s),s=E1(s,n),s=e0(s,n),o=a0(o),s=a0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m1(i,i.VERTEX_SHADER,v),x=m1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=b1(i,b,`vertex`),n=b1(i,x,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):N(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p1(i,m),w=w1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f0=0,p0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m0(e),t.set(e,n)),n}},m0=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function h0(e,t,n,r,i,a){let o=new an,s=new p0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&N(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=nh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,P=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,F=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,we=he&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,I=ye&&!!i.sheenColorMap,et=ye&&!!i.sheenRoughnessMap,L=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,R=F&&!!i.transmissionMap,rt=F&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?dt.length-1:null,envMapSize:M?dt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:P,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:he,diffuseRoughnessMap:we,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:I,sheenRoughnessMap:et,specularMap:L,specularColorMap:tt,specularIntensityMap:nt,transmission:F,transmissionMap:R,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:I&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:L&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:R&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&ot.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&ot.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nh[t];n=bd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_0),r.length>1&&r.sort(t||v0),i.length>1&&i.sort(t||v0)}}}function b0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y0,e.set(t,[i])):n>=r.length?(i=new y0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new V};break;case`SpotLight`:n={position:new L,direction:new L,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function S0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var C0=0;function w0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function T0(e){let t=new x0,n=S0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new bt,o=new bt;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(w0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=C0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function E0(e){let t=new T0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ev(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new E0(e),t.set(n,[a])):r>=i.length?(a=new E0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`,rv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],iv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],av=new bt,ov=new L,sv=new L;function cv(e,t,n){let i=new ps,o=new I,s=new I,c=new gt,f=new tf,p=new nf,m={},h=n.maxTextureSize,_={0:1,1:0,2:2},v=new Cd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:tv,fragmentShader:nv}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let x=new ta;x.setAttribute(`position`,new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new U(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(N(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){N(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){N(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new _t(o.x,o.y,{format:b,type:d,minFilter:a,magFilter:a,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new dc(o.x,o.y,u),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=g,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new vm(o.x),_.map.depthTexture=new fc(o.x,l)):(_.map=new _t(o.x,o.y),_.map.depthTexture=new dc(o.x,o.y,l)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=g,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=a,_.map.depthTexture.magFilter=a):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ov.setFromMatrixPosition(m.matrixWorld),e.position.copy(ov),sv.copy(e.position),sv.add(rv[t]),e.up.copy(iv[t]),e.lookAt(sv),e.updateMatrixWorld(),n.makeTranslation(-ov.x,-ov.y,-ov.z),av.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(av,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(c)}i=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new _t(o.x,o.y,{format:b,type:d}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function lv(e,t){let n=new function(){let t=!1,n=new gt,r=null,i=new gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new gt().fromArray(re),M=new gt().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),me(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let N={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(N[r],N[i],N[o],N[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function uv(s,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new I,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):oe(`canvas`)}function E(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),N(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&N(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(e){s.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(s[e]!==void 0)return s[e];N(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=c.get(`EXT_texture_norm16`))||N(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===s.RED&&(n===s.FLOAT&&(l=s.R32F),n===s.HALF_FLOAT&&(l=s.R16F),n===s.UNSIGNED_BYTE&&(l=s.R8),n===s.UNSIGNED_SHORT&&o&&(l=o.R16_EXT),n===s.SHORT&&o&&(l=o.R16_SNORM_EXT)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.R8UI),n===s.UNSIGNED_SHORT&&(l=s.R16UI),n===s.UNSIGNED_INT&&(l=s.R32UI),n===s.BYTE&&(l=s.R8I),n===s.SHORT&&(l=s.R16I),n===s.INT&&(l=s.R32I)),t===s.RG&&(n===s.FLOAT&&(l=s.RG32F),n===s.HALF_FLOAT&&(l=s.RG16F),n===s.UNSIGNED_BYTE&&(l=s.RG8),n===s.UNSIGNED_SHORT&&o&&(l=o.RG16_EXT),n===s.SHORT&&o&&(l=o.RG16_SNORM_EXT)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RG8UI),n===s.UNSIGNED_SHORT&&(l=s.RG16UI),n===s.UNSIGNED_INT&&(l=s.RG32UI),n===s.BYTE&&(l=s.RG8I),n===s.SHORT&&(l=s.RG16I),n===s.INT&&(l=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGB8UI),n===s.UNSIGNED_SHORT&&(l=s.RGB16UI),n===s.UNSIGNED_INT&&(l=s.RGB32UI),n===s.BYTE&&(l=s.RGB8I),n===s.SHORT&&(l=s.RGB16I),n===s.INT&&(l=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(l=s.RGBA16UI),n===s.UNSIGNED_INT&&(l=s.RGBA32UI),n===s.BYTE&&(l=s.RGBA8I),n===s.SHORT&&(l=s.RGBA16I),n===s.INT&&(l=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_SHORT&&o&&(l=o.RGB16_EXT),n===s.SHORT&&o&&(l=o.RGB16_SNORM_EXT),n===s.UNSIGNED_INT_5_9_9_9_REV&&(l=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(l=s.R11F_G11F_B10F)),t===s.RGBA){let e=a?ne:ot.getTransfer(i);n===s.FLOAT&&(l=s.RGBA32F),n===s.HALF_FLOAT&&(l=s.RGBA16F),n===s.UNSIGNED_BYTE&&(l=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT&&o&&(l=o.RGBA16_EXT),n===s.SHORT&&o&&(l=o.RGBA16_SNORM_EXT),n===s.UNSIGNED_SHORT_4_4_4_4&&(l=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(l=s.RGB5_A1)}return(l===s.R16F||l===s.R32F||l===s.RG16F||l===s.RG32F||l===s.RGBA16F||l===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,N(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function A(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function re(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ie(e){M(e.target)}function ae(e){se(e.target)}function M(e){e.removeEventListener(`dispose`,ie),re(e),ce(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),re(e),ue(e)}function ce(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function le(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],p.memory.textures--}function ue(e){let t=u.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&M(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=u.get(r[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),p.memory.textures--),u.remove(r[e])}u.remove(e)}let fe=0;function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(e,t){let n=u.get(e);if(e.isVideoTexture&&function(e){let t=p.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)N(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)N(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function he(e,t){let n=u.get(e);e.version>0&&n.__version!==e.version?Ce(n,e,t):l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let ge={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},_e={[r]:s.NEAREST,[i]:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},ve={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function ye(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&de(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),s.texParameteri(e,s.TEXTURE_WRAP_S,ge[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,ge[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,ge[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,_e[n]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,_e[a]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,ve[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function F(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ie),j(t));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=pe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=be(r.start,t.width,4),c=be(n.start,t.width,4);r.start<=o+1&&s===c&&be(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(s.UNPACK_ROW_LENGTH),c=l.getParameter(s.UNPACK_SKIP_PIXELS),u=l.getParameter(s.UNPACK_SKIP_ROWS);l.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;l.pixelStorei(s.UNPACK_SKIP_PIXELS,u),l.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(s.UNPACK_ROW_LENGTH,o),l.pixelStorei(s.UNPACK_SKIP_PIXELS,c),l.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function Se(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=F(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){if(l.activeTexture(s.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=ot.getPrimaries(ot.workingColorSpace),n=t.colorSpace===``?null:ot.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment);let c=E(t.image,!1,d.maxTextureSize);c=R(t,c);let u=f.convert(t.format,t.colorSpace),p=f.convert(t.type),m=k(t.internalFormat,u,p,t.normalized,t.colorSpace,t.isVideoTexture);ye(r,t);let h,g=t.mipmaps,v=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(t,c);if(t.isDepthTexture)m=te(t.format===_,t.type),b&&(v?l.texStorage2D(s.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(t.isDataTexture){if(g.length>0){v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data);t.generateMipmaps=!1}else v?(b&&l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height),x&&xe(t,c,u,p)):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){v&&b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(u!==null){if(v){if(x){if(t.layerUpdates.size>0){let n=pm(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,u,t)}}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,h.data,0,0)}else N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,u,p,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data):u===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(v){if(b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(t.layerUpdates.size>0){let e=pm(c.width,c.height,t.format,t.type);for(let n of t.layerUpdates){let t=c.data.subarray(n*e/c.data.BYTES_PER_ELEMENT,(n+1)*e/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,c.width,c.height,1,u,p,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(t.isData3DTexture)v?(b&&l.texStorage3D(s.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(s.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(t.isFramebufferTexture){if(b){if(v)l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height);else{let e=c.width,t=c.height;for(let n=0;n<S;n++)l.texImage2D(s.TEXTURE_2D,n,m,e,t,0,u,p,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof s.texElementSubImage2D==`function`){let n=s.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==n){n.appendChild(c),y.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(b||e.__width!==i||e.__height!==a)&&(l.texImage2D(s.TEXTURE_2D,0,s.RGBA8,i,a,0,s.RGBA,s.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,c,{width:i,height:a}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&b){let e=rt(g[0]);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,u,p,h):l.texImage2D(s.TEXTURE_2D,e,m,u,p,h);t.generateMipmaps=!1}else if(v){if(b){let e=rt(c);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}x&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(s.TEXTURE_2D,0,m,u,p,c);D(t)&&t.mipmapsAutoUpdate===!0&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n){if(t.image.length!==6)return;let r=F(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=ot.getPrimaries(ot.workingColorSpace),o=t.colorSpace===``?null:ot.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=R(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),v=f.convert(t.type),y=k(t.internalFormat,g,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=A(t,h),w;if(ye(s.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=te(t.format===_,t.type),x){if(b)l.texStorage2D(s.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,g,v,null)}}else if(u){b&&x&&l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,v,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,g,v,r.data):g===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=rt(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,v,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,g,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,v,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,g,v,n.data)}}else{b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,v,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,g,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,v,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,g,v,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&O(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function we(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=k(n.internalFormat,o,c,n.normalized,n.colorSpace),p=u.get(t),h=u.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),nt(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,h.__webglTexture,0,tt(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,h.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;nt(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt(t),a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,tt(t),a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=k(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt(t),c,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,tt(t),c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=u.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?he(t.depthTexture,0):me(t.depthTexture,0);let o=i.__webglTexture,c=tt(t),d=r?s.TEXTURE_CUBE_MAP_POSITIVE_X+n:s.TEXTURE_2D,f=t.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else if(t.depthTexture.format===1027)nt(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ee(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ee(t.__webglFramebuffer[0],e,0):Ee(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),Te(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),Te(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}l.bindFramebuffer(s.FRAMEBUFFER,null)}let L=[];function tt(e){return Math.min(d.maxSamples,e.samples)}function nt(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function R(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ot.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&N(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=fe;return e>=d.maxTextures&&N(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),fe+=1,e},this.resetTextureUnits=function(){fe=0},this.getTextureUnits=function(){return fe},this.setTextureUnits=function(e){fe=e},this.setTexture2D=me,this.setTexture2DArray=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Se(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Se(n,e,t):l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)},this.setTextureCube=he,this.rebindTextures=function(e,t,n){let r=u.get(e);t!==void 0&&we(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&et(e)},this.setupRenderTarget=function(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,ae),j(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),p.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=k(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=tt(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),Te(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),ye(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)we(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else we(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?O(s.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),ye(o,r),we(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),ye(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)we(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else we(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);D(t)?O(i):t.mipmaps.length>0&&s.texParameteri(i,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}e.depthBuffer&&et(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),O(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),h===!0&&(L.length=0,L.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&L.push(a),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,L))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&h){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):M(t))}S.clear(),y.clear()}}function dv(e,t){return{convert:function(n,r=``){let i,a=ot.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,mv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cd({vertexShader:fv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new sd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hv=class extends me{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new mv,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new I,ee=null,k=null,te=new _p;te.viewport=new gt;let ne=new _p;ne.viewport=new gt;let A=[te,ne],j=new Tp,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new En,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new En,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new En,E[e]=t),t.getHandSpace()};function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}re=null,ie=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,p=null,f=null,r=null,T=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?v:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),C.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?_:g,a=C.stencil?m:l);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new _t(p.textureWidth,p.textureHeight,{format:h,type:s,depthTexture:new dc(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new _t(v.framebufferWidth,v.framebufferHeight,{format:h,type:s,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ve*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(p!==null||v!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(e){return S[e]};let le=null,ue=new hm;ue.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=A[n];o===void 0&&(o=new _p,o.layers.enable(n),o.viewport=new gt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new pc,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},gv=new bt,_v=new R;_v.set(-1,0,0,0,1,0,0,0,1);function vv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_v),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function yv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?N(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):N(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xv=null;function Sv(){return xv===null&&(xv=new es(bv,16,16,b,d),xv.name=`DFG_LUT`,xv.minFilter=a,xv.magFilter=a,xv.wrapS=t,xv.wrapT=t,xv.generateMipmaps=!1,xv.needsUpdate=!0),xv}var Cv=class{constructor(e={}){let{canvas:t=se(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:b=!1,outputBufferType:C=s}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=a;let T=C,E=new Set([S,x,y]),D=new Set([s,l,c,m,f,p]),O=new Uint32Array(4),ee=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},ne=null,A=null,j=[],re=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,ce=null,ue=null,de=null,pe=null;this._outputColorSpace=k;let me=0,he=0,ge=null,_e=-1,ve=null,ye=new gt,F=new gt,be=null,xe=new V(0),Se=0,Ce=t.width,we=t.height,Te=1,Ee=null,I=null,et=new gt(0,0,Ce,we),tt=new gt(0,0,Ce,we),nt=!1,R=new ps,rt=new hs,it=!1,at=!1,st=new bt,ct=new L,lt=new gt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return ge===null?Te:1}let z=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,B,vt,yt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn;try{let e={alpha:!0,depth:r,stencil:i,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hn,!1),t.addEventListener(`webglcontextrestored`,gn,!1),t.addEventListener(`webglcontextcreationerror`,_n,!1),z===null){let t=`webgl2`;if((z=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pn()}catch(e){throw t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),P(`WebGLRenderer: `+e.message),e}function pn(){mt=new wh(z),mt.init(),un=new dv(z,mt),ht=new lh(z,mt,e,un),B=new lv(z,mt),ht.reversedDepthBuffer&&b&&B.buffers.depth.setReversed(!0),ue=z.createFramebuffer(),de=z.createFramebuffer(),pe=z.createFramebuffer(),vt=new eg(z),yt=new g0,xt=new uv(z,mt,B,yt,ht,un,vt),St=new Ch(M),Ct=new gm(z),dn=new sh(z,Ct),wt=new Th(z,Ct,vt,dn),Tt=new ng(z,wt,Ct,dn,vt),sn=new tg(z,ht,xt),rn=new uh(yt),Et=new h0(M,St,mt,ht,dn,rn),en=new vv(M,yt),tn=new b0,nn=new ev(mt),on=new oh(M,St,B,Tt,w,h),an=new cv(M,Tt,ht),fn=new yv(z,vt,ht,B),cn=new ch(z,mt,vt),ln=new Eh(z,mt,vt),vt.programs=Et.programs,M.capabilities=ht,M.extensions=mt,M.properties=yt,M.renderLists=tn,M.shadowMap=an,M.state=B,M.info=vt}T!==1009&&(ae=new ig(T,t.width,t.height,u,r,i));let mn=new hv(M,z);this.xr=mn,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(e){e!==void 0&&e!==Te&&(Te=e,this.setSize(Ce,we,!1))},this.getSize=function(e){return e.set(Ce,we)},this.setSize=function(e,n,r=!0){mn.isPresenting?N(`WebGLRenderer: Can't change size while VR device is presenting.`):(Ce=e,we=n,t.width=Math.floor(e*Te),t.height=Math.floor(n*Te),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Ce*Te,we*Te).floor()},this.setDrawingBufferSize=function(e,n,r){Ce=e,we=n,Te=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){N(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ye)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),B.viewport(ye.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),B.scissor(F.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){B.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Ee=e},this.setTransparentSort=function(e){I=e},this.getClearColor=function(e){return e.copy(on.getClearColor())},this.setClearColor=function(){on.setClearColor(...arguments)},this.getClearAlpha=function(){return on.getClearAlpha()},this.setClearAlpha=function(){on.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ge!==null){let t=ge.texture.format;e=E.has(t)}if(e){let e=ge.texture.type,t=D.has(e),n=on.getClearColor(),r=on.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,z.clearBufferuiv(z.COLOR,0,O)):(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,z.clearBufferiv(z.COLOR,0,ee))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hn,!1),t.removeEventListener(`webglcontextrestored`,gn,!1),t.removeEventListener(`webglcontextcreationerror`,_n,!1),ae!==null&&ae.dispose(),on.dispose(),tn.dispose(),nn.dispose(),xt.dispose(),yt.dispose(),St.dispose(),Tt.dispose(),wt.dispose(),dn.dispose(),fn.dispose(),Et.dispose(),mn.dispose(),mn.removeEventListener(`sessionstart`,xn),mn.removeEventListener(`sessionend`,Sn),Cn.stop()};function hn(e){e.preventDefault(),le(`WebGLRenderer: Context Lost.`),oe=!0}function gn(){le(`WebGLRenderer: Context Restored.`),oe=!1;let e=vt.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;pn(),vt.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function _n(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=yt.get(e).programs;t!==void 0&&(t.forEach(function(e){Et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Et.releaseShaderCache(e)})(e),yt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=sr(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=wt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dn.setup(i,r,s,n,c);let h,g=cn;if(c!==null&&(h=Ct.get(c),(g=ln).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ft()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ft()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ct.get(c).bytesPerElement:1,o=yt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yn(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),it===!0&&rn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=nn.get(n),A.init(t),re.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),at=this.localClippingEnabled,(it=rn.init(this.clippingPlanes,at))===!0&&rn.setGlobalState(this.clippingPlanes,t),ce!==null&&an.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),A=re.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=yt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function xn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new hm;Cn.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){bn=e,mn.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},mn.addEventListener(`sessionstart`,xn),mn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;ce!==null&&ce.renderStart(e,t);let n=mn.enabled===!0&&mn.isPresenting===!0,r=ae!==null&&(ge===null||n)&&ae.begin(M,ge);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mn.enabled===!0&&mn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(mn.cameraAutoUpdate===!0&&mn.updateCamera(t),t=mn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,ge),A=nn.get(e,re.length),A.init(t),A.state.textureUnits=xt.getTextureUnits(),re.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):R.setFromProjectionMatrix(st,ie,t.reversedDepth),at=this.localClippingEnabled,it=rn.init(this.clippingPlanes,at),ne=tn.get(e,j.length),ne.init(),j.push(ne),this.info.render.frame++,mn.enabled===!0&&mn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,M.sortObjects)}wn(e,t,0,M.sortObjects),ne.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),M.sortObjects===!0&&ne.sort(Ee,I),(dt=mn.enabled===!1||mn.isPresenting===!1||mn.hasDepthSensing()===!1)&&on.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&rn.beginShadows();let i=A.state.shadowsArray;if(an.render(i,e,t),it===!0&&rn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)En(n,r,e,i[t]);dt&&on.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(ne,e,n,n.viewport)}}else r.length>0&&En(n,r,e,t),dt&&on.render(e),Tn(ne,e,t)}ge!==null&&he===0&&(xt.updateMultisampleRenderTarget(ge),xt.updateRenderTargetMipmap(ge)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),dn.resetDefaultState(),_e=-1,ve=null,re.pop(),re.length>0?(A=re[re.length-1],xt.setTextureUnits(A.state.textureUnits),it===!0&&rn.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,j.pop(),ne=j.length>0?j[j.length-1]:null,ce!==null&&ce.renderEnd()};function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:R;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Tt.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:R;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,lt.z,s,t)}}else a.visible&&ne.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),it===!0&&rn.setGlobalState(M.clippingPlanes,n),r&&B.viewport(ye.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function En(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new _t(1,1,{generateMipmaps:!0,type:e?d:s,minFilter:o,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],c=r.viewport||ye;a.setSize(c.z*M.transmissionResolutionScale,c.w*M.transmissionResolutionScale);let l=M.getRenderTarget(),u=M.getActiveCubeFace(),f=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(xe),(Se=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),dt&&on.render(n);let p=M.toneMapping;M.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),it===!0&&rn.setGlobalState(M.clippingPlanes,r),er(e,n,r),xt.updateMultisampleRenderTarget(a),xt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xt.updateMultisampleRenderTarget(a),xt.updateRenderTargetMipmap(a))}M.setRenderTarget(l,u,f),M.setClearColor(xe,Se),m!==void 0&&(r.viewport=m),M.toneMapping=p}function er(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function nr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=ut);let r=yt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Et.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=St.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=Et.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,M),d=Et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rn.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e,t,n,r,i){let a=yt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=yt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e,t,n,r,i){t.isScene!==!0&&(t=ut),xt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ge===null?M.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ot.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=St.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=yt.get(r),y=A.state.lights;if(it===!0&&(at===!0||e!==ve)){let t=e===ve&&r.id===_e;rn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rn.numPlanes||v.numIntersection!==rn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===nr(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ir(r,t,i,s,h):rr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(B.useProgram(S.program)&&(T=w=C=!0),r.id!==_e&&(_e=r.id,w=!0),C||ve!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ve!==e&&(ve=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,xt),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,xt),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,xt),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,xt)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,xt))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,xt),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,xt),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,xt));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&sn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Sv()),w){if(E.setValue(z,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&cr(D,T),a&&r.fog===!0&&en.refreshFogUniforms(D,a),en.refreshMaterialUniforms(D,r,Te,we,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=te,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}p1.upload(z,ar(v),D,xt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p1.upload(z,ar(v),D,xt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,S),fn.bind(n,S)}}return S}function cr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return me},this.getActiveMipmapLevel=function(){return he},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(e,t,n){let r=yt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),yt.get(e.texture).__webglTexture=t,yt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=yt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ge=e,me=t,he=n;let r=null,i=!1,a=!1;if(e){let o=yt.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ye.copy(e.viewport),F.copy(e.scissor),be=e.scissorTest,B.viewport(ye),B.scissor(F),B.setScissorTest(be),_e=-1;return}if(o.__webglFramebuffer===void 0)xt.setupRenderTarget(e);else if(o.__hasExternalTextures)xt.rebindTextures(e,yt.get(e.texture).__webglTexture,yt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&yt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);xt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=yt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xt.useMultisampledRTT(e)===!1?yt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ye.copy(e.viewport),F.copy(e.scissor),be=e.scissorTest}else ye.copy(et).multiplyScalar(Te).round(),F.copy(tt).multiplyScalar(Te).round(),be=nt;if(n!==0&&(r=ue),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ye),B.scissor(F),B.setScissorTest(be),i){let r=yt.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=yt.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=yt.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}_e=-1};function lr(e){let t=yt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=yt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=lr(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=yt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=lr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,un.convert(u),un.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await fe(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xt.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(xt.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xt.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(xt.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=yt.get(e),r=yt.get(t),h=yt.get(n.__renderTarget),g=yt.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||yt.has(e)){let n=yt.get(e),r=yt.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,de),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,pe);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){yt.get(e).__webglFramebuffer===void 0&&xt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xt.setTextureCube(e,0):e.isData3DTexture?xt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xt.setTexture2DArray(e,0):xt.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){me=0,he=0,ge=null,B.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ie}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}},wv=`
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
  if(st<4.5) return hex(90.,184.,255.);
  return hex(154.,90.,255.);}
`,Tv=[{name:`Çayır`,color:`#8fce5a`},{name:`Çöl`,color:`#f2bd62`},{name:`Bataklık`,color:`#58a89a`},{name:`Buzul`,color:`#a9dcf5`},{name:`Kızıl Orman`,color:`#ee8a45`,heal:1,gift:`Kızıl Orman’da her tur 1 can iyileşir.`},{name:`Kül Vadisi`,color:`#ff7a3c`,atk:1,gift:`Kül Vadisi’nde +1 saldırı alır.`}],Ev=(e,t)=>e===6?[0,1,4,5,2,3][t]:t,ey={gece:{n:1,color:`#a08bff`},nobet:{n:2,color:`#ff6a3a`},cs2:{n:3,color:`#ffc83d`},uyku:{n:4,color:`#5ab8ff`},mor:{n:5,color:`#9a5aff`}},ty=[{id:`arhan`,photo:`friends/arhan.webp`,frame:.72,name:`Arhan`,title:`Çelik Beden`,color:`#ff8a1f`,joke:`BAAASSS ULAN BAASS!`,biome:0,cost:6,atk:2,hp:6,look:{skin:`#b97a50`,shirt:`#b97a50`,hair:`band`,hairColor:`#e8283c`,eye:`#ffb03a`,mood:`grin`,coat:`none`,trim:`#e8283c`,pants:`#2a2230`,glove:`#e8283c`,prop:`barbell`,build:1.32},power:{kind:`skill`,act:`pump`,amount:1,cost:2,name:`Protein Tozu`,text:`Protein tozunu tek seferde diker, kalıcı +1 saldırı kazanır.`},trait:`Turda iki kere vurur, kart devirince +1 saldırı alır. Hasan’la aynı yolda ikisi de 1 az hasar alır.`,strikes:2,rage:1,bond:`hasan`},{id:`hasan`,photo:`friends/hasan.webp`,frame:.86,name:`Hasan`,title:`Kitapta mı Pastaymış`,color:`#ff5fb0`,joke:`İlk sınavı 48. Hocaya da aynı espriyi yaptı.`,biome:0,cost:4,atk:2,hp:5,look:{skin:`#f0c4a4`,shirt:`#4a1734`,hair:`swept`,hairColor:`#331a20`,eye:`#ff7ac8`,mood:`grin`,coat:`jacket`,coatColor:`#b83a7c`,trim:`#ffd23d`,prop:`cake`},power:{kind:`stand`,act:`barrage`,amount:4,turns:2,cost:3,name:`Arhan`,as:`arhan`,text:`LoL RP’si karşılığında Arhan’ı çağırır. Arhan 4 hasar vurur, artanı arkaya geçer.`,color:`#ff9d2e`},trait:`Konunca karşısındaki gülmekten 1 tur vuramaz. İlk ölümünde sınıfta kalır, ele döner. Arhan’la aynı yolda 1 az hasar alır.`,greet:!0,repeats:!0,bond:`arhan`},{id:`emre`,photo:`friends/emre.webp`,frame:.86,name:`Emre`,title:`Alkolün Hükümdarı`,color:`#8f6bff`,joke:`Haftaya sınavı var ama hâlâ dışarıda ayyaş ayyaş geziyor.`,biome:3,cost:4,atk:2,hp:6,look:{skin:`#f0cdb0`,shirt:`#15102a`,hair:`curtain`,hairColor:`#2a1d5c`,eye:`#a98bff`,mood:`smirk`,coat:`long`,coatColor:`#2b2160`,trim:`#a98bff`,prop:`bottle`},power:{kind:`domain`,style:`gece`,scope:`map`,turns:2,cost:4,name:`Bitmeyen Gece`,text:`Gözünü açamayacak kadar içer, şafak sökene kadar sokakta millete saldırır. Kartların +1, rakibinkiler −1 saldırı.`,allyAtk:1,foeAtk:-1},trait:`Konduğu tur saldırır. Eray’la aynı yolda kavga: +2 saldırı, her tur −1 can.`,haste:!0,rival:`eray`,brawl:1},{id:`eray`,photo:`friends/eray.webp`,frame:.86,name:`Eray`,title:`Nöbetçi Amiri`,color:`#dcc383`,joke:`Nöbet listesini o yazar. Kendi adı hiç çıkmaz.`,biome:2,cost:4,atk:2,hp:6,look:{skin:`#e3ac84`,shirt:`#2f3a22`,hair:`beret`,hairColor:`#7a1a24`,eye:`#ffb03a`,mood:`flat`,coat:`jacket`,coatColor:`#4f5e34`,trim:`#c9a552`,pants:`#3a4628`,prop:`clipboard`,build:1.1},power:{kind:`domain`,style:`nobet`,scope:`map`,turns:2,cost:5,name:`Gece İçtiması`,text:`Nöbet listesine bütün rakip takımı yazar, kendini yine yazmaz. Yazılanlar her turunun sonunda 2 hasar alır.`,pulse:2},trait:`Devrilince karşısındakine 3 hasar verir. Emre’yle aynı yolda kavga: +2 saldırı, her tur −1 can.`,parting:3,rival:`emre`,brawl:1},{id:`serhat`,photo:`friends/serhat.webp`,frame:.86,name:`Serhat`,title:`Counter Strike Fedaisi`,color:`#ffc21a`,joke:`CS2 için YKS’yi silen adam.`,biome:1,cost:3,atk:4,hp:3,look:{skin:`#d49a70`,shirt:`#2a2f22`,hair:`hood`,hairColor:`#4d5a34`,eye:`#ffd23d`,mood:`grin`,coat:`jacket`,coatColor:`#4d5a34`,trim:`#ffc21a`,prop:`crate`},power:{kind:`domain`,style:`cs2`,scope:`lane`,turns:3,cost:2,name:`Kafadan Vuruş`,text:`İnternet kafede daha güçlü monitöre geçer, artık headshot atar. Buradaki kartların yarı ihtimalle 2x hasar vurur.`,gamble:!0},trait:`Öndeyken kime vuracağını seçer. Arda Baz’la aynı yolda +2 saldırı.`,aims:!0,rival:`ardabaz`,feud:`CS mi, LoL mü?`},{id:`kubilay`,photo:`friends/kubilay.webp`,frame:1,name:`Kubilay`,title:`Yapışkan Fırlatıcı`,color:`#4aa8ff`,joke:`Kadınlardan korkuyor.`,biome:2,cost:3,atk:1,hp:7,look:{skin:`#f3d5ba`,shirt:`#1b2550`,hair:`curtain`,hairColor:`#16204a`,eye:`#7fd0ff`,mood:`flat`,coat:`cape`,coatColor:`#2f56a8`,trim:`#dfeaff`,sleeve:`#1b2550`,prop:`phone`},power:{kind:`domain`,style:`uyku`,scope:`lane`,turns:2,cost:3,name:`Derin Uyku`,text:`Discord’da kamera açıp uyur. Bu koridordaki rakip kartlar da dalıp gider, saldıramaz.`,sleep:!0},trait:`Her vuruştan 1 az hasar alır.`,armor:1},{id:`emir`,away:!0,name:`Emir`,title:`Kadın Mühendisi`,color:`#ffd93d`,joke:`Her devreyi çözer, bir kadınla iki cümle kuramaz.`,biome:3,cost:4,atk:2,hp:5,look:{skin:`#ecc09a`,shirt:`#2a1c14`,hair:`swept`,hairColor:`#3a2616`,eye:`#ffe14d`,mood:`smirk`,coat:`long`,coatColor:`#f1ead8`,trim:`#d9a520`,prop:`plug`},power:{kind:`stand`,act:`charge`,amount:3,turns:2,cost:1,name:`Jeneratör`,text:`Sana hemen 3 enerji verir.`,color:`#ffe14d`,crest:`bolt`}},{id:`ardabaz`,photo:`friends/ardabaz.webp`,frame:.86,name:`Arda Baz`,title:`LoL Canavarı`,color:`#6fd14a`,joke:`LoL’e laf ettirmez. Akif’le kavgası hiç bitmez.`,biome:0,cost:3,atk:1,hp:6,look:{skin:`#d8a478`,shirt:`#2c3a16`,hair:`fedora`,hairColor:`#b98a3c`,eye:`#c8f24a`,mood:`flat`,coat:`jacket`,coatColor:`#4c6a1e`,trim:`#ffd34d`,prop:`scythe`},power:{kind:`stand`,act:`guard`,amount:4,turns:2,cost:2,name:`Nexus Savunması`,text:`Bayıla bayıla LoL oynar, lose streak’e girer. Buradaki kartlarına 4 kalkan verir.`,color:`#7dff6a`},trait:`Akif ya da Serhat’la aynı yolda laf atışır: +2 saldırı. Samet’le aynı yolda ikisi de 1 az hasar alır.`,rival:[`akif`,`serhat`],bond:`samet`},{id:`samet`,photo:`friends/samet.webp`,frame:.9,name:`Samet`,title:`Yemeksepeti Canavarı`,color:`#a6d62e`,joke:`Hunharca yemek yer.`,biome:2,cost:1,atk:1,hp:3,look:{skin:`#e8b890`,shirt:`#22181a`,hair:`swept`,hairColor:`#5c4424`,eye:`#c8f24a`,mood:`grin`,coat:`jacket`,coatColor:`#5a7a1e`,trim:`#ff7a2e`,prop:`fork`,build:.86},power:{kind:`skill`,act:`drain`,amount:1,cost:1,name:`Bir Tane Alayım`,text:`Karnı acıkır, gözünü rakibin enerjisine diker. Rakip sonraki turuna 1 enerji eksik başlar.`},trait:`Tur başında 1 can iyileşir. Arda Baz’la aynı yolda ikisi de 1 az hasar alır.`,regen:1,bond:`ardabaz`},{id:`cekmen`,photo:`friends/cekmen.webp`,frame:.86,name:`Çekmen`,title:`Kumarbaz`,color:`#ff7a2e`,joke:`Yazın kazandığını kışın kumarda yer.`,biome:1,cost:2,atk:2,hp:3,look:{skin:`#c98d62`,shirt:`#f6f3fb`,hair:`flame`,hairColor:`#2a1a12`,eye:`#ff9a4d`,mood:`smirk`,coat:`jacket`,coatColor:`#1c1826`,trim:`#ff7a2e`,prop:`tray`},power:{kind:`skill`,act:`coupon`,amount:2,cost:1,name:`Kumar`,text:`Tüm mal varlığını yasadışı kumar sitelerine yatırır. Yarı ihtimalle 2 kart çeker, yatarsa 1 can kaybedersin.`},trait:`Tur başı yarı ihtimalle +1 enerji.`,wage:.5},{id:`akif`,photo:`friends/akif.webp`,frame:.86,name:`Akif`,title:`Namussuz Satıcı`,color:`#9fb4d8`,joke:`5 dakika uğrar. Alman arkadaşları yazınca uçarak onların yanına gider.`,biome:3,cost:4,atk:5,hp:8,look:{skin:`#e2ab84`,shirt:`#1b2233`,hair:`band`,hairColor:`#ffce1f`,eye:`#cfe2ff`,mood:`grin`,coat:`jacket`,coatColor:`#3a4660`,trim:`#ffce1f`,prop:`banner`,build:1.42},trait:`Akif’in canı sıkılır: yarı ihtimalle satış koyar, o tur saldırmaz. Arda Baz’la aynı yoldaysa +2 saldırı.`,flaky:.5,rival:`ardabaz`},{id:`durukan`,photo:`friends/durukan.webp`,frame:.86,name:`Durukan`,title:`Kalın Ses`,color:`#ff4a4a`,joke:`Kız arayınca sesi iki oktav iner.`,biome:1,cost:4,atk:3,hp:5,look:{skin:`#dfae88`,shirt:`#17151c`,hair:`swept`,hairColor:`#2e211a`,eye:`#ff6a5a`,mood:`flat`,coat:`none`,trim:`#ff4a4a`,prop:`phone`,build:1.3},power:{kind:`skill`,act:`roar`,amount:2,cost:4,name:`Ses Kasma`,text:`Sesini kasıp en kalın tonuyla konuşur. Rakibin bütün kartları 2 hasar alır.`},trait:`Sesi kalkandan geçer.`,pierce:!0}],ny=ty.filter(e=>!e.away),ry=[{id:`kopya`,type:`event`,act:`draw`,amount:2,cost:2,color:`#ffd93d`,name:`Sınav Kopyası`,title:`Hasan'ın Son Umudu`,text:`2 kart çekersin.`,joke:`Kopyayla girdi, yine 48 aldı. Yanlış dersin kopyasıymış.`},{id:`durum`,type:`event`,act:`heal`,amount:3,cost:2,color:`#ff8a3a`,name:`Gece Dürümü`,title:`Samet'in Gözü Sende`,text:`Bütün kartların 3 can iyileşir.`,joke:`Yarısını Samet yedi.`},{id:`kesinti`,type:`event`,act:`blackout`,draws:1,cost:2,color:`#8a7cff`,name:`Şalter Attı`,title:`Karanlıkta Kaldın`,text:`Rakibin açık bütün alanları kapanır. 1 kart çekersin.`,joke:`Faturayı kim ödeyecekti?`},{id:`siber`,type:`event`,act:`freeze`,cost:3,color:`#4fd6ff`,name:`Siber Saldırı`,title:`Ping 999`,text:`Rakibin kartları 1 tur donar: vuramaz, kayamaz, yetenek kullanamaz. Üst üste donmazlar.`,joke:`LoL gitti, CS2 gitti, Bannerlord gitti.`},{id:`burs`,type:`event`,act:`energy`,amount:2,cost:0,color:`#f2c14e`,name:`KYK Bursu`,title:`Hesaba Yattı`,text:`Bu tur 2 fazla enerjin olur.`,joke:`Sabah yattı, akşama bitti.`},{id:`butunleme`,type:`event`,act:`revive`,cost:1,color:`#ff7a3a`,name:`Bütünleme`,title:`Son Bir Şans`,text:`En son devrilen kartın eline geri döner.`,joke:`Hasan bu kartı her yaz oynuyor.`},{id:`degis`,type:`event`,act:`swap`,draws:1,cost:1,color:`#5fb8ff`,name:`Yer Değiştir`,title:`Hoca Öyle Dedi`,text:`Rakibin iki kartını seç, yer değiştirsinler. 1 kart çekersin.`,joke:`Yan yana oturunca kopya çekiyorlardı.`},{id:`atildi`,type:`event`,act:`kick`,cost:3,color:`#ff5a6a`,name:`Kanaldan At`,title:`Admin Yetkisi`,text:`Rakibin bir kartını seç, eline geri döner.`,joke:`Sebep yazmadılar. Davet linkinin de süresi dolmuş.`},{id:`mikrofon`,type:`event`,act:`mute`,draws:1,cost:2,color:`#c9d2e4`,name:`Mikrofonu Kapat`,title:`Durukan'ın Kâbusu`,text:`Rakibin bir kartını seç: açık alanı kapanır, yeteneğini bir daha kullanamaz. 1 kart çekersin.`,joke:`Beş dakika boşuna konuştu.`},{id:`nitro`,type:`event`,act:`gift`,amount:2,guard:3,cost:2,color:`#ff73e8`,name:`Nitro Hediyesi`,title:`Bedava Dediler`,text:`Bir kartını seç: +2 saldırı ve 3 kalkan kazanır.`,joke:`Linke tıkladı, hesabı çalındı.`},{id:`cs`,type:`place`,atkUp:2,draws:1,cost:2,color:`#ffb52e`,name:`CS Turnuvası`,title:`Dört Kişiyiz, Gel`,text:`Bu yoldaki kartların +2 saldırı kazanır. Kurunca 1 kart çekersin.`,joke:`Akif gelecekti, satış koydu.`},{id:`kafe`,type:`place`,energy:1,draws:1,cost:1,color:`#ff5fd0`,name:`İnternet Kafe`,title:`Serhat'ın İkinci Evi`,text:`Her turuna 1 fazla enerjiyle başlarsın. Kurunca 1 kart çekersin.`,joke:`Süre bitti, Serhat kalkmıyor.`},{id:`ev`,type:`place`,guard:3,draws:1,cost:2,color:`#ffb36b`,name:`Öğrenci Evi`,title:`Arhan ile Hasan'ın Evi`,text:`Tur başında bu yoldaki kartlarının kalkanı 3'e tamamlanır. Kurunca 1 kart çekersin.`,joke:`Dolapta protein tozu ve pasta var.`}];for(let e of ry)e.photo=`destek/${e.id}.webp`;var iy=e=>e.split(`+`)[0],ay=Object.fromEntries([...ty,...ry].map(e=>[e.id,e])),oy=[{name:`Gece Nöbeti`,text:`Alan açar, rakibi yavaş yavaş eritir.`,cards:[`emre`,`eray`,`kubilay`,`serhat`,`ardabaz`,`durukan`,`kafe`,`siber`,`durum`,`atildi`]},{name:`LoL Evi`,text:`Dayanıklıdır. Arkadaşlar aynı yolda güçlenir.`,cards:[`hasan`,`arhan`,`ardabaz`,`samet`,`kubilay`,`emre`,`serhat`,`cs`,`nitro`,`ev`]},{name:`Son Param`,text:`Ucuz kartlar, bol kart çekme, biraz kumar.`,cards:[`serhat`,`samet`,`cekmen`,`akif`,`eray`,`hasan`,`durum`,`cs`,`atildi`,`kopya`]}],sy=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},cy=new vp(-1,1,1,-1,0,1),ly=new class extends ta{constructor(){super(),this.setAttribute(`position`,new H([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new H([0,2,0,0,2,0],2))}},uy=class{constructor(e){this._mesh=new U(ly,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},dy={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},fy={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},py=class e extends sy{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new I(256,256):new I(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _t(i,a,{type:d,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new _t(i,a,{type:d,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new _t(i,a,{type:d,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=fy;this.highPassUniforms=bd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cd({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new I(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bd.clone(dy.uniforms),this.blendMaterial=new Cd({uniforms:this.copyUniforms,vertexShader:dy.vertexShader,fragmentShader:dy.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new oo,this._fsQuad=new uy(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new I(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Cd({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new I(.5,.5)},direction:{value:new I(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}};py.BlurDirectionX=new I(1,0),py.BlurDirectionY=new I(0,1);var my={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},hy=class extends sy{constructor(){super(),this.isOutputPass=!0,this.uniforms=bd.clone(my.uniforms),this.material=new wd({name:my.name,uniforms:this.uniforms,vertexShader:my.vertexShader,fragmentShader:my.fragmentShader}),this._fsQuad=new uy(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},gy={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new I(1/1024,1/512)}},vertexShader:`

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

		}`},_y=class extends sy{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Cd?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bd.clone(e.uniforms),this.material=new Cd({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new uy(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},vy=class extends _y{constructor(){super(gy)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};function yy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ta;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=by(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=by(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function by(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?u:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var xy=new Float64Array(1),Sy=new Int32Array(xy.buffer);function Cy(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)xy[0]=u[e+t],n^=Sy[0]^Sy[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,wy(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>wy(e,y,b));return x.setIndex(v>65535?new mi(_.buffer,1):new pi(_,1)),x}function wy(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var Ty=new L;function Ey(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Ty.copy(t),Ty[r]=0,Ty.normalize();let l=.5*o/(o+s),u=1-Ty.angleTo(e)/c;return Math.sign(Ty[n])===1?u*l:s/(o+s)+l+l*(1-u)}var e2=class e extends mc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Ey(m,c,`z`,`y`,i,n),f[a+1]=1-Ey(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Ey(m,c,`z`,`y`,i,n),f[a+1]=1-Ey(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Ey(m,c,`x`,`z`,i,e),f[a+1]=Ey(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Ey(m,c,`x`,`z`,i,e),f[a+1]=1-Ey(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Ey(m,c,`x`,`y`,i,e),f[a+1]=1-Ey(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Ey(m,c,`x`,`y`,i,e),f[a+1]=1-Ey(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},t2=new Set,n2=new Set,r2={t:0,speed:1,world:1},i2=matchMedia(`(prefers-reduced-motion: reduce)`).matches,G={io:e=>e<.5?4*e**3:1-(-2*e+2)**3/2,out:e=>1-(1-e)**3,in:e=>e**3,back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,lin:e=>e},K=(e,t,n=G.io)=>new Promise(r=>t2.add({t:0,sec:e,fn:t,e:n,done:r})),a2=()=>t2.size>0,o2=e=>K(e,()=>{},G.lin);function s2(e){e*=r2.speed;for(let t of t2){t.t+=e;let n=Math.min(1,t.t/t.sec);t.fn(t.e(n)),n===1&&(t2.delete(t),t.done())}r2.t+=e*r2.world;for(let t of n2)t(e,r2.t)}var c2={arhan:{x:49,w:10,hair:15,chin:48,neck:57,sh:52,flow:.35,arms:38},hasan:{x:51,w:19,hair:14,chin:34,neck:41,sh:46,flow:.9},emre:{x:51.5,w:17,hair:7,chin:30,neck:37,sh:45,flow:.3},eray:{x:51,w:23,hair:0,chin:40,neck:45,sh:50,flow:0},serhat:{x:50,w:22,hair:16,chin:40,neck:48,sh:52,flow:1},kubilay:{x:57,w:28,hair:16,chin:43,neck:50,sh:54,flow:1},ardabaz:{x:52,w:21,hair:11,chin:34,neck:42,sh:48,flow:.8},samet:{x:40,w:26,hair:18,chin:41,neck:46,sh:48,flow:1,px:54},cekmen:{x:50,w:21,hair:9,chin:36,neck:43,sh:49,flow:.35},akif:{x:53,w:18,hair:11,chin:31,neck:39,sh:45,flow:.6},durukan:{x:53,w:15,hair:9,chin:35,neck:39,sh:45,flow:.45,arms:40},"durukan-gala":{x:49,w:10,hair:11,chin:32,neck:38,sh:42,flow:.35,arms:46}},l2=e=>c2[e]??c2[e.split(`-`)[0]]??c2.akif,u2=`
uniform vec4 uHead,uTurn,uBody,uLay;uniform vec3 uHair,uNeck;uniform vec2 uArms;
// uHead: baş ortası ve yarıçapları. uNeck: dönme noktası ve boynun dibi. uHair: saçın başladığı yer, tepe, savrulma. uLay: omuz yüksekliği, boy, çene, uyku
void live(inout vec3 p){
  vec3 o=p;
  float inHead=smoothstep(uNeck.z,uLay.z,o.y)*smoothstep(2.3,1.2,abs(o.x-uHead.x)/uHead.z);
  vec2 q=(o.xy-uHead.xy)/uHead.zw;
  // baş bir yumurta gibi döner: yüzün ortası kenarlarından çok kayar
  float bulge=sqrt(max(1.-dot(q,q)*.8,0.));
  p.x+=(sin(uTurn.x)*bulge-(1.-cos(uTurn.x))*q.x)*uHead.z*inHead;
  p.y+=(sin(uTurn.y)*bulge-(1.-cos(uTurn.y))*q.y)*uHead.w*inHead;
  // saç başı geriden izler, uçlar daha çok
  float up=clamp((o.y-uHair.x)/max(uHair.y-uHair.x,.001),0.,1.);
  float lock=.65+.35*sin(o.x*23.+uTurn.w*9.);
  p.x+=uTurn.w*up*up*uHair.z*uHead.z*lock*inHead;
  p.y-=abs(uTurn.w)*up*up*uHair.z*uHead.w*.35*inHead;
  // boyundan yana yatma
  float c=cos(uTurn.z),s=sin(uTurn.z);
  vec2 r=p.xy-uNeck.xy;
  p.xy=mix(p.xy,uNeck.xy+vec2(c*r.x+s*r.y,-s*r.x+c*r.y),inHead);
  // nefes: göğüs açılır, omuzlar ve baş yükselir; ayak ucu yerinde durur
  float low=smoothstep(0.,uLay.x,o.y),chest=exp(-pow((o.y-uLay.x*.82)/(uLay.y*.2),2.));
  p.x+=(o.x-uNeck.x)*uBody.x*.016*chest;
  p.y+=uBody.x*.011*uLay.y*low;
  // iki omuz ayrı ayrı; kol omuzla birlikte gelir, yüz yerinde kalır
  float a=(o.x-uNeck.x)/uArms.x,d=(o.y-uArms.y)/uLay.y,near=(d>0.?exp(-d*d*90.):exp(-d*d*11.))*smoothstep(1.,1.5,length(q));
  p.y+=(uBody.y*exp(-pow((min(a,-1.)==a?0.:a+1.)*1.25,2.))+uBody.z*exp(-pow((max(a,1.)==a?0.:a-1.)*1.25,2.)))*near*uLay.y;
  // gövdenin yaslanması
  p.x+=uBody.w*pow(max(o.y,0.)/uLay.y,1.6)*uLay.y;
}
`,d2=new Set,f2={on:!0},p2=(e,t,n,r,i,a)=>{e[t+`v`]=(e[t+`v`]??0)+((n-e[t])*r-(e[t+`v`]??0)*i)*a,e[t]+=e[t+`v`]*a};function m2(e,t,n,r,i,a){let o=l2(e),s=e=>((r+e/100*t)/(t+2*r)-.5)*i,c=e=>(1-(r+e/100*n)/(n+r))*a,l=i/(t+2*r)*t/100,u=c(0),d=c(o.chin),f=c(o.sh),p={uHead:{value:[s(o.x),(u+d)/2,o.w*l,(u-d)/2*1.08]},uNeck:{value:[s(o.px??o.x),c(o.neck),c(o.neck+4)]},uHair:{value:[c(o.hair),u,o.flow]},uArms:{value:[(o.arms??32)*l,o.arms?c(o.sh+4):f]},uTurn:{value:[0,0,0,0]},uBody:{value:[0,0,0,0]},uLay:{value:[f,a,c(o.chin-3),0]},uPain:{value:[0,0]},uGray:{value:0},uTwin:{value:0},uWave:{value:0}},m={yaw:0,pitch:0,roll:0,hair:0,lean:0,puff:0,l:0,r:0},h=Math.random()*9,g=0,_=0,v=0,y=0,b={u:p,id:e,sleep:!1,awake:!1,kick(e,t=1){e===`hit`?(v=1,m.rollv=t*3.9,m.pitchv=1.9,m.leanv=t*1.5,m.yawv=t*2.2,m.hairv=-t*5,m.lv=m.rv=.75):(y=1,m.leanv=t*1.5,m.pitchv=-2.2,m.puffv=9,m.hairv=-t*4,m[t>0?`lv`:`rv`]=.95)},step(e,t){g+=(+!!b.sleep-g)*Math.min(1,e*1.6);let n=Math.sin(t*(1.55-.65*g)+h),r=Math.sin(t*(1.55-.65*g)+h-.45);p2(m,`yaw`,0,26,8,e),p2(m,`pitch`,n*.012-g*.2,40,9,e),p2(m,`roll`,g*.1,34,8,e),p2(m,`lean`,g*.012,46,9,e),p2(m,`puff`,0,60,9,e),p2(m,`l`,n*.007,120,14,e),p2(m,`r`,r*.007,120,14,e);let i=(m.yawv??0)*.55+(m.rollv??0)*.9+(m.leanv??0)*.8;p2(m,`hair`,-Math.max(-.3,Math.min(.3,(i-_)*1.2+i*.14)),62,6.5,e),_=i,v=Math.max(0,v-e*2.4),y=Math.max(0,y-e*2.6);let a=f2.on&&!i2?1:0;p.uTurn.value=[m.yaw*a,m.pitch*a,m.roll*a,m.hair*a],p.uBody.value=[(n*(.8+.6*g)+.8+m.puff)*a,m.l*a,m.r*a,m.lean*a],p.uPain.value=f2.on?[v*v,Math.max(y*y,b.awake?.34+.16*Math.sin(t*2.2+h):0)]:[0,0]}};return d2.add(b),b}var h2=`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.09,.07)*(.35+1.1*dot(diffuseColor.rgb,vec3(.33))),uPain.x*.72)*(1.+uPain.y*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))*.8),uGray);`,g2=e=>d2.delete(e);n2.add((e,t)=>{for(let n of d2)n.step(Math.min(e,.033),t)});var _2=[{name:`Gooner`,at:0},{name:`Kaybedenler Kulübü`,at:880},{name:`48'le Sınıfta Kalan`,at:930},{name:`50'yle Geçen`,at:980},{name:`Kupon Tutturan`,at:1040},{name:`Protein Canavarı`,at:1090},{name:`LoL'den Kurtulan`,at:1140},{name:`Akif'e Satış Koyan`,at:1190},{name:`Oyunu Yazan Adam`,at:1190,one:!0}],v2=[`Ocak`,`Şubat`,`Mart`,`Nisan`,`Mayıs`,`Haziran`,`Temmuz`,`Ağustos`,`Eylül`,`Ekim`,`Kasım`,`Aralık`],y2=[{k:`tas`,name:`Taş`},{k:`celik`,name:`Çelik`},{k:`safir`,name:`Safir`},{k:`ametist`,name:`Ametist`},{k:`tac`,name:`Taç`},{k:`kupa`,name:`Şampiyon`}];function b2(e){if(e===`kupa:0`)return{id:`kupa`,i:2,name:`Turnuva Şampiyonu`,color:`#ffc94d`,ring:5};let[,t,n,r]=/^s(\d\d)(0[1-9]|1[0-2]):(\d)$/.exec(e)??[];if(!t)return null;let i=v2[n-1];return{id:`sezon`,i:+(r>5)+ +(r>7),name:r===`9`?`${i} 20${t} Birincisi`:`${_2[r].name}, ${i} 20${t}`,color:`#ffc94d`,ring:Math.min(4,r>>1),month:i}}function x2(e){let t=e.map(e=>b2(e)?.ring),n=Math.max(-1,...t.filter(e=>e<5));return y2.filter((e,r)=>r===5?t.includes(5):r<=n).map(e=>e.k)}var S2=e=>{let[t,n]=e.split(`-`),r=v2[n-1];return`${r} sezonu, son gün ${new Date(Date.UTC(t,n,0)).getUTCDate()} ${r}`},C2=[{at:60,gold:40},{at:300,gold:150},{at:1e3,gold:300}],w2=Object.fromEntries(Object.entries({arhan:[`Tek Ölçek`,`Baaas Ulan Baas`],hasan:[`Kötü Şakacı`,`Arhan’ı Çağıran`],emre:[`Bir Tek Atan`,`Şafağı Gören`],eray:[`Nöbete Yazılan`,`Kendini Yazmayan`],serhat:[`Eco Round’cu`,`YKS’yi Silen`],kubilay:[`Kamerası Açık`,`Derin Uykuda`],ardabaz:[`Lose Streak’çi`,`Nexus Bekçisi`],samet:[`Karnı Acıkan`,`Dürümü Bölüşmeyen`],cekmen:[`Kuponu Yatan`,`Kasayı Batıran`],akif:[`Piç`,`Satışı Koyan`],durukan:[`Ses Kontrol`,`Sesini Kasan`]}).map(([e,t])=>[e,[...t,ny.find(t=>t.id===e).title]])),T2=e=>C2.filter(t=>e>=t.at).length;function E2(e){let t=b2(`${e}`);if(t)return t;let[n,r]=`${e}`.split(`:`),i=Object.hasOwn(w2,n)&&w2[n][r];return typeof i==`string`?{id:n,i:+r,name:i}:null}var e4=(e,t)=>Object.fromEntries(t.map(t=>[t,e?.[t]]).filter(([,e])=>Number.isFinite(e)&&e>0));function t4(e,t){let n=[];for(let[r,{dmg:i,played:a}]of Object.entries(t)){let t=T2(e[r]??0);if(e[r]=(e[r]??0)+i+a*3,w2[r])for(let i=t;i<T2(e[r]);i++)n.push({id:r,name:w2[r][i],gold:C2[i].gold})}return n}var n4=[{name:`Sıradan`,odds:60,gold:20,price:100,color:`#5b8dff`},{name:`Nadir`,odds:27,gold:50,price:250,color:`#a66bff`},{name:`Destansı`,odds:10,gold:130,price:650,color:`#ff4fa3`},{name:`Efsanevi`,odds:3,gold:300,price:1500,color:`#ffc23d`}],r4={arhan:{kungfu:{name:`Kung Fu Arhan`,tier:3,color:`#ffd36a`,frame:.86},sampiyon:{name:`Şampiyon Arhan`,tier:1,color:`#6f9bff`},nakliye:{name:`Nakliyeci Arhan`,tier:1,color:`#9fc4e8`,frame:.98,mid:.53},smoothie:{name:`Smoothieci Arhan`,tier:0,color:`#9be36a`}},hasan:{motorcu:{name:`Motorcu Hasan`,tier:2,color:`#ff8a3d`},pastaci:{name:`Pastacı Hasan`,tier:0,color:`#ff8fc0`},standup:{name:`Komedyen Hasan`,tier:1,color:`#b45cff`},profesor:{name:`Profesör Hasan`,tier:2,color:`#ff5a5a`}},emre:{ayyas:{name:`Ayyaş Emre`,tier:1,color:`#d06bff`},kasket:{name:`Mafya Emre`,tier:2,color:`#7fb0e8`},maske:{name:`Maskeli Emre`,tier:3,color:`#a98bff`},dj:{name:`DJ Emre`,tier:1,color:`#c05cff`},tatil:{name:`Tatilci Emre`,tier:0,color:`#ff8ac0`}},eray:{cinema:{name:`Absolute Cinema Eray`,tier:3,color:`#e8e8ee`,frame:.92},parasut:{name:`Paraşütçü Eray`,tier:1,color:`#ff8a5a`},bekci:{name:`Bekçi Eray`,tier:0,color:`#ffb84a`},usta:{name:`Sanayi Ustası Eray`,tier:1,color:`#6fa8ff`}},serhat:{fragger:{name:`Top Fragger Serhat`,tier:1,color:`#ff9a3d`},mezun:{name:`YKS Birincisi Serhat`,tier:0,color:`#e05a6a`},ninja:{name:`Ninja Serhat`,tier:2,color:`#9fdcff`},sonsuz:{name:`Sonsuz Serhat`,tier:3,color:`#8f7bff`,power:{style:`mor`}},boksor:{name:`Boksör Serhat`,tier:1,color:`#ff5a4a`}},kubilay:{jumpscare:{name:`Jumpscare Kubilay`,tier:2,color:`#ff4040`},blok:{name:`Roblox Kubilay`,tier:2,color:`#35c8ff`},pijama:{name:`Pijamalı Kubilay`,tier:0,color:`#8fa6ff`},corapci:{name:`Çorapçı Kubilay`,tier:0,color:`#7fd0ff`}},ardabaz:{damat:{name:`Damat Arda Baz`,tier:2,color:`#ffcf9a`},sera:{name:`Sera Ağası Arda Baz`,tier:0,color:`#8fd16a`},buyucu:{name:`Başbüyücü Arda Baz`,tier:3,color:`#ff4a3d`,frame:.98,mid:.52},avukat:{name:`Avukat Arda Baz`,tier:1,color:`#3fcf8f`}},samet:{yilbasi:{name:`Yılbaşı Samet`,tier:0,color:`#ff5a4a`}},cekmen:{komi:{name:`Komi Çekmen`,tier:0,color:`#4fd6d0`},krupiye:{name:`Krupiyer Çekmen`,tier:3,color:`#ffc04a`},ressam:{name:`Ressam Çekmen`,tier:1,color:`#6f8cff`},kaptan:{name:`Kaptan Çekmen`,tier:2,color:`#4fd0ff`}},akif:{tesisat:{name:`Tesisatçı Akif`,tier:0,color:`#4fb4ff`},lord:{name:`Bannerlord Lordu Akif`,tier:1,color:`#ffa25a`},galerici:{name:`Galerici Akif`,tier:2,color:`#ffb03d`},gurbetci:{name:`Gurbetçi Akif`,tier:0,color:`#ff6a5a`}},durukan:{dublaj:{name:`Dublajcı Durukan`,tier:1,color:`#c06bff`},musteri:{name:`Temsilci Durukan`,tier:0,color:`#ffb05a`},sarisin:{name:`Sarışın Durukan`,tier:0,color:`#ffd97a`},opera:{name:`Operacı Durukan`,tier:3,color:`#ffc23d`},gala:{name:`Gala Durukan`,tier:3,color:`#ffb058`,frame:.98,mid:.5},ajan:{name:`Ajan Durukan`,tier:3,color:`#6fc3ff`}}},i4=(e,t)=>r4[e]?.[t],a4=Object.entries(r4).flatMap(([e,t])=>Object.keys(t).map(t=>({id:e,look:t}))),o4=ny.map(e=>e.id),s4=()=>({fill:0,boxes:1,gold:0,gift:0,own:{},on:{}}),c4=(e,t,n)=>e.own[t]?.includes(n)??!1,l4=e=>Object.fromEntries(o4.filter(t=>e&&Object.hasOwn(e,t)&&Object.hasOwn(r4,t)&&Object.hasOwn(r4[t],e[t])).map(t=>[t,e[t]])),u4=a4.filter(e=>i4(e.id,e.look).tier===3).map(e=>`${e.id}-${e.look}`),d4=[{name:`Demir`,at:1},{name:`Bronz`,at:5},{name:`Gümüş`,at:10},{name:`Altın`,at:15},{name:`Zümrüt`,at:20},{name:`Yakut`,at:30}],f4=e=>typeof e==`string`&&(Object.hasOwn(w2,e)||u4.includes(e))?e:``,p4=e=>typeof e==`string`&&(/^\d$/.test(e)&&d4[e]||u4.includes(e)||y2.some(t=>t.k===e))?e:`0`,m4=e=>Number.isInteger(e)&&e>0?e:0;function h4(e){if(!e||typeof e!=`object`)return s4();let t={};for(let n of o4)if(Array.isArray(e.own?.[n])){let r=Object.keys(r4[n]??{}).filter(t=>e.own[n].includes(t));r.length&&(t[n]=r)}let n={fill:m4(e.fill)%100,boxes:m4(e.boxes),gold:m4(e.gold),gift:m4(e.gift),own:t,on:{},tag:E2(e.tag)?e.tag:``,icon:f4(e.icon),ring:p4(e.ring)},r=e=>u4.includes(e)&&!c4(n,...e.split(`-`));return r(n.icon)&&(n.icon=``),r(n.ring)&&(n.ring=`0`),n.on=Object.fromEntries(Object.entries(l4(e.on)).filter(([e,t])=>c4(n,e,t))),n}function g4(e,t){e.fill+=t;let n=Math.floor(e.fill/100);return e.fill-=n*100,e.boxes+=n,n}function _4(e,t){return t<=e.gift?!1:(e.gift=t,e.boxes++,!0)}var v4=n4.map((e,t)=>({...e,list:a4.filter(e=>i4(e.id,e.look).tier===t)})).filter(e=>e.list.length),y4=v4.reduce((e,t)=>e+t.odds,0);function b4(e=Math.random){let t=e()*y4,n=0;for(;n<v4.length-1&&(t-=v4[n].odds)>=0;)n++;let{list:r}=v4[n];return r[Math.floor(e()*r.length)]}var x4=[[5,2],[3,10]];function S4(e){return e.gold<250?!1:(e.gold-=250,e.boxes++,!0)}function C4(e,t=Math.random){if(!e.boxes)return null;e.boxes--;let n=t()*100,r=1;for(let[e,t]of x4){if(n<t){r=e;break}n-=t}return Array.from({length:r},()=>{let n=b4(t),r=c4(e,n.id,n.look);return r?e.gold+=n4[i4(n.id,n.look).tier].gold:(e.own[n.id]??=[]).push(n.look),{...n,old:r}})}function w4(e,t,n){let{price:r}=n4[i4(t,n).tier];return e.gold<r||c4(e,t,n)?!1:(e.gold-=r,(e.own[t]??=[]).push(n),!0)}function T4(e,t,n){n?c4(e,t,n)&&(e.on[t]=n):delete e.on[t]}var E4=(e,t)=>{let n=iy(e);return t?.[n]?`${n}-${t[n]}`:n};function q(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1]){let a=e.index?e.toNonIndexed():e;for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&a.deleteAttribute(e);a.applyMatrix4(new bt().compose(new L(...n),new et().setFromEuler(new rn(...r)),new L(...i)));let o=Array.isArray(t)?new V(...t):new V(t),s=new Float32Array(a.attributes.position.count*3);for(let e=0;e<s.length;e+=3)o.toArray(s,e);return a.setAttribute(`color`,new fi(s,3)),a}var e3=e=>yy(e),t3=new es(new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),3,1);t3.minFilter=t3.magFilter=r,t3.needsUpdate=!0;var n3=(e=>new Ed({gradientMap:t3,...e}))({vertexColors:!0,side:2}),r3=new Cd({side:1,vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.02,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(.018,.01,.04,1.);}`});function i3(e,t=[]){let n=e3([...e,...t]),r=new wn,i=new U(n,n3);return i.castShadow=!0,r.add(i,new U(t.length?e3(e):n,r3)),r}var a3=e=>new L(...e),o3=(e,t=18,n=14)=>new dd(e,t,n),s3=(e,t,n,r=.05)=>new e2(e,t,n,2,Math.min(r,e/2.1,t/2.1,n/2.1)),c3=(e,t,n,r=14)=>new _c(e,t,n,r),l3=(e,t)=>new md(new rl(e.map(a3)),10,t,7),u3=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)),d3=new L(0,1,0),f3=e=>{let t=new rn().setFromQuaternion(new et().setFromUnitVectors(d3,a3(e).normalize()));return[t.x,t.y,t.z]},p3=(e,t,n,r,i)=>{let a=t.map((t,n)=>t-e[n]);return q(c3(r,n,Math.hypot(...a),10),i,e.map((e,t)=>e+a[t]/2),f3(a))},m3=(e,t,n,r,i,a=.55)=>{let o=a3(t).normalize().multiplyScalar(n*.42);return q(new vc(r,n,5),i,[e[0]+o.x,e[1]+o.y,e[2]+o.z],f3(t),[1,1,a])},h3=(e,t,n,r=.02)=>q(new td(new _l(e.map(([e,t])=>new I(e,t))),{depth:r,bevelEnabled:!1}),t,n),g3=1.92,_3=(e,t)=>q(new ad([[0,-.31],[.07,-.3],[.15,-.2],[.225,-.05],[.245,.08],[.215,.2],[.12,.28],[0,.3]].map(([e,t])=>new I(e,t)),22),e,[0,g3,0],[0,0,0],[t,1,1]),v3=(e,t=1)=>q(new dd(.278*t,18,10,0,6.3,0,1.75),e,[0,1.9749999999999999,-.02],[-.55,0,0]),y3={none:()=>[],curtain:e=>[v3(e),...u3(9,(t,n)=>m3([Math.sin(t)*.2,2.12,Math.cos(t)*.17-.03],[Math.sin(t)*1.1,.35+n%3*.25,Math.cos(t)*.9-.3],.34,.1,e)),m3([-.05,2.16,.17],[-.45,-1,.42],.42,.1,e),m3([.09,2.17,.17],[.5,-.75,.45],.3,.085,e),m3([-.17,2.1,.1],[-.5,-1,.25],.44,.09,e),...[-.16,0,.16].map(t=>m3([t,g3,-.18],[t,-1,-.5],.5,.11,e))],flame:e=>[v3(e),...u3(10,(t,n)=>m3([Math.sin(t)*.17,2.1,Math.cos(t)*.15-.03],[Math.sin(t)*.75,1.1,Math.cos(t)*.55-.25],.44+n%3*.1,.11,e)),m3([0,2.16,0],[.1,1,-.2],.58,.13,e),m3([.07,2.17,.17],[.35,-.5,.6],.26,.07,e)],swept:e=>[v3(e),...u3(11,(t,n)=>m3([Math.sin(t)*.19,2.08+n%2*.05,Math.cos(t)*.14],[.55+Math.sin(t)*.4,.45+n%3*.22,-.95],.48+n%3*.1,.11,e)),m3([-.1,2.17,.17],[-.6,-.65,.5],.3,.08,e)],long:e=>[v3(e,1.03),...[-.21,-.11,0,.11,.21].map((t,n)=>m3([t,1.97,-.15],[t*1.4+.12,-1,-.35],1.05+n%2*.14,.13,e)),m3([-.2,2.1,.09],[-.32,-1,.12],.62,.08,e),m3([.2,2.1,.09],[.32,-1,.12],.62,.08,e),m3([.03,2.17,.18],[-.6,-.65,.45],.32,.08,e)],bun:e=>[v3(e,1.02),q(o3(.15,12,10),e,[0,2.32,-.12]),...[-1,1].map(e=>p3([e*-.22,2.2199999999999998,-.12],[e*.26,2.48,-.12],.014,.014,`#ffd23d`)),m3([-.2,2.1,.1],[-.3,-1,.15],.5,.06,e),m3([.12,2.17,.16],[.6,-.7,.4],.32,.08,e)],fedora:e=>[v3(`#1a1420`),q(c3(.44,.47,.035,26),e,[0,2.09,.02],[.12,0,-.1]),q(c3(.2,.27,.27,20),e,[.02,2.23,-.01],[.05,0,-.1]),q(c3(.272,.28,.07,20),`#d61f3a`,[.012,2.14,0],[.05,0,-.1])],hood:e=>[q(new dd(.33,20,14,2.15,5.1),e,[0,1.94,-.05],[0,0,0],[1,1.1,1.1]),m3([0,2.19,-.2],[0,.35,-1],.42,.2,e,.9),q(new pd(.3,.05,8,24,4.6),e,[0,g3,.06],[0,0,5.55],[1,1.12,1]),m3([-.06,2.14,.2],[-.4,-.9,.35],.26,.07,`#c9d8ff`),m3([.08,2.14,.2],[.5,-.8,.35],.22,.06,`#c9d8ff`)],band:e=>[v3(`#20120c`),...u3(7,e=>m3([Math.sin(e)*.14,2.12,Math.cos(e)*.12-.03],[Math.sin(e)*.6,1,Math.cos(e)*.6-.2],.24,.1,`#20120c`)),q(new pd(.247,.036,8,26),e,[0,2.04,0],[1.5,0,0]),m3([.06,2.02,-.23],[.7,-.15,-.9],.75,.07,e,.3),m3([.02,2.02,-.23],[.9,-.55,-.7],.62,.06,e,.3)],beret:e=>[v3(`#1f1510`,.97),q(o3(.33,20,12),e,[.05,2.12,-.02],[-.1,0,-.22],[1,.42,1]),q(new pd(.25,.03,7,26),`#120d18`,[0,2.05,0],[1.5,0,0]),q(o3(.05,10,8),`#ffd23d`,[-.12,2.11,.24],[0,0,0],[1,1.2,.5])],chef:e=>[v3(`#2a1a12`),q(c3(.255,.25,.14,20),e,[0,2.12,-.02],[-.12,0,-.08]),...u3(7,t=>q(o3(.155,10,8),e,[Math.cos(t)*.16+.06,2.3,Math.sin(t)*.16-.05])),m3([-.13,2.08,.17],[-.5,-.8,.3],.26,.06,`#2a1a12`)]},b3=(e,t,n,r)=>q(c3(n,n,t-e,8),r,[0,(e+t)/2,0]),x3={none:()=>[],telescope:()=>[q(c3(.13,.17,.75,16),`#33285e`,[.02,.42,.16],[.75,0,-.15]),q(c3(.21,.2,.32,16),`#e0b23c`,[.1,.78,.5],[.75,0,-.15]),q(c3(.16,.16,.33,16),`#c9b8ff`,[.103,.8,.52],[.75,0,-.15]),q(c3(.08,.1,.3,12),`#e0b23c`,[-.06,.08,-.16],[.75,0,-.15])],pen:()=>[b3(-.75,.85,.055,`#d61f3a`),q(c3(.062,.062,.1,10),`#e8e8f4`,[0,-.78,0]),q(new vc(.06,.34,8),`#1a1420`,[0,1.02,0]),q(s3(.03,.6,.03,.01),`#e8e8f4`,[.075,-.4,0])],dice:()=>[[.06,.24,.1,.2],[.3,.52,-.04,.17],[-.08,.66,.02,.14]].flatMap(([e,t,n,r],i)=>[q(s3(r,r,r,.03),`#ffffff`,[e,t,n],[.5+i,.6+i,.2]),q(o3(r*.2,7,6),`#d61f3a`,[e,t+.01,n+r*.6])]),scythe:()=>[b3(-.8,1.05,.035,`#2a3a7a`),q(new pd(.42,.075,8,22,2.5),`#dfeaff`,[-.1,.72,0],[0,0,.6],[1,1,.45]),q(o3(.09,10,8),`#5ab8ff`,[0,1.08,0])],barbell:()=>[q(c3(.032,.032,1.75,8),`#d5daf0`,[-.32,.62,-.18],[0,0,1.5]),...[-1.12,-.99,.35,.48].map((e,t)=>q(c3(t%3?.26:.2,t%3?.26:.2,.1,18),t%3?`#d61f3a`:`#22222e`,[e,.62+e*.07,-.18],[0,0,1.5]))],clockblade:()=>[q(c3(.2,.2,.07,24),`#e0b23c`,[0,.12,.02],[1.57,0,0]),q(c3(.155,.155,.09,24),`#fff8e0`,[0,.12,.02],[1.57,0,0]),q(c3(.035,.03,.3,8),`#33241a`,[0,-.16,0]),q(new vc(.1,1.2,4),`#1a1420`,[0,.88,.02],[0,.78,0],[1,1,.4]),q(new pd(.075,.025,6,16),`#e0b23c`,[0,.62,.02])],slipper:()=>[q(s3(.27,.78,.07,.06),`#ff5fa8`,[.02,.4,.05],[-.15,0,-.2]),q(s3(.29,.26,.2,.08),`#ffffff`,[.07,.6,.13],[-.15,0,-.2]),q(s3(.27,.78,.03,.01),`#7a1f4c`,[.02,.4,0],[-.15,0,-.2])],ladle:()=>[b3(-.75,.9,.035,`#d5daf0`),q(new dd(.27,18,9,0,6.3,1.5,1.7),`#d5daf0`,[0,1.06,.16],[.35,0,0]),q(c3(.24,.24,.03,18),`#ff7a2e`,[0,1.07,.16],[.35,0,0])],phone:()=>[q(s3(.3,.54,.06,.03),`#1a1420`,[.03,.26,.07],[-.15,-.35,-.1]),q(s3(.25,.46,.065,.01),[.9,1.5,2.2],[.03,.26,.075],[-.15,-.35,-.1])],gamepad:()=>[q(l3([[0,0,.05],[.16,-.35,.1],[.32,-.15,.1],[.36,.32,.08]],.018),`#1a1420`),...[[0,.05,.1],[.36,.46,.08]].flatMap(([e,t,n],r)=>[q(s3(.4,.2,.12,.06),r?`#e2472f`:`#f4f4fb`,[e,t,n],[0,0,r*.5]),q(o3(.09,9,7),r?`#e2472f`:`#f4f4fb`,[e-.16,t-.1,n]),q(o3(.09,9,7),r?`#e2472f`:`#f4f4fb`,[e+.16,t-.06,n])])],fork:()=>[b3(-.8,.8,.035,`#e0b23c`),q(s3(.36,.07,.06,.02),`#e0b23c`,[0,.8,0]),...[-.15,0,.15].map(e=>q(new vc(.035,.42,6),`#e0b23c`,[e,1.03,0])),q(s3(.1,.5,.1,.02),`#ffd34d`,[.02,1.1,.02],[.2,.3,.5]),q(s3(.1,.4,.1,.02),`#ffc21a`,[-.04,.98,.04],[.1,.8,-.6])],cake:()=>[q(new _c(.34,.34,.24,14,1,!1,0,1),`#f6d9a8`,[-.12,.16,0]),q(new _c(.36,.36,.08,14,1,!1,0,1),`#ff5fb0`,[-.12,.31,0]),q(new _c(.35,.35,.05,14,1,!1,0,1),`#ffffff`,[-.12,.16,0]),q(o3(.07,10,8),`#d61f3a`,[.02,.41,.14]),q(c3(.3,.24,.04,20),`#ffffff`,[0,.03,.08])],bottle:()=>[q(c3(.1,.1,.42,14),`#1f7a4a`,[0,.16,.05]),q(c3(.035,.1,.14,14),`#1f7a4a`,[0,.44,.05]),q(c3(.035,.035,.18,10),`#1f7a4a`,[0,.58,.05]),q(c3(.045,.045,.06,10),`#ffd23d`,[0,.68,.05]),q(c3(.104,.104,.18,14),`#f4f1fb`,[0,.15,.05])],wrench:()=>[q(s3(.12,1.05,.07,.03),`#c9d2e6`,[0,.3,0]),q(new pd(.17,.07,6,18,4.4),`#c9d2e6`,[0,.96,0],[0,0,2.5]),q(new pd(.1,.05,6,16),`#c9d2e6`,[0,-.28,0])],clipboard:()=>[q(s3(.52,.72,.05,.03),`#7a4a26`,[.02,.26,.1],[-.2,-.3,-.05]),q(s3(.44,.6,.055,.01),`#fbf6ff`,[.02,.23,.105],[-.2,-.3,-.05]),q(s3(.2,.08,.09,.02),`#c9d2e6`,[.03,.6,.05],[-.2,-.3,-.05]),...[.4,.28,.16,.04].map((e,t)=>q(s3(.32,.03,.062,.005),t%2?`#d61f3a`:`#4f5e34`,[.02,e,.108-(e-.23)*.2],[-.2,-.3,-.05]))],crate:()=>[q(s3(.62,.42,.4,.04),`#5a6470`,[.06,.16,.16]),q(s3(.65,.09,.43,.02),`#ffc21a`,[.06,.26,.16]),...[-.17,.29].map(e=>q(s3(.07,.45,.43,.02),`#2a2f38`,[e,.16,.16])),q(s3(.12,.14,.05,.02),`#ffe9a0`,[.06,.18,.38])],plug:()=>[q(l3([[0,0,0],[.3,-.4,.1],[.1,-.75,0],[-.25,-.6,-.1]],.035),`#1a1420`),q(s3(.24,.3,.2,.06),`#1a1420`,[0,.16,.04]),...[-.06,.06].map(e=>q(c3(.022,.022,.22,8),`#e8e8f4`,[e,.4,.04])),q(h3([[.02,.36],[-.13,.04],[-.01,.06],[-.05,-.2],[.14,.14],[.02,.12]].reverse(),`#ffe14d`,[0,0,0],.04),[1.6,1.3,.3],[0,.78,.04])],banner:()=>[b3(-.8,1.15,.035,`#5a3a1e`),...[`#1a1420`,`#d61f3a`,`#ffce1f`].map((e,t)=>q(s3(.7,.18,.03,.01),e,[.36,.98-t*.18,0])),q(new vc(.06,.2,6),`#ffd23d`,[0,1.24,0])],tray:()=>[q(c3(.42,.36,.05,26),`#d5daf0`,[.04,.12,.08]),...[[-.1,0],[.18,.12]].flatMap(([e,t])=>[q(c3(.085,.06,.26,12),`#ff9a4d`,[e,.28,t]),q(c3(.012,.012,.3,6),`#f4f4fb`,[e+.03,.44,t],[0,0,-.25])]),q(o3(.06,8,7),`#ffd23d`,[.24,.42,.12])],door:()=>[q(s3(.82,1.62,.09,.02),`#7a4a26`,[.12,0,.16],[0,.2,0]),...[.42,-.36].flatMap(e=>q(s3(.56,.58,.12,.02),`#94602f`,[.12,e,.165],[0,.2,0])),q(o3(.055,10,8),`#ffd23d`,[-.18,0,.29])]};function S3(e,t){let n=`#120d18`,r=new V(e.eye).multiplyScalar(2.6),i=[];for(let a of[-1,1]){let o=e=>a<0?e.map(([e,t])=>[-e,t]).reverse():e,s=[a*.032*t,1.9249999999999998,.212];i.push(h3(o([[0,-.028],[.02,-.062],[.11,-.05],[.155,.045],[.02,.005]]),n,s),h3(o([[.022,-.026],[.036,-.048],[.096,-.038],[.126,.018]]),r,[s[0],s[1],.22])),i.push(h3(o([[-.012,.018],[0,-.004],[.17,.072],[.165,.102]]),e.brow??n,[s[0],s[1]+.012,.224]))}let a=1.755;return e.mood===`grin`?i.push(h3([[-.075,.012],[0,-.022],[.09,.034],[.012,-.052],[-.05,-.034]].reverse(),n,[0,a,.168]),h3([[-.05,-.002],[0,-.022],[.066,.012],[.01,-.038]].reverse(),`#ffffff`,[0,a,.176])):e.mood===`smirk`?i.push(h3([[-.05,0],[.02,-.012],[.082,.03],[.022,.004]].reverse(),n,[0,a,.178])):i.push(h3([[-.055,-.014],[.055,-.014],[.04,.002],[-.04,.002]],n,[0,a,.178])),i.push(m3([0,1.89,.225],[0,-.55,.5],.09,.028,e.skin,1)),i}var C3=(e,t,n,r,i,a,o=.7)=>q(new _c(e,t,n-r,22,3,!0,i,Math.PI*2-i*2),a,[0,(n+r)/2,0],[0,0,0],[1,1,o]),w3={none:()=>[],jacket:(e,t,n)=>[C3(.33*n,.31*n,1.52,.98,.42,e,.75),q(new pd(.17,.055,7,18,4.9),e,[0,1.57,-.02],[1.35,0,2.27])],long:(e,t,n)=>[C3(.33*n,.3*n,1.52,1,.4,e,.76),C3(.3*n,.52*n,1,.22,.55,e,.85),C3(.525*n,.535*n,.27,.2,.55,t,.85),C3(.17,.27,1.78,1.5,.75,e,.95)],cape:(e,t,n)=>[C3(.3*n,.74*n,1.56,.16,1.45,e,.9),C3(.745*n,.755*n,.21,.14,1.45,t,.9),q(new pd(.2,.07,8,20),t,[0,1.56,-.02],[1.4,0,0])]},T3={},E3=e=>Promise.all(e.filter(e=>e.photo).map(async e=>{let t=new Image;try{await new Promise((n,r)=>{t.onload=n,t.onerror=r,t.src=e.photo}),T3[e.id]=t}catch{console.warn(`Fotoğraf yüklenemedi: ${e.photo} (${e.name})`)}})),e6=e=>Promise.all(Object.keys(e).filter(t=>!T3[E4(t,e)]).map(t=>{let n=new Image,r=E4(t,e);return new Promise(e=>{n.onload=()=>{T3[r]=n,e()},n.onerror=e,n.src=`friends/${r}.webp`})})),t6=`float gl=(vMapUv.x*.7+vMapUv.y*.3-fract(uT*.16)*3.+.5)/.09;diffuseColor.rgb+=(diffuseColor.rgb*.9+.12)*vec3(1.,.9,.62)*exp(-gl*gl);`,n6={value:0},r6={value:new V(`#fff`)},i6=`vec4 sharp(sampler2D m,vec2 u){vec2 x=dFdx(u),y=dFdy(u);vec4 s=vec4(0.),c;
  c=texture2D(m,u+x*.125+y*.375,-1.);s+=vec4(c.rgb*c.a,c.a);c=texture2D(m,u-x*.375+y*.125,-1.);s+=vec4(c.rgb*c.a,c.a);
  c=texture2D(m,u+x*.375-y*.125,-1.);s+=vec4(c.rgb*c.a,c.a);c=texture2D(m,u-x*.125-y*.375,-1.);s+=vec4(c.rgb*c.a,c.a);
  return vec4(s.rgb/max(s.a,.001),s.a*.25);}`,a6=`vec2 wUv=vMapUv+vec2((sin(vMapUv.y*46.+uT*64.)*.075+sin(vMapUv.y*131.-uT*90.)*.03)*uWave+uTwin,0.);
`+_m.map_fragment.replace(`texture2D( map, vMapUv )`,`sharp( map, wUv )`)+`
if(uTwin>0.){vec4 tw=texture2D(map,vMapUv-vec2(uTwin,0.));float ta=diffuseColor.a+tw.a;diffuseColor=vec4((diffuseColor.rgb*diffuseColor.a+tw.rgb*tw.a)/max(ta,.001),max(diffuseColor.a,tw.a)*.55+min(diffuseColor.a,tw.a)*.45);}`,o6=26;function s6(e,t){let n=Object.assign(document.createElement(`canvas`),{width:e.width+52,height:e.height+o6});return n.getContext(`2d`).drawImage(e,o6,o6),h6(n,t,.86,!1)}var c6={},l6={},u6=new L(0,0,1);function d6(e,t){let n=t?.[iy(e.id)],r=T3[E4(e.id,t)]?E4(e.id,t):iy(e.id),i=T3[r],a=(i.width+52)/(i.height+o6),o=e.type?Math.min(1.1,1.3/a):Math.min(1.65,2.2/(r!==iy(e.id)&&i4(iy(e.id),n).frame||(e.frame??.8)),2.3/a),s=o*a;l6[r]||(l6[r]=new uc(s6(i,r===iy(e.id)?e.color:i4(iy(e.id),n).color)),Object.assign(l6[r],{colorSpace:k,anisotropy:4}));let c=new oo({map:l6[r],transparent:!0,alphaTest:.04,toneMapped:!1}),l=r!==iy(e.id)&&i4(iy(e.id),n).tier===n4.length-1;c.onBeforeCompile=e=>{e.uniforms.uT=n6,e.uniforms.uShade=r6,Object.assign(e.uniforms,u.u),e.vertexShader=u2+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
live(transformed);`),e.fragmentShader=`uniform float uT;uniform vec3 uShade;uniform vec2 uPain;uniform float uGray,uTwin,uWave;
${i6}
${e.fragmentShader}`.replace(`#include <map_fragment>`,(l?`${a6}
${t6}`:a6)+`
diffuseColor.rgb*=uShade;`+h2)},c.customProgramCacheKey=()=>l?`efsane`:`foto`;let u=m2(r,i.width,i.height,o6,s,o),d=new U(new sd(s,o,44,60).translate(0,o/2,0),c),f=new L,p=new L,m=new L,h=new et,g=new et;d.onBeforeRender=(e,t,n)=>{n6.value=r2.t,d.parent.matrixWorld.decompose(f,h,m),p.setFromMatrixPosition(n.matrixWorld);let r=1-Math.min(.5,2.2*Math.max(0,n.matrixWorld.elements[9])/p.distanceTo(f));f.sub(p).multiplyScalar(r).add(p),m.multiplyScalar(r),n.getWorldQuaternion(h).multiply(g.setFromAxisAngle(u6,d.parent.rotation.z)),d.matrixWorld.compose(f,h,m)};let _=new wn().add(d);for(let e of[`armL`,`armR`,`head`])_.add(_.userData[e]=new wn);return _.userData.life=u,d.geometry.addEventListener(`dispose`,()=>g2(u)),_}function f6(e,t){if(e.photo&&T3[iy(e.id)])return d6(e,t);let n=e.look,r=n.build??1,i=n.pants??`#1c1826`,a=`#0f0c16`,o=.33*r,s=i3([...[-1,1].flatMap(e=>{let t=[e*.1*r,.92,0],n=[e*.19*r,.5,e<0?.1:-.02],o=[e*.24*r,.1,e<0?.04:-.12];return[p3(t,n,.125*r,.09*r,i),q(o3(.092*r,10,8),i,n),p3(n,o,.09*r,.07*r,i),p3([o[0],.3,o[2]],o,.1*r,.085*r,a),q(s3(.15*r,.12,.3,.05),a,[o[0],.06,o[2]+.06],[0,e*.25,0])]}),q(c3(.3*r,.185*r,.52,16),n.shirt,[0,1.25,0],[0,0,0],[1,1,.66]),q(o3(.3*r,16,10),n.shirt,[0,1.49,0],[0,0,0],[1,.4,.66]),q(c3(.19*r,.2*r,.15,16),i,[0,.95,0],[0,0,0],[1,1,.75]),q(c3(.2*r,.2*r,.06,16),n.trim,[0,1.02,0],[0,0,0],[1,1,.76]),q(s3(.1,.09,.05,.015),`#ffd23d`,[0,1.02,.155*r]),q(c3(.085,.11,.2,10),n.skin,[0,1.6,0]),...w3[n.coat](n.coatColor,n.trim,r)]),c=i3([_3(n.skin,r>1.15?1.08:1),...y3[n.hair](n.hairColor)],S3(n,1));c.children.forEach(e=>e.position.y=-1.66),c.position.y=1.66,c.rotation.x=-.2;let l=n.coat===`none`||n.coat===`cape`?n.sleeve??n.skin:n.coatColor,u=(e,t)=>{let i=e<0?[-.2,-.3,-.06]:[.17,-.3,-.03],a=e<0?[-.09,-.56,.12]:[.27,-.48,.2],s=i3([q(o3(.125*r,12,10),l,[0,0,0]),p3([0,0,0],i,.1*r,.08*r,l),q(o3(.08*r,10,8),l,i),p3(i,a,.085*r,.065*r,l),p3([a[0]-(a[0]-i[0])*.25,a[1]-(a[1]-i[1])*.25,a[2]-(a[2]-i[2])*.25],a,.082*r,.082*r,n.trim),q(s3(.13*r,.13*r,.14*r,.045),n.glove??n.skin,a),...t.map(e=>e.translate(...a))]);return s.position.set(e*o,1.47,0),s},d=new wn,f=u(-1,[]),p=u(1,x3[n.prop]());return d.add(s,c,f,p),d.userData={armL:f,armR:p,head:c},d}var p6={horns:()=>[-1,1].map(e=>q(l3([[e*.2,2.42,0],[e*.46,2.6,0],[e*.42,2.95,.1]],.07),`#ffffff`)).concat(q(s3(.5,.1,.1,.04),`#ffffff`,[0,2.33,.27])),bolt:()=>[q(h3([[.06,.5],[-.3,-.02],[-.05,0],[-.14,-.4],[.3,.14],[.04,.12]],`#ffffff`,[0,0,0],.08),`#ffffff`,[0,3.05,0]),...[-1,1].map(e=>q(new pd(.3,.04,6,24),`#ffffff`,[e*.74,2.15,0],[1.57,0,0]))],clock:()=>[q(new pd(.5,.055,8,36),`#ffffff`,[0,2.4,-.18]),q(new pd(.66,.025,6,40),`#ffffff`,[0,2.4,-.18]),...u3(12,e=>q(s3(.05,.17,.05,.01),`#ffffff`,[Math.cos(e)*.58,2.4+Math.sin(e)*.58,-.18],[0,0,e-1.57]))]};function m6(e,t){let n={uColor:{value:new V(e.color)},uAlpha:{value:1},uTime:t},r=e=>new Cd({uniforms:n,transparent:!0,vertexColors:!0,side:2,defines:e?{TAIL:1}:{},vertexShader:`varying vec3 vN,vV,vL;varying vec3 vC;void main(){vC=color;vL=position;vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
vec4 m=modelViewMatrix*p;vN=normalize(normalMatrix*n);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`
    uniform vec3 uColor;uniform float uAlpha,uTime;varying vec3 vN,vV,vL,vC;${wv}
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
    }`}),i=`#7d6bb0`,a=`#ffffff`,o=r(!1);if(T3[e.as]){let t=T3[e.as],r=(t.width+52)/(t.height+o6),i=Math.min(2,2.9/r),a=c6[e.as+e.color]??=Object.assign(new uc(s6(t,e.color,!0)),{colorSpace:k}),s=new U(new sd(i*r,i).translate(0,.6+i/2,0),new Cd({uniforms:{...n,uMap:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform sampler2D uMap;uniform vec3 uColor;uniform float uAlpha,uTime;varying vec2 vUv;${wv}
      void main(){
        vec4 t=texture2D(uMap,vUv);
        vec3 c=mix(t.rgb,uColor*dot(t.rgb,vec3(.3,.59,.11))*2.4,.6);
        c+=uColor*smoothstep(.55,.8,fbm(vUv*vec2(${(5*r).toFixed(2)},5.)-vec2(0.,uTime*1.2)))*.45;
        gl_FragColor=vec4(c,t.a*uAlpha*.92*smoothstep(0.,.09,vUv.x)*smoothstep(1.,.91,vUv.x));
        #include <colorspace_fragment>
      }`})),c=new wn,l=new wn,u=new L,d=new L,f=new et,p=new et;s.onBeforeRender=(e,t,n)=>{s.parent.matrixWorld.decompose(u,f,d),n.getWorldQuaternion(f).multiply(p.setFromAxisAngle(u6,(c.rotation.x-l.rotation.x)*.06)),s.matrixWorld.compose(u,f,d)},s.frustumCulled=!1;let m=new wn().add(s,c,l);return m.userData={armL:c,armR:l,mat:o,u:n,rest:{pos:[.78,.35,-.55],scale:.75}},m}if(e.as){let t=f6({...ay[e.as],photo:null}),i=r(!0),{armL:a,armR:s}=t.userData;for(let e of t.children)e.remove(e.children[1]),e.children[0].material=e===t.children[0]?i:o,e.children[0].castShadow=!1;return t.userData={armL:a,armR:s,mat:o,u:n},t}let s=new U(e3([q(o3(.62,22,16),i,[0,1.55,0],[0,0,0],[1.05,.78,.66]),q(o3(.3,14,10),a,[-.27,1.65,.27],[0,0,0],[1,.75,.6]),q(o3(.3,14,10),a,[.27,1.65,.27],[0,0,0],[1,.75,.6]),q(c3(.42,.26,.6,18),i,[0,1.05,0],[0,0,0],[1,1,.75]),q(new pd(.3,.07,8,22),a,[0,.82,0],[1.57,0,0],[1,.8,1]),q(l3([[0,.85,0],[.12,.5,-.05],[-.1,.2,-.12],[.05,-.1,-.2]],.24),i),q(c3(.16,.2,.25),i,[0,2.05,0]),q(new hc(.27,.18,6,16),a,[0,2.32,.02]),q(s3(.42,.09,.12,.03),`#1a1030`,[0,2.36,.24]),...[-1,1].flatMap(e=>[q(o3(.3,14,10),a,[e*.74,1.8,0]),q(new vc(.12,.4,6),a,[e*.88,2.08,0],[0,0,-e*.5])]),...p6[e.crest]()]),r(!0)),c=e=>{let t=new U(e3([q(l3([[0,0,0],[e*.18,-.35,.05],[e*.05,-.72,.35]],.15),i),q(c3(.21,.17,.3),a,[e*.1,-.58,.24],[-.8,0,0]),...fist().map(t=>t.translate(e*.03,-.8,.48))]),o);return t.position.set(e*.76,1.78,0),t},l=new wn,u=c(-1),d=c(1);return l.add(s,u,d),l.userData={armL:u,armR:d,mat:o,u:n},l}function h6(e,t,n=.7,r=!0){let i=e.width,a=e.height,o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`);if(s.shadowColor=t,s.shadowBlur=i*.045,s.drawImage(e,0,0),s.shadowBlur=0,s.globalCompositeOperation=`source-atop`,s.globalAlpha=.07,s.fillStyle=t,s.fillRect(0,0,i,a),s.globalAlpha=.07,s.fillStyle=`#05030c`,r)for(let e=0;e<a;e+=6)s.fillRect(0,e,i,2);s.globalAlpha=1,s.globalCompositeOperation=`destination-in`;let c=s.createLinearGradient(0,a*n,0,a);return c.addColorStop(0,`#000`),c.addColorStop(1,`transparent`),s.fillStyle=c,s.fillRect(0,0,i,a),o}var g6=!!history.state?.team||(()=>{try{return!!JSON.parse(sessionStorage.getItem(`mac`))?.table}catch{return!1}})(),_6=g6?6:4,v6=_6/2,y6=Array.from({length:_6},(e,t)=>t),b6=10.7,x6=g6?4.5:4.7,S6=(v6-1)*x6+(g6?2.4:1.9),C6=g6?S6+3.6:b6,w6=C6/b6,T6=y6.map(e=>e===0?-S6:e===_6-1?S6:(e+.5-v6)*x6),E6=[S6+1.6,6.2],eb=g6?2.8:b6,tb=C6-eb,nb=b6-eb,rb=(e,t)=>{let n=Math.abs(e)-tb,r=Math.abs(t)-nb;return eb-Math.hypot(Math.max(n,0),Math.max(r,0))-Math.min(Math.max(n,r),0)},ib=`float inset(vec2 p){vec2 q=abs(p)-vec2(${tb.toFixed(4)},${nb.toFixed(4)});return ${eb.toFixed(4)}-length(max(q,0.))-min(max(q.x,q.y),0.);}`,ab=e=>nb+Math.sqrt(Math.max(eb*eb-Math.max(Math.abs(e)-tb,0)**2,0)),ob=e=>.19*Math.sin(e*1.15+.8)+.09*Math.sin(e*2.6+2)+.035*Math.sin(e*5.3),sb=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},cb=e=>e*e*(3-2*e),lb=e=>Math.min(1,Math.max(0,e));function ub(e,t){let n=Math.floor(e),r=Math.floor(t),i=cb(e-n),a=cb(t-r);return(sb(n,r)*(1-i)+sb(n+1,r)*i)*(1-a)+(sb(n,r+1)*(1-i)+sb(n+1,r+1)*i)*a}var db=(e,t)=>ub(e,t)*.52+ub(e*2.03+9,t*2.03+4)*.27+ub(e*4.1+3,t*4.1+8)*.14+ub(e*8.3,t*8.3)*.07,fb=(e,t)=>{let n=(e,t)=>1-Math.abs(ub(e,t)*2-1);return n(e,t)**2*.62+n(e*2.1+5,t*2.1)**2*.26+n(e*4.3,t*4.3+7)*.12},pb=[(e,t)=>.12+1.25*Math.max(0,db(e*.55,t*.55)-.22),(e,t)=>{let n=cb(lb((db(e*.6+40,t*.6+3)-.47)*9));return .12+.28*(1-Math.abs(Math.sin(t*1.5+db(e*.7,t*.7)*5)))+.75*n},(e,t)=>.03+.3*Math.max(0,db(e*.9+20,t*.9)-.42),(e,t)=>.1+2.5*fb(e*.42+2.6,t*.42+1.2)**1.7,(e,t)=>.12+1.1*Math.max(0,db(e*.5+60,t*.5+11)-.25),(e,t)=>.06+1.5*fb(e*.5+21,t*.5+4)**1.8];function mb(e,t){let n=cb(lb(Math.hypot(Math.max(Math.abs(e)-E6[0],0),Math.max(Math.abs(t)-E6[1],0))/1.9));if(!n)return 0;let r=Math.min(_6-.51,Math.max(-.49,e/x6+v6-.5)),i=Math.max(0,Math.floor(r)),a=Math.min(_6-1,i+1),o=cb(lb((r-i-.5)*2.4+.5)),s=pb[Ev(_6,i)](e,t)*(1-o)+pb[Ev(_6,a)](e,t)*o;return n*(t>0?1-.65*lb(t/5):1)*s*cb(lb(rb(e,t)/1.5))}function hb(e,t){let n=e===0?-C6:(e-v6)*x6,r=e===_6-1?C6:(e+1-v6)*x6,i=Math.round((r-n)/t),a=Math.round(b6*2/t),o=[],s=[],c=[],l=.04;for(let t=0;t<=i;t++){let u=t/i,d=n+(r-n)*u,f=(e===0?u:1)*(e===_6-1?1-u:1);for(let e=0;e<=a;e++){let n=2*e/a-1,r=d-f*ob(n*ab(d)),u=n*ab(r),p=new L(mb(r-l,u)-mb(r+l,u),2*l,mb(r,u-l)-mb(r,u+l)).normalize();if(o.push(r,mb(r,u),u),s.push(p.x,p.y,p.z),t<i&&e<a){let n=t*(a+1)+e,r=n+a+1;c.push(n,n+1,r,r,n+1,r+1)}}}let u=new ta;return u.setAttribute(`position`,new H(o,3)),u.setAttribute(`normal`,new H(s,3)),u.setIndex(c),u}function gb(t=512){let n=new Float32Array(t*t),r=new Uint8Array(t*t*4),i=7,s=Float32Array.from(n,()=>(i=i*16807%0x7fffffff)/0x7fffffff-.5);for(let[e,r]of[[.9,.055],[2.2,.075],[6,.06]]){let i=Math.ceil(e*2.5),a=Array.from({length:2*i+1},(t,n)=>Math.exp(-((n-i)**2)/(2*e*e))),o=a.reduce((e,t)=>e+t),c=e=>{let n=new Float32Array(t*t);for(let r=0;r<t;r++)for(let s=0;s<t;s++){let c=0;for(let n=-i;n<=i;n++)c+=a[n+i]*e[r*t+(s+n&t-1)];n[s*t+r]=c/o}return n},l=c(c(s)),u=0;for(let e of l)u+=e*e;u=Math.sqrt(u/(t*t));for(let e=0;e<n.length;e++)n[e]+=l[e]/u*r}let c=(e,r)=>n[(r&t-1)*t+(e&t-1)],l=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let e=0;e<t;e++)for(let n=0;n<t;n++)r.set([l(.5+(c(n-1,e)-c(n+1,e))*1.6),l(.5+(c(n,e-1)-c(n,e+1))*1.6),l(.5+c(n,e)),255],(e*t+n)*4);let u=Object.assign(new es(r,t,t),{wrapS:e,wrapT:e,magFilter:a,minFilter:o,generateMipmaps:!0,anisotropy:4});return u.needsUpdate=!0,u}var _b={value:null},vb=`uniform sampler2D tGrain;vec3 grain(vec2 p){return texture2D(tGrain,p*.31).xyz*2.-1.;}`,yb=`
vec3 land(vec2 p){
  float ln=clamp(floor((p.x+wob(p))/${x6.toFixed(2)}+${v6}.),0.,${_6-1}.),id=${g6?`ln<1.5?ln:ln<3.5?ln+2.:ln-2.`:`ln`},h=vW.y,cliff=smoothstep(.12,.34,1.-normalize(vN).y);
  float a=fbm(p*.62+id*13.),b=fbm(p*3.3+id*5.);
  if(id<.5){ // çayır: otlak, koruluk gölgesi, ekili tarlalar
    vec3 c=mix(hex(78.,112.,46.),hex(146.,160.,78.),smoothstep(.3,.68,a));
    vec2 q=rot(.35)*p*.95,i=floor(q),f=abs(fract(q)-.5);float r=h21(i+3.);
    float farm=step(.62,r)*smoothstep(.47,.44,max(f.x,f.y));
    vec3 crop=mix(hex(176.,160.,84.),hex(98.,128.,52.),step(.8,r))*(.86+.14*sin((r>.75?q.x:q.y)*52.));
    c=mix(c,crop,farm*.75);
    c=mix(c,hex(54.,82.,38.),smoothstep(.5,.72,b)*.5*(1.-farm));
    float g1=vn(rot(.5+a*2.)*p*vec2(46.,11.)),g2=vn(rot(-.7+a*2.)*p*vec2(60.,15.)+9.); // yatık çimen telleri
    c*=.8+.24*g1+.2*g2;
    vec2 k=p*7.,ki=floor(k);float fl=step(.965,h21(ki+11.))*step(length(fract(k)-.5),.13)*(1.-farm); // kır çiçekleri
    c=mix(c,h21(ki)>.5?hex(236.,226.,190.):hex(226.,180.,70.),fl*.85);
    bump=b*.07+farm*(.01+.012*sin((r>.75?q.x:q.y)*52.))+(g1+g2)*.016;
    return mix(c,hex(120.,112.,96.)*(.7+.6*b),cliff);
  }
  if(id<1.5){ // çöl: rüzgâr izleri, katmanlı kaya
    float w=sin(p.y*15.+a*22.+p.x*2.5),w2=sin(p.y*41.+a*50.-p.x*5.+b*5.);w=w*abs(w)*.45+.55*w;
    vec3 c=mix(hex(204.,150.,86.),hex(236.,194.,128.),smoothstep(.25,.7,a))*(.93+.1*b);
    c*=1.+.06*w+.03*w2;bump=w*.02+w2*.0035+b*.03;
    vec2 k=p*4.5,ki=floor(k);float ps=.05+.1*h21(ki+2.),pd=length((fract(k)-.5-(vec2(h21(ki+4.),h21(ki+7.))-.5)*.5)*vec2(1.,1.25)),pb=smoothstep(ps,ps-.03,pd)*step(.86,h21(ki+31.)); // rüzgârın açtığı çakıllar
    c*=1.-.35*smoothstep(ps+.06,ps,pd)*step(.86,h21(ki+31.));c=mix(c,mix(hex(150.,104.,68.),hex(196.,160.,118.),h21(ki+9.)),pb);bump+=pb*.03;
    vec3 rock=mix(hex(158.,88.,52.),hex(212.,142.,88.),.5+.5*sin(h*34.+b*3.));
    return mix(c,rock,cliff);
  }
  if(id<2.5){ // bataklık: yosunlu çamur ve durgun su
    vec3 c=mix(hex(50.,58.,36.),hex(98.,104.,56.),smoothstep(.3,.7,b));
    c=mix(c,hex(74.,92.,44.),smoothstep(.45,.6,a)*.5);
    float w=fbm(p*.62+30.)-h*1.4;wet=smoothstep(.525,.545,w);
    float m1=fbm(p*9.),m2=vn(p*31.); // yosun kümeleri
    c*=.7+.42*m1+.2*m2;c=mix(c,hex(120.,134.,62.),smoothstep(.62,.74,m1)*.45*(1.-wet));
    bump=(b*.08+m1*.035+m2*.008)*(1.-wet);
    c=mix(c,hex(34.,40.,26.),smoothstep(.49,.53,w)*.7); // ıslak kıyı
    c=mix(c,mix(hex(38.,84.,78.),hex(16.,46.,52.),smoothstep(.54,.66,w)),wet); // kıyıda sığ, ortada derin
    for(int i=0;i<2;i++){vec2 q=p*(1.5+float(i)*.7)+float(i)*5.,n=floor(q),f=fract(q)-.5-(vec2(h21(n+3.),h21(n+8.))-.5)*.5;float s=.13+.1*h21(n+1.),d=length(f),an=atan(f.y,f.x)+h21(n)*6.;
      float pad=smoothstep(s,s-.02,d)*step(.72,h21(n+13.))*smoothstep(.0,.05,abs(an-floor(an/6.2832+.5)*6.2832)-.22)*smoothstep(.55,.57,w); // nilüfer yaprakları
      c=mix(c,mix(hex(62.,108.,54.),hex(112.,150.,70.),h21(n+6.))*(.8+.25*sin(an*9.)*smoothstep(.0,s,d)),pad);wet*=1.-pad;bump+=pad*.02;}
    return c;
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
  float drift=vn(rot(.35)*p*vec2(3.,17.)+a*4.),fine=vn(rot(.8)*p*38.); // rüzgârın çizdiği kar sırtları
  bump=(b*.06+drift*.022+fine*.004)*snow-crack*.03*(1.-snow);
  float vein=smoothstep(.03,.0,abs(fbm(p*2.3+50.)-.5));ice+=vein*.1;ice*=.9+.2*fbm(p*6.);
  vec3 c=mix(ice,hex(218.,226.,234.)*(.88+.1*b+.07*drift),snow);
  return mix(c,mix(hex(82.,92.,110.),hex(130.,138.,152.),b),smoothstep(.25,.5,1.-normalize(vN).y+b*.12-.06)*step(.12,h));
}
`,bb=`
float wob(vec2 p){return .19*sin(p.y*1.15+.8)+.09*sin(p.y*2.6+2.)+.035*sin(p.y*5.3);}
vec4 ink(vec2 p){
  float c=vW.y*7.,line=smoothstep(1.3,.4,abs(fract(c+.5)-.5)/max(fwidth(c),.0001))*step(.35,c)*.22;
  float x=p.x+wob(p),bx=abs(x-clamp(floor(x/${x6.toFixed(2)}+.5),-${v6-1}.,${v6-1}.)*${x6.toFixed(2)});
  float dash=smoothstep(.0,.06,abs(fract(p.y/.62)-.5)-.17);
  float edge=smoothstep(.034,.018,bx)*dash;
  float y=p.y+(vn(vec2(p.x*.9,3.))-.5)*.2,front=smoothstep(.045,.025,abs(y));
  float k=p.x/1.05,dir=mod(floor(k),2.)*2.-1.,ty=y*dir; // askerî haritalardaki cephe dişleri
  front=max(front,step(0.,ty)*smoothstep(0.,.03,(.21-ty)*.75-abs(fract(k)-.5)*1.05));
  return vec4(line,edge,front,smoothstep(.09,.03,bx));
}
`;async function xb(e){let t=e.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();do await new Promise(e=>setTimeout(e,15));while(t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED);t.deleteSync(n)}async function Sb(e,t,n,r,i,a={},s=1,c=2048){let l=Math.min(c,e.capabilities.maxTextureSize),u=new _t(l,l,{count:2,generateMipmaps:!0,minFilter:o,anisotropy:Math.min(8,e.capabilities.getMaxAnisotropy())}),d=new Cd({glslVersion:`300 es`,side:2,uniforms:{uTime:{value:0},...a},vertexShader:`out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=vec4(position.x/${(n*s).toFixed(4)},-position.z/${n.toFixed(2)},-position.y*.02,1.);}`,fragmentShader:`uniform float uTime;in vec3 vW,vN;layout(location=0) out vec4 oC;layout(location=1) out vec4 oN;${wv}float bump=0.,wet=0.;${r}
      void main(){
        vec3 c;${i}
        vec3 n=normalize(vN),sx=dFdx(vW),sy=dFdy(vW),r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);
        n=normalize(abs(det)*n-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));
        oC=vec4(sqrt(clamp(c,0.,1.)),wet);oN=vec4(n*.5+.5,1.);
      }`}),f=new ar;for(let e of t){let t=new U(e,d);t.frustumCulled=!1,f.add(t)}let p=e.shadowMap.needsUpdate,m=new pp;return e.setRenderTarget(u),e.compile(f,m),e.setRenderTarget(null),await xb(e),e.setRenderTarget(u),e.render(f,m),e.setRenderTarget(null),e.shadowMap.needsUpdate=p,d.dispose(),u.textures}async function Cb(e,t,n){let r=1024,i=Object.assign(document.createElement(`canvas`),{width:r,height:r}),a=i.getContext(`2d`),o=r/2/b6;a.fillRect(0,0,r,r),a.setTransform(1/w6,0,0,1,r/2,r/2);for(let[e,t,n]of ox){let r=e*o,i=t*o,s=(n*1.35+.07)*o,c=a.createRadialGradient(r,i,0,r,i,s);c.addColorStop(0,`rgba(255,255,255,.75)`),c.addColorStop(.55,`rgba(255,255,255,.5)`),c.addColorStop(1,`rgba(255,255,255,0)`),a.fillStyle=c,a.fillRect(r-s,i-s,2*s,2*s)}let s=new uc(i),c=await Sb(e,t,b6,bb+yb+`uniform sampler2D tFoot;`,`
  c=land(vW.xz);c*=1.-.46*smoothstep(.32,.85,dot(c,vec3(.33))); // kum ve buz göz almasın
  c*=1.-texture(tFoot,vec2(.5)+vec2(vW.x/${w6.toFixed(5)},-vW.z)/${(b6*2).toFixed(2)}).r*vec3(.62,.58,.5);
  vec4 k=ink(vW.xz);
  c=mix(c,hex(58.,40.,24.),max(k.x,k.w*.5));
  c=mix(c,hex(246.,232.,198.),max(k.y*.75,k.z*.8));`,{tFoot:{value:s}},w6,n);return s.dispose(),c}var wb=23,Tb=()=>(wb=wb*16807%0x7fffffff)/0x7fffffff,Eb=(e,t)=>e+Tb()*(t-e),e8=e=>e[Math.floor(Tb()*e.length)],t8=(e,t,n,r=12)=>new _c(e,t,n,r),n8=(e,t,n)=>new mc(e,t,n);function J(e,t,n,r,i,a){e.computeBoundingBox();let{min:o,max:s}=e.boundingBox,c=e.index?e.toNonIndexed():e,l=c.attributes.position,u=Array.from({length:l.count},(e,t)=>(l.getY(t)-o.y)/(s.y-o.y||1)),d=q(c,`#fff`,r,i,a),f=new V(t),p=new V(n),m=new V;return u.forEach((e,t)=>m.lerpColors(f,p,e).toArray(d.attributes.color.array,t*3)),d}function r8(e,t,n=3){let r=e.attributes.position,i=new L,a=Tb()*50;for(let e=0;e<r.count;e++)i.fromBufferAttribute(r,e),i.multiplyScalar(1+(ub(i.x*n+a,i.y*n+i.z*n*1.7+a)-.5)*t),r.setXYZ(e,i.x,i.y,i.z);return e.computeVertexNormals(),e}var i8=e=>r8(r8(new dd(e,15,11),.5,2.6/e),.3,8/e);function a8(e,t){let n=new vc(e,t,16,3,!0),r=n.attributes.position,i=Tb()*9;for(let e=0;e<r.count;e++){let n=.5-r.getY(e)/t,a=Math.atan2(r.getZ(e),r.getX(e)),o=1+n*(.2*Math.cos(a*8)+.25*(ub(Math.cos(a)*2+i,Math.sin(a)*2+i)-.5));r.setXYZ(e,r.getX(e)*o,r.getY(e)-n*n*.12*t*Math.cos(a*8),r.getZ(e)*o)}return n.computeVertexNormals(),n}var o8=e=>()=>{let t=Eb(.3,.46),[n,r]=e8(e);return[J(t8(.022,.035,t*.6,6),`#4a3526`,`#6d4f38`,[0,t*.25,0]),J(i8(t*.42),n,r,[0,t*.72,0],[0,Tb()*6,0],[1,.95,1]),J(i8(t*.27),n,r,[t*.26,t*.56,t*.1])]},s8=o8([[`#2c4a22`,`#7c9a44`],[`#30502a`,`#8ba850`],[`#3a5524`,`#a0a94e`]]),c8=o8([[`#6a1f16`,`#d8562c`],[`#7a3414`,`#ec8c34`],[`#6e4a14`,`#e8b444`],[`#5c1a1c`,`#c23e2e`]]),l8=e=>()=>{let t=Eb(.42,.72),n=e?[`#2f4a4c`,`#dfeaf0`]:[`#1f3a26`,`#4f7a42`];return[J(t8(.02,.035,t*.3,6),`#3f2f26`,`#5c4636`,[0,t*.12,0]),...[[.3,.28,.36],[.48,.23,.34],[.66,.17,.32],[.84,.1,.32]].map(([e,r,i])=>J(a8(t*r,t*i),n[0],n[1],[0,t*e,0],[0,Tb()*6,0]))]},u8=()=>{let e=Eb(.24,.4),t=[`#35603c`,`#7fa862`];return[J(new hc(e*.12,e*.8,4,9),...t,[0,e*.5,0]),J(new hc(e*.075,e*.3,4,8),...t,[e*.27,e*.68,0]),J(new hc(e*.07,e*.16,4,8),...t,[e*.14,e*.52,0],[0,0,1.57]),J(new hc(e*.07,e*.2,4,8),...t,[-e*.24,e*.52,0]),J(new hc(e*.065,e*.1,4,8),...t,[-e*.12,e*.4,0],[0,0,1.57])]},d8=()=>{let e=Eb(.45,.65);return[J(new md(new rl([[0,0,0],[.04,e*.5,0],[.13,e,0]].map(e=>new L(...e))),8,.022,7),`#5a4028`,`#947048`),...Array.from({length:7},(t,n)=>{let r=n*.9;return J(new dd(.17,8,5),`#3f6a30`,`#86a84c`,[.13+Math.cos(r)*.13,e-.02,Math.sin(r)*.13],[0,-r,-.45],[1,.12,.28])})]},f8=(e,t)=>()=>{let n=Eb(.05,.13);return[J(r8(new dd(n,16,12),.7,2/n),e,t,[0,n*.35,0],[0,Tb()*6,0],[1.2,.75,1])]},p8=()=>Array.from({length:5},()=>{let e=Eb(.16,.34);return J(t8(.005,.011,e,5),`#4c5a2c`,`#a3a45c`,[Eb(-.07,.07),e/2,Eb(-.07,.07)],[Eb(-.2,.2),0,Eb(-.2,.2)])}),m8=(e,t)=>new md(new rl(e.map(e=>new L(...e))),9,t,7),h8=()=>{let e=[`#2c2426`,`#6b5a52`];return[J(m8([[0,0,0],[.03,.2,0],[-.04,.4,.02],[.05,.64,0]],.03),...e),J(m8([[-.02,.32,0],[-.16,.42,.03],[-.2,.6,0]],.016),...e),J(m8([[0,.22,0],[.15,.32,.03],[.22,.5,.02]],.015),...e),J(m8([[.02,.52,0],[.14,.62,-.05],[.13,.76,-.04]],.012),...e)]},g8=()=>{let e=Eb(.7,1.25);return[J(t8(.02*e,.032*e,.16*e,8),`#9c9078`,`#ddd2b8`,[0,.07*e,0]),J(new dd(.095*e,14,8,0,6.3,0,1.7),`#7c2f58`,`#c4648f`,[0,.13*e,0],[0,0,.12],[1,.8,1])]},_8=()=>Array.from({length:4},()=>{let e=Eb(.16,.5);return J(new vc(e*.16,e,6),`#5f9cc0`,`#e8f6fc`,[Eb(-.13,.13),e*.42,Eb(-.1,.1)],[Eb(-.35,.35),Tb()*3,Eb(-.35,.35)])}),v8=[`#756e66`,`#b9b0a2`],y8=[`#6d2c22`,`#a9503a`],b8=(e,t,n,r,i=y8)=>[J(t8(r,r*1.12,n,16),...v8,[e,n/2,t]),J(t8(r*1.22,r*1.05,.07,16),...v8,[e,n,t]),J(new vc(r*1.35,r*2.6,16),...i,[e,n+r*1.3,t])],x8=()=>[J(n8(.9,.34,.7),...v8,[0,.17,0]),...Array.from({length:7},(e,t)=>[-.35,.35].map(e=>J(n8(.07,.07,.05),...v8,[-.39+t*.13,.37,e]))).flat(),J(n8(.36,.78,.34),...v8,[.05,.39,-.05]),J(new vc(.31,.34,4),...y8,[.05,.95,-.05],[0,Math.PI/4,0]),J(n8(.15,.2,.03),`#2a1c14`,`#4a3324`,[0,.1,.355]),...b8(-.45,.35,.52,.1),...b8(.45,.35,.52,.1),...b8(-.45,-.35,.62,.11),...b8(.45,-.35,.58,.11),J(t8(.007,.007,.34,5),`#4a3324`,`#6a4a34`,[.05,1.26,-.05]),J(n8(.17,.1,.012),`#c08a2c`,`#ecc05c`,[.14,1.37,-.05])],S8=()=>{let e=Eb(.8,1.15);return[J(n8(.2*e,.13*e,.15*e),`#a0907a`,`#e4d8c0`,[0,.065*e,0]),J(t8(.001,.125*e,.11*e,4),...y8,[0,.18*e,0],[0,Math.PI/4,0],[1.25,1,.95])]},C8=e=>()=>[J(new vc(.62*e,.72*e,4,9),`#a87444`,`#eccb90`,[0,.35*e,0],[0,Math.PI/4+.2,0]),...[.12,.27,.42,.56].map(t=>J(new vc((.64-t*.86)*e,.03,4),`#8d5f38`,`#c99a62`,[0,t*e,0],[0,Math.PI/4+.2,0]))],w8=()=>{let e=e8([[`#7a3a2c`,`#c87a4c`],[`#8a7a5c`,`#e6d4a8`]]);return[J(new vc(.15,.19,9),...e,[0,.09,0]),J(t8(.006,.006,.1,5),`#4a3324`,`#6a4a34`,[0,.22,0])]},T8=()=>[...[-.13,.13].flatMap(e=>[-.1,.1].map(t=>J(t8(.013,.016,.26,6),`#2e241c`,`#5c4836`,[e,.13,t]))),J(n8(.36,.03,.3),`#3f3226`,`#6b5540`,[0,.26,0]),J(n8(.26,.19,.21),`#4c3c2c`,`#85694c`,[0,.37,0]),J(t8(.001,.25,.22,4),`#3f4226`,`#8a8650`,[0,.57,0],[0,Math.PI/4,0],[1.1,1,.95]),J(n8(.06,.08,.01),`#ffb24a`,`#ffdf90`,[0,.36,.111])],E8=()=>[0,1.1,2.3,3.6,5].flatMap((e,t)=>[J(r8(n8(.1,t===2?.2:.36,.07),.25,9),`#474a42`,`#8f9280`,[Math.cos(e)*.3,t===2?.1:.18,Math.sin(e)*.3],[t===3?.3:0,-e,0])]),ex=()=>[J(t8(.2,.25,.8,18),`#5f7486`,`#c4d6e2`,[0,.4,0]),J(t8(.26,.21,.09,18),`#8fa8ba`,`#e6f0f6`,[0,.82,0]),J(new vc(.25,.5,18),`#33597c`,`#9cc6e0`,[0,1.1,0]),J(n8(.5,.26,.36),`#5f7486`,`#c4d6e2`,[.28,.13,.06]),...b8(.52,.16,.42,.085,[`#33597c`,`#9cc6e0`]),...[0,2.1,4.2].map(e=>J(n8(.04,.09,.02),`#ffb24a`,`#ffdf90`,[Math.sin(e+.5)*.215,.55,Math.cos(e+.5)*.215],[0,e+.5,0]))],tx=()=>{let e=new ad([[.98,0],[.74,.2],[.5,.52],[.33,.86],[.25,1.02],[.17,.98],[.14,.86],[0,.84]].reverse().map(([e,t])=>new I(e,t)),48),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=Math.atan2(t.getZ(e),t.getX(e)),r=1+.09*Math.sin(n*9+t.getY(e)*3)*(1-t.getY(e)*.6)+.12*(ub(Math.cos(n)*2+5,Math.sin(n)*2+t.getY(e)*3)-.5);t.setX(e,t.getX(e)*r),t.setZ(e,t.getZ(e)*r)}e.computeVertexNormals();let n=(e,t)=>new md(new rl([[.2,1],[.32,.88],[.5,.55],[.72,.24],[t,.03]].map(([t,n],r)=>new L(Math.cos(e+Math.sin(r*1.7)*.13)*t,n,Math.sin(e+Math.sin(r*1.7)*.13)*t))),22,.035,7);return[J(e,`#2b2629`,`#7c6c68`),J(t8(.17,.17,.02,20),`#ff8a2a`,`#ffd070`,[0,.92,0]),...[1.2,2.3,4.6].map((e,t)=>J(n(e,.95+t*.08),`#e2480f`,`#ffc050`))]},nx=()=>Array.from({length:4},()=>{let e=Eb(.14,.42);return J(new vc(e*.2,e,5),`#1c181f`,`#7a6f84`,[Eb(-.13,.13),e*.42,Eb(-.1,.1)],[Eb(-.35,.35),Tb()*3,Eb(-.35,.35)])}),rx=[{one:[[x8,-9.35,-3.7,1.15,.5],[S8,-8.95,1.1,1.1,.3],[S8,-9.22,1.45,1.1,1.2],[S8,-8.84,1.7,1,2.2],[S8,-9.28,.8,1.05,.9],[S8,-9.05,2.1,1.1,0]],many:[[[s8,s8,l8()],-6.4,-8,1.6,1.3,46],[[s8,l8()],-9.42,-1.4,.9,.9,20],[[s8],-9.55,4,.8,1.6,22],[[s8],-6.6,8,1.6,.9,18],[[s8],-4.9,0,.12,.5,4],[[s8],-8.2,3.2,.12,1.6,6],[[s8],-8.2,-3.2,.12,1.4,6]]},{one:[[C8(1.1),-3.36,-8,1,0],[C8(.7),-1.81,-7.6,1,.1],[w8,-.94,-8.4,1.2,0],[w8,-.6,-8,1,0],[w8,-1.28,-7.95,1,0],[d8,-.81,7.7,1,0],[d8,-.47,8.2,1.1,2],[d8,-1.21,8.4,.9,4]],many:[[[u8,u8,f8(`#7a4a2c`,`#d09a62`)],-2.55,-7.2,1.4,.6,9],[[f8(`#7a4a2c`,`#d09a62`),u8],-4.5,2.6,.12,1.4,6],[[f8(`#7a4a2c`,`#d09a62`)],-4.5,-4.2,.12,.8,5],[[u8],-1.88,7.7,1,.7,6]]},{one:[[T8,1.54,-7.8,1.25,.2],[E8,3.49,-8.2,1.1,0],[h8,.81,-7.4,1.1,0],[h8,2.55,-7.2,.95,2],[h8,.67,-8.7,1.2,4],[h8,4.03,-7.1,.9,1],[h8,.94,7.6,1,0]],many:[[[p8,p8,g8],2.42,-7.6,1.4,.9,26],[[p8,g8],.16,-4,.1,1.2,7],[[p8],.16,2.6,.1,1.4,7],[[p8,g8],2.28,7.6,1.4,.8,16]]},{one:[[ex,8.95,-1.1,1.1,-.5]],many:[[[l8(!0)],6.1,-7.3,1.2,.7,20],[[l8(!0)],8.61,1.6,.5,1.2,14],[[l8(!0)],8.57,-3.6,.4,1.4,12],[[_8],4.85,-4,.1,1.3,5],[[_8,f8(`#7f94a6`,`#dfeaf2`)],4.85,2.8,.1,1.5,6],[[l8(!0)],6.6,7.8,1.6,.8,14],[[_8],8.2,4,.12,1.2,4]]},{one:[[T8,-1.3,-8.3,1.15,.4],[E8,-3.4,-8.6,1.1,.5],[S8,-2.9,8.1,1.1,.4],[S8,-2.35,8.45,1,1.5]],many:[[[c8],-2.25,-8.1,1.9,1.1,40],[[c8],-2.25,8.3,1.9,.8,24],[[c8,c8,g8],-4.35,3,.1,1.5,7],[[c8],-4.35,-3.4,.1,1.5,7]]},{one:[[tx,2.5,-8.5,1.35,.3],[h8,1,-7.6,1,0],[h8,4,-7.5,1.1,2],[h8,1.2,8,.9,1]],many:[[[nx,f8(`#2a2629`,`#7d7076`)],2.25,-7.7,1.8,.9,16],[[nx,f8(`#2a2629`,`#7d7076`)],2.25,8,1.8,.8,14],[[f8(`#2a2629`,`#7d7076`),nx],.15,3,.1,1.5,6],[[nx],.15,-3.6,.1,1.4,5]]}],ix=e=>{let t=Ev(_6,e);return t>3?0:T6[e]-[-6.6,-2.35,2.35,6.6][t]},ax=[-1,1].flatMap(e=>y6.map(t=>[T6[t]+1.34,e*3.2])),ox=[];function sx(e){let t=[],n=(e,n,r,i,a)=>{if(rb(n,r)<.45||ax.some(([e,t])=>Math.hypot(n-e,r-t)<1.05)||T6.some(e=>[1.65,4.75].some(t=>Math.hypot(n-e,Math.abs(r)-t)<1.4)))return;let o=new bt().compose(new L(n,mb(n,r)-.02,r),new et().setFromAxisAngle(new L(0,1,0),a),new L(i,i,i)),s=e().map(e=>e.applyMatrix4(o)),c=new br;for(let e of s)e.computeBoundingBox(),c.union(e.boundingBox);ox.push([n,r,Math.max(c.max.x-c.min.x,c.max.z-c.min.z)*.5]),t.push(...s)},r=rx[Ev(_6,e)],i=ix(e);for(let[e,t,...a]of r.one)n(e,t+i,...a);for(let[e,t,a,o,s,c]of r.many)for(let r=0;r<c;r++)n(e8(e),t+i+Eb(-o,o),a+Eb(-s,s),Eb(.85,1.2),Tb()*6.3);return t}var cx=e=>ay[e].atk>1,lx=e=>`${e}’${/[aeıioöuü]$/i.test(e)?`y`:``}l${/[aıou][^aeıioöuü]*$/i.test(e)?`a`:`e`}`,ux=[{n:2,text:`2 maç kazan`,count:e=>+e.won},{n:60,text:`Toplam 60 hasar ver`,count:e=>e.dmg},{n:8,text:`8 yetenek, alan ya da ruh kullan`,count:e=>e.powers},{n:10,text:`10 rakip kart devir`,count:e=>e.down},{n:6,text:`6 destek kartı oyna`,count:e=>e.support},{n:3,text:`Sefer’de 3 kavga kazan`,count:e=>+(e.won&&e.sefer)},{n:3,text:`3 maç bitir`,count:()=>1}],dx=e=>cx(e)?{n:12,id:e,text:`${lx(ay[e].name)} 12 hasar ver`,count:t=>t.cards[e]?.dmg??0}:{n:3,id:e,text:`Sahaya 3 kere ${ay[e].name} koy`,count:t=>t.cards[e]?.played??0},fx=(e=new Date)=>e.getMonth()===11&&e.getDate()>=20?e.getFullYear()+1:!e.getMonth()&&e.getDate()<=5?e.getFullYear():0,px=[{name:`Maaş Günü`,text:`İlk turda herkese 4 fazla enerji.`,rule:{energy:4}},{name:`Protein Günü`,text:`Bütün kartlar +1 saldırı.`,rule:{atk:1}},{name:`Kask Zorunlu`,text:`Konan her kart 2 kalkanla gelir.`,rule:{ward:2}},{name:`Son Nefes`,text:`İki taraf da 12 canla başlar.`,rule:{hp:12,full:12}},{name:`Uzun Gece`,text:`İki taraf da 40 canla başlar.`,rule:{hp:40,full:40}},{name:`Herkes Sinirli`,text:`Bütün kartlar +2 saldırı.`,rule:{atk:2}},{name:`Zırhlı Kavga`,text:`Kartlar +1 saldırı ve 3 kalkanla gelir.`,rule:{atk:1,ward:3}}],mx=e=>px[gx(e,px.length)],hx=e=>Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5),gx=(e,t)=>(e%t+t)%t,_x=e=>[dx(ny[gx(e*4,ny.length)].id),ux[gx(e*2,ux.length)],ux[gx(e*2+1,ux.length)]];function vx(e,t=new Date){let n=hx(t),r=e?.day===n&&Array.isArray(e.n)&&e.n.length===3&&e.n.every(e=>Number.isFinite(e)&&e>=0);return{day:n,n:r?[...e.n]:[0,0,0],...r&&e.mac===!0&&{mac:!0}}}function yx(e,t,n,{won:r,sefer:i}){let a={won:r,sefer:i,dmg:t.dmg[n],down:t.down[n],powers:0,support:0,cards:{}},o=new Set;for(let e of t.cards(n)){let t=a.cards[iy(e.id)]??={dmg:0,played:0};t.dmg+=e.dmg}for(let t of e)t.t===`play`&&t.owner===n&&(o.add(t.uid),a.cards[iy(t.id)].played++),([`domain`,`stand`,`skill`].includes(t.t)||t.t===`clash`&&t.opens?.length===0)&&o.has(t.uid)&&a.powers++,[`event`,`place`].includes(t.t)&&t.p===n&&a.support++;return a}function bx(e,t){return _x(e.day).filter((n,r)=>{let i=e.n[r];return e.n[r]=Math.min(n.n,i+n.count(t)),i<n.n&&e.n[r]===n.n})}var xx=`
vec2 crackUv(vec2 p){return vec2(.5)+vec2(p.x,-p.y)*${(.5/(C6+1.6)).toFixed(6)};}
vec4 crack(vec2 p,vec2 hurt){ // x: kenar ışığı, y: toz, z: dipteki kor, w: çizgi
  float dmg=p.y>0.?hurt.x:hurt.y;
  if(dmg<.001)return vec4(0.); // sağlam masada doku hiç okunmaz
  vec2 u=crackUv(p);vec4 k=textureLod(tCrack,u,.5);
  float on=smoothstep(k.g,k.g+.06,dmg);
  float e=.0013,gx=textureLod(tCrack,u+vec2(e,0.),.5).r-textureLod(tCrack,u-vec2(e,0.),.5).r,gy=textureLod(tCrack,u+vec2(0.,e),.5).r-textureLod(tCrack,u-vec2(0.,e),.5).r;
  float grow=on*clamp((dmg-k.g)*3.,0.,1.),w=mix(.42,.16,grow); // yeni kırık ince, eskidikçe açılır
  return vec4((gx*.5+gy*.6)*on,k.b*on,grow*smoothstep(.76,.97,k.r),smoothstep(w,w+.16,k.r)*on);
}`;function Sx(e,t,n,r,i,a=``){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vN,vL;uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vL=position;`+a).replace(`#include <project_vertex>`,`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;vN=mat3(modelMatrix)*objectNormal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vN,vL;
`+n).replace(`#include <color_fragment>`,`#include <color_fragment>
`+r).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+i)},e.customProgramCacheKey=()=>n+r+i+a,e}var Cx=fx()>0,wx=e=>Cx?e:``,Tx=C6-b6,Ex=(tb+nb+eb*Math.PI/2)/(Math.PI/2),e5=`float around(vec2 p){vec2 q=abs(p)-vec2(${tb.toFixed(4)},${nb.toFixed(4)});
    float s=q.x<0.&&q.y>q.x?q.x+${tb.toFixed(4)}:q.y<0.?${(tb+eb*Math.PI/2).toFixed(4)}-q.y:${tb.toFixed(4)}+${eb.toFixed(4)}*atan(q.x,q.y);
    float a=s/${Ex.toFixed(4)};return sign(p.x+1e-6)*(p.y<0.?a:3.14159-a);}`,t5=e=>{let t=e.attributes.position,n=e=>Math.abs(e)<1e-4?0:Math.sign(e);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getZ(e),a=Math.hypot(r,i),o=Math.min(1,a/b6),s=(a-(b6-eb)*o)/a;t.setX(e,n(r)*tb*o+r*s),t.setZ(e,n(i)*nb*o+i*s)}return e},n5=-4.4,r5=-60,i5=`
uniform float uClock,uDay,uDusk,uCloud,uStorm,uBolt;
vec3 orbDir(float a){return normalize(vec3(cos(a)*.85,sin(a)*.33,-1.));}
vec3 air(vec3 d){
  float y=max(d.y,0.);
  vec3 c=mix(mix(hex(62.,70.,126.),hex(12.,14.,44.),smoothstep(0.,.42,y)),mix(hex(172.,204.,230.),hex(58.,120.,194.),smoothstep(0.,.34,y)),uDay);
  float s=max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(cos(uClock)*.85,0.,-1.))),0.);
  c=mix(c,mix(hex(236.,122.,78.),hex(98.,62.,126.),smoothstep(0.,.38,y)),uDusk*(.35+.6*s*s));
  return mix(c,mix(hex(24.,27.,44.),mix(hex(112.,122.,142.),hex(52.,60.,82.),smoothstep(0.,.4,y)),uDay),uStorm*.92)+uBolt*vec3(.35,.42,.6);
}
// Yukarıdan bakılan bulut denizi.
vec3 clouds(vec2 p,float dist){
  vec2 q=p*.016+vec2(uCloud,uCloud*.3);
  float w=vn(q*.8+4.)*1.6,n=fbm(q+w),m=fbm(q+w+vec2(-.22,.16));
  float lit=clamp((n-m)*3.2+.55,0.,1.);
  vec3 lo=mix(hex(34.,38.,86.),hex(134.,158.,190.),uDay),hi=mix(hex(112.,124.,190.),hex(226.,230.,234.),uDay);
  lo=mix(lo,hex(92.,56.,112.),uDusk*.7);hi=mix(hi,hex(246.,158.,112.),uDusk*.75);
  vec3 c=mix(lo,hi,lit)*(1.-.52*uStorm);
  return mix(mix(hex(22.,28.,62.),hex(84.,118.,146.),uDay),c,smoothstep(.24,.44,n)); // seyrek yerde aşağıdaki vadi
}
`,a5=(e,t,n)=>new mc(e,t,n),o5=118,s5=34,c5=(e,t)=>{let n=0,r=.5,i=1;for(let a=0;a<5;a++){let a=(1-Math.abs(ub(e,t)*2-1))**2;n+=a*r*i,i=lb(a*1.6),e=e*2.07+11.3,t=t*2.07+5.7,r*=.5}return n};function l5(e,t){let n=Math.hypot(e,t),r=o5+(ub(e*.04+7,t*.04)-.5)*46;return n5+cb(lb((n-s5)/40))*((ub(e*.045,t*.045)-.45)*3.6+(ub(e*.16,t*.16)-.5)*1.3)-Math.max(0,n-r+12)**1.6*.55}function u5(e,t){let n=Math.hypot(e,t),r=cb(lb((n-230)/190))*(1-.35*cb(lb((n-720)/160))),i=ub(e*.006+3,t*.006+9)*.7;return-96+r*(44+128*c5(e*.0046+i+2.3,t*.0046-i+6.1)**1.35+34*Math.exp(-((e-60)**2+(t+520)**2)/14e3))}function d5(e,t,n,r,i=0,a=Math.PI*2){let o=[],s=[],c=[],l=new L;t.forEach((t,u)=>{for(let d=0;d<=n;d++){let f=i+d/n*(a-i),p=Math.sin(f)*t,m=Math.cos(f)*t,h=e(p,m);if(o.push(p,h,m),l.set(h-e(p+r,m),r,h-e(p,m+r)).normalize(),s.push(l.x,l.y,l.z),u&&d<n){let e=u*(n+1)+d,t=e-n-1;c.push(t,e,t+1,t+1,e,e+1)}}});let u=new ta;return u.setAttribute(`position`,new H(o,3)),u.setAttribute(`normal`,new H(s,3)),u.setIndex(c),u}var f5=7,p5=()=>(f5=f5*16807%0x7fffffff)/0x7fffffff,m5=(e,t)=>e+p5()*(t-e);function h5(e,t,n,r,i,a){let o=new sd(1,1,e,t),s=o.attributes.position,c=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXYZ(e,...n(c.getX(e),c.getY(e)));o.computeVertexNormals();let l=Array.from({length:o.index.count},(e,t)=>[c.getX(o.index.getX(t)),c.getY(o.index.getX(t))]),u=J(o,r,i);return a&&l.forEach(([e,t],n)=>{let r=a(e,t);r&&r.toArray(u.attributes.color.array,n*3)}),u}var g5=e=>new V(e),_5=[`#3a2a1e`,`#7d5c40`],v5=[`#1c1a20`,`#5a5660`],y5=[`#8a5c22`,`#e6b659`],b5=(e,t,n,r=.16)=>[J(t8(r*.8,r,n,10),..._5,[e,n/2,t]),J(new dd(r*1.9,14,10),...y5,[e,n,t])],x5=(e,t,n,r)=>{let i=g5(n),a=g5(r),o=g5(`#17101a`),s=g5(`#c8963e`),c=t*.42,l=(e,t)=>e.clone().multiplyScalar(t),u=e=>Math.floor(e*12*2)%2?i:a,d=e=>Math.abs(Math.sin(e*Math.PI*12));return[h5(96,14,(n,r)=>{let i=n*6.2832,a=e*1.12*(1-r)**1.35+.15,o=1-.035*d(n)*(1-r);return[Math.sin(i)*a*o,c+(t-c)*r-.35*d(n)*(1-r),Math.cos(i)*a*o]},n,r,(e,t)=>t<.05?s:l(u(e),.72+.28*t)),h5(96,3,(t,n)=>{let r=t*6.2832;return[Math.sin(r)*e*1.13,c-.3*d(t)-(1-n)*(.7+.8*d(t*2)),Math.cos(r)*e*1.13]},n,r,(e,t)=>t<.3?s:u(e)),h5(120,6,(t,n)=>{let r=t*6.2832,i=e*(.97+.025*Math.sin(t*6.2832*12*3));return[Math.sin(r)*i,c*n,Math.cos(r)*i]},n,r,(e,t)=>Math.abs(e-.5)>.5-.035*(1.25-t)?o:l(u(e),.45+.4*t)),...b5(0,0,t+2.4,.17),h5(10,2,(e,n)=>[e*3.4,t+.9+(n-.5)*(1.3-e*1.2)+Math.sin(e*5)*.12,Math.sin(e*6)*.25],...y5)]},S5=(e,t,n)=>{let r=[`#6e6250`,`#cdbd9c`];return[...[-1,1].map(i=>h5(16,8,(r,a)=>[(r-.5)*e,n*a-Math.sin(r*Math.PI)*.35*a,i*t*(1-a)*(1+.16*Math.sin(a*Math.PI))+i*.03],...r)),...[-1,1].map(i=>h5(8,8,(r,a)=>{let o=n*a*(1-Math.abs(r-.5)*.02);return[i*e*.485,o,(r-.5)*2*t*(1-a)]},...r,(e,t)=>i>0&&Math.abs(e-.5)<.16*(1-t*.6)?g5(`#1a1418`):null)),J(t8(.13,.13,e+1.2,8),..._5,[0,n,0],[0,0,Math.PI/2])]},C5=()=>[J(new ad([[0,0],[1.35,0],[1.62,.9],[1.72,2],[1.62,3.1],[1.35,4],[1.2,4],[1.2,3.85],[0,3.85]].map(([e,t])=>new I(e,t)),26),..._5,[0,0,0]),...[[.45,1.5],[1.3,1.7],[2.7,1.7],[3.55,1.5]].map(([e,t])=>J(new pd(t,.07,6,30),...v5,[0,e,0],[Math.PI/2,0,0],[1,1,2.4]))],w5=e=>[J(a5(3*e,3*e,3*e),`#4a3626`,`#8a6848`,[0,1.5*e,0]),...[-1,1].flatMap(t=>[-1,1].flatMap(n=>[J(a5(.4*e,3.1*e,.4*e),..._5,[t*1.4*e,1.5*e,n*1.4*e]),J(a5(3.1*e,.36*e,.4*e),..._5,[0,(1.5+t*1.36)*e,n*1.42*e]),J(a5(.4*e,.36*e,3.1*e),..._5,[t*1.42*e,(1.5+n*1.36)*e,0])]))],T5=()=>[...[-4,4].flatMap(e=>[-.5,.5].map(t=>J(t8(.17,.2,7,8),..._5,[e,3.2,0],[t,0,0]))),J(t8(.16,.16,9.4,8),..._5,[0,5.6,0],[0,0,Math.PI/2]),...[-3,-1.7,-.4,.9,2.2,3.4].flatMap((e,t)=>{let n=11+t%3*.8;return[J(t8(.09,.1,n,8),..._5,[e,n*.49,.45],[-.13,0,0]),J(new vc(.26,1.5,4,1),`#6c6e78`,`#d4d8e0`,[e,n*.98+.5,.45-n*.064],[-.13,.78,0],[1,1,.45])]}),...[[-2.4,`#4a2a5c`,`#7a4c94`],[1.6,`#6c2028`,`#a84440`]].flatMap(([e,t,n])=>[J(new dd(1.75,26,12,0,6.3,0,1.1),t,n,[e,1.75,.95],[1.32,0,0],[1,.42,1]),J(new pd(1.56,.12,8,34),...y5,[e,1.85,1.35],[-.25,0,0]),J(new dd(.4,14,8),...y5,[e,1.95,2])])],E5=()=>[...[0,2.09,4.19].map(e=>J(t8(.1,.13,4.7,8),...v5,[Math.sin(e)*.75,2.2,Math.cos(e)*.75],[Math.cos(e)*.24,0,-Math.sin(e)*.24])),J(new ad([[0,0],[.8,.12],[1.35,.6],[1.55,1.25],[1.68,1.3],[1.68,1.42],[1.45,1.42],[1.2,.95],[0,.95]].map(([e,t])=>new I(e,t)),30),...v5,[0,3.9,0]),J(new pd(.85,.07,6,24),...v5,[0,1.8,0],[Math.PI/2,0,0]),...Array.from({length:9},()=>J(r8(new dd(.34,8,6),.5,5),`#2a0f08`,`#e2561c`,[m5(-.8,.8),4.98,m5(-.8,.8)]))],e7=()=>[J(t8(1.5,1.42,.35,24),`#5a2028`,`#8c3a3c`,[0,2.5,0]),J(new pd(1.48,.07,6,28),...y5,[0,2.6,0],[Math.PI/2,0,0]),...[.5,2.07,3.64,5.21].map(e=>J(t8(.13,.17,2.5,8),..._5,[Math.sin(e)*1.05,1.2,Math.cos(e)*1.05],[-Math.cos(e)*.16,0,Math.sin(e)*.16]))],t7=(e=m5(17,34),t=e*m5(.17,.22))=>{let n=Math.round(e/1.75);return[J(t8(e*.006,e*.016,e,7),`#2c2019`,`#5c4636`,[0,e/2,0]),...Array.from({length:n},(r,i)=>{let a=i/n,o=t*(1-a)**.85+.35,s=e*(.12+.86*a),c=p5()*6,l=12+i%4;return h5(l*2,2,(t,n)=>{let r=t*6.2832+c,a=(1-n)*o*(Math.round(t*l*2)%2?.86+.14*Math.sin(t*40+i*9):.6);return[Math.sin(r)*a,s-(1-n)**1.5*o*.55+n*e*.05,Math.cos(r)*a]},`#4a6340`,`#182b22`)})]},n7=e=>[J(r8(new dd(e,22,15),.75,1.7/e),`#4d4a4c`,`#a09a94`,[0,e*.25,0],[0,p5()*6,0],[1.25,.72,1])],r7={h:25,R:5.6,deg:3,r:64};function i7(e,t,n,r,i){let a=[],o=[],s=[`#ff3b30`,`#ffb52e`,`#35d07f`,`#3d9bff`,`#ff5fd0`].map(g5),c=new L,l=(e,t,n,r,i=.24)=>a.push(J(new dd(i,8,6),r,r,[e,t,n])),u=[[-58,37],[-38,40],[-17,44],[18,44],[38,40],[58,37]].map(([e,n])=>{let[r,i]=t(e,n);return new L(r,l5(r,i)+13.3,i)});for(let e=0;e+1<u.length;e++){let[t,n]=[u[e],u[e+1]],r=Math.round(t.distanceTo(n)/1.5),i=t.distanceTo(n)*.11,a=e=>c.lerpVectors(t,n,e).setY(c.y-4*i*e*(1-e)).clone();o.push(J(new md(new rl(Array.from({length:9},(e,t)=>a(t/8))),24,.035,4),`#15120f`,`#2a2420`));for(let t=1;t<r;t++){let{x:n,y:i,z:o}=a(t/r);l(n,i-.24,o,s[(e+t)%5])}}let[d,f]=t(r7.deg,r7.r),p=l5(d,f);for(let e=0;e<84;e++){let t=e/84,n=(r7.R*(1-t)**.85+.35)*.86,r=e*.62;l(d+Math.sin(r)*n,p+r7.h*(.12+.86*t)-n*.36,f+Math.cos(r)*n,s[e%5],.3)}for(let e of[0,Math.PI/4])a.push(J(new od(1.15),`#ffd257`,`#ffe9a0`,[d,p+r7.h+.9,f],[0,0,e],[1,1,.35]));e(new U(e3(o),Sx(new ef({vertexColors:!0}),n,r,i,``))),e(new U(e3(a),Sx(new ef({vertexColors:!0}),n,r,`${i}diffuseColor.rgb*=.2;`,`totalEmissiveRadiance+=vColor.rgb*(1.+.65*sin(uTime*2.1+floor(vL.x*.7)*1.7+floor(vL.y*.7)*2.3))*mix(2.1,1.5,uDay)*(1.-uDim*.6);`)));let m=[],h=[];for(let e=0;e<1100;e++)m.push(m5(-62,62),m5(0,34),m5(-86,-17)),h.push(p5());let g=new ta;g.setAttribute(`position`,new H(m,3)),g.setAttribute(`aS`,new H(h,1)),e(new sc(g,new Cd({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`attribute float aS;uniform float uTime;varying vec3 vW;
      void main(){vec3 q=position;q.y=${n5.toFixed(1)}+mod(q.y-uTime*(1.5+aS*1.3),34.);q.x+=sin(uTime*(.5+aS)+aS*40.)*1.1;q.z+=cos(uTime*.4+aS*70.)*.7;
      vW=q;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=projectionMatrix[1][1]*(150.+130.*aS)/-m.z;}`,fragmentShader:`varying vec3 vW;uniform float uFrom,uTo,uR,uDim,uDay;
      void main(){if((length(vW.xz)<uR*30.+uR*uR*uR*uR*9.?uTo:uFrom)>.5)discard;
      gl_FragColor=vec4(mix(vec3(.62,.7,.95),vec3(1.),uDay),smoothstep(.5,.12,length(gl_PointCoord-.5))*.85*(1.-uDim*.7));}`})),4).frustumCulled=!1}var a7=()=>new Promise(e=>setTimeout(e));async function o7(e,t,n){let r=new U(t5(new ad([[b6-.02,-.2],[b6-.02,.1],[b6+.06,.18],[b6+1.3,.18],[b6+1.42,.12],[b6+1.46,0],[b6+1.46,-.5],[b6+1.3,-.62],[b6+1.3,-.78],[b6+.9,-1],[b6-1.6,-1.35],[5.6,-2.1],[4.9,-2.9],[5.1,-3.7],[6,-4.15],[6.1,n5]].map(([e,t])=>new I(e,t)).reverse(),128)),Sx(new ef,t,`uniform float uTime,uBeat;uniform vec2 uCrack;uniform sampler2D tCrack;`+wv+i5+ib+e5+xx+vb,`
    vec2 p=vW.xz;float r=${b6.toFixed(2)}-inset(p),an=around(p),ra=r+${(Ex-b6).toFixed(4)},top=smoothstep(.6,.9,vN.y);
    vec2 m=vec2(an*11.+vW.y*.6,mix(vW.y*2.2,r,top));
    float a=fbm(m*1.1),b=fbm(m*4.3+9.),vein=smoothstep(.035,.0,abs(fbm(m*.7+30.)-.5));
    vec3 c=mix(hex(46.,42.,52.),hex(92.,86.,94.),a*.8+b*.35)+vein*.05;
    float t=an/6.2832*120.,f=abs(fract(t+.5)-.5)*6.2832*ra/120.,n=floor(t+.5);
    float ten=step(abs(mod(n+.5,10.)-.5),.4),five=step(abs(mod(n+.5,5.)-.5),.4);
    float gold=smoothstep(.022,.008,f)*step(${(b6+1.1).toFixed(2)}-ten*.45-five*(1.-ten)*.25-.1,r)*step(r,${(b6+1.1).toFixed(2)});
    gold=max(gold,smoothstep(.03,.012,min(abs(r-${(b6+.2).toFixed(2)}),abs(r-${(b6+1.12).toFixed(2)}))));
    float q=an/1.5708,w=abs(fract(q+.5)-.5)*1.5708*ra; // dört yönün okları
    gold=max(gold,smoothstep(.0,.03,(r-${(b6+.32).toFixed(2)})*.42-w)*step(r,${(b6+.95).toFixed(2)})*step(.05,abs(w-(r-${(b6+.32).toFixed(2)})*.18)));
    gold*=top;gold=max(gold,smoothstep(.03,.015,abs(vW.y+.25)-.06)*(1.-top)*step(${b6.toFixed(1)},r)*step(.25,fract(an*19.)));
    c*=.72+.28*smoothstep(-1.4,.0,vW.y);
    vec3 g=grain(m*1.3);c*=1.+g.z*.55;
    vec3 V=normalize(cameraPosition-vW),up=normalize(vN+vec3(g.x,0.,g.y)*.09),RR=reflect(-V,up); // cilalı taş ve altın
    vec3 gloss=(hex(255.,236.,205.)*pow(max(dot(RR,normalize(vec3(-.42,.78,.46))),0.),60.)*.4*uDay+hex(150.,175.,215.)*pow(1.-max(dot(V,up),0.),3.)*(.08+.22*uDay))*mix(1.,2.2,gold)*(1.-uStorm*.6);
    diffuseColor.rgb=mix(c,hex(206.,158.,78.)*(.75+.4*b),gold);
    diffuseColor.rgb=mix(diffuseColor.rgb,hex(222.,231.,244.)*.8,smoothstep(.45,.7,fbm(p*1.1+7.)*(.5+.6*uStorm))*top*uStorm);
    vec4 ck=crack(p,uCrack);diffuseColor.rgb*=1.+ck.x*.8;diffuseColor.rgb=mix(diffuseColor.rgb*(1.-ck.y*.3),hex(10.,7.,9.),ck.w*.97);`,`
    totalEmissiveRadiance+=gloss*(1.-ck.w)+mix(hex(255.,120.,40.),hex(255.,64.,30.),uBeat)*ck.z*(.28+2.*uBeat)+hex(255.,60.,30.)*ck.y*uBeat*.14;
    // ibre: güneş gündüz altın, ay gece gümüş rengi iz bırakarak kenarda döner
    float at=mod(uClock-an-1.5708,6.2832);
    totalEmissiveRadiance+=mix(hex(190.,205.,255.),hex(255.,190.,80.),uDay)*top*(exp(-at*3.)*.32+smoothstep(.03,.01,min(at,6.2832-at))*1.6);`));r.receiveShadow=!0,r.castShadow=!0,e.add(r);let i=`float bump=0.;uniform float uFrom,uTo,uR,uTime,uDim;${wv}${i5}
    float dw(){return uR<=0.?1e4:length(vW.xz)+(vn(vW.xz*.7+uTime*.6)-.5)*2.5;}`,a=`float d_=dw(),R_=uR*30.+uR*uR*uR*uR*9.;if((d_<R_?uTo:uFrom)>.5)discard;`,o=`if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;`,s=(t,n=1)=>(t.renderOrder=n,e.add(t),t),c=(e,t)=>Math.floor((Math.atan2(e,t)/(Math.PI*2)+1)*12)%12,l=Array.from({length:24},()=>[]),u=[],d=[],f=(e,t,n,r=0,i=1,a=0)=>{let o=new bt().compose(new L(t,l5(t,n)-.05,n),new et().setFromAxisAngle(new L(0,1,0),r),new L(i,i,i));l[c(t,n)+(Math.hypot(t,n)>45?12:0)].push(...e.map(e=>e.applyMatrix4(o))),a&&Math.hypot(t,n)<38&&d.push([t,n,a])},p=(e,t)=>[Math.sin(e*Math.PI/180)*(t+(t<45?Tx:0)),-Math.cos(e*Math.PI/180)*t],m=e=>-e*Math.PI/180;for(let[e,t,n,r,i,a]of[[-25,76,11,17,`#4b3468`,`#cbbd9e`],[29,80,12,18,`#7a2a30`,`#cbbd9e`],[-58,72,9,14,`#cbbd9e`,`#7d6a4c`],[66,70,9,14,`#2f4a5e`,`#cbbd9e`]])f(x5(n,r,i,a),...p(e,t),m(e));for(let[e,t,n]of[[-41,60,1.2],[-9,92,1.9],[13,96,1.1],[44,58,2],[-80,52,1.4],[88,50,1.9],[-100,62,1.7],[108,60,1.3]])f(S5(11,4.4,7),...p(e,t),m(e)-Math.PI/2+(n-1.55));for(let e of[-31,31,-66,66,-112,112]){let[t,n]=p(e,20.5);f(E5(),t,n,e,1,2.4),u.push([t,.5999999999999996,n,3.4])}for(let[e,t,n]of[[-49,26,.2],[50,27,-.25]])f(T5(),...p(e,t),m(e)+n,1,4.6);for(let[e,t,n]of[[74,25,0],[81,27.5,0],[78,23,1],[-84,26,1],[-78,24,0],[-90,23.5,.8],[99,24,1.1]])f(n?w5(n):C5(),...p(e,t),e,1,2.6);f(w5(.7).map(e=>e.translate(.2,3,.1)),...p(78,23),.4);for(let e of[-94,-133,91,131])f(e7(),...p(e,15.2),e,1,1.9);for(let e=0;e<26;e++){let t=m5(27,104),n=m5(14,160)*(e%2?1:-1);f(n7(m5(.5,2.6)),...p(n,t),0,1,1.6)}for(let e=0;e<46;e++){let t=(e%2?1:-1)*(15+e/46*135+m5(-3,3));f(t7(),...p(t,m5(92,112)),p5()*6)}Cx&&f(t7(r7.h,r7.R),...p(r7.deg,r7.r),0,1,0),await a7();let h=[];for(let[e,t,n]of[[-17,44,`#4b3468`],[18,44,`#7a2a30`],[-38,40,`#7a2a30`],[38,40,`#4b3468`],[-58,37,`#4b3468`],[58,37,`#7a2a30`]]){let[r,i]=p(e,t),a=m(e);f([...b5(0,0,13.5,.17),J(t8(.1,.1,4.6,8),..._5,[0,12.5,.1],[0,0,Math.PI/2]),J(t8(.7,.9,.3,16),...v5,[0,.15,0])],r,i,a,1,1.3),h.push(h5(16,30,(e,t)=>[(e-.5)*4,12.4-(1-t)*7.6-(1-Math.abs(e-.5)*2)*(1-t)*1.4,.3],`#fff`,`#fff`,(e,t)=>new V(e,t,+(n===`#7a2a30`))).applyMatrix4(new bt().makeRotationY(a).setPosition(r,l5(r,i),i)))}let g=`
    vec3 turf(vec2 p){ // yayla çimeni: açık koyu yamalar, kuru ot, toprak
      float a=fbm(p*.11),b=fbm(p*.9+7.),d=vn(p*vec2(7.,3.));
      vec3 c=mix(hex(66.,84.,44.),hex(128.,132.,76.),smoothstep(.25,.75,a*.6+b*.4));
      c=mix(c,hex(150.,136.,92.),smoothstep(.55,.8,b)*.45);
      ${wx(`c=mix(c,mix(hex(176.,190.,214.),hex(236.,241.,248.),.35+.65*fbm(p*.35+20.)),smoothstep(.2,.46,a*.65+b*.45)*.94);d=mix(d,.62,.7);`)}
      return c*(.78+.36*d);
    }`;await a7();let _=(e,t,n,r=1)=>Array.from({length:n+1},(i,a)=>e+(t-e)*(a/n)**r),[v,y]=await Sb(n,[new gc(35,48).rotateX(-Math.PI/2)],s5,g+ib,`
    vec2 p=vW.xz;float r=length(p);
    c=turf(p);bump=fbm(p*2.4)*.16+vn(p*vec2(9.,4.))*.05;
    float mud=smoothstep(29.,19.,r+(fbm(p*.35)-.5)*16.); // çiğnenmiş toprak
    vec3 soil=mix(hex(84.,66.,48.),hex(132.,108.,80.),fbm(p*1.3))*(.8+.35*vn(p*8.));
    c=mix(c,soil,mud*${Cx?`smoothstep(.42,.66,fbm(p*.8+5.))*.8`:`.9`});bump=mix(bump,fbm(p*1.7)*.22,mud); // karda ancak ayak izlerinden toprak görünür
    vec2 g=p*1.1,i=floor(g);float pr=h21(i),pb=length(fract(g)-.5-(vec2(h21(i+3.),h21(i+8.))-.5)*.5)-.08-.14*pr; // çakıl
    float peb=smoothstep(.03,.0,pb)*step(.62,pr);c=mix(c,mix(hex(104.,98.,94.),hex(160.,150.,140.),h21(i+5.)),peb);bump+=peb*.08;
    // halı: bordo zemin, lacivert ve altın bordür, baklava dizisi
    vec2 H=vec2(${(17.4+Tx).toFixed(2)},15.2),e=H-abs(p);float in_=min(e.x,e.y);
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
`)}`);s(new U(d5(l5,_(4,140,46,1.5),160,.4),Sx(new ef,{...t,tCol:{value:v},tNor:{value:y}},i+`uniform sampler2D tCol,tNor;`+g,`${a}
    vec2 p=vW.xz;float r=length(p),k=smoothstep(${29 .toFixed(1)},${33 .toFixed(1)},r);vec2 uv=vec2(.5)+vec2(p.x,-p.y)*${(.5/s5).toFixed(6)};vec3 c=vec3(0.);
    if(k<1.){c=texture2D(tCol,uv).rgb;c*=c;}
    if(k>0.){vec3 t=turf(p);t=mix(t,mix(hex(88.,82.,80.),hex(140.,132.,124.),vn(p*.8+vW.y)),smoothstep(.2,.4,1.-normalize(vN).y));c=mix(c,t,k);}
    diffuseColor.rgb=c;`,`if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;if(k<1.)normal=normalize(mix((viewMatrix*vec4(texture2D(tNor,uv).xyz*2.-1.,0.)).xyz,normal,k));`))).receiveShadow=!0,await a7();let b=`${a}{float gr=vn(vec2(vL.x+vL.z*.7,vL.y*.35)*6.)*.6+vn(vL.xy*2.3+vL.z)*.4;diffuseColor.rgb*=.74+.5*gr;}`,x=()=>new ef({vertexColors:!0,side:2}),S=Sx(x(),t,i,b+wx(`{float hot=1e3;${u.map(([e,,t])=>`hot=min(hot,length(vW.xz-vec2(${e.toFixed(2)},${t.toFixed(2)})));`).join(``)}
    diffuseColor.rgb=mix(diffuseColor.rgb,hex(228.,235.,245.)*(.66+.2*vn(vW.xz*1.9)+.1*vn(vW.xz*7.3)),smoothstep(.36,.74,normalize(vN).y+(vn(vW.xz*1.7+vW.y)-.5)*.55)*.9*step(2.2,hot));}`),o);for(let e of l)e.length&&s(new U(e3(e),S));s(new U(e3(h),Sx(x(),t,i,`${a}
    vec2 q=vec2(abs(vColor.r-.5)*4.,(vColor.g-.56)*8.2);vec3 gold=hex(206.,158.,78.);
    vec3 c=mix(hex(66.,46.,96.),hex(118.,38.,44.),vColor.b)*(.72+.35*vColor.g);
    float hx=max(q.x*.866+abs(q.y)*.5,abs(q.y)),lo=(vColor.g+.18*(1.-q.x*.5))*7.6; // altıgen arma, sivri uç
    float g=max(smoothstep(1.76,1.8,q.x),smoothstep(.03,.01,abs(q.x-1.58)-.03));
    g=max(g,smoothstep(.04,.015,abs(hx-1.12)-.07));g=max(g,smoothstep(.03,.0,q.x+abs(q.y)*.55-.42));g=max(g,step(.97,vColor.g));
    diffuseColor.rgb=mix(c,gold,g)*(.86+.2*vn(vL.xy*16.));`,o,`{float w=smoothstep(1.,.1,color.g);transformed.z+=w*(1.1+sin(uTime*1.9+color.g*6.+position.x*.5)*.6+sin(uTime*3.1+color.r*5.+color.g*9.)*.18);transformed.x+=w*sin(uTime*1.3+position.z+color.g*4.)*.25;}`))).frustumCulled=!1,await a7();let C=Array.from({length:12},()=>({position:[],color:[],normal:[]})),w=g5(Cx?`#66705c`:`#3c5228`),T=g5(Cx?`#dfe5ea`:`#a0a45c`),E=new V;for(let e=0;e<2600;e++){let e=p5()*6.2832,t=21+62*p5()**1.5,n=Math.sin(e)*t,r=Math.cos(e)*t;if(Math.abs(n)<18.5+Tx&&Math.abs(r)<16||ub(n*.35,r*.35)<.4)continue;E.lerpColors(w,T,p5());let{position:i,color:a,normal:o}=C[c(n,r)];for(let e=0;e<3;e++){let e=p5()*6.2832,t=m5(.6,1.7),s=n+m5(-.4,.4),c=r+m5(-.4,.4),l=l5(s,c)-.05,u=.07,d=Math.cos(e),f=Math.sin(e),p=t*m5(.2,.5),m=[s-f*p*.35,l+t*.6,c+d*p*.35],h=[s-f*p,l+t,c+d*p];i.push(s-d*u,l,c-f*u,s+d*u,l,c+f*u,...m,s-d*u*.2,l,c-f*u*.2,...m,...h),i.splice(-9,9,m[0]-d*u*.7,m[1],m[2]-f*u*.7,m[0]+d*u*.7,m[1],m[2]+f*u*.7,...h);for(let e of[w,w,E,E,E,E])a.push(e.r,e.g,e.b);for(let e=0;e<6;e++)o.push(0,1,0)}}let D=Sx(x(),t,i,a,o);for(let e of C){let t=new ta;for(let n in e)t.setAttribute(n,new H(e[n],3));s(new U(t,D))}await a7();let O=[],ee=[];for(let[e,t,n,r]of u)for(let[i,a]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])O.push(e,t,n),ee.push(i,a,r);let k=new ta;k.setAttribute(`position`,new H(O,3)),k.setAttribute(`aQ`,new H(ee,3)),s(new U(k,new Cd({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 aQ;uniform float uDay;varying vec3 vW;varying vec2 vQ;
      void main(){vQ=aQ.xy;vW=position;vec4 m=modelViewMatrix*vec4(position,1.);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz+vec3(0.,.35,0.));
      m.xyz+=vec3(1.,0.,0.)*aQ.x*aQ.z*.5+up*(aQ.y*aQ.z*mix(1.35,1.,uDay)-.35);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 vW;varying vec2 vQ;uniform float uFrom,uTo,uR,uTime,uDim;${wv}${i5}
      void main(){if((length(vW.xz)<uR*30.+uR*uR*uR*uR*9.?uTo:uFrom)>.5)discard;
      float o=vW.x*3.,y=vQ.y;vec2 q=vec2(vQ.x*1.5+o,y*2.2-uTime*2.4);float n=fbm(q)*.75+vn(q*3.1)*.25;
      float w=(1.-y)*(.35+.65*smoothstep(0.,.22,y)),f=smoothstep(.0,.5,w-abs(vQ.x+(n-.5)*.7*y)*1.25-(n-.35)*y*1.1);
      vec3 c=mix(vec3(1.3,.2,.02),vec3(2.4,1.35,.4),smoothstep(.35,1.,f));
      gl_FragColor=vec4(c*f*mix(1.2,.75,uDay)*(1.-uDim*.6),1.);}`})),3).frustumCulled=!1,Cx&&i7(s,p,t,i,a);let te=Sx(new ef,t,i,`${a}
    float r=length(vW.xz),ny=normalize(vN).y;
    if(vW.y<${r5.toFixed(1)}+fbm(vW.xz*.03+uCloud*2.)*16.)discard;
    float a=fbm(vW.xz*.045),b=fbm(vec2(vW.x+vW.z,vW.y*1.6)*.16);bump=(b*1.8+a*2.5)*smoothstep(900.,300.,r);
    vec3 rock=mix(hex(48.,50.,62.),hex(124.,116.,112.),smoothstep(.2,.75,b*.75+.25*a))*(.86+.14*sin(vW.y*.9+a*14.));
    vec3 wood=mix(hex(34.,52.,40.),hex(76.,88.,54.),a);
    vec3 c=mix(rock,wood,smoothstep(6.,-24.,vW.y+(a-.5)*40.)*smoothstep(.42,.66,ny));
    c=mix(c,hex(222.,228.,236.),smoothstep(2.,26.,vW.y+(a-.5)*40.)*smoothstep(.5,.62,ny+(b-.5)*.5));
    float hz=clamp(r/2600.+smoothstep(14.,${r5.toFixed(1)},vW.y)*.62,0.,.95);
    diffuseColor.rgb=c*(1.-hz);`,`totalEmissiveRadiance+=air(vec3(vW.x,18.,vW.z)/r)*hz*(1.-uDim);
    {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
    normal=normalize(abs(det)*normal-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));}if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;`);for(let e=0;e<12;e++)s(new U(d5(u5,_(210,930,56,1.15),32,2.5,e/12*Math.PI*2,(e+1)/12*Math.PI*2),te))}var s7=6.4,c7={front:1.65,back:4.75},l7=e=>T6[e],u7=(e,t,n)=>new L(l7(t),0,c7[n]*(e===0?1:-1)),d7=new ar,f7=new _p(38,1,.3,1400),p7=new Cv({antialias:!1,depth:!1,powerPreference:`high-performance`});p7.toneMapping=7,p7.shadowMap.enabled=!0,p7.shadowMap.autoUpdate=!1;var m7=matchMedia(`(pointer: coarse)`).matches,h7=(()=>{let e=p7.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return/Windows/.test(navigator.userAgent)&&/Intel(?!.*Arc)|Radeon(\(TM\))? (Vega|\d+M|Graphics)/i.test(n)})(),g7=!m7&&!h7,_7=new bp(`#d3dbff`,1.75);_7.position.set(-7,14,6),_7.castShadow=!0,_7.shadow.mapSize.setScalar(m7?1024:g7?4096:2048),Object.assign(_7.shadow.camera,{left:-1.7-C6,right:C6+1.7,top:12.4,bottom:-12.4,far:44+(C6-b6)*2}),_7.shadow.bias=-6e-4,_7.shadow.normalBias=.03;var v7=new ap(`#a9b0ee`,`#5b4488`,1.15);d7.add(_7,v7);var y7={tGrain:_b,uStorm:{value:0},uBolt:{value:0},uBeat:{value:0},uCrack:{value:new I},tCrack:{value:null},uTorch:{value:Array.from({length:8},()=>new L)}},b7={2:{sun:`#ffeee8`,si:2.3,sky:`#ffd0c6`,gr:`#a04a60`,hi:1.6},3:{sun:`#ffd98a`,si:2.1,sky:`#ffe2a0`,gr:`#7a5228`,hi:1.6},4:{sun:`#d5ebff`,si:2.1,sky:`#7fc4ff`,gr:`#2a2a90`,hi:1.8}},x7={value:0};n2.add((e,t)=>x7.value=t);var S7=`
uniform float uStorm,uBeat;uniform vec3 uTorch[8];uniform vec2 uCrack;uniform sampler2D tCrack;
uniform float uLane,uMid,uFrom,uTo,uR,uTime;uniform vec2 uOrigin,uCF,uCT; uniform vec4 uHi;uniform vec3 uOwn;uniform vec2 uEdge;uniform sampler2D tLand,tNorm;vec3 rough=vec3(0.);
${wv}${vb}${bb}${ib}${xx}
vec2 mapUv(vec2 p){return vec2(.5,.5)+vec2(p.x/${w6.toFixed(5)},-p.y)*${(.5/b6).toFixed(6)};}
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
  if(st>4.5){ // mor: kürenin oyduğu iz, içinde boşluk, kenarında sönmeyen akım
    float a=abs(p.x+.5*(fbm(vec2(p.y*.8,3.))-.5)),n=fbm(p*.7+vec2(0.,uTime*.25));
    vec3 c=mix(hex(12.,5.,30.),hex(66.,26.,138.),n)*(.3+.7*smoothstep(.2,1.4,a));
    c+=hex(176.,96.,255.)*exp(-abs(a-1.12)*8.)*(.65+.35*sin(uTime*3.+p.y*2.5));
    c+=mix(hex(255.,56.,90.),hex(64.,140.,255.),step(0.,p.x))*smoothstep(.03,.0,abs(fbm(p*1.1+uTime*.07+20.)-.5))*.5;
    return c+stars(p*2.4,.12)*vec3(1.1,.9,1.4);
  }
  // uyku: derin su
  float a=0.;vec2 q=p*1.1;
  for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.3+uTime*.5),cos(q.x*1.2-uTime*.4))*.6;a+=1.-abs(sin(q.x+q.y));}
  vec3 c=mix(hex(12.,18.,74.),hex(38.,82.,176.),fbm(p*.5+uTime*.05));
  return c+hex(110.,200.,255.)*pow(a/3.,5.)*1.1+stars(p*2.2,.1)*vec3(.8,.9,1.3);
}
float edgeDist(vec2 p){return uR<.01?99.:length(p-uOrigin)+(vn(p*1.4+uTime*.6)-.5)*1.1;}
vec3 weather(vec2 p,vec3 c,inout vec3 glow){
  if(uStorm>.001){
    float sh=smoothstep(.34,.62,fbm(p*.1+uTime*vec2(.2,.06))); // geçen bulutların gölgesi
    c*=mix(1.,.5+.62*sh,uStorm*.8);
    vec2 w=rot(.32)*p; // masanın üstünde sürüklenen kar
    float n=fbm(vec2(w.x*.3-uTime*1.5,w.y*1.6+sin(w.x*.6+uTime*.4)*.5)),m=vn(vec2(w.x*1.3-uTime*6.,w.y*7.));
    c=mix(c,hex(214.,224.,240.)*.8,smoothstep(.5,.8,n)*(.5+.5*m)*uStorm*.55);
    float lie=fbm(p*.7+3.)*2.6*uStorm-inset(p); // kenarda biriken kar
    c=mix(c,hex(222.,231.,244.)*(.72+.2*vn(p*5.)),smoothstep(-.1,.5,lie)*uStorm*.85);
  }
  float lit=0.;
  for(int i=0;i<8;i++){vec2 q=p-uTorch[i].xy;lit+=uTorch[i].z/(1.+dot(q,q)*dot(q,q)*.035+dot(q,q)*.22);}
  glow+=(c*.85+.012)*hex(255.,176.,104.)*lit*(.3+.75*uStorm);
  vec4 k=crack(p,uCrack);
  c*=1.+k.x*.9;
  c*=1.-k.y*.35;
  c=mix(c,hex(14.,9.,12.),k.w*.97);
  glow+=mix(hex(255.,120.,40.),hex(255.,64.,30.),uBeat)*k.z*(.28+2.*uBeat)+hex(255.,60.,30.)*k.y*uBeat*.15;
  return c;
}
vec3 ground(vec2 p,out vec3 glow){
  float d=edgeDist(p);
  bool inside=d<uR;
  float st=inside?uTo:uFrom;
  glow=vec3(0.);
  vec3 base;
  if(st<1.5){
    vec4 t=texture2D(tLand,mapUv(p));base=t.rgb*t.rgb;
    rough=grain(p)*(1.-t.a);
    base*=1.+rough.z*.3;
    if(t.a>.02){ // bataklık suyu: kayan parıltı ve kabarcıklar
      vec2 w1=grain(p*.3+uTime*.02).xy,w2=grain(p.yx*.42-uTime*.027).xy;
      float sheen=smoothstep(.42,.7,fbm(rot(.6)*p*1.1+vec2(uTime*.12,-uTime*.08)));
      vec2 i=floor(p*1.7);float r=h21(i+2.),life=fract(uTime*.3+r*7.);
      vec3 V=normalize(cameraPosition-vW),n=normalize(vec3((w1+w2)*.5,3.2).xzy),R=reflect(-V,n);
      float fr=.05+.95*pow(1.-max(dot(V,n),0.),4.);
      base=mix(base,mix(hex(150.,170.,190.),hex(92.,128.,176.),clamp(R.y,0.,1.)),t.a*fr*.75)+t.a*hex(255.,236.,200.)*pow(max(dot(R,vec3(-.42,.78,.46)),0.),220.)*1.6;
      base+=t.a*(hex(56.,104.,96.)*sheen*.35+smoothstep(.03,.0,abs(length(fract(p*1.7)-.5)-life*.35))*(1.-life)*step(.7,r)*.12);
    }
    base=weather(p,base,glow);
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
  float e=min(inset(p)-.12,min(uEdge.x>.5?p.x+wob(p)-(uLane-${v6}.)*${x6.toFixed(2)}:9.,uEdge.y>.5?(uLane+1.-${v6}.)*${x6.toFixed(2)}-p.x-wob(p):9.));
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
`,C7=y6.map(e=>({uLane:{value:e},uMid:{value:T6[e]},uFrom:{value:0},uTo:{value:0},uR:{value:0},uTime:x7,uOrigin:{value:new I},uCF:{value:new I},uCT:{value:new I},uHi:{value:new gt(0,0,0,0)},uOwn:{value:new V},...y7,uEdge:{value:new I}})),w7=S7.replace(/vec3 domain\([^]*?\n}/,`vec3 domain(float st,vec2 p){return vec3(0.);}`),T7=[];async function E7(){await rC(new U(T7[0][0].geometry,T7[0][1]));for(let[e,t]of T7)e.material.dispose(),e.material=t}var e9=[],t9=y6.map(e=>Cy(e3(sx(e)))),n9={value:null},r9={value:null};for(let e of y6){Object.assign(C7[e],{tLand:n9,tNorm:r9});let t=t=>Sx(new ef,C7[e],t,`vec3 lit;diffuseColor.rgb=ground(vW.xz,lit);`,`totalEmissiveRadiance+=lit;normal=normalize((viewMatrix*vec4(texture2D(tNorm,mapUv(vW.xz)).xyz*2.-1.+vec3(rough.x,0.,rough.y)*.35,0.)).xyz);`),n=new U(hb(e,.2),t(w7));T7.push([n,t(S7)]);let r=new U(t9[e],Sx(new ef({vertexColors:!0}),C7[e],S7,`float d_=edgeDist(vW.xz);if((d_<uR?uTo:uFrom)>1.5)discard;
    // Yeşiller yaprak kümesi, kalanı taş, sıva ve ahşap pürüzü alır.
    float leaf=smoothstep(1.1,1.5,vColor.g/max(vColor.r,vColor.b)),g1=vn(vL.xz*30.+vL.y*37.),g2=vn(vL.xy*74.+vL.z*61.);
    float ruf=mix(g1*.004+g2*.002,g1*.022+g2*.012,leaf);
    diffuseColor.rgb*=mix(.82+.24*g1+.12*g2,.5+.55*g1+.42*g2,leaf);diffuseColor.rgb*=1.-uStorm*.12;diffuseColor.rgb=mix(diffuseColor.rgb,hex(228.,235.,245.)*.85,smoothstep(.35,.75,normalize(vN).y+(vn(vW.xz*3.)-.5)*.5)*uStorm*.8);`,`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
      normal=normalize(abs(det)*normal-sign(det)*(dFdx(ruf)*r1+dFdy(ruf)*r2));}if(uR>.01)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-uR)*3.)*2.;`));e9.push(r);for(let e of[n,r])e.castShadow=e.receiveShadow=!0,d7.add(e)}var i9=2.1,a9=i9+Math.PI,o9={uTime:x7,uFrom:{value:0},uTo:{value:0},uR:{value:0},uDim:{value:0},uClock:{value:i9},uDay:{value:1},uDusk:{value:0},uCloud:{value:0},...y7};n2.add(e=>o9.uCloud.value+=e*(.012+.09*(1-o9.uDay.value)+.06*y7.uStorm.value));var s9=new U(new dd(1200,48,32),new Cd({side:1,depthWrite:!1,uniforms:o9,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
  uniform float uTime,uFrom,uTo,uR,uDim;varying vec3 vD;${wv}${i5}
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
      float g=atan(d.x,-d.z),k=smoothstep(2.5,3.14159,abs(g))*.5,c=fbm(vec2(g*2.6+uCloud*2.2,d.y*11.-uCloud*.3));
      if(k>0.)c=mix(c,fbm(vec2((g-sign(g)*6.28319)*2.6+uCloud*2.2,d.y*11.-uCloud*.3)),k); // arkada iki uç birbirine karışır, dikiş görünmez
      vec3 cl=mix(mix(hex(52.,58.,110.),hex(240.,242.,244.),uDay),hex(255.,150.,104.),uDusk*.7);
      cl=mix(cl,mix(hex(26.,28.,44.),hex(86.,94.,112.),uDay)*(.55+.9*c)+uBolt*vec3(.7,.8,1.2)*c,uStorm);
      return mix(s,cl,mix(smoothstep(.46,.72,c)*smoothstep(.75,.3,d.y)*.8,smoothstep(.2,.5,c)*.96,uStorm)*smoothstep(.0,.07,d.y));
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
  }`}));s9.renderOrder=2,d7.add(s9);async function c9(){_b.value=gb(),[n9.value,r9.value]=await Cb(p7,y6.map(e=>hb(e,.1)),m7?2048:g7?4096:3072),await o7(d7,o9,p7)}async function l9(e,t,n,r,i){let a=t?ey[t].n:0;for(let t of e){let e=C7[t];e.uTo.value=a,e.uOrigin.value.set(n.x,n.z),e.uCT.value.set(r.x,r.z)}await K(i,t=>e.forEach(e=>C7[e].uR.value=.02+t*21*w6),e=>e**1.7);for(let t of e){let e=C7[t];e.uFrom.value=a,e.uCF.value.copy(e.uCT.value),e.uR.value=0}}var u9=e=>new V(e),d9=(e,t,n)=>Ee.smoothstep(n,e,t),f9=0,p9=0,m9=0,h9=0;function g9(){let e=Math.sin(o9.uClock.value),t=o9.uDay.value=d9(-.12,.3,e),n=o9.uDusk.value=Math.exp(-((e*3.4)**2)),r=y7.uStorm.value*(.35+.65*o9.uDay.value),i=y7.uBolt.value,a={sun:u9(`#9fb4ff`).lerp(u9(`#fff0d6`),d9(-.02,.02,e)).lerp(u9(`#ff9450`),e>0?n*.8:0),si:e>0?2.75*d9(0,.3,e):1.25*d9(0,.3,-e),sky:u9(`#5a69b4`).lerp(u9(`#c2d8f4`),t),gr:u9(`#2c2858`).lerp(u9(`#8c8072`),t),hi:.85+.1*t};return a.sun.lerp(u9(`#a9b8dc`),r*.85).lerp(u9(`#cfe0ff`),i),a.sky.lerp(u9(`#8494bf`),r),a.gr.lerp(u9(`#4a4668`),r),a.si*=1-.55*r,a.si+=i*3.2,a.hi*=1-.12*r,a.hi+=i*.9,a}function _9(){let e=g9(),t=b7[p9]??e,n=b7[m9]??e,r=h9,i=o9.uDim.value;_7.color.set(t.sun).lerp(u9(n.sun),r),v7.color.set(t.sky).lerp(u9(n.sky),r),v7.groundColor.set(t.gr).lerp(u9(n.gr),r),_7.intensity=(t.si+(n.si-t.si)*r)*(1-i*.75),v7.intensity=(t.hi+(n.hi-t.hi)*r)*(1-i*.6);let a=Math.sin(o9.uClock.value)>0?o9.uClock.value:o9.uClock.value-Math.PI;_7.position.set(Math.cos(a)*12,4+Math.sin(a)*11.5,6)}_9();async function v9(e,t){let n=e?ey[e].n:0;if(n===f9)return;let r=n===1,i=f9===1;f9=n;let a=r?0:n,o=o9.uFrom.value,s=o9.uClock.value,c=r?Math.PI*(i2?1:5):i&&a===0?Math.PI:0;o9.uTo.value=m9=a;let l=0;await K(t,e=>{a!==o&&(o9.uR.value=.01+Math.min(1,e*(r?3:1))*3.5,h9=e);let t=c*e*e*(3-2*e);o9.uClock.value=s+t,o9.uCloud.value+=(t-l)*.32,l=t,_9()},G.lin),o9.uFrom.value=p9=a,o9.uR.value=h9=0,o9.uClock.value=r?a9:i9,_9()}async function y9(e,t){if(e&&f9>1&&await v9(null,.6),f9)return;let n=o9.uClock.value,r=e?Math.PI-.13:i9;await K(t,e=>{o9.uClock.value=n+(r-n)*e,_9()})}function b9(e,t){let n=o9.uDim.value;return K(t,t=>{o9.uDim.value=n+(e-n)*t,_9()})}var x9={pos:new L,look:new L,shake:0,roll:0,fov:38,bump:new I},S9={pos:new L,look:new L},C9=!0;async function w9(e,t,n,r=G.io){C9=!1;let i=x9.pos.clone(),a=x9.look.clone();i2&&(n=Math.min(n,.01)),await K(n,n=>{x9.pos.lerpVectors(i,e,n),x9.look.lerpVectors(a,t,n)},r)}async function T9(e=.9){await w9(S9.pos,S9.look,e),C9=!0}var E9=()=>S9.pos.length()/19,eS=e=>{i2||(x9.shake=Math.max(x9.shake,e))},tS=new _t(1,1,{type:d});tS.depthTexture=new dc(1,1,l);var nS=new _t(1,1,{depthBuffer:!1}),rS=new _t(1,1,{depthBuffer:!1,format:v}),iS=new uy(new Cd({depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:tS.depthTexture},uInv:{value:f7.projectionMatrixInverse},uK:{value:1},uAsp:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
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
  }`})),aS=new py(new I(1,1),.55,.6,1.15);aS.blendMaterial.visible=!1;var oS=new hy,sS=Object.assign(oS.uniforms,{tGlow:{value:null},tNear:{value:rS.texture},uPx:{value:new I},uGray:{value:0},uFlash:{value:0},uAb:{value:0},uFilm:{value:0},uBlack:{value:0},uRush:{value:0},uSeed:{value:0},uWave:{value:new gt(0,0,0,0)},uBlur:{value:0},uAspect:{value:1},uC:{value:new I(.5,.5)}}),cS=`gl_FragColor = texture2D( tDiffuse, vUv );`;if(!oS.material.fragmentShader.includes(cS))throw Error(`OutputPass değişmiş, efektler eklenemedi`);oS.material.fragmentShader=oS.material.fragmentShader.replace(`varying vec2 vUv;`,`varying vec2 vUv;
  uniform sampler2D tGlow,tNear;uniform vec2 uPx;uniform float uGray,uFlash,uAb,uAspect,uFilm,uBlack,uRush,uSeed,uBlur;uniform vec2 uC;uniform vec4 uWave;
  vec3 seen(vec2 p){return texture2D(tDiffuse,p).rgb+texture2D(tGlow,p).rgb;}
  float nook(vec2 p){return (texture2D(tNear,p+uPx).r+texture2D(tNear,p-uPx).r+texture2D(tNear,p+vec2(uPx.x,-uPx.y)).r+texture2D(tNear,p-vec2(uPx.x,-uPx.y)).r)*.25;}`).replace(cS,`
    vec2 at=vUv;
    if(uWave.w>0.){vec2 v=(vUv-uWave.xy)*vec2(uAspect,1.);float r=length(v),k=(r-uWave.z)*7.;at-=v/max(r,.001)/vec2(uAspect,1.)*k*exp(-k*k)*uWave.w;} // şok dalgası havayı büker
    vec3 c=texture2D(tDiffuse,at).rgb*mix(nook(at),1.,uFilm)+texture2D(tGlow,at).rgb;
    if(uBlur>0.){for(int i=1;i<8;i++)c+=seen(mix(at,uC,uBlur*float(i)/8.));c*=.125;} // darbeye doğru savrulan görüntü
    if(uAb+uGray+uFlash>0.){
      vec2 v=vUv-uC;float r=length(v*vec2(uAspect,1.));
      c.r=seen(vUv-v*uAb).r;c.b=seen(vUv+v*uAb).b;
      float on=step(.001,uGray);
      float g=dot(c,vec3(.2126,.7152,.0722));
      c=mix(c,g*vec3(.8,.9,1.15),smoothstep(uGray,uGray-.04,r)*on);
      float ring=exp(-abs(r-uGray)*26.)*on;
      c=mix(c,vec3(1.)-clamp(c,0.,1.),ring);
      c=mix(mix(c,vec3(1.),uFlash),c*(1.+uFlash*9.)+uFlash*uFlash*1.5,uFilm); // film tonunda beyaz örtü sis gibi duruyor: ışık patlar
    }
    if(uFilm>0.){ // film tonu: renk biraz çekilir, karşıtlık artar, köşeler kararır
      float L=dot(c,vec3(.2126,.7152,.0722));vec3 f=mix(vec3(L),c,.98);f=pow(max(f,0.)/.2,vec3(1.16))*.2;
      f*=1.-.55*smoothstep(.34,.8,length((vUv-.5)*vec2(1.,.82)));c=mix(c,f,uFilm);}
    if(uRush>0.){ // odak çizgileri: ortaya doğru incelen siyah hızlar
      vec2 v=(vUv-.5)*vec2(uAspect,1.);float a=atan(v.y,v.x)*24.,n=fract(sin((floor(a)+uSeed*13.)*91.7)*43758.5),r=length(v)/length(vec2(uAspect,1.)*.5);
      float g=clamp((r-.5-.4*fract(n*7.3))*2.4,0.,1.)*.5;c=mix(c,vec3(.004),step(.3,n)*step(.001,g)*smoothstep(g,g-.16,abs(fract(a)-.5))*uRush);}
    c*=1.-uBlack;
    gl_FragColor=vec4(c,1.);`);var lS=new vy,uS=`gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );`;lS.material.fragmentShader=lS.material.fragmentShader.replace(uS,`${uS}
  vec3 c=gl_FragColor.rgb,n=texture2D(tDiffuse,vUv+vec2(0.,resolution.y)).rgb,s=texture2D(tDiffuse,vUv-vec2(0.,resolution.y)).rgb,
    e=texture2D(tDiffuse,vUv+vec2(resolution.x,0.)).rgb,w=texture2D(tDiffuse,vUv-vec2(resolution.x,0.)).rgb;
  gl_FragColor.rgb=clamp(c+(c-(n+s+e+w)*.25)*.7,min(c,min(min(n,s),min(e,w))),max(c,max(max(n,s),max(e,w))));`),lS.renderToScreen=!0;var dS=(e,t)=>i2?Promise.resolve():K(t,t=>sS.uFlash.value=e*.6*(1-t),G.out),fS=!1,pS=0;function mS(){let e=innerWidth,t=innerHeight;pS>.001?f7.setViewOffset(e,t,e>t?-e*.23*pS:0,e>t?0:t*.27*pS,e,t):f7.clearViewOffset()}function hS(e){fS=e,e?(pS=1,mS()):K(1.2,e=>{pS=1-e,mS()})}function gS(e,t){let n=pS;return K(t,t=>{pS=n+(e-n)*t,mS()})}var _S=[...g7?[1.5,1.25]:[],1,.88,.76,.62],vS=()=>m7&&Math.min(innerWidth,innerHeight)<=500,yS=()=>Math.min(devicePixelRatio,vS()?3:Math.max(1.5,Math.sqrt(21e5/(innerWidth*innerHeight)))),bS=!1,xS=0,SS=0,CS=0,wS=0,TS=0,ES=6;function eC(e){if(e>250||(CS+=e>(yS()>1.5?40:20),++SS<90))return;let t=CS/SS;SS=CS=0,wS=t>.6?wS+1:0,TS=t<.1?TS+1:0,wS>=3&&xS<(vS()?1:_S.length-1)&&(xS<_S.length-2||yS()*_S[xS+1]>=1.5)?(xS++,wS=TS=0,nC()):TS>=ES&&xS>0&&(xS--,ES*=2,wS=TS=0,nC())}var tC={big:1};function nC(){let e=innerWidth,t=innerHeight,n=yS(),r=Math.min(_S[xS],Math.max(1,Math.sqrt(5e6/(e*t))/n));bS=n*Math.min(1,r)>=1.9,p7.setPixelRatio(n*r),p7.setSize(e,t);let[i,a]=[p7.domElement.width,p7.domElement.height];tS.setSize(i,a),nS.setSize(i,a);let o=bS?3:2;rS.setSize(i/o,a/o),sS.uPx.value.set(o/i,o/a),aS.setSize(i/3,a/3),lS.setSize(i,a),f7.aspect=sS.uAspect.value=e/t,mS(),f7.updateProjectionMatrix();let s=Math.min(1,Math.max(0,(1-f7.aspect)/.4)),c=(e,t)=>e+(t-e)*s,l=Math.max(_6>4?1.2:1,c(1.4,_6>4?1.4:1.26)*C6/b6/f7.aspect);tC.big=c(1,1.4),S9.look.set(0,0,c(1.35,.7)*l),S9.pos.set(0,c(16,18.3)*l,S9.look.z+c(11.6,7.4)*l),C9&&(x9.pos.copy(S9.pos),x9.look.copy(S9.look))}async function rC(e){p7.setRenderTarget(tS);let t=p7.compileAsync(e,f7,d7);p7.setRenderTarget(null),await xb(p7),await t}var iC=0;function aC(e,t=!0){if(fS){let e=(i2?0:Math.sin(x7.value*.13)*.42)-.12,t=14.5*Math.max(1,1.25/f7.aspect);x9.pos.set(Math.sin(e)*t,4.9,Math.cos(e)*t),x9.look.set(0,1.5,-1)}x9.shake*=Math.exp(-e*5);let n=()=>(Math.random()-.5)*x9.shake;f7.position.set(x9.pos.x+n(),x9.pos.y+n(),x9.pos.z+n()),f7.lookAt(x9.look),x9.roll&&f7.rotateZ(x9.roll),x9.bump.lengthSq()>1e-6&&(f7.translateX(x9.bump.x),f7.translateY(x9.bump.y)),f7.fov!==x9.fov&&(f7.fov=x9.fov,f7.updateProjectionMatrix()),s9.position.copy(f7.position),p7.shadowMap.needsUpdate=++iC%(t?m7?3:2:30)==0,p7.setRenderTarget(tS),p7.render(d7,f7),iS.material.uniforms.uK.value=f7.projectionMatrix.elements[0]/2,iS.material.uniforms.uAsp.value=f7.aspect,p7.setRenderTarget(rS),iS.render(p7),aS.render(p7,null,tS),sS.tGlow.value=aS.renderTargetsHorizontal[0].texture,oS.renderToScreen=bS,oS.render(p7,nS,tS),bS||lS.render(p7,null,nS)}var oC=new um,sC=new la(new L(0,1,0),0);function cC(e,t){oC.setFromCamera(new I(e/innerWidth*2-1,1-t/innerHeight*2),f7);let n=oC.ray.intersectPlane(sC,new L);return!n||rb(n.x,n.z)<0?null:{p:n.z>0?0:1,lane:Math.min(_6-1,Math.max(0,Math.floor((n.x+ob(n.z))/x6+v6))),row:Math.abs(n.z)<3.2?`front`:`back`}}function lC(e){let t=e.clone().project(f7);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}function uC(e,t){e.forEach((n,r)=>{n&&(C7[r].uOwn.value.setRGB(...t(n)),C7[r].uEdge.value.set(+(r>0&&e[r-1]!==n),+(r<_6-1&&e[r+1]!==n)))})}function dC(e){for(let e of C7)e.uHi.value.set(0,0,0,0);for(let t of e){let e=t.p===0?t.row===`front`?2:3:+(t.row===`front`);C7[t.lane].uHi.value.setComponent(e,t.level)}}var fC=`./ses/`,pC=.42,mC={menu:[[`mac-2`,83.9]],mac:[[`mac-1`,pC],[`mac-2`,pC]],son:[[`son`,.1]],alan:[[`alan-muzik`,.3]]},hC=4,gC={tap:[2.66,.14,2.6,`tik`],pick:[1.88,.13,2.6,`tik`],land:[5.79,.27,1.5,`tik`],shuffle:[6.57,1.05,2.4,`tik`],end:[8.79,.18,1.5,`tik`],domain:[.03,4,1.6,`alan`],hit1:[.05,.326],hit2:[.456,.364],hit3:[.9,.396],agir1:[1.376,.604],agir2:[2.06,.533],agir3:[2.673,.582],yum1:[3.335,.268],yum2:[3.683,.245],yum3:[4.008,.267],yum4:[4.355,.33],kon:[4.765,.445],cam:[5.291,.57],dokul:[5.94,.763],kalkan:[6.783,.435],para:[7.298,.515],kapi:[7.893,.394],kilic:[8.367,.32],ruzgar:[8.767,.473],yuksel:[9.32,1.92],patla:[11.32,.704],gok:[12.104,2.4],kaybet:[14.584,1.408],sifa:[16.072,1.6],don:[17.752,1.959],ruh:[19.79,2.2],cokus:[22.07,2.011],mars:[24.161,1.459],kazan:[25.7,1.1],tas:[26.88,.62],tik:[27.57,.1],ak:[.05,1.293,1,`vurus`],isir:[1.423,.45,1,`vurus`],krema:[1.953,.509,1,`vurus`],su:[2.542,1.2,1,`vurus`],siren:[0,1.3,1,`siren`],buhar:[3.822,1.294,1,`vurus`],motor:[5.196,.9,1,`vurus`],boru:[6.176,.9,1,`vurus`],kalin:[7.156,.65,1,`vurus`],kukre:[7.886,1.166,1,`vurus`]},_C={music:60,sfx:80};try{Object.assign(_C,JSON.parse(localStorage.getItem(`ses`)))}catch{}var vC={},yC=e=>vC[e]??=fetch(`${fC}${e}.mp3`).then(e=>e.arrayBuffer()).then(e=>new OfflineAudioContext(1,1,44100).decodeAudioData(e)).then(t=>bC[e]=t).catch(()=>{}),bC={};[`tik`,`alan`,`efekt`,`vurus`].forEach(yC);var Y,xC,SC,CC,wC,TC,EC=0;function ew(e,t){let n=e.sampleRate*3.4,r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),i=0;for(let e=0;e<n;e++){let r=e/n;i+=(Math.random()*2-1-i)*(.5*(1-r)**2+.03),t[e]=i*(1-r)**2.6*Math.min(1,e/900)}}let i=new ConvolverNode(e,{buffer:r}),a=new BiquadFilterNode(e,{type:`highpass`,frequency:90});return i.connect(a).connect(new GainNode(e,{gain:1.5})).connect(t),i}var tw=0,nw=null,rw={menu:0,mac:0,son:0,alan:0},iw={},aw=(e,t,n)=>{e.cancelScheduledValues(Y.currentTime),e.setTargetAtTime(t,Y.currentTime,n/3)},ow=e=>(_C[e]/100)**1.6;function sw(e,t){_C[e]=t;try{localStorage.setItem(`ses`,JSON.stringify(_C))}catch{}if(Y)for(let t of e===`sfx`?[`sfx`,`voice`]:[e])aw(xC[t].gain,ow(e),.1)}function cw(){if(!Y){Y=new AudioContext;let e=new DynamicsCompressorNode(Y,{threshold:-8,ratio:12,attack:.002,release:.15});e.connect(new GainNode(Y,{gain:.6})).connect(Y.destination),xC={music:new GainNode(Y,{gain:ow(`music`)}),sfx:new GainNode(Y,{gain:ow(`sfx`)}),voice:new GainNode(Y,{gain:ow(`sfx`)})},(CC=new GainNode(Y)).connect(e),xC.voice.connect(new GainNode(Y,{gain:1.2})).connect(e),(SC=new BiquadFilterNode(Y,{type:`lowpass`,frequency:2e4,Q:.4})).connect(xC.music).connect(CC),xC.sfx.connect(CC),TC=ew(Y,xC.sfx),wC=[0,1].map(e=>{let t=new Audio,n=new GainNode(Y,{gain:0});return t.preload=`none`,Y.createMediaElementSource(t).connect(n).connect(SC),t.ontimeupdate=()=>{!EC&&tw===e&&t.duration-t.currentTime<hC&&lw()},{el:t,gain:n,stop:0}}),nw&&lw(.4)}Y.state!==`running`&&!document.hidden&&Y.resume(),nw&&wC[tw].el.paused&&wC[tw].el.play().catch(()=>{})}for(let e of[`pointerdown`,`pointerup`,`keydown`])addEventListener(e,cw,!0);document.addEventListener(`visibilitychange`,()=>{Y&&(document.hidden?Y.suspend():Y.resume())});function lw(e=2){let t=wC[tw],n=wC[tw^=1],r=mC[nw];aw(t.gain.gain,0,e),t.stop=setTimeout(()=>t.el.pause(),e*2e3),clearTimeout(n.stop),iw[nw]&&rw[nw]--;let[i,a]=r[rw[nw]++%r.length];n.el.src=`${fC}${i}.mp3`,n.el.currentTime=iw[nw]??a,delete iw[nw],aw(n.gain.gain,1,e),n.el.play().catch(()=>{})}function uw(e){Cw||nw===e||(Y&&nw!==`menu`&&(iw[nw]=wC[tw].el.currentTime),nw=e,Y&&lw())}function dw(e,t=420){Y&&(aw(SC.frequency,t,.25),SC.frequency.setTargetAtTime(2e4,Y.currentTime+e,.35))}var fw={gir:[.05,18.3],hucum:[18.45,9.1],guc:[27.65,9.1],ruh:[36.85,5],donus:[41.95,5.4],darbe:[47.45,6.9],veda:[54.45,4.9],taht:[59.45,4.85]},pw;function mw(e,t=.05){if(Cw&&e)return;if(!EC&&Y){let e=wC[tw];aw(e.gain.gain,0,.8),e.stop=setTimeout(()=>e.el.pause(),1600)}if(EC=.3,!Y||(pw&&=(aw(pw.v.gain,0,t),pw.n.stop(Y.currentTime+t*2+.05),null),!e||!bC.film))return;let n=new AudioBufferSourceNode(Y,{buffer:bC.film}),r=new GainNode(Y,{gain:1.8});n.connect(r).connect(SC),n.start(0,...fw[e]),pw={n,v:r}}function hw(e){Y&&(aw(CC.gain,0,.05),CC.gain.setTargetAtTime(1,Y.currentTime+e,.004))}function gw(){if(mw(null,1),EC=0,!Y||!nw)return;let e=wC[tw];clearTimeout(e.stop),aw(e.gain.gain,1,2),e.el.play().catch(()=>{})}function X(e,t=1,n=0,r=1,i=0,a=0,o=0){let[s,c,l=1,u=`efekt`]=gC[Array.isArray(e)?e[Math.floor(Math.random()*e.length)]:e];if(!bC[u])return;let d=new AudioBufferSourceNode(Y,{buffer:bC[u],playbackRate:r*(1+(Math.random()-.5)*i)}),f=new GainNode(Y,{gain:l*t});o&&f.gain.setValueAtTime(l*t*.12,Y.currentTime+n).linearRampToValueAtTime(l*t,Y.currentTime+n+o),(a?d.connect(new BiquadFilterNode(Y,{type:`lowpass`,frequency:a,Q:.5})):d).connect(f).connect(xC.sfx),EC&&f.connect(new GainNode(Y,{gain:EC})).connect(TC),d.start(Y.currentTime+n,s,c)}function _w(){let e=44100,t=e*1.3,n=new AudioBuffer({length:t,sampleRate:e}),r=n.getChannelData(0);for(let n=0,i=0,a=0;n<t;n++){let t=n/e;i+=(780+330*Math.sin(t*Math.PI*2*1.55-1.4))/e;let o=i%1*2-1,s=Math.tanh(1.6*(.55*o+.6*Math.sin(i*Math.PI*2)));a+=(s-a)*.22,r[n]=a*.42*Math.min(1,t*25,(1.3-t)*6)}return n}var vw=[`hit1`,`hit2`,`hit3`],yw=[`agir1`,`agir2`,`agir3`],bw=[`yum1`,`yum2`,`yum3`,`yum4`],xw={gece:()=>{X(`cam`,.9,.35,.85),X(`su`,.9,.45)},nobet:()=>X(`mars`,1.1,.4),cs2:()=>{X(`ak`,.9,.4),X(`kalkan`,.7,1.3,1.7)},uyku:()=>X(`sifa`,1,.4,.55),mor:()=>{X(`gok`,1.4,0,.45),X(`ruzgar`,1.4,0,.3,0,2400)}},Sw={tap:()=>{X(`tap`),X(`tik`,.35)},pick:()=>X(`pick`),land:()=>{X(`land`),X(`kon`,.8)},shuffle:()=>X(`shuffle`),end:()=>{X(`end`),X(`tas`,.7)},cutin:()=>{X(`kilic`,.45),X(`ruzgar`,.7)},hit:(e=2)=>{let t=Math.min(1.2,.6+e*.1);X(vw,t,0,1,.14),e>=4&&X(yw,t,0,.9,.1)},head:()=>{X(`kalkan`,.7,0,1.7),X(`tik`,.8,.03,1.4)},burst:()=>X(`ak`,.85),throw:()=>{X(`ruzgar`,.55,0,1.5,.2),X(`kilic`,.15,0,.8)},slam:()=>{X(yw,1,0,.8,.1),X(`patla`,.6,0,.8),X(`dokul`,.35,.05)},splat:()=>{X(`krema`,1,0,1,.1),X(`kon`,.3,0,.7)},thud:()=>{X(`agir1`,.9,0,1.15),X(`kapi`,.5)},slap:()=>{X(`yum1`,.8,0,1.3),X(`kon`,.5,0,1.3)},bottle:()=>{X(`cam`,1,0,.92),X(`patla`,.35,0,1.3),X(`su`,.45,.03,1.3)},ping:()=>X(`para`,.35,0,1.6),glass:()=>{X(`cam`,.9),X(`patla`,.4,0,1.2)},chomp:()=>X(`isir`,1.1,0,1,.1),card:()=>X(`kilic`,.28,0,1.7,.25),tick:()=>X(`tik`,.8,0,1.2,.2),shutter:()=>{X(`tik`,1,0,1.6),X(`kon`,.5,.045,1.9),X(`tik`,.8,.09,.85)},clang:()=>{X(`boru`,.9,0,1,.08),X(`agir2`,.4)},steam:()=>{X(`su`,.9),X(`buhar`,.45,.1)},clap:()=>{X(`kapi`,1.2,0,1.4),X(`agir3`,.7)},engine:()=>X(`motor`,.8),voice:()=>X(`kalin`,Ew?.6:1,0,1,.06),roar:()=>{X(`kukre`,Ew?.75:1.25),X(`patla`,.5,.2,.6)},scare:()=>{X(`cam`,1,0,.6),X(`patla`,1,0,.6),X(`kilic`,.8,0,.5)},punch:()=>X(bw,.6,0,1.1,.25),death:()=>{X(`cam`,.6),X(`kon`,.8,0,.8),X(`dokul`,.3,.12)},camoff:()=>{X(`tik`,1.2,0,.7),X(`yuksel`,.4,0,2.4,0,3e3),X(`ruzgar`,.5,.05,.5),X(`para`,.4,.22,1.3),X(`para`,.4,.36,.95)},gulp:()=>{X(`ruzgar`,.7,0,1.2),X(`kon`,.8,.02,.8)},wobble:()=>{for(let[e,t]of[[0,1.1],[.36,.95],[.72,.8]])X(`ruzgar`,.5,e,t),X(`tas`,.3,e+.16,t);X(`cam`,.2,.5,1.6)},siren:()=>{bC.siren??=_w(),X(`siren`,.5)},lamp:()=>{X(`kapi`,.6,0,1.9),X(`tik`,.8,.02,.7)},unroll:()=>{X(`land`,.5,0,1.3),X(`shuffle`,.8,0,.8)},roulette:()=>{for(let e=0;e<17;e++)X(`tik`,.3+e*.02,.05*e+.0016*e*e,1.7-e*.03,.05);X(`para`,.5,1.25,1.2)},bass:()=>{X(`kalin`,1.1,0,.7),X(`patla`,.5,0,.55),X(`patla`,.6,.24,.55),X(`patla`,.7,.48,.5)},notify:()=>{X(`para`,.5,0,1.5),X(`para`,.5,.11,1.9)},plane:()=>{X(`motor`,1,0,.8),X(`ruzgar`,1.5,0,.3,0,4e3,.3),X(`motor`,1.3,.5,.55),X(`buhar`,.8,.45,.5,0,4500,.5),X(`ruzgar`,1.6,.8,.24,0,3500,.4)},shield:()=>X(`kalkan`,.55),heal:()=>X(`sifa`,.5),coin:()=>X(`para`,.6),reel:()=>X(`tik`,.3,0,1.25,.12),fail:()=>X(`kapi`,1),dive:()=>{X(`ruzgar`,1.7,0,.32,0,2200),X(`cokus`,2,0,.42,0,420),X(`patla`,1.8,0,.16,0,180),X(`yuksel`,.9,0,1.5,0,1600)},beat:()=>{X(`agir2`,1.1,0,.4,0,700),X(`agir2`,.7,.24,.36,0,600)},wind:()=>{X(`ruzgar`,.7,0,.2,0,1500)},rise:()=>{X(`cokus`,2.2,0,.34,0,800),X(`agir1`,1.6,0,.3,0,450),X(`patla`,1.4,0,.18,0,220),X(`kapi`,1,.1,.3,0,900);for(let e=0;e<4;e++)X(`tas`,1.1,.05+e*.27,.28,.2,1100)},bolt:()=>{X(`patla`,1.7,0,1.3),X(`gok`,1.5,0,.95),X(`patla`,1.5,.03,.55),X(`gok`,1.7,.1,.36,0,800),X(`patla`,1.7,0,.22,0,230),X(`cokus`,1.1,.5,.3,0,400)},glint:()=>{X(`boru`,.3,0,.6,0,2400),X(`ruzgar`,.4,0,1.5,0,6e3,.12)},brand:()=>{X(`patla`,1.7,0,.36),X(`patla`,1.6,0,.2,0,220),X(`agir3`,1.3,0,.4),X(`kilic`,.6,0,.42),X(`cokus`,.8,.05,.5,0,900)},erupt:()=>{X(`domain`,1),X(`cokus`,1.7,0,.45,0,600),X(`ruzgar`,2.2,0,.17,0,2600,2.4),X(`gok`,2.2,0,.8,0,900,2.4),X(`motor`,2.2,0,.32,0,380,2.4),X(`kukre`,1.2,.4,.42,0,2e3,2),X(`yuksel`,1.5,.3,.85,0,4500,1.8)},worlds:()=>{X(`patla`,1.6,0,.42),X(`patla`,1.7,0,.17,0,200),X(`gok`,1.1,0,.42,0,1200),X(`agir1`,1.6,0,.3),X(`kalkan`,.9,0,.3,0,2500),X(`cokus`,1.4,.1,.3,0,700),X(`gok`,1.2,.7,.28,0,500),X(`patla`,1.2,1.1,.14,0,160)},steel:()=>{X(`boru`,1.7,0,.2),X(`boru`,1,.01,.3),X(`patla`,1.8,0,.32,0,700),X(`patla`,2,0,.16,0,190),X(`agir3`,1.6,0,.32),X(`kapi`,1.2,0,.3),X(`kalkan`,.8,.02,.25,0,2500)},dash:()=>{let e=.6+Math.random()*.9;X(Math.random()<.5?`ruzgar`:`buhar`,.45,0,e,0,3500)},clash:(e=1,t=0)=>{let n=.5+t*.03,[r,i,a]=[[`agir1`,`yum4`,`patla`],[`kapi`,`agir2`,`boru`],[`kalkan`,`agir3`,`yum2`],[`patla`,`kalin`,`agir1`],[`kilic`,`agir3`,`patla`],[`tas`,`agir2`,`yum1`]][t%6];X(r,1.1,0,n),X(i,1.2,.01,n+.12),X(a,.8,.02,n+.05),X(`patla`,.6+.9*e,0,.3,0,320),e>.8&&X(`gok`,.7,0,.55,0,1800),t>7&&(X(`patla`,1.3,0,.2,0,220),X(`agir1`,1.2,0,.32))},landing:()=>{for(let e of[0,.21])X(`agir2`,1.5,e,.38,.1),X(`patla`,1.4,e,.28,0,300),X(`tas`,.8,e+.03,.42,0,1500);X(`dokul`,.4,.3,.4,0,2500)},gather:()=>{X(`yuksel`,1.7,0,.9,0,5e3,1),X(`yuksel`,1.6,0,.45,0,1100,1),X(`motor`,1.8,0,.36,0,400,1.2),X(`gok`,1.2,0,.9,0,700,1.2)},beam:()=>{X(`patla`,1.2,0,.5),X(`motor`,1.4,0,.3,0,600),X(`kukre`,.7,0,.36,0,1800),X(`buhar`,.5,0,.36,0,2e3)},meet:()=>{X(`patla`,1.6,0,.9),X(`patla`,1.6,0,.36),X(`patla`,1.3,0,.18,0,200),X(`agir3`,1.5,0,.36),X(`kukre`,.8,.05,.6,0,3e3),X(`buhar`,.6,.1,.5,0,2600),X(`motor`,1.2,.1,.4,0,700)},strain:(e=1)=>{X(`motor`,1.1*e,0,.26*e,0,560,.4),X(`gok`,.9*e,0,.36,0,700,.4),X(`buhar`,.4*e,0,.28*e,0,1800,.5),e>1.2&&(X(`kapi`,.8,.2,.26,.1,1200),X(`tas`,.8,.7,.3,.1,1400))},soul:(e=0)=>{let t=[.6,.67,.75,.8,.89][Math.min(e,4)];X(`ruh`,1.7,0,t,0,2400,.35),X(`ruh`,1,.05,t/2,0,1200,.5),X(`ruzgar`,.6,0,.4,0,2e3,.3)},surgeback:()=>{X(`kukre`,.9,0,.5,0,3e3),X(`patla`,1.9,0,.36),X(`patla`,1.9,0,.18,0,210),X(`yuksel`,.9,0,.75,0,3500),X(`agir3`,1.4,0,.32)},stomp:()=>{X(`agir2`,1.7,0,.4),X(`kapi`,1.2,0,.42),X(`patla`,1.3,0,.26,0,300),X(`boru`,.45,0,.42)},shot:()=>{X(`patla`,1.7,0,1),X(`agir1`,1.4,0,.6),X(`patla`,1.6,0,.24,0,260),X(`gok`,.8,.05,.6,0,1500),X(`ruzgar`,.9,.1,.2,0,1800)},flood:()=>{for(let[e,t,n]of[[0,.3,1100],[.5,.24,1700],[1,.34,2e3],[1.5,.28,2300]])X(`su`,1.7,e,t,.05,n,1.6);X(`ruzgar`,1.6,0,.14,0,1300,2.6),X(`gok`,2.6,0,.6,0,420,2.4),X(`cokus`,1.7,0,.3,0,460),X(`motor`,1.8,.3,.26,0,260,2)},crest:()=>{X(`su`,1.7,0,.36,0,1900),X(`su`,1.5,.16,.28,0,1500),X(`su`,1.1,.3,.45,0,2400),X(`cokus`,1.9,0,.42,0,600),X(`gok`,1.4,0,.4,0,700)},fallsky:()=>{X(`cokus`,1.9,0,.27,0,520),X(`gok`,2.4,0,.6,0,380,2.6),X(`motor`,2,0,.24,0,240,2.6),X(`patla`,1.8,.2,.15,0,150),X(`ruzgar`,1.4,.1,.15,0,1e3,2.4),[.5,1,1.4,1.75,2.05,2.3].forEach((e,t)=>{X(`tas`,.8+t*.2,e,.26,.2,1200),X(`kapi`,.5+t*.16,e,.24,.2,900),X(`patla`,.4+t*.2,e,.5,.2,600)})},nova:()=>{X(`patla`,1.9,0,1.2),X(`kapi`,1.1,0,.34),X(`patla`,2.4,.03,.4,0,2500),X(`agir1`,1.8,.03,.22,0,1500),X(`boru`,1,.03,.15,0,1200),X(`patla`,3.4,.03,.12,0,150),X(`patla`,2.8,.7,.1,0,110),X(`patla`,2.4,1.6,.09,0,95),X(`gok`,1.6,.1,.3,0,900),X(`gok`,1.6,1.4,.22,0,480),X(`cokus`,1.4,.8,.2,0,400)},ruin:()=>{X(`dokul`,.7,0,.26,0,1600),X(`cokus`,1.4,0,.34,0,700),X(`tas`,1,.2,.28,0,1100),X(`tas`,1,.6,.24,0,900)},shatter:()=>{X(`cam`,1.6,0,.8),X(`cam`,1.4,.04,.5),X(`cam`,1.1,.12,.33),X(`cam`,.8,.3,.62),X(`dokul`,.7,.25,.6),X(`agir3`,1,0,.4),X(`patla`,1.5,0,.26,0,420),X(`dokul`,.9,.05,.28,0,1300)},crown:()=>{X(`boru`,1.2,0,.21,0,2200),X(`boru`,.8,0,.31,0,1800),X(`patla`,1.7,0,.2,0,230),X(`agir1`,1.1,0,.32),X(`kazan`,.7,.05,.4,0,1800)},charge:()=>{let e=Ew?.7:1;X(`yuksel`,1.1*e),X(`ruzgar`,.4*e,0,.5)},boom:()=>{X(`patla`,1.3),X(yw,1,0,.7),X(`gok`,.6,.05)},domain:e=>{X(`domain`),X(`patla`,.9),xw[e]?.()},collapse:()=>X(`cokus`,1),pulse:()=>X(`mars`,.9),stand:()=>X(`ruh`,1),stop:()=>X(`don`,.8),firework:()=>X(`patla`,.3,0,1.25,.5),fall:()=>{X(`kon`,.7,0,.8,.2),X(`dokul`,.25)},win:()=>X(`kazan`,.9),lose:()=>X(`kaybet`,.9),crack:()=>{X(`tas`,1),X(`dokul`,.5,.05,.8),X(`agir3`,.4,0,.7)},thunder:()=>{X(`gok`,.9,.25,.8)},snuff:()=>X(`buhar`,.35,0,1.4),surge:()=>{X(`ruzgar`,.8,0,.6),X(`kalkan`,.35,0,.6)}},Cw=!1,ww=e=>{Cw=e};function Tw(e,...t){!Cw&&Y?.state===`running`&&Sw[e](...t)}var Ew;function eT(e,t,n=0){if(Cw||Y?.state!==`running`||!e.every(([e])=>bC[e])||t&&Ew)return;Ew?.forEach(e=>e.stop());let r=Y.currentTime,i=Ew=e.map(([e,[t,i]])=>{let a=new AudioBufferSourceNode(Y,{buffer:bC[e]}),o=new GainNode(Y,{gain:1+n*.5});if(a.connect(o).connect(xC.voice),a.start(r,t,i),EC&&!n){let n=new AudioBufferSourceNode(Y,{buffer:bC[e],playbackRate:.8});a.connect(new GainNode(Y,{gain:EC*.8})).connect(TC),n.connect(new GainNode(Y,{gain:.35})).connect(xC.voice),n.start(r,t,i)}else EC&&a.connect(new GainNode(Y,{gain:EC*.3})).connect(TC);return r+=i,a});return aw(CC.gain,n?.26:.42,.12),i.at(-1).onended=()=>{Ew===i&&(Ew=null,aw(CC.gain,1,.6))},!0}var Z=Math.PI*2,tT=Math.random,Q=(e,t=.5,n=0,r)=>new Td({color:e,roughness:t,metalness:n,...r}),nT={side:2},$=(e,t,n,r=.02)=>new e2(e,t,n,2,Math.min(r,e/3,t/3,n/3)),rT=(e,t,n,r=28)=>new _c(e,t,n,r),iT=(e,t=40)=>new ad(e.map(([e,t])=>new I(e,t)),t);function aT(e){let t=new wn;for(let[n,r,i=[0,0,0],a=[0,0,0],o=1]of e){let e=new U(n,r);e.position.set(...i),e.rotation.set(...a),typeof o==`number`?e.scale.setScalar(o):e.scale.set(...o),e.castShadow=!0,t.add(e)}return t}var oT={model:{},mark:{}},sT={std:Q,box:$,cyl:rT,lathe:iT,build:aT},cT,lT=()=>cT??=sD(8,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#fff`),r.addColorStop(.35,`#888`),r.addColorStop(1,`#000`),e.fillStyle=r,e.fillRect(0,0,t,n)}),uT=Q(`#1d7d41`,.07,.1,{emissive:`#0a4420`,emissiveIntensity:.7,transparent:!0,opacity:.84,side:2}),dT=Q(`#e8bd5c`,.28,.45),fT=[[iT([[.083,-.13],[.074,0],[.073,.12]],28),dT,[0,.6,0]],[rT(.092,.092,.07,28),dT,[0,.75,0]]],pT=[[1.33,.2,.03,.03,.03],[1.28,.22,.17,.15,.22],[1.14,.25,.24,.22,.33],[.88,.28,.28,.26,.385],[.58,.35,.36,.27,.365],[.32,.47,.52,.31,.33],[.14,.66,.56,.37,.315],[.04,.95,.42,.38,.31],[.01,1.3,.39,.38,.335],[0,1.68,.43,.42,.385],[0,2.02,.47,.46,.43]],mT={fotograf(){let e=Q(`#17131c`,.35),t=Q(`#142542`,.12,.3),n=new oo({color:`#deefff`}),r=(e,t)=>rT(e,e,t).rotateX(Math.PI/2);return aT([[$(1,.65,.4,.07),dT],[$(1.01,.49,.41),e],[r(.29,.27),e,[0,0,.31]],[r(.26,.06),dT,[0,0,.46]],[r(.21,.03),t,[0,0,.5]],[r(.06,.01),n,[-.07,.08,.52]],[$(.48,.28,.24),dT,[0,.44,0]],[$(.39,.18,.04),n,[0,.44,.12]],[rT(.08,.08,.09),e,[-.37,.36,0]]])},halter(){let e=Q(`#d6dbe4`,.28,.45),t=Q(`#23242b`,.62),n=Q(`#e2372f`,.45),r=Q(`#f0c45a`,.3,.4),i=iT([[.1,-.09],[.52,-.09],[.6,-.11],[.68,-.09],[.7,0],[.68,.09],[.6,.11],[.52,.09],[.1,.09]],48).rotateZ(Math.PI/2),a=[[rT(.045,.045,3.1,16).rotateZ(Math.PI/2),e]];for(let e of[-1,1]){a.push([i,t,[e*.98,0,0]],[i,t,[e*1.2,0,0]],[i,t,[e*1.38,0,0],[0,0,0],[.7,.72,.72]]);for(let t of[.87,1.31])a.push([new pd(.46,.035,10,44).rotateY(Math.PI/2),n,[e*t,0,0]]);a.push([rT(.1,.1,.62,20).rotateZ(Math.PI/2),r,[e*1.2,0,0]])}return aT(a)},pasta(){let e=Q(`#fff3e2`,.45),t=Q(`#5a2d18`,.38),n=Q(`#ff7fae`,.4),r=Q(`#d4122c`,.18),i=Q(`#dfe5ee`,.25,.4),a=[[iT([[0,-.03],[.6,-.03],[.7,.03],[.68,.05],[0,.02]]),i],[iT([[0,0],[.54,0],[.56,.03],[.56,.3],[.52,.34],[0,.34]]),t,[0,.03,0]],[rT(.57,.57,.07,44),e,[0,.19,0]],[iT([[0,0],[.34,0],[.36,.03],[.36,.24],[.32,.28],[0,.28]]),n,[0,.37,0]],[iT([[0,0],[.13,.02],[.15,.08],[.09,.13],[.1,.17],[.03,.26],[0,.29]],20),e,[0,.64,0]],[new dd(.09,20,14),r,[0,.93,0]]],o=iT([[0,0],[.075,.01],[.085,.05],[.04,.09],[0,.14]],14);for(let t=0;t<14;t++){let n=t/14*Z;a.push([o,e,[Math.cos(n)*.47,.36,Math.sin(n)*.47]])}for(let t=0;t<9;t++){let n=t/9*Z;a.push([o,e,[Math.cos(n)*.27,.64,Math.sin(n)*.27],[0,0,0],.8])}for(let e=0;e<18;e++){let n=e/18*Z,r=.07+.09*Math.abs(Math.sin(e*2.7));a.push([new hc(.035,r,4,8),t,[Math.cos(n)*.355,.64-r/2,Math.sin(n)*.355]])}return aT(a)},liste(){let e=sD(384,512,(e,t,n)=>{e.fillStyle=`#f7f1df`,e.fillRect(0,0,t,n),e.fillStyle=`#b3261e`,e.font=`700 50px "Barlow Condensed", sans-serif`,e.textAlign=`center`,e.fillText(`NÖBET LİSTESİ`,t/2,92),e.textAlign=`left`,e.font=`600 30px "Barlow Condensed", sans-serif`;for(let n=0;n<8;n++){let r=150+n*42;e.fillStyle=`#c9bfa2`,e.fillRect(28,r+12,t-56,2),e.fillStyle=`#2b2a26`,e.fillText(`${String(n*3).padStart(2,`0`)}.00`,34,r),e.fillText(`Sen`,150,r),e.strokeStyle=`#b3261e`,e.lineWidth=6,e.beginPath(),e.moveTo(300,r-22),e.lineTo(324,r+2),e.moveTo(324,r-22),e.lineTo(300,r+2),e.stroke()}}),t=Q(`#6b4526`,.6),n=Q(`#ccd2db`,.28,.45),r=new Td({map:e,roughness:.85,...nT});return aT([[$(1.02,1.36,.06,.03),t],[new sd(.9,1.2),r,[0,-.03,.034]],[new sd(.9,1.2),r,[0,-.03,-.034],[0,Math.PI,0]],[$(.42,.13,.1,.03),n,[0,.62,.05]],[rT(.05,.05,.46,14).rotateZ(Math.PI/2),n,[0,.69,.05]]])},corap(){let e=sD(512,128,(e,t,n)=>{e.fillStyle=`#ece8dc`,e.fillRect(0,0,t,n);for(let[t,r]of[[34,`#2f6fe0`],[66,`#d63a34`],[98,`#2f6fe0`]])e.fillStyle=r,e.fillRect(t,0,18,n);e.fillStyle=`#b9b4a4`,e.fillRect(440,0,72,n),e.fillRect(268,34,60,60);for(let t=0;t<26;t++)e.fillStyle=`rgba(${100+tT()*40},${104+tT()*30},60,${.08+tT()*.16})`,e.beginPath(),e.ellipse(180+tT()*330,tT()*n,8+tT()*26,6+tT()*16,tT()*3,0,Z),e.fill();e.strokeStyle=`rgba(70,64,48,.16)`,e.lineWidth=1.5;for(let r=0;r<n;r+=6){e.beginPath();for(let n=0;n<=t;n+=6)e.lineTo(n,r+(n%12?3:0));e.stroke()}}),t=new rl([[0,.78,0],[.01,.4,0],[0,.06,0],[.09,-.2,0],[.36,-.3,0],[.66,-.31,0],[.8,-.3,0]].map(e=>new L(...e))),n=new md(t,48,1,20),r=n.attributes.position,i=new L,a=new L;for(let e=0;e<=48;e++){let n=e/48,o=(.2+.05*Math.exp(-(((n-.56)/.13)**2))-.02*n)*Math.sqrt(Math.max(1e-4,1-Math.max(0,(n-.86)/.14)**2))*(1+.05*Math.sin(n*40)*(n<.55?1:.3));t.getPointAt(n,i);for(let t=0;t<=20;t++){let n=e*21+t;a.fromBufferAttribute(r,n).sub(i).multiplyScalar(o).add(i),r.setXYZ(n,a.x,a.y,a.z*.72)}}return n.computeVertexNormals(),aT([[n,new Td({map:e,roughness:.95,...nT})],[new pd(.2,.035,10,28).rotateX(Math.PI/2),Q(`#ddd8ca`,.95),[0,.78,0],[0,0,0],[1,1,.72]]])},kart:()=>hT(`#f8f4ea`,`#c3182b`,`#c3182b`,`K`),altinKart:()=>hT(`#17121f`,`#f3c65a`,`#f3c65a`,`A`),boru(){let e=Q(`#c9703a`,.5,.25),t=Q(`#d9ab4c`,.45,.25),n=Q(`#d6322b`,.4),r=new hl,i=(e,t)=>new L(e,t,0);r.add(new ul(i(-.95,.12),i(.42,.12))),r.add(new fl(i(.42,.12),i(.72,.12),i(.72,-.2))),r.add(new ul(i(.72,-.2),i(.72,-.62)));let a=[[new md(r,60,.12,22),e,[0,0,0]]];for(let[e,n,r]of[[-.93,.12,Math.PI/2],[.36,.12,Math.PI/2],[.72,-.24,0],[.72,-.6,0]])a.push([rT(.19,.19,.13,6),t,[e,n,0],[0,0,r]]);a.push([rT(.04,.04,.3,12),t,[-.25,.32,0]],[new pd(.19,.038,10,28).rotateX(Math.PI/2),n,[-.25,.46,0]]);for(let e=0;e<2;e++)a.push([rT(.025,.025,.38,8).rotateZ(Math.PI/2),n,[-.25,.46,0],[0,e*Math.PI/2,0]]);return aT(a)},yazi(){let e=sD(1024,448,(e,t,n)=>{e.fillStyle=`#fff`,e.textAlign=`center`;for(let[n,r,i]of[[`ABSOLUTE`,112,118],[`CINEMA`,250,372]])e.font=`${r}px "Dela Gothic One", sans-serif`,e.fillText(n,t/2,i,t-24)}),t=()=>new sd(4,1.75),n=new U(yy(Array.from({length:14},(e,n)=>t().translate(0,0,-.36*(n+1)/14))),new Td({map:e,alphaTest:.5,color:`#6d6d7a`,roughness:.4,metalness:.3,side:2})),r=new U(t(),new oo({map:e,transparent:!0,color:`#dcd9d0`}));return n.castShadow=!0,new wn().add(n,r)},teker(){let e=Q(`#26262c`,.75),t=Q(`#d9dee7`,.25,.45),n=Q(`#ff7a22`,.35),r=[[new pd(.72,.2,18,56),e],[new pd(.53,.05,12,48),t],[rT(.13,.13,.34,22).rotateX(Math.PI/2),t],[new pd(.3,.035,8,36),n,[0,0,.12]]];for(let t=0;t<36;t++){let n=t/36*Z;for(let t of[-1,1])r.push([$(.1,.05,.13,.015),e,[Math.cos(n)*.915,Math.sin(n)*.915,t*.075],[0,t*.35,n+Math.PI/2]])}for(let e=0;e<10;e++){let n=e/10*Z;r.push([rT(.028,.034,.44,10),t,[Math.cos(n)*.32,Math.sin(n)*.32,0],[0,0,n-Math.PI/2]])}let i=aT(r);return i.children.forEach(e=>{e.geometry=e.geometry.clone().applyQuaternion(e.quaternion).translate(...e.position).rotateY(Math.PI/2),e.position.set(0,0,0),e.quaternion.identity()}),i},kasket(){let e=new Td({roughness:.95,...nT,map:sD(256,256,(e,t,n)=>{e.fillStyle=`#6a6d7c`,e.fillRect(0,0,t,n),e.lineWidth=3;for(let r=0;r<t;r+=16)for(let t=-16;t<n;t+=8)e.strokeStyle=t/8%2?`#8c90a4`:`#4c4f5e`,e.beginPath(),e.moveTo(r,t),e.lineTo(r+8,t+8),e.lineTo(r+16,t),e.stroke()})}),t=new _c(.62,.62,.05,40,1,!1,-1.15,2.3);return aT([[iT([[.5,0],[.63,.06],[.68,.16],[.6,.27],[.36,.33],[0,.35]],44),e,[0,0,0],[-.1,0,0],[1,1,1.12]],[rT(.52,.52,.07,40),e],[t,Q(`#4d505e`,.9),[0,0,.26],[.16,0,0]],[new dd(.05,14,10),e,[0,.36,-.03]]])},buket(){let e=Q(`#d5173a`,.55,0,nT),t=Q(`#9d0b28`,.6,0,nT),n=Q(`#3f8a3a`,.6,0,nT),r=Q(`#fdf6ee`,.7,0,nT),i=Q(`#f2c25a`,.35,.2),a=new dd(.17,14,10,0,2.3,.35,1.5),o=[[iT([[.06,-.85],[.14,-.5],[.34,-.1],[.56,.1]],30),r],[new pd(.15,.035,10,24).rotateX(Math.PI/2),i,[0,-.46,0]]],s=(n,r,i,s)=>{for(let c=0;c<9;c++){let l=c<3?.45:c<6?.75:1;o.push([a,c%2?e:t,[n,r,i],[l*.25,c*2.2,0],[s*l,s*(1.25-l*.3),s*l]])}};s(0,.26,0,1.15);for(let e=0;e<7;e++){let t=e/7*Z;s(Math.cos(t)*.33,.13,Math.sin(t)*.33,1.05),o.push([new dd(.17,12,8),n,[Math.cos(t+.45)*.5,.06,Math.sin(t+.45)*.5],[0,-t,.5],[1,.12,.5]])}return aT(o)},tugla(){let e=Q(`#e23a30`,.3),t=[[$(1.7,1,1.1,.05),e]];for(let n of[-.56,0,.56])for(let r of[-.27,.27])t.push([rT(.17,.17,.16,26),e,[n,.57,r]]);return aT(t)},araba(){let e=Q(`#c3162b`,.22,.35),t=Q(`#1b2733`,.08,.4),n=Q(`#1d1d22`,.8),r=Q(`#e3e7ee`,.22,.5),i=Q(`#17171c`,.5),a=Q(`#eef1f6`,.15,.6),o=Q(`#fff6d8`,.2,0,{emissive:`#ffe9a8`,emissiveIntensity:1.6}),s=Q(`#ff3b30`,.3,0,{emissive:`#ff1e10`,emissiveIntensity:1.1}),c=(e,t,n)=>{let r=new _l;return r.moveTo(...e[0]),r.splineThru(e.slice(1).map(e=>new I(...e))),r.closePath(),new td(r,{depth:t-n*2,bevelSize:n,bevelThickness:n,bevelSegments:5,curveSegments:40}).translate(0,0,-t/2+n).rotateY(-Math.PI/2)},l=[[c([[-1.5,.3],[-1.56,.5],[-1.48,.72],[-.9,.78],[0,.79],[.75,.75],[1.35,.64],[1.55,.48],[1.5,.26],[.8,.22],[0,.22],[-.9,.22]],1.42,.09),e],[c([[-1.12,.74],[-.86,1.06],[-.4,1.2],[.1,1.18],[.42,1.02],[.82,.74],[0,.7]],1.2,.09),t],[c([[-.78,1.12],[-.42,1.23],[.08,1.21],[.28,1.13],[-.2,1.13]],1.1,.04),e],[$(1.2,.13,.06,.03),i,[0,.4,1.58]],[$(1.3,.05,.08,.02),a,[0,.29,1.57]],[$(1.3,.05,.08,.02),a,[0,.33,-1.6]]];for(let t of[-1,1]){l.push([new dd(.13,22,14),o,[t*.52,.53,1.5],[0,0,0],[1.25,.72,.6]],[$(.3,.1,.06,.03),s,[t*.5,.58,-1.57]]),l.push([$(.16,.1,.1,.04),e,[t*.76,.86,.52]],[$(.025,.34,.05,.01),e,[t*.6,.94,-.18],[0,0,t*.12]],[$(.02,.03,.16,.01),a,[t*.715,.66,-.3]]);for(let e of[-.98,.98]){l.push([new pd(.235,.085,14,36).rotateY(Math.PI/2),n,[t*.66,.32,e]],[rT(.19,.19,.1,30).rotateZ(Math.PI/2),i,[t*.66,.32,e]],[rT(.05,.05,.16,16).rotateZ(Math.PI/2),r,[t*.67,.32,e]]);for(let n=0;n<5;n++){let i=n/5*Z;l.push([$(.05,.2,.055,.015),r,[t*.715,.32+Math.cos(i)*.1,e+Math.sin(i)*.1],[i,0,0]])}}}let u=new Td({roughness:.6,emissive:`#ffffff`,emissiveIntensity:.25,map:sD(512,128,(e,t,n)=>{e.fillStyle=`#ffd21f`,e.fillRect(0,0,t,n),e.fillStyle=`#17171c`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`92px "Dela Gothic One", sans-serif`,e.fillText(`SATILIK`,t/2,n/2+4,t-40)})});u.emissiveMap=u.map;for(let[e,t,n]of[[1.42,.02,0],[1.42,-.02,Math.PI]])l.push([new sd(1.3,.33),u,[0,e,t-.15],[0,n,0]]);return l.push([$(1.34,.37,.03,.01),i,[0,1.42,-.15]]),aT(l)},ucak(){let e=Q(`#f4f6fa`,.28,.15),t=Q(`#20242f`,.35,.3),n=Q(`#aeb6c4`,.25,.6),r=Q(`#17324d`,.08,.3,{emissive:`#2f7fc0`,emissiveIntensity:.35}),i=(e,t)=>new td(new _l(e.map(([e,t])=>new I(e,t))),{depth:t,bevelSize:.018,bevelThickness:.014,bevelSegments:2}),a=[[`#15151a`,.3],[`#d3122a`,.02],[`#ffc928`,-.26]],o=[[iT([[0,-1.62],[.05,-1.6],[.13,-1.3],[.24,-.85],[.3,-.4],[.3,.75],[.27,1.05],[.18,1.3],[.07,1.43],[0,1.46]],40),e,[0,0,0],[0,0,-Math.PI/2]],[new dd(.2,24,12,0,Z,0,1),r,[1.14,.09,0],[0,0,-.75],[.8,.75,1.15]]];for(let s of[-1,1]){o.push([i([[.5,0],[.05,0],[-.62,1.75],[-.4,1.78],[.5,.1]],.05),e,[0,-.08,s*.18],[s*Math.PI/2-s*.09,0,0]]),o.push([i([[.2,0],[-.18,0],[-.42,.66],[-.26,.67]],.03),e,[-1.22,.08,s*.08],[s*Math.PI/2-s*.12,0,0]]),o.push([iT([[.085,-.26],[.13,-.2],[.155,.05],[.15,.2],[.115,.22],[.1,.1]],24),n,[.12,-.25,s*.72],[0,0,-Math.PI/2]],[new gc(.115,24),t,[.3,-.25,s*.72],[0,Math.PI/2,0]]);for(let e=0;e<11;e++)o.push([$(.06,.085,.02,.01),r,[.82-e*.14,.085,s*.288],[s*-.28,0,0]]);a.forEach(([e],t)=>o.push([$(2.05-t*.12,.028,.012,.004),Q(e,.4),[-.02-t*.06,-.035-t*.03,s*(.3-t*.002)]]))}let s=(e,t)=>{let n=e=>[-1-e*.42,e],r=e=>[-1.48-e*.16,e];return i([n(e),n(t),r(t),r(e)],.05)};return o.push([s(.05,.36),Q(`#ffc928`,.4),[0,0,-.025]],[s(.36,.62),Q(`#d3122a`,.4),[0,0,-.025]],[s(.62,.9),Q(`#15151a`,.4),[0,0,-.025]]),aT(o)},sise(){let e=sD(768,200,(e,t,n)=>{e.fillStyle=`#f4ead0`,e.fillRect(0,0,t,n),e.fillStyle=`#3b2468`,e.fillRect(0,0,t,26),e.fillRect(0,n-26,t,26),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`62px "Dela Gothic One"`;for(let r of[t/6,t/2,t*5/6])e.fillStyle=`#3b2468`,e.fillText(`XXX`,r,n*.67),e.fillStyle=`#c8952e`,e.beginPath(),e.arc(r,58,21,0,Z),e.fill(),e.fillStyle=`#f4ead0`,e.beginPath(),e.arc(r+10,52,18,0,Z),e.fill()});return aT([[iT([[0,-.72],[.17,-.72],[.205,-.69],[.212,-.62],[.212,.1],[.19,.23],[.12,.37],[.076,.47],[.068,.72]],44),uT],[iT([[0,-.68],[.18,-.68],[.185,.04],[0,.05]],28),Q(`#e39a24`,.3,0,{emissive:`#8a4a05`,emissiveIntensity:.6})],[new _c(.217,.217,.44,44,1,!0),Q(`#ffffff`,.7,0,{map:e}),[0,-.28,0]],...fT])},boyun(){return aT([[iT([[.17,-.2],[.13,-.08],[.076,.05],[.068,.3]],9),uT],...fT.map(([e,t,[n,r,i]])=>[e,t,[n,r-.42,i]])])},bot:function(){let t=(e,t,n)=>new L(e,t,n),n=new rl(pT.map(([e,n])=>t(e,n,0))),r=new rl(pT.map(([,,e,n,r])=>t(e,n,r))),i=(e,i,a=0)=>{let o=n.getPoint(e),s=n.getTangent(e),c=r.getPoint(e),l=Math.cos(i)*((Math.cos(i)>0?c.y:c.x)+a);return t(o.x+s.y*l,Math.max(.02-a,o.y-s.x*l),Math.sin(i)*(c.z+a))},a=(e,t,n,r,a,o,s=0)=>{let c=new sd(1,1,o,a),l=c.attributes.position,u=c.attributes.uv;for(let c=0,d=0;c<=a;c++)for(let f=0;f<=o;f++,d++){let p=e+(t-e)*c/a,m=n+(r-n)*f/o,h=i(p,m,s);l.setXYZ(d,h.x,h.y,h.z),u.setXY(d,m*1.1,p*5)}return c.computeVertexNormals(),c},o=(e,t,n=24,r=!1)=>new md(new rl(e,r),n,t,8,r),s=(e,t,n,r)=>Array.from({length:r+1},(i,a)=>e(t+(n-t)*a/r)),c=sD(256,256,(e,t)=>{e.fillStyle=`#808080`,e.fillRect(0,0,t,t);for(let n=0;n<2600;n++)e.fillStyle=`rgba(${n%2?`255,255,255`:`0,0,0`},${.05+tT()*.12})`,e.beginPath(),e.ellipse(tT()*t,tT()*t,1+tT()*4,1+tT()*2,tT()*3,0,Z),e.fill()});c.colorSpace=``,c.wrapS=c.wrapT=e;let l=(e,t=.42)=>Q(e,t,.05,{bumpMap:c,bumpScale:1.6,side:2}),u=l(`#6e3b1e`),d=l(`#3f2011`,.5),f=Q(`#d39a55`,.6),p=Q(`#17130f`,.8),m=Q(`#cfd6e2`,.22,.45,nT),h=Q(`#eab64c`,.25,.45),g=Q(`#f2e6cb`,.7),_=Q(`#c62331`,.55),v=Q(`#f0c98a`,.7),y=(e,t,n,r,i=0)=>{let a=[[-.44,.06],[-.36,.22],[-.12,.315],[.25,.305],[.6,.385],[.92,.42],[1.2,.32],[1.4,.06]].filter(([n])=>n>=e&&n<=t),o=e=>a.map(([t,n])=>new I(t+Math.sign(t-.4)*i,e*(n+i)));return new td(new _l([...new pl(o(1)).getPoints(40),...new pl(o(-1).reverse()).getPoints(40)]),{depth:r,bevelSize:.018,bevelThickness:.018,bevelSegments:2}).rotateX(-Math.PI/2).translate(0,n,0)},b=(e,t)=>[.47+e*.088,t*.58],x=[0,1,2,3,4,5],S=new et,C=x.flatMap(e=>[-1,1].map(n=>{let[r,a]=b(e,n),o=i(r,a,.045),s=i(r,a,.2).sub(o).normalize();return new pd(.036,.014,8,18).applyQuaternion(S.setFromUnitVectors(t(0,0,1),s)).translate(o.x,o.y,o.z)})),w=x.slice(0,5).flatMap(e=>[-1,1].map(t=>{let[n,r]=b(e,t),[a,s]=b(e+1,-t);return o([i(n,r,.03),i((n+a)/2,0,.085+(t>0?.03:0)),i(a,s,.03)],.024,14)})),T=i(.92,0,.1),E=[-1,1].flatMap(e=>[o([T,T.clone().add(t(.12,.12,e*.16)),T.clone().add(t(.1,-.02,e*.36)),T.clone().add(t(.06,-.12,e*.18)),T],.024,26),o([T,T.clone().add(t(.1,-.16,e*.1)),T.clone().add(t(.06,-.38,e*.17))],.022,14)]),D=[];for(let[e,t,n,r]of[[e=>i(.345,e,.02),-1.9,1.9,22],[e=>i(e,.8,.036),.44,.97,18],[e=>i(e,-.8,.036),.44,.97,18],[e=>i(.745,e,.03),2,4.28,16]])for(let i=0;i<r;i++){let a=e(t+(n-t)*i/r),s=e(t+(n-t)*(i+.55)/r);D.push(o([a,s],.0095,1))}let O=[.5,.66,.82,.98,1.13].map(e=>new mc(.085,.1,.62-Math.abs(e-.85)*.4).translate(e,-.25,0)),ee=sD(4,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(.05,`#000`),r.addColorStop(.62,`#fff`),e.fillStyle=r,e.fillRect(0,0,t,n)});ee.colorSpace=``;let k=iT(Array.from({length:40},(e,t)=>{let n=t/39;return[.4+n*.2+Math.sin(n*34)*.022*(1-n)+Math.sin(n*13+1)*.018,1.86+n*3.1]}),40);return aT([[a(0,1,-Math.PI,Math.PI,60,48),u],[a(.72,.99,-Math.PI,Math.PI,14,40,-.03),p],[a(.015,.27,-2.1,2.1,16,34,.02),m],[o(s(e=>i(.27,e,.02),-2.1,2.1,20),.017,60),h],[a(.41,1,-.4,.4,24,10,.012),d],...[-1,1].map(e=>[a(.43,.985,e*.4,e*.86,26,8,.03),d]),[a(.5,.735,2,4.28,14,24,.022),d],[o(s(e=>i(1,e,-.005),-Math.PI,Math.PI*.94,24),.062,70,!0),d],[$(.05,.3,.17,.02),_,i(.965,Math.PI,.045).toArray()],[y(-1,2,-.05,.05,.035),f],[y(-1,2,-.2,.13,.015),p],[y(-1,.3,-.3,.12,.005),p],[yy(O),p],[yy(C),h],[yy(w),g],[yy(E),g],[yy(D),v],[k,Q(`#33406e`,.85,0,{alphaMap:ee,transparent:!0,side:2})]])},capa(){let e=Q(`#5d6a7c`,.42,.45),t=Q(`#93a2b6`,.32,.5),n=Q(`#e8bd5c`,.3,.4),r=new U(new pd(.62,.095,16,48,Math.PI*.86)).geometry.rotateZ(Math.PI*1.07),i=[[rT(.085,.115,1.75,22),e,[0,.98,0]],[r,e,[0,.72,0]],[new dd(.15,22,14),e,[0,.12,0],[0,0,0],[1,.8,1]],[rT(.065,.065,1.1,18).rotateX(Math.PI/2),t,[0,1.62,0]],[new pd(.17,.045,12,30),n,[0,2.02,0]]];for(let e of[-1,1])i.push([new vc(.2,.44,4),t,[e*.66,.86,0],[0,0,-e*.5],[1,1,.42]],[new dd(.1,16,12),n,[0,1.62,e*.55]]);for(let e=0;e<9;e++)i.push([new pd(.1,.032,10,22),t,[0,2.25+e*.19,0],[0,e%2?Math.PI/2:0,0],[.78,1.25,1]]);return aT(i)},kep(){let e=Q(`#39452a`,.85),t=Q(`#1b2015`,.7),n=Q(`#f0c04c`,.22,.65),r=Q(`#0b0b0d`,.1,.3),i=Q(`#b3182b`,.6);return aT([[iT([[.47,.16],[.52,.24],[.74,.4],[.77,.45],[.72,.5],[.4,.54],[0,.55]],48),e,[0,0,0],[-.13,0,0],[1,1,1.06]],[new pd(.76,.016,8,60).rotateX(Math.PI/2),i,[0,.45,.06],[-.13,0,0],[1,1,1.06]],[rT(.47,.47,.2,44),t,[0,.09,0]],[new pd(.475,.018,8,44).rotateX(Math.PI/2),n,[0,.18,0]],[new _c(.68,.72,.035,40,1,!1,-1,2),r,[0,0,.1],[.32,0,0]],[new pd(.49,.026,8,30,2.2).rotateX(Math.PI/2).rotateY(.47+Math.PI*1.5-1.1+Math.PI/2),n,[0,.05,.02]],[new dd(.1,24,16),n,[0,.3,.6],[0,0,0],[1,1.15,.4]],...[-1,1].map(e=>[new pd(.12,.022,8,20,2.4),n,[0,.29,.6],[-.2,0,e>0?-1.2:Math.PI-1.2]]),[new dd(.035,12,8),i,[0,.31,.645]]])},rulet(){let e=Q(`#5b2a14`,.25),t=Q(`#e2ac45`,.22,.6);return aT([[iT([[1.36,.02],[1.44,.1],[1.52,.24],[1.6,.29],[1.74,.27],[1.84,.16],[1.86,0],[1.3,0]],72),e],...[[1.8,.24,.028],[1.57,.285,.02],[1.38,.05,.02]].map(([e,n,r])=>[new pd(e,r,10,80).rotateX(Math.PI/2),t,[0,n,0]]),...Array.from({length:8},(e,n)=>[$(.05,.03,.14,.012),t,[Math.sin(n*Z/8)*1.47,.19,Math.cos(n*Z/8)*1.47],[.9,n*Z/8,0]])])},cark(){let e=Q(`#ffffff`,.32,0,{map:sD(1024,1024,(e,t)=>{let n=t/2;e.fillStyle=`#4a2010`,e.fillRect(0,0,t,t),e.translate(n,n),e.textAlign=`center`,e.textBaseline=`middle`;for(let t=0;t<24;t++){e.save(),e.rotate(t/24*Z);let r=Math.PI/24;e.fillStyle=t===13?`#0f8a46`:t%2?`#c5132b`:`#121216`,e.beginPath(),e.arc(0,0,n*.99,Math.PI/2-r,Math.PI/2+r),e.arc(0,0,n*.6,Math.PI/2+r,Math.PI/2-r,!0),e.fill(),e.strokeStyle=`#e6b554`,e.lineWidth=6,e.stroke(),e.fillStyle=`#fff`,e.font=`700 54px "Barlow Condensed", sans-serif`,e.translate(0,n*.88),e.rotate(Math.PI),e.fillText(t===13?`0`:String((t*17+7)%36+1),0,0),e.restore()}let r=e.createRadialGradient(0,0,20,0,0,n*.6);r.addColorStop(0,`#a5602c`),r.addColorStop(1,`#4a2010`),e.fillStyle=r,e.beginPath(),e.arc(0,0,n*.585,0,Z),e.fill()})}),t=Q(`#e8b448`,.2,.65);return aT([[new gc(1.36,72).rotateX(-Math.PI/2),e,[0,.1,0]],[new pd(.8,.024,8,60).rotateX(Math.PI/2),t,[0,.11,0]],[iT([[.5,.1],[.42,.15],[.16,.2],[0,.21]],40),t],...Array.from({length:4},(e,n)=>[rT(.03,.045,.66,12).rotateX(Math.PI/2),t,[Math.sin(n*Z/4+.4)*.42,.18,Math.cos(n*Z/4+.4)*.42],[0,n*Z/4+.4,0]]),...Array.from({length:24},(e,n)=>[$(.018,.07,.26,.006),t,[Math.sin((n+.5)*Z/24)*.95,.13,Math.cos((n+.5)*Z/24)*.95],[0,(n+.5)*Z/24,0]])])},bilye:()=>aT([[new dd(.1,24,18),Q(`#ffffff`,.12,0,{emissive:`#8f8f8f`})]]),hoparlor(){let e=Q(`#17171d`,.55),t=Q(`#2b2b33`,.6),n=Q(`#40414d`,.75,0,nT),r=Q(`#e6b04c`,.25,.6),i=Q(`#0c0c10`,.2,.2),a=(e,a)=>[[iT([[e,.06],[e*.9,.09],[e*.8,.02],[e*.3,-.12]],44).rotateX(Math.PI/2),n,[0,a,.42]],[new pd(e,.035,10,48),r,[0,a,.45]],[new pd(e*.86,.045,10,44),t,[0,a,.47]],[new dd(e*.32,24,16),i,[0,a,.34],[0,0,0],[1,1,.6]]];return aT([[$(1.1,1.95,.8,.06),e,[0,.98,0]],...a(.42,.56),...a(.3,1.36),[iT([[.1,.05],[.07,.02],[0,.04]],24).rotateX(Math.PI/2),r,[.36,1.76,.4]],...[-1,1].flatMap(e=>[.08,1.88].map(t=>[$(.16,.16,.84,.04),r,[e*.5,t,0]]))])},polis(){let e=Q(`#1f3a86`,.4),t=Q(`#14204a`,.45),n=Q(`#ffcf3f`,.38),r=Q(`#111219`,.35),i=Q(`#ffcc45`,.22,.55),a=sD(256,256,(e,t)=>{e.fillStyle=`#ffcf3f`,e.fillRect(0,0,t,t),e.fillStyle=`#17171d`;for(let t of[84,172])e.beginPath(),e.ellipse(t,104,15,25,0,0,Z),e.fill();e.lineCap=`round`,e.strokeStyle=`#17171d`,e.lineWidth=14,e.beginPath(),e.moveTo(56,62),e.lineTo(106,78),e.moveTo(200,62),e.lineTo(150,78),e.stroke(),e.lineWidth=12,e.beginPath(),e.arc(128,206,38,Math.PI*1.18,Math.PI*1.82),e.stroke()}),o=Q(`#ffffff`,.38,0,{map:a,emissive:`#ffffff`,emissiveMap:a,emissiveIntensity:.12}),s=Q(`#ffffff`,.5,0,{map:sD(256,96,(e,t,n)=>{e.fillStyle=`#14204a`,e.fillRect(0,0,t,n),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`58px "Dela Gothic One", sans-serif`,e.fillText(`POLİS`,t/2,n/2+4)})});return aT([...[-1,1].flatMap(e=>[[$(.36,.62,.38,.03),t,[e*.19,.4,0]],[$(.37,.14,.44,.03),r,[e*.19,.07,.03]]]),[$(.78,.76,.4,.04),e,[0,1.08,0]],[$(.8,.1,.42,.02),r,[0,.75,0]],[$(.14,.1,.03,.01),i,[0,.75,.215]],[new sd(.6,.22),s,[0,1.02,.204]],[rT(.085,.085,.03,6).rotateX(Math.PI/2),i,[.23,1.3,.205]],...[-1,1].flatMap(t=>{let r=t>0?[-1.15,0,.1]:[-.35,0,-.16],i=(e,n)=>[t*.58,1.38+e*Math.cos(r[0]),e*Math.sin(r[0])];return[[$(.34,.5,.36,.04),e,i(-.2),r],[$(.33,.24,.35,.04),n,i(-.56),r]]}),[$(.6,.56,.54,.12),n,[0,1.76,0]],[new sd(.5,.48),o,[0,1.75,.273]],[$(.68,.16,.64,.05),t,[0,2.06,0]],[$(.8,.13,.76,.05),e,[0,2.18,0]],[$(.6,.045,.26,.02),r,[0,2,.38],[.2,0,0]],[rT(.075,.075,.03,6).rotateX(Math.PI/2),i,[0,2.1,.33]]])},ekip(){let e=Q(`#f4f6fb`,.25),t=Q(`#1d47c4`,.28),n=Q(`#16222e`,.06,.4),r=Q(`#16161b`,.75),i=Q(`#dfe4ec`,.25,.5),a=Q(`#fff4cf`,.2,0,{emissive:`#ffe9a8`,emissiveIntensity:1.5}),o=Q(`#ff3b30`,.3,0,{emissive:`#ff1e10`,emissiveIntensity:1}),s=Q(`#ff2036`,.2,0,{emissive:`#ff1028`,emissiveIntensity:1.8}),c=Q(`#2a6bff`,.2,0,{emissive:`#1a55ff`,emissiveIntensity:1.8}),l=Q(`#ffffff`,.3,0,{map:sD(512,128,(e,t,n)=>{e.fillStyle=`#1d47c4`,e.fillRect(0,0,t,n),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`92px "Dela Gothic One", sans-serif`,e.fillText(`POLİS`,t/2,n/2+6)})}),u=rT(.085,.085,.06,20);return aT([[$(3.3,.42,1.36,.05),e,[0,.45,0]],[$(3.32,.14,1.38,.03),t,[0,.32,0]],[$(1.8,.42,1.16,.06),n,[-.15,.84,0]],[$(1.9,.09,1.24,.03),e,[-.15,1.06,0]],...[-1,1].flatMap(t=>[-1.02,.72].map(n=>[$(.1,.42,.08,.02),e,[n,.84,t*.57]])),...[-1,1].map(e=>[new sd(1.5,.375),l,[-.1,.5,e*.7],[e>0?-0:0,e>0?0:Math.PI,0]]),...[.95,1.2,1.45].flatMap(t=>[-.42,-.14,.14,.42].map(n=>[u,e,[t,.68,n]])),...[-1.45,-1.22].flatMap(t=>[-.42,-.14,.14,.42].map(n=>[u,e,[t,.68,n]])),...[-1,1].flatMap(e=>[[$(.06,.16,.26,.02),a,[1.65,.5,e*.45]],[$(.06,.14,.26,.02),o,[-1.65,.5,e*.45]],[$(.24,.16,.3,.04),e>0?s:c,[.9,.8,e*.25]]]),...[-1.05,1.05].flatMap(e=>[-1,1].flatMap(n=>[[rT(.32,.32,.2,32).rotateX(Math.PI/2),r,[e,.32,n*.64]],[rT(.18,.18,.22,24).rotateX(Math.PI/2),i,[e,.32,n*.64]],[rT(.06,.06,.25,16).rotateX(Math.PI/2),t,[e,.32,n*.64]]]))])},paket(){let e=Q(`#ffffff`,.85,0,{map:sD(256,320,(e,t,n)=>{e.fillStyle=`#c99a62`,e.fillRect(0,0,t,n);for(let r=0;r<900;r++)e.fillStyle=`rgba(${r%2?`255,235,200`:`90,55,20`},.09)`,e.fillRect(tT()*t,tT()*n,1+tT()*14,1);e.fillStyle=`rgba(80,45,15,.16)`,e.fillRect(0,n-26,t,3),e.fillStyle=`#d3192b`,e.beginPath(),e.ellipse(t/2,n*.5,104,112,0,0,Z),e.fill(),e.fillStyle=`#fff3dc`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`44px "Dela Gothic One", sans-serif`,e.translate(t/2,n*.5),e.scale(1,1.9),e.fillText(`DÜRÜM`,0,2)}),...nT}),t=Q(`#b98a55`,.9,0,nT),n=Q(`#5e3f22`,1),r=(e,t)=>{let n=new _l;n.moveTo(-e/2,0),n.lineTo(e/2,0),n.lineTo(e/2,t);let r=Math.round(e/.1);for(let i=1;i<=r;i++)n.lineTo(e/2-(i-.5)*e/r,t-.07),n.lineTo(e/2-i*e/r,t);let i=new ld(n),a=i.attributes.position,o=i.attributes.uv;for(let n=0;n<a.count;n++)o.setXY(n,a.getX(n)/e+.5,a.getY(n)/t);return i};return aT([[r(1.25,1.4),e,[0,0,.36],[.05,0,0]],[r(1.25,1.4),t,[0,0,-.36],[-.05,0,0]],...[-1,1].map(e=>[r(.72,1.4),t,[e*.625,0,0],[0,Math.PI/2,0]]),[$(1.2,.9,.66,.02),n,[0,.46,0]]])},damga(){let e=Q(`#7c4224`,.38),t=Q(`#532a16`,.45),n=Q(`#d3192b`,.5),r=Q(`#e0b050`,.3,.4);return aT([[$(1.5,.2,1.05,.05),n,[0,.1,0]],[$(1.62,.26,1.16,.06),e,[0,.33,0]],[$(1.66,.05,1.2,.02),r,[0,.47,0]],[iT([[0,0],[.24,0],[.26,.05],[.13,.16],[.11,.42],[.15,.6],[.27,.78],[.31,.98],[.25,1.17],[.12,1.27],[0,1.29]],36),t,[0,.48,0]],[new pd(.14,.035,10,30).rotateX(Math.PI/2),r,[0,.66,0]]])},kristal(){let e=iT([[0,-.62],[.2,-.1],[.17,.2],[0,.8]],6).toNonIndexed();return e.computeVertexNormals(),aT([[e,Q(`#ff2a22`,.12,.1,{emissive:`#c4060a`,emissiveIntensity:1.1,flatShading:!0})],[e,new oo({color:new V(`#ff7a5c`).multiplyScalar(1.6)}),[0,.02,0],[0,.5,0],[.45,.8,.45]]])}};function hT(e,t,n,r){let i=sD(256,360,(i,a,o)=>{i.fillStyle=e,i.fillRect(0,0,a,o),i.strokeStyle=n,i.lineWidth=7,i.strokeRect(14,14,a-28,o-28),i.fillStyle=t,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`150px serif`,i.fillText(`♦`,a/2,o/2+6);for(let e of[0,Math.PI])i.save(),i.translate(a/2,o/2),i.rotate(e),i.font=`700 58px serif`,i.fillText(r,-86,-132),i.restore()}),a=new Td({map:i,roughness:.35,emissive:`#ffffff`,emissiveMap:i,emissiveIntensity:.18}),o=Q(n,.5);return aT([[new mc(.56,.8,.02),[o,o,o,o,a,a]]])}var gT={},_T=e=>gT[e]??=(mT[e]??oT.model[e])();function vT(e){let t=_T(e).clone();return d7.add(t),t}async function yT(e,t=.2){let n=e.scale.x;t&&await K(t,t=>e.scale.setScalar(n*(1-t)||.001)),e.removeFromParent()}var bT=(e,t,n)=>{let r=new sd(e,t,4,4),i=r.attributes.position;for(let r=0;r<i.count;r++)i.setZ(r,n*(i.getX(r)/e)**2*4+n*.5*(i.getY(r)/t)**2*4);return r.computeVertexNormals(),r},xT=(e,t=128,n=128)=>new Td({map:sD(t,n,e),roughness:.8,...nT}),ST={shard:{n:48,life:1.5,g:11,y:.06,size:1,make:()=>[new od(.13).scale(.55,1.35,.55),Q(`#ff3b2e`,.15,.1,{emissive:`#b8060a`,emissiveIntensity:1,flatShading:!0})]},buz:{n:48,life:1.5,g:11,y:.06,size:1,make:()=>[new od(.13).scale(.55,1.35,.55),Q(`#d4f1ff`,.15,.1,{emissive:`#4fb4ff`,emissiveIntensity:.7,flatShading:!0})]},shell:{n:48,life:3.2,g:13,y:.07,size:1.15,tip:1,make:()=>[iT([[0,-.15],[.065,-.15],[.065,-.12],[.05,-.11],[.055,.06],[.035,.1],[.035,.15]],10),Q(`#e0a13a`,.3,.5,{emissive:`#7a4300`,emissiveIntensity:.9,...nT})]},rock:{n:40,life:1.6,g:15,y:.08,size:1,make:()=>[new bc(.15,0).scale(1,.72,1.25),Q(`#8d828f`,.95,0,{flatShading:!0})]},cream:{n:40,life:1.3,g:11,y:.05,size:1,dead:1,colors:[`#fff3e2`,`#fff3e2`,`#ff8fb8`,`#5a2d18`],make:()=>[new dd(.12,12,8).scale(1,.75,1),Q(`#ffffff`,.4)]},cam:{n:48,life:1.6,g:12,y:.05,size:1.1,make:()=>[new fd(.16).scale(.8,1.3,.22),Q(`#3cc26c`,.07,.1,{emissive:`#0f6a30`,emissiveIntensity:.8,flatShading:!0})]},icki:{n:64,life:1,g:12,y:.03,size:1,dead:1,make:()=>[new dd(.075,10,8),Q(`#f5ab2e`,.12,0,{emissive:`#b25c06`,emissiveIntensity:.7})]},mirror:{n:48,life:1.5,g:9,y:.05,size:1,colors:[`#ffffff`,`#ff8ad0`,`#7fe4ff`,`#ffe37a`,`#a9ff9a`],make:()=>[new mc(.15,.15,.03),Q(`#ffffff`,.15,.2,{emissive:`#ffffff`,emissiveIntensity:.25})]},paper:{n:20,life:2,g:5,slow:1.3,y:.05,size:1,make:()=>[bT(.42,.56,.05),xT((e,t,n)=>{e.fillStyle=`#f7f1df`,e.fillRect(0,0,t,n),e.fillStyle=`#b3261e`,e.fillRect(24,14,80,9),e.fillStyle=`#8a8270`;for(let t=0;t<7;t++)e.fillRect(14,36+t*12,100-t%3*14,4)})]},bill:{n:24,life:2,g:5,slow:1.2,y:.05,size:1,make:()=>[bT(.56,.28,.05),xT((e,t,n)=>{e.fillStyle=`#6fae7c`,e.fillRect(0,0,t,n),e.strokeStyle=`#2f6b42`,e.lineWidth=8,e.strokeRect(8,6,t-16,n-12),e.fillStyle=`#2f6b42`,e.beginPath(),e.arc(t/2,n/2,17,0,Z),e.fill()},128,64)]},petal:{n:48,life:2,g:5,slow:1.1,y:.05,size:1,colors:[`#e01a40`,`#b50f30`,`#ff5a7a`,`#fff1ee`],make:()=>[bT(.24,.28,.06),Q(`#ffffff`,.6,0,nT)]},drop:{n:64,life:.95,g:12,y:.03,size:1,dead:1,make:()=>[new dd(.075,10,8),Q(`#8fd6ff`,.1,0,{emissive:`#2f8fd6`,emissiveIntensity:.5})]},chip:{n:32,life:1.9,g:12,y:.05,size:1,colors:[`#ffd25a`,`#d6232f`,`#ffd25a`,`#1f1a26`],make:()=>[rT(.15,.15,.05,24),Q(`#ffffff`,.3,.15)]},brick:{n:40,life:1.9,g:13,y:.1,size:1,colors:[`#e23a30`,`#ffd12e`,`#2f7fe8`,`#3cb44a`,`#ff8a1f`],make:()=>[$(.3,.2,.3,.03),Q(`#ffffff`,.3)]}},CT=new Cn,wT=new V,TT={};function ET(e){if(TT[e])return TT[e];let t=ST[e],[n,r]=t.make(),i=new ls(n,r,t.n);i.frustumCulled=i.visible=!1,CT.scale.setScalar(0),CT.updateMatrix();for(let e=0;e<t.n;e++)i.setMatrixAt(e,CT.matrix),t.colors&&i.setColorAt(e,wT.set(t.colors[e%t.colors.length]));return d7.add(i),TT[e]={...t,m:i,next:0,bits:Array.from({length:t.n},()=>({age:t.life,p:new L,v:new L,r:new L,w:0,k:1}))}}function eE(e,t,n,{push:r=[0,3,0],wide:i=2.4,size:a=1}={}){let o=ET(e);o.m.visible=!0;for(let e=0;e<n;e++){let e=o.bits[o.next++%o.n];e.age=-tT()*.04,e.p.copy(t),e.v.set(r[0]+(tT()-.5)*2*i,r[1]*(.6+tT()*.7),r[2]+(tT()-.5)*2*i),e.r.set(tT()*6,tT()*6,tT()*6),e.w=6+tT()*10,e.k=a*(.7+tT()*.6)}}n2.add(e=>{for(let t of Object.values(TT)){if(!t.m.visible)continue;let n=!1;t.bits.forEach((r,i)=>{r.age>t.life||(r.age+=e,n=!0,r.v.y-=t.g*e,t.slow&&r.v.y<-t.slow&&(r.v.y=-t.slow,r.v.x+=Math.sin(r.age*6+i)*3*e,r.v.x*=.97,r.v.z*=.96),r.p.addScaledVector(r.v,e),r.p.y<t.y&&(r.p.y=t.y,r.v.set(r.v.x*.5,t.dead||t.slow||r.v.y>-1.2?0:-r.v.y*.42,r.v.z*.5),r.w*=t.slow?0:.5,t.tip||t.slow)&&(r.r.x=Math.PI/2),r.r.x+=r.p.y>t.y+.01?r.w*e:0,r.r.z+=r.w*.6*e,CT.position.copy(r.p),CT.rotation.set(r.r.x,r.r.y,r.r.z),CT.scale.setScalar(t.size*r.k*Math.max(0,Math.min(1,(t.life-r.age)*3))),CT.updateMatrix(),t.m.setMatrixAt(i,CT.matrix))}),t.m.instanceMatrix.needsUpdate=!0,t.m.visible=n}});var tE=(e,t,n,r,i,a=0)=>{e.beginPath();for(let o=0;o<n*2;o++){let s=(o%2?i:r)*(1-.18*(o*7%5)/5),c=a+o/(n*2)*Z;e.lineTo(t/2+Math.cos(c)*s,t/2+Math.sin(c)*s)}e.closePath()},nE=(e,t)=>{e.fillStyle=`#fffdf6`,e.strokeStyle=`#2a1a2e`,e.lineWidth=t*.022,e.lineJoin=`round`;for(let[n,r]of[[.12,.4],[.31,.78],[.5,.5],[.69,.78],[.88,.4]]){let i=n*t,a=t*.095,o=t*.1,s=o+r*t;e.beginPath(),e.moveTo(i-a,o),e.quadraticCurveTo(i,o-t*.06,i+a,o),e.quadraticCurveTo(i+a*.9,o+r*t*.6,i,s),e.quadraticCurveTo(i-a*.9,o+r*t*.6,i-a,o),e.closePath(),e.fill(),e.stroke()}},rE={vizor:(e,t)=>{e.lineWidth=9,e.strokeStyle=`#ffda80`,e.shadowColor=`#542107`,e.shadowBlur=6,e.translate(t/2,t/2);for(let t=0;t<4;t++)e.beginPath(),e.moveTo(55,110),e.lineTo(110,110),e.lineTo(110,55),e.stroke(),e.rotate(Math.PI/2)},flas:(e,t)=>{e.fillStyle=`#b4deff`,tE(e,t,8,t*.49,t*.11),e.fill(),e.fillStyle=`#ffffff`,tE(e,t,4,t*.49,t*.16),e.fill()},birikinti:(e,t)=>{for(let[n,r]of[[`rgba(255,236,190,.95)`,1],[`rgba(214,134,24,.92)`,.86]]){e.fillStyle=n;for(let[n,i,a]of[[.5,.5,.3],[.3,.42,.15],[.68,.36,.17],[.7,.64,.14],[.36,.7,.16],[.14,.6,.06],[.88,.5,.055],[.52,.13,.06]])e.beginPath(),e.arc(n*t,i*t,a*t*r,0,Z),e.fill()}e.fillStyle=`rgba(255,255,255,.6)`;for(let[n,r,i]of[[.42,.4,.05],[.6,.56,.03],[.5,.33,.02]])e.beginPath(),e.arc(n*t,r*t,i*t,0,Z),e.fill()},parilti:(e,t)=>{let n=t/2;e.translate(n,n);for(let[t,r,i]of[[`#ffd23d`,1,.13],[`#ffffff`,.72,.08]]){e.fillStyle=t;for(let[t,a]of[[0,1],[Math.PI/4,.5]]){e.save(),e.rotate(t),e.beginPath();for(let t=0;t<8;t++){let o=n*a*(t%2?i:r),s=t*Math.PI/4;e.lineTo(Math.cos(s)*o,Math.sin(s)*o)}e.fill(),e.restore()}}},duman:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,.85)`),n.addColorStop(.5,`rgba(255,255,255,.4)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},alev:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);n.addColorStop(0,`#fff`),n.addColorStop(.2,`#ffe08a`),n.addColorStop(.6,`rgba(255,140,30,.9)`),n.addColorStop(1,`rgba(255,110,0,0)`),e.fillStyle=n,tE(e,t,7,t*.48,t*.19),e.fill()},vurus:(e,t)=>{e.fillStyle=`#ff9a1f`,tE(e,t,9,t*.49,t*.25,.2),e.fill(),e.fillStyle=`#ffe27a`,tE(e,t,9,t*.38,t*.19,.2),e.fill(),e.fillStyle=`#fff`,tE(e,t,9,t*.25,t*.12,.2),e.fill()},catlak:(e,t)=>{let n=t/2;for(let[r,i]of[[11,`rgba(24,16,12,.92)`],[4,`rgba(120,88,58,.75)`]]){e.strokeStyle=i,e.lineWidth=r,e.lineJoin=`round`;for(let r=0;r<13;r++){let i=r/13*Z,a=t*.09,o=n+Math.cos(i)*a,s=n+Math.sin(i)*a;e.beginPath(),e.moveTo(o,s);for(let n=1;n<6;n++)i+=Math.sin(r*5.3+n*2.9)*.32,a=t*(.05+(.02+.045*(r*3%4)/3)),o+=Math.cos(i)*a,s+=Math.sin(i)*a,e.lineTo(o,s);e.stroke()}}},krema:(e,t)=>{let n=t/2,r=(r,i,a)=>{e.beginPath(),e.arc(n+r*t,n*.94+i*t,a*t,0,Z),e.fill()},i=i=>{r(0,0,.23*i);for(let e=0;e<11;e++){let t=e/11*Z+e%3*.13,n=.2+.035*(e*5%4);r(Math.cos(t)*n*i,Math.sin(t)*n*i,(.055+.018*(e*7%3))*i)}for(let[r,a,o]of[[-.17,.2,.17],[.02,.24,.24],[.17,.18,.13]])e.beginPath(),e.roundRect(n+r*t-t*.035*i,n+(a-.12)*t,t*.07*i,(o+.1)*t*i,t*.035),e.fill()};e.fillStyle=`#e3c7a4`,i(1.05),e.fillStyle=`#fff8ec`,i(.96),e.fillStyle=`#ff8fb8`;for(let[r,i,a]of[[-.12,-.1,.045],[.13,-.03,.035],[.02,.08,.05]])e.beginPath(),e.arc(n+r*t,n+i*t,a*t,0,Z),e.fill();e.fillStyle=`#d4122c`,e.beginPath(),e.arc(n+.03*t,n-.15*t,.05*t,0,Z),e.fill()},yayin:(e,t)=>{let n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,`#3a4a78`),n.addColorStop(1,`#1b1f38`),e.fillStyle=n,e.beginPath(),e.roundRect(7,7,t-14,t-14,22),e.fill(),e.strokeStyle=`#38d67a`,e.lineWidth=9,e.stroke()},kamera:(e,t)=>{let n=t/100;e.fillStyle=`#1a1c26`,e.strokeStyle=`#3d4154`,e.lineWidth=2.4*n,e.beginPath(),e.roundRect(3*n,3*n,94*n,94*n,9*n),e.fill(),e.stroke(),e.fillStyle=`#eceef6`,e.beginPath(),e.roundRect(28*n,33*n,30*n,30*n,6*n),e.fill(),e.beginPath(),e.moveTo(61*n,45*n),e.lineTo(74*n,35*n),e.lineTo(74*n,61*n),e.lineTo(61*n,51*n),e.fill(),e.lineCap=`round`;for(let[t,r]of[[`#1a1c26`,13],[`#ff4157`,6.5]])e.strokeStyle=t,e.lineWidth=r*n,e.beginPath(),e.moveTo(27*n,71*n),e.lineTo(73*n,25*n),e.stroke();e.fillStyle=`rgba(0,0,0,.6)`,e.beginPath(),e.roundRect(8*n,79*n,36*n,13*n,4*n),e.fill(),e.fillStyle=`#fff`,e.font=`700 ${10*n}px "Barlow Condensed", sans-serif`,e.textBaseline=`middle`,e.fillText(`Kubilay`,12*n,86*n)},elendi:(e,t)=>{e.scale(1,5);let n=t/5,r=n/2,i=t/512;e.fillStyle=`rgba(10,8,12,.9)`,e.strokeStyle=`#e0202e`,e.lineWidth=6*i,e.beginPath(),e.roundRect(5*i,5*i,t-10*i,n-10*i,12*i),e.fill(),e.stroke(),e.textBaseline=`middle`,e.font=`700 ${46*i}px "Barlow Condensed", sans-serif`,e.fillStyle=`#7db4ff`,e.fillText(`Rakip`,26*i,r+2*i);let a=26*i+e.measureText(`Rakip`).width,o=t-26*i-e.measureText(`Serhat`).width-a,s=Math.min(1,o/(200*i));e.textAlign=`right`,e.fillStyle=`#ffd05a`,e.fillText(`Serhat`,t-26*i,r+2*i),e.translate(a+(o-178*i*s)/2,r),e.scale(s,s),e.fillStyle=`#fff`;for(let t of[[[0,-6],[40,-10],[118,-10],[118,-5],[80,-2],[76,6],[46,6],[40,0],[14,14],[0,14]],[[50,6],[64,6],[74,26],[60,30]],[[34,5],[43,5],[38,20],[28,20]]])e.beginPath(),t.forEach(([t,n])=>e.lineTo(t*i,n*i)),e.fill();e.translate(158*i,0),e.strokeStyle=`#fff`,e.lineWidth=5*i,e.beginPath(),e.arc(0,0,15*i,0,Z),e.stroke(),e.fillStyle=`#ff3b46`,e.beginPath(),e.arc(0,0,6*i,0,Z),e.fill();for(let t=0;t<4;t++)e.rotate(Math.PI/2),e.fillRect(-2*i,14*i,4*i,10*i)},nobetci:(e,t)=>{let n=t/100,r=[`PZT`,`SAL`,`ÇAR`,`PER`,`CUM`];e.fillStyle=`#f3ead2`,e.fillRect(0,0,t,t),e.fillStyle=`#3f4d2c`,e.fillRect(0,0,t,19*n),e.fillStyle=`#f7e9c0`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${10.5*n}px "Dela Gothic One", sans-serif`,e.save(),e.translate(t/2,10*n);let i=Math.min(1,88*n/e.measureText(`NÖBET LİSTESİ`).width);e.scale(i,i),e.fillText(`NÖBET LİSTESİ`,0,0),e.restore(),r.forEach((t,r)=>{let i=(27.5+r*16)*n;e.strokeStyle=`rgba(70,60,40,.4)`,e.lineWidth=.7*n,e.strokeRect(5*n,i-7*n,90*n,14*n),e.textAlign=`left`,e.fillStyle=`#4a4232`,e.font=`700 ${10*n}px "Barlow Condensed", sans-serif`,e.fillText(t,9*n,i),e.fillStyle=`#c1121f`,e.font=`${10.5*n}px "Dela Gothic One", sans-serif`,e.fillText(`ERAY`,36*n,i),e.strokeStyle=`#c1121f`,e.lineWidth=2*n,e.beginPath(),e.moveTo(80*n,i),e.lineTo(84*n,i+4*n),e.lineTo(91*n,i-5*n),e.stroke()})},yenilgi:(e,t,n)=>{let r=t/2;e.translate(r,n*.5);let i=e.createRadialGradient(0,0,10,0,0,r);i.addColorStop(0,`rgba(255,40,50,.6)`),i.addColorStop(.5,`rgba(150,10,25,.3)`),i.addColorStop(1,`rgba(90,0,15,0)`),e.fillStyle=i,e.save(),e.scale(1,.5),e.beginPath(),e.arc(0,0,r,0,Z),e.fill(),e.restore(),e.lineJoin=`round`;let a=(t,n,r,i,a)=>{e.beginPath(),t.forEach(t=>e.lineTo(...t)),e.closePath();let o=e.createLinearGradient(0,-190,0,190);o.addColorStop(0,n),o.addColorStop(1,r),e.fillStyle=o,e.fill(),e.strokeStyle=i,e.lineWidth=a,e.stroke()};for(let e of[-1,1])for(let t=4;t>=0;t--){let n=95+t*14,r=235+t*52,i=-20-t*30;a([[e*n,60-t*26],[r*.62*e,i-6],[e*r,i-62],[r*.72*e,i+34],[e*n,96-t*20]],`#6d6473`,`#1d1722`,t%2?`#a5243a`:`#d8485a`,4)}a([[0,-205],[92,-120],[104,30],[0,190],[-104,30],[-92,-120]],`#4c4453`,`#120d17`,`#c9a15a`,8),a([[0,-165],[60,-95],[66,10],[0,125],[-66,10],[-60,-95]],`#a3152b`,`#34060f`,`#ff5a68`,4),a([[0,-140],[26,-85],[0,-30],[-26,-85]],`#ffb0b4`,`#c81f38`,`#fff0ee`,3),e.strokeStyle=`#0c0810`,e.lineWidth=6,e.beginPath();for(let t of[[-40,-110],[-12,-70],[-30,-40],[14,10],[-8,60],[10,110]])e.lineTo(...t);e.stroke(),a([[-395,8],[395,8],[350,62],[395,116],[-395,116],[-350,62]],`#241a2b`,`#0d0812`,`#c9a15a`,5),e.font=`116px "Dela Gothic One", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;let o=Math.min(1,600/e.measureText(`YENİLGİ`).width);e.save(),e.translate(0,58),e.scale(o,o),e.lineWidth=18,e.strokeStyle=`#17060c`,e.strokeText(`YENİLGİ`,0,4);let s=e.createLinearGradient(0,-50,0,50);s.addColorStop(0,`#ffe9e2`),s.addColorStop(.5,`#ff7a7a`),s.addColorStop(1,`#c0152f`),e.fillStyle=s,e.fillText(`YENİLGİ`,0,4),e.restore()},ustdis:(e,t)=>nE(e,t),altdis:(e,t)=>{e.translate(0,t),e.scale(1,-1),nE(e,t)},rune:(e,t)=>{let n=t/2;e.strokeStyle=`#ff3a2e`,e.fillStyle=`#ffb199`,e.shadowColor=`#ff2010`,e.shadowBlur=16;for(let[r,i]of[[.46,9],[.4,4],[.2,6]])e.lineWidth=i,e.beginPath(),e.arc(n,n,r*t,0,Z),e.stroke();e.lineWidth=6;for(let r of[0,Math.PI]){e.beginPath();for(let i=0;i<4;i++){let a=r+i/3*Z-Math.PI/2;e.lineTo(n+Math.cos(a)*t*.4,n+Math.sin(a)*t*.4)}e.stroke()}for(let r=0;r<18;r++){let i=r/18*Z;e.save(),e.translate(n+Math.cos(i)*t*.43,n+Math.sin(i)*t*.43),e.rotate(i),e.fillRect(-5,-9,10,5),e.fillRect(-5,r%3?0:4,10,5),e.restore()}},kirksekiz:(e,t)=>{let n=t/2;e.translate(n,n),e.rotate(-.16),e.strokeStyle=e.fillStyle=`#d8122a`,e.lineWidth=t*.045,e.strokeRect(-t*.4,-t*.29,t*.8,t*.58),e.lineWidth=t*.014,e.strokeRect(-t*.35,-t*.24,t*.7,t*.48),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${t*.36}px "Dela Gothic One", sans-serif`,e.fillText(`48`,0,-t*.035),e.font=`700 ${t*.095}px "Barlow Condensed", sans-serif`,e.fillText(`SINIFTA KALDI`,0,t*.165)},sus:(e,t)=>{let n=t/2,r=t/100;e.translate(n,n),e.lineCap=e.lineJoin=`round`,e.fillStyle=`rgba(28,8,14,.82)`,e.beginPath(),e.arc(0,0,44*r,0,Z),e.fill(),e.strokeStyle=`#fff`,e.fillStyle=`#fff`,e.lineWidth=5*r,e.beginPath(),e.roundRect(-9*r,-27*r,18*r,34*r,9*r),e.fill(),e.beginPath(),e.arc(0,-3*r,18*r,.12,Math.PI-.12),e.moveTo(0,15*r),e.lineTo(0,26*r),e.moveTo(-10*r,26*r),e.lineTo(10*r,26*r),e.stroke(),e.strokeStyle=`#ff2b46`,e.lineWidth=8*r,e.beginPath(),e.arc(0,0,43*r,0,Z),e.moveTo(-30*r,-30*r),e.lineTo(30*r,30*r),e.stroke()},nota:(e,t)=>{e.fillStyle=`#ffd45c`,e.strokeStyle=`#6b3a00`,e.lineWidth=t*.035,e.lineJoin=`round`;let n=new Path2D,r=t/100;n.ellipse(30*r,76*r,15*r,11*r,-.4,0,Z),n.moveTo(85*r,66*r),n.ellipse(70*r,66*r,15*r,11*r,-.4,0,Z),n.moveTo(37*r,74*r),n.lineTo(37*r,22*r),n.lineTo(84*r,12*r),n.lineTo(84*r,64*r),n.lineTo(77*r,64*r),n.lineTo(77*r,31*r),n.lineTo(44*r,38*r),n.lineTo(44*r,74*r),n.closePath(),e.stroke(n),e.fill(n)},iz:(e,t)=>{e.fillStyle=`rgba(18,14,14,.85)`;for(let n=0;n<16;n++)for(let r of[-1,1])e.save(),e.translate(t/2+r*t*.2,(n+.5)*(t/16)),e.rotate(r*.5),e.fillRect(-t*.17,-t*.018,t*.34,t*.036),e.restore()},dalga:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,t*.4,t/2,t/2,t*.5);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.65,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},halka:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,t*.3,t/2,t/2,t*.5);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.72,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},kungfu:(e,t)=>{e.font=`900 ${t*.46}px "Yu Mincho", "SimSun", "Songti SC", "Noto Serif CJK SC", serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=20,e.strokeStyle=`#7a3200`,e.strokeText(`功夫`,t/2,t/2),e.fillStyle=`#ffd766`,e.fillText(`功夫`,t/2,t/2)},yarasa:(e,t)=>{e.fillStyle=`#140d1f`,e.strokeStyle=`#8a63d6`,e.lineWidth=5,e.beginPath();let n=t/100;for(let[t,r]of[[50,34],[46,26],[43,36],[34,40],[24,28],[4,30],[12,42],[14,56],[24,52],[31,62],[38,56],[50,74],[62,56],[69,62],[76,52],[86,56],[88,42],[96,30],[76,28],[66,40],[57,36],[54,26]])e.lineTo(t*n,r*n);e.closePath(),e.stroke(),e.fill(),e.fillStyle=`#fff`;for(let t of[47,53])e.beginPath(),e.arc(t*n,41*n,1.5*n,0,Z),e.fill()},kalp:(e,t)=>{e.fillStyle=`#ff4f7d`,e.strokeStyle=`#fff`,e.lineWidth=9;let n=t/2;e.beginPath(),e.moveTo(n,t*.85),e.bezierCurveTo(-t*.1,t*.5,t*.18,t*.02,n,t*.3),e.bezierCurveTo(t*.82,t*.02,t*1.1,t*.5,n,t*.85),e.stroke(),e.fill()}},iE={},aE={elendi:[512,512],nobetci:[512,512],yenilgi:[1024,512]},oE=e=>iE[e]??=sD(...aE[e]??[256,256],rE[e]??oT.mark[e]),sE=new sd(1,1).rotateX(-Math.PI/2);function cE(e,t,n,{flat:r=!1,color:i=`#ffffff`,turn:a=0,tall:o=1,front:s=!0}={}){let c={map:oE(e),color:i,transparent:!0,depthWrite:!1},l=r?new U(sE,new oo(c)):new Ea(new fa({...c,depthTest:!s,rotation:a}));return l.position.copy(t),r&&(l.rotation.y=a),l.scale.set(n,r?1:n*o,n*o),l.renderOrder=r?1:6,d7.add(l),l.userData.off=async(e=.3)=>{await K(e,e=>l.material.opacity=1-e),l.removeFromParent(),l.material.dispose()},l}function lE(e,t,n=6,r=1,i=.9){for(let a=0;a<n;a++){let n=e.clone().add(new L((tT()-.5)*r,(tT()-.3)*r*.6,(tT()-.5)*r)),a=new L((tT()-.5)*r,i*(.6+tT()),(tT()-.5)*r),o=cE(`duman`,n,.1,{color:t,front:!1});K(.7+tT()*.5,e=>{o.position.copy(n).addScaledVector(a,e),o.scale.setScalar(r*(.4+e)),o.material.opacity=.75*(1-e)}).then(()=>{o.removeFromParent(),o.material.dispose()})}}function uE(){let e=new wn;for(let t in mT)e.add(_T(t));for(let t in ST)e.add(ET(t).m.clone());for(let e in rE)oE(e);return e.add(new Ea(new fa({map:oE(`vurus`),transparent:!0,depthWrite:!1,depthTest:!1})),new U(sE,new oo({map:oE(`rune`),transparent:!0,depthWrite:!1}))),rC(e)}var dE=[`durukan`,`kubilay`,`emre`,`akif`,`arhan`,`serhat`,`samet`],fE={arhan:{koy:[[.25,1.52],[2.02,1.31],[3.58,2.94]],vur:[[6.78,1.34],[8.38,1.95],[10.58,1.11],[11.95,1.84]],ol:[[14.05,2.28],[16.58,1.96],[18.79,2.26]],kendine:[[21.31,2.32]],ozel:[[23.88,2.04],[26.18,2.49]]},emre:{koy:[[.25,2.58],[3.08,2.43],[5.77,3.19]],vur:[[9.22,1.1],[10.57,.82],[11.65,1.21],[13.12,2.74]],ol:[[16.11,2.21],[18.58,1.8],[20.64,2.02]],kendine:[[22.92,2.45]],ozel:[[25.63,2.73],[28.61,2.25]]},serhat:{koy:[[.25,1.82],[2.32,2.25],[4.82,2.06]],vur:[[7.14,.81],[8.21,1.11],[9.58,2.92],[12.75,1.55]],ol:[[14.55,1.79],[16.6,1.63],[18.48,1.81]],kendine:[[20.54,2.87]],ozel:[[23.67,3.14],[27.07,1.97]]},kubilay:{koy:[[80.37,3.13],[83.76,1.5],[85.51,1.91]],vur:[[87.67,1.11],[89.03,1.92],[91.21,1.45],[92.92,2.04]],ol:[[95.21,2.08],[97.55,1.56],[99.36,1.85]],kendine:[[101.47,2.52]],ozel:[[104.24,2.36],[106.85,2.45]]},samet:{koy:[[.25,1.32],[1.83,2.54],[4.63,1.65]],vur:[[6.53,1.7],[8.48,1.18],[9.91,1.41],[11.57,1.59]],ol:[[13.42,2.23],[15.9,2.34],[18.49,2.26]],kendine:[[21,3.76]],ozel:[[25.01,2.56],[27.83,2.51]]},akif:{koy:[[.25,2.54],[3.05,1.86],[5.17,2.01]],vur:[[7.44,1.65],[9.34,1.57],[11.16,2.06],[13.48,2.13]],ol:[[15.86,2.21],[18.33,1.6],[20.19,1.46]],kendine:[[21.9,2.32]],ozel:[[24.47,2.15],[26.87,2.6]]},durukan:{koy:[[.25,3.32],[3.82,3.45],[7.52,2.81],[10.58,2.55]],vur:[[13.38,2.03],[15.67,2.16],[18.08,3.03],[21.36,2.26],[23.87,2.32]],ol:[[26.44,1.82],[28.51,2.77],[31.53,2.3],[34.08,1.36]],kendine:[[113.01,1.84],[75.02,3.15]],ozel:[[145.16,2.97],[148.38,3.15]]}},pE={"arhan:kungfu":{koy:[[103.16,2.25],[105.66,2.71]],vur:[[108.62,1.54],[110.42,1.86]],ol:[[112.54,1.96],[114.75,1.8]]},"emre:maske":{koy:[[120.6,3.65],[124.5,2.34]],vur:[[127.09,2.21],[129.55,1.5]],ol:[[131.3,1.97],[133.53,2.15]]},"durukan:opera":{koy:[[151.78,1.77],[153.8,3.54]],vur:[[157.59,1.27],[159.11,1.46]],ol:[[160.82,1.87],[162.94,2.07]]},"durukan:gala":{koy:[[165.26,1.92]],vur:[[167.43,1.7],[169.38,1.43]],ol:[[171.06,1.01]]},"durukan:ajan":{koy:[[172.32,3.61],[176.18,3.15]],vur:[[179.58,2.61],[182.45,1.97]],ol:[[184.67,3.01],[187.93,4.05]]},"serhat:sonsuz":{koy:[[120.09,2.06],[122.4,2.86]],vur:[[125.51,2.99],[128.75,2.04]],ol:[[131.04,2.23],[133.53,2.44]],ozel:[[136.23,3.21]]}},mE={"Alan genişletme: Bitmeyen Gece.":[`replik-emre`,[25.63,2.73]],"Ben bitti demeden bu gece bitmez.":[`replik-emre`,[116.09,2.43]],"Güneş mi... doğuyor?":[`replik-emre`,[118.77,1.58]],"Bu gecenin tek sahibi var.":[`replik-emre`,[105.86,2.01]],"O da benim.":[`replik-emre`,[108.12,.75]],"Benim gecemde kimse liste tutamaz.":[`replik-emre`,[109.12,2.57]],"Dışarı çık Serhat. Gece seni bekliyor.":[`replik-emre`,[111.95,2.23]],"Bu gece benim, Kubilay.":[`replik-emre`,[114.44,1.39]],"Alan genişletme: Kafadan Vuruş.":[`replik-serhat`,[23.67,3.14]],"Ben bu an için YKS'yi feda ettim.":[`replik-serhat`,[117.5,2.34]],"Bir el daha... son el...":[`replik-serhat`,[18.48,1.81]],"Karanlıkta da ıskalamam.":[`replik-serhat`,[106.09,1.53]],"Emir almam. Ben hep tek başıma kazandım.":[`replik-serhat`,[107.88,2.46]],"Nişanımı benden iyi kimse bilmez.":[`replik-serhat`,[110.6,1.98]],"Bilirim. Bir an geç kalırsın.":[`replik-serhat`,[112.83,1.86]],"Kulaklığım takılı. Nefesini bile duyuyorum.":[`replik-serhat`,[114.94,2.31]],"Alan genişletme... Derin Uyku.":[`replik-kubilay`,[104.24,2.36]],"Kameram açık. Düşüşünü herkes görecek.":[`replik-kubilay`,[122.83,2.85]],"Kamerayı... kapatın...":[`replik-kubilay`,[125.93,1.65]],"Her gecenin sonu uykudur.":[`replik-kubilay`,[109.56,2.18]],"Ben uyumam Eray. Uyuturum.":[`replik-kubilay`,[112,2]],"İyi dinle. Duyduğun son ses bu olacak.":[`replik-kubilay`,[114.25,2.77]],"Rüyada mıyım? Karşımda ben varım.":[`replik-kubilay`,[117.27,2.47]],"Rüya benim. Uyanacak olan sensin.":[`replik-kubilay`,[119.99,2.59]]},hE={"arhan>hasan":[[28.93,2.62],null],"hasan>arhan":[null,[56.26,1.62]],"arhan>emre":[[31.8,2.09],[58.35,2.74]],"emre>arhan":[[31.11,3.08],[58.14,2.82]],"arhan>eray":[[34.14,2.87],null],"eray>arhan":[null,[61.21,1.89]],"arhan>serhat":[[37.27,2.98],[57.66,2.4]],"serhat>arhan":[[29.29,2.39],[63.35,1.89]],"arhan>kubilay":[[40.51,2.17],[32.77,2.72]],"kubilay>arhan":[[.25,2.71],[65.49,2.47]],"arhan>ardabaz":[[42.94,2.21],null],"ardabaz>arhan":[null,[68.21,2.78]],"arhan>samet":[[45.41,2.67],[59.39,1.87]],"samet>arhan":[[30.59,2.58],[71.24,1.7]],"arhan>cekmen":[[48.34,2.43],null],"cekmen>arhan":[null,[73.19,2.02]],"arhan>akif":[[51.03,2.22],[61.74,1.99]],"akif>arhan":[[29.72,2.92],[75.47,1.43]],"arhan>durukan":[[53.51,2.5],[115.1,3.52]],"durukan>arhan":[[78.42,2.01],[77.16,2.19]],"hasan>emre":[null,[61.35,3]],"emre>hasan":[[34.44,2.54],null],"hasan>serhat":[null,[60.31,1.33]],"serhat>hasan":[[31.93,3.6],null],"hasan>kubilay":[null,[35.74,2.74]],"kubilay>hasan":[[3.21,2.67],null],"hasan>samet":[null,[61.52,2.39]],"samet>hasan":[[33.43,2.82],null],"hasan>akif":[null,[63.98,2.55]],"akif>hasan":[[32.89,3.55],null],"hasan>durukan":[null,[118.87,1.91]],"durukan>hasan":[[80.68,2.96],null],"emre>eray":[[37.23,2.19],null],"eray>emre":[null,[64.61,1.67]],"emre>serhat":[[39.67,2.18],[61.9,1.5]],"serhat>emre":[[35.79,2.16],[66.53,2.13]],"emre>kubilay":[[42.1,2.31],[38.74,1.8]],"kubilay>emre":[[6.14,2.51],[68.91,1.87]],"emre>ardabaz":[[44.66,2.22],null],"ardabaz>emre":[null,[71.04,1.76]],"emre>samet":[[47.14,2.43],[64.17,1.29]],"samet>emre":[[36.5,2.64],[73.05,2.39]],"emre>cekmen":[[49.82,2.45],null],"cekmen>emre":[null,[75.7,2.3]],"emre>akif":[[52.52,2.62],[66.78,2.02]],"akif>emre":[[36.7,3.58],[78.26,2.53]],"emre>durukan":[[55.39,2.7],[121.03,2.62]],"durukan>emre":[[83.89,2.59],[81.05,1.81]],"eray>serhat":[null,[63.65,2.43]],"serhat>eray":[[38.21,2.45],null],"eray>kubilay":[null,[40.79,2.11]],"kubilay>eray":[[8.9,3.49],null],"eray>samet":[null,[65.71,1.4]],"samet>eray":[[39.39,2.25],null],"eray>akif":[null,[69.05,2.62]],"akif>eray":[[40.53,2.69],null],"eray>durukan":[null,[123.91,2.56]],"durukan>eray":[[86.73,3.49],null],"serhat>kubilay":[[40.91,2.7],[43.15,1.59]],"kubilay>serhat":[[12.64,3.17],[66.33,3.11]],"serhat>ardabaz":[[43.87,1.68],null],"ardabaz>serhat":[null,[69.7,2.75]],"serhat>samet":[[45.81,3.3],[67.37,1.91]],"samet>serhat":[[41.89,3.02],[72.71,1.71]],"serhat>cekmen":[[49.37,2.75],null],"cekmen>serhat":[null,[74.68,2.6]],"serhat>akif":[[52.37,1.95],[71.93,2.1]],"akif>serhat":[[43.47,3.33],[77.53,1.29]],"serhat>durukan":[[54.57,2.83],[126.73,2.31]],"durukan>serhat":[[90.47,3.46],[79.07,1.69]],"kubilay>ardabaz":[[16.06,3.27],null],"ardabaz>kubilay":[null,[44.99,1.92]],"kubilay>samet":[[19.58,3.37],[69.53,1.65]],"samet>kubilay":[[45.16,2.2],[47.16,2.08]],"kubilay>cekmen":[[23.2,2.98],null],"cekmen>kubilay":[null,[49.49,2.18]],"kubilay>akif":[[26.44,2.89],[74.28,2.72]],"akif>kubilay":[[47.05,2.77],[51.92,3.08]],"kubilay>durukan":[[29.58,2.94],[129.29,3.49]],"durukan>kubilay":[[94.18,3.98],[55.25,2.23]],"ardabaz>samet":[null,[71.43,2.32]],"samet>ardabaz":[[47.62,3],null],"ardabaz>akif":[null,[77.25,1.45]],"akif>ardabaz":[[50.08,2.97],null],"ardabaz>durukan":[null,[133.03,2.63]],"durukan>ardabaz":[[98.41,2.36],null],"samet>cekmen":[[50.87,2.77],null],"cekmen>samet":[null,[74.01,2.3]],"samet>akif":[[53.9,2.3],[78.96,1.71]],"akif>samet":[[53.3,2.31],[76.56,1.69]],"samet>durukan":[[56.46,2.68],[135.91,2.07]],"durukan>samet":[[101.02,3.08],[78.51,2.82]],"cekmen>akif":[null,[80.92,1.77]],"akif>cekmen":[[55.86,2.31],null],"cekmen>durukan":[null,[138.23,3.8]],"durukan>cekmen":[[104.35,3.87],null],"akif>durukan":[[58.43,3.05],[142.29,2.62]],"durukan>akif":[[108.47,4.29],[82.95,1.91]]},gE={"arhan>hasan":[[79.6,1.67],null],"emre>arhan":[[83.11,2.37],[84.23,2.26]],"eray>arhan":[null,[86.75,1.21]],"arhan>serhat":[[81.52,2.45],[92.28,1.04]],"kubilay>arhan":[[57.73,2.67],[88.21,2.35]],"ardabaz>arhan":[null,[90.82,2.62]],"samet>arhan":[[81.58,2.34],[93.69,1.82]],"cekmen>arhan":[null,[95.77,2.08]],"akif>arhan":[[85.12,3.1],[98.11,2.31]],"durukan>arhan":[[35.7,2.31],[100.67,2.24]],"emre>hasan":[[85.74,2.02],null],"serhat>hasan":[[81.01,2.39],null],"hasan>kubilay":[null,[60.65,2.16]],"hasan>samet":[null,[101.75,1.96]],"akif>hasan":[[88.48,2.26],null],"durukan>hasan":[[38.26,4.21],null],"eray>emre":[null,[95.54,1.95]],"emre>serhat":[[88.01,2.43],[93.58,1.62]],"emre>kubilay":[[90.69,2.19],[63.07,1.41]],"ardabaz>emre":[null,[97.74,1.63]],"samet>emre":[[84.17,2.08],[99.63,1.67]],"cekmen>emre":[null,[101.55,1.59]],"emre>akif":[[93.14,2.15],[99.24,2.54]],"durukan>emre":[[42.72,2.76],[103.4,2.2]],"eray>serhat":[null,[95.45,1.55]],"eray>kubilay":[null,[64.74,2]],"samet>eray":[[86.5,2.17],null],"akif>eray":[[90.99,2.07],null],"durukan>eray":[[45.73,3.36],null],"serhat>kubilay":[[83.65,3.14],[66.99,1.95]],"serhat>ardabaz":[[87.04,2.66],null],"samet>serhat":[[88.93,1.97],[97.25,1.93]],"cekmen>serhat":[null,[99.44,2.11]],"serhat>akif":[[89.96,2.06],[102.03,2.34]],"durukan>serhat":[[49.34,4.05],[101.8,4.04]],"ardabaz>kubilay":[null,[69.2,2.01]],"samet>kubilay":[[91.15,2.6],[71.46,1.28]],"kubilay>cekmen":[[72.99,2.5],null],"akif>kubilay":[[93.32,2.41],[75.75,1.99]],"durukan>kubilay":[[53.64,2.91],[77.99,2.12]],"samet>ardabaz":[[94,2.92],null],"akif>ardabaz":[[95.99,3],null],"durukan>ardabaz":[[56.8,4.08],null],"samet>cekmen":[[97.18,1.99],null],"samet>akif":[[99.43,2.06],[104.63,1.78]],"durukan>samet":[[61.13,3.72],[103.97,2.63]],"cekmen>akif":[null,[106.66,1.8]],"durukan>cekmen":[[65.1,4.71],null],"durukan>akif":[[70.06,4.71],[108.71,2.19]]},_E=(e,t,n)=>new L(e,t,n),vE=Math.random,yE=13,bE=3,xE={},SE=(e,t=0,n=9)=>{let[r,i]=fE.arhan.vur[e];eT([[`replik-arhan`,[r+t,Math.min(n,i-t)]]],!1,2)},CE=.75,wE=new sd(1,1),TE=(e,t,n)=>new Cd({uniforms:{uMap:{value:e},uColor:{value:new V(t)},uA:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1,side:2,defines:n?{TAIL:1}:{},vertexShader:`attribute float aA;varying vec2 vUv;varying float vA;void main(){vUv=uv;vec4 p=vec4(position,1.);vA=1.;
    #ifdef USE_INSTANCING
    p=instanceMatrix*p;vA=aA;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*p;}`,fragmentShader:`uniform sampler2D uMap;uniform vec3 uColor;uniform float uA;varying vec2 vUv;varying float vA;void main(){
    vec4 t=texture2D(uMap,vUv);float l=dot(t.rgb,vec3(.3,.59,.11));vec3 c=mix(t.rgb*1.25,uColor*l*2.6,.45);float a=t.a*uA*vA;
    #ifdef TAIL
    a*=smoothstep(0.,.3,vUv.y);
    #else
    a*=smoothstep(0.,.42,vUv.x);
    #endif
    gl_FragColor=vec4(c,a);
    #include <colorspace_fragment>
    }`}),EE=(e,t=`#ff7a12`)=>sD(512,200,(n,r,i)=>{n.font=`${e.length>5?74:128}px "Dela Gothic One"`,n.textAlign=`center`,n.textBaseline=`middle`,n.lineJoin=`round`,n.lineWidth=34,n.strokeStyle=`#2a1206`,n.strokeText(e,r/2,i/2),n.lineWidth=14,n.strokeStyle=`#fff`,n.strokeText(e,r/2,i/2),n.fillStyle=t,n.fillText(e,r/2,i/2)});async function eD(){let e=new rp;if(await Promise.all([`arhan-1`,`arhan-2`,`yumruk`].map(t=>e.loadAsync(`./ruh/${t}.webp`).then(e=>{e.colorSpace=k,xE[t]=e}).catch(()=>{}))),!xE.yumruk)return;let t=new wn,n=new ls(wE.clone(),TE(xE.yumruk,`#fff`),1);n.geometry.setAttribute(`aA`,new ts(new Float32Array(1),1)),t.add(n,...[`arhan-1`,`arhan-2`].map(e=>new U(wE,TE(xE[e],`#fff`,!0)))),await rC(t)}function tD(e,t,n,r,i){let a=new Ea(new fa({map:e,transparent:!0,depthTest:!1,depthWrite:!1,rotation:r}));a.position.copy(t),a.renderOrder=9,d7.add(a),K(i,e=>{let t=Math.min(1,e*5),r=n*(.4+.6*G.back(t));a.scale.set(r*2.56,r,1),a.material.opacity=Math.min(1,(1-e)*4)},G.lin).then(()=>{a.removeFromParent(),a.material.dispose()})}async function nD(e,t,n,r,i){let a=Math.max(1,E9()*.9),o=new wn;o.position.copy(_E(t.x,0,t.z)),o.rotation.y=Math.PI/2,o.scale.x=-n,d7.add(o);let s=(e,r,i=0)=>_E(t.x+i,r,t.z+n*e),c=2.75,l=[`arhan-1`,`arhan-2`].filter(e=>xE[e]).map(e=>{let t=new U(wE,TE(xE[e],r,!0)),n=xE[e].image;return t.scale.set(c*n.width/n.height,c,1),t.renderOrder=4,t.visible=!1,o.add(t),t}),u=new ls(wE,new oo({color:`#ffe9b8`,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,side:2}),30),d=Array.from({length:30},()=>[vE(),.1+vE()*3.6,1+vE()*1.6,.012+vE()*.03]);u.frustumCulled=!1,u.renderOrder=3,o.add(u);let f=wE.clone(),p=new ts(new Float32Array(39),1);f.setAttribute(`aA`,p);let m=new ls(f,TE(xE.yumruk??null,r),39);m.frustumCulled=!1,m.renderOrder=6,m.visible=!!xE.yumruk,o.add(m);let h=new U(wE,TE(xE.yumruk??null,r));h.renderOrder=7,h.visible=!1,o.add(h);let g=new Cn,_=-(l[0]?.scale.x??4)/2-.35,v=i?i.group.position.clone():null,y=(e,t=0)=>{i&&i.group.position.set(v.x,v.y+t,v.z+n*e)},b=e=>.55*G.io(e),x=(e,t=_,n=1.625)=>l.forEach((r,i)=>{r.visible=i===e,r.position.set(t,n,0)}),S=e=>d.forEach(([t,n,r,i],a)=>{g.position.set(-7+(t+e*2.4)%1*11,n,-.6),g.rotation.set(0,0,0),g.scale.set(r,i,1),g.updateMatrix(),u.setMatrixAt(a,g.matrix),u.instanceMatrix.needsUpdate=!0}),C=e.position.clone();yD(e=>Math.abs(e.x-t.x)>1),e9.forEach((e,n)=>{e.visible=T6[n]<t.x+1}),w9(s(-1.7,2.1,7.4*a),s(-1.35,1.55),.34,G.out),Tw(`throw`),l.length&&(e.visible=!1),await K(.3,e=>{x(1,_-2.6*(1-e)),l.forEach(t=>{t.material.uniforms.uA.value=e}),u.material.opacity=.55*e,S(e*.2)},G.out);let w=Array.from({length:yE},(e,t)=>({o:t/yE,last:1,y0:0,y1:0,z:0,s:1})),T=0,E=0;o2(.65).then(()=>SE(0,0,CE)),w9(s(-1.15,1.35,5.9*a),s(-.95,1.6),1.6,G.io);let D=1.6;await K(D,e=>{if(w.forEach((t,n)=>{let r=(e*5.333333333333334+t.o)%1;r<t.last&&Object.assign(t,{y0:1.55+(vE()-.5)*1.5,y1:.55+vE()*1.25,z:.1+vE()*.7,s:.62+vE()*.3}),t.last=r;for(let e=0;e<bE;e++){let i=Math.max(0,r-e*.09),a=1-(1-Math.min(1,i/.55))**3,o=t.s*2.08*(1+.55*(1-a));g.position.set(-3.3+3.25*a-o/2+.12,t.y0+(t.y1-t.y0)*a,t.z-e*.01),g.rotation.set(0,0,Math.atan2(t.y1-t.y0,3.25)),g.scale.set(o,t.s,1),g.updateMatrix(),m.setMatrixAt(n*bE+e,g.matrix),p.setX(n*bE+e,Math.min(1,i*7)*Math.max(0,1-Math.max(0,r-.62)/.3)*[1,.35,.16][e])}}),m.instanceMatrix.needsUpdate=p.needsUpdate=!0,S(.2+e*D),x(Math.floor(e*D/.085)%2,_+(vE()-.5)*.07,1.625+(vE()-.5)*.06),e*D<T)return;T+=.06,E++;let t=s((vE()-.5)*.7,.5+vE()*1.4,.35),n=cE(`vurus`,t,.4,{turn:vE()*6}),r=.6+vE()*.7+e*.5;K(.06,e=>n.scale.setScalar(.3+r*e)).then(()=>n.userData.off(.12)),y(.1+vE()*.14,b(e)+vE()*.06),E%2&&Tw(`punch`),eS(.1+e*.1),E%2&&oD(t,`#ffd27a`,5,5,.26)},G.lin),m.visible=!1,Tw(`charge`),b9(.85,.2),xE.yumruk&&(h.visible=!0),w9(s(-1.5,1.7,6.5*a),s(-1.05,1.5),.36,G.out),await K(.38,e=>{y(.1*(1-e),.55+.12*e),x(1,_-.75*e),h.scale.set(3.7*(.75+.25*e),1.78*(.75+.25*e),1),h.position.set(-3.1-.9*e,1.5+(vE()-.5)*.05*e,.8),h.material.uniforms.uA.value=e,u.material.opacity=.55*(1-e)},G.out),await K(.085,e=>{x(0,_-.75+.95*e),h.position.x=-4+2.3*e,h.scale.x=3.7*(1+.35*Math.sin(e*Math.PI))},G.in),SE(0,CE),dS(.7,.4),Tw(`boom`),Tw(`slam`),eS(1),b9(.6,.3),oD(s(0,1.1),r,70,10,.4),eE(`rock`,s(.2,.2),16,{push:[0,5,n*3],wide:3}),lE(s(.3,.2),`#d9c7a2`,7,1.5,.8);let O=cE(`catlak`,s(.1,.06),3.4,{flat:!0,turn:vE()*6}),ee=cE(`vurus`,s(0,1.2,.4),1,{turn:vE()*6}),k=cE(`halka`,s(0,1.2,.4),.5);k.material.color.setRGB(2.4,1.5,.5),K(.09,e=>ee.scale.setScalar(1+3.4*e)).then(()=>ee.userData.off(.2)),K(.4,e=>{k.scale.setScalar(.5+7*e),k.material.opacity=1-e},G.out).then(()=>{k.removeFromParent(),k.material.dispose()}),o2(1.1).then(()=>O.userData.off(.7)),await o2(.1),await K(.34,e=>y(1.7*e,.67*(1-e)+.9*Math.sin(e*Math.PI)),G.out),i&&(Tw(`slam`),eS(.45),lE(s(1.7,.15),`#d9c7a2`,9,1.3,.7)),await o2(.3),await K(.35,e=>{y(1.7*(1-e)),h.material.uniforms.uA.value=Math.max(0,1-e*2.5)},G.io),bD();for(let e of e9)e.visible=!0;let{uAlpha:te}=e.userData.u;e.position.copy(C),e.visible=!0,await K(.3,e=>{te.value=e;for(let t of l)t.material.uniforms.uA.value=1-e}),o.removeFromParent();for(let e of[...l,h,m,u])e.material.dispose();f.dispose(),m.dispose(),u.dispose()}var rD=(e,t,n)=>new L(e,t,n),iD=e=>{e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),[e.material??[]].flat().forEach(e=>e.dispose())})},aD=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`#fff`),n.addColorStop(.35,`rgba(255,255,255,.85)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new uc(e)})();function oD(e,t,n=22,r=4,i=.3){let a=new Float32Array(n*3),o=[];for(let t=0;t<n;t++)e.toArray(a,t*3),o.push(rD(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(r*(.4+Math.random())));let s=new ta().setAttribute(`position`,new fi(a,3)),c=new nc({color:new V(t).multiplyScalar(2),map:aD,size:i,transparent:!0,depthWrite:!1,blending:2}),l=new sc(s,c);l.frustumCulled=!1,d7.add(l),K(.6,t=>{for(let r=0;r<n;r++)for(let n=0;n<3;n++)a[r*3+n]=e.getComponent(n)+o[r].getComponent(n)*t*.6-(n===1?2.2*t*t:0);s.attributes.position.needsUpdate=!0,c.opacity=1-t},G.out).then(()=>iD(l))}function sD(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new uc(r);return i.colorSpace=k,i}var cD={gece:()=>({geo:new dd(.035,6,5),per:16,mat:new oo({color:new V(2.4,2.1,.9),transparent:!0}),move:(e,t,n)=>{e.position.set(t.x+Math.sin(n*(.5+t.a)+t.b*9)*.6,.5+t.b*1.7+Math.sin(n*.9+t.a*9)*.25,t.z+Math.cos(n*(.4+t.b)+t.a*7)*.6),e.scale.setScalar(Math.max(0,Math.sin(n*(1.2+t.a)+t.b*20)))}}),uyku:()=>({geo:new sd(.55,.55),per:14,mat:new oo({transparent:!0,depthWrite:!1,map:sD(96,96,e=>{e.font=`78px "Dela Gothic One"`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=9,e.strokeStyle=`#1b2a86`,e.strokeText(`Z`,48,50),e.fillStyle=`#d5efff`,e.fillText(`Z`,48,50)})}),move:(e,t,n)=>{let r=(n*(.35+t.b*.35)+t.a*3.6)%3.6;e.position.set(t.x+Math.sin(n+t.a*9)*.3,r+.1,t.z),e.rotation.set(-.85,0,Math.sin(n*1.2+t.b*9)*.35),e.scale.setScalar(Math.min(1,r,(3.6-r)*1.2)*(.5+t.b*.8))}})};function lD(e,t){let n=new wn,r=new dd(t,32,24),i=new U(r,new oo({color:new V(e).lerp(new V(`#ffffff`),.55),transparent:!0,depthWrite:!1})),a=new U(r,xD(e,1.6));return i.scale.setScalar(.62),a.scale.setScalar(1.25),n.add(i,a),n.scale.setScalar(.001),d7.add(n),n.userData.fade=e=>{i.material.opacity=e,a.material.uniforms.uA.value=e},n.userData.end=()=>{n.removeFromParent(),r.dispose(),i.material.dispose(),a.material.dispose()},n}function uD(e){let t=new wn,[n,r,i]=[lD(`#ff3f55`,.13),lD(`#3f9dff`,.13),lD(`#9a4dff`,.2)];return t.add(n,r,i),t.position.x=e,{group:t,step(e,t){i.position.set(0,1.15,0),i.scale.setScalar(t*(1+Math.sin(e*4)*.08)||.001),[n,r].forEach((n,r)=>{let i=e*2.2+r*Math.PI;n.position.set(Math.cos(i)*.75,1.15+Math.sin(i)*.22,Math.sin(i)*.5),n.scale.setScalar(t||.001)})}}}function dD(e,t){let n=new Td({roughness:.8,map:sD(128,128,e=>{e.fillStyle=`#8a5f33`,e.fillRect(0,0,128,128),e.fillStyle=`#6d4825`;for(let t=1;t<5;t++)e.fillRect(0,t*25.6-2,128,4);e.strokeStyle=`#a97a45`,e.lineWidth=17,e.strokeRect(8,8,112,112),e.beginPath(),e.moveTo(14,114),e.lineTo(114,14),e.stroke(),e.strokeStyle=`#4a2f17`,e.lineWidth=2,e.strokeRect(17,17,94,94)})}),r=new wn;r.position.x=e;for(let[e,t,i,a,o]of[[-1.36,.29,-.12,.58,.12],[-1.38,.76,-.1,.36,.5],[1.38,.25,.1,.5,-.2]]){let s=new U(new mc(a,a,a),n);s.position.set(e,t,i),s.rotation.y=o,s.castShadow=!0,r.add(s)}let i=sD(256,128,e=>{e.fillStyle=`#2b2f26`,e.fillRect(0,0,256,128),e.fillStyle=`#0c1a0e`,e.fillRect(20,24,216,80),e.fillStyle=`#7dff8a`,e.font=`700 50px monospace`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`7355608`,128,66)}),a=new Td({color:`#2b2f26`,roughness:.6}),o=new U(new mc(.84,.16,.42),[a,a,new oo({map:i}),a,a,a]);o.position.y=.09;let s=new U(new dd(.06,10,8),new oo({color:`#7dff8a`}));s.position.set(.5,.12,0);let c=new U(new sd(1,1),new oo({transparent:!0,depthWrite:!1,depthTest:!1,map:sD(128,128,e=>{for(let[t,n]of[[14,`#06210c`],[8,`#6dff86`]]){e.strokeStyle=n,e.lineWidth=t,e.beginPath();for(let[t,n,r,i]of[[64,8,64,44],[64,84,64,120],[8,64,44,64],[84,64,120,64]])e.moveTo(t,n),e.lineTo(r,i);e.stroke()}})}));c.rotation.x=-.85,c.renderOrder=5,r.add(o,s,c);let l=[[0,1.65],[0,4.75],[.8,3.2],[0,1.65],[-.7,4.2]];return{group:r,step(e,n){r.scale.setScalar(n||.001),s.visible=e%1<.5;let i=Math.floor(e/1.4),a=Math.min(1,e%1.4*5),o=l[i%5],u=l[(i+1)%5],d=1-(1-a)**3;c.position.set(o[0]+(u[0]-o[0])*d,1.3,t*(o[1]+(u[1]-o[1])*d)),c.scale.setScalar(1.35-.45*d)}}}function fD(e,t,n){let{geo:r,mat:i,per:a,move:o}=cD[e]?.()??{per:0},s=t.flatMap(e=>Array.from({length:a},()=>({l:e,a:Math.random(),b:Math.random(),x:l7(e)+(Math.random()-.5)*(x6-.7),z:(Math.random()-.5)*s7*1.9}))),c=new ls(r,i,s.length);c.frustumCulled=!1;let l=new wn;a&&l.add(c);let u=new Cn,d=new Set(t),f=0,p=e===`cs2`?dD(l7(t[0]),n):e===`mor`?uD(l7(t[0])):null;p&&l.add(p.group);let m=(e,t)=>{s.forEach((e,n)=>{o(u,e,t),d.has(e.l)||u.scale.setScalar(0),u.scale.multiplyScalar(f),u.updateMatrix(),c.setMatrixAt(n,u.matrix)}),c.instanceMatrix.needsUpdate=!0,p?.step(t,f)};return n2.add(m),{group:l,mask:e=>d=new Set(e),open:()=>K(2.2,e=>f=e,G.out),close:async()=>{await K(.5,e=>f=1-e),n2.delete(m)}}}function pD(){let e=m6({as:`eray`,color:`#d8c874`},x7),{armL:t,armR:n,u:r}=e.userData,i=new wn().add(e);e.position.set(0,-9,-b6-3),e.scale.setScalar(5.6);let a=0,o=(r,i)=>{t.rotation.set(-.2,0,-.35-Math.sin(i*1.2)*.04),n.rotation.set(-.5-1.6*a,0,.25+.5*a),e.rotation.y=Math.sin(i*.5)*.16};return n2.add(o),{group:i,mask(){},open:()=>K(2,t=>{e.position.y=-9+5.3*t},G.out),async hit(){await K(.18,e=>a=e,G.out),K(.5,e=>a=1-e)},async close(){await K(.7,t=>{r.uAlpha.value=1-t,e.position.y=-3.7-4*t},G.in),n2.delete(o)}}}function mD(e,t){let n=new Cd({uniforms:{uTime:x7,uA:{value:0},uC:{value:new V(t)}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uTime,uA;uniform vec3 uC;varying vec2 vUv;
      void main(){float n=sin(vUv.x*40.+uTime*2.)*sin(vUv.x*23.-uTime*1.3)*.5+.5;float y=clamp(vUv.y,0.,1.);
      float a=pow(1.-y,2.5)*(.35+.65*n)*.7+smoothstep(.03,0.,y)*1.2;gl_FragColor=vec4(uC*a*uA,1.);}`}),r=new wn;for(let t of[-1,1]){if(e+t<0||e+t>=_6)continue;let i=(e+.5-v6+t/2)*x6,a=new sd(ab(i)*2,1.9,80,1),o=a.attributes.position;for(let e=0;e<o.count;e++)o.setZ(e,-ob(-o.getX(e)));let s=new U(a,n);s.position.set(i,.95,0),s.rotation.y=Math.PI/2,r.add(s)}return{group:r,set:e=>n.uniforms.uA.value=e}}var hD=new Map;function gD(){return[...hD.values()].filter(e=>e.power.scope===`map`).at(-1)?.power.style??null}async function _D(e){let t=e.wall&&K(.5,t=>e.wall.set(1-t)).then(()=>iD(e.wall.group));await Promise.all([e.decor.close(),t]),iD(e.decor.group)}var vD=[];function yD(e){vD=d7.children.filter(t=>t.userData.unit&&e(t.position));for(let e of hD.values())vD.push(e.decor.group);for(let e of vD)e.visible=!1}function bD(){for(let e of vD)e.visible=!0;vD=[]}var xD=(e,t=2.5)=>new Cd({uniforms:{uC:{value:new V(e)},uA:{value:1}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec3 vN,vV;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uC;uniform float uA;varying vec3 vN,vV;void main(){float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),${t.toFixed(1)});gl_FragColor=vec4(uC*f*uA*1.6,1.);}`});function SD(e,t){let{power:n}=e,r=[];for(let[e,n]of hD)t.forEach(e=>n.lanes.delete(e)),n.lanes.size?n.decor.mask(n.lanes):(hD.delete(e),r.push(_D(n)));let i={power:n,lanes:new Set(t),decor:n.style===`nobet`?pD():fD(n.style,t,e.side===0?-1:1),wall:n.scope===`map`?null:mD(e.lane,ey[n.style].color)};return i.decor.mask(i.lanes),hD.set(e.uid,i),d7.add(i.decor.group),[i,r]}function CD(e,t){let[n]=SD(e,t),{n:r}=ey[n.power.style];for(let i of t){let t=C7[i];t.uFrom.value=r,t.uR.value=0,t.uCF.value.set(n.wall?l7(e.lane):0,0)}n.decor.open(),n.wall&&(d7.add(n.wall.group),K(1,e=>n.wall.set(e))),v9(gD(),.3)}async function wD(e,t,n,r){let{power:i}=e;if(i.style===`mor`)return eO(e,t,n,r);let a=ey[i.style].color,o=i.scope===`map`,s=e.group.position,c=o?0:l7(e.lane),l=E9();dw(2.1),Tw(`charge`),n({kind:`Alan genişletme`,name:i.name,sub:o?`Bütün harita`:`Tek koridor`,color:a}),b9(.72,.6);let u=e.fig.userData,d=(e,t)=>{let n=u.armL.rotation.z,r=u.armR.rotation.z;return K(t,t=>{u.armL.rotation.z=n+(-e-n)*t,u.armR.rotation.z=r+(e*.22-r)*t},G.back)};d(1.8,.8),yD(e=>e.z>s.z+.5),await w9(rD(s.x-.5,.95,s.z+5.9*Math.max(1,l*.9)),rD(s.x-1.1/l,1.65,s.z),.75);let f=new U(new dd(1,28,20),new oo({color:new V(a).lerp(new V(`#fff`),.6).multiplyScalar(2.2)}));f.position.set(s.x,3.05,s.z);let p=new Float32Array(960),m=Array.from({length:160},()=>({d:rD(Math.random()-.5,Math.random()-.4,Math.random()-.5).normalize(),o:Math.random()})),h=new tc(new ta().setAttribute(`position`,new fi(p,3)),new gs({color:new V(a).multiplyScalar(1.8),transparent:!0,blending:2,depthWrite:!1}));h.frustumCulled=!1,d7.add(f,h),await K(1.1,e=>{f.scale.setScalar(.02+.2*e+Math.sin(e*60)*.012),m.forEach(({d:t,o:n},r)=>{let i=3.4*(1-(e*2.6+n)%1)+.15;for(let e=0;e<2;e++)for(let n=0;n<3;n++)p[r*6+e*3+n]=f.position.getComponent(n)+t.getComponent(n)*(i+e*(.12+i*.16))}),h.geometry.attributes.position.needsUpdate=!0,h.material.opacity=Math.min(1,e*3),eS(.05*e)},G.lin),iD(h),await K(.16,e=>f.scale.setScalar(.22*(1-e)+.01),G.in),bD(),dS(.55,.5),Tw(`domain`,i.style),uw(`alan`),eS(.55),i2||K(.9,e=>sS.uAb.value=.035*(1-e),G.out),iD(f),b9(0,1.6),oD(rD(s.x,2.2,s.z),a,60,9,.35);let[g,_]=SD(e,t);o2(1.3).then(()=>n(`out`)),r();let v=new U(new dd(1,48,32),xD(a));v.position.copy(s),d7.add(v),K(1.5,e=>{v.scale.setScalar(.3+e*19),v.material.uniforms.uA.value=1-e},G.out).then(()=>iD(v)),g.wall&&(d7.add(g.wall.group),K(1.4,e=>g.wall.set(e))),i.style===`nobet`?w9(rD(3*l,4.5*l,17*l),rD(0,2.8,-6),1.7,G.out):i.style===`gece`?w9(rD(2.6*l,3.4*l,15.5*l),rD(-.4,5.8,-6),1.2,G.out):w9(o?rD(5.5*l,11*l,15.5*l):rD(c*.4+5*l,9.5*l,13*l),rD(c*.8,.3,0),1.7,G.out),await Promise.all([l9(t,i.style,s,rD(c,0,0),1.7),v9(gD(),i.style===`gece`?4.2:1.7),g.decor.open(),..._]),n(null),d(0,.5),await T9(.9)}var TD=sD(256,256,e=>{for(let[t,n]of[[16,.15],[8,.35],[2.5,1]])e.strokeStyle=`rgba(255,255,255,${n})`,e.lineWidth=t,e.beginPath(),e.arc(128,128,116,0,7),e.stroke()});function ED(e,t,n=aD,r=!0){let i=new Ea(new fa({map:n,color:new V(e).multiplyScalar(1.8),transparent:!0,depthWrite:!1,depthTest:!r,blending:2}));return i.position.copy(t),i.scale.setScalar(.001),i.renderOrder=r?6:1,d7.add(i),i}async function eO(e,t,n,r){let{power:i}=e,a=`#ff3148`,o=`#2f8dff`,s=`#9a4dff`,c=e.group.position.clone(),l=e.side===0?-1:1,u=E9(),d=l7(e.lane),f=Math.max(1,u*.9),p=[],m=(...e)=>{let t=ED(...e);return p.push(t),t},h=rD(c.x,3,c.z),g=rD(c.x-.34,1.24,c.z+.5),_=rD(c.x,2,c.z-1.6);dw(3.4),Tw(`charge`),n({kind:`Alan genişletme`,name:i.name,sub:`Tek koridor`,color:ey.mor.color}),b9(.85,.5),yD(e=>e.z>c.z+.5);let v=[lD(o,.2),lD(a,.2)],y=[m(o,h),m(a,h)];w9(rD(c.x-.5,.85,c.z+6.2*f),rD(c.x-.5/u,2.2,c.z),1.1),Tw(`gather`),await K(1.35,e=>v.forEach((t,n)=>{let r=n*Math.PI+.5+e**3*15,i=2.5*(1-e**2.4)+.05;t.position.set(h.x+Math.cos(r)*i,h.y+Math.sin(r)*i*.45,h.z),t.scale.setScalar(Math.min(1,e*4)||.001),y[n].position.copy(t.position),y[n].scale.setScalar(1.5*Math.min(1,e*4)*(.8+.2*Math.sin(e*50+n))||.001)}),G.lin),v.forEach(e=>e.userData.end()),y.forEach(e=>e.visible=!1),Tw(`meet`),eS(.45),oD(h,`#ffffff`,26,6,.22);let b=m(o,_,aD,!1),x=m(`#ffffff`,h),S=[o,a,o,a].map(e=>m(e,h,TD));b.scale.setScalar(26),b.material.blending=1,await K(.62,e=>{b.material.color.set(i2||e<.45?`#0b52c4`:`#c40f2a`),b.material.opacity=.92,x.scale.set(9*Math.sin(Math.PI*Math.min(1,e*1.2))+.01,.16,1),S.forEach((t,n)=>{let r=Math.max(0,Math.min(1,e*1.7-n*.2));t.scale.set(.3+5.5*r*(n%2?.7:1),.3+5.5*r,1),t.material.opacity=r?1-r:0})},G.lin),x.visible=!1,b.material.color.set(`#2a0a66`);let C=m(`#ffffff`,g),w=[m(`#e9d6ff`,g),m(`#e9d6ff`,g)];Tw(`strain`),w9(rD(c.x-.15,1.45,c.z+4*f),rD(c.x-.15/u,1.75,c.z),.9,G.out),S.forEach(e=>{e.position.copy(g),e.material.color.set(`#d9b8ff`).multiplyScalar(1.6)});let T=[0,1,2].map(e=>o2(.1+e*.36).then(()=>{Tw(`beat`),eS(.08+e*.05)}));await K(1.2,e=>{let t=1+.12*Math.sin(e*40);C.scale.setScalar((.4+.35*e)*t),w[0].scale.set((1.6+3.4*e)*t,.09,1),w[1].scale.set(.09,(1.2+2.8*e)*t,1),S.forEach((t,n)=>{let r=(e*2.6+n/4)%1;t.scale.setScalar(4.2*(1-r)+.05),t.material.opacity=Math.min(1,r*3)*Math.min(1,e*5)})},G.lin),await Promise.all(T),Tw(`nova`),dS(1,.75),eS(.6),await K(.14,e=>C.scale.setScalar(.75+26*e),G.in),p.forEach(iD),bD(),b9(0,1.8),uw(`alan`),w9(rD(d*.4+5*u,9.5*u,13*u),rD(d*.8,.3,0),.02);let E=lD(s,1),D=ED(s,c),[O,ee]=SD(e,t),k=rD(d,1.2,l*(s7+1.5)),te=rD(d,1.2,c.z);r(),Tw(`domain`,`mor`),o2(.7).then(()=>n(`out`)),O.wall&&(d7.add(O.wall.group),K(1.4,e=>O.wall.set(e)));let ne=[l9(t,`mor`,c,rD(d,0,0),1.6),v9(gD(),1.6),O.decor.open(),...ee],A=0;await K(1.05,e=>{E.position.lerpVectors(te,k,e),E.scale.setScalar(Math.min(1,.4+e*3)*(1+.05*Math.sin(e*60))),D.position.copy(E.position),D.scale.setScalar(5.5*E.scale.x),eS(.12),e*7>A&&(A++,oD(rD(d,.3,E.position.z),A%2?a:o,14,5,.26))},G.in),Tw(`boom`),eS(.65),dS(.4,.4),oD(k,s,60,9,.35),await K(.35,e=>{E.scale.setScalar(1+1.6*e),E.userData.fade(1-e),D.scale.setScalar(5.5+5*e),D.material.opacity=1-e},G.out),E.userData.end(),iD(D),await Promise.all(ne),n(null),await T9(.9)}async function tO(e,t){let n=hD.get(e);n&&(hD.delete(e),Tw(`collapse`),await Promise.all([l9(t,null,rD(t.length>1?0:l7(t[0]),0,0),rD(0,0,0),1.1),v9(gD(),1.1),_D(n)]))}function nO(e,t){let n=sD(128,128,e=>{e.font=`96px "Dela Gothic One"`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=16,e.strokeStyle=`#241a3a`,e.strokeText(`ゴ`,64,66),e.fillStyle=t,e.fillText(`ゴ`,64,66)});[[-1.5,.7],[-1.75,1.7],[-1.35,2.7],[1.45,.9],[1.8,1.9],[1.4,2.9]].forEach(([t,r],i)=>{let a=new Ea(new fa({map:n,transparent:!0,depthTest:!1,opacity:0}));a.renderOrder=5,a.position.set(e.x+t,r,e.z),d7.add(a),K(2.3,n=>{let r=Math.min(1,Math.max(0,n*5-i*.35));a.material.opacity=r*(1-Math.max(0,n*6-5)),a.scale.setScalar(.55+.35*r),a.position.x=e.x+t*(1+n*.15)+Math.sin(n*70+i)*.025,a.material.rotation=Math.sin(n*60+i*2)*.06-t*.08},G.lin).then(()=>{a.removeFromParent(),a.material.dispose()})})}var rO={pos:[.6,.5,-.75],scale:1.16};async function iO(e,t,n,r){let i=e.card.power,a=e.group.position.clone(),o=m6(i,x7),{armL:s,armR:c,u:l}=o.userData,u=Math.max(1,E9()*.9),d=e.side===0?-1:1;e.stand=o,dw(1.6),Tw(`stand`),n({kind:`Ruh`,name:`「${i.name}」`,color:i.color}),b9(.6,.4),w9(rD(a.x-1.9,.95,a.z+6.6*u),rD(a.x-1.3/u,1.75,a.z),.6),nO(a,i.color),yD(e=>e.z>a.z+.5),d7.add(o);let f=new U(new _c(.95,1.15,4.4,40,1,!0),xD(i.color,1.6));f.position.set(a.x,2,a.z-.3),d7.add(f),oD(rD(a.x,.2,a.z),i.color,40,5),await K(.85,e=>{o.position.set(a.x+.42*e,-1.4+1.95*e,a.z-.3-.6*e),o.scale.setScalar(.35+1*e),l.uAlpha.value=Math.min(1,e),s.rotation.set(-.5*e,0,-.75*e),c.rotation.set(-1.3*e,0,.35*e),f.material.uniforms.uA.value=Math.sin(Math.min(1,e)*Math.PI),f.rotation.y=e*3},G.back),iD(f),eS(.2),i.act===`barrage`&&SE(2),await o2(.75),n(`out`),bD(),i.act===`barrage`&&await nD(o,t,d,i.color,r),i.act===`timestop`&&await aO(o,a,u),n(null),b9(0,.6),e.group.add(o),o.position.sub(a);let p=o.position.clone(),m=o.scale.x,h=o.rotation.y,g=s.rotation.clone(),_=c.rotation.clone(),v=o.userData.rest??rO;K(.7,e=>{o.position.lerpVectors(p,rD(...v.pos),e),o.scale.setScalar(m+(v.scale-m)*e),o.rotation.y=h*(1-e),s.rotation.set(g.x+(-.4-g.x)*e,g.y*(1-e),g.z+(-.5-g.z)*e),c.rotation.set(_.x+(-.4-_.x)*e,_.y*(1-e),_.z+(.5-_.z)*e),l.uAlpha.value=1-.1*e}),await T9(.7)}async function aO(e,t,n){let{armL:r,armR:i}=e.userData;await K(.25,e=>{r.rotation.set(-.5-e,0,-.75-.9*e),i.rotation.set(-1.3-.2*e,0,.35+1.3*e)},G.back),await oO(t,n)}async function oO(e=rD(0,0,0),t=Math.max(1,E9()*.9)){let n=()=>{let[t,n]=lC(rD(e.x,1.8,e.z));sS.uC.value.set(t/innerWidth,1-n/innerHeight)};dw(2.2,90),Tw(`stop`),eS(.4),w9(rD(0,13*t,14*t),rD(0,0,.6),1.1,G.out),await K(1.1,e=>{n(),sS.uGray.value=.02+e*2.4,r2.world=1-e},G.io),await o2(.8),await K(.7,e=>{sS.uGray.value=2.4*(1-e),r2.world=e}),sS.uGray.value=0,r2.world=1}async function sO(e){let t=e.stand;if(!t)return;e.stand=null;let n=t.userData.u.uAlpha.value,r=t.position.y;await K(.5,e=>{t.userData.u.uAlpha.value=n*(1-e),t.position.y=r+e*.8}),iD(t)}async function cO(e,t,n=.6){let r=new U(new id(1.15,2),xD(t,1.4));r.position.set(e.x,.95,e.z),d7.add(r),await K(n,e=>{r.scale.setScalar(G.back(Math.min(1,e*2.5))||.01),r.material.uniforms.uA.value=1-e**3,r.rotation.y=e*2},G.lin),iD(r)}async function lO(e,t){let n=ey[t].color,r=[...hD.values()].find(e=>e.power.style===t&&e.decor.hit);if(r){let e=Math.max(1,E9()*.9);await w9(rD(0,5.5*e,16*e),rD(0,2.6,-6),.45),await r.decor.hit()}for(let t of e)for(let e=0;e<3;e++)oD(rD(l7(t)+(Math.random()-.5)*2,.4,(Math.random()-.5)*s7*1.7),n,14,5);Tw(`pulse`),eS(.3),await o2(.35),r&&await T9(.45)}export{dS as $,ay as $n,a4 as $t,vT as A,b2 as An,sd as Ar,fx as At,sw as B,a2 as Bn,fa as Br,_6 as Bt,dE as C,w2 as Cn,U as Cr,hS as Ct,oT as D,E2 as Dn,Cn as Dr,Sx as Dt,sT as E,T2 as En,Td as Er,h7 as Et,dw as F,g2 as Fn,Cd as Fr,g6 as Ft,_C as G,e2 as Gn,_b as Gt,hw as H,r2 as Hn,md as Hr,t8 as Ht,ww as I,m2 as In,_l as Ir,vb as It,f7 as J,ny as Jn,f6 as Jt,gS as K,Cy as Kn,e6 as Kt,yC as L,i2 as Ln,dd as Lr,v6 as Lt,yT as M,S2 as Mn,et as Mr,yx as Mt,eE as N,u2 as Nn,cd as Nr,vx as Nt,cE as O,_2 as On,od as Or,bx as Ot,uE as P,l2 as Pn,k as Pr,C6 as Pt,tC as Q,iy as Qn,r6 as Qt,uw as R,G as Rn,pl as Rr,y6 as Rt,mE as S,C2 as Sn,bt as Sr,m7 as St,lT as T,e4 as Tn,ef as Tr,E7 as Tt,gw as U,K as Un,I as Ur,rb as Ut,Tw as V,s2 as Vn,pd as Vr,b6 as Vt,eT as W,o2 as Wn,L as Wr,J as Wt,b9 as X,ey as Xn,e3 as Xt,e9 as Y,oy as Yn,m6 as Yt,E9 as Z,ry as Zn,q as Zt,eD as _,C4 as _n,ts as _r,v9 as _t,gD as a,y4 as an,uc as ar,w9 as at,pE as b,i4 as bn,ad as br,y9 as bt,tO as c,S4 as cn,V as cr,c9 as ct,lO as d,c4 as dn,bc as dr,p7 as dt,u4 as en,Ev as er,sS as et,bD as f,s4 as fn,rn as fr,nC as ft,tD as g,p4 as gn,id as gr,eS as gt,iO as h,l4 as hn,wn as hr,d7 as ht,yD as i,r4 as in,ta as ir,y7 as it,lE as j,x2 as jn,sc as jr,_x as jt,oE as k,y2 as kn,gl as kr,mx as kt,xD as l,E4 as ln,vc as lr,_9 as lt,oO as m,f4 as mn,H as mr,uC as mt,oD as n,d4 as nn,br as nr,dC as nt,sO as o,n4 as on,rl as or,eC as ot,CD as p,h4 as pn,td as pr,x9 as pt,aS as q,Tv as qn,E3 as qt,wD as r,v4 as rn,mc as rr,l7 as rt,sD as s,w4 as sn,gc as sr,rC as st,cO as t,x4 as tn,wv as tr,T9 as tt,lD as u,g4 as un,_c as ur,aC as ut,EE as v,_4 as vn,xp as vr,cC as vt,gE as w,t4 as wn,oo as wr,x7 as wt,fE as x,T4 as xn,Ee as xr,lC as xt,hE as y,b4 as yn,ls as yr,u7 as yt,mw as z,n2 as zn,Ea as zr,ax as zt};
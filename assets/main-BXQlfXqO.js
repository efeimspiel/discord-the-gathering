var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1006,o=1008,s=1009,c=1012,l=1014,u=1015,d=1016,f=1017,p=1018,m=1020,h=1023,g=1026,_=1027,v=1028,y=1029,b=1030,x=1031,S=1033,C=2300,w=2301,T=2302,E=2303,D=2400,ee=2401,te=2402,O=`srgb`,ne=`srgb-linear`,re=`linear`,k=`srgb`,ie=7680,ae=35044,oe=2e3;function se(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function A(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ce(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function le(){let e=ce(`canvas`);return e.style.display=`block`,e}var ue={};function de(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function pe(...e){e=fe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function me(...e){e=fe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function he(...e){let t=e.join(` `);t in ue||(ue[t]=!0,pe(...e))}function ge(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ve=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ye=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),be=1234567,xe=Math.PI/180,Se=180/Math.PI;function Ce(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ye[e&255]+ye[e>>8&255]+ye[e>>16&255]+ye[e>>24&255]+`-`+ye[t&255]+ye[t>>8&255]+`-`+ye[t>>16&15|64]+ye[t>>24&255]+`-`+ye[n&63|128]+ye[n>>8&255]+`-`+ye[n>>16&255]+ye[n>>24&255]+ye[r&255]+ye[r>>8&255]+ye[r>>16&255]+ye[r>>24&255]).toLowerCase()}function we(e,t,n){return Math.max(t,Math.min(n,e))}function Te(e,t){return(e%t+t)%t}function Ee(e,t,n){return(1-n)*e+n*t}function et(e){return 2**Math.floor(Math.log2(e))}function tt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function nt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function rt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var it={DEG2RAD:xe,RAD2DEG:Se,generateUUID:Ce,clamp:we,euclideanModulo:Te,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Ee,damp:function(e,t,n,r){return Ee(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Te(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(be=e);let t=be+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*xe},radToDeg:function(e){return e*Se},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:et,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:pe(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:rt,denormalize:nt},j=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=we(this.x,e.x,t.x),this.y=we(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=we(this.x,e,t),this.y=we(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(we(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:pe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(st.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(st.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=we(this.x,e.x,t.x),this.y=we(this.y,e.y,t.y),this.z=we(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=we(this.x,e,t),this.y=we(this.y,e,t),this.z=we(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ot.copy(this).projectOnVector(e),this.sub(ot)}reflect(e){return this.sub(ot.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(we(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ot=new M,st=new at,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return he(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(lt.makeScale(e,t)),this}rotate(e){return he(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(lt.makeRotation(-e)),this}translate(e,t){return he(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(lt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lt=new ct,ut=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dt=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ft=function(){let e={enabled:!0,workingColorSpace:ne,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pt(e.r),e.g=pt(e.g),e.b=pt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mt(e.r),e.g=mt(e.g),e.b=mt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?re:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ne]:{primaries:t,whitePoint:r,transfer:re,toXYZ:ut,fromXYZ:dt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:O},outputColorSpaceConfig:{drawingBufferColorSpace:O}},[O]:{primaries:t,whitePoint:r,transfer:k,toXYZ:ut,fromXYZ:dt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:O}}}),e}();function pt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ht,gt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ht===void 0&&(ht=ce(`canvas`)),ht.width=e.width,ht.height=e.height;let t=ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ce(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pt(t[e]/255)*255):t[e]=pt(t[e]);return{data:t,width:e.width,height:e.height}}return pe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_t=0,vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_t++}),this.uuid=Ce(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(N(r[t].image)):e.push(N(r[t]))}else e=N(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function N(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(pe(`Texture: Unable to serialize Texture.`),{})}var yt=0,bt=new M,xt=class r extends ve{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,d=h,f=s,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yt++}),this.uuid=Ce(),this.name=``,this.source=new vt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bt).x}get height(){return this.source.getSize(bt).y}get depth(){return this.source.getSize(bt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?pe(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null,xt.DEFAULT_MAPPING=300,xt.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=we(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=we(this.x,e.x,t.x),this.y=we(this.y,e.y,t.y),this.z=we(this.z,e.z,t.z),this.w=we(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=we(this.x,e,t),this.y=we(this.y,e,t),this.z=we(this.z,e,t),this.w=we(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},P=class extends ve{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ct=class extends P{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wt=class extends xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tt=class extends xt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Et=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],te=r[2],O=r[6],ne=r[10],re=r[14],k=r[3],ie=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*T+s*te+c*k,i[4]=a*S+o*E+s*O+c*ie,i[8]=a*C+o*D+s*ne+c*ae,i[12]=a*w+o*ee+s*re+c*oe,i[1]=l*x+u*T+d*te+f*k,i[5]=l*S+u*E+d*O+f*ie,i[9]=l*C+u*D+d*ne+f*ae,i[13]=l*w+u*ee+d*re+f*oe,i[2]=p*x+m*T+h*te+g*k,i[6]=p*S+m*E+h*O+g*ie,i[10]=p*C+m*D+h*ne+g*ae,i[14]=p*w+m*ee+h*re+g*oe,i[3]=_*x+v*T+y*te+b*k,i[7]=_*S+v*E+y*O+b*ie,i[11]=_*C+v*D+y*ne+b*ae,i[15]=_*w+v*ee+y*re+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,te=_*ee-v*D+y*E+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/te;return e[0]=(o*ee-s*D+c*E)*O,e[1]=(r*D-n*ee-i*E)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*ee-c*w)*O,e[5]=(t*ee-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*D-o*T+c*C)*O,e[9]=(n*T-t*D-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*E-s*C)*O,e[13]=(t*E-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=oe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=oe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new M,tn=new Et,nn=new M(0,0,0),rn=new M(1,1,1),an=new M,on=new M,sn=new M,cn=new Et,ln=new at,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-we(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(we(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:pe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fn=0,pn=new M,mn=new at,hn=new Et,gn=new M,_n=new M,vn=new M,yn=new at,bn=new M(1,0,0),xn=new M(0,1,0),Sn=new M(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},er=!0,tr=!0,nr=class e extends ve{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=Ce(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new M,n=new un,r=new at,i=new M(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Et},normalMatrix:{value:new ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=er,this.matrixWorldAutoUpdate=tr,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(me(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):me(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return he(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),er}static set DEFAULT_MATRIX_AUTO_UPDATE(e){he(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),er=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return he(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){he(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tr=e}};nr.DEFAULT_UP=new M(0,1,0);var rr=class extends nr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ir={type:`move`},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ir)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},or={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},sr={h:0,s:0,l:0},cr={h:0,s:0,l:0};function lr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var F=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=O){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=Te(e,1),t=we(t,0,1),n=we(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lr(i,r,e+1/3),this.g=lr(i,r,e),this.b=lr(i,r,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=O){function n(t){t!==void 0&&parseFloat(t)<1&&pe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:pe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);pe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=O){let n=or[e.toLowerCase()];return n===void 0?pe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pt(e.r),this.g=pt(e.g),this.b=pt(e.b),this}copyLinearToSRGB(e){return this.r=mt(e.r),this.g=mt(e.g),this.b=mt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=O){return ft.workingToColorSpace(ur.copy(this),e),Math.round(we(ur.r*255,0,255))*65536+Math.round(we(ur.g*255,0,255))*256+Math.round(we(ur.b*255,0,255))}getHexString(e=O){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(ur.copy(this),t);let n=ur.r,r=ur.g,i=ur.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(ur.copy(this),t),e.r=ur.r,e.g=ur.g,e.b=ur.b,e}getStyle(e=O){ft.workingToColorSpace(ur.copy(this),e);let t=ur.r,n=ur.g,r=ur.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+t,sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sr),e.getHSL(cr),sr.s===0&&(sr.h=cr.h),cr.s===0&&(cr.h=sr.h);let n=Ee(sr.h,cr.h,t),r=Ee(sr.s,cr.s,t),i=Ee(sr.l,cr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ur=new F;F.NAMES=or;var dr=class extends nr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fr=new M,pr=new M,mr=new M,hr=new M,gr=new M,_r=new M,vr=new M,yr=new M,br=new M,xr=new M,Sr=new St,Cr=new St,wr=new St,Tr=class e{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fr.subVectors(e,t),r.cross(fr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fr.subVectors(r,t),pr.subVectors(n,t),mr.subVectors(e,t);let a=fr.dot(fr),o=fr.dot(pr),s=fr.dot(mr),c=pr.dot(pr),l=pr.dot(mr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hr)!==null&&hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hr.x),s.addScaledVector(a,hr.y),s.addScaledVector(o,hr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Sr.setScalar(0),Cr.setScalar(0),wr.setScalar(0),Sr.fromBufferAttribute(e,t),Cr.fromBufferAttribute(e,n),wr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sr,i.x),a.addScaledVector(Cr,i.y),a.addScaledVector(wr,i.z),a}static isFrontFacing(e,t,n,r){return fr.subVectors(n,t),pr.subVectors(e,t),fr.cross(pr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fr.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),fr.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gr.subVectors(r,n),_r.subVectors(i,n),yr.subVectors(e,n);let s=gr.dot(yr),c=_r.dot(yr);if(s<=0&&c<=0)return t.copy(n);br.subVectors(e,r);let l=gr.dot(br),u=_r.dot(br);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gr,a);xr.subVectors(e,i);let f=gr.dot(xr),p=_r.dot(xr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_r,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Er=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ti):ti.fromBufferAttribute(r,t),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ni.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ni.copy(e.boundingBox)),ni.applyMatrix4(e.matrixWorld),this.union(ni)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(li),ui.subVectors(this.max,li),ri.subVectors(e.a,li),ii.subVectors(e.b,li),ai.subVectors(e.c,li),!mi(pi,ri,ii,ai,ui)))return!1;oi.subVectors(ii,ri),si.subVectors(ai,ii),ci.subVectors(ri,ai);let t=[0,-oi.z,oi.y,0,-si.z,si.y,0,-ci.z,ci.y,oi.z,0,-oi.x,si.z,0,-si.x,ci.z,0,-ci.x,-oi.y,oi.x,0,-si.y,si.x,0,-ci.y,ci.x,0];return mi(t,ri,ii,ai,ui)?(di.crossVectors(oi,si),t=[di.x,di.y,di.z],mi(t,ri,ii,ai,ui)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new M,new M,new M,new M,new M,new M,new M,new M],ti=new M,ni=new Er,ri=new M,ii=new M,ai=new M,oi=new M,si=new M,ci=new M,li=new M,ui=new M,di=new M,fi=new M,pi=[1,0,0,0,1,0,0,0,1];function mi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fi.fromArray(e,a);let o=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),s=t.dot(fi),c=n.dot(fi),l=r.dot(fi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hi=new M,gi=new j,_i=0,vi=class extends ve{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_i++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ae,this.updateRanges=[],this.gpuType=u,this.version=0,this._normalizationScale=e===void 0?void 0:tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix3(e),this.setXY(t,gi.x,gi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix3(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?nt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rt(e,this.array):Math.round(e*t)}},yi=class extends vi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bi=class extends vi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xi=class extends vi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Si=new Er,Ci=new M,wi=new M,Ti=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Si.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ci.subVectors(e,this.center);let t=Ci.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ci,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ci.copy(e.center).add(wi)),this.expandByPoint(Ci.copy(e.center).sub(wi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ei=0,ea=new Et,ta=new nr,na=new M,ra=new Er,ia=new Er,aa=new M,oa=new M,sa=new M,ca=class e extends ve{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=Ce(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(se(e)?bi:yi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ct().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ea.makeRotationFromQuaternion(e),this.applyMatrix4(ea),this}rotateX(e){return ea.makeRotationX(e),this.applyMatrix4(ea),this}rotateY(e){return ea.makeRotationY(e),this.applyMatrix4(ea),this}rotateZ(e){return ea.makeRotationZ(e),this.applyMatrix4(ea),this}translate(e,t,n){return ea.makeTranslation(e,t,n),this.applyMatrix4(ea),this}scale(e,t,n){return ea.makeScale(e,t,n),this.applyMatrix4(ea),this}lookAt(e){return ta.lookAt(e),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&pe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)me(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ra.setFromBufferAttribute(n),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,ra.min),sa.addVectors(this.boundingBox.max,ra.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(ra.min),this.boundingBox.expandByPoint(ra.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)me(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new M,1/0);else if(e){let n=this.boundingSphere.center;if(ra.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ia.setFromBufferAttribute(n),this.morphTargetsRelative?(oa.addVectors(ra.min,ia.min),sa.addVectors(ra.max,ia.max),ra.expandByPoint(oa),ra.expandByPoint(sa)):(ra.expandByPoint(ia.min),ra.expandByPoint(ia.max))}ra.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)aa.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(aa));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)aa.fromBufferAttribute(a,t),o&&(na.fromBufferAttribute(e,t),aa.add(na)),r=Math.max(r,n.distanceToSquared(aa))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&me(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){me(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new M,s[e]=new M;let l=new M,u=new M,d=new M,f=new j,p=new j,m=new j,h=new M,g=new M;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new M,b=new M,x=new M,S=new M;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new M,i=new M,a=new M,o=new M,s=new M,c=new M,l=new M,u=new M;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)aa.fromBufferAttribute(e,t),aa.normalize(),e.setXYZ(t,aa.x,aa.y,aa.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vi(a,r,i)}if(this.index===null)return pe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},la=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ae,this.updateRanges=[],this.version=0,this.uuid=Ce()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ua(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ua(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ua(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ce()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var da=new M,fa=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix4(e),this.setXYZ(t,da.x,da.y,da.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyNormalMatrix(e),this.setXYZ(t,da.x,da.y,da.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.transformDirection(e),this.setXYZ(t,da.x,da.y,da.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){de(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){de(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?nt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rt(e,this.data.array):Math.round(e*t)}},pa=new M,ma=new M,ha=new ct,ga=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pa.subVectors(n,t).cross(ma.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pa),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ha.getNormalMatrix(e),r=this.coplanarPoint(pa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_a=0,va=class extends ve{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=Ce(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new F(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ie,this.stencilZFail=ie,this.stencilZPass=ie,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?pe(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new F().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ga().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new j().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new j().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ya=class extends va{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new F(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ba,xa=new M,Sa=new M,Ca=new M,wa=new j,Ta=new j,Ea=new Et,eo=new M,to=new M,no=new M,ro=new j,io=new j,ao=new j,oo=class extends nr{constructor(e=new ya){if(super(),this.isSprite=!0,this.type=`Sprite`,ba===void 0){ba=new ca;let e=new la(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ba.setIndex([0,1,2,0,2,3]),ba.setAttribute(`position`,new fa(e,3,0,!1)),ba.setAttribute(`uv`,new fa(e,2,3,!1))}this.geometry=ba,this.material=e,this.center=new j(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&me(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Sa.setFromMatrixScale(this.matrixWorld),Ea.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ca.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-Ca.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;so(eo.set(-.5,-.5,0),Ca,a,Sa,r,i),so(to.set(.5,-.5,0),Ca,a,Sa,r,i),so(no.set(.5,.5,0),Ca,a,Sa,r,i),ro.set(0,0),io.set(1,0),ao.set(1,1);let o=e.ray.intersectTriangle(eo,to,no,!1,xa);if(o===null&&(so(to.set(-.5,.5,0),Ca,a,Sa,r,i),io.set(0,1),(o=e.ray.intersectTriangle(eo,no,to,!1,xa))===null))return;let s=e.ray.origin.distanceTo(xa);s<e.near||s>e.far||t.push({distance:s,point:xa.clone(),uv:Tr.getInterpolation(xa,eo,to,no,ro,io,ao,new j),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function so(e,t,n,r,i,a){wa.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ta.copy(wa):(Ta.x=a*wa.x-i*wa.y,Ta.y=i*wa.x+a*wa.y),e.copy(t),e.x+=Ta.x,e.y+=Ta.y,e.applyMatrix4(Ea)}var co=new M,lo=new M,uo=new M,fo=new M,po=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(co.copy(this.origin).addScaledVector(this.direction,t),co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lo.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),fo.copy(this.origin).sub(lo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(uo),o=fo.dot(this.direction),s=-fo.dot(uo),c=fo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lo).addScaledVector(uo,d),f}intersectSphere(e,t){if(e.radius<0)return null;co.subVectors(e.center,this.origin);let n=co.dot(this.direction),r=co.dot(co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,te,O,ne,re,k;if(y>=b&&y>=x?(w=s,D=u,O=p,k=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,te=h,ne=_,re=v):(S=l,C=c,T=f,E=d,ee=h,te=m,ne=v,re=_)):b>=x?(w=c,D=d,O=m,k=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,te=p,ne=v,re=g):(S=s,C=l,T=u,E=f,ee=p,te=h,ne=g,re=v)):(w=l,D=f,O=h,k=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,te=m,ne=g,re=_):(S=c,C=s,T=d,E=u,ee=m,te=p,ne=_,re=g)),w===0)return null;let ie=S/w,ae=C/w,oe=1/w,se=T-ie*D,A=E-ae*D,ce=ee-ie*O,le=te-ae*O,ue=ne-ie*k,de=re-ae*k,fe=ue*le-de*ce,pe=se*de-A*ue,me=ce*A-le*se;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=oe*(fe*D+pe*O+me*k);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mo=class extends va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new F(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ho=new Et,go=new po,_o=new Ti,vo=new M,yo=new M,bo=new M,xo=new M,So=new M,Co=new M,wo=new M,To=new j,Eo=new j,es=new j,ts=new St,ns=new St,rs=new M,is=new M,I=class extends nr{constructor(e=new ca,t=new mo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ns.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ts.fromBufferAttribute(a[e],t),o?ns.addScaledVector(ts,r):ns.addScaledVector(ts.sub(n),r))}n.add(ns)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),go.copy(e.ray).recast(e.near),_o.containsPoint(go.origin)===!1&&(go.intersectSphere(_o,vo)===null||go.origin.distanceToSquared(vo)>(e.far-e.near)**2)||(ho.copy(i).invert(),go.copy(e.ray).applyMatrix4(ho),(n.boundingBox===null||go.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,go)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=os(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=os(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=os(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=os(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function as(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;is.copy(s),is.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(is);return c<n.near||c>n.far?null:{distance:c,point:is.clone(),object:e}}function os(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,yo),e.getVertexAttribute(`position`,c,bo),e.getVertexAttribute(`position`,l,xo);let u=as(e,t,n,r,yo,bo,xo,rs);if(u){let t=new M;Tr.getBarycoord(rs,yo,bo,xo,t),i&&(e.getVertexAttribute(`uv`,s,To),e.getVertexAttribute(`uv`,c,Eo),e.getVertexAttribute(`uv`,l,es),u.uv=new j().addScaledVector(To,t.x).addScaledVector(Eo,t.y).addScaledVector(es,t.z)),a&&(e.getVertexAttribute(`uv1`,s,To),e.getVertexAttribute(`uv1`,c,Eo),e.getVertexAttribute(`uv1`,l,es),u.uv1=new j().addScaledVector(To,t.x).addScaledVector(Eo,t.y).addScaledVector(es,t.z)),o&&(e.getVertexAttribute(`normal`,s,So),e.getVertexAttribute(`normal`,c,Co),e.getVertexAttribute(`normal`,l,wo),u.normal=new M().addScaledVector(So,t.x).addScaledVector(Co,t.y).addScaledVector(wo,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new M,materialIndex:0};Tr.getNormal(yo,bo,xo,n.normal),u.face=n,u.barycoord=t}return u}var ss=class extends xt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cs=class extends vi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new Et,us=new Et,ds=[],fs=new Er,ps=new Et,ms=new I,hs=new Ti,gs=class extends I{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ps)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),fs.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(fs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),hs.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),e.ray.intersectsSphere(hs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ls),us.multiplyMatrices(n,ls),ms.matrixWorld=us,ms.raycast(e,ds);for(let e=0,n=ds.length;e<n;e++){let n=ds[e];n.instanceId=i,n.object=this,t.push(n)}ds.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(r*this.count),r,this.count,v,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Ti,vs=new j(.5,.5),ys=new M,bs=class{constructor(e=new ga,t=new ga,n=new ga,r=new ga,i=new ga,a=new ga){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476+vs.distanceTo(e.center),_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ys.x=r.normal.x>0?e.max.x:e.min.x,ys.y=r.normal.y>0?e.max.y:e.min.y,ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ys)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xs=new Et,Ss=class e{constructor(){this.coordinateSystem=oe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bs),n[e].setFromProjectionMatrix(xs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cs=class extends va{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new F(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ws=new M,Ts=new M,Es=new Et,ec=new po,tc=new Ti,nc=new M,rc=new M,ic=class extends nr{constructor(e=new ca,t=new Cs){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ws.fromBufferAttribute(t,e-1),Ts.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ws.distanceTo(Ts);e.setAttribute(`lineDistance`,new xi(n,1))}else pe(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),tc.radius+=i,e.ray.intersectsSphere(tc)===!1)return;Es.copy(r).invert(),ec.copy(e.ray).applyMatrix4(Es);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ac(this,e,ec,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ac(this,e,ec,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ac(this,e,ec,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ac(this,e,ec,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ac(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ws.fromBufferAttribute(s,i),Ts.fromBufferAttribute(s,a),n.distanceSqToSegment(ws,Ts,nc,rc)>r)return;nc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nc);if(!(c<t.near||c>t.far))return{distance:c,point:rc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var oc=new M,sc=new M,cc=class extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)oc.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+oc.distanceTo(sc);e.setAttribute(`lineDistance`,new xi(n,1))}else pe(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},lc=class extends va{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new F(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uc=new Et,dc=new po,fc=new Ti,pc=new M,mc=class extends nr{constructor(e=new ca,t=new lc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),fc.radius+=i,e.ray.intersectsSphere(fc)===!1)return;uc.copy(r).invert(),dc.copy(e.ray).applyMatrix4(uc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pc.fromBufferAttribute(l,n),hc(pc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pc.fromBufferAttribute(l,a),hc(pc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hc(e,t,n,r,i,a,o){let s=dc.distanceSqToPoint(e);if(s<n){let n=new M;dc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gc=class extends xt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends xt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vc=class extends xt{constructor(e,t,n=l,i,a,o,s=r,c=r,u,d=g,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yc=class extends vc{constructor(e,t=l,n=301,i,a,o=r,s=r,c,u=g){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bc=class extends xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xc=class e extends ca{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xi(c,3)),this.setAttribute(`normal`,new xi(l,3)),this.setAttribute(`uv`,new xi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new M;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sc=class e extends ca{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new M,g=new M;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new xi(o,3)),this.setAttribute(`normal`,new xi(s,3)),this.setAttribute(`uv`,new xi(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cc=class e extends ca{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new M,l=new j;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new xi(a,3)),this.setAttribute(`normal`,new xi(o,3)),this.setAttribute(`uv`,new xi(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wc=class e extends ca{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new M,_=new M,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xi(u,3)),this.setAttribute(`normal`,new xi(d,3)),this.setAttribute(`uv`,new xi(f,2));function _(n){let i=p,a=new j,m=new M,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tc=class e extends wc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ec=class e extends ca{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new M,r=new M,i=new M;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new M;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new M;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new xi(i,3)),this.setAttribute(`normal`,new xi(i.slice(),3)),this.setAttribute(`uv`,new xi(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new M,t=new M,n=new M,r=new M,o=new j,s=new j,c=new j;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},el=class e extends Ec{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new j:new M);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new M,r=[],i=[],a=[],o=new M,s=new Et;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new M)}i[0]=new M,a[0]=new M;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(we(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(we(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nl=class extends tl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new j){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends nl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function il(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var al=new M,ol=new M,sl=new il,cl=new il,ll=new il,ul=class extends tl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ol.subVectors(r[0],r[1]).add(r[0]),c=ol);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(al.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=al),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),sl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),cl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ll.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(sl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),cl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ll.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(sl.calc(s),cl.calc(s),ll.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new M().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function pl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ml=class extends tl{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pl(e,r.x,i.x,a.x,o.x),pl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends tl{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pl(e,r.x,i.x,a.x,o.x),pl(e,r.y,i.y,a.y,o.y),pl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends tl{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends tl{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends tl{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fl(e,r.x,i.x,a.x),fl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends tl{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fl(e,r.x,i.x,a.x),fl(e,r.y,i.y,a.y),fl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends tl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new j){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(dl(o,s.x,c.x,l.x,u.x),dl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new j().fromArray(n))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:ul,CubicBezierCurve:ml,CubicBezierCurve3:hl,EllipseCurve:nl,LineCurve:gl,LineCurve3:_l,QuadraticBezierCurve:vl,QuadraticBezierCurve3:yl,SplineCurve:bl}),Sl=class extends tl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Cl=class extends Sl{constructor(e){super(),this.type=`Path`,this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gl(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vl(this.currentPoint.clone(),new j(e,t),new j(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ml(this.currentPoint.clone(),new j(e,t),new j(n,r),new j(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wl=class extends Cl{constructor(e){super(e),this.uuid=Ce(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cl().fromJSON(n))}return this}};function Tl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=El(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=ou(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return tu(a,o,n,s,c,l,0),o}function El(e,t,n,r,i){let a;if(i===rd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ed(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ed(i/r|0,e[i],e[i+1],a);return a&&yu(a,a.next)&&(td(a),a=a.next),a}function eu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yu(n,n.next)||vu(n.prev,n,n.next)===0)){if(td(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function tu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&du(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ru(e,r,i,a):nu(e))t.push(c.i,e.i,l.i),td(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=iu(eu(e),t),tu(e,t,n,r,i,a,2)):o===2&&au(e,t,n,r,i,a):tu(eu(e),t,n,r,i,a,1);break}}}function nu(e){let t=e.prev,n=e,r=e.next;if(vu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&gu(i,s,a,c,o,l,m.x,m.y)&&vu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ru(e,t,n,r){let i=e.prev,a=e,o=e.next;if(vu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=pu(p,m,t,n,r),v=pu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gu(s,u,c,d,l,f,y.x,y.y)&&vu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gu(s,u,c,d,l,f,b.x,b.y)&&vu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gu(s,u,c,d,l,f,y.x,y.y)&&vu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gu(s,u,c,d,l,f,b.x,b.y)&&vu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function iu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yu(r,i)&&bu(r,n,n.next,i)&&wu(r,i)&&wu(i,r)&&(t.push(r.i,n.i,i.i),td(n),td(n.next),n=e=i),n=n.next}while(n!==e);return eu(n)}function au(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_u(o,e)){let s=Eu(o,e);o=eu(o,o.next),s=eu(s,s.next),tu(o,t,n,r,i,a,0),tu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ou(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=El(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mu(o))}i.sort(su);for(let e=0;e<i.length;e++)n=cu(i[e],n);return n}function su(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function cu(e,t){let n=lu(e,t);if(!n)return t;let r=Eu(n,e);return eu(r,r.next),eu(n,n.next)}function lu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yu(e,n))return n;do{if(yu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&uu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function uu(e,t){return vu(e.prev,e,t.prev)<0&&vu(t.next,e,e.next)<0}function du(e,t,n,r){let i=e;do i.z===0&&(i.z=pu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,fu(i)}function fu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function pu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hu(e,t,n,r,i,a,o,s)}function _u(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Cu(e,t)&&(wu(e,t)&&wu(t,e)&&Tu(e,t)&&(vu(e.prev,e,t.prev)||vu(e,t.prev,t))||yu(e,t)&&vu(e.prev,e,e.next)>0&&vu(t.prev,t,t.next)>0)}function vu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yu(e,t){return e.x===t.x&&e.y===t.y}function bu(e,t,n,r){let i=Su(vu(e,t,n)),a=Su(vu(e,t,r)),o=Su(vu(n,r,e)),s=Su(vu(n,r,t));return!!(i!==a&&o!==s||i===0&&xu(e,n,t)||a===0&&xu(e,r,t)||o===0&&xu(n,e,r)||s===0&&xu(n,t,r))}function xu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Su(e){return e>0?1:e<0?-1:0}function Cu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function wu(e,t){return vu(e.prev,e,e.next)<0?vu(e,t,e.next)>=0&&vu(e,e.prev,t)>=0:vu(e,t,e.prev)<0||vu(e,e.next,t)<0}function Tu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Eu(e,t){let n=nd(e.i,e.x,e.y),r=nd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ed(e,t,n,r){let i=nd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function td(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var id=class{static triangulate(e,t,n=2){return Tl(e,t,n)}},ad=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];od(e),sd(n,e);let a=e.length;t.forEach(od);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,sd(n,t[e]);let o=id.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function od(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function sd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var cd=class e extends ca{constructor(e=new wl([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new xi(r,3)),this.setAttribute(`uv`,new xi(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ld:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new M,b=new M,x=new M}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;ad.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];ad.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||me(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let te=C.length;function O(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new j(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new j(r/a,i/a)}let ne=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ne[e]=O(D[e],D[n],D[r]);let re=[],k,ie=ne.concat();for(let e=0,t=E;e<t;e++){let t=w[e];k=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),k[e]=O(t[e],t[r],t[i]);re.push(k),ie=ie.concat(k)}let ae;if(p===0)ae=ad.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],ne[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];k=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],k[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ae=ad.triangulateShape(e,t)}let oe=ae.length,se=d+f;for(let e=0;e<te;e++){let t=l?ee(C[e],ie[e],se):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<te;t++){let n=l?ee(C[t],ie[t],se):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],ne[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];k=re[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],k[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=te*e;for(let e=0;e<oe;e++){let n=ae[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=te*e;for(let e=0;e<oe;e++){let n=ae[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<oe;e++){let t=ae[e];le(t[2],t[1],t[0])}for(let e=0;e<oe;e++){let t=ae[e];le(t[0]+te*s,t[1]+te*s,t[2]+te*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;A(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];A(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function A(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=te*e,a=te*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(s[0]),fe(s[1]),fe(s[3]),fe(s[1]),fe(s[2]),fe(s[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ud(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xl[i.type]().fromJSON(i)),new e(r,t.options)}},ld={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new j(a,o),new j(s,c),new j(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new j(o,1-c),new j(l,1-d),new j(f,1-m),new j(h,1-_)]:[new j(s,1-c),new j(u,1-d),new j(p,1-m),new j(g,1-_)]}};function ud(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var dd=class e extends Ec{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fd=class e extends ca{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=we(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new M,d=new j,f=new M,p=new M,m=new M,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new xi(a,3)),this.setAttribute(`uv`,new xi(o,2)),this.setAttribute(`normal`,new xi(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},pd=class e extends Ec{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},md=class e extends ca{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xi(p,3)),this.setAttribute(`normal`,new xi(m,3)),this.setAttribute(`uv`,new xi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hd=class e extends ca{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new M,p=new j;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new xi(s,3)),this.setAttribute(`normal`,new xi(c,3)),this.setAttribute(`uv`,new xi(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gd=class e extends ca{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new M,d=new M,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xi(p,3)),this.setAttribute(`normal`,new xi(m,3)),this.setAttribute(`uv`,new xi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_d=class e extends Ec{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vd=class e extends ca{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new M,f=new M,p=new M;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xi(c,3)),this.setAttribute(`normal`,new xi(l,3)),this.setAttribute(`uv`,new xi(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},yd=class e extends ca{constructor(e=new yl(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new M,s=new M,c=new j,l=new M,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new xi(u,3)),this.setAttribute(`normal`,new xi(d,3)),this.setAttribute(`uv`,new xi(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sd(i))i.isRenderTargetTexture?(pe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xd(e){let t={};for(let n=0;n<e.length;n++){let r=bd(e[n]);for(let e in r)t[e]=r[e]}return t}function Sd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ft.workingColorSpace}var Td={clone:bd,merge:xd},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tf=class extends va{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bd(e.uniforms),this.uniformsGroups=Cd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new F().setHex(r.value);break;case`v2`:this.uniforms[n].value=new j().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new M().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new St().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ct().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Et().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nf=class extends tf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rf=class extends va{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new F(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},af=class extends va{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new F(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},of=class extends va{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new F(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new F(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sf=class extends va{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cf=class extends va{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var df=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ff=class extends df{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D,endingEnd:D}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ee:i=e,o=2*t-n;break;case te:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ee:a=e,s=2*n-t;break;case te:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hf=class extends df{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vf(n,t,g,y,r);i[p]=gf(x,o,_,b,m)}return i}};function gf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _f(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_f(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lf(t,this.TimeBufferType),this.values=lf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lf(e.times,Array),values:lf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),uf(e.settings)&&(n.settings={inTangents:lf(e.settings.inTangents,Array),outTangents:lf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case C:t=this.InterpolantFactoryMethodDiscrete;break;case w:t=this.InterpolantFactoryMethodLinear;break;case T:t=this.InterpolantFactoryMethodSmooth;break;case E:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return pe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C;case this.InterpolantFactoryMethodLinear:return w;case this.InterpolantFactoryMethodSmooth:return T;case this.InterpolantFactoryMethodBezier:return E}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;uf(this.settings)&&(bf(this.settings.inTangents,e),bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;uf(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(me(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(me(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){me(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){me(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&A(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){me(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===T,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,uf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yf.prototype.ValueTypeName=``,yf.prototype.TimeBufferType=Float32Array,yf.prototype.ValueBufferType=Float32Array,yf.prototype.DefaultInterpolation=w;var Sf=class extends yf{constructor(e,t,n){super(e,t,n)}};Sf.prototype.ValueTypeName=`bool`,Sf.prototype.ValueBufferType=Array,Sf.prototype.DefaultInterpolation=C,Sf.prototype.InterpolantFactoryMethodLinear=void 0,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`color`;var wf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}};wf.prototype.ValueTypeName=`number`;var Tf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)at.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ef=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tf(this.times,this.values,this.getValueSize(),e)}};Ef.prototype.ValueTypeName=`quaternion`,Ef.prototype.InterpolantFactoryMethodSmooth=void 0;var ep=class extends yf{constructor(e,t,n){super(e,t,n)}};ep.prototype.ValueTypeName=`string`,ep.prototype.ValueBufferType=Array,ep.prototype.DefaultInterpolation=C,ep.prototype.InterpolantFactoryMethodLinear=void 0,ep.prototype.InterpolantFactoryMethodSmooth=void 0;var tp=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}};tp.prototype.ValueTypeName=`vector`;var np={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ip=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ap=class{constructor(e){this.manager=e===void 0?ip:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ap.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var op=new WeakMap,sp=class extends ap{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=np.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=op.get(a);e===void 0&&(e=[],op.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ce(`img`);function s(){l(),t&&t(this);let n=op.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}op.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),np.remove(`image:${e}`);let n=op.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}op.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),np.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cp=class extends ap{constructor(e){super(e)}load(e,t,n,r){let i=new xt,a=new sp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},lp=class extends nr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new F(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},up=class extends lp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(nr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new F(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dp=new Et,fp=new M,pp=new M,mp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(fp),pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hp=new M,gp=new at,_p=new M,vp=class extends nr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=oe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hp,gp,_p),_p.x===1&&_p.y===1&&_p.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hp,gp,_p.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hp,gp,_p),_p.x===1&&_p.y===1&&_p.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hp,gp,_p.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yp=new M,bp=new j,xp=new j,Sp=class extends vp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Se*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xe*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Se*2*Math.atan(Math.tan(xe*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yp.x,yp.y).multiplyScalar(-e/yp.z),yp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yp.x,yp.y).multiplyScalar(-e/yp.z)}getViewSize(e,t){return this.getViewBounds(e,bp,xp),t.subVectors(xp,bp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xe*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cp=class extends vp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wp=class extends mp{constructor(){super(new Cp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tp=class extends lp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(nr.DEFAULT_UP),this.updateMatrix(),this.target=new nr,this.shadow=new wp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ep=-90,em=1,tm=class extends nr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sp(Ep,em,e,t);r.layers=this.layers,this.add(r);let i=new Sp(Ep,em,e,t);i.layers=this.layers,this.add(i);let a=new Sp(Ep,em,e,t);a.layers=this.layers,this.add(a);let o=new Sp(Ep,em,e,t);o.layers=this.layers,this.add(o);let s=new Sp(Ep,em,e,t);s.layers=this.layers,this.add(s);let c=new Sp(Ep,em,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nm=class extends Sp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rm=RegExp(`[\\[\\]\\.:\\/]`,`g`),im=`[^\\[\\]\\.:\\/]`,am=`((?:WC+[\\/:])*)`.replace(`WC`,im),om=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,im),sm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,im),cm=RegExp(`^`+am+`([^\\[\\]:\\/]+)?`+om+sm+`$`),lm=[`material`,`materials`,`bones`,`map`],um=[`__proto__`,`constructor`,`prototype`],dm=class{constructor(e,t,n){let r=n||fm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rm,``)}static parseTrackName(e){let t=cm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(um.includes(r)||um.includes(n.objectIndex)||um.includes(i)||um.includes(a)){me(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){me(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){me(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){me(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){me(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){me(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){me(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){me(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){me(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){me(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){me(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){me(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fm.Composite=dm,fm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fm.prototype.GetterByBindingType=[fm.prototype._getValue_direct,fm.prototype._getValue_array,fm.prototype._getValue_arrayElement,fm.prototype._getValue_toArray],fm.prototype.SetterByBindingTypeAndVersioning=[[fm.prototype._setValue_direct,fm.prototype._setValue_direct_setNeedsUpdate,fm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fm.prototype._setValue_array,fm.prototype._setValue_array_setNeedsUpdate,fm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fm.prototype._setValue_arrayElement,fm.prototype._setValue_arrayElement_setNeedsUpdate,fm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fm.prototype._setValue_fromArray,fm.prototype._setValue_fromArray_setNeedsUpdate,fm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pm=new Et,mm=class{constructor(e,t,n=0,r=1/0){this.ray=new po(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):me(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return pm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pm),this}intersectObject(e,t=!0,n=[]){return gm(e,this,n,t),n.sort(hm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gm(e[r],this,n,t);return n.sort(hm),n}};function hm(e,t){return e.distance-t.distance}function gm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gm(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function _m(e,t,n,r){let i=vm(r);switch(n){case 1021:return e*t;case v:case y:return e*t/i.components*i.byteLength;case b:case x:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case h:case S:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vm(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case c:case 1011:case d:return{byteLength:2,components:1};case f:case p:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?pe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ym(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var xm={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Sm=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xc(5,5,5),i=new tf({name:`CubemapFromEquirect`,uniforms:bd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new I(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new tm(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tm(1,10,null),this._boxMesh=new I(new xc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Em(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wm(e,t,n){return new Sm(e,{minFilter:o,generateMipmaps:t,type:d,colorSpace:ne,depthBuffer:n})}function Tm(e,t,n){return new tf({name:e,uniforms:t,vertexShader:xm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Em(e){return Tm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function eh(e){return Tm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var th=256,nh=256,rh=512,ih=class{constructor(e){this._cubeMapGenerator=new Cm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(et(6/i),16),th),s=Math.min(2*o,nh),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=wm(o,!1,!1),n.texture.minFilter=a);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ah());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(et(n),nh),rh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ah(){return Tm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var L={common:{diffuse:{value:new F(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new F(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new F(0xffffff)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},oh={basic:{uniforms:xd([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:xm.meshbasic_vert,fragmentShader:xm.meshbasic_frag},lambert:{uniforms:xd([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new F(0)},envMapIntensity:{value:1}}]),vertexShader:xm.meshlambert_vert,fragmentShader:xm.meshlambert_frag},phong:{uniforms:xd([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xm.meshphong_vert,fragmentShader:xm.meshphong_frag},standard:{uniforms:xd([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xm.meshphysical_vert,fragmentShader:xm.meshphysical_frag},toon:{uniforms:xd([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new F(0)}}]),vertexShader:xm.meshtoon_vert,fragmentShader:xm.meshtoon_frag},matcap:{uniforms:xd([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:xm.meshmatcap_vert,fragmentShader:xm.meshmatcap_frag},points:{uniforms:xd([L.points,L.fog]),vertexShader:xm.points_vert,fragmentShader:xm.points_frag},dashed:{uniforms:xd([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xm.linedashed_vert,fragmentShader:xm.linedashed_frag},depth:{uniforms:xd([L.common,L.displacementmap]),vertexShader:xm.depth_vert,fragmentShader:xm.depth_frag},normal:{uniforms:xd([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:xm.meshnormal_vert,fragmentShader:xm.meshnormal_frag},sprite:{uniforms:xd([L.sprite,L.fog]),vertexShader:xm.sprite_vert,fragmentShader:xm.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xm.background_vert,fragmentShader:xm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:xm.backgroundCube_vert,fragmentShader:xm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xm.cube_vert,fragmentShader:xm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xm.equirect_vert,fragmentShader:xm.equirect_frag},distance:{uniforms:xd([L.common,L.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xm.distance_vert,fragmentShader:xm.distance_frag},shadow:{uniforms:xd([L.lights,L.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:xm.shadow_vert,fragmentShader:xm.shadow_frag}};oh.physical={uniforms:xd([oh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:xm.meshphysical_vert,fragmentShader:xm.meshphysical_frag};var sh={r:0,b:0,g:0},ch=new Et,lh=new ct;lh.set(-1,0,0,0,1,0,0,0,1);function uh(e,t,n,r,i,a){let o=new F(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ih(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(sh,wd(e)),n.buffers.color.setClear(sh.r,sh.g,sh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new I(new xc(1,1,1),new tf({name:`BackgroundCubeMaterial`,uniforms:bd(oh.backgroundCube.uniforms),vertexShader:oh.backgroundCube.vertexShader,fragmentShader:oh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ch.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lh),l.material.toneMapped=ft.getTransfer(i.colorSpace)!==k,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new I(new md(2,2),new tf({name:`BackgroundMaterial`,uniforms:bd(oh.background.uniforms),vertexShader:oh.background.vertexShader,fragmentShader:oh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ft.getTransfer(i.colorSpace)!==k,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function dh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function fh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ph(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(pe(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&pe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&pe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ga,s=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hh=256,gh=3,_h=20,vh=256,yh=16,bh=3,xh=new M,Sh=new F,Ch=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sh));let h=new tm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hh,et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wm(e,!1,!1),n=Math.log2(e)-gh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wh(),this._integrationMaterial=Th());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/yh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function wh(){return Tm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vh}u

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
	`)}function Th(){return Tm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yh}},`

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
	`)}function Eh(){return Tm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_h}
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
	`)}function eg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Ch(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Ch(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function tg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&he(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ng(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?bi:yi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function rg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ig(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:me(`WebGLInfo: Unknown draw mode:`,r)}}}}function ag(e,t,n){let r=new WeakMap,i=new St;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new wt(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new j(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function og(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var sg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function cg(e,t,n,r,i,a){let o=new Ct(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ca;u.setAttribute(`position`,new xi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xi([0,2,0,0,2,0],2));let f=new nf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new I(u,f),h=new Cp(-1,1,1,-1,0,1),g=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new Ct(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}),c=new Ct(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vc(t,n),a===!0&&(l.format=_,l.type=m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||v!==e.toneMapping){g=e.outputColorSpace,v=e.toneMapping,f.defines={},ft.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=sg[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var lg=new xt,ug=new vc(1,1),dg=new yc(1),fg=new wt,pg=new Tt,mg=new gc,hg=[],gg=[],_g=new Float32Array(16),vg=new Float32Array(9),yg=new Float32Array(4);function bg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hg[i];if(a===void 0&&(a=new Float32Array(i),hg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cg(e,t){let n=gg[t];n===void 0&&(n=new Int32Array(t),gg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xg(n,t))return;e.uniform2fv(this.addr,t),Sg(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xg(n,t))return;e.uniform3fv(this.addr,t),Sg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xg(n,t))return;e.uniform4fv(this.addr,t),Sg(n,t)}}function t_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sg(n,t)}else{if(xg(n,r))return;yg.set(r),e.uniformMatrix2fv(this.addr,!1,yg),Sg(n,r)}}function n_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sg(n,t)}else{if(xg(n,r))return;vg.set(r),e.uniformMatrix3fv(this.addr,!1,vg),Sg(n,r)}}function r_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sg(n,t)}else{if(xg(n,r))return;_g.set(r),e.uniformMatrix4fv(this.addr,!1,_g),Sg(n,r)}}function i_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xg(n,t))return;e.uniform2iv(this.addr,t),Sg(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xg(n,t))return;e.uniform3iv(this.addr,t),Sg(n,t)}}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xg(n,t))return;e.uniform4iv(this.addr,t),Sg(n,t)}}function c_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xg(n,t))return;e.uniform2uiv(this.addr,t),Sg(n,t)}}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xg(n,t))return;e.uniform3uiv(this.addr,t),Sg(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xg(n,t))return;e.uniform4uiv(this.addr,t),Sg(n,t)}}function f_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function p_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?f_(ug):lg,n.setTexture2D(t||a,i)}function m_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pg,i)}function h_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?f_(dg):mg,n.setTextureCube(t||a,i)}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fg,i)}function __(e){switch(e){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return r_;case 5124:case 35670:return i_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return s_;case 5125:return c_;case 36294:return l_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return g_}}function v_(e,t){e.uniform1fv(this.addr,t)}function y_(e,t){let n=bg(t,this.size,2);e.uniform2fv(this.addr,n)}function b_(e,t){let n=bg(t,this.size,3);e.uniform3fv(this.addr,n)}function x_(e,t){let n=bg(t,this.size,4);e.uniform4fv(this.addr,n)}function S_(e,t){let n=bg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function C_(e,t){let n=bg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function w_(e,t){let n=bg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function T_(e,t){e.uniform1iv(this.addr,t)}function E_(e,t){e.uniform2iv(this.addr,t)}function e1(e,t){e.uniform3iv(this.addr,t)}function t1(e,t){e.uniform4iv(this.addr,t)}function n1(e,t){e.uniform1uiv(this.addr,t)}function r1(e,t){e.uniform2uiv(this.addr,t)}function i1(e,t){e.uniform3uiv(this.addr,t)}function a1(e,t){e.uniform4uiv(this.addr,t)}function o1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i),o;xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?f_(ug):lg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i);xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pg,a[e])}function c1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i),o;xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?f_(dg):mg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i);xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fg,a[e])}function u1(e){switch(e){case 5126:return v_;case 35664:return y_;case 35665:return b_;case 35666:return x_;case 35674:return S_;case 35675:return C_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return r1;case 36295:return i1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}var d1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}},f1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},p1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m1=/(\w+)(\])?(\[|\.)?/g;function h1(e,t){e.seq.push(t),e.map[t.id]=t}function g1(e,t,n){let r=e.name,i=r.length;for(m1.lastIndex=0;;){let a=m1.exec(r),o=m1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h1(n,l===void 0?new d1(s,e,t):new f1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p1(s),h1(n,e)),n=e}}}var _1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y1=37297,b1=0;function x1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var S1=new ct;function C1(e){ft._getMatrix(S1,ft.workingColorSpace,e);let t=`mat3( ${S1.elements.map(e=>e.toFixed(4))} )`;switch(ft.getTransfer(e)){case re:return[t,`LinearTransferOETF`];case k:return[t,`sRGBTransferOETF`];default:return pe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function w1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+x1(e.getShaderSource(t),r)}return i}var T1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},E1=new M;function e0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function t0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function n0(e){return e!==``}function r0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function o0(e){return e.replace(a0,s0)}function s0(e,t){let n=xm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o0(n)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(e){return e.replace(c0,u0)}function u0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var f0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p0={302:`ENVMAP_MODE_REFRACTION`},m0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n0).join(`
`),p=e0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n0).join(`
`)).length>0&&(g+=`
`)):(h=[d0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n0).join(`
`),g=[d0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=T1[t];return n===void 0?(pe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xm.colorspace_pars_fragment,function(e,t){let n=C1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ft.getLuminanceCoefficients(E1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${E1.x.toFixed(4)}, ${E1.y.toFixed(4)}, ${E1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n0).join(`
`)),o=o0(o),o=r0(o,n),o=i0(o,n),s=o0(s),s=r0(s,n),s=i0(s,n),o=l0(o),s=l0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v1(i,i.VERTEX_SHADER,v),x=v1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=w1(i,b,`vertex`),n=w1(i,x,`fragment`);me(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):pe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _1(i,m),w=t0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g0=0,_0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v0(e),t.set(e,n)),n}},v0=class{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}};function y0(e,t,n,r,i,a){let o=new dn,s=new _0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&pe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,te,O;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=oh[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=m.isInstancedMesh===!0,ie=m.isBatchedMesh===!0,ae=!!i.map,oe=!!i.matcap,se=!!x,A=se&&x.isPMREMTexture===!0,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,me=!!i.emissiveMap,he=!!i.metalnessMap,ge=!!i.roughnessMap,_e=i.anisotropy>0,ve=i.clearcoat>0,ye=i.diffuseRoughness>0,be=i.dispersion>0,xe=i.retroreflectivity>0,Se=i.iridescence>0,Ce=i.sheen>0,we=i.transmission>0,Te=_e&&!!i.anisotropyMap,Ee=ve&&!!i.clearcoatMap,et=ve&&!!i.clearcoatNormalMap,tt=ve&&!!i.clearcoatRoughnessMap,nt=ye&&!!i.diffuseRoughnessMap,rt=Se&&!!i.iridescenceMap,it=Se&&!!i.iridescenceThicknessMap,j=Ce&&!!i.sheenColorMap,at=Ce&&!!i.sheenRoughnessMap,M=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=we&&!!i.transmissionMap,lt=we&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,pt=i.alphaTest>0,mt=!!i.alphaHash,ht=!!i.extensions,gt=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(gt=e.toneMapping);let _t=A?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,vt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ie,batchingColor:ie&&m._colorsTexture!==null,instancing:k,instancingColor:k&&m.instanceColor!==null,instancingMorph:k&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapPMREM:A,envMapMaxLod:A?_t.length-1:null,envMapSize:A?_t[0].width:null,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:me,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:he,roughnessMap:ge,anisotropy:_e,anisotropyMap:Te,clearcoat:ve,clearcoatMap:Ee,clearcoatNormalMap:et,clearcoatRoughnessMap:tt,diffuseRoughness:ye,diffuseRoughnessMap:nt,dispersion:be,retroreflection:xe,iridescence:Se,iridescenceMap:rt,iridescenceThicknessMap:it,sheen:Ce,sheenColorMap:j,sheenRoughnessMap:at,specularMap:M,specularColorMap:ot,specularIntensityMap:st,transmission:we,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:pt,alphaHash:mt,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:fe&&p(i.displacementMap.channel),emissiveMapUv:me&&p(i.emissiveMap.channel),metalnessMapUv:he&&p(i.metalnessMap.channel),roughnessMapUv:ge&&p(i.roughnessMap.channel),anisotropyMapUv:Te&&p(i.anisotropyMap.channel),clearcoatMapUv:Ee&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:et&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:j&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(i.sheenRoughnessMap.channel),specularMapUv:M&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||_e),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ae||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:gt,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&ft.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:me&&i.emissiveMap.isVideoTexture===!0&&ft.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ht&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ht&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=oh[t];n=Td.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x0),r.length>1&&r.sort(t||S0),i.length>1&&i.sort(t||S0)}}}function w0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C0,e.set(t,[i])):n>=r.length?(i=new C0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new M,color:new F};break;case`SpotLight`:n={position:new M,direction:new M,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new M,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new M,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new M,halfWidth:new M,halfHeight:new M}}return e[t.id]=n,n}}}function E0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ev=0;function tv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nv(e){let t=new T0,n=E0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new M,a=new Et,o=new Et;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(tv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=L.LTC_FLOAT_1,r.rectAreaLTC2=L.LTC_FLOAT_2):(r.rectAreaLTC1=L.LTC_HALF_1,r.rectAreaLTC2=L.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ev++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function rv(e){let t=new nv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function iv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rv(e),t.set(n,[a])):r>=i.length?(a=new rv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,sv=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],cv=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],lv=new Et,uv=new M,dv=new M;function fv(e,t,n){let i=new bs,o=new j,s=new j,c=new St,f=new sf,p=new cf,m={},h=n.maxTextureSize,_={0:1,1:0,2:2},v=new tf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:av,fragmentShader:ov}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let x=new ca;x.setAttribute(`position`,new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new I(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(pe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){pe(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){pe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new Ct(o.x,o.y,{format:b,type:d,minFilter:a,magFilter:a,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new vc(o.x,o.y,u),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=g,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new Sm(o.x),_.map.depthTexture=new yc(o.x,l)):(_.map=new Ct(o.x,o.y),_.map.depthTexture=new vc(o.x,o.y,l)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=g,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=a,_.map.depthTexture.magFilter=a):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),uv.setFromMatrixPosition(m.matrixWorld),e.position.copy(uv),dv.copy(e.position),dv.add(sv[t]),e.up.copy(cv[t]),e.lookAt(dv),e.updateMatrixWorld(),n.makeTranslation(-uv.x,-uv.y,-uv.z),lv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(lv,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(c)}i=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ct(o.x,o.y,{format:b,type:d}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pv(e,t){let n=new function(){let t=!1,n=new St,r=null,i=new St(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new F(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),O=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),O=ne>=1);let k=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new St().fromArray(ae),A=new St().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),ge(!1),ve(1),ue(e.CULL_FACE),he(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:me(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:me(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:me(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:me(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ge(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ve(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ye(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:he,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ge(o),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ge,setCullFace:ve,setLineWidth:function(t){t!==E&&(O&&e.lineWidth(t),E=t)},setPolygonOffset:ye,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),k!==t&&(e.activeTexture(t),k=t)},bindTexture:function(t,n,r){r===void 0&&(r=k===null?e.TEXTURE0+te-1:k);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(k!==r&&(e.activeTexture(r),k=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ie[k];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}},scissor:function(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))},viewport:function(t){A.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),A.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},k=null,ie={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new F(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),A.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function mv(s,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new j,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):ce(`canvas`)}function E(e,t,n){let r=1,i=lt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),pe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&pe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(e){s.generateMipmap(e)}function te(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(e,t,n,r,i,a=!1){if(e!==null){if(s[e]!==void 0)return s[e];pe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=c.get(`EXT_texture_norm16`))||pe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===s.RED&&(n===s.FLOAT&&(l=s.R32F),n===s.HALF_FLOAT&&(l=s.R16F),n===s.UNSIGNED_BYTE&&(l=s.R8),n===s.UNSIGNED_SHORT&&o&&(l=o.R16_EXT),n===s.SHORT&&o&&(l=o.R16_SNORM_EXT)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.R8UI),n===s.UNSIGNED_SHORT&&(l=s.R16UI),n===s.UNSIGNED_INT&&(l=s.R32UI),n===s.BYTE&&(l=s.R8I),n===s.SHORT&&(l=s.R16I),n===s.INT&&(l=s.R32I)),t===s.RG&&(n===s.FLOAT&&(l=s.RG32F),n===s.HALF_FLOAT&&(l=s.RG16F),n===s.UNSIGNED_BYTE&&(l=s.RG8),n===s.UNSIGNED_SHORT&&o&&(l=o.RG16_EXT),n===s.SHORT&&o&&(l=o.RG16_SNORM_EXT)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RG8UI),n===s.UNSIGNED_SHORT&&(l=s.RG16UI),n===s.UNSIGNED_INT&&(l=s.RG32UI),n===s.BYTE&&(l=s.RG8I),n===s.SHORT&&(l=s.RG16I),n===s.INT&&(l=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGB8UI),n===s.UNSIGNED_SHORT&&(l=s.RGB16UI),n===s.UNSIGNED_INT&&(l=s.RGB32UI),n===s.BYTE&&(l=s.RGB8I),n===s.SHORT&&(l=s.RGB16I),n===s.INT&&(l=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(l=s.RGBA16UI),n===s.UNSIGNED_INT&&(l=s.RGBA32UI),n===s.BYTE&&(l=s.RGBA8I),n===s.SHORT&&(l=s.RGBA16I),n===s.INT&&(l=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_SHORT&&o&&(l=o.RGB16_EXT),n===s.SHORT&&o&&(l=o.RGB16_SNORM_EXT),n===s.UNSIGNED_INT_5_9_9_9_REV&&(l=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(l=s.R11F_G11F_B10F)),t===s.RGBA){let e=a?re:ft.getTransfer(i);n===s.FLOAT&&(l=s.RGBA32F),n===s.HALF_FLOAT&&(l=s.RGBA16F),n===s.UNSIGNED_BYTE&&(l=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT&&o&&(l=o.RGBA16_EXT),n===s.SHORT&&o&&(l=o.RGBA16_SNORM_EXT),n===s.UNSIGNED_SHORT_4_4_4_4&&(l=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(l=s.RGB5_A1)}return(l===s.R16F||l===s.R32F||l===s.RG16F||l===s.RG32F||l===s.RGBA16F||l===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function ne(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,pe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function k(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function ae(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function oe(e){A(e.target)}function se(e){le(e.target)}function A(e){e.removeEventListener(`dispose`,oe),ae(e),ue(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function le(e){e.removeEventListener(`dispose`,se),ae(e),fe(e)}function ue(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&de(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function de(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],p.memory.textures--}function fe(e){let t=u.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&A(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=u.get(r[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),p.memory.textures--),u.remove(r[e])}u.remove(e)}let ge=0;function _e(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ve(e,t){let n=u.get(e);if(e.isVideoTexture&&function(e){let t=p.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)pe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)pe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{et(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function ye(e,t){let n=u.get(e);e.version>0&&n.__version!==e.version?tt(n,e,t):l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let be={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},xe={[r]:s.NEAREST,[i]:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},Se={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Ce(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&he(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),s.texParameteri(e,s.TEXTURE_WRAP_S,be[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,be[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,be[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,xe[n]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,xe[a]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,Se[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,oe),ie(t));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=_e(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&de(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Te(r.start,t.width,4),c=Te(n.start,t.width,4);r.start<=o+1&&s===c&&Te(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(s.UNPACK_ROW_LENGTH),c=l.getParameter(s.UNPACK_SKIP_PIXELS),u=l.getParameter(s.UNPACK_SKIP_ROWS);l.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;l.pixelStorei(s.UNPACK_SKIP_PIXELS,u),l.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(s.UNPACK_ROW_LENGTH,o),l.pixelStorei(s.UNPACK_SKIP_PIXELS,c),l.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function et(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=we(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){if(l.activeTexture(s.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=ft.getPrimaries(ft.workingColorSpace),n=t.colorSpace===``?null:ft.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment);let c=E(t.image,!1,d.maxTextureSize);c=ct(t,c);let u=f.convert(t.format,t.colorSpace),p=f.convert(t.type),m=O(t.internalFormat,u,p,t.normalized,t.colorSpace,t.isVideoTexture);Ce(r,t);let h,g=t.mipmaps,v=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=k(t,c);if(t.isDepthTexture)m=ne(t.format===_,t.type),b&&(v?l.texStorage2D(s.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(t.isDataTexture){if(g.length>0){v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data);t.generateMipmaps=!1}else v?(b&&l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height),x&&Ee(t,c,u,p)):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){v&&b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(u!==null){if(v){if(x){if(t.layerUpdates.size>0){let n=_m(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,u,t)}}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,h.data,0,0)}else pe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,u,p,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data):u===null?pe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(v){if(b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(t.layerUpdates.size>0){let e=_m(c.width,c.height,t.format,t.type);for(let n of t.layerUpdates){let t=c.data.subarray(n*e/c.data.BYTES_PER_ELEMENT,(n+1)*e/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,c.width,c.height,1,u,p,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(t.isData3DTexture)v?(b&&l.texStorage3D(s.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(s.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(t.isFramebufferTexture){if(b){if(v)l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height);else{let e=c.width,t=c.height;for(let n=0;n<S;n++)l.texImage2D(s.TEXTURE_2D,n,m,e,t,0,u,p,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof s.texElementSubImage2D==`function`){let n=s.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==n){n.appendChild(c),y.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(b||e.__width!==i||e.__height!==a)&&(l.texImage2D(s.TEXTURE_2D,0,s.RGBA8,i,a,0,s.RGBA,s.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,c,{width:i,height:a}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&b){let e=lt(g[0]);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,u,p,h):l.texImage2D(s.TEXTURE_2D,e,m,u,p,h);t.generateMipmaps=!1}else if(v){if(b){let e=lt(c);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}x&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(s.TEXTURE_2D,0,m,u,p,c);D(t)&&t.mipmapsAutoUpdate===!0&&ee(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function tt(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=ft.getPrimaries(ft.workingColorSpace),o=t.colorSpace===``?null:ft.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=ct(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),v=f.convert(t.type),y=O(t.internalFormat,g,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=k(t,h),w;if(Ce(s.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=ne(t.format===_,t.type),x){if(b)l.texStorage2D(s.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,g,v,null)}}else if(u){b&&x&&l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,v,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,g,v,r.data):g===null?pe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=lt(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,v,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,g,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,v,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,g,v,n.data)}}else{b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,v,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,g,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,v,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,g,v,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&ee(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function nt(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=O(n.internalFormat,o,c,n.normalized,n.colorSpace),p=u.get(t),h=u.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),st(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,h.__webglTexture,0,ot(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,h.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ne(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;st(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(t),a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(t),a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=O(i.internalFormat,a,o,i.normalized,i.colorSpace);st(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(t),c,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(t),c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function it(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=u.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ye(t.depthTexture,0):ve(t.depthTexture,0);let o=i.__webglTexture,c=ot(t),d=r?s.TEXTURE_CUBE_MAP_POSITIVE_X+n:s.TEXTURE_2D,f=t.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)st(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else if(t.depthTexture.format===1027)st(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function at(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)it(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?it(t.__webglFramebuffer[0],e,0):it(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),rt(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),rt(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}l.bindFramebuffer(s.FRAMEBUFFER,null)}let M=[];function ot(e){return Math.min(d.maxSamples,e.samples)}function st(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ct(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ft.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&pe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):me(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=ge;return e>=d.maxTextures&&pe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),ge+=1,e},this.resetTextureUnits=function(){ge=0},this.getTextureUnits=function(){return ge},this.setTextureUnits=function(e){ge=e},this.setTexture2D=ve,this.setTexture2DArray=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?et(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?et(n,e,t):l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)},this.setTextureCube=ye,this.rebindTextures=function(e,t,n){let r=u.get(e);t!==void 0&&nt(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&at(e)},this.setupRenderTarget=function(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,se),ie(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),p.memory.textures++)}if(e.samples>0&&st(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=O(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=ot(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)nt(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else nt(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?ee(s.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),Ce(o,r),nt(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),D(r)&&ee(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),Ce(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)nt(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else nt(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);D(t)?ee(i):t.mipmaps.length>0&&s.texParameteri(i,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}e.depthBuffer&&at(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),ee(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(st(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),h===!0&&(M.length=0,M.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&M.push(a),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,M))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&h){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=st,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?le(t):A(t))}S.clear(),y.clear()}}function hv(e,t){return{convert:function(n,r=``){let i,a=ft.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,vv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tf({vertexShader:gv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new md(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yv=class extends ve{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new vv,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],ee=new j,te=null,O=null,ne=new Sp;ne.viewport=new St;let re=new Sp;re.viewport=new St;let k=[ne,re],ie=new nm,ae=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new ar,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new ar,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new ar,E[e]=t),t.getHandSpace()};function se(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function A(){r.removeEventListener(`select`,se),r.removeEventListener(`selectstart`,se),r.removeEventListener(`selectend`,se),r.removeEventListener(`squeeze`,se),r.removeEventListener(`squeezestart`,se),r.removeEventListener(`squeezeend`,se),r.removeEventListener(`end`,A),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ae=null,oe=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,p=null,f=null,r=null,T=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(ee.width,ee.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&pe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&pe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?v:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,se),r.addEventListener(`selectstart`,se),r.addEventListener(`selectend`,se),r.addEventListener(`squeeze`,se),r.addEventListener(`squeezestart`,se),r.addEventListener(`squeezeend`,se),r.addEventListener(`end`,A),r.addEventListener(`inputsourceschange`,ce),C.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(ee),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?_:g,a=C.stencil?m:l);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new Ct(p.textureWidth,p.textureHeight,{format:h,type:s,depthTexture:new vc(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new Ct(v.framebufferWidth,v.framebufferHeight,{format:h,type:s,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),ie.near=re.near=ne.near=t,ie.far=re.far=ne.far=n,(ae!==ie.near||oe!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),ae=ie.near,oe=ie.far),ie.layers.mask=e.layers.mask|6,ne.layers.mask=ie.layers.mask&-5,re.layers.mask=ie.layers.mask&-3;let i=e.parent,a=ie.cameras;le(ie,i);for(let e=0;e<a.length;e++)le(a[e],i);ie.projectionMatrix.copy(ne.projectionMatrix),ie.projectionMatrixInverse.copy(ne.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ue(e,ie,i)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Se*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(p!==null||v!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(ie)},this.getCameraTexture=function(e){return S[e]};let de=null,fe=new ym;fe.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==ie.cameras.length&&(ie.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=k[n];o===void 0&&(o=new Sp,o.layers.enable(n),o.viewport=new St,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(ie.matrix.copy(o.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),i===!0&&ie.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new bc,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},bv=new Et,xv=new ct;xv.set(-1,0,0,0,1,0,0,0,1);function Sv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Cv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?pe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):pe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tv=null;function Ev(){return Tv===null&&(Tv=new ss(wv,16,16,b,d),Tv.name=`DFG_LUT`,Tv.minFilter=a,Tv.magFilter=a,Tv.wrapS=t,Tv.wrapT=t,Tv.generateMipmaps=!1,Tv.needsUpdate=!0),Tv}var ey=class{constructor(e={}){let{canvas:t=le(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:b=!1,outputBufferType:C=s}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=a;let T=C,E=new Set([S,x,y]),D=new Set([s,l,c,m,f,p]),ee=new Uint32Array(4),te=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},re=null,k=null,ie=[],ae=[],se=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,ce=!1,ue=null,fe=null,he=null,_e=null;this._outputColorSpace=O;let ve=0,ye=0,be=null,xe=-1,Se=null,Ce=new St,we=new St,Te=null,Ee=new F(0),et=0,tt=t.width,nt=t.height,rt=1,it=null,j=null,at=new St(0,0,tt,nt),ot=new St(0,0,tt,nt),st=!1,ct=new bs,lt=new Ss,ut=!1,dt=!1,pt=new Et,mt=new M,ht=new St,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function vt(){return be===null?rt:1}let N=n;function yt(e,n){return t.getContext(e,n)}let bt,xt,P,wt,Tt,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn;try{let e={alpha:!0,depth:r,stencil:i,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xn,!1),t.addEventListener(`webglcontextrestored`,Sn,!1),t.addEventListener(`webglcontextcreationerror`,Cn,!1),N===null){let t=`webgl2`;if((N=yt(t,e))===null)throw yt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yn()}catch(e){throw t.removeEventListener(`webglcontextlost`,xn,!1),t.removeEventListener(`webglcontextrestored`,Sn,!1),t.removeEventListener(`webglcontextcreationerror`,Cn,!1),me(`WebGLRenderer: `+e.message),e}function yn(){bt=new tg(N),bt.init(),gn=new hv(N,bt),xt=new ph(N,bt,e,gn),P=new pv(N,bt),xt.reversedDepthBuffer&&b&&P.buffers.depth.setReversed(!0),fe=N.createFramebuffer(),he=N.createFramebuffer(),_e=N.createFramebuffer(),wt=new ig(N),Tt=new b0,en=new mv(N,bt,P,Tt,xt,gn,wt),tn=new eg(A),nn=new bm(N),_n=new dh(N,nn),rn=new ng(N,nn,wt,_n),an=new og(N,rn,nn,_n,wt),pn=new ag(N,xt,en),un=new mh(Tt),on=new y0(A,tn,bt,xt,_n,un),sn=new Sv(A,Tt),cn=new w0,ln=new iv(bt),fn=new uh(A,tn,P,an,w,h),dn=new fv(A,an,xt),vn=new Cv(N,wt,xt,P),mn=new fh(N,bt,wt),hn=new rg(N,bt,wt),wt.programs=on.programs,A.capabilities=xt,A.extensions=bt,A.properties=Tt,A.renderLists=cn,A.shadowMap=dn,A.state=P,A.info=wt}T!==1009&&(se=new cg(T,t.width,t.height,u,r,i));let bn=new yv(A,N);this.xr=bn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=bt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=bt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(e){e!==void 0&&e!==rt&&(rt=e,this.setSize(tt,nt,!1))},this.getSize=function(e){return e.set(tt,nt)},this.setSize=function(e,n,r=!0){bn.isPresenting?pe(`WebGLRenderer: Can't change size while VR device is presenting.`):(tt=e,nt=n,t.width=Math.floor(e*rt),t.height=Math.floor(n*rt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(tt*rt,nt*rt).floor()},this.setDrawingBufferSize=function(e,n,r){tt=e,nt=n,rt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)me(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){pe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}se.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(Ce)},this.getViewport=function(e){return e.copy(at)},this.setViewport=function(e,t,n,r){e.isVector4?at.set(e.x,e.y,e.z,e.w):at.set(e,t,n,r),P.viewport(Ce.copy(at).multiplyScalar(vt()).round())},this.getScissor=function(e){return e.copy(ot)},this.setScissor=function(e,t,n,r){e.isVector4?ot.set(e.x,e.y,e.z,e.w):ot.set(e,t,n,r),P.scissor(we.copy(ot).multiplyScalar(vt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(e){P.setScissorTest(st=e)},this.setOpaqueSort=function(e){it=e},this.setTransparentSort=function(e){j=e},this.getClearColor=function(e){return e.copy(fn.getClearColor())},this.setClearColor=function(){fn.setClearColor(...arguments)},this.getClearAlpha=function(){return fn.getClearAlpha()},this.setClearAlpha=function(){fn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(be!==null){let t=be.texture.format;e=E.has(t)}if(e){let e=be.texture.type,t=D.has(e),n=fn.getClearColor(),r=fn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,N.clearBufferuiv(N.COLOR,0,ee)):(te[0]=i,te[1]=a,te[2]=o,te[3]=r,N.clearBufferiv(N.COLOR,0,te))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ue=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xn,!1),t.removeEventListener(`webglcontextrestored`,Sn,!1),t.removeEventListener(`webglcontextcreationerror`,Cn,!1),se!==null&&se.dispose(),fn.dispose(),cn.dispose(),ln.dispose(),en.dispose(),Tt.dispose(),tn.dispose(),an.dispose(),rn.dispose(),_n.dispose(),vn.dispose(),on.dispose(),bn.dispose(),bn.removeEventListener(`sessionstart`,er),bn.removeEventListener(`sessionend`,tr),nr.stop()};function xn(e){e.preventDefault(),de(`WebGLRenderer: Context Lost.`),ce=!0}function Sn(){de(`WebGLRenderer: Context Restored.`),ce=!1;let e=wt.autoReset,t=dn.enabled,n=dn.autoUpdate,r=dn.needsUpdate,i=dn.type;yn(),wt.autoReset=e,dn.enabled=t,dn.autoUpdate=n,dn.needsUpdate=r,dn.type=i}function Cn(e){me(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wn(e){let t=e.target;t.removeEventListener(`dispose`,wn),function(e){(function(e){let t=Tt.get(e).programs;t!==void 0&&(t.forEach(function(e){on.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&on.releaseShaderCache(e)})(e),Tt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=gt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pr(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_n.setup(i,r,s,n,c);let h,g=mn;if(c!==null&&(h=nn.get(c),(g=hn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*vt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*vt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(bt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nn.get(c).bytesPerElement:1,o=Tt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tn(e,t,n,r){ue!==null&&e.isNodeMaterial&&ue.setObject(r,e),ut===!0&&un.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lr(e,t,r),e.side=0,e.needsUpdate=!0,lr(e,t,r),e.side=2):lr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ue!==null&&ue.renderStart(e,t,n),k=ln.get(n),k.init(t),ae.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ue!==null&&ue.updateLights(k.state.lightsArray),dt=this.localClippingEnabled,(ut=un.init(this.clippingPlanes,dt))===!0&&un.setGlobalState(this.clippingPlanes,t),ue!==null&&dn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tn(o,n,t,e),r.add(o)}else Tn(i,n,t,e),r.add(i)}}),k=ae.pop(),ue!==null&&ue.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Tt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}bt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let En=null;function er(){nr.stop()}function tr(){nr.start()}let nr=new ym;nr.setAnimationLoop(function(e){En&&En(e)}),typeof self<`u`&&nr.setContext(self),this.setAnimationLoop=function(e){En=e,bn.setAnimationLoop(e),e===null?nr.stop():nr.start()},bn.addEventListener(`sessionstart`,er),bn.addEventListener(`sessionend`,tr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){me(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ce===!0)return;ue!==null&&ue.renderStart(e,t);let n=bn.enabled===!0&&bn.isPresenting===!0,r=se!==null&&(be===null||n)&&se.begin(A,be);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bn.enabled===!0&&bn.isPresenting===!0&&(se===null||se.isCompositing()===!1)&&(bn.cameraAutoUpdate===!0&&bn.updateCamera(t),t=bn.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,be),k=ln.get(e,ae.length),k.init(t),k.state.textureUnits=en.getTextureUnits(),ae.push(k),pt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?lt.setFromArrayCamera(t):ct.setFromProjectionMatrix(pt,oe,t.reversedDepth),dt=this.localClippingEnabled,ut=un.init(this.clippingPlanes,dt),re=cn.get(e,ie.length),re.init(),ie.push(re),this.info.render.frame++,bn.enabled===!0&&bn.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&rr(e,t,-1/0,A.sortObjects)}rr(e,t,0,A.sortObjects),re.finish(),ue!==null&&ue.updateLights(k.state.lightsArray),A.sortObjects===!0&&re.sort(it,j),(_t=bn.enabled===!1||bn.isPresenting===!1||bn.hasDepthSensing()===!1)&&fn.addToRenderList(re,e),this.info.autoReset===!0&&this.info.reset(),ut===!0&&un.beginShadows();let i=k.state.shadowsArray;if(dn.render(i,e,t),ut===!0&&un.endShadows(),(r&&se.hasRenderPass())===!1){let n=re.opaque,r=re.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ar(n,r,e,i[t]);_t&&fn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ir(re,e,n,n.viewport)}}else r.length>0&&ar(n,r,e,t),_t&&fn.render(e),ir(re,e,t)}be!==null&&ye===0&&(en.updateMultisampleRenderTarget(be),en.updateRenderTargetMipmap(be)),r&&se.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),_n.resetDefaultState(),xe=-1,Se=null,ae.pop(),ae.length>0?(k=ae[ae.length-1],en.setTextureUnits(k.state.textureUnits),ut===!0&&un.setGlobalState(A.clippingPlanes,k.state.camera)):k=null,ie.pop(),re=ie.length>0?ie[ie.length-1]:null,ue!==null&&ue.renderEnd()};function rr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?lt:ct;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ht.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pt);let i=an.update(e),a=e.material;a.visible&&re.push(e,i,a,n,ht.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?lt:ct;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=an.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ht.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ht.copy(e.boundingSphere.center)),ht.applyMatrix4(e.matrixWorld).applyMatrix4(pt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&re.push(e,i,c,n,ht.z,s,t)}}else a.visible&&re.push(e,i,a,n,ht.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rr(i[e],t,n,r)}function ir(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ut===!0&&un.setGlobalState(A.clippingPlanes,n),r&&P.viewport(Ce.copy(r)),i.length>0&&or(i,t,n),a.length>0&&or(a,t,n),o.length>0&&or(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function ar(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=bt.has(`EXT_color_buffer_half_float`)||bt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Ct(1,1,{generateMipmaps:!0,type:e?d:s,minFilter:o,samples:Math.max(4,xt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],c=r.viewport||Ce;a.setSize(c.z*A.transmissionResolutionScale,c.w*A.transmissionResolutionScale);let l=A.getRenderTarget(),u=A.getActiveCubeFace(),f=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(Ee),(et=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),_t&&fn.render(n);let p=A.toneMapping;A.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ut===!0&&un.setGlobalState(A.clippingPlanes,r),or(e,n,r),en.updateMultisampleRenderTarget(a),en.updateRenderTargetMipmap(a),bt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(en.updateMultisampleRenderTarget(a),en.updateRenderTargetMipmap(a))}A.setRenderTarget(l,u,f),A.setClearColor(Ee,et),m!==void 0&&(r.viewport=m),A.toneMapping=p}function or(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sr(o,t,n,s,l,c)}}function sr(e,t,n,r,i,a){ue!==null&&i.isNodeMaterial&&ue.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function cr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lr(e,t,n){t.isScene!==!0&&(t=gt);let r=Tt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=on.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=on.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fr(e,s),d}else s.uniforms=on.getUniforms(e),ue!==null&&e.isNodeMaterial&&ue.build(e,n,s),e.onBeforeCompile(s,A),d=on.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=un.uniform),fr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cr(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ur(e,t,n,r,i){let a=Tt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fr(e,t){let n=Tt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pr(e,t,n,r,i){t.isScene!==!0&&(t=gt),en.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=be===null?A.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ft.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Tt.get(r),y=k.state.lights;if(ut===!0&&(dt===!0||e!==Se)){let t=e===Se&&r.id===xe;un.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==un.numPlanes||v.numIntersection!==un.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cr(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ur(r,t,i,s,h):lr(r,t,i),ue&&r.isNodeMaterial&&ue.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(P.useProgram(S.program)&&(T=w=C=!0),r.id!==xe&&(xe=r.id,w=!0),C||Se!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,mt.setFromMatrixPosition(e.matrixWorld)),xt.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),Se!==e&&(Se=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,en),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,en),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,en),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,en)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,en))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,en),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,en),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,en));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Ev()),w){if(E.setValue(N,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&mr(D,T),a&&r.fog===!0&&sn.refreshFogUniforms(D,a),sn.refreshMaterialUniforms(D,r,rt,nt,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ne,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}_1.upload(N,dr(v),D,en)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_1.upload(N,dr(v),D,en),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vn.update(n,S),vn.bind(n,S)}}return S}function mr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ve},this.getActiveMipmapLevel=function(){return ye},this.getRenderTarget=function(){return be},this.setRenderTargetTextures=function(e,t,n){let r=Tt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Tt.get(e.texture).__webglTexture=t,Tt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Tt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){be=e,ve=t,ye=n;let r=null,i=!1,a=!1;if(e){let o=Tt.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),Ce.copy(e.viewport),we.copy(e.scissor),Te=e.scissorTest,P.viewport(Ce),P.scissor(we),P.setScissorTest(Te),xe=-1;return}if(o.__webglFramebuffer===void 0)en.setupRenderTarget(e);else if(o.__hasExternalTextures)en.rebindTextures(e,Tt.get(e.texture).__webglTexture,Tt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Tt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);en.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Tt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&en.useMultisampledRTT(e)===!1?Tt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,Ce.copy(e.viewport),we.copy(e.scissor),Te=e.scissorTest}else Ce.copy(at).multiplyScalar(rt).round(),we.copy(ot).multiplyScalar(rt).round(),Te=st;if(n!==0&&(r=fe),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(Ce),P.scissor(we),P.setScissorTest(Te),i){let r=Tt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Tt.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Tt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}xe=-1};function hr(e){let t=Tt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xt.textureFormatReadable(e.format),t.__typeReadable=xt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=hr(o);if(u.__formatReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,gn.convert(c),gn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=hr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,gn.convert(u),gn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ge(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;en.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gn.convert(t.format),_=gn.convert(t.type),v;t.isData3DTexture?(en.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(en.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(en.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Tt.get(e),r=Tt.get(t),h=Tt.get(n.__renderTarget),g=Tt.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Tt.has(e)){let n=Tt.get(e),r=Tt.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,he),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,_e);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){Tt.get(e).__webglFramebuffer===void 0&&en.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?en.setTextureCube(e,0):e.isData3DTexture?en.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?en.setTexture2DArray(e,0):en.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ve=0,ye=0,be=null,P.reset(),_n.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}},ty=[{name:`Çayır`,color:`#8fce5a`},{name:`Çöl`,color:`#f2bd62`},{name:`Bataklık`,color:`#58a89a`},{name:`Buzul`,color:`#a9dcf5`},{name:`Kızıl Orman`,color:`#ee8a45`,heal:1,gift:`Kızıl Orman’da her tur 1 can iyileşir.`},{name:`Kül Vadisi`,color:`#ff7a3c`,atk:1,gift:`Kül Vadisi’nde +1 saldırı alır.`}],ny=(e,t)=>e===6?[0,1,4,5,2,3][t]:t,ry={gece:{n:1,color:`#a08bff`},nobet:{n:2,color:`#ff6a3a`},cs2:{n:3,color:`#ffc83d`},uyku:{n:4,color:`#5ab8ff`}},iy=[{id:`arhan`,photo:`friends/arhan.webp`,frame:.72,name:`Arhan`,title:`Çelik Beden`,color:`#ff8a1f`,joke:`BAAASSS ULAN BAASS!`,biome:0,cost:6,atk:4,hp:7,look:{skin:`#b97a50`,shirt:`#b97a50`,hair:`band`,hairColor:`#e8283c`,eye:`#ffb03a`,mood:`grin`,coat:`none`,trim:`#e8283c`,pants:`#2a2230`,glove:`#e8283c`,prop:`barbell`,build:1.32},power:{kind:`skill`,act:`pump`,amount:1,cost:2,name:`Protein Tozu`,text:`Protein tozunu tek seferde diker, kalıcı +1 saldırı kazanır.`},trait:`Bir kartı devirince de +1 alır. Hasan’la aynı yoldaysa ikisi de 1 az hasar alır.`,rage:1,bond:`hasan`},{id:`hasan`,photo:`friends/hasan.webp`,frame:.86,name:`Hasan`,title:`Kitapta mı Pastaymış`,color:`#ff5fb0`,joke:`İlk sınavı 48. Hocaya da aynı espriyi yaptı.`,biome:0,cost:4,atk:2,hp:5,look:{skin:`#f0c4a4`,shirt:`#4a1734`,hair:`swept`,hairColor:`#331a20`,eye:`#ff7ac8`,mood:`grin`,coat:`jacket`,coatColor:`#b83a7c`,trim:`#ffd23d`,prop:`cake`},power:{kind:`stand`,act:`barrage`,amount:4,turns:2,cost:3,name:`Arhan`,as:`arhan`,text:`LoL RP’si karşılığında Arhan’ı çağırır. Arhan 4 hasarlık yumruk atar, artanı arkaya geçer.`,color:`#ff9d2e`},trait:`İlk ölümünde sınıfta kalır, eline döner. Arhan’la aynı yoldaysa ikisi de 1 az hasar alır.`,repeats:!0,bond:`arhan`},{id:`emre`,photo:`friends/emre.webp`,frame:.86,name:`Emre`,title:`Alkolün Hükümdarı`,color:`#8f6bff`,joke:`Haftaya sınavı var ama hâlâ dışarıda ayyaş ayyaş geziyor.`,biome:3,cost:4,atk:2,hp:7,look:{skin:`#f0cdb0`,shirt:`#15102a`,hair:`curtain`,hairColor:`#2a1d5c`,eye:`#a98bff`,mood:`smirk`,coat:`long`,coatColor:`#2b2160`,trim:`#a98bff`,prop:`bottle`},power:{kind:`domain`,style:`gece`,scope:`map`,turns:2,cost:4,name:`Bitmeyen Gece`,text:`Gözünü açamayacak kadar içer, şafak sökene kadar sokakta millete saldırır. Kartların +1, rakibinkiler −1 saldırı.`,allyAtk:1,foeAtk:-1},trait:`Eray’la aynı yolda kavga eder: +2 saldırı, her tur −1 can.`,rival:`eray`,brawl:1},{id:`eray`,photo:`friends/eray.webp`,frame:.86,name:`Eray`,title:`Nöbetçi Amiri`,color:`#dcc383`,joke:`Nöbet listesini o yazar. Kendi adı hiç çıkmaz.`,biome:2,cost:4,atk:2,hp:6,look:{skin:`#e3ac84`,shirt:`#2f3a22`,hair:`beret`,hairColor:`#7a1a24`,eye:`#ffb03a`,mood:`flat`,coat:`jacket`,coatColor:`#4f5e34`,trim:`#c9a552`,pants:`#3a4628`,prop:`clipboard`,build:1.1},power:{kind:`domain`,style:`nobet`,scope:`map`,turns:2,cost:5,name:`Gece İçtiması`,text:`Nöbet listesine bütün rakip takımı yazar, kendini yine yazmaz. Yazılanlar her turunun sonunda 2 hasar alır.`,pulse:2},trait:`Emre’yle aynı yolda kavga eder: +2 saldırı, her tur −1 can.`,rival:`emre`,brawl:1},{id:`serhat`,photo:`friends/serhat.webp`,frame:.86,name:`Serhat`,title:`Counter Strike Fedaisi`,color:`#ffc21a`,joke:`CS2 için YKS’yi silen adam.`,biome:1,cost:3,atk:4,hp:3,look:{skin:`#d49a70`,shirt:`#2a2f22`,hair:`hood`,hairColor:`#4d5a34`,eye:`#ffd23d`,mood:`grin`,coat:`jacket`,coatColor:`#4d5a34`,trim:`#ffc21a`,prop:`crate`},power:{kind:`domain`,style:`cs2`,scope:`lane`,turns:3,cost:2,name:`Kafadan Vuruş`,text:`İnternet kafede daha güçlü monitöre geçer, artık headshot atar. Buradaki kartların yarı ihtimalle 2x hasar vurur.`,gamble:!0},trait:`Öndeyken kime vuracağını seçer. Arda Baz’la aynı yolda +2 saldırı.`,aims:!0,rival:`ardabaz`,feud:`CS mi, LoL mü?`},{id:`kubilay`,photo:`friends/kubilay.webp`,frame:1,name:`Kubilay`,title:`Yapışkan Fırlatıcı`,color:`#4aa8ff`,joke:`Kadınlardan korkuyor.`,biome:2,cost:3,atk:1,hp:7,look:{skin:`#f3d5ba`,shirt:`#1b2550`,hair:`curtain`,hairColor:`#16204a`,eye:`#7fd0ff`,mood:`flat`,coat:`cape`,coatColor:`#2f56a8`,trim:`#dfeaff`,sleeve:`#1b2550`,prop:`phone`},power:{kind:`domain`,style:`uyku`,scope:`lane`,turns:2,cost:3,name:`Derin Uyku`,text:`Discord’da kamera açıp uyur. Bu koridordaki rakip kartlar da dalıp gider, saldıramaz.`,sleep:!0},trait:`Her vuruştan 1 az hasar alır.`,armor:1},{id:`emir`,away:!0,name:`Emir`,title:`Kadın Mühendisi`,color:`#ffd93d`,joke:`Her devreyi çözer, bir kadınla iki cümle kuramaz.`,biome:3,cost:4,atk:2,hp:5,look:{skin:`#ecc09a`,shirt:`#2a1c14`,hair:`swept`,hairColor:`#3a2616`,eye:`#ffe14d`,mood:`smirk`,coat:`long`,coatColor:`#f1ead8`,trim:`#d9a520`,prop:`plug`},power:{kind:`stand`,act:`charge`,amount:3,turns:2,cost:1,name:`Jeneratör`,text:`Sana hemen 3 enerji verir.`,color:`#ffe14d`,crest:`bolt`}},{id:`ardabaz`,photo:`friends/ardabaz.webp`,frame:.86,name:`Arda Baz`,title:`LoL Canavarı`,color:`#6fd14a`,joke:`LoL’e laf ettirmez. Akif’le kavgası hiç bitmez.`,biome:0,cost:3,atk:1,hp:6,look:{skin:`#d8a478`,shirt:`#2c3a16`,hair:`fedora`,hairColor:`#b98a3c`,eye:`#c8f24a`,mood:`flat`,coat:`jacket`,coatColor:`#4c6a1e`,trim:`#ffd34d`,prop:`scythe`},power:{kind:`stand`,act:`guard`,amount:4,turns:2,cost:2,name:`Nexus Savunması`,text:`Bayıla bayıla LoL oynar, lose streak’e girer. Buradaki kartlarına 4 kalkan verir.`,color:`#7dff6a`},trait:`Akif ya da Serhat’la aynı yolda laf atışır: +2 saldırı. Samet’le aynı yolda ikisi de 1 az hasar alır.`,rival:[`akif`,`serhat`],bond:`samet`},{id:`samet`,photo:`friends/samet.webp`,frame:.9,name:`Samet`,title:`Yemeksepeti Canavarı`,color:`#a6d62e`,joke:`Hunharca yemek yer.`,biome:2,cost:1,atk:1,hp:3,look:{skin:`#e8b890`,shirt:`#22181a`,hair:`swept`,hairColor:`#5c4424`,eye:`#c8f24a`,mood:`grin`,coat:`jacket`,coatColor:`#5a7a1e`,trim:`#ff7a2e`,prop:`fork`,build:.86},power:{kind:`skill`,act:`drain`,amount:1,cost:1,name:`Bir Tane Alayım`,text:`Karnı acıkır, gözünü rakibin enerjisine diker. Rakip sonraki turuna 1 enerji eksik başlar.`},trait:`Tur başında 1 can iyileşir. Arda Baz’la aynı yolda ikisi de 1 az hasar alır.`,regen:1,bond:`ardabaz`},{id:`cekmen`,photo:`friends/cekmen.webp`,frame:.86,name:`Çekmen`,title:`Kumarbaz`,color:`#ff7a2e`,joke:`Yazın kazandığını kışın kumarda yer.`,biome:1,cost:2,atk:2,hp:3,look:{skin:`#c98d62`,shirt:`#f6f3fb`,hair:`flame`,hairColor:`#2a1a12`,eye:`#ff9a4d`,mood:`smirk`,coat:`jacket`,coatColor:`#1c1826`,trim:`#ff7a2e`,prop:`tray`},power:{kind:`skill`,act:`coupon`,amount:2,cost:1,name:`Kumar`,text:`Tüm mal varlığını yasadışı kumar sitelerine yatırır. Yarı ihtimalle 2 kart çeker, yatarsa 1 can kaybedersin.`},trait:`Tur başı yarı ihtimalle +1 enerji.`,wage:.5},{id:`akif`,photo:`friends/akif.webp`,frame:.86,name:`Akif`,title:`Namussuz Satıcı`,color:`#9fb4d8`,joke:`5 dakika uğrar. Alman arkadaşları yazınca uçarak onların yanına gider.`,biome:3,cost:4,atk:5,hp:9,look:{skin:`#e2ab84`,shirt:`#1b2233`,hair:`band`,hairColor:`#ffce1f`,eye:`#cfe2ff`,mood:`grin`,coat:`jacket`,coatColor:`#3a4660`,trim:`#ffce1f`,prop:`banner`,build:1.42},trait:`Akif’in canı sıkılır: yarı ihtimalle satış koyar, o tur saldırmaz. Arda Baz’la aynı yoldaysa +2 saldırı.`,flaky:.5,rival:`ardabaz`},{id:`durukan`,photo:`friends/durukan.webp`,frame:.86,name:`Durukan`,title:`Kalın Ses`,color:`#ff4a4a`,joke:`Kız arayınca sesi iki oktav iner.`,biome:1,cost:4,atk:3,hp:5,look:{skin:`#dfae88`,shirt:`#17151c`,hair:`swept`,hairColor:`#2e211a`,eye:`#ff6a5a`,mood:`flat`,coat:`none`,trim:`#ff4a4a`,prop:`phone`,build:1.3},power:{kind:`skill`,act:`roar`,amount:2,cost:4,name:`Ses Kasma`,text:`Sesini kasıp en kalın tonuyla konuşur. Rakibin bütün kartları 2 hasar alır.`}}],ay=iy.filter(e=>!e.away),oy=[{id:`kopya`,type:`event`,act:`draw`,amount:2,cost:2,color:`#ffd93d`,name:`Sınav Kopyası`,title:`Hasan'ın Son Umudu`,text:`2 kart çekersin.`,joke:`Kopyayla girdi, yine 48 aldı. Yanlış dersin kopyasıymış.`},{id:`durum`,type:`event`,act:`heal`,amount:3,cost:2,color:`#ff8a3a`,name:`Gece Dürümü`,title:`Samet'in Gözü Sende`,text:`Bütün kartların 3 can iyileşir.`,joke:`Yarısını Samet yedi.`},{id:`kesinti`,type:`event`,act:`blackout`,draws:1,cost:2,color:`#8a7cff`,name:`Şalter Attı`,title:`Karanlıkta Kaldın`,text:`Rakibin açık bütün alanları kapanır. 1 kart çekersin.`,joke:`Faturayı kim ödeyecekti?`},{id:`siber`,type:`event`,act:`freeze`,cost:3,color:`#4fd6ff`,name:`Siber Saldırı`,title:`Ping 999`,text:`Rakibin kartları 1 tur donar: vuramaz, kayamaz, yetenek kullanamaz. Üst üste donmazlar.`,joke:`LoL gitti, CS2 gitti, Bannerlord gitti.`},{id:`burs`,type:`event`,act:`energy`,amount:2,cost:0,color:`#f2c14e`,name:`KYK Bursu`,title:`Hesaba Yattı`,text:`Bu tur 2 fazla enerjin olur.`,joke:`Sabah yattı, akşama bitti.`},{id:`butunleme`,type:`event`,act:`revive`,cost:1,color:`#ff7a3a`,name:`Bütünleme`,title:`Son Bir Şans`,text:`En son devrilen kartın eline geri döner.`,joke:`Hasan bu kartı her yaz oynuyor.`},{id:`degis`,type:`event`,act:`swap`,draws:1,cost:1,color:`#5fb8ff`,name:`Yer Değiştir`,title:`Hoca Öyle Dedi`,text:`Rakibin iki kartını seç, yer değiştirsinler. 1 kart çekersin.`,joke:`Yan yana oturunca kopya çekiyorlardı.`},{id:`atildi`,type:`event`,act:`kick`,cost:3,color:`#ff5a6a`,name:`Kanaldan At`,title:`Admin Yetkisi`,text:`Rakibin bir kartını seç, eline geri döner.`,joke:`Sebep yazmadılar. Davet linkinin de süresi dolmuş.`},{id:`mikrofon`,type:`event`,act:`mute`,draws:1,cost:2,color:`#c9d2e4`,name:`Mikrofonu Kapat`,title:`Durukan'ın Kâbusu`,text:`Rakibin bir kartını seç: açık alanı kapanır, yeteneğini bir daha kullanamaz. 1 kart çekersin.`,joke:`Beş dakika boşuna konuştu.`},{id:`nitro`,type:`event`,act:`gift`,amount:2,guard:3,cost:2,color:`#ff73e8`,name:`Nitro Hediyesi`,title:`Bedava Dediler`,text:`Bir kartını seç: +2 saldırı ve 3 kalkan kazanır.`,joke:`Linke tıkladı, hesabı çalındı.`},{id:`cs`,type:`place`,atkUp:2,draws:1,cost:2,color:`#ffb52e`,name:`CS Turnuvası`,title:`Dört Kişiyiz, Gel`,text:`Bu yoldaki kartların +2 saldırı kazanır. Kurunca 1 kart çekersin.`,joke:`Akif gelecekti, satış koydu.`},{id:`kafe`,type:`place`,energy:1,draws:1,cost:1,color:`#ff5fd0`,name:`İnternet Kafe`,title:`Serhat'ın İkinci Evi`,text:`Her turuna 1 fazla enerjiyle başlarsın. Kurunca 1 kart çekersin.`,joke:`Süre bitti, Serhat kalkmıyor.`},{id:`ev`,type:`place`,guard:3,draws:1,cost:2,color:`#ffb36b`,name:`Öğrenci Evi`,title:`Arhan ile Hasan'ın Evi`,text:`Tur başında bu yoldaki kartlarının kalkanı 3'e tamamlanır. Kurunca 1 kart çekersin.`,joke:`Dolapta protein tozu ve pasta var.`}];for(let e of oy)e.photo=`destek/${e.id}.webp`;var sy=e=>e.split(`+`)[0],R=Object.fromEntries([...iy,...oy].map(e=>[e.id,e])),cy=[{name:`Gece Nöbeti`,text:`Alan açar, rakibi yavaş yavaş eritir.`,cards:[`emre`,`eray`,`kubilay`,`serhat`,`ardabaz`,`durukan`,`kafe`,`siber`,`durum`,`atildi`]},{name:`LoL Evi`,text:`Dayanıklıdır. Arkadaşlar aynı yolda güçlenir.`,cards:[`hasan`,`arhan`,`ardabaz`,`samet`,`kubilay`,`emre`,`serhat`,`cs`,`nitro`,`ev`]},{name:`Son Param`,text:`Ucuz kartlar, bol kart çekme, biraz kumar.`,cards:[`serhat`,`samet`,`cekmen`,`akif`,`eray`,`hasan`,`durum`,`cs`,`mikrofon`,`kopya`]}],ly=[`front`,`back`],uy=2,dy=1,fy=new Set([...ay,...oy].map(e=>e.id)),py=e=>Array.isArray(e)&&e.length===10&&new Set(e).size===10&&e.every(e=>fy.has(e));function my(e,t){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e}function hy(e=Math.random,t=[cy[0].cards,cy[1].cards],n=[]){let r=n.length>0&&n[0]!==n[1],i=t.length>2?[[],[3],[],[2]]:[[],r?[3]:[2,2,1]],a=t.length>2?30:25,o=(t,r)=>{let o=n[r]??{},s=r%2==1,c=my([,,].fill(t).flat(),e),l=(s?5:4)+(o.hand??0),u=e=>!R[e].type;for(let e=0,t=2-c.slice(0,l).filter(u).length;e<l&&t>0;e++){let n=u(c[e])?-1:c.findIndex((e,t)=>t>=l&&u(e));n>0&&([c[e],c[n]]=[c[n],c[e]],t--)}return{hp:o.hp??a,full:o.full??a,exam:o.exam??0,roar:o.roar??0,atk:o.atk??0,ward:o.ward??0,energy:0,drained:-(o.energy??0),gift:i[r],cards:t,deck:c,fallen:[],open:!0,hand:c.splice(0,l)}},s=Array(t.length>2?6:4).fill(null),c=()=>s.map(()=>({front:null,back:null})),l=t.map(o),u={rng:e,turn:0,active:0,half:0,winner:null,uid:1,maxHp:a,late:r?12:0,seats:l,players:l.slice(0,2),board:[c(),c()],places:[[...s],[...s]],domains:[...s]};return y2(u,0,[]),u}var gy=e=>e.domains.map((e,t)=>t),_y=(e,t)=>+(t>=e.domains.length/2),vy=(e,t,n)=>t.biome===ny(e.domains.length,n),yy=(e,t)=>e.domains[t]?{}:ty[ny(e.domains.length,t)],by=(e,t,n)=>e.seats.length>2?t+2*_y(e,n):t,xy=(e,t)=>e.seats.length<3||_y(e,t)===e.half,Sy=e=>e.active+2*e.half,Cy=e=>Math.ceil(e.turn/e.seats.length),wy=(e,t)=>e.board[t].flatMap(e=>ly.map(t=>e[t]).filter(Boolean)),Ty=(e,t)=>[...wy(e,0),...wy(e,1)].find(e=>e.uid===t),Ey=e=>wy(e,e.active).filter(t=>xy(e,t.lane)),e2=e=>[...new Set(e.domains.filter(Boolean))],t2=(e,t)=>gy(e).filter(n=>e.domains[n]===t);function n2(e,t,n){let r=e.domains[n];return e.places[t][n]&&(!r||r.owner===t)?R[e.places[t][n]]:null}var r2=(e,t)=>e.board.flatMap(e=>ly.map(n=>e[t.lane][n])).find(e=>e&&[R[t.id].rival].flat().includes(sy(e.id)));function i2(e,t){let n=R[t.id],r=e.domains[t.lane],i=n.atk+(vy(e,n,t.lane)&&!r?1:0)+(yy(e,t.lane).atk??0)+(t.stand?2:0)+t.buff+(n2(e,t.owner,t.lane)?.atkUp??0)+e.players[t.owner].atk;return r2(e,t)&&(i+=uy),r&&(i+=(r.owner===t.owner?r.power.allyAtk:r.power.foeAtk)??0),Math.max(0,i)}var a2=(e,t)=>ly.map(n=>e.board[t.owner][t.lane][n]).find(e=>e&&sy(e.id)===R[t.id].bond),o2=(e,t)=>(R[t.id].armor??0)+(a2(e,t)?dy:0),s2=(e,t)=>{let n=a2(e,t),r=r2(e,t);return[...n?[{t:`bond`,uids:[t.uid,n.uid]}]:[],...r?[{t:`feud`,uids:[t.uid,r.uid],text:R[t.id].brawl?`Kavga çıktı!`:[t,r].map(e=>R[e.id].feud).find(Boolean)??`Laf atışması!`}]:[]]},c2=(e,t)=>{let n=e.domains[t.lane];return!!n&&n.owner!==t.owner&&!!n.power.sleep},l2=(e,t)=>wy(e,t).filter(e=>!e.stun&&!e.thawed),u2=(e,t)=>t.stun?`dondu`:c2(e,t)?`uyuyor`:t.fresh?`yeni`:``,d2=(e,t,n)=>e.board[1-t][n].front??e.board[1-t][n].back,f2=(e,t)=>t.aim&&Ty(e,t.aim)||d2(e,t.owner,t.lane);function p2(e,t,n,r){if(e.winner!==null)return;let i=Math.max(0,e.players[t].hp-n);e.seats.forEach((e,n)=>{n%2===t&&(e.hp=i)}),r.push({t:`hero`,p:t,n,hp:e.players[t].hp}),e.players[t].hp===0&&(e.winner=1-t,r.push({t:`win`,p:e.winner}))}function m2(e,t,n,r){n=Math.max(0,n-o2(e,t));let i=Math.min(t.shield,n);if(t.shield-=i,t.hp=Math.max(0,t.hp-(n-i)),r.push({t:`hit`,uid:t.uid,n:n-i,blocked:i,hp:t.hp,shield:t.shield}),t.hp>0)return;e.board[t.owner][t.lane][t.row]=null;let a=e.seats[by(e,t.owner,t.lane)];R[t.id].repeats&&!a.repeated&&a.hand.length<7?(a.repeated=!0,a.hand.push(t.id),r.push({t:`note`,uid:t.uid,text:`Sınıfta kaldı!`})):a.fallen.push(t.id),r.push({t:`death`,uid:t.uid});for(let n of e2(e))n.uid===t.uid&&h2(e,n,r)}function h2(e,t,n){let r=t2(e,t);for(let t of r)e.domains[t]=null;n.push({t:`domainEnd`,uid:t.uid,lanes:r})}function g2(e,t,n){let r=Math.min(R[e.id].hp,e.hp+t);r>e.hp&&n.push({t:`heal`,uid:e.uid,hp:e.hp=r})}var _2=(e,t,n)=>[...e.players[t].hand,...e.players[t].deck,...Ey(e).map(e=>e.id),...e.places[t].filter((t,n)=>xy(e,n)),...e.spent].filter(e=>e===n).length;function v2(e,t,n){let r=e.players[t];r.deck.length||(r.deck=my(r.cards.flatMap(n=>Array(Math.max(0,2-_2(e,t,n))).fill(n)),e.rng),r.fallen=[]);let i=r.deck.pop();if(!i)return;let a=r.hand.length>=7;a||r.hand.push(i),n.push({t:`draw`,p:t,seat:Sy(e),id:i,burned:a})}function y2(e,t,n){let r=e.seats.length,i=t%2;e.half=t>>1,e.active=i,e.players[i]=e.seats[t],e.players[1-i]=e.seats[(t+1)%r],e.slid=!1,e.spent=[],e.turn++;let a=e.players[i];a.maxEnergy=Math.min(8,2+Cy(e));let o=gy(e).map(t=>xy(e,t)?n2(e,i,t):null);a.energy=Math.max(0,a.maxEnergy-a.drained+(a.gift.shift()??0)+o.reduce((e,t)=>e+(t?.energy??0),0)),a.drained=0,n.push({t:`turn`,p:i,seat:t,energy:a.energy,maxEnergy:a.maxEnergy});for(let r of e2(e))r.seat===t&&--r.turns<=0&&h2(e,r,n);for(let t of Ey(e)){t.stand&&--t.stand===0&&n.push({t:`standEnd`,uid:t.uid});let{regen:r=0,wage:i}=R[t.id],s=r+(yy(e,t.lane).heal??0);s&&g2(t,s,n),i&&e.rng()<i&&(a.energy++,n.push({t:`note`,uid:t.uid,text:`Yevmiye +1`,good:!0}));let c=o[t.lane];c?.guard>t.shield&&n.push({t:`shield`,uid:t.uid,shield:t.shield=c.guard})}v2(e,i,n),a.exam&&b2(e,i,a.exam,n),a.roar&&x2(e,i,a.roar,n),e.late&&Cy(e)>e.late&&(n.push({t:`late`}),p2(e,i,Cy(e)-e.late,n))}function b2(e,t,n,r){let i=wy(e,1-t),a=Cy(e)%n;if(a===n-1&&i.length){let t=i.reduce((t,n)=>i2(e,n)>i2(e,t)?n:t);t.called=!0,r.push({t:`exam`,uid:t.uid})}let o=a===0&&i.find(e=>e.called);o&&w2(e,o,`fail`,r)}function x2(e,t,n,r){let i=Cy(e)%n,a=wy(e,1-t);if(i===n-1&&r.push({t:`breath`}),i===0&&a.length){r.push({t:`wall`,p:t});for(let t of a)m2(e,t,2,r)}}function S2(e,t,n,r,i){if(e.winner!==null||e.active!==t||!(n in e.players[t].hand)||!e.board[t][r])return!1;let a=R[e.players[t].hand[n]];if(a.cost>e.players[t].energy)return!1;if(a.type===`place`)return xy(e,r)&&e.places[t][r]!==a.id;if(a.act===`blackout`)return e.domains.some(e=>e&&e.owner!==t);if(a.act===`revive`)return e.players[t].fallen.length>0;if(a.act===`swap`)return wy(e,1-t).some((t,n,r)=>r.some((r,i)=>i>n&&T2(e,t,r)));if(a.act===`freeze`)return l2(e,1-t).length>0;if(C2[a.act])return C2[a.act](e,t).length>0;if(a.type===`event`)return!0;if(!xy(e,r))return!1;let o=e.board[t][r][i];return o===null||!!o&&!o.fresh}var C2={kick:(e,t)=>wy(e,1-t),mute:(e,t)=>wy(e,1-t).filter(t=>R[t.id].power&&(!t.used||t.stand||e.domains.some(e=>e?.uid===t.uid))),gift:(e,t)=>wy(e,t)};function w2(e,t,n,r){let i=e.seats[by(e,t.owner,t.lane)];e.board[t.owner][t.lane][t.row]=null,i.hand.length<7?i.hand.push(t.id):i.deck.unshift(t.id),r.push({t:n,uid:t.uid});for(let n of e2(e))n.uid===t.uid&&h2(e,n,r)}var T2=(e,t,n)=>by(e,t.owner,t.lane)===by(e,n.owner,n.lane);function E2(e,t,n){[t.lane,t.row,n.lane,n.row]=[n.lane,n.row,t.lane,t.row];for(let r of[t,n])e.board[r.owner][r.lane][r.row]=r}var e4=e=>e.winner===null&&e.players[e.active].open;function t4(e,t){let n=e.players[e.active],r=[...new Set(t)];if(!e4(e)||!r.every(e=>Number.isInteger(e)&&e in n.hand)||(n.open=!1,!r.length))return[];let i=e=>!R[e].type,a=r.map(e=>n.hand[e]);for(let e of r)n.hand[e]=null;for(let e of r)[n.hand[e]]=n.deck.splice(n.hand.filter(e=>e&&i(e)).length<2?n.deck.findLastIndex(i):-1,1);return n.deck.push(...a),my(n.deck,e.rng),[{t:`redraw`,seat:Sy(e),n:r.length}]}function n4(e,t,n,r,i){let a=e.active;if(!S2(e,a,t,n,r))return[];let o=R[e.players[a].hand[t]].act===`swap`&&wy(e,1-a).filter(e=>i?.includes(e.uid));if(o&&(o.length!==2||!T2(e,...o)))return[];let s=C2[R[e.players[a].hand[t]].act]?.(e,a),c=s?.find(e=>e.uid===i?.[0]);if(s&&!c)return[];let[l]=e.players[a].hand.splice(t,1),u=R[l];if(e.players[a].open=!1,e.players[a].energy-=u.cost,u.type===`place`){e.places[a][n]=l;let t=[{t:`place`,p:a,lane:n,id:l}];for(let n=0;n<(u.draws??0);n++)v2(e,a,t);return t}if(u.type===`event`){let t=[{t:`event`,p:a,id:l,uid:c?.uid}];if(e.spent.push(l),u.act===`kick`&&w2(e,c,`kick`,t),u.act===`mute`){c.used=!0,t.push({t:`mute`,uid:c.uid});for(let n of e2(e))n.uid===c.uid&&h2(e,n,t);c.stand&&(c.stand=0,t.push({t:`standEnd`,uid:c.uid}))}if(u.act===`gift`&&(c.buff+=u.amount,t.push({t:`buff`,uid:c.uid,n:u.amount,shield:c.shield+=u.guard})),u.act===`energy`&&(e.players[a].energy+=u.amount),u.act===`revive`){let n=e.players[a].fallen.pop();e.players[a].hand.push(n),t.push({t:`draw`,p:a,seat:Sy(e),id:n,burned:!1})}if(o){E2(e,...o);for(let e of o)e.row===`back`&&(e.aim=null);t.push({t:`swap`,uids:o.map(e=>e.uid)},...o.flatMap(t=>s2(e,t)).slice(0,1))}if(u.act===`draw`)for(let n=0;n<u.amount;n++)v2(e,a,t);if(u.act===`heal`)for(let n of wy(e,a))g2(n,u.amount,t);if(u.act===`freeze`)for(let t of l2(e,1-a))t.stun=!0;if(u.act===`blackout`)for(let n of e2(e))n.owner!==a&&h2(e,n,t);for(let n=0;n<(u.draws??0);n++)v2(e,a,t);return t}let d=[],f=e.board[a][n][r];if(f){let{deck:t}=e.players[a];e.board[a][n][r]=null,t.splice(Math.floor(e.rng()*(t.length+1)),0,f.id),d.push({t:`leave`,uid:f.uid});for(let t of e2(e))t.uid===f.uid&&h2(e,t,d)}let p={uid:e.uid++,id:l,owner:a,lane:n,row:r,hp:u.hp,shield:e.players[a].ward,buff:0,stand:0,stun:!1,thawed:!1,used:!1,fresh:!0,aim:null};return e.board[a][n][r]=p,[...d,{t:`play`,...p},...s2(e,p)]}var r4=(e,t)=>e.active===t.owner&&xy(e,t.lane);function i4(e,t,n){return e.winner===null&&r4(e,t)&&xy(e,n)&&!e.slid&&!u2(e,t)&&e.players[t.owner].energy>=1&&Math.abs(n-t.lane)===1&&e.board[t.owner][n]?.[t.row]===null}function a4(e,t,n){return i4(e,t,n)?(--e.players[t.owner].energy,e.slid=!0,e.board[t.owner][t.lane][t.row]=null,e.board[t.owner][n][t.row]=t,t.lane=n,t.fresh=!0,[{t:`slide`,uid:t.uid,lane:n},...s2(e,t)]):[]}var o4=(e,t)=>!!R[t.id].aims&&t.row===`front`&&e.winner===null&&r4(e,t)&&!u2(e,t);function s4(e,t,n){return!o4(e,t)||!n||n.owner===t.owner?[]:(t.aim=t.aim===n.uid?null:n.uid,[{t:`aim`,uid:t.uid,target:t.aim}])}function c4(e,t){let n=R[t.id].power;return!!n&&e.winner===null&&r4(e,t)&&!t.used&&!t.stun&&!t.stand&&n.cost<=e.players[t.owner].energy&&!e.domains.some(e=>e?.uid===t.uid)}function l4(e,t){if(!c4(e,t))return[];let n=R[t.id].power,r=t.owner,i=[];if(e.players[r].energy-=n.cost,t.used=!0,n.kind===`domain`){let i=n.scope===`map`?gy(e):[t.lane],a={uid:t.uid,owner:r,seat:Sy(e),turns:n.turns,power:n};for(let t of i)e.domains[t]=a;return[{t:`domain`,uid:t.uid,lanes:i}]}let a=n.wide?wy(e,r):ly.map(n=>e.board[r][t.lane][n]).filter(Boolean);if(n.kind===`stand`){t.stand=n.turns;let o=d2(e,r,t.lane);i.push({t:`stand`,uid:t.uid,act:n.act,target:o?.uid??null,mates:a.map(e=>e.uid)})}else i.push({t:`skill`,uid:t.uid,act:n.act});if(n.act===`barrage`){let a=n.amount;for(let n;a>0&&(n=d2(e,r,t.lane));){let t=Math.min(a,n.hp+n.shield+o2(e,n));m2(e,n,t,i),a-=t}a>0&&p2(e,1-r,a,i)}if(n.act===`timestop`)for(let t of l2(e,1-r))t.stun=!0;if(n.act===`guard`)for(let e of a)i.push({t:`shield`,uid:e.uid,shield:e.shield+=n.amount});if(n.act===`heal`)for(let e of a)g2(e,n.amount,i);if(n.act===`draw`)for(let t=0;t<n.amount;t++)v2(e,r,i);if(n.act===`pump`&&(t.buff+=n.amount,i.push({t:`buff`,uid:t.uid,n:n.amount})),n.act===`charge`&&(e.players[r].energy+=n.amount,i.push({t:`note`,uid:t.uid,text:`+${n.amount} enerji`,good:!0})),n.act===`coupon`){let a=e.rng()<.5;if(i.push({t:`note`,uid:t.uid,text:a?`Kumar tuttu!`:`Kumarda battı`,good:a}),a)for(let t=0;t<n.amount;t++)v2(e,r,i);else p2(e,r,1,i)}if(n.act===`drain`&&(e.players[1-r].drained+=n.amount),n.act===`roar`)for(let t of wy(e,1-r))m2(e,t,n.amount,i);if(n.act===`zap`){let a=d2(e,r,t.lane);a?m2(e,a,n.amount,i):p2(e,1-r,n.amount,i)}return i}function u4(e){let t=[];if(e.winner!==null)return t;let n=e.active;e.players[n].open=!1;for(let r of e2(e)){if(r.seat!==Sy(e)||!r.power.pulse)continue;let i=t2(e,r);t.push({t:`pulse`,lanes:i,style:r.power.style});for(let a of wy(e,1-n))i.includes(a.lane)&&m2(e,a,r.power.pulse,t)}for(let r of Ey(e)){let i=i2(e,r);if(r.row===`back`&&(i=Math.ceil(i/2)),e.winner!==null||r.fresh||r.stun||c2(e,r)||i===0)continue;if(e.rng()<(R[r.id].flaky??0)){t.push({t:`note`,uid:r.uid,text:`Satış koydu`});continue}let a=e.domains[r.lane],o=a?.owner===n&&!!a.power.gamble&&e.rng()<.5;o&&(i*=2);let{rage:s,strikes:c=1,splits:l=0}=R[r.id],u=a=>{t.push({t:`attack`,uid:r.uid,target:a?.uid??null,lucky:o}),a?m2(e,a,i,t):p2(e,1-n,i,t),s&&a?.hp===0&&(r.buff+=s,t.push({t:`buff`,uid:r.uid,n:s}))},d=f2(e,r);u(d);for(let t=1;t<c&&e.winner===null;t++)u(f2(e,r));for(let t of l?wy(e,1-n).filter(e=>e!==d).sort((e,t)=>e.hp-t.hp).slice(0,l):[])e.winner===null&&u(t)}for(let r of Ey(e)){let{brawl:i,riot:a}=R[r.id];if(e.winner===null&&i&&r2(e,r)){if(t.push({t:`brawl`,uid:r.uid}),a)for(let i of wy(e,1-n).filter(e=>e.lane===r.lane))m2(e,i,a,t);else m2(e,r,i,t)}}for(let t of Ey(e))t.thawed=t.stun,t.stun=t.fresh=!1;return e.winner===null&&y2(e,(Sy(e)+1)%e.seats.length,t),t}function d4(e){let t=structuredClone({...e,rng:null});t.rng=()=>.99;let n={hits:[],loss:{},dead:[],hero:0},r=null;for(let i of u4(t)){if(i.t===`turn`)break;if(i.t===`brawl`&&(r=null),i.t===`attack`){let t=Ty(e,i.uid),a=e.domains[t.lane];n.hits.push(r={uid:i.uid,target:i.target,n:0,maybe:!!R[t.id].flaky,twice:a?.owner===t.owner&&!!a.power.gamble})}i.t===`hit`&&(n.loss[i.uid]=(n.loss[i.uid]??0)+i.n,r&&(r.n=i.n)),i.t===`hero`&&(n.hero+=i.n,r&&(r.n=i.n)),i.t===`death`&&n.dead.push(i.uid)}return n}function f4(e,t,n){let r=t=>ly.reduce((r,i)=>{let a=e.board[t][n][i];return a&&!c2(e,a)?r+(i===`back`?Math.ceil(i2(e,a)/2):i2(e,a)):r},0),i=d2(e,1-t,n),a=d2(e,t,n),o=r(t),s=r(1-t);return o*(a?.6:1)-(i?s*.5+(s>=i.hp+i.shield?3:0):s*1.2)}function p4(e){let t=e.active;if(e4(e)){let n=({cost:e,act:t,type:n})=>e>4||n===`event`&&[`revive`,`blackout`,`swap`,`freeze`,`kick`,`mute`,`gift`].includes(t),r=e.players[t].hand.flatMap((e,t)=>n(R[e])?[t]:[]);if(r.length)return()=>t4(e,r)}let n=wy(e,1-t),r=[];for(let i of wy(e,t)){if(!c4(e,i))continue;let a=R[i.id].power,o=a.scope===`map`||a.act===`timestop`?n.length:n.filter(e=>e.lane===i.lane).length,s=ly.map(n=>e.board[t][i.lane][n]).filter(Boolean),c=0;a.kind===`domain`?c=a.scope===`map`?o*2.5:a.gamble?4:o*5:a.act===`barrage`?c=7:a.act===`timestop`?c=o*2.2:a.act===`guard`?c=o*3:a.act===`heal`?c=s.reduce((e,t)=>e+Math.min(a.amount,R[t.id].hp-t.hp),0):a.act===`draw`?c=e.players[t].hand.length<5?3:0:a.act===`zap`||a.act===`pump`?c=4:a.act===`drain`?c=2:a.act===`roar`?c=n.reduce((t,n)=>t+(n.hp+n.shield<=a.amount-o2(e,n)?3.5:1.3),0):a.act===`charge`?c=6:a.act===`coupon`&&(c=e.players[t].hand.length<5&&e.players[t].hp>3?3:0),a.kind===`domain`&&e.domains.some((n,r)=>n?.owner===t&&n.seat!==Sy(e)&&(a.scope===`map`||r===i.lane))&&(c=0),c>0&&r.push({v:c+e.rng(),run:()=>l4(e,i)})}if(n.length)for(let i of wy(e,t)){if(!o4(e,i))continue;let a=i2(e,i),o=n=>{if(!n)return a>=e.players[1-t].hp?99:a;let r=a-o2(e,n);return r>=n.hp+n.shield?4+R[n.id].cost+i2(e,n):r*.6},s=n.reduce((e,t)=>o(t)>o(e)?t:e,f2(e,i));s!==f2(e,i)&&r.push({v:.01,run:()=>s4(e,i,s)})}for(let n of wy(e,t))for(let i of[n.lane-1,n.lane+1]){if(!i4(e,n,i))continue;let a=n.lane,o=()=>f4(e,t,a)+f4(e,t,i),s=r=>{e.board[t][n.lane][n.row]=null,e.board[t][r][n.row]=n,n.lane=r},c=o();s(i);let l=o()-c;s(a),l>2&&r.push({v:l+e.rng(),run:()=>a4(e,n,i)})}return e.players[t].hand.forEach((i,a)=>{let o=R[i];if(o.type===`event`){if(!S2(e,t,a,0,`front`))return;if(o.act===`swap`){let i=()=>gy(e).reduce((n,r)=>n+f4(e,t,r),0),o=i(),s=2.5,c=null;n.forEach((t,r)=>n.slice(r+1).forEach(n=>{if(!T2(e,t,n))return;E2(e,t,n);let r=i()-o;E2(e,t,n),r>s&&([s,c]=[r,[t.uid,n.uid]])})),c&&r.push({v:s+e.rng(),run:()=>n4(e,a,0,`front`,c)});return}if(C2[o.act]){let n=()=>gy(e).reduce((n,r)=>n+f4(e,t,r),0),i=n(),s=t=>{let r=R[t.id].power,a=e.domains.find(e=>e?.uid===t.uid);if(o.act===`mute`)return a?a.power.scope===`map`?7:4:t.used?0:r.cost*.9;if(o.act===`gift`){t.buff+=o.amount,t.shield+=o.guard;let e=n()-i;return t.buff-=o.amount,t.shield-=o.guard,e}let s=e.board[t.owner][t.lane];s[t.row]=null;let c=n()-i;return s[t.row]=t,c+(a?5:0)+t.buff+t.shield/2+(t.used?1:-1)},c=C2[o.act](e,t).map(e=>({u:e,v:s(e)})).sort((e,t)=>t.v-e.v)[0];c.v>2.5&&r.push({v:c.v+e.rng(),run:()=>n4(e,a,0,`front`,[c.u.uid])});return}let i=o.act===`draw`?e.players[t].hand.length<5?5:0:o.act===`heal`?wy(e,t).reduce((e,t)=>e+Math.min(o.amount,R[t.id].hp-t.hp),0):o.act===`freeze`?l2(e,1-t).length*2.2-1:o.act===`energy`?e.players[t].hand.some(n=>R[n].cost>e.players[t].energy&&R[n].cost<=e.players[t].energy+o.amount)?12:0:o.act===`revive`?e.players[t].hand.length<6?1+R[e.players[t].fallen.at(-1)].cost:0:e.domains.filter(e=>e&&e.owner!==t).length*3;i>2&&r.push({v:i+e.rng(),run:()=>n4(e,a,0,`front`)})}else if(o.type===`place`)for(let n of gy(e)){if(e.places[t][n]||!S2(e,t,a,n,`front`))continue;let i=ly.filter(r=>e.board[t][n][r]).length;(i||o.energy)&&r.push({v:(o.energy?5:i*3)+e.rng(),run:()=>n4(e,a,n,`front`)})}else for(let n of gy(e))for(let o of ly){if(!S2(e,t,a,n,o))continue;let s=R[i],c=e.board[t][n],l=!c.front&&d2(e,t,n),u=2+s.cost+(vy(e,s,n)?1.5:+!!ty[ny(e.domains.length,n)].gift)+(s.bond&&ly.some(e=>c[e]&&sy(c[e].id)===s.bond)?4:0);if(u+=o===`front`?l?3:1.5:c.front?0:-4,c[o]){let t=c[o];if((u=1+s.cost-R[t.id].cost*t.hp/R[t.id].hp-t.buff-(t.stand?2:0)-(t.used||!R[t.id].power?0:1)-(e.domains.some(e=>e?.uid===t.uid)?6:0))<2)continue;u-=1.5}r.push({v:u+e.rng()*1.5,run:()=>n4(e,a,n,o)})}}),r.sort((e,t)=>t.v-e.v)[0]?.run??null}var m4=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296};function h4(e,t){if(t?.t===`play`&&Number.isInteger(t.i)&&Number.isInteger(t.lane)&&ly.includes(t.row))return n4(e,t.i,t.lane,t.row,Array.isArray(t.picks)?t.picks:null);if(t?.t===`use`){let n=Ty(e,t.uid);return n?l4(e,n):[]}if(t?.t===`slide`){let n=Ty(e,t.uid);return n?a4(e,n,t.lane):[]}if(t?.t===`aim`){let n=Ty(e,t.uid);return n?s4(e,n,Ty(e,t.target)):[]}return t?.t===`redraw`&&Array.isArray(t.picks)?t4(e,t.picks):t?.t===`end`?u4(e):[]}var g4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_4=new Cp(-1,1,1,-1,0,1),v4=new class extends ca{constructor(){super(),this.setAttribute(`position`,new xi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new xi([0,2,0,0,2,0],2))}},y4=class{constructor(e){this._mesh=new I(v4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},x4={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new F(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},S4=class e extends g4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new j(256,256):new j(e.x,e.y),this.clearColor=new F(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ct(i,a,{type:d,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ct(i,a,{type:d,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ct(i,a,{type:d,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=x4;this.highPassUniforms=Td.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new j(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Td.clone(b4.uniforms),this.blendMaterial=new tf({uniforms:this.copyUniforms,vertexShader:b4.vertexShader,fragmentShader:b4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new F,this._oldClearAlpha=1,this._basic=new mo,this._fsQuad=new y4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new j(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new tf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new j(.5,.5)},direction:{value:new j(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new tf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};S4.BlurDirectionX=new j(1,0),S4.BlurDirectionY=new j(0,1);var C4={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},w4=class extends g4{constructor(){super(),this.isOutputPass=!0,this.uniforms=Td.clone(C4.uniforms),this.material=new nf({name:C4.name,uniforms:this.uniforms,vertexShader:C4.vertexShader,fragmentShader:C4.fragmentShader}),this._fsQuad=new y4(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},T4={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new j(1/1024,1/512)}},vertexShader:`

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

		}`},E4=class extends g4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Td.clone(e.uniforms),this.material=new tf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y4(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},e3=class extends E4{constructor(){super(T4)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};function t3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ca;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=n3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=n3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function n3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?u:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var r3=new Float64Array(1),i3=new Int32Array(r3.buffer);function a3(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)r3[0]=u[e+t],n^=i3[0]^i3[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,o3(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>o3(e,y,b));return x.setIndex(v>65535?new bi(_.buffer,1):new yi(_,1)),x}function o3(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var s3=`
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
`,c3=new M;function l3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;c3.copy(t),c3[r]=0,c3.normalize();let l=.5*o/(o+s),u=1-c3.angleTo(e)/c;return Math.sign(c3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var u3=class e extends xc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new M,c=new M,l=new M(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new M,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=l3(m,c,`z`,`y`,i,n),f[a+1]=1-l3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-l3(m,c,`z`,`y`,i,n),f[a+1]=1-l3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-l3(m,c,`x`,`z`,i,e),f[a+1]=l3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-l3(m,c,`x`,`z`,i,e),f[a+1]=1-l3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-l3(m,c,`x`,`y`,i,e),f[a+1]=1-l3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=l3(m,c,`x`,`y`,i,e),f[a+1]=1-l3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},d3=new Set,f3=new Set,p3={t:0,speed:1,world:1},m3=matchMedia(`(prefers-reduced-motion: reduce)`).matches,z={io:e=>e<.5?4*e**3:1-(-2*e+2)**3/2,out:e=>1-(1-e)**3,in:e=>e**3,back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,lin:e=>e},B=(e,t,n=z.io)=>new Promise(r=>d3.add({t:0,sec:e,fn:t,e:n,done:r})),h3=()=>d3.size>0,V=e=>B(e,()=>{},z.lin);function g3(e){e*=p3.speed;for(let t of d3){t.t+=e;let n=Math.min(1,t.t/t.sec);t.fn(t.e(n)),n===1&&(d3.delete(t),t.done())}p3.t+=e*p3.world;for(let t of f3)t(e,p3.t)}var _3=[{at:60,gold:40},{at:300,gold:150},{at:1e3,gold:300}],v3=Object.fromEntries(Object.entries({arhan:[`Tek Ölçek`,`Baaas Ulan Baas`],hasan:[`Kötü Şakacı`,`Arhan’ı Çağıran`],emre:[`Bir Tek Atan`,`Şafağı Gören`],eray:[`Nöbete Yazılan`,`Kendini Yazmayan`],serhat:[`Eco Round’cu`,`YKS’yi Silen`],kubilay:[`Kamerası Açık`,`Derin Uykuda`],ardabaz:[`Lose Streak’çi`,`Nexus Bekçisi`],samet:[`Karnı Acıkan`,`Dürümü Bölüşmeyen`],cekmen:[`Kuponu Yatan`,`Kasayı Batıran`],akif:[`Piç`,`Satışı Koyan`],durukan:[`Ses Kontrol`,`Sesini Kasan`]}).map(([e,t])=>[e,[...t,ay.find(t=>t.id===e).title]])),y3=e=>_3.filter(t=>e>=t.at).length;function b3(e){let[t,n]=`${e}`.split(`:`),r=Object.hasOwn(v3,t)&&v3[t][n];return typeof r==`string`?{id:t,i:+n,name:r}:null}var x3=(e,t)=>Object.fromEntries(t.map(t=>[t,e?.[t]]).filter(([,e])=>Number.isFinite(e)&&e>0));function S3(e,t){let n=[];for(let[r,{dmg:i,played:a}]of Object.entries(t)){let t=y3(e[r]??0);if(e[r]=(e[r]??0)+i+a*3,v3[r])for(let i=t;i<y3(e[r]);i++)n.push({id:r,name:v3[r][i],gold:_3[i].gold})}return n}var C3=[{name:`Sıradan`,odds:60,gold:20,price:100,color:`#5b8dff`},{name:`Nadir`,odds:27,gold:50,price:250,color:`#a66bff`},{name:`Destansı`,odds:10,gold:130,price:650,color:`#ff4fa3`},{name:`Efsanevi`,odds:3,gold:300,price:1500,color:`#ffc23d`}],w3={arhan:{kungfu:{name:`Kung Fu Arhan`,tier:3,color:`#ffd36a`,frame:.86},sampiyon:{name:`Şampiyon Arhan`,tier:1,color:`#6f9bff`},nakliye:{name:`Nakliyeci Arhan`,tier:1,color:`#9fc4e8`,frame:.98,mid:.53},smoothie:{name:`Smoothieci Arhan`,tier:0,color:`#9be36a`}},hasan:{motorcu:{name:`Motorcu Hasan`,tier:2,color:`#ff8a3d`},pastaci:{name:`Pastacı Hasan`,tier:0,color:`#ff8fc0`},standup:{name:`Komedyen Hasan`,tier:1,color:`#b45cff`},profesor:{name:`Profesör Hasan`,tier:2,color:`#ff5a5a`}},emre:{ayyas:{name:`Ayyaş Emre`,tier:1,color:`#d06bff`},kasket:{name:`Mafya Emre`,tier:2,color:`#7fb0e8`},maske:{name:`Maskeli Emre`,tier:3,color:`#a98bff`},dj:{name:`DJ Emre`,tier:1,color:`#c05cff`},tatil:{name:`Tatilci Emre`,tier:0,color:`#ff8ac0`}},eray:{cinema:{name:`Absolute Cinema Eray`,tier:3,color:`#e8e8ee`,frame:.92},parasut:{name:`Paraşütçü Eray`,tier:1,color:`#ff8a5a`},bekci:{name:`Bekçi Eray`,tier:0,color:`#ffb84a`},usta:{name:`Sanayi Ustası Eray`,tier:1,color:`#6fa8ff`}},serhat:{fragger:{name:`Top Fragger Serhat`,tier:1,color:`#ff9a3d`},mezun:{name:`YKS Birincisi Serhat`,tier:0,color:`#e05a6a`},ninja:{name:`Ninja Serhat`,tier:2,color:`#35d6ff`},boksor:{name:`Boksör Serhat`,tier:1,color:`#ff5a4a`}},kubilay:{jumpscare:{name:`Jumpscare Kubilay`,tier:2,color:`#ff4040`},blok:{name:`Roblox Kubilay`,tier:2,color:`#35c8ff`},pijama:{name:`Pijamalı Kubilay`,tier:0,color:`#8fa6ff`},corapci:{name:`Çorapçı Kubilay`,tier:0,color:`#7fd0ff`}},ardabaz:{damat:{name:`Damat Arda Baz`,tier:2,color:`#ffcf9a`},sera:{name:`Sera Ağası Arda Baz`,tier:0,color:`#8fd16a`},buyucu:{name:`Başbüyücü Arda Baz`,tier:3,color:`#ff4a3d`,frame:.98,mid:.52},avukat:{name:`Avukat Arda Baz`,tier:1,color:`#3fcf8f`}},samet:{yilbasi:{name:`Yılbaşı Samet`,tier:0,color:`#ff5a4a`}},cekmen:{komi:{name:`Komi Çekmen`,tier:0,color:`#4fd6d0`},krupiye:{name:`Krupiyer Çekmen`,tier:3,color:`#ffc04a`},ressam:{name:`Ressam Çekmen`,tier:1,color:`#6f8cff`},kaptan:{name:`Kaptan Çekmen`,tier:2,color:`#4fd0ff`}},akif:{tesisat:{name:`Tesisatçı Akif`,tier:0,color:`#4fb4ff`},lord:{name:`Bannerlord Lordu Akif`,tier:1,color:`#ffa25a`},galerici:{name:`Galerici Akif`,tier:2,color:`#ffb03d`},gurbetci:{name:`Gurbetçi Akif`,tier:0,color:`#ff6a5a`}},durukan:{dublaj:{name:`Dublajcı Durukan`,tier:1,color:`#c06bff`},musteri:{name:`Temsilci Durukan`,tier:0,color:`#ffb05a`},sarisin:{name:`Sarışın Durukan`,tier:0,color:`#ffd97a`},opera:{name:`Operacı Durukan`,tier:3,color:`#ffc23d`}}},T3=(e,t)=>w3[e]?.[t],E3=Object.entries(w3).flatMap(([e,t])=>Object.keys(t).map(t=>({id:e,look:t}))),e6=ay.map(e=>e.id),t6=()=>({fill:0,boxes:1,gold:0,gift:0,own:{},on:{}}),n6=(e,t,n)=>e.own[t]?.includes(n)??!1,r6=e=>Object.fromEntries(e6.filter(t=>e&&Object.hasOwn(e,t)&&Object.hasOwn(w3,t)&&Object.hasOwn(w3[t],e[t])).map(t=>[t,e[t]])),i6=E3.filter(e=>T3(e.id,e.look).tier===3).map(e=>`${e.id}-${e.look}`),a6=[{name:`Demir`,at:1},{name:`Bronz`,at:5},{name:`Gümüş`,at:10},{name:`Altın`,at:15},{name:`Zümrüt`,at:20},{name:`Yakut`,at:30}],o6=e=>typeof e==`string`&&(Object.hasOwn(v3,e)||i6.includes(e))?e:``,s6=e=>typeof e==`string`&&(/^\d$/.test(e)&&a6[e]||i6.includes(e))?e:`0`,c6=e=>Number.isInteger(e)&&e>0?e:0;function l6(e){if(!e||typeof e!=`object`)return t6();let t={};for(let n of e6)if(Array.isArray(e.own?.[n])){let r=Object.keys(w3[n]??{}).filter(t=>e.own[n].includes(t));r.length&&(t[n]=r)}let n={fill:c6(e.fill)%100,boxes:c6(e.boxes),gold:c6(e.gold),gift:c6(e.gift),own:t,on:{},tag:b3(e.tag)?e.tag:``,icon:o6(e.icon),ring:s6(e.ring)},r=e=>i6.includes(e)&&!n6(n,...e.split(`-`));return r(n.icon)&&(n.icon=``),r(n.ring)&&(n.ring=`0`),n.on=Object.fromEntries(Object.entries(r6(e.on)).filter(([e,t])=>n6(n,e,t))),n}function u6(e,t){e.fill+=t;let n=Math.floor(e.fill/100);return e.fill-=n*100,e.boxes+=n,n}var d6=C3.map((e,t)=>({...e,list:E3.filter(e=>T3(e.id,e.look).tier===t)})).filter(e=>e.list.length),f6=d6.reduce((e,t)=>e+t.odds,0);function p6(e=Math.random){let t=e()*f6,n=0;for(;n<d6.length-1&&(t-=d6[n].odds)>=0;)n++;let{list:r}=d6[n];return r[Math.floor(e()*r.length)]}var m6=[[5,2],[3,10]];function h6(e){return e.gold<250?!1:(e.gold-=250,e.boxes++,!0)}function g6(e,t=Math.random){if(!e.boxes)return null;e.boxes--;let n=t()*100,r=1;for(let[e,t]of m6){if(n<t){r=e;break}n-=t}return Array.from({length:r},()=>{let n=p6(t),r=n6(e,n.id,n.look);return r?e.gold+=C3[T3(n.id,n.look).tier].gold:(e.own[n.id]??=[]).push(n.look),{...n,old:r}})}function _6(e,t,n){n?n6(e,t,n)&&(e.on[t]=n):delete e.on[t]}var v6=(e,t)=>{let n=sy(e);return t?.[n]?`${n}-${t[n]}`:n};function H(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1]){let a=e.index?e.toNonIndexed():e;for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&a.deleteAttribute(e);a.applyMatrix4(new Et().compose(new M(...n),new at().setFromEuler(new un(...r)),new M(...i)));let o=Array.isArray(t)?new F(...t):new F(t),s=new Float32Array(a.attributes.position.count*3);for(let e=0;e<s.length;e+=3)o.toArray(s,e);return a.setAttribute(`color`,new vi(s,3)),a}var y6=e=>t3(e),b6=new ss(new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),3,1);b6.minFilter=b6.magFilter=r,b6.needsUpdate=!0;var x6=(e=>new af({gradientMap:b6,...e}))({vertexColors:!0,side:2}),S6=new tf({side:1,vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.02,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(.018,.01,.04,1.);}`});function C6(e,t=[]){let n=y6([...e,...t]),r=new rr,i=new I(n,x6);return i.castShadow=!0,r.add(i,new I(t.length?y6(e):n,S6)),r}var w6=e=>new M(...e),T6=(e,t=18,n=14)=>new gd(e,t,n),E6=(e,t,n,r=.05)=>new u3(e,t,n,2,Math.min(r,e/2.1,t/2.1,n/2.1)),eb=(e,t,n,r=14)=>new wc(e,t,n,r),tb=(e,t)=>new yd(new ul(e.map(w6)),10,t,7),nb=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)),rb=new M(0,1,0),ib=e=>{let t=new un().setFromQuaternion(new at().setFromUnitVectors(rb,w6(e).normalize()));return[t.x,t.y,t.z]},ab=(e,t,n,r,i)=>{let a=t.map((t,n)=>t-e[n]);return H(eb(r,n,Math.hypot(...a),10),i,e.map((e,t)=>e+a[t]/2),ib(a))},ob=(e,t,n,r,i,a=.55)=>{let o=w6(t).normalize().multiplyScalar(n*.42);return H(new Tc(r,n,5),i,[e[0]+o.x,e[1]+o.y,e[2]+o.z],ib(t),[1,1,a])},sb=(e,t,n,r=.02)=>H(new cd(new wl(e.map(([e,t])=>new j(e,t))),{depth:r,bevelEnabled:!1}),t,n),cb=1.92,lb=(e,t)=>H(new fd([[0,-.31],[.07,-.3],[.15,-.2],[.225,-.05],[.245,.08],[.215,.2],[.12,.28],[0,.3]].map(([e,t])=>new j(e,t)),22),e,[0,cb,0],[0,0,0],[t,1,1]),ub=(e,t=1)=>H(new gd(.278*t,18,10,0,6.3,0,1.75),e,[0,1.9749999999999999,-.02],[-.55,0,0]),db={none:()=>[],curtain:e=>[ub(e),...nb(9,(t,n)=>ob([Math.sin(t)*.2,2.12,Math.cos(t)*.17-.03],[Math.sin(t)*1.1,.35+n%3*.25,Math.cos(t)*.9-.3],.34,.1,e)),ob([-.05,2.16,.17],[-.45,-1,.42],.42,.1,e),ob([.09,2.17,.17],[.5,-.75,.45],.3,.085,e),ob([-.17,2.1,.1],[-.5,-1,.25],.44,.09,e),...[-.16,0,.16].map(t=>ob([t,cb,-.18],[t,-1,-.5],.5,.11,e))],flame:e=>[ub(e),...nb(10,(t,n)=>ob([Math.sin(t)*.17,2.1,Math.cos(t)*.15-.03],[Math.sin(t)*.75,1.1,Math.cos(t)*.55-.25],.44+n%3*.1,.11,e)),ob([0,2.16,0],[.1,1,-.2],.58,.13,e),ob([.07,2.17,.17],[.35,-.5,.6],.26,.07,e)],swept:e=>[ub(e),...nb(11,(t,n)=>ob([Math.sin(t)*.19,2.08+n%2*.05,Math.cos(t)*.14],[.55+Math.sin(t)*.4,.45+n%3*.22,-.95],.48+n%3*.1,.11,e)),ob([-.1,2.17,.17],[-.6,-.65,.5],.3,.08,e)],long:e=>[ub(e,1.03),...[-.21,-.11,0,.11,.21].map((t,n)=>ob([t,1.97,-.15],[t*1.4+.12,-1,-.35],1.05+n%2*.14,.13,e)),ob([-.2,2.1,.09],[-.32,-1,.12],.62,.08,e),ob([.2,2.1,.09],[.32,-1,.12],.62,.08,e),ob([.03,2.17,.18],[-.6,-.65,.45],.32,.08,e)],bun:e=>[ub(e,1.02),H(T6(.15,12,10),e,[0,2.32,-.12]),...[-1,1].map(e=>ab([e*-.22,2.2199999999999998,-.12],[e*.26,2.48,-.12],.014,.014,`#ffd23d`)),ob([-.2,2.1,.1],[-.3,-1,.15],.5,.06,e),ob([.12,2.17,.16],[.6,-.7,.4],.32,.08,e)],fedora:e=>[ub(`#1a1420`),H(eb(.44,.47,.035,26),e,[0,2.09,.02],[.12,0,-.1]),H(eb(.2,.27,.27,20),e,[.02,2.23,-.01],[.05,0,-.1]),H(eb(.272,.28,.07,20),`#d61f3a`,[.012,2.14,0],[.05,0,-.1])],hood:e=>[H(new gd(.33,20,14,2.15,5.1),e,[0,1.94,-.05],[0,0,0],[1,1.1,1.1]),ob([0,2.19,-.2],[0,.35,-1],.42,.2,e,.9),H(new vd(.3,.05,8,24,4.6),e,[0,cb,.06],[0,0,5.55],[1,1.12,1]),ob([-.06,2.14,.2],[-.4,-.9,.35],.26,.07,`#c9d8ff`),ob([.08,2.14,.2],[.5,-.8,.35],.22,.06,`#c9d8ff`)],band:e=>[ub(`#20120c`),...nb(7,e=>ob([Math.sin(e)*.14,2.12,Math.cos(e)*.12-.03],[Math.sin(e)*.6,1,Math.cos(e)*.6-.2],.24,.1,`#20120c`)),H(new vd(.247,.036,8,26),e,[0,2.04,0],[1.5,0,0]),ob([.06,2.02,-.23],[.7,-.15,-.9],.75,.07,e,.3),ob([.02,2.02,-.23],[.9,-.55,-.7],.62,.06,e,.3)],beret:e=>[ub(`#1f1510`,.97),H(T6(.33,20,12),e,[.05,2.12,-.02],[-.1,0,-.22],[1,.42,1]),H(new vd(.25,.03,7,26),`#120d18`,[0,2.05,0],[1.5,0,0]),H(T6(.05,10,8),`#ffd23d`,[-.12,2.11,.24],[0,0,0],[1,1.2,.5])],chef:e=>[ub(`#2a1a12`),H(eb(.255,.25,.14,20),e,[0,2.12,-.02],[-.12,0,-.08]),...nb(7,t=>H(T6(.155,10,8),e,[Math.cos(t)*.16+.06,2.3,Math.sin(t)*.16-.05])),ob([-.13,2.08,.17],[-.5,-.8,.3],.26,.06,`#2a1a12`)]},fb=(e,t,n,r)=>H(eb(n,n,t-e,8),r,[0,(e+t)/2,0]),pb={none:()=>[],telescope:()=>[H(eb(.13,.17,.75,16),`#33285e`,[.02,.42,.16],[.75,0,-.15]),H(eb(.21,.2,.32,16),`#e0b23c`,[.1,.78,.5],[.75,0,-.15]),H(eb(.16,.16,.33,16),`#c9b8ff`,[.103,.8,.52],[.75,0,-.15]),H(eb(.08,.1,.3,12),`#e0b23c`,[-.06,.08,-.16],[.75,0,-.15])],pen:()=>[fb(-.75,.85,.055,`#d61f3a`),H(eb(.062,.062,.1,10),`#e8e8f4`,[0,-.78,0]),H(new Tc(.06,.34,8),`#1a1420`,[0,1.02,0]),H(E6(.03,.6,.03,.01),`#e8e8f4`,[.075,-.4,0])],dice:()=>[[.06,.24,.1,.2],[.3,.52,-.04,.17],[-.08,.66,.02,.14]].flatMap(([e,t,n,r],i)=>[H(E6(r,r,r,.03),`#ffffff`,[e,t,n],[.5+i,.6+i,.2]),H(T6(r*.2,7,6),`#d61f3a`,[e,t+.01,n+r*.6])]),scythe:()=>[fb(-.8,1.05,.035,`#2a3a7a`),H(new vd(.42,.075,8,22,2.5),`#dfeaff`,[-.1,.72,0],[0,0,.6],[1,1,.45]),H(T6(.09,10,8),`#5ab8ff`,[0,1.08,0])],barbell:()=>[H(eb(.032,.032,1.75,8),`#d5daf0`,[-.32,.62,-.18],[0,0,1.5]),...[-1.12,-.99,.35,.48].map((e,t)=>H(eb(t%3?.26:.2,t%3?.26:.2,.1,18),t%3?`#d61f3a`:`#22222e`,[e,.62+e*.07,-.18],[0,0,1.5]))],clockblade:()=>[H(eb(.2,.2,.07,24),`#e0b23c`,[0,.12,.02],[1.57,0,0]),H(eb(.155,.155,.09,24),`#fff8e0`,[0,.12,.02],[1.57,0,0]),H(eb(.035,.03,.3,8),`#33241a`,[0,-.16,0]),H(new Tc(.1,1.2,4),`#1a1420`,[0,.88,.02],[0,.78,0],[1,1,.4]),H(new vd(.075,.025,6,16),`#e0b23c`,[0,.62,.02])],slipper:()=>[H(E6(.27,.78,.07,.06),`#ff5fa8`,[.02,.4,.05],[-.15,0,-.2]),H(E6(.29,.26,.2,.08),`#ffffff`,[.07,.6,.13],[-.15,0,-.2]),H(E6(.27,.78,.03,.01),`#7a1f4c`,[.02,.4,0],[-.15,0,-.2])],ladle:()=>[fb(-.75,.9,.035,`#d5daf0`),H(new gd(.27,18,9,0,6.3,1.5,1.7),`#d5daf0`,[0,1.06,.16],[.35,0,0]),H(eb(.24,.24,.03,18),`#ff7a2e`,[0,1.07,.16],[.35,0,0])],phone:()=>[H(E6(.3,.54,.06,.03),`#1a1420`,[.03,.26,.07],[-.15,-.35,-.1]),H(E6(.25,.46,.065,.01),[.9,1.5,2.2],[.03,.26,.075],[-.15,-.35,-.1])],gamepad:()=>[H(tb([[0,0,.05],[.16,-.35,.1],[.32,-.15,.1],[.36,.32,.08]],.018),`#1a1420`),...[[0,.05,.1],[.36,.46,.08]].flatMap(([e,t,n],r)=>[H(E6(.4,.2,.12,.06),r?`#e2472f`:`#f4f4fb`,[e,t,n],[0,0,r*.5]),H(T6(.09,9,7),r?`#e2472f`:`#f4f4fb`,[e-.16,t-.1,n]),H(T6(.09,9,7),r?`#e2472f`:`#f4f4fb`,[e+.16,t-.06,n])])],fork:()=>[fb(-.8,.8,.035,`#e0b23c`),H(E6(.36,.07,.06,.02),`#e0b23c`,[0,.8,0]),...[-.15,0,.15].map(e=>H(new Tc(.035,.42,6),`#e0b23c`,[e,1.03,0])),H(E6(.1,.5,.1,.02),`#ffd34d`,[.02,1.1,.02],[.2,.3,.5]),H(E6(.1,.4,.1,.02),`#ffc21a`,[-.04,.98,.04],[.1,.8,-.6])],cake:()=>[H(new wc(.34,.34,.24,14,1,!1,0,1),`#f6d9a8`,[-.12,.16,0]),H(new wc(.36,.36,.08,14,1,!1,0,1),`#ff5fb0`,[-.12,.31,0]),H(new wc(.35,.35,.05,14,1,!1,0,1),`#ffffff`,[-.12,.16,0]),H(T6(.07,10,8),`#d61f3a`,[.02,.41,.14]),H(eb(.3,.24,.04,20),`#ffffff`,[0,.03,.08])],bottle:()=>[H(eb(.1,.1,.42,14),`#1f7a4a`,[0,.16,.05]),H(eb(.035,.1,.14,14),`#1f7a4a`,[0,.44,.05]),H(eb(.035,.035,.18,10),`#1f7a4a`,[0,.58,.05]),H(eb(.045,.045,.06,10),`#ffd23d`,[0,.68,.05]),H(eb(.104,.104,.18,14),`#f4f1fb`,[0,.15,.05])],wrench:()=>[H(E6(.12,1.05,.07,.03),`#c9d2e6`,[0,.3,0]),H(new vd(.17,.07,6,18,4.4),`#c9d2e6`,[0,.96,0],[0,0,2.5]),H(new vd(.1,.05,6,16),`#c9d2e6`,[0,-.28,0])],clipboard:()=>[H(E6(.52,.72,.05,.03),`#7a4a26`,[.02,.26,.1],[-.2,-.3,-.05]),H(E6(.44,.6,.055,.01),`#fbf6ff`,[.02,.23,.105],[-.2,-.3,-.05]),H(E6(.2,.08,.09,.02),`#c9d2e6`,[.03,.6,.05],[-.2,-.3,-.05]),...[.4,.28,.16,.04].map((e,t)=>H(E6(.32,.03,.062,.005),t%2?`#d61f3a`:`#4f5e34`,[.02,e,.108-(e-.23)*.2],[-.2,-.3,-.05]))],crate:()=>[H(E6(.62,.42,.4,.04),`#5a6470`,[.06,.16,.16]),H(E6(.65,.09,.43,.02),`#ffc21a`,[.06,.26,.16]),...[-.17,.29].map(e=>H(E6(.07,.45,.43,.02),`#2a2f38`,[e,.16,.16])),H(E6(.12,.14,.05,.02),`#ffe9a0`,[.06,.18,.38])],plug:()=>[H(tb([[0,0,0],[.3,-.4,.1],[.1,-.75,0],[-.25,-.6,-.1]],.035),`#1a1420`),H(E6(.24,.3,.2,.06),`#1a1420`,[0,.16,.04]),...[-.06,.06].map(e=>H(eb(.022,.022,.22,8),`#e8e8f4`,[e,.4,.04])),H(sb([[.02,.36],[-.13,.04],[-.01,.06],[-.05,-.2],[.14,.14],[.02,.12]].reverse(),`#ffe14d`,[0,0,0],.04),[1.6,1.3,.3],[0,.78,.04])],banner:()=>[fb(-.8,1.15,.035,`#5a3a1e`),...[`#1a1420`,`#d61f3a`,`#ffce1f`].map((e,t)=>H(E6(.7,.18,.03,.01),e,[.36,.98-t*.18,0])),H(new Tc(.06,.2,6),`#ffd23d`,[0,1.24,0])],tray:()=>[H(eb(.42,.36,.05,26),`#d5daf0`,[.04,.12,.08]),...[[-.1,0],[.18,.12]].flatMap(([e,t])=>[H(eb(.085,.06,.26,12),`#ff9a4d`,[e,.28,t]),H(eb(.012,.012,.3,6),`#f4f4fb`,[e+.03,.44,t],[0,0,-.25])]),H(T6(.06,8,7),`#ffd23d`,[.24,.42,.12])],door:()=>[H(E6(.82,1.62,.09,.02),`#7a4a26`,[.12,0,.16],[0,.2,0]),...[.42,-.36].flatMap(e=>H(E6(.56,.58,.12,.02),`#94602f`,[.12,e,.165],[0,.2,0])),H(T6(.055,10,8),`#ffd23d`,[-.18,0,.29])]};function mb(e,t){let n=`#120d18`,r=new F(e.eye).multiplyScalar(2.6),i=[];for(let a of[-1,1]){let o=e=>a<0?e.map(([e,t])=>[-e,t]).reverse():e,s=[a*.032*t,1.9249999999999998,.212];i.push(sb(o([[0,-.028],[.02,-.062],[.11,-.05],[.155,.045],[.02,.005]]),n,s),sb(o([[.022,-.026],[.036,-.048],[.096,-.038],[.126,.018]]),r,[s[0],s[1],.22])),i.push(sb(o([[-.012,.018],[0,-.004],[.17,.072],[.165,.102]]),e.brow??n,[s[0],s[1]+.012,.224]))}let a=1.755;return e.mood===`grin`?i.push(sb([[-.075,.012],[0,-.022],[.09,.034],[.012,-.052],[-.05,-.034]].reverse(),n,[0,a,.168]),sb([[-.05,-.002],[0,-.022],[.066,.012],[.01,-.038]].reverse(),`#ffffff`,[0,a,.176])):e.mood===`smirk`?i.push(sb([[-.05,0],[.02,-.012],[.082,.03],[.022,.004]].reverse(),n,[0,a,.178])):i.push(sb([[-.055,-.014],[.055,-.014],[.04,.002],[-.04,.002]],n,[0,a,.178])),i.push(ob([0,1.89,.225],[0,-.55,.5],.09,.028,e.skin,1)),i}var hb=(e,t,n,r,i,a,o=.7)=>H(new wc(e,t,n-r,22,3,!0,i,Math.PI*2-i*2),a,[0,(n+r)/2,0],[0,0,0],[1,1,o]),gb={none:()=>[],jacket:(e,t,n)=>[hb(.33*n,.31*n,1.52,.98,.42,e,.75),H(new vd(.17,.055,7,18,4.9),e,[0,1.57,-.02],[1.35,0,2.27])],long:(e,t,n)=>[hb(.33*n,.3*n,1.52,1,.4,e,.76),hb(.3*n,.52*n,1,.22,.55,e,.85),hb(.525*n,.535*n,.27,.2,.55,t,.85),hb(.17,.27,1.78,1.5,.75,e,.95)],cape:(e,t,n)=>[hb(.3*n,.74*n,1.56,.16,1.45,e,.9),hb(.745*n,.755*n,.21,.14,1.45,t,.9),H(new vd(.2,.07,8,20),t,[0,1.56,-.02],[1.4,0,0])]},_b={},vb=e=>Promise.all(e.filter(e=>e.photo).map(async e=>{let t=new Image;try{await new Promise((n,r)=>{t.onload=n,t.onerror=r,t.src=e.photo}),_b[e.id]=t}catch{console.warn(`Fotoğraf yüklenemedi: ${e.photo} (${e.name})`)}})),yb=e=>Promise.all(Object.keys(e).filter(t=>!_b[v6(t,e)]).map(t=>{let n=new Image,r=v6(t,e);return new Promise(e=>{n.onload=()=>{_b[r]=n,e()},n.onerror=e,n.src=`friends/${r}.webp`})})),bb=`float gl=(vMapUv.x*.7+vMapUv.y*.3-fract(uT*.16)*3.+.5)/.09;diffuseColor.rgb+=(diffuseColor.rgb*.9+.12)*vec3(1.,.9,.62)*exp(-gl*gl);`,xb={value:0},Sb=matchMedia(`(pointer: coarse)`).matches?xm.map_fragment.replace(`texture2D( map, vMapUv )`,`texture2D( map, vMapUv, -0.8 )`):`#include <map_fragment>`,Cb=26;function wb(e,t){let n=Object.assign(document.createElement(`canvas`),{width:e.width+52,height:e.height+Cb});return n.getContext(`2d`).drawImage(e,Cb,Cb),a8(n,t,.86)}var Tb={},Eb={},e8=new M(0,0,1);function t8(e,t){let n=t?.[sy(e.id)],r=_b[v6(e.id,t)]?v6(e.id,t):sy(e.id),i=_b[r],a=(i.width+52)/(i.height+Cb),o=e.type?Math.min(1.1,1.3/a):Math.min(1.65,2.2/(r!==sy(e.id)&&T3(sy(e.id),n).frame||(e.frame??.8)),2.3/a),s=o*a;Eb[r]||(Eb[r]=new _c(wb(i,r===sy(e.id)?e.color:T3(sy(e.id),n).color)),Eb[r].colorSpace=O);let c=new mo({map:Eb[r],transparent:!0,alphaTest:.04,toneMapped:!1}),l=r!==sy(e.id)&&T3(sy(e.id),n).tier===C3.length-1;c.onBeforeCompile=e=>{e.uniforms.uT=xb,e.fragmentShader=`uniform float uT;
${e.fragmentShader}`.replace(`#include <map_fragment>`,l?`${Sb}
${bb}`:Sb)},c.customProgramCacheKey=()=>l?`efsane`:`foto`;let u=new I(new md(s,o).translate(0,o/2,0),c),d=new M,f=new M,p=new M,m=new at,h=new at;u.onBeforeRender=(e,t,n)=>{xb.value=p3.t,u.parent.matrixWorld.decompose(d,m,p),f.setFromMatrixPosition(n.matrixWorld);let r=1-Math.min(.5,2.2*Math.max(0,n.matrixWorld.elements[9])/f.distanceTo(d));d.sub(f).multiplyScalar(r).add(f),p.multiplyScalar(r),n.getWorldQuaternion(m).multiply(h.setFromAxisAngle(e8,u.parent.rotation.z)),u.matrixWorld.compose(d,m,p)};let g=new rr().add(u);for(let e of[`armL`,`armR`,`head`])g.add(g.userData[e]=new rr);return g}function n8(e,t){if(e.photo&&_b[sy(e.id)])return t8(e,t);let n=e.look,r=n.build??1,i=n.pants??`#1c1826`,a=`#0f0c16`,o=.33*r,s=C6([...[-1,1].flatMap(e=>{let t=[e*.1*r,.92,0],n=[e*.19*r,.5,e<0?.1:-.02],o=[e*.24*r,.1,e<0?.04:-.12];return[ab(t,n,.125*r,.09*r,i),H(T6(.092*r,10,8),i,n),ab(n,o,.09*r,.07*r,i),ab([o[0],.3,o[2]],o,.1*r,.085*r,a),H(E6(.15*r,.12,.3,.05),a,[o[0],.06,o[2]+.06],[0,e*.25,0])]}),H(eb(.3*r,.185*r,.52,16),n.shirt,[0,1.25,0],[0,0,0],[1,1,.66]),H(T6(.3*r,16,10),n.shirt,[0,1.49,0],[0,0,0],[1,.4,.66]),H(eb(.19*r,.2*r,.15,16),i,[0,.95,0],[0,0,0],[1,1,.75]),H(eb(.2*r,.2*r,.06,16),n.trim,[0,1.02,0],[0,0,0],[1,1,.76]),H(E6(.1,.09,.05,.015),`#ffd23d`,[0,1.02,.155*r]),H(eb(.085,.11,.2,10),n.skin,[0,1.6,0]),...gb[n.coat](n.coatColor,n.trim,r)]),c=C6([lb(n.skin,r>1.15?1.08:1),...db[n.hair](n.hairColor)],mb(n,1));c.children.forEach(e=>e.position.y=-1.66),c.position.y=1.66,c.rotation.x=-.2;let l=n.coat===`none`||n.coat===`cape`?n.sleeve??n.skin:n.coatColor,u=(e,t)=>{let i=e<0?[-.2,-.3,-.06]:[.17,-.3,-.03],a=e<0?[-.09,-.56,.12]:[.27,-.48,.2],s=C6([H(T6(.125*r,12,10),l,[0,0,0]),ab([0,0,0],i,.1*r,.08*r,l),H(T6(.08*r,10,8),l,i),ab(i,a,.085*r,.065*r,l),ab([a[0]-(a[0]-i[0])*.25,a[1]-(a[1]-i[1])*.25,a[2]-(a[2]-i[2])*.25],a,.082*r,.082*r,n.trim),H(E6(.13*r,.13*r,.14*r,.045),n.glove??n.skin,a),...t.map(e=>e.translate(...a))]);return s.position.set(e*o,1.47,0),s},d=new rr,f=u(-1,[]),p=u(1,pb[n.prop]());return d.add(s,c,f,p),d.userData={armL:f,armR:p,head:c},d}var r8={horns:()=>[-1,1].map(e=>H(tb([[e*.2,2.42,0],[e*.46,2.6,0],[e*.42,2.95,.1]],.07),`#ffffff`)).concat(H(E6(.5,.1,.1,.04),`#ffffff`,[0,2.33,.27])),bolt:()=>[H(sb([[.06,.5],[-.3,-.02],[-.05,0],[-.14,-.4],[.3,.14],[.04,.12]],`#ffffff`,[0,0,0],.08),`#ffffff`,[0,3.05,0]),...[-1,1].map(e=>H(new vd(.3,.04,6,24),`#ffffff`,[e*.74,2.15,0],[1.57,0,0]))],clock:()=>[H(new vd(.5,.055,8,36),`#ffffff`,[0,2.4,-.18]),H(new vd(.66,.025,6,40),`#ffffff`,[0,2.4,-.18]),...nb(12,e=>H(E6(.05,.17,.05,.01),`#ffffff`,[Math.cos(e)*.58,2.4+Math.sin(e)*.58,-.18],[0,0,e-1.57]))]};function i8(e,t){let n={uColor:{value:new F(e.color)},uAlpha:{value:1},uTime:t},r=e=>new tf({uniforms:n,transparent:!0,vertexColors:!0,side:2,defines:e?{TAIL:1}:{},vertexShader:`varying vec3 vN,vV,vL;varying vec3 vC;void main(){vC=color;vL=position;vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
vec4 m=modelViewMatrix*p;vN=normalize(normalMatrix*n);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`
    uniform vec3 uColor;uniform float uAlpha,uTime;varying vec3 vN,vV,vL,vC;${s3}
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
    }`}),i=`#7d6bb0`,a=`#ffffff`,o=r(!1);if(_b[e.as]){let t=_b[e.as],r=(t.width+52)/(t.height+Cb),i=Math.min(2,2.9/r),a=Tb[e.as+e.color]??=Object.assign(new _c(wb(t,e.color,!0)),{colorSpace:O}),s=new I(new md(i*r,i).translate(0,.6+i/2,0),new tf({uniforms:{...n,uMap:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform sampler2D uMap;uniform vec3 uColor;uniform float uAlpha,uTime;varying vec2 vUv;${s3}
      void main(){
        vec4 t=texture2D(uMap,vUv);
        vec3 c=mix(t.rgb,uColor*dot(t.rgb,vec3(.3,.59,.11))*2.4,.6);
        c+=uColor*smoothstep(.55,.8,fbm(vUv*vec2(${(5*r).toFixed(2)},5.)-vec2(0.,uTime*1.2)))*.45;
        gl_FragColor=vec4(c,t.a*uAlpha*.92*smoothstep(0.,.09,vUv.x)*smoothstep(1.,.91,vUv.x));
        #include <colorspace_fragment>
      }`})),c=new rr,l=new rr,u=new M,d=new M,f=new at,p=new at;s.onBeforeRender=(e,t,n)=>{s.parent.matrixWorld.decompose(u,f,d),n.getWorldQuaternion(f).multiply(p.setFromAxisAngle(e8,(c.rotation.x-l.rotation.x)*.06)),s.matrixWorld.compose(u,f,d)},s.frustumCulled=!1;let m=new rr().add(s,c,l);return m.userData={armL:c,armR:l,mat:o,u:n,rest:{pos:[.78,.35,-.55],scale:.75}},m}if(e.as){let t=n8({...R[e.as],photo:null}),i=r(!0),{armL:a,armR:s}=t.userData;for(let e of t.children)e.remove(e.children[1]),e.children[0].material=e===t.children[0]?i:o,e.children[0].castShadow=!1;return t.userData={armL:a,armR:s,mat:o,u:n},t}let s=new I(y6([H(T6(.62,22,16),i,[0,1.55,0],[0,0,0],[1.05,.78,.66]),H(T6(.3,14,10),a,[-.27,1.65,.27],[0,0,0],[1,.75,.6]),H(T6(.3,14,10),a,[.27,1.65,.27],[0,0,0],[1,.75,.6]),H(eb(.42,.26,.6,18),i,[0,1.05,0],[0,0,0],[1,1,.75]),H(new vd(.3,.07,8,22),a,[0,.82,0],[1.57,0,0],[1,.8,1]),H(tb([[0,.85,0],[.12,.5,-.05],[-.1,.2,-.12],[.05,-.1,-.2]],.24),i),H(eb(.16,.2,.25),i,[0,2.05,0]),H(new Sc(.27,.18,6,16),a,[0,2.32,.02]),H(E6(.42,.09,.12,.03),`#1a1030`,[0,2.36,.24]),...[-1,1].flatMap(e=>[H(T6(.3,14,10),a,[e*.74,1.8,0]),H(new Tc(.12,.4,6),a,[e*.88,2.08,0],[0,0,-e*.5])]),...r8[e.crest]()]),r(!0)),c=e=>{let t=new I(y6([H(tb([[0,0,0],[e*.18,-.35,.05],[e*.05,-.72,.35]],.15),i),H(eb(.21,.17,.3),a,[e*.1,-.58,.24],[-.8,0,0]),...fist().map(t=>t.translate(e*.03,-.8,.48))]),o);return t.position.set(e*.76,1.78,0),t},l=new rr,u=c(-1),d=c(1);return l.add(s,u,d),l.userData={armL:u,armR:d,mat:o,u:n},l}function a8(e,t,n=.7){let r=e.width,i=e.height,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`);o.shadowColor=t,o.shadowBlur=r*.045,o.drawImage(e,0,0),o.shadowBlur=0,o.globalCompositeOperation=`source-atop`,o.globalAlpha=.07,o.fillStyle=t,o.fillRect(0,0,r,i),o.globalAlpha=.07,o.fillStyle=`#05030c`;for(let e=0;e<i;e+=6)o.fillRect(0,e,r,2);o.globalAlpha=1,o.globalCompositeOperation=`destination-in`;let s=o.createLinearGradient(0,i*n,0,i);return s.addColorStop(0,`#000`),s.addColorStop(1,`transparent`),o.fillStyle=s,o.fillRect(0,0,r,i),a}var o8=!!history.state?.team||(()=>{try{return!!JSON.parse(sessionStorage.getItem(`mac`))?.table}catch{return!1}})(),s8=o8?6:4,c8=s8/2,l8=Array.from({length:s8},(e,t)=>t),u8=10.7,d8=o8?4.5:4.7,f8=(c8-1)*d8+(o8?2.4:1.9),p8=o8?f8+3.6:u8,m8=p8/u8,h8=l8.map(e=>e===0?-f8:e===s8-1?f8:(e+.5-c8)*d8),g8=[f8+1.6,6.2],_8=o8?2.8:u8,v8=p8-_8,y8=u8-_8,b8=(e,t)=>{let n=Math.abs(e)-v8,r=Math.abs(t)-y8;return _8-Math.hypot(Math.max(n,0),Math.max(r,0))-Math.min(Math.max(n,r),0)},x8=`float inset(vec2 p){vec2 q=abs(p)-vec2(${v8.toFixed(4)},${y8.toFixed(4)});return ${_8.toFixed(4)}-length(max(q,0.))-min(max(q.x,q.y),0.);}`,S8=e=>y8+Math.sqrt(Math.max(_8*_8-Math.max(Math.abs(e)-v8,0)**2,0)),C8=e=>.19*Math.sin(e*1.15+.8)+.09*Math.sin(e*2.6+2)+.035*Math.sin(e*5.3),w8=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},T8=e=>e*e*(3-2*e),E8=e=>Math.min(1,Math.max(0,e));function ex(e,t){let n=Math.floor(e),r=Math.floor(t),i=T8(e-n),a=T8(t-r);return(w8(n,r)*(1-i)+w8(n+1,r)*i)*(1-a)+(w8(n,r+1)*(1-i)+w8(n+1,r+1)*i)*a}var tx=(e,t)=>ex(e,t)*.52+ex(e*2.03+9,t*2.03+4)*.27+ex(e*4.1+3,t*4.1+8)*.14+ex(e*8.3,t*8.3)*.07,nx=(e,t)=>{let n=(e,t)=>1-Math.abs(ex(e,t)*2-1);return n(e,t)**2*.62+n(e*2.1+5,t*2.1)**2*.26+n(e*4.3,t*4.3+7)*.12},rx=[(e,t)=>.12+1.25*Math.max(0,tx(e*.55,t*.55)-.22),(e,t)=>{let n=T8(E8((tx(e*.6+40,t*.6+3)-.47)*9));return .12+.28*(1-Math.abs(Math.sin(t*1.5+tx(e*.7,t*.7)*5)))+.75*n},(e,t)=>.03+.3*Math.max(0,tx(e*.9+20,t*.9)-.42),(e,t)=>.1+2.5*nx(e*.42+2.6,t*.42+1.2)**1.7,(e,t)=>.12+1.1*Math.max(0,tx(e*.5+60,t*.5+11)-.25),(e,t)=>.06+1.5*nx(e*.5+21,t*.5+4)**1.8];function ix(e,t){let n=T8(E8(Math.hypot(Math.max(Math.abs(e)-g8[0],0),Math.max(Math.abs(t)-g8[1],0))/1.9));if(!n)return 0;let r=Math.min(s8-.51,Math.max(-.49,e/d8+c8-.5)),i=Math.max(0,Math.floor(r)),a=Math.min(s8-1,i+1),o=T8(E8((r-i-.5)*2.4+.5)),s=rx[ny(s8,i)](e,t)*(1-o)+rx[ny(s8,a)](e,t)*o;return n*(t>0?1-.65*E8(t/5):1)*s*T8(E8(b8(e,t)/1.5))}function ax(e,t){let n=e===0?-p8:(e-c8)*d8,r=e===s8-1?p8:(e+1-c8)*d8,i=Math.round((r-n)/t),a=Math.round(u8*2/t),o=[],s=[],c=[],l=.04;for(let t=0;t<=i;t++){let u=t/i,d=n+(r-n)*u,f=(e===0?u:1)*(e===s8-1?1-u:1);for(let e=0;e<=a;e++){let n=2*e/a-1,r=d-f*C8(n*S8(d)),u=n*S8(r),p=new M(ix(r-l,u)-ix(r+l,u),2*l,ix(r,u-l)-ix(r,u+l)).normalize();if(o.push(r,ix(r,u),u),s.push(p.x,p.y,p.z),t<i&&e<a){let n=t*(a+1)+e,r=n+a+1;c.push(n,n+1,r,r,n+1,r+1)}}}let u=new ca;return u.setAttribute(`position`,new xi(o,3)),u.setAttribute(`normal`,new xi(s,3)),u.setIndex(c),u}var ox=`
vec3 land(vec2 p){
  float ln=clamp(floor((p.x+wob(p))/${d8.toFixed(2)}+${c8}.),0.,${s8-1}.),id=${o8?`ln<1.5?ln:ln<3.5?ln+2.:ln-2.`:`ln`},h=vW.y,cliff=smoothstep(.12,.34,1.-normalize(vN).y);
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
`,sx=`
float wob(vec2 p){return .19*sin(p.y*1.15+.8)+.09*sin(p.y*2.6+2.)+.035*sin(p.y*5.3);}
vec4 ink(vec2 p){
  float c=vW.y*7.,line=smoothstep(1.3,.4,abs(fract(c+.5)-.5)/max(fwidth(c),.0001))*step(.35,c)*.22;
  float x=p.x+wob(p),bx=abs(x-clamp(floor(x/${d8.toFixed(2)}+.5),-${c8-1}.,${c8-1}.)*${d8.toFixed(2)});
  float dash=smoothstep(.0,.06,abs(fract(p.y/.62)-.5)-.17);
  float edge=smoothstep(.034,.018,bx)*dash;
  float y=p.y+(vn(vec2(p.x*.9,3.))-.5)*.2,front=smoothstep(.045,.025,abs(y));
  float k=p.x/1.05,dir=mod(floor(k),2.)*2.-1.,ty=y*dir; // askerî haritalardaki cephe dişleri
  front=max(front,step(0.,ty)*smoothstep(0.,.03,(.21-ty)*.75-abs(fract(k)-.5)*1.05));
  return vec4(line,edge,front,smoothstep(.09,.03,bx));
}
`;async function cx(e){let t=e.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();do await new Promise(e=>setTimeout(e,15));while(t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED);t.deleteSync(n)}async function lx(e,t,n,r,i,a={},s=1){let c=Math.min(2048,e.capabilities.maxTextureSize),l=new Ct(c,c,{count:2,generateMipmaps:!0,minFilter:o,anisotropy:Math.min(4,e.capabilities.getMaxAnisotropy())}),u=new tf({glslVersion:`300 es`,side:2,uniforms:{uTime:{value:0},...a},vertexShader:`out vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=vec4(position.x/${(n*s).toFixed(4)},-position.z/${n.toFixed(2)},-position.y*.02,1.);}`,fragmentShader:`uniform float uTime;in vec3 vW,vN;layout(location=0) out vec4 oC;layout(location=1) out vec4 oN;${s3}float bump=0.,wet=0.;${r}
      void main(){
        vec3 c;${i}
        vec3 n=normalize(vN),sx=dFdx(vW),sy=dFdy(vW),r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);
        n=normalize(abs(det)*n-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));
        oC=vec4(sqrt(clamp(c,0.,1.)),wet);oN=vec4(n*.5+.5,1.);
      }`}),d=new dr;for(let e of t){let t=new I(e,u);t.frustumCulled=!1,d.add(t)}let f=e.shadowMap.needsUpdate,p=new vp;return e.setRenderTarget(l),e.compile(d,p),e.setRenderTarget(null),await cx(e),e.setRenderTarget(l),e.render(d,p),e.setRenderTarget(null),e.shadowMap.needsUpdate=f,u.dispose(),l.textures}async function ux(e,t){let n=1024,r=Object.assign(document.createElement(`canvas`),{width:n,height:n}),i=r.getContext(`2d`),a=n/2/u8;i.fillRect(0,0,n,n),i.setTransform(1/m8,0,0,1,n/2,n/2);for(let[e,t,n]of b5){let r=e*a,o=t*a,s=(n*1.35+.07)*a,c=i.createRadialGradient(r,o,0,r,o,s);c.addColorStop(0,`rgba(255,255,255,.75)`),c.addColorStop(.55,`rgba(255,255,255,.5)`),c.addColorStop(1,`rgba(255,255,255,0)`),i.fillStyle=c,i.fillRect(r-s,o-s,2*s,2*s)}let o=new _c(r),s=await lx(e,t,u8,sx+ox+`uniform sampler2D tFoot;`,`
  c=land(vW.xz);c*=1.-.46*smoothstep(.32,.85,dot(c,vec3(.33))); // kum ve buz göz almasın
  c*=1.-texture(tFoot,vec2(.5)+vec2(vW.x/${m8.toFixed(5)},-vW.z)/${(u8*2).toFixed(2)}).r*vec3(.62,.58,.5);
  vec4 k=ink(vW.xz);
  c=mix(c,hex(58.,40.,24.),max(k.x,k.w*.5));
  c=mix(c,hex(246.,232.,198.),max(k.y*.75,k.z*.8));`,{tFoot:{value:o}},m8);return o.dispose(),s}var dx=23,fx=()=>(dx=dx*16807%0x7fffffff)/0x7fffffff,px=(e,t)=>e+fx()*(t-e),mx=e=>e[Math.floor(fx()*e.length)],hx=(e,t,n,r=12)=>new wc(e,t,n,r),gx=(e,t,n)=>new xc(e,t,n);function U(e,t,n,r,i,a){e.computeBoundingBox();let{min:o,max:s}=e.boundingBox,c=e.index?e.toNonIndexed():e,l=c.attributes.position,u=Array.from({length:l.count},(e,t)=>(l.getY(t)-o.y)/(s.y-o.y||1)),d=H(c,`#fff`,r,i,a),f=new F(t),p=new F(n),m=new F;return u.forEach((e,t)=>m.lerpColors(f,p,e).toArray(d.attributes.color.array,t*3)),d}function _x(e,t,n=3){let r=e.attributes.position,i=new M,a=fx()*50;for(let e=0;e<r.count;e++)i.fromBufferAttribute(r,e),i.multiplyScalar(1+(ex(i.x*n+a,i.y*n+i.z*n*1.7+a)-.5)*t),r.setXYZ(e,i.x,i.y,i.z);return e.computeVertexNormals(),e}var vx=e=>_x(_x(new gd(e,15,11),.5,2.6/e),.3,8/e);function yx(e,t){let n=new Tc(e,t,16,3,!0),r=n.attributes.position,i=fx()*9;for(let e=0;e<r.count;e++){let n=.5-r.getY(e)/t,a=Math.atan2(r.getZ(e),r.getX(e)),o=1+n*(.2*Math.cos(a*8)+.25*(ex(Math.cos(a)*2+i,Math.sin(a)*2+i)-.5));r.setXYZ(e,r.getX(e)*o,r.getY(e)-n*n*.12*t*Math.cos(a*8),r.getZ(e)*o)}return n.computeVertexNormals(),n}var bx=e=>()=>{let t=px(.3,.46),[n,r]=mx(e);return[U(hx(.022,.035,t*.6,6),`#4a3526`,`#6d4f38`,[0,t*.25,0]),U(vx(t*.42),n,r,[0,t*.72,0],[0,fx()*6,0],[1,.95,1]),U(vx(t*.27),n,r,[t*.26,t*.56,t*.1])]},xx=bx([[`#2c4a22`,`#7c9a44`],[`#30502a`,`#8ba850`],[`#3a5524`,`#a0a94e`]]),Sx=bx([[`#6a1f16`,`#d8562c`],[`#7a3414`,`#ec8c34`],[`#6e4a14`,`#e8b444`],[`#5c1a1c`,`#c23e2e`]]),Cx=e=>()=>{let t=px(.42,.72),n=e?[`#2f4a4c`,`#dfeaf0`]:[`#1f3a26`,`#4f7a42`];return[U(hx(.02,.035,t*.3,6),`#3f2f26`,`#5c4636`,[0,t*.12,0]),...[[.3,.28,.36],[.48,.23,.34],[.66,.17,.32],[.84,.1,.32]].map(([e,r,i])=>U(yx(t*r,t*i),n[0],n[1],[0,t*e,0],[0,fx()*6,0]))]},wx=()=>{let e=px(.24,.4),t=[`#35603c`,`#7fa862`];return[U(new Sc(e*.12,e*.8,4,9),...t,[0,e*.5,0]),U(new Sc(e*.075,e*.3,4,8),...t,[e*.27,e*.68,0]),U(new Sc(e*.07,e*.16,4,8),...t,[e*.14,e*.52,0],[0,0,1.57]),U(new Sc(e*.07,e*.2,4,8),...t,[-e*.24,e*.52,0]),U(new Sc(e*.065,e*.1,4,8),...t,[-e*.12,e*.4,0],[0,0,1.57])]},Tx=()=>{let e=px(.45,.65);return[U(new yd(new ul([[0,0,0],[.04,e*.5,0],[.13,e,0]].map(e=>new M(...e))),8,.022,7),`#5a4028`,`#947048`),...Array.from({length:7},(t,n)=>{let r=n*.9;return U(new gd(.17,8,5),`#3f6a30`,`#86a84c`,[.13+Math.cos(r)*.13,e-.02,Math.sin(r)*.13],[0,-r,-.45],[1,.12,.28])})]},Ex=(e,t)=>()=>{let n=px(.05,.13);return[U(_x(new gd(n,16,12),.7,2/n),e,t,[0,n*.35,0],[0,fx()*6,0],[1.2,.75,1])]},e5=()=>Array.from({length:5},()=>{let e=px(.16,.34);return U(hx(.005,.011,e,5),`#4c5a2c`,`#a3a45c`,[px(-.07,.07),e/2,px(-.07,.07)],[px(-.2,.2),0,px(-.2,.2)])}),t5=(e,t)=>new yd(new ul(e.map(e=>new M(...e))),9,t,7),n5=()=>{let e=[`#2c2426`,`#6b5a52`];return[U(t5([[0,0,0],[.03,.2,0],[-.04,.4,.02],[.05,.64,0]],.03),...e),U(t5([[-.02,.32,0],[-.16,.42,.03],[-.2,.6,0]],.016),...e),U(t5([[0,.22,0],[.15,.32,.03],[.22,.5,.02]],.015),...e),U(t5([[.02,.52,0],[.14,.62,-.05],[.13,.76,-.04]],.012),...e)]},r5=()=>{let e=px(.7,1.25);return[U(hx(.02*e,.032*e,.16*e,8),`#9c9078`,`#ddd2b8`,[0,.07*e,0]),U(new gd(.095*e,14,8,0,6.3,0,1.7),`#7c2f58`,`#c4648f`,[0,.13*e,0],[0,0,.12],[1,.8,1])]},i5=()=>Array.from({length:4},()=>{let e=px(.16,.5);return U(new Tc(e*.16,e,6),`#5f9cc0`,`#e8f6fc`,[px(-.13,.13),e*.42,px(-.1,.1)],[px(-.35,.35),fx()*3,px(-.35,.35)])}),a5=[`#756e66`,`#b9b0a2`],o5=[`#6d2c22`,`#a9503a`],s5=(e,t,n,r,i=o5)=>[U(hx(r,r*1.12,n,16),...a5,[e,n/2,t]),U(hx(r*1.22,r*1.05,.07,16),...a5,[e,n,t]),U(new Tc(r*1.35,r*2.6,16),...i,[e,n+r*1.3,t])],c5=()=>[U(gx(.9,.34,.7),...a5,[0,.17,0]),...Array.from({length:7},(e,t)=>[-.35,.35].map(e=>U(gx(.07,.07,.05),...a5,[-.39+t*.13,.37,e]))).flat(),U(gx(.36,.78,.34),...a5,[.05,.39,-.05]),U(new Tc(.31,.34,4),...o5,[.05,.95,-.05],[0,Math.PI/4,0]),U(gx(.15,.2,.03),`#2a1c14`,`#4a3324`,[0,.1,.355]),...s5(-.45,.35,.52,.1),...s5(.45,.35,.52,.1),...s5(-.45,-.35,.62,.11),...s5(.45,-.35,.58,.11),U(hx(.007,.007,.34,5),`#4a3324`,`#6a4a34`,[.05,1.26,-.05]),U(gx(.17,.1,.012),`#c08a2c`,`#ecc05c`,[.14,1.37,-.05])],l5=()=>{let e=px(.8,1.15);return[U(gx(.2*e,.13*e,.15*e),`#a0907a`,`#e4d8c0`,[0,.065*e,0]),U(hx(.001,.125*e,.11*e,4),...o5,[0,.18*e,0],[0,Math.PI/4,0],[1.25,1,.95])]},u5=e=>()=>[U(new Tc(.62*e,.72*e,4,9),`#a87444`,`#eccb90`,[0,.35*e,0],[0,Math.PI/4+.2,0]),...[.12,.27,.42,.56].map(t=>U(new Tc((.64-t*.86)*e,.03,4),`#8d5f38`,`#c99a62`,[0,t*e,0],[0,Math.PI/4+.2,0]))],d5=()=>{let e=mx([[`#7a3a2c`,`#c87a4c`],[`#8a7a5c`,`#e6d4a8`]]);return[U(new Tc(.15,.19,9),...e,[0,.09,0]),U(hx(.006,.006,.1,5),`#4a3324`,`#6a4a34`,[0,.22,0])]},f5=()=>[...[-.13,.13].flatMap(e=>[-.1,.1].map(t=>U(hx(.013,.016,.26,6),`#2e241c`,`#5c4836`,[e,.13,t]))),U(gx(.36,.03,.3),`#3f3226`,`#6b5540`,[0,.26,0]),U(gx(.26,.19,.21),`#4c3c2c`,`#85694c`,[0,.37,0]),U(hx(.001,.25,.22,4),`#3f4226`,`#8a8650`,[0,.57,0],[0,Math.PI/4,0],[1.1,1,.95]),U(gx(.06,.08,.01),`#ffb24a`,`#ffdf90`,[0,.36,.111])],p5=()=>[0,1.1,2.3,3.6,5].flatMap((e,t)=>[U(_x(gx(.1,t===2?.2:.36,.07),.25,9),`#474a42`,`#8f9280`,[Math.cos(e)*.3,t===2?.1:.18,Math.sin(e)*.3],[t===3?.3:0,-e,0])]),m5=()=>[U(hx(.2,.25,.8,18),`#5f7486`,`#c4d6e2`,[0,.4,0]),U(hx(.26,.21,.09,18),`#8fa8ba`,`#e6f0f6`,[0,.82,0]),U(new Tc(.25,.5,18),`#33597c`,`#9cc6e0`,[0,1.1,0]),U(gx(.5,.26,.36),`#5f7486`,`#c4d6e2`,[.28,.13,.06]),...s5(.52,.16,.42,.085,[`#33597c`,`#9cc6e0`]),...[0,2.1,4.2].map(e=>U(gx(.04,.09,.02),`#ffb24a`,`#ffdf90`,[Math.sin(e+.5)*.215,.55,Math.cos(e+.5)*.215],[0,e+.5,0]))],h5=()=>{let e=new fd([[.98,0],[.74,.2],[.5,.52],[.33,.86],[.25,1.02],[.17,.98],[.14,.86],[0,.84]].reverse().map(([e,t])=>new j(e,t)),48),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=Math.atan2(t.getZ(e),t.getX(e)),r=1+.09*Math.sin(n*9+t.getY(e)*3)*(1-t.getY(e)*.6)+.12*(ex(Math.cos(n)*2+5,Math.sin(n)*2+t.getY(e)*3)-.5);t.setX(e,t.getX(e)*r),t.setZ(e,t.getZ(e)*r)}e.computeVertexNormals();let n=(e,t)=>new yd(new ul([[.2,1],[.32,.88],[.5,.55],[.72,.24],[t,.03]].map(([t,n],r)=>new M(Math.cos(e+Math.sin(r*1.7)*.13)*t,n,Math.sin(e+Math.sin(r*1.7)*.13)*t))),22,.035,7);return[U(e,`#2b2629`,`#7c6c68`),U(hx(.17,.17,.02,20),`#ff8a2a`,`#ffd070`,[0,.92,0]),...[1.2,2.3,4.6].map((e,t)=>U(n(e,.95+t*.08),`#e2480f`,`#ffc050`))]},g5=()=>Array.from({length:4},()=>{let e=px(.14,.42);return U(new Tc(e*.2,e,5),`#1c181f`,`#7a6f84`,[px(-.13,.13),e*.42,px(-.1,.1)],[px(-.35,.35),fx()*3,px(-.35,.35)])}),_5=[{one:[[c5,-9.35,-3.7,1.15,.5],[l5,-8.95,1.1,1.1,.3],[l5,-9.22,1.45,1.1,1.2],[l5,-8.84,1.7,1,2.2],[l5,-9.28,.8,1.05,.9],[l5,-9.05,2.1,1.1,0]],many:[[[xx,xx,Cx()],-6.4,-8,1.6,1.3,46],[[xx,Cx()],-9.42,-1.4,.9,.9,20],[[xx],-9.55,4,.8,1.6,22],[[xx],-6.6,8,1.6,.9,18],[[xx],-4.9,0,.12,.5,4],[[xx],-8.2,3.2,.12,1.6,6],[[xx],-8.2,-3.2,.12,1.4,6]]},{one:[[u5(1.1),-3.36,-8,1,0],[u5(.7),-1.81,-7.6,1,.1],[d5,-.94,-8.4,1.2,0],[d5,-.6,-8,1,0],[d5,-1.28,-7.95,1,0],[Tx,-.81,7.7,1,0],[Tx,-.47,8.2,1.1,2],[Tx,-1.21,8.4,.9,4]],many:[[[wx,wx,Ex(`#7a4a2c`,`#d09a62`)],-2.55,-7.2,1.4,.6,9],[[Ex(`#7a4a2c`,`#d09a62`),wx],-4.5,2.6,.12,1.4,6],[[Ex(`#7a4a2c`,`#d09a62`)],-4.5,-4.2,.12,.8,5],[[wx],-1.88,7.7,1,.7,6]]},{one:[[f5,1.54,-7.8,1.25,.2],[p5,3.49,-8.2,1.1,0],[n5,.81,-7.4,1.1,0],[n5,2.55,-7.2,.95,2],[n5,.67,-8.7,1.2,4],[n5,4.03,-7.1,.9,1],[n5,.94,7.6,1,0]],many:[[[e5,e5,r5],2.42,-7.6,1.4,.9,26],[[e5,r5],.16,-4,.1,1.2,7],[[e5],.16,2.6,.1,1.4,7],[[e5,r5],2.28,7.6,1.4,.8,16]]},{one:[[m5,8.95,-1.1,1.1,-.5]],many:[[[Cx(!0)],6.1,-7.3,1.2,.7,20],[[Cx(!0)],8.61,1.6,.5,1.2,14],[[Cx(!0)],8.57,-3.6,.4,1.4,12],[[i5],4.85,-4,.1,1.3,5],[[i5,Ex(`#7f94a6`,`#dfeaf2`)],4.85,2.8,.1,1.5,6],[[Cx(!0)],6.6,7.8,1.6,.8,14],[[i5],8.2,4,.12,1.2,4]]},{one:[[f5,-1.3,-8.3,1.15,.4],[p5,-3.4,-8.6,1.1,.5],[l5,-2.9,8.1,1.1,.4],[l5,-2.35,8.45,1,1.5]],many:[[[Sx],-2.25,-8.1,1.9,1.1,40],[[Sx],-2.25,8.3,1.9,.8,24],[[Sx,Sx,r5],-4.35,3,.1,1.5,7],[[Sx],-4.35,-3.4,.1,1.5,7]]},{one:[[h5,2.5,-8.5,1.35,.3],[n5,1,-7.6,1,0],[n5,4,-7.5,1.1,2],[n5,1.2,8,.9,1]],many:[[[g5,Ex(`#2a2629`,`#7d7076`)],2.25,-7.7,1.8,.9,16],[[g5,Ex(`#2a2629`,`#7d7076`)],2.25,8,1.8,.8,14],[[Ex(`#2a2629`,`#7d7076`),g5],.15,3,.1,1.5,6],[[g5],.15,-3.6,.1,1.4,5]]}],v5=e=>{let t=ny(s8,e);return t>3?0:h8[e]-[-6.6,-2.35,2.35,6.6][t]},y5=[-1,1].flatMap(e=>l8.map(t=>[h8[t]+1.34,e*3.2])),b5=[];function x5(e){let t=[],n=(e,n,r,i,a)=>{if(b8(n,r)<.45||y5.some(([e,t])=>Math.hypot(n-e,r-t)<1.05)||h8.some(e=>[1.65,4.75].some(t=>Math.hypot(n-e,Math.abs(r)-t)<1.4)))return;let o=new Et().compose(new M(n,ix(n,r)-.02,r),new at().setFromAxisAngle(new M(0,1,0),a),new M(i,i,i)),s=e().map(e=>e.applyMatrix4(o)),c=new Er;for(let e of s)e.computeBoundingBox(),c.union(e.boundingBox);b5.push([n,r,Math.max(c.max.x-c.min.x,c.max.z-c.min.z)*.5]),t.push(...s)},r=_5[ny(s8,e)],i=v5(e);for(let[e,t,...a]of r.one)n(e,t+i,...a);for(let[e,t,a,o,s,c]of r.many)for(let r=0;r<c;r++)n(mx(e),t+i+px(-o,o),a+px(-s,s),px(.85,1.2),fx()*6.3);return t}var S5=e=>R[e].atk>1,C5=e=>`${e}’${/[aeıioöuü]$/i.test(e)?`y`:``}l${/[aıou][^aeıioöuü]*$/i.test(e)?`a`:`e`}`,w5=[{n:2,text:`2 maç kazan`,count:e=>+e.won},{n:60,text:`Toplam 60 hasar ver`,count:e=>e.dmg},{n:8,text:`8 yetenek, alan ya da ruh kullan`,count:e=>e.powers},{n:10,text:`10 rakip kart devir`,count:e=>e.down},{n:6,text:`6 destek kartı oyna`,count:e=>e.support},{n:3,text:`Sefer’de 3 kavga kazan`,count:e=>+(e.won&&e.sefer)},{n:3,text:`3 maç bitir`,count:()=>1}],T5=e=>S5(e)?{n:12,id:e,text:`${C5(R[e].name)} 12 hasar ver`,count:t=>t.cards[e]?.dmg??0}:{n:3,id:e,text:`Sahaya 3 kere ${R[e].name} koy`,count:t=>t.cards[e]?.played??0},E5=(e=new Date)=>e.getMonth()===11&&e.getDate()>=20?e.getFullYear()+1:!e.getMonth()&&e.getDate()<=5?e.getFullYear():0,e7=[{name:`Maaş Günü`,text:`İlk turda herkese 4 fazla enerji.`,rule:{energy:4}},{name:`Protein Günü`,text:`Bütün kartlar +1 saldırı.`,rule:{atk:1}},{name:`Kask Zorunlu`,text:`Konan her kart 2 kalkanla gelir.`,rule:{ward:2}},{name:`Son Nefes`,text:`İki taraf da 12 canla başlar.`,rule:{hp:12,full:12}},{name:`Uzun Gece`,text:`İki taraf da 40 canla başlar.`,rule:{hp:40,full:40}},{name:`Herkes Sinirli`,text:`Bütün kartlar +2 saldırı.`,rule:{atk:2}},{name:`Zırhlı Kavga`,text:`Kartlar +1 saldırı ve 3 kalkanla gelir.`,rule:{atk:1,ward:3}}],t7=e=>e7[r7(e,e7.length)],n7=e=>Math.round(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5),r7=(e,t)=>(e%t+t)%t,i7=e=>[T5(ay[r7(e*4,ay.length)].id),w5[r7(e*2,w5.length)],w5[r7(e*2+1,w5.length)]];function a7(e,t=new Date){let n=n7(t),r=e?.day===n&&Array.isArray(e.n)&&e.n.length===3&&e.n.every(e=>Number.isFinite(e)&&e>=0);return{day:n,n:r?[...e.n]:[0,0,0],...r&&e.mac===!0&&{mac:!0}}}function o7(e,t,n,{won:r,sefer:i}){let a={won:r,sefer:i,dmg:t.dmg[n],down:t.down[n],powers:0,support:0,cards:{}},o=new Set;for(let e of t.cards(n)){let t=a.cards[sy(e.id)]??={dmg:0,played:0};t.dmg+=e.dmg}for(let t of e)t.t===`play`&&t.owner===n&&(o.add(t.uid),a.cards[sy(t.id)].played++),[`domain`,`stand`,`skill`].includes(t.t)&&o.has(t.uid)&&a.powers++,[`event`,`place`].includes(t.t)&&t.p===n&&a.support++;return a}function s7(e,t,n,r,i,a=``){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vN,vL;uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vL=position;`+a).replace(`#include <project_vertex>`,`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;vN=mat3(modelMatrix)*objectNormal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vN,vL;
`+n).replace(`#include <color_fragment>`,`#include <color_fragment>
`+r).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+i)},e.customProgramCacheKey=()=>n+r+i+a,e}var c7=E5()>0,l7=e=>c7?e:``,u7=p8-u8,d7=(v8+y8+_8*Math.PI/2)/(Math.PI/2),f7=`float around(vec2 p){vec2 q=abs(p)-vec2(${v8.toFixed(4)},${y8.toFixed(4)});
    float s=q.x<0.&&q.y>q.x?q.x+${v8.toFixed(4)}:q.y<0.?${(v8+_8*Math.PI/2).toFixed(4)}-q.y:${v8.toFixed(4)}+${_8.toFixed(4)}*atan(q.x,q.y);
    float a=s/${d7.toFixed(4)};return sign(p.x+1e-6)*(p.y<0.?a:3.14159-a);}`,p7=e=>{let t=e.attributes.position,n=e=>Math.abs(e)<1e-4?0:Math.sign(e);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getZ(e),a=Math.hypot(r,i),o=Math.min(1,a/u8),s=(a-(u8-_8)*o)/a;t.setX(e,n(r)*v8*o+r*s),t.setZ(e,n(i)*y8*o+i*s)}return e},m7=-4.4,h7=-60,g7=`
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
`,_7=(e,t,n)=>new xc(e,t,n),v7=118,y7=34,b7=(e,t)=>{let n=0,r=.5,i=1;for(let a=0;a<5;a++){let a=(1-Math.abs(ex(e,t)*2-1))**2;n+=a*r*i,i=E8(a*1.6),e=e*2.07+11.3,t=t*2.07+5.7,r*=.5}return n};function x7(e,t){let n=Math.hypot(e,t),r=v7+(ex(e*.04+7,t*.04)-.5)*46;return m7+T8(E8((n-y7)/40))*((ex(e*.045,t*.045)-.45)*3.6+(ex(e*.16,t*.16)-.5)*1.3)-Math.max(0,n-r+12)**1.6*.55}function S7(e,t){let n=Math.hypot(e,t),r=T8(E8((n-230)/190))*(1-.35*T8(E8((n-720)/160))),i=ex(e*.006+3,t*.006+9)*.7;return-96+r*(44+128*b7(e*.0046+i+2.3,t*.0046-i+6.1)**1.35+34*Math.exp(-((e-60)**2+(t+520)**2)/14e3))}function C7(e,t,n,r,i=0,a=Math.PI*2){let o=[],s=[],c=[],l=new M;t.forEach((t,u)=>{for(let d=0;d<=n;d++){let f=i+d/n*(a-i),p=Math.sin(f)*t,m=Math.cos(f)*t,h=e(p,m);if(o.push(p,h,m),l.set(h-e(p+r,m),r,h-e(p,m+r)).normalize(),s.push(l.x,l.y,l.z),u&&d<n){let e=u*(n+1)+d,t=e-n-1;c.push(t,e,t+1,t+1,e,e+1)}}});let u=new ca;return u.setAttribute(`position`,new xi(o,3)),u.setAttribute(`normal`,new xi(s,3)),u.setIndex(c),u}var w7=7,T7=()=>(w7=w7*16807%0x7fffffff)/0x7fffffff,E7=(e,t)=>e+T7()*(t-e);function e9(e,t,n,r,i,a){let o=new md(1,1,e,t),s=o.attributes.position,c=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXYZ(e,...n(c.getX(e),c.getY(e)));o.computeVertexNormals();let l=Array.from({length:o.index.count},(e,t)=>[c.getX(o.index.getX(t)),c.getY(o.index.getX(t))]),u=U(o,r,i);return a&&l.forEach(([e,t],n)=>{let r=a(e,t);r&&r.toArray(u.attributes.color.array,n*3)}),u}var t9=e=>new F(e),n9=[`#3a2a1e`,`#7d5c40`],r9=[`#1c1a20`,`#5a5660`],i9=[`#8a5c22`,`#e6b659`],a9=(e,t,n,r=.16)=>[U(hx(r*.8,r,n,10),...n9,[e,n/2,t]),U(new gd(r*1.9,14,10),...i9,[e,n,t])],o9=(e,t,n,r)=>{let i=t9(n),a=t9(r),o=t9(`#17101a`),s=t9(`#c8963e`),c=t*.42,l=(e,t)=>e.clone().multiplyScalar(t),u=e=>Math.floor(e*12*2)%2?i:a,d=e=>Math.abs(Math.sin(e*Math.PI*12));return[e9(96,14,(n,r)=>{let i=n*6.2832,a=e*1.12*(1-r)**1.35+.15,o=1-.035*d(n)*(1-r);return[Math.sin(i)*a*o,c+(t-c)*r-.35*d(n)*(1-r),Math.cos(i)*a*o]},n,r,(e,t)=>t<.05?s:l(u(e),.72+.28*t)),e9(96,3,(t,n)=>{let r=t*6.2832;return[Math.sin(r)*e*1.13,c-.3*d(t)-(1-n)*(.7+.8*d(t*2)),Math.cos(r)*e*1.13]},n,r,(e,t)=>t<.3?s:u(e)),e9(120,6,(t,n)=>{let r=t*6.2832,i=e*(.97+.025*Math.sin(t*6.2832*12*3));return[Math.sin(r)*i,c*n,Math.cos(r)*i]},n,r,(e,t)=>Math.abs(e-.5)>.5-.035*(1.25-t)?o:l(u(e),.45+.4*t)),...a9(0,0,t+2.4,.17),e9(10,2,(e,n)=>[e*3.4,t+.9+(n-.5)*(1.3-e*1.2)+Math.sin(e*5)*.12,Math.sin(e*6)*.25],...i9)]},s9=(e,t,n)=>{let r=[`#6e6250`,`#cdbd9c`];return[...[-1,1].map(i=>e9(16,8,(r,a)=>[(r-.5)*e,n*a-Math.sin(r*Math.PI)*.35*a,i*t*(1-a)*(1+.16*Math.sin(a*Math.PI))+i*.03],...r)),...[-1,1].map(i=>e9(8,8,(r,a)=>{let o=n*a*(1-Math.abs(r-.5)*.02);return[i*e*.485,o,(r-.5)*2*t*(1-a)]},...r,(e,t)=>i>0&&Math.abs(e-.5)<.16*(1-t*.6)?t9(`#1a1418`):null)),U(hx(.13,.13,e+1.2,8),...n9,[0,n,0],[0,0,Math.PI/2])]},c9=()=>[U(new fd([[0,0],[1.35,0],[1.62,.9],[1.72,2],[1.62,3.1],[1.35,4],[1.2,4],[1.2,3.85],[0,3.85]].map(([e,t])=>new j(e,t)),26),...n9,[0,0,0]),...[[.45,1.5],[1.3,1.7],[2.7,1.7],[3.55,1.5]].map(([e,t])=>U(new vd(t,.07,6,30),...r9,[0,e,0],[Math.PI/2,0,0],[1,1,2.4]))],l9=e=>[U(_7(3*e,3*e,3*e),`#4a3626`,`#8a6848`,[0,1.5*e,0]),...[-1,1].flatMap(t=>[-1,1].flatMap(n=>[U(_7(.4*e,3.1*e,.4*e),...n9,[t*1.4*e,1.5*e,n*1.4*e]),U(_7(3.1*e,.36*e,.4*e),...n9,[0,(1.5+t*1.36)*e,n*1.42*e]),U(_7(.4*e,.36*e,3.1*e),...n9,[t*1.42*e,(1.5+n*1.36)*e,0])]))],u9=()=>[...[-4,4].flatMap(e=>[-.5,.5].map(t=>U(hx(.17,.2,7,8),...n9,[e,3.2,0],[t,0,0]))),U(hx(.16,.16,9.4,8),...n9,[0,5.6,0],[0,0,Math.PI/2]),...[-3,-1.7,-.4,.9,2.2,3.4].flatMap((e,t)=>{let n=11+t%3*.8;return[U(hx(.09,.1,n,8),...n9,[e,n*.49,.45],[-.13,0,0]),U(new Tc(.26,1.5,4,1),`#6c6e78`,`#d4d8e0`,[e,n*.98+.5,.45-n*.064],[-.13,.78,0],[1,1,.45])]}),...[[-2.4,`#4a2a5c`,`#7a4c94`],[1.6,`#6c2028`,`#a84440`]].flatMap(([e,t,n])=>[U(new gd(1.75,26,12,0,6.3,0,1.1),t,n,[e,1.75,.95],[1.32,0,0],[1,.42,1]),U(new vd(1.56,.12,8,34),...i9,[e,1.85,1.35],[-.25,0,0]),U(new gd(.4,14,8),...i9,[e,1.95,2])])],d9=()=>[...[0,2.09,4.19].map(e=>U(hx(.1,.13,4.7,8),...r9,[Math.sin(e)*.75,2.2,Math.cos(e)*.75],[Math.cos(e)*.24,0,-Math.sin(e)*.24])),U(new fd([[0,0],[.8,.12],[1.35,.6],[1.55,1.25],[1.68,1.3],[1.68,1.42],[1.45,1.42],[1.2,.95],[0,.95]].map(([e,t])=>new j(e,t)),30),...r9,[0,3.9,0]),U(new vd(.85,.07,6,24),...r9,[0,1.8,0],[Math.PI/2,0,0]),...Array.from({length:9},()=>U(_x(new gd(.34,8,6),.5,5),`#2a0f08`,`#e2561c`,[E7(-.8,.8),4.98,E7(-.8,.8)]))],f9=()=>[U(hx(1.5,1.42,.35,24),`#5a2028`,`#8c3a3c`,[0,2.5,0]),U(new vd(1.48,.07,6,28),...i9,[0,2.6,0],[Math.PI/2,0,0]),...[.5,2.07,3.64,5.21].map(e=>U(hx(.13,.17,2.5,8),...n9,[Math.sin(e)*1.05,1.2,Math.cos(e)*1.05],[-Math.cos(e)*.16,0,Math.sin(e)*.16]))],p9=(e=E7(17,34),t=e*E7(.17,.22))=>{let n=Math.round(e/1.75);return[U(hx(e*.006,e*.016,e,7),`#2c2019`,`#5c4636`,[0,e/2,0]),...Array.from({length:n},(r,i)=>{let a=i/n,o=t*(1-a)**.85+.35,s=e*(.12+.86*a),c=T7()*6,l=12+i%4;return e9(l*2,2,(t,n)=>{let r=t*6.2832+c,a=(1-n)*o*(Math.round(t*l*2)%2?.86+.14*Math.sin(t*40+i*9):.6);return[Math.sin(r)*a,s-(1-n)**1.5*o*.55+n*e*.05,Math.cos(r)*a]},`#4a6340`,`#182b22`)})]},m9=e=>[U(_x(new gd(e,22,15),.75,1.7/e),`#4d4a4c`,`#a09a94`,[0,e*.25,0],[0,T7()*6,0],[1.25,.72,1])],h9={h:25,R:5.6,deg:3,r:64};function g9(e,t,n,r,i){let a=[],o=[],s=[`#ff3b30`,`#ffb52e`,`#35d07f`,`#3d9bff`,`#ff5fd0`].map(t9),c=new M,l=(e,t,n,r,i=.24)=>a.push(U(new gd(i,8,6),r,r,[e,t,n])),u=[[-58,37],[-38,40],[-17,44],[18,44],[38,40],[58,37]].map(([e,n])=>{let[r,i]=t(e,n);return new M(r,x7(r,i)+13.3,i)});for(let e=0;e+1<u.length;e++){let[t,n]=[u[e],u[e+1]],r=Math.round(t.distanceTo(n)/1.5),i=t.distanceTo(n)*.11,a=e=>c.lerpVectors(t,n,e).setY(c.y-4*i*e*(1-e)).clone();o.push(U(new yd(new ul(Array.from({length:9},(e,t)=>a(t/8))),24,.035,4),`#15120f`,`#2a2420`));for(let t=1;t<r;t++){let{x:n,y:i,z:o}=a(t/r);l(n,i-.24,o,s[(e+t)%5])}}let[d,f]=t(h9.deg,h9.r),p=x7(d,f);for(let e=0;e<84;e++){let t=e/84,n=(h9.R*(1-t)**.85+.35)*.86,r=e*.62;l(d+Math.sin(r)*n,p+h9.h*(.12+.86*t)-n*.36,f+Math.cos(r)*n,s[e%5],.3)}for(let e of[0,Math.PI/4])a.push(U(new pd(1.15),`#ffd257`,`#ffe9a0`,[d,p+h9.h+.9,f],[0,0,e],[1,1,.35]));e(new I(y6(o),s7(new of({vertexColors:!0}),n,r,i,``))),e(new I(y6(a),s7(new of({vertexColors:!0}),n,r,`${i}diffuseColor.rgb*=.2;`,`totalEmissiveRadiance+=vColor.rgb*(1.+.65*sin(uTime*2.1+floor(vL.x*.7)*1.7+floor(vL.y*.7)*2.3))*mix(2.1,1.5,uDay)*(1.-uDim*.6);`)));let m=[],h=[];for(let e=0;e<1100;e++)m.push(E7(-62,62),E7(0,34),E7(-86,-17)),h.push(T7());let g=new ca;g.setAttribute(`position`,new xi(m,3)),g.setAttribute(`aS`,new xi(h,1)),e(new mc(g,new tf({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`attribute float aS;uniform float uTime;varying vec3 vW;
      void main(){vec3 q=position;q.y=${m7.toFixed(1)}+mod(q.y-uTime*(1.5+aS*1.3),34.);q.x+=sin(uTime*(.5+aS)+aS*40.)*1.1;q.z+=cos(uTime*.4+aS*70.)*.7;
      vW=q;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=projectionMatrix[1][1]*(150.+130.*aS)/-m.z;}`,fragmentShader:`varying vec3 vW;uniform float uFrom,uTo,uR,uDim,uDay;
      void main(){if((length(vW.xz)<uR*30.+uR*uR*uR*uR*9.?uTo:uFrom)>.5)discard;
      gl_FragColor=vec4(mix(vec3(.62,.7,.95),vec3(1.),uDay),smoothstep(.5,.12,length(gl_PointCoord-.5))*.85*(1.-uDim*.7));}`})),4).frustumCulled=!1}var _9=()=>new Promise(e=>setTimeout(e));async function v9(e,t,n){let r=new I(p7(new fd([[u8-.02,-.2],[u8-.02,.1],[u8+.06,.18],[u8+1.3,.18],[u8+1.42,.12],[u8+1.46,0],[u8+1.46,-.5],[u8+1.3,-.62],[u8+1.3,-.78],[u8+.9,-1],[u8-1.6,-1.35],[5.6,-2.1],[4.9,-2.9],[5.1,-3.7],[6,-4.15],[6.1,m7]].map(([e,t])=>new j(e,t)).reverse(),128)),s7(new of,t,`uniform float uTime;`+s3+g7+x8+f7,`
    vec2 p=vW.xz;float r=${u8.toFixed(2)}-inset(p),an=around(p),ra=r+${(d7-u8).toFixed(4)},top=smoothstep(.6,.9,vN.y);
    vec2 m=vec2(an*11.+vW.y*.6,mix(vW.y*2.2,r,top));
    float a=fbm(m*1.1),b=fbm(m*4.3+9.),vein=smoothstep(.035,.0,abs(fbm(m*.7+30.)-.5));
    vec3 c=mix(hex(46.,42.,52.),hex(92.,86.,94.),a*.8+b*.35)+vein*.05;
    float t=an/6.2832*120.,f=abs(fract(t+.5)-.5)*6.2832*ra/120.,n=floor(t+.5);
    float ten=step(abs(mod(n+.5,10.)-.5),.4),five=step(abs(mod(n+.5,5.)-.5),.4);
    float gold=smoothstep(.022,.008,f)*step(${(u8+1.1).toFixed(2)}-ten*.45-five*(1.-ten)*.25-.1,r)*step(r,${(u8+1.1).toFixed(2)});
    gold=max(gold,smoothstep(.03,.012,min(abs(r-${(u8+.2).toFixed(2)}),abs(r-${(u8+1.12).toFixed(2)}))));
    float q=an/1.5708,w=abs(fract(q+.5)-.5)*1.5708*ra; // dört yönün okları
    gold=max(gold,smoothstep(.0,.03,(r-${(u8+.32).toFixed(2)})*.42-w)*step(r,${(u8+.95).toFixed(2)})*step(.05,abs(w-(r-${(u8+.32).toFixed(2)})*.18)));
    gold*=top;gold=max(gold,smoothstep(.03,.015,abs(vW.y+.25)-.06)*(1.-top)*step(${u8.toFixed(1)},r)*step(.25,fract(an*19.)));
    c*=.72+.28*smoothstep(-1.4,.0,vW.y);
    diffuseColor.rgb=mix(c,hex(206.,158.,78.)*(.75+.4*b),gold);`,`
    // ibre: güneş gündüz altın, ay gece gümüş rengi iz bırakarak kenarda döner
    float at=mod(uClock-an-1.5708,6.2832);
    totalEmissiveRadiance+=mix(hex(190.,205.,255.),hex(255.,190.,80.),uDay)*top*(exp(-at*3.)*.32+smoothstep(.03,.01,min(at,6.2832-at))*1.6);`));r.receiveShadow=!0,r.castShadow=!0,e.add(r);let i=`float bump=0.;uniform float uFrom,uTo,uR,uTime,uDim;${s3}${g7}
    float dw(){return length(vW.xz)+(vn(vW.xz*.7+uTime*.6)-.5)*2.5;}`,a=`float d_=dw(),R_=uR*30.+uR*uR*uR*uR*9.;if((d_<R_?uTo:uFrom)>.5)discard;`,o=`if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;`,s=(t,n=1)=>(t.renderOrder=n,e.add(t),t),c=(e,t)=>Math.floor((Math.atan2(e,t)/(Math.PI*2)+1)*12)%12,l=Array.from({length:24},()=>[]),u=[],d=[],f=(e,t,n,r=0,i=1,a=0)=>{let o=new Et().compose(new M(t,x7(t,n)-.05,n),new at().setFromAxisAngle(new M(0,1,0),r),new M(i,i,i));l[c(t,n)+(Math.hypot(t,n)>45?12:0)].push(...e.map(e=>e.applyMatrix4(o))),a&&Math.hypot(t,n)<38&&d.push([t,n,a])},p=(e,t)=>[Math.sin(e*Math.PI/180)*(t+(t<45?u7:0)),-Math.cos(e*Math.PI/180)*t],m=e=>-e*Math.PI/180;for(let[e,t,n,r,i,a]of[[-25,76,11,17,`#4b3468`,`#cbbd9e`],[29,80,12,18,`#7a2a30`,`#cbbd9e`],[-58,72,9,14,`#cbbd9e`,`#7d6a4c`],[66,70,9,14,`#2f4a5e`,`#cbbd9e`]])f(o9(n,r,i,a),...p(e,t),m(e));for(let[e,t,n]of[[-41,60,1.2],[-9,92,1.9],[13,96,1.1],[44,58,2],[-80,52,1.4],[88,50,1.9],[-100,62,1.7],[108,60,1.3]])f(s9(11,4.4,7),...p(e,t),m(e)-Math.PI/2+(n-1.55));for(let e of[-31,31,-66,66,-112,112]){let[t,n]=p(e,20.5);f(d9(),t,n,e,1,2.4),u.push([t,.5999999999999996,n,3.4])}for(let[e,t,n]of[[-49,26,.2],[50,27,-.25]])f(u9(),...p(e,t),m(e)+n,1,4.6);for(let[e,t,n]of[[74,25,0],[81,27.5,0],[78,23,1],[-84,26,1],[-78,24,0],[-90,23.5,.8],[99,24,1.1]])f(n?l9(n):c9(),...p(e,t),e,1,2.6);f(l9(.7).map(e=>e.translate(.2,3,.1)),...p(78,23),.4);for(let e of[-94,-133,91,131])f(f9(),...p(e,15.2),e,1,1.9);for(let e=0;e<26;e++){let t=E7(27,104),n=E7(14,160)*(e%2?1:-1);f(m9(E7(.5,2.6)),...p(n,t),0,1,1.6)}for(let e=0;e<46;e++){let t=(e%2?1:-1)*(15+e/46*135+E7(-3,3));f(p9(),...p(t,E7(92,112)),T7()*6)}c7&&f(p9(h9.h,h9.R),...p(h9.deg,h9.r),0,1,0),await _9();let h=[];for(let[e,t,n]of[[-17,44,`#4b3468`],[18,44,`#7a2a30`],[-38,40,`#7a2a30`],[38,40,`#4b3468`],[-58,37,`#4b3468`],[58,37,`#7a2a30`]]){let[r,i]=p(e,t),a=m(e);f([...a9(0,0,13.5,.17),U(hx(.1,.1,4.6,8),...n9,[0,12.5,.1],[0,0,Math.PI/2]),U(hx(.7,.9,.3,16),...r9,[0,.15,0])],r,i,a,1,1.3),h.push(e9(16,30,(e,t)=>[(e-.5)*4,12.4-(1-t)*7.6-(1-Math.abs(e-.5)*2)*(1-t)*1.4,.3],`#fff`,`#fff`,(e,t)=>new F(e,t,+(n===`#7a2a30`))).applyMatrix4(new Et().makeRotationY(a).setPosition(r,x7(r,i),i)))}let g=`
    vec3 turf(vec2 p){ // yayla çimeni: açık koyu yamalar, kuru ot, toprak
      float a=fbm(p*.11),b=fbm(p*.9+7.),d=vn(p*vec2(7.,3.));
      vec3 c=mix(hex(66.,84.,44.),hex(128.,132.,76.),smoothstep(.25,.75,a*.6+b*.4));
      c=mix(c,hex(150.,136.,92.),smoothstep(.55,.8,b)*.45);
      ${l7(`c=mix(c,mix(hex(176.,190.,214.),hex(236.,241.,248.),.35+.65*fbm(p*.35+20.)),smoothstep(.2,.46,a*.65+b*.45)*.94);d=mix(d,.62,.7);`)}
      return c*(.78+.36*d);
    }`;await _9();let _=(e,t,n,r=1)=>Array.from({length:n+1},(i,a)=>e+(t-e)*(a/n)**r),[v,y]=await lx(n,[new Cc(35,48).rotateX(-Math.PI/2)],y7,g+x8,`
    vec2 p=vW.xz;float r=length(p);
    c=turf(p);bump=fbm(p*2.4)*.16+vn(p*vec2(9.,4.))*.05;
    float mud=smoothstep(29.,19.,r+(fbm(p*.35)-.5)*16.); // çiğnenmiş toprak
    vec3 soil=mix(hex(84.,66.,48.),hex(132.,108.,80.),fbm(p*1.3))*(.8+.35*vn(p*8.));
    c=mix(c,soil,mud*${c7?`smoothstep(.42,.66,fbm(p*.8+5.))*.8`:`.9`});bump=mix(bump,fbm(p*1.7)*.22,mud); // karda ancak ayak izlerinden toprak görünür
    vec2 g=p*1.1,i=floor(g);float pr=h21(i),pb=length(fract(g)-.5-(vec2(h21(i+3.),h21(i+8.))-.5)*.5)-.08-.14*pr; // çakıl
    float peb=smoothstep(.03,.0,pb)*step(.62,pr);c=mix(c,mix(hex(104.,98.,94.),hex(160.,150.,140.),h21(i+5.)),peb);bump+=peb*.08;
    // halı: bordo zemin, lacivert ve altın bordür, baklava dizisi
    vec2 H=vec2(${(17.4+u7).toFixed(2)},15.2),e=H-abs(p);float in_=min(e.x,e.y);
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
`)}`);s(new I(C7(x7,_(4,140,46,1.5),160,.4),s7(new of,{...t,tCol:{value:v},tNor:{value:y}},i+`uniform sampler2D tCol,tNor;`+g,`${a}
    vec2 p=vW.xz;float r=length(p),k=smoothstep(${29 .toFixed(1)},${33 .toFixed(1)},r);vec2 uv=vec2(.5)+vec2(p.x,-p.y)*${(.5/y7).toFixed(6)};vec3 c=vec3(0.);
    if(k<1.){c=texture2D(tCol,uv).rgb;c*=c;}
    if(k>0.){vec3 t=turf(p);t=mix(t,mix(hex(88.,82.,80.),hex(140.,132.,124.),vn(p*.8+vW.y)),smoothstep(.2,.4,1.-normalize(vN).y));c=mix(c,t,k);}
    diffuseColor.rgb=c;`,`if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;if(k<1.)normal=normalize(mix((viewMatrix*vec4(texture2D(tNor,uv).xyz*2.-1.,0.)).xyz,normal,k));`))).receiveShadow=!0,await _9();let b=`${a}{float gr=vn(vec2(vL.x+vL.z*.7,vL.y*.35)*6.)*.6+vn(vL.xy*2.3+vL.z)*.4;diffuseColor.rgb*=.74+.5*gr;}`,x=()=>new of({vertexColors:!0,side:2}),S=s7(x(),t,i,b+l7(`{float hot=1e3;${u.map(([e,,t])=>`hot=min(hot,length(vW.xz-vec2(${e.toFixed(2)},${t.toFixed(2)})));`).join(``)}
    diffuseColor.rgb=mix(diffuseColor.rgb,hex(228.,235.,245.)*.92,smoothstep(.36,.74,normalize(vN).y+(vn(vW.xz*1.7+vW.y)-.5)*.55)*.9*step(2.2,hot));}`),o);for(let e of l)e.length&&s(new I(y6(e),S));s(new I(y6(h),s7(x(),t,i,`${a}
    vec2 q=vec2(abs(vColor.r-.5)*4.,(vColor.g-.56)*8.2);vec3 gold=hex(206.,158.,78.);
    vec3 c=mix(hex(66.,46.,96.),hex(118.,38.,44.),vColor.b)*(.72+.35*vColor.g);
    float hx=max(q.x*.866+abs(q.y)*.5,abs(q.y)),lo=(vColor.g+.18*(1.-q.x*.5))*7.6; // altıgen arma, sivri uç
    float g=max(smoothstep(1.76,1.8,q.x),smoothstep(.03,.01,abs(q.x-1.58)-.03));
    g=max(g,smoothstep(.04,.015,abs(hx-1.12)-.07));g=max(g,smoothstep(.03,.0,q.x+abs(q.y)*.55-.42));g=max(g,step(.97,vColor.g));
    diffuseColor.rgb=mix(c,gold,g)*(.86+.2*vn(vL.xy*16.));`,o,`{float w=smoothstep(1.,.1,color.g);transformed.z+=w*(1.1+sin(uTime*1.9+color.g*6.+position.x*.5)*.6+sin(uTime*3.1+color.r*5.+color.g*9.)*.18);transformed.x+=w*sin(uTime*1.3+position.z+color.g*4.)*.25;}`))).frustumCulled=!1,await _9();let C=Array.from({length:12},()=>({position:[],color:[],normal:[]})),w=t9(c7?`#66705c`:`#3c5228`),T=t9(c7?`#dfe5ea`:`#a0a45c`),E=new F;for(let e=0;e<2600;e++){let e=T7()*6.2832,t=21+62*T7()**1.5,n=Math.sin(e)*t,r=Math.cos(e)*t;if(Math.abs(n)<18.5+u7&&Math.abs(r)<16||ex(n*.35,r*.35)<.4)continue;E.lerpColors(w,T,T7());let{position:i,color:a,normal:o}=C[c(n,r)];for(let e=0;e<3;e++){let e=T7()*6.2832,t=E7(.6,1.7),s=n+E7(-.4,.4),c=r+E7(-.4,.4),l=x7(s,c)-.05,u=.07,d=Math.cos(e),f=Math.sin(e),p=t*E7(.2,.5),m=[s-f*p*.35,l+t*.6,c+d*p*.35],h=[s-f*p,l+t,c+d*p];i.push(s-d*u,l,c-f*u,s+d*u,l,c+f*u,...m,s-d*u*.2,l,c-f*u*.2,...m,...h),i.splice(-9,9,m[0]-d*u*.7,m[1],m[2]-f*u*.7,m[0]+d*u*.7,m[1],m[2]+f*u*.7,...h);for(let e of[w,w,E,E,E,E])a.push(e.r,e.g,e.b);for(let e=0;e<6;e++)o.push(0,1,0)}}let D=s7(x(),t,i,a,o);for(let e of C){let t=new ca;for(let n in e)t.setAttribute(n,new xi(e[n],3));s(new I(t,D))}await _9();let ee=[],te=[];for(let[e,t,n,r]of u)for(let[i,a]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])ee.push(e,t,n),te.push(i,a,r);let O=new ca;O.setAttribute(`position`,new xi(ee,3)),O.setAttribute(`aQ`,new xi(te,3)),s(new I(O,new tf({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 aQ;uniform float uDay;varying vec3 vW;varying vec2 vQ;
      void main(){vQ=aQ.xy;vW=position;vec4 m=modelViewMatrix*vec4(position,1.);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz+vec3(0.,.35,0.));
      m.xyz+=vec3(1.,0.,0.)*aQ.x*aQ.z*.5+up*(aQ.y*aQ.z*mix(1.35,1.,uDay)-.35);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 vW;varying vec2 vQ;uniform float uFrom,uTo,uR,uTime,uDim;${s3}${g7}
      void main(){if((length(vW.xz)<uR*30.+uR*uR*uR*uR*9.?uTo:uFrom)>.5)discard;
      float o=vW.x*3.,y=vQ.y;vec2 q=vec2(vQ.x*1.5+o,y*2.2-uTime*2.4);float n=fbm(q)*.75+vn(q*3.1)*.25;
      float w=(1.-y)*(.35+.65*smoothstep(0.,.22,y)),f=smoothstep(.0,.5,w-abs(vQ.x+(n-.5)*.7*y)*1.25-(n-.35)*y*1.1);
      vec3 c=mix(vec3(1.3,.2,.02),vec3(2.4,1.35,.4),smoothstep(.35,1.,f));
      gl_FragColor=vec4(c*f*mix(1.2,.75,uDay)*(1.-uDim*.6),1.);}`})),3).frustumCulled=!1,c7&&g9(s,p,t,i,a);let ne=s7(new of,t,i,`${a}
    float r=length(vW.xz),ny=normalize(vN).y;
    if(vW.y<${h7.toFixed(1)}+fbm(vW.xz*.03+uCloud*2.)*16.)discard;
    float a=fbm(vW.xz*.045),b=fbm(vec2(vW.x+vW.z,vW.y*1.6)*.16);bump=(b*1.8+a*2.5)*smoothstep(900.,300.,r);
    vec3 rock=mix(hex(48.,50.,62.),hex(124.,116.,112.),smoothstep(.2,.75,b*.75+.25*a))*(.86+.14*sin(vW.y*.9+a*14.));
    vec3 wood=mix(hex(34.,52.,40.),hex(76.,88.,54.),a);
    vec3 c=mix(rock,wood,smoothstep(6.,-24.,vW.y+(a-.5)*40.)*smoothstep(.42,.66,ny));
    c=mix(c,hex(222.,228.,236.),smoothstep(2.,26.,vW.y+(a-.5)*40.)*smoothstep(.5,.62,ny+(b-.5)*.5));
    float hz=clamp(r/2600.+smoothstep(14.,${h7.toFixed(1)},vW.y)*.62,0.,.95);
    diffuseColor.rgb=c*(1.-hz);`,`totalEmissiveRadiance+=air(vec3(vW.x,18.,vW.z)/r)*hz*(1.-uDim);
    {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
    normal=normalize(abs(det)*normal-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));}if(uR>0.)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-R_)*.9)*1.6;`);for(let e=0;e<12;e++)s(new I(C7(S7,_(210,930,56,1.15),32,2.5,e/12*Math.PI*2,(e+1)/12*Math.PI*2),ne))}var y9=6.4,b9={front:1.65,back:4.75},x9=e=>h8[e],S9=(e,t,n)=>new M(x9(t),0,b9[n]*(e===0?1:-1)),C9=new dr,w9=new Sp(38,1,.3,1400),T9=new ey({antialias:!1,depth:!1,powerPreference:`high-performance`});T9.toneMapping=7,T9.shadowMap.enabled=!0,T9.shadowMap.autoUpdate=!1;var E9=matchMedia(`(pointer: coarse)`).matches,eS=new Tp(`#d3dbff`,1.75);eS.position.set(-7,14,6),eS.castShadow=!0,eS.shadow.mapSize.setScalar(E9?1024:2048),Object.assign(eS.shadow.camera,{left:-1.7-p8,right:p8+1.7,top:12.4,bottom:-12.4,far:44+(p8-u8)*2}),eS.shadow.bias=-6e-4,eS.shadow.normalBias=.03;var tS=new up(`#a9b0ee`,`#5b4488`,1.15);C9.add(eS,tS);var nS={2:{sun:`#ffeee8`,si:2.3,sky:`#ffd0c6`,gr:`#a04a60`,hi:1.6},3:{sun:`#ffd98a`,si:2.1,sky:`#ffe2a0`,gr:`#7a5228`,hi:1.6},4:{sun:`#d5ebff`,si:2.1,sky:`#7fc4ff`,gr:`#2a2a90`,hi:1.8}},rS={value:0};f3.add((e,t)=>rS.value=t);var iS=`
uniform float uLane,uMid,uFrom,uTo,uR,uTime;uniform vec2 uOrigin,uCF,uCT; uniform vec4 uHi;uniform vec3 uOwn;uniform vec2 uEdge;uniform sampler2D tLand,tNorm;
${s3}${sx}${x8}
vec2 mapUv(vec2 p){return vec2(.5,.5)+vec2(p.x/${m8.toFixed(5)},-p.y)*${(.5/u8).toFixed(6)};}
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
  float e=min(inset(p)-.12,min(uEdge.x>.5?p.x+wob(p)-(uLane-${c8}.)*${d8.toFixed(2)}:9.,uEdge.y>.5?(uLane+1.-${c8}.)*${d8.toFixed(2)}-p.x-wob(p):9.));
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
`,aS=l8.map(e=>({uLane:{value:e},uMid:{value:h8[e]},uFrom:{value:0},uTo:{value:0},uR:{value:0},uTime:rS,uOrigin:{value:new j},uCF:{value:new j},uCT:{value:new j},uHi:{value:new St(0,0,0,0)},uOwn:{value:new F},uEdge:{value:new j}})),oS=iS.replace(/vec3 domain\([^]*?\n}/,`vec3 domain(float st,vec2 p){return vec3(0.);}`),sS=[],cS=[],lS=l8.map(e=>a3(y6(x5(e)))),uS={value:null},dS={value:null};for(let e of l8){Object.assign(aS[e],{tLand:uS,tNorm:dS});let t=t=>s7(new of,aS[e],t,`vec3 lit;diffuseColor.rgb=ground(vW.xz,lit);`,`totalEmissiveRadiance+=lit;normal=normalize((viewMatrix*vec4(texture2D(tNorm,mapUv(vW.xz)).xyz*2.-1.,0.)).xyz);`),n=new I(ax(e,.2),t(oS));sS.push([n,t(iS)]);let r=new I(lS[e],s7(new of({vertexColors:!0}),aS[e],iS,`float d_=edgeDist(vW.xz);if((d_<uR?uTo:uFrom)>1.5)discard;
    // Yeşiller yaprak kümesi, kalanı taş, sıva ve ahşap pürüzü alır.
    float leaf=smoothstep(1.1,1.5,vColor.g/max(vColor.r,vColor.b)),g1=vn(vL.xz*30.+vL.y*37.),g2=vn(vL.xy*74.+vL.z*61.);
    float rough=mix(g1*.004+g2*.002,g1*.022+g2*.012,leaf);
    diffuseColor.rgb*=mix(.82+.24*g1+.12*g2,.5+.55*g1+.42*g2,leaf);`,`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
      normal=normalize(abs(det)*normal-sign(det)*(dFdx(rough)*r1+dFdy(rough)*r2));}if(uR>.01)totalEmissiveRadiance+=tint(max(uTo,uFrom))*exp(-abs(d_-uR)*3.)*2.;`));cS.push(r);for(let e of[n,r])e.castShadow=e.receiveShadow=!0,C9.add(e)}var fS=2.1,pS=fS+Math.PI,mS={uTime:rS,uFrom:{value:0},uTo:{value:0},uR:{value:0},uDim:{value:0},uClock:{value:fS},uDay:{value:1},uDusk:{value:0},uCloud:{value:0}};f3.add(e=>mS.uCloud.value+=e*(.012+.09*(1-mS.uDay.value)));var hS=new I(new gd(1200,48,32),new tf({side:1,depthWrite:!1,uniforms:mS,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
  uniform float uTime,uFrom,uTo,uR,uDim;varying vec3 vD;${s3}${g7}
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
  }`}));hS.renderOrder=2,C9.add(hS);async function gS(e,t,n,r,i){let a=t?ry[t].n:0;for(let t of e){let e=aS[t];e.uTo.value=a,e.uOrigin.value.set(n.x,n.z),e.uCT.value.set(r.x,r.z)}await B(i,t=>e.forEach(e=>aS[e].uR.value=.02+t*21*m8),e=>e**1.7);for(let t of e){let e=aS[t];e.uFrom.value=a,e.uCF.value.copy(e.uCT.value),e.uR.value=0}}var _S=e=>new F(e),vS=(e,t,n)=>it.smoothstep(n,e,t),yS=0,bS=0,xS=0,SS=0;function CS(){let e=Math.sin(mS.uClock.value),t=mS.uDay.value=vS(-.12,.3,e),n=mS.uDusk.value=Math.exp(-((e*3.4)**2));return{sun:_S(`#9fb4ff`).lerp(_S(`#fff0d6`),vS(-.02,.02,e)).lerp(_S(`#ff9450`),e>0?n*.8:0),si:e>0?2.3*vS(0,.3,e):1.25*vS(0,.3,-e),sky:_S(`#5a69b4`).lerp(_S(`#c2d8f4`),t),gr:_S(`#2c2858`).lerp(_S(`#8c8072`),t),hi:.85+.27*t}}function wS(){let e=CS(),t=nS[bS]??e,n=nS[xS]??e,r=SS,i=mS.uDim.value;eS.color.set(t.sun).lerp(_S(n.sun),r),tS.color.set(t.sky).lerp(_S(n.sky),r),tS.groundColor.set(t.gr).lerp(_S(n.gr),r),eS.intensity=(t.si+(n.si-t.si)*r)*(1-i*.75),tS.intensity=(t.hi+(n.hi-t.hi)*r)*(1-i*.6);let a=Math.sin(mS.uClock.value)>0?mS.uClock.value:mS.uClock.value-Math.PI;eS.position.set(Math.cos(a)*12,4+Math.sin(a)*11.5,6)}wS();async function TS(e,t){let n=e?ry[e].n:0;if(n===yS)return;let r=n===1,i=yS===1;yS=n;let a=r?0:n,o=mS.uFrom.value,s=mS.uClock.value,c=r?Math.PI*(m3?1:5):i&&a===0?Math.PI:0;mS.uTo.value=xS=a;let l=0;await B(t,e=>{a!==o&&(mS.uR.value=.01+Math.min(1,e*(r?3:1))*3.5,SS=e);let t=c*e*e*(3-2*e);mS.uClock.value=s+t,mS.uCloud.value+=(t-l)*.32,l=t,wS()},z.lin),mS.uFrom.value=bS=a,mS.uR.value=SS=0,mS.uClock.value=r?pS:fS,wS()}async function ES(e,t){if(e&&yS>1&&await TS(null,.6),yS)return;let n=mS.uClock.value,r=e?Math.PI-.13:fS;await B(t,e=>{mS.uClock.value=n+(r-n)*e,wS()})}function eC(e,t){let n=mS.uDim.value;return B(t,t=>{mS.uDim.value=n+(e-n)*t,wS()})}var tC={pos:new M,look:new M,shake:0},nC={pos:new M,look:new M},rC=!0;async function iC(e,t,n,r=z.io){rC=!1;let i=tC.pos.clone(),a=tC.look.clone();m3&&(n=Math.min(n,.01)),await B(n,n=>{tC.pos.lerpVectors(i,e,n),tC.look.lerpVectors(a,t,n)},r)}async function aC(e=.9){await iC(nC.pos,nC.look,e),rC=!0}var oC=()=>nC.pos.length()/19,sC=e=>{m3||(tC.shake=Math.max(tC.shake,e))},cC=new Ct(1,1,{type:d});cC.depthTexture=new vc(1,1,l);var lC=new Ct(1,1,{depthBuffer:!1}),uC=new Ct(1,1,{depthBuffer:!1,format:v}),dC=new y4(new tf({depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:cC.depthTexture},uInv:{value:w9.projectionMatrixInverse},uK:{value:1},uAsp:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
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
  }`})),fC=new S4(new j(1,1),.55,.6,1.15);fC.blendMaterial.visible=!1;var pC=new w4,mC=Object.assign(pC.uniforms,{tGlow:{value:null},tNear:{value:uC.texture},uPx:{value:new j},uGray:{value:0},uFlash:{value:0},uAb:{value:0},uAspect:{value:1},uC:{value:new j(.5,.5)}}),hC=`gl_FragColor = texture2D( tDiffuse, vUv );`;if(!pC.material.fragmentShader.includes(hC))throw Error(`OutputPass değişmiş, efektler eklenemedi`);pC.material.fragmentShader=pC.material.fragmentShader.replace(`varying vec2 vUv;`,`varying vec2 vUv;
  uniform sampler2D tGlow,tNear;uniform vec2 uPx;uniform float uGray,uFlash,uAb,uAspect;uniform vec2 uC;
  vec3 seen(vec2 p){return texture2D(tDiffuse,p).rgb+texture2D(tGlow,p).rgb;}
  float nook(vec2 p){return (texture2D(tNear,p+uPx).r+texture2D(tNear,p-uPx).r+texture2D(tNear,p+vec2(uPx.x,-uPx.y)).r+texture2D(tNear,p-vec2(uPx.x,-uPx.y)).r)*.25;}`).replace(hC,`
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
    gl_FragColor=vec4(c,1.);`);var gC=new e3,_C=`gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );`;gC.material.fragmentShader=gC.material.fragmentShader.replace(_C,`${_C}
  vec3 c=gl_FragColor.rgb,n=texture2D(tDiffuse,vUv+vec2(0.,resolution.y)).rgb,s=texture2D(tDiffuse,vUv-vec2(0.,resolution.y)).rgb,
    e=texture2D(tDiffuse,vUv+vec2(resolution.x,0.)).rgb,w=texture2D(tDiffuse,vUv-vec2(resolution.x,0.)).rgb;
  gl_FragColor.rgb=clamp(c+(c-(n+s+e+w)*.25)*.7,min(c,min(min(n,s),min(e,w))),max(c,max(max(n,s),max(e,w))));`),gC.renderToScreen=!0;var vC=(e,t)=>m3?Promise.resolve():B(t,t=>mC.uFlash.value=e*.6*(1-t),z.out),yC=!1,bC=0;function xC(){let e=innerWidth,t=innerHeight;bC>.001?w9.setViewOffset(e,t,e>t?-e*.23*bC:0,e>t?0:t*.27*bC,e,t):w9.clearViewOffset()}function SC(e){yC=e,e?(bC=1,xC()):B(1.2,e=>{bC=1-e,xC()})}function CC(e,t){let n=bC;return B(t,t=>{bC=n+(e-n)*t,xC()})}var wC=[1,.88,.76,.62],TC=()=>E9&&Math.min(innerWidth,innerHeight)<=500,EC=()=>Math.min(devicePixelRatio,TC()?3:Math.max(1.5,Math.sqrt(21e5/(innerWidth*innerHeight)))),ew=!1,tw=0,nw=0,rw=0,iw=0,aw=0,ow=6;function sw(e){if(e>250||(rw+=e>(EC()>1.5?40:20),++nw<90))return;let t=rw/nw;nw=rw=0,iw=t>.6?iw+1:0,aw=t<.1?aw+1:0,iw>=3&&tw<(TC()?1:wC.length-1)&&(tw<2||EC()*wC[tw+1]>=1.5)?(tw++,iw=aw=0,lw()):aw>=ow&&tw>0&&(tw--,ow*=2,iw=aw=0,lw())}var cw={big:1};function lw(){let e=innerWidth,t=innerHeight;ew=EC()*wC[tw]>=1.9,T9.setPixelRatio(EC()*wC[tw]),T9.setSize(e,t);let[n,r]=[T9.domElement.width,T9.domElement.height];cC.setSize(n,r),lC.setSize(n,r);let i=ew?3:2;uC.setSize(n/i,r/i),mC.uPx.value.set(i/n,i/r),fC.setSize(n/3,r/3),gC.setSize(n,r),w9.aspect=mC.uAspect.value=e/t,xC(),w9.updateProjectionMatrix();let a=Math.min(1,Math.max(0,(1-w9.aspect)/.4)),o=(e,t)=>e+(t-e)*a,s=Math.max(s8>4?1.2:1,o(1.4,s8>4?1.4:1.26)*p8/u8/w9.aspect);cw.big=o(1,1.4),nC.look.set(0,0,o(1.35,.7)*s),nC.pos.set(0,o(16,18.3)*s,nC.look.z+o(11.6,7.4)*s),rC&&(tC.pos.copy(nC.pos),tC.look.copy(nC.look))}async function uw(e){T9.setRenderTarget(cC);let t=T9.compileAsync(e,w9,C9);T9.setRenderTarget(null),await cx(T9),await t}var dw=0;function fw(e,t=!0){if(yC){let e=(m3?0:Math.sin(rS.value*.13)*.42)-.12,t=14.5*Math.max(1,1.25/w9.aspect);tC.pos.set(Math.sin(e)*t,4.9,Math.cos(e)*t),tC.look.set(0,1.5,-1)}tC.shake*=Math.exp(-e*5);let n=()=>(Math.random()-.5)*tC.shake;w9.position.set(tC.pos.x+n(),tC.pos.y+n(),tC.pos.z+n()),w9.lookAt(tC.look),hS.position.copy(w9.position),T9.shadowMap.needsUpdate=++dw%(t?E9?3:2:30)==0,T9.setRenderTarget(cC),T9.render(C9,w9),dC.material.uniforms.uK.value=w9.projectionMatrix.elements[0]/2,dC.material.uniforms.uAsp.value=w9.aspect,T9.setRenderTarget(uC),dC.render(T9),fC.render(T9,null,cC),mC.tGlow.value=fC.renderTargetsHorizontal[0].texture,pC.renderToScreen=ew,pC.render(T9,lC,cC),ew||gC.render(T9,null,lC)}var pw=new mm,mw=new ga(new M(0,1,0),0);function hw(e,t){pw.setFromCamera(new j(e/innerWidth*2-1,1-t/innerHeight*2),w9);let n=pw.ray.intersectPlane(mw,new M);return!n||b8(n.x,n.z)<0?null:{p:n.z>0?0:1,lane:Math.min(s8-1,Math.max(0,Math.floor((n.x+C8(n.z))/d8+c8))),row:Math.abs(n.z)<3.2?`front`:`back`}}function gw(e){let t=e.clone().project(w9);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}function _w(e,t){e.forEach((n,r)=>{n&&(aS[r].uOwn.value.setRGB(...t(n)),aS[r].uEdge.value.set(+(r>0&&e[r-1]!==n),+(r<s8-1&&e[r+1]!==n)))})}function vw(e){for(let e of aS)e.uHi.value.set(0,0,0,0);for(let t of e){let e=t.p===0?t.row===`front`?2:3:+(t.row===`front`);aS[t.lane].uHi.value.setComponent(e,t.level)}}var yw=`./ses/`,bw=.42,xw={menu:[[`mac-2`,83.9]],mac:[[`mac-1`,bw],[`mac-2`,bw]],son:[[`son`,.1]],alan:[[`alan-muzik`,.3]]},Sw=4,Cw={tap:[2.66,.14,2.6,`tik`],pick:[1.88,.13,2.6,`tik`],land:[5.79,.27,1.5,`tik`],shuffle:[6.57,1.05,2.4,`tik`],end:[8.79,.18,1.5,`tik`],domain:[.03,4,1.6,`alan`],hit1:[.05,.326],hit2:[.456,.364],hit3:[.9,.396],agir1:[1.376,.604],agir2:[2.06,.533],agir3:[2.673,.582],yum1:[3.335,.268],yum2:[3.683,.245],yum3:[4.008,.267],yum4:[4.355,.33],kon:[4.765,.445],cam:[5.291,.57],dokul:[5.94,.763],kalkan:[6.783,.435],para:[7.298,.515],kapi:[7.893,.394],kilic:[8.367,.32],ruzgar:[8.767,.473],yuksel:[9.32,1.92],patla:[11.32,.704],gok:[12.104,2.4],kaybet:[14.584,1.408],sifa:[16.072,1.6],don:[17.752,1.959],ruh:[19.79,2.2],cokus:[22.07,2.011],mars:[24.161,1.459],kazan:[25.7,1.1],tas:[26.88,.62],tik:[27.57,.1],ak:[.05,1.293,1,`vurus`],isir:[1.423,.45,1,`vurus`],krema:[1.953,.509,1,`vurus`],su:[2.542,1.2,1,`vurus`],buhar:[3.822,1.294,1,`vurus`],motor:[5.196,.9,1,`vurus`],boru:[6.176,.9,1,`vurus`],kalin:[7.156,.65,1,`vurus`],kukre:[7.886,1.166,1,`vurus`]},ww={music:60,sfx:80};try{Object.assign(ww,JSON.parse(localStorage.getItem(`ses`)))}catch{}var Tw=e=>fetch(`${yw}${e}.mp3`).then(e=>e.arrayBuffer()).then(e=>new OfflineAudioContext(1,1,44100).decodeAudioData(e)).then(t=>Ew[e]=t).catch(()=>{}),Ew={};[`tik`,`alan`,`efekt`,`vurus`].forEach(Tw);var eT,tT,nT,rT,iT=0,aT=null,oT={menu:0,mac:0,son:0,alan:0},sT={},cT=(e,t,n)=>{e.cancelScheduledValues(eT.currentTime),e.setTargetAtTime(t,eT.currentTime,n/3)},lT=e=>(ww[e]/100)**1.6;function uT(e,t){ww[e]=t;try{localStorage.setItem(`ses`,JSON.stringify(ww))}catch{}eT&&cT(tT[e].gain,lT(e),.1)}function dT(){if(!eT){eT=new AudioContext;let e=new DynamicsCompressorNode(eT,{threshold:-8,ratio:12,attack:.002,release:.15});e.connect(new GainNode(eT,{gain:.6})).connect(eT.destination),tT={music:new GainNode(eT,{gain:lT(`music`)}),sfx:new GainNode(eT,{gain:lT(`sfx`)})},(nT=new BiquadFilterNode(eT,{type:`lowpass`,frequency:2e4,Q:.4})).connect(tT.music).connect(e),tT.sfx.connect(e),rT=[0,1].map(e=>{let t=new Audio,n=new GainNode(eT,{gain:0});return t.preload=`none`,eT.createMediaElementSource(t).connect(n).connect(nT),t.ontimeupdate=()=>{iT===e&&t.duration-t.currentTime<Sw&&fT()},{el:t,gain:n,stop:0}}),aT&&fT(.4)}eT.state!==`running`&&!document.hidden&&eT.resume(),aT&&rT[iT].el.paused&&rT[iT].el.play().catch(()=>{})}for(let e of[`pointerdown`,`pointerup`,`keydown`])addEventListener(e,dT,!0);document.addEventListener(`visibilitychange`,()=>{eT&&(document.hidden?eT.suspend():eT.resume())});function fT(e=2){let t=rT[iT],n=rT[iT^=1],r=xw[aT];cT(t.gain.gain,0,e),t.stop=setTimeout(()=>t.el.pause(),e*2e3),clearTimeout(n.stop),sT[aT]&&oT[aT]--;let[i,a]=r[oT[aT]++%r.length];n.el.src=`${yw}${i}.mp3`,n.el.currentTime=sT[aT]??a,delete sT[aT],cT(n.gain.gain,1,e),n.el.play().catch(()=>{})}function pT(e){yT||aT===e||(eT&&aT!==`menu`&&(sT[aT]=rT[iT].el.currentTime),aT=e,eT&&fT())}function mT(e,t=420){eT&&(cT(nT.frequency,t,.25),nT.frequency.setTargetAtTime(2e4,eT.currentTime+e,.35))}function W(e,t=1,n=0,r=1,i=0){let[a,o,s=1,c=`efekt`]=Cw[Array.isArray(e)?e[Math.floor(Math.random()*e.length)]:e];if(!Ew[c])return;let l=new AudioBufferSourceNode(eT,{buffer:Ew[c],playbackRate:r*(1+(Math.random()-.5)*i)});l.connect(new GainNode(eT,{gain:s*t})).connect(tT.sfx),l.start(eT.currentTime+n,a,o)}var hT=[`hit1`,`hit2`,`hit3`],gT=[`agir1`,`agir2`,`agir3`],_T=[`yum1`,`yum2`,`yum3`,`yum4`],vT={tap:()=>{W(`tap`),W(`tik`,.35)},pick:()=>W(`pick`),land:()=>{W(`land`),W(`kon`,.8)},shuffle:()=>W(`shuffle`),end:()=>{W(`end`),W(`tas`,.7)},cutin:()=>{W(`kilic`,.45),W(`ruzgar`,.7)},hit:(e=2)=>{let t=Math.min(1.2,.6+e*.1);W(hT,t,0,1,.14),e>=4&&W(gT,t,0,.9,.1)},head:()=>{W(`kalkan`,.7,0,1.7),W(`tik`,.8,.03,1.4)},burst:()=>W(`ak`,.85),throw:()=>{W(`ruzgar`,.55,0,1.5,.2),W(`kilic`,.15,0,.8)},slam:()=>{W(gT,1,0,.8,.1),W(`patla`,.6,0,.8),W(`dokul`,.35,.05)},splat:()=>{W(`krema`,1,0,1,.1),W(`kon`,.3,0,.7)},thud:()=>{W(`agir1`,.9,0,1.15),W(`kapi`,.5)},slap:()=>{W(`yum1`,.8,0,1.3),W(`kon`,.5,0,1.3)},bottle:()=>{W(`cam`,1,0,.92),W(`patla`,.35,0,1.3),W(`su`,.45,.03,1.3)},ping:()=>W(`para`,.35,0,1.6),glass:()=>{W(`cam`,.9),W(`patla`,.4,0,1.2)},chomp:()=>W(`isir`,1.1,0,1,.1),card:()=>W(`kilic`,.28,0,1.7,.25),tick:()=>W(`tik`,.8,0,1.2,.2),clang:()=>{W(`boru`,.9,0,1,.08),W(`agir2`,.4)},steam:()=>{W(`su`,.9),W(`buhar`,.45,.1)},clap:()=>{W(`kapi`,1.2,0,1.4),W(`agir3`,.7)},engine:()=>W(`motor`,.8),voice:()=>W(`kalin`,xT?.35:1,0,1,.06),roar:()=>{W(`kukre`,1.25),W(`patla`,.5,.2,.6)},scare:()=>{W(`cam`,1,0,.6),W(`patla`,1,0,.6),W(`kilic`,.8,0,.5)},punch:()=>W(_T,.6,0,1.1,.25),death:()=>{W(`cam`,.6),W(`kon`,.8,0,.8),W(`dokul`,.3,.12)},shield:()=>W(`kalkan`,.55),heal:()=>W(`sifa`,.5),coin:()=>W(`para`,.6),reel:()=>W(`tik`,.3,0,1.25,.12),fail:()=>W(`kapi`,1),charge:()=>{W(`yuksel`,1.1),W(`ruzgar`,.4,0,.5)},boom:()=>{W(`patla`,1.3),W(gT,1,0,.7),W(`gok`,.6,.05)},domain:()=>{W(`domain`),W(`patla`,.9)},collapse:()=>W(`cokus`,1),pulse:()=>W(`mars`,.9),stand:()=>W(`ruh`,1),stop:()=>W(`don`,.8),firework:()=>W(`patla`,.3,0,1.25,.5),fall:()=>{W(`kon`,.7,0,.8,.2),W(`dokul`,.25)},win:()=>W(`kazan`,.9),lose:()=>W(`kaybet`,.9)},yT=!1,bT=e=>{yT=e};function G(e,t){!yT&&eT?.state===`running`&&vT[e](t)}var xT;function ST(e,[t,n]){if(yT||eT?.state!==`running`||!Ew[e])return;xT?.stop();let r=xT=new AudioBufferSourceNode(eT,{buffer:Ew[e]});r.onended=()=>{xT===r&&(xT=null)},xT.connect(tT.sfx),xT.start(0,t,n)}var CT=Math.PI*2,wT=Math.random,K=(e,t=.5,n=0,r)=>new rf({color:e,roughness:t,metalness:n,...r}),TT={side:2},ET=(e,t,n,r=.02)=>new u3(e,t,n,2,Math.min(r,e/3,t/3,n/3)),eE=(e,t,n,r=28)=>new wc(e,t,n,r),tE=(e,t=40)=>new fd(e.map(([e,t])=>new j(e,t)),t);function nE(e){let t=new rr;for(let[n,r,i=[0,0,0],a=[0,0,0],o=1]of e){let e=new I(n,r);e.position.set(...i),e.rotation.set(...a),typeof o==`number`?e.scale.setScalar(o):e.scale.set(...o),e.castShadow=!0,t.add(e)}return t}var rE,iE=()=>rE??=vD(8,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#fff`),r.addColorStop(.35,`#888`),r.addColorStop(1,`#000`),e.fillStyle=r,e.fillRect(0,0,t,n)}),aE=K(`#1d7d41`,.07,.1,{emissive:`#0a4420`,emissiveIntensity:.7,transparent:!0,opacity:.84,side:2}),oE=K(`#e8bd5c`,.28,.45),sE=[[tE([[.083,-.13],[.074,0],[.073,.12]],28),oE,[0,.6,0]],[eE(.092,.092,.07,28),oE,[0,.75,0]]],cE=[[1.33,.2,.03,.03,.03],[1.28,.22,.17,.15,.22],[1.14,.25,.24,.22,.33],[.88,.28,.28,.26,.385],[.58,.35,.36,.27,.365],[.32,.47,.52,.31,.33],[.14,.66,.56,.37,.315],[.04,.95,.42,.38,.31],[.01,1.3,.39,.38,.335],[0,1.68,.43,.42,.385],[0,2.02,.47,.46,.43]],lE={halter(){let e=K(`#d6dbe4`,.28,.45),t=K(`#23242b`,.62),n=K(`#e2372f`,.45),r=K(`#f0c45a`,.3,.4),i=tE([[.1,-.09],[.52,-.09],[.6,-.11],[.68,-.09],[.7,0],[.68,.09],[.6,.11],[.52,.09],[.1,.09]],48).rotateZ(Math.PI/2),a=[[eE(.045,.045,3.1,16).rotateZ(Math.PI/2),e]];for(let e of[-1,1]){a.push([i,t,[e*.98,0,0]],[i,t,[e*1.2,0,0]],[i,t,[e*1.38,0,0],[0,0,0],[.7,.72,.72]]);for(let t of[.87,1.31])a.push([new vd(.46,.035,10,44).rotateY(Math.PI/2),n,[e*t,0,0]]);a.push([eE(.1,.1,.62,20).rotateZ(Math.PI/2),r,[e*1.2,0,0]])}return nE(a)},pasta(){let e=K(`#fff3e2`,.45),t=K(`#5a2d18`,.38),n=K(`#ff7fae`,.4),r=K(`#d4122c`,.18),i=K(`#dfe5ee`,.25,.4),a=[[tE([[0,-.03],[.6,-.03],[.7,.03],[.68,.05],[0,.02]]),i],[tE([[0,0],[.54,0],[.56,.03],[.56,.3],[.52,.34],[0,.34]]),t,[0,.03,0]],[eE(.57,.57,.07,44),e,[0,.19,0]],[tE([[0,0],[.34,0],[.36,.03],[.36,.24],[.32,.28],[0,.28]]),n,[0,.37,0]],[tE([[0,0],[.13,.02],[.15,.08],[.09,.13],[.1,.17],[.03,.26],[0,.29]],20),e,[0,.64,0]],[new gd(.09,20,14),r,[0,.93,0]]],o=tE([[0,0],[.075,.01],[.085,.05],[.04,.09],[0,.14]],14);for(let t=0;t<14;t++){let n=t/14*CT;a.push([o,e,[Math.cos(n)*.47,.36,Math.sin(n)*.47]])}for(let t=0;t<9;t++){let n=t/9*CT;a.push([o,e,[Math.cos(n)*.27,.64,Math.sin(n)*.27],[0,0,0],.8])}for(let e=0;e<18;e++){let n=e/18*CT,r=.07+.09*Math.abs(Math.sin(e*2.7));a.push([new Sc(.035,r,4,8),t,[Math.cos(n)*.355,.64-r/2,Math.sin(n)*.355]])}return nE(a)},liste(){let e=vD(384,512,(e,t,n)=>{e.fillStyle=`#f7f1df`,e.fillRect(0,0,t,n),e.fillStyle=`#b3261e`,e.font=`700 50px "Barlow Condensed", sans-serif`,e.textAlign=`center`,e.fillText(`NÖBET LİSTESİ`,t/2,92),e.textAlign=`left`,e.font=`600 30px "Barlow Condensed", sans-serif`;for(let n=0;n<8;n++){let r=150+n*42;e.fillStyle=`#c9bfa2`,e.fillRect(28,r+12,t-56,2),e.fillStyle=`#2b2a26`,e.fillText(`${String(n*3).padStart(2,`0`)}.00`,34,r),e.fillText(`Sen`,150,r),e.strokeStyle=`#b3261e`,e.lineWidth=6,e.beginPath(),e.moveTo(300,r-22),e.lineTo(324,r+2),e.moveTo(324,r-22),e.lineTo(300,r+2),e.stroke()}}),t=K(`#6b4526`,.6),n=K(`#ccd2db`,.28,.45),r=new rf({map:e,roughness:.85,...TT});return nE([[ET(1.02,1.36,.06,.03),t],[new md(.9,1.2),r,[0,-.03,.034]],[new md(.9,1.2),r,[0,-.03,-.034],[0,Math.PI,0]],[ET(.42,.13,.1,.03),n,[0,.62,.05]],[eE(.05,.05,.46,14).rotateZ(Math.PI/2),n,[0,.69,.05]]])},corap(){let e=vD(512,128,(e,t,n)=>{e.fillStyle=`#ece8dc`,e.fillRect(0,0,t,n);for(let[t,r]of[[34,`#2f6fe0`],[66,`#d63a34`],[98,`#2f6fe0`]])e.fillStyle=r,e.fillRect(t,0,18,n);e.fillStyle=`#b9b4a4`,e.fillRect(440,0,72,n),e.fillRect(268,34,60,60);for(let t=0;t<26;t++)e.fillStyle=`rgba(${100+wT()*40},${104+wT()*30},60,${.08+wT()*.16})`,e.beginPath(),e.ellipse(180+wT()*330,wT()*n,8+wT()*26,6+wT()*16,wT()*3,0,CT),e.fill();e.strokeStyle=`rgba(70,64,48,.16)`,e.lineWidth=1.5;for(let r=0;r<n;r+=6){e.beginPath();for(let n=0;n<=t;n+=6)e.lineTo(n,r+(n%12?3:0));e.stroke()}}),t=new ul([[0,.78,0],[.01,.4,0],[0,.06,0],[.09,-.2,0],[.36,-.3,0],[.66,-.31,0],[.8,-.3,0]].map(e=>new M(...e))),n=new yd(t,48,1,20),r=n.attributes.position,i=new M,a=new M;for(let e=0;e<=48;e++){let n=e/48,o=(.2+.05*Math.exp(-(((n-.56)/.13)**2))-.02*n)*Math.sqrt(Math.max(1e-4,1-Math.max(0,(n-.86)/.14)**2))*(1+.05*Math.sin(n*40)*(n<.55?1:.3));t.getPointAt(n,i);for(let t=0;t<=20;t++){let n=e*21+t;a.fromBufferAttribute(r,n).sub(i).multiplyScalar(o).add(i),r.setXYZ(n,a.x,a.y,a.z*.72)}}return n.computeVertexNormals(),nE([[n,new rf({map:e,roughness:.95,...TT})],[new vd(.2,.035,10,28).rotateX(Math.PI/2),K(`#ddd8ca`,.95),[0,.78,0],[0,0,0],[1,1,.72]]])},kart:()=>uE(`#f8f4ea`,`#c3182b`,`#c3182b`,`K`),altinKart:()=>uE(`#17121f`,`#f3c65a`,`#f3c65a`,`A`),boru(){let e=K(`#c9703a`,.5,.25),t=K(`#d9ab4c`,.45,.25),n=K(`#d6322b`,.4),r=new Sl,i=(e,t)=>new M(e,t,0);r.add(new _l(i(-.95,.12),i(.42,.12))),r.add(new yl(i(.42,.12),i(.72,.12),i(.72,-.2))),r.add(new _l(i(.72,-.2),i(.72,-.62)));let a=[[new yd(r,60,.12,22),e,[0,0,0]]];for(let[e,n,r]of[[-.93,.12,Math.PI/2],[.36,.12,Math.PI/2],[.72,-.24,0],[.72,-.6,0]])a.push([eE(.19,.19,.13,6),t,[e,n,0],[0,0,r]]);a.push([eE(.04,.04,.3,12),t,[-.25,.32,0]],[new vd(.19,.038,10,28).rotateX(Math.PI/2),n,[-.25,.46,0]]);for(let e=0;e<2;e++)a.push([eE(.025,.025,.38,8).rotateZ(Math.PI/2),n,[-.25,.46,0],[0,e*Math.PI/2,0]]);return nE(a)},yazi(){let e=vD(1024,448,(e,t,n)=>{e.fillStyle=`#fff`,e.textAlign=`center`;for(let[n,r,i]of[[`ABSOLUTE`,112,118],[`CINEMA`,250,372]])e.font=`${r}px "Dela Gothic One", sans-serif`,e.fillText(n,t/2,i,t-24)}),t=()=>new md(4,1.75),n=new I(t3(Array.from({length:14},(e,n)=>t().translate(0,0,-.36*(n+1)/14))),new rf({map:e,alphaTest:.5,color:`#6d6d7a`,roughness:.4,metalness:.3,side:2})),r=new I(t(),new mo({map:e,transparent:!0,color:`#dcd9d0`}));return n.castShadow=!0,new rr().add(n,r)},teker(){let e=K(`#26262c`,.75),t=K(`#d9dee7`,.25,.45),n=K(`#ff7a22`,.35),r=[[new vd(.72,.2,18,56),e],[new vd(.53,.05,12,48),t],[eE(.13,.13,.34,22).rotateX(Math.PI/2),t],[new vd(.3,.035,8,36),n,[0,0,.12]]];for(let t=0;t<36;t++){let n=t/36*CT;for(let t of[-1,1])r.push([ET(.1,.05,.13,.015),e,[Math.cos(n)*.915,Math.sin(n)*.915,t*.075],[0,t*.35,n+Math.PI/2]])}for(let e=0;e<10;e++){let n=e/10*CT;r.push([eE(.028,.034,.44,10),t,[Math.cos(n)*.32,Math.sin(n)*.32,0],[0,0,n-Math.PI/2]])}let i=nE(r);return i.children.forEach(e=>{e.geometry=e.geometry.clone().applyQuaternion(e.quaternion).translate(...e.position).rotateY(Math.PI/2),e.position.set(0,0,0),e.quaternion.identity()}),i},kasket(){let e=new rf({roughness:.95,...TT,map:vD(256,256,(e,t,n)=>{e.fillStyle=`#6a6d7c`,e.fillRect(0,0,t,n),e.lineWidth=3;for(let r=0;r<t;r+=16)for(let t=-16;t<n;t+=8)e.strokeStyle=t/8%2?`#8c90a4`:`#4c4f5e`,e.beginPath(),e.moveTo(r,t),e.lineTo(r+8,t+8),e.lineTo(r+16,t),e.stroke()})}),t=new wc(.62,.62,.05,40,1,!1,-1.15,2.3);return nE([[tE([[.5,0],[.63,.06],[.68,.16],[.6,.27],[.36,.33],[0,.35]],44),e,[0,0,0],[-.1,0,0],[1,1,1.12]],[eE(.52,.52,.07,40),e],[t,K(`#4d505e`,.9),[0,0,.26],[.16,0,0]],[new gd(.05,14,10),e,[0,.36,-.03]]])},buket(){let e=K(`#d5173a`,.55,0,TT),t=K(`#9d0b28`,.6,0,TT),n=K(`#3f8a3a`,.6,0,TT),r=K(`#fdf6ee`,.7,0,TT),i=K(`#f2c25a`,.35,.2),a=new gd(.17,14,10,0,2.3,.35,1.5),o=[[tE([[.06,-.85],[.14,-.5],[.34,-.1],[.56,.1]],30),r],[new vd(.15,.035,10,24).rotateX(Math.PI/2),i,[0,-.46,0]]],s=(n,r,i,s)=>{for(let c=0;c<9;c++){let l=c<3?.45:c<6?.75:1;o.push([a,c%2?e:t,[n,r,i],[l*.25,c*2.2,0],[s*l,s*(1.25-l*.3),s*l]])}};s(0,.26,0,1.15);for(let e=0;e<7;e++){let t=e/7*CT;s(Math.cos(t)*.33,.13,Math.sin(t)*.33,1.05),o.push([new gd(.17,12,8),n,[Math.cos(t+.45)*.5,.06,Math.sin(t+.45)*.5],[0,-t,.5],[1,.12,.5]])}return nE(o)},tugla(){let e=K(`#e23a30`,.3),t=[[ET(1.7,1,1.1,.05),e]];for(let n of[-.56,0,.56])for(let r of[-.27,.27])t.push([eE(.17,.17,.16,26),e,[n,.57,r]]);return nE(t)},araba(){let e=K(`#c3162b`,.22,.35),t=K(`#1b2733`,.08,.4),n=K(`#1d1d22`,.8),r=K(`#e3e7ee`,.22,.5),i=K(`#17171c`,.5),a=K(`#eef1f6`,.15,.6),o=K(`#fff6d8`,.2,0,{emissive:`#ffe9a8`,emissiveIntensity:1.6}),s=K(`#ff3b30`,.3,0,{emissive:`#ff1e10`,emissiveIntensity:1.1}),c=(e,t,n)=>{let r=new wl;return r.moveTo(...e[0]),r.splineThru(e.slice(1).map(e=>new j(...e))),r.closePath(),new cd(r,{depth:t-n*2,bevelSize:n,bevelThickness:n,bevelSegments:5,curveSegments:40}).translate(0,0,-t/2+n).rotateY(-Math.PI/2)},l=[[c([[-1.5,.3],[-1.56,.5],[-1.48,.72],[-.9,.78],[0,.79],[.75,.75],[1.35,.64],[1.55,.48],[1.5,.26],[.8,.22],[0,.22],[-.9,.22]],1.42,.09),e],[c([[-1.12,.74],[-.86,1.06],[-.4,1.2],[.1,1.18],[.42,1.02],[.82,.74],[0,.7]],1.2,.09),t],[c([[-.78,1.12],[-.42,1.23],[.08,1.21],[.28,1.13],[-.2,1.13]],1.1,.04),e],[ET(1.2,.13,.06,.03),i,[0,.4,1.58]],[ET(1.3,.05,.08,.02),a,[0,.29,1.57]],[ET(1.3,.05,.08,.02),a,[0,.33,-1.6]]];for(let t of[-1,1]){l.push([new gd(.13,22,14),o,[t*.52,.53,1.5],[0,0,0],[1.25,.72,.6]],[ET(.3,.1,.06,.03),s,[t*.5,.58,-1.57]]),l.push([ET(.16,.1,.1,.04),e,[t*.76,.86,.52]],[ET(.025,.34,.05,.01),e,[t*.6,.94,-.18],[0,0,t*.12]],[ET(.02,.03,.16,.01),a,[t*.715,.66,-.3]]);for(let e of[-.98,.98]){l.push([new vd(.235,.085,14,36).rotateY(Math.PI/2),n,[t*.66,.32,e]],[eE(.19,.19,.1,30).rotateZ(Math.PI/2),i,[t*.66,.32,e]],[eE(.05,.05,.16,16).rotateZ(Math.PI/2),r,[t*.67,.32,e]]);for(let n=0;n<5;n++){let i=n/5*CT;l.push([ET(.05,.2,.055,.015),r,[t*.715,.32+Math.cos(i)*.1,e+Math.sin(i)*.1],[i,0,0]])}}}let u=new rf({roughness:.6,emissive:`#ffffff`,emissiveIntensity:.25,map:vD(512,128,(e,t,n)=>{e.fillStyle=`#ffd21f`,e.fillRect(0,0,t,n),e.fillStyle=`#17171c`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`92px "Dela Gothic One", sans-serif`,e.fillText(`SATILIK`,t/2,n/2+4,t-40)})});u.emissiveMap=u.map;for(let[e,t,n]of[[1.42,.02,0],[1.42,-.02,Math.PI]])l.push([new md(1.3,.33),u,[0,e,t-.15],[0,n,0]]);return l.push([ET(1.34,.37,.03,.01),i,[0,1.42,-.15]]),nE(l)},bomba(){let e=K(`#4d4a36`,.7),t=K(`#1c1c20`,.5),n=K(`#b8632f`,.75),r=K(`#2c2c31`,.85),i=K(`#d8d4c6`,.5),a=K(`#d6322b`,.4),o=K(`#f0c23a`,.4),s=new rf({roughness:.4,emissive:`#ffffff`,emissiveIntensity:1.3,map:vD(256,80,(e,t,n)=>{e.fillStyle=`#180605`,e.fillRect(0,0,t,n),e.fillStyle=`#ff4a33`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 62px "Barlow Condensed", monospace`,e.fillText(`7355608`,t/2,n/2+3)})});s.emissiveMap=s.map;let c=(e,t)=>[new yd(new ul(e.map(e=>new M(...e))),30,.022,8),t],l=[[new gd(.06,18,12),K(`#ff5040`,.3,0,{emissive:`#ff1a08`,emissiveIntensity:3}),[.5,.42,.24]],[ET(1.3,.16,.86,.04),e,[0,.08,0]],[ET(.66,.16,.56,.04),t,[.24,.3,.02]],[new md(.5,.15).rotateX(-Math.PI/2),s,[.18,.385,-.14]]];for(let e=0;e<3;e++)l.push([eE(.105,.105,.82,22).rotateX(Math.PI/2),n,[-.5+e*.215,.26,0]]);for(let e of[-.24,.24])l.push([ET(.68,.25,.09,.05),r,[-.285,.26,e]]);for(let e=0;e<9;e++)l.push([ET(.09,.04,.07,.012),i,[.06+e%3*.12,.39,.02+Math.floor(e/3)*.095]]);return l.push(c([[-.4,.34,-.38],[-.2,.55,-.44],[.12,.5,-.34],[.2,.36,-.22]],a),c([[-.2,.34,.38],[0,.56,.42],[.3,.5,.36],[.36,.36,.24]],o)),nE(l)},sise(){let e=vD(768,200,(e,t,n)=>{e.fillStyle=`#f4ead0`,e.fillRect(0,0,t,n),e.fillStyle=`#3b2468`,e.fillRect(0,0,t,26),e.fillRect(0,n-26,t,26),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`62px "Dela Gothic One"`;for(let r of[t/6,t/2,t*5/6])e.fillStyle=`#3b2468`,e.fillText(`XXX`,r,n*.67),e.fillStyle=`#c8952e`,e.beginPath(),e.arc(r,58,21,0,CT),e.fill(),e.fillStyle=`#f4ead0`,e.beginPath(),e.arc(r+10,52,18,0,CT),e.fill()});return nE([[tE([[0,-.72],[.17,-.72],[.205,-.69],[.212,-.62],[.212,.1],[.19,.23],[.12,.37],[.076,.47],[.068,.72]],44),aE],[tE([[0,-.68],[.18,-.68],[.185,.04],[0,.05]],28),K(`#e39a24`,.3,0,{emissive:`#8a4a05`,emissiveIntensity:.6})],[new wc(.217,.217,.44,44,1,!0),K(`#ffffff`,.7,0,{map:e}),[0,-.28,0]],...sE])},boyun(){return nE([[tE([[.17,-.2],[.13,-.08],[.076,.05],[.068,.3]],9),aE],...sE.map(([e,t,[n,r,i]])=>[e,t,[n,r-.42,i]])])},bot:function(){let t=(e,t,n)=>new M(e,t,n),n=new ul(cE.map(([e,n])=>t(e,n,0))),r=new ul(cE.map(([,,e,n,r])=>t(e,n,r))),i=(e,i,a=0)=>{let o=n.getPoint(e),s=n.getTangent(e),c=r.getPoint(e),l=Math.cos(i)*((Math.cos(i)>0?c.y:c.x)+a);return t(o.x+s.y*l,Math.max(.02-a,o.y-s.x*l),Math.sin(i)*(c.z+a))},a=(e,t,n,r,a,o,s=0)=>{let c=new md(1,1,o,a),l=c.attributes.position,u=c.attributes.uv;for(let c=0,d=0;c<=a;c++)for(let f=0;f<=o;f++,d++){let p=e+(t-e)*c/a,m=n+(r-n)*f/o,h=i(p,m,s);l.setXYZ(d,h.x,h.y,h.z),u.setXY(d,m*1.1,p*5)}return c.computeVertexNormals(),c},o=(e,t,n=24,r=!1)=>new yd(new ul(e,r),n,t,8,r),s=(e,t,n,r)=>Array.from({length:r+1},(i,a)=>e(t+(n-t)*a/r)),c=vD(256,256,(e,t)=>{e.fillStyle=`#808080`,e.fillRect(0,0,t,t);for(let n=0;n<2600;n++)e.fillStyle=`rgba(${n%2?`255,255,255`:`0,0,0`},${.05+wT()*.12})`,e.beginPath(),e.ellipse(wT()*t,wT()*t,1+wT()*4,1+wT()*2,wT()*3,0,CT),e.fill()});c.colorSpace=``,c.wrapS=c.wrapT=e;let l=(e,t=.42)=>K(e,t,.05,{bumpMap:c,bumpScale:1.6,side:2}),u=l(`#6e3b1e`),d=l(`#3f2011`,.5),f=K(`#d39a55`,.6),p=K(`#17130f`,.8),m=K(`#cfd6e2`,.22,.45,TT),h=K(`#eab64c`,.25,.45),g=K(`#f2e6cb`,.7),_=K(`#c62331`,.55),v=K(`#f0c98a`,.7),y=(e,t,n,r,i=0)=>{let a=[[-.44,.06],[-.36,.22],[-.12,.315],[.25,.305],[.6,.385],[.92,.42],[1.2,.32],[1.4,.06]].filter(([n])=>n>=e&&n<=t),o=e=>a.map(([t,n])=>new j(t+Math.sign(t-.4)*i,e*(n+i)));return new cd(new wl([...new bl(o(1)).getPoints(40),...new bl(o(-1).reverse()).getPoints(40)]),{depth:r,bevelSize:.018,bevelThickness:.018,bevelSegments:2}).rotateX(-Math.PI/2).translate(0,n,0)},b=(e,t)=>[.47+e*.088,t*.58],x=[0,1,2,3,4,5],S=new at,C=x.flatMap(e=>[-1,1].map(n=>{let[r,a]=b(e,n),o=i(r,a,.045),s=i(r,a,.2).sub(o).normalize();return new vd(.036,.014,8,18).applyQuaternion(S.setFromUnitVectors(t(0,0,1),s)).translate(o.x,o.y,o.z)})),w=x.slice(0,5).flatMap(e=>[-1,1].map(t=>{let[n,r]=b(e,t),[a,s]=b(e+1,-t);return o([i(n,r,.03),i((n+a)/2,0,.085+(t>0?.03:0)),i(a,s,.03)],.024,14)})),T=i(.92,0,.1),E=[-1,1].flatMap(e=>[o([T,T.clone().add(t(.12,.12,e*.16)),T.clone().add(t(.1,-.02,e*.36)),T.clone().add(t(.06,-.12,e*.18)),T],.024,26),o([T,T.clone().add(t(.1,-.16,e*.1)),T.clone().add(t(.06,-.38,e*.17))],.022,14)]),D=[];for(let[e,t,n,r]of[[e=>i(.345,e,.02),-1.9,1.9,22],[e=>i(e,.8,.036),.44,.97,18],[e=>i(e,-.8,.036),.44,.97,18],[e=>i(.745,e,.03),2,4.28,16]])for(let i=0;i<r;i++){let a=e(t+(n-t)*i/r),s=e(t+(n-t)*(i+.55)/r);D.push(o([a,s],.0095,1))}let ee=[.5,.66,.82,.98,1.13].map(e=>new xc(.085,.1,.62-Math.abs(e-.85)*.4).translate(e,-.25,0)),te=vD(4,128,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(.05,`#000`),r.addColorStop(.62,`#fff`),e.fillStyle=r,e.fillRect(0,0,t,n)});te.colorSpace=``;let O=tE(Array.from({length:40},(e,t)=>{let n=t/39;return[.4+n*.2+Math.sin(n*34)*.022*(1-n)+Math.sin(n*13+1)*.018,1.86+n*3.1]}),40);return nE([[a(0,1,-Math.PI,Math.PI,60,48),u],[a(.72,.99,-Math.PI,Math.PI,14,40,-.03),p],[a(.015,.27,-2.1,2.1,16,34,.02),m],[o(s(e=>i(.27,e,.02),-2.1,2.1,20),.017,60),h],[a(.41,1,-.4,.4,24,10,.012),d],...[-1,1].map(e=>[a(.43,.985,e*.4,e*.86,26,8,.03),d]),[a(.5,.735,2,4.28,14,24,.022),d],[o(s(e=>i(1,e,-.005),-Math.PI,Math.PI*.94,24),.062,70,!0),d],[ET(.05,.3,.17,.02),_,i(.965,Math.PI,.045).toArray()],[y(-1,2,-.05,.05,.035),f],[y(-1,2,-.2,.13,.015),p],[y(-1,.3,-.3,.12,.005),p],[t3(ee),p],[t3(C),h],[t3(w),g],[t3(E),g],[t3(D),v],[O,K(`#33406e`,.85,0,{alphaMap:te,transparent:!0,side:2})]])},capa(){let e=K(`#5d6a7c`,.42,.45),t=K(`#93a2b6`,.32,.5),n=K(`#e8bd5c`,.3,.4),r=new I(new vd(.62,.095,16,48,Math.PI*.86)).geometry.rotateZ(Math.PI*1.07),i=[[eE(.085,.115,1.75,22),e,[0,.98,0]],[r,e,[0,.72,0]],[new gd(.15,22,14),e,[0,.12,0],[0,0,0],[1,.8,1]],[eE(.065,.065,1.1,18).rotateX(Math.PI/2),t,[0,1.62,0]],[new vd(.17,.045,12,30),n,[0,2.02,0]]];for(let e of[-1,1])i.push([new Tc(.2,.44,4),t,[e*.66,.86,0],[0,0,-e*.5],[1,1,.42]],[new gd(.1,16,12),n,[0,1.62,e*.55]]);for(let e=0;e<9;e++)i.push([new vd(.1,.032,10,22),t,[0,2.25+e*.19,0],[0,e%2?Math.PI/2:0,0],[.78,1.25,1]]);return nE(i)},damga(){let e=K(`#7c4224`,.38),t=K(`#532a16`,.45),n=K(`#d3192b`,.5),r=K(`#e0b050`,.3,.4);return nE([[ET(1.5,.2,1.05,.05),n,[0,.1,0]],[ET(1.62,.26,1.16,.06),e,[0,.33,0]],[ET(1.66,.05,1.2,.02),r,[0,.47,0]],[tE([[0,0],[.24,0],[.26,.05],[.13,.16],[.11,.42],[.15,.6],[.27,.78],[.31,.98],[.25,1.17],[.12,1.27],[0,1.29]],36),t,[0,.48,0]],[new vd(.14,.035,10,30).rotateX(Math.PI/2),r,[0,.66,0]]])},kristal(){let e=tE([[0,-.62],[.2,-.1],[.17,.2],[0,.8]],6).toNonIndexed();return e.computeVertexNormals(),nE([[e,K(`#ff2a22`,.12,.1,{emissive:`#c4060a`,emissiveIntensity:1.1,flatShading:!0})],[e,new mo({color:new F(`#ff7a5c`).multiplyScalar(1.6)}),[0,.02,0],[0,.5,0],[.45,.8,.45]]])}};function uE(e,t,n,r){let i=vD(256,360,(i,a,o)=>{i.fillStyle=e,i.fillRect(0,0,a,o),i.strokeStyle=n,i.lineWidth=7,i.strokeRect(14,14,a-28,o-28),i.fillStyle=t,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`150px serif`,i.fillText(`♦`,a/2,o/2+6);for(let e of[0,Math.PI])i.save(),i.translate(a/2,o/2),i.rotate(e),i.font=`700 58px serif`,i.fillText(r,-86,-132),i.restore()}),a=new rf({map:i,roughness:.35,emissive:`#ffffff`,emissiveMap:i,emissiveIntensity:.18}),o=K(n,.5);return nE([[new xc(.56,.8,.02),[o,o,o,o,a,a]]])}var dE={},fE=e=>dE[e]??=lE[e]();function pE(e){let t=fE(e).clone();return C9.add(t),t}async function mE(e,t=.2){let n=e.scale.x;t&&await B(t,t=>e.scale.setScalar(n*(1-t)||.001)),e.removeFromParent()}var hE=(e,t,n)=>{let r=new md(e,t,4,4),i=r.attributes.position;for(let r=0;r<i.count;r++)i.setZ(r,n*(i.getX(r)/e)**2*4+n*.5*(i.getY(r)/t)**2*4);return r.computeVertexNormals(),r},gE=(e,t=128,n=128)=>new rf({map:vD(t,n,e),roughness:.8,...TT}),_E={shard:{n:48,life:1.5,g:11,y:.06,size:1,make:()=>[new pd(.13).scale(.55,1.35,.55),K(`#ff3b2e`,.15,.1,{emissive:`#b8060a`,emissiveIntensity:1,flatShading:!0})]},shell:{n:48,life:3.2,g:13,y:.07,size:1.15,tip:1,make:()=>[tE([[0,-.15],[.065,-.15],[.065,-.12],[.05,-.11],[.055,.06],[.035,.1],[.035,.15]],10),K(`#e0a13a`,.3,.5,{emissive:`#7a4300`,emissiveIntensity:.9,...TT})]},rock:{n:40,life:1.6,g:15,y:.08,size:1,make:()=>[new el(.14,1),K(`#8d7a62`,.95)]},cream:{n:40,life:1.3,g:11,y:.05,size:1,dead:1,colors:[`#fff3e2`,`#fff3e2`,`#ff8fb8`,`#5a2d18`],make:()=>[new gd(.12,12,8).scale(1,.75,1),K(`#ffffff`,.4)]},cam:{n:48,life:1.6,g:12,y:.05,size:1.1,make:()=>[new _d(.16).scale(.8,1.3,.22),K(`#3cc26c`,.07,.1,{emissive:`#0f6a30`,emissiveIntensity:.8,flatShading:!0})]},icki:{n:64,life:1,g:12,y:.03,size:1,dead:1,make:()=>[new gd(.075,10,8),K(`#f5ab2e`,.12,0,{emissive:`#b25c06`,emissiveIntensity:.7})]},mirror:{n:48,life:1.5,g:9,y:.05,size:1,colors:[`#ffffff`,`#ff8ad0`,`#7fe4ff`,`#ffe37a`,`#a9ff9a`],make:()=>[new xc(.15,.15,.03),K(`#ffffff`,.15,.2,{emissive:`#ffffff`,emissiveIntensity:.25})]},paper:{n:20,life:2,g:5,slow:1.3,y:.05,size:1,make:()=>[hE(.42,.56,.05),gE((e,t,n)=>{e.fillStyle=`#f7f1df`,e.fillRect(0,0,t,n),e.fillStyle=`#b3261e`,e.fillRect(24,14,80,9),e.fillStyle=`#8a8270`;for(let t=0;t<7;t++)e.fillRect(14,36+t*12,100-t%3*14,4)})]},bill:{n:24,life:2,g:5,slow:1.2,y:.05,size:1,make:()=>[hE(.56,.28,.05),gE((e,t,n)=>{e.fillStyle=`#6fae7c`,e.fillRect(0,0,t,n),e.strokeStyle=`#2f6b42`,e.lineWidth=8,e.strokeRect(8,6,t-16,n-12),e.fillStyle=`#2f6b42`,e.beginPath(),e.arc(t/2,n/2,17,0,CT),e.fill()},128,64)]},petal:{n:48,life:2,g:5,slow:1.1,y:.05,size:1,colors:[`#e01a40`,`#b50f30`,`#ff5a7a`,`#fff1ee`],make:()=>[hE(.24,.28,.06),K(`#ffffff`,.6,0,TT)]},drop:{n:64,life:.95,g:12,y:.03,size:1,dead:1,make:()=>[new gd(.075,10,8),K(`#8fd6ff`,.1,0,{emissive:`#2f8fd6`,emissiveIntensity:.5})]},chip:{n:32,life:1.9,g:12,y:.05,size:1,colors:[`#ffd25a`,`#d6232f`,`#ffd25a`,`#1f1a26`],make:()=>[eE(.15,.15,.05,24),K(`#ffffff`,.3,.15)]},brick:{n:40,life:1.9,g:13,y:.1,size:1,colors:[`#e23a30`,`#ffd12e`,`#2f7fe8`,`#3cb44a`,`#ff8a1f`],make:()=>[ET(.3,.2,.3,.03),K(`#ffffff`,.3)]}},vE=new nr,yE=new F,bE={};function xE(e){if(bE[e])return bE[e];let t=_E[e],[n,r]=t.make(),i=new gs(n,r,t.n);i.frustumCulled=i.visible=!1,vE.scale.setScalar(0),vE.updateMatrix();for(let e=0;e<t.n;e++)i.setMatrixAt(e,vE.matrix),t.colors&&i.setColorAt(e,yE.set(t.colors[e%t.colors.length]));return C9.add(i),bE[e]={...t,m:i,next:0,bits:Array.from({length:t.n},()=>({age:t.life,p:new M,v:new M,r:new M,w:0,k:1}))}}function SE(e,t,n,{push:r=[0,3,0],wide:i=2.4,size:a=1}={}){let o=xE(e);o.m.visible=!0;for(let e=0;e<n;e++){let e=o.bits[o.next++%o.n];e.age=-wT()*.04,e.p.copy(t),e.v.set(r[0]+(wT()-.5)*2*i,r[1]*(.6+wT()*.7),r[2]+(wT()-.5)*2*i),e.r.set(wT()*6,wT()*6,wT()*6),e.w=6+wT()*10,e.k=a*(.7+wT()*.6)}}f3.add(e=>{for(let t of Object.values(bE)){if(!t.m.visible)continue;let n=!1;t.bits.forEach((r,i)=>{r.age>t.life||(r.age+=e,n=!0,r.v.y-=t.g*e,t.slow&&r.v.y<-t.slow&&(r.v.y=-t.slow,r.v.x+=Math.sin(r.age*6+i)*3*e,r.v.x*=.97,r.v.z*=.96),r.p.addScaledVector(r.v,e),r.p.y<t.y&&(r.p.y=t.y,r.v.set(r.v.x*.5,t.dead||t.slow||r.v.y>-1.2?0:-r.v.y*.42,r.v.z*.5),r.w*=t.slow?0:.5,t.tip||t.slow)&&(r.r.x=Math.PI/2),r.r.x+=r.p.y>t.y+.01?r.w*e:0,r.r.z+=r.w*.6*e,vE.position.copy(r.p),vE.rotation.set(r.r.x,r.r.y,r.r.z),vE.scale.setScalar(t.size*r.k*Math.max(0,Math.min(1,(t.life-r.age)*3))),vE.updateMatrix(),t.m.setMatrixAt(i,vE.matrix))}),t.m.instanceMatrix.needsUpdate=!0,t.m.visible=n}});var CE=(e,t,n,r,i,a=0)=>{e.beginPath();for(let o=0;o<n*2;o++){let s=(o%2?i:r)*(1-.18*(o*7%5)/5),c=a+o/(n*2)*CT;e.lineTo(t/2+Math.cos(c)*s,t/2+Math.sin(c)*s)}e.closePath()},wE=(e,t)=>{e.fillStyle=`#fffdf6`,e.strokeStyle=`#2a1a2e`,e.lineWidth=t*.022,e.lineJoin=`round`;for(let[n,r]of[[.12,.4],[.31,.78],[.5,.5],[.69,.78],[.88,.4]]){let i=n*t,a=t*.095,o=t*.1,s=o+r*t;e.beginPath(),e.moveTo(i-a,o),e.quadraticCurveTo(i,o-t*.06,i+a,o),e.quadraticCurveTo(i+a*.9,o+r*t*.6,i,s),e.quadraticCurveTo(i-a*.9,o+r*t*.6,i-a,o),e.closePath(),e.fill(),e.stroke()}},TE={birikinti:(e,t)=>{for(let[n,r]of[[`rgba(255,236,190,.95)`,1],[`rgba(214,134,24,.92)`,.86]]){e.fillStyle=n;for(let[n,i,a]of[[.5,.5,.3],[.3,.42,.15],[.68,.36,.17],[.7,.64,.14],[.36,.7,.16],[.14,.6,.06],[.88,.5,.055],[.52,.13,.06]])e.beginPath(),e.arc(n*t,i*t,a*t*r,0,CT),e.fill()}e.fillStyle=`rgba(255,255,255,.6)`;for(let[n,r,i]of[[.42,.4,.05],[.6,.56,.03],[.5,.33,.02]])e.beginPath(),e.arc(n*t,r*t,i*t,0,CT),e.fill()},parilti:(e,t)=>{let n=t/2;e.translate(n,n);for(let[t,r,i]of[[`#ffd23d`,1,.13],[`#ffffff`,.72,.08]]){e.fillStyle=t;for(let[t,a]of[[0,1],[Math.PI/4,.5]]){e.save(),e.rotate(t),e.beginPath();for(let t=0;t<8;t++){let o=n*a*(t%2?i:r),s=t*Math.PI/4;e.lineTo(Math.cos(s)*o,Math.sin(s)*o)}e.fill(),e.restore()}}},duman:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,.85)`),n.addColorStop(.5,`rgba(255,255,255,.4)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},alev:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,4,t/2,t/2,t/2);n.addColorStop(0,`#fff`),n.addColorStop(.2,`#ffe08a`),n.addColorStop(.6,`rgba(255,140,30,.9)`),n.addColorStop(1,`rgba(255,110,0,0)`),e.fillStyle=n,CE(e,t,7,t*.48,t*.19),e.fill()},vurus:(e,t)=>{e.fillStyle=`#ff9a1f`,CE(e,t,9,t*.49,t*.25,.2),e.fill(),e.fillStyle=`#ffe27a`,CE(e,t,9,t*.38,t*.19,.2),e.fill(),e.fillStyle=`#fff`,CE(e,t,9,t*.25,t*.12,.2),e.fill()},catlak:(e,t)=>{let n=t/2;for(let[r,i]of[[11,`rgba(24,16,12,.92)`],[4,`rgba(120,88,58,.75)`]]){e.strokeStyle=i,e.lineWidth=r,e.lineJoin=`round`;for(let r=0;r<13;r++){let i=r/13*CT,a=t*.09,o=n+Math.cos(i)*a,s=n+Math.sin(i)*a;e.beginPath(),e.moveTo(o,s);for(let n=1;n<6;n++)i+=Math.sin(r*5.3+n*2.9)*.32,a=t*(.05+(.02+.045*(r*3%4)/3)),o+=Math.cos(i)*a,s+=Math.sin(i)*a,e.lineTo(o,s);e.stroke()}}},krema:(e,t)=>{let n=t/2,r=(r,i,a)=>{e.beginPath(),e.arc(n+r*t,n*.94+i*t,a*t,0,CT),e.fill()},i=i=>{r(0,0,.23*i);for(let e=0;e<11;e++){let t=e/11*CT+e%3*.13,n=.2+.035*(e*5%4);r(Math.cos(t)*n*i,Math.sin(t)*n*i,(.055+.018*(e*7%3))*i)}for(let[r,a,o]of[[-.17,.2,.17],[.02,.24,.24],[.17,.18,.13]])e.beginPath(),e.roundRect(n+r*t-t*.035*i,n+(a-.12)*t,t*.07*i,(o+.1)*t*i,t*.035),e.fill()};e.fillStyle=`#e3c7a4`,i(1.05),e.fillStyle=`#fff8ec`,i(.96),e.fillStyle=`#ff8fb8`;for(let[r,i,a]of[[-.12,-.1,.045],[.13,-.03,.035],[.02,.08,.05]])e.beginPath(),e.arc(n+r*t,n+i*t,a*t,0,CT),e.fill();e.fillStyle=`#d4122c`,e.beginPath(),e.arc(n+.03*t,n-.15*t,.05*t,0,CT),e.fill()},ustdis:(e,t)=>wE(e,t),altdis:(e,t)=>{e.translate(0,t),e.scale(1,-1),wE(e,t)},rune:(e,t)=>{let n=t/2;e.strokeStyle=`#ff3a2e`,e.fillStyle=`#ffb199`,e.shadowColor=`#ff2010`,e.shadowBlur=16;for(let[r,i]of[[.46,9],[.4,4],[.2,6]])e.lineWidth=i,e.beginPath(),e.arc(n,n,r*t,0,CT),e.stroke();e.lineWidth=6;for(let r of[0,Math.PI]){e.beginPath();for(let i=0;i<4;i++){let a=r+i/3*CT-Math.PI/2;e.lineTo(n+Math.cos(a)*t*.4,n+Math.sin(a)*t*.4)}e.stroke()}for(let r=0;r<18;r++){let i=r/18*CT;e.save(),e.translate(n+Math.cos(i)*t*.43,n+Math.sin(i)*t*.43),e.rotate(i),e.fillRect(-5,-9,10,5),e.fillRect(-5,r%3?0:4,10,5),e.restore()}},kirksekiz:(e,t)=>{let n=t/2;e.translate(n,n),e.rotate(-.16),e.strokeStyle=e.fillStyle=`#d8122a`,e.lineWidth=t*.045,e.strokeRect(-t*.4,-t*.29,t*.8,t*.58),e.lineWidth=t*.014,e.strokeRect(-t*.35,-t*.24,t*.7,t*.48),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${t*.36}px "Dela Gothic One", sans-serif`,e.fillText(`48`,0,-t*.035),e.font=`700 ${t*.095}px "Barlow Condensed", sans-serif`,e.fillText(`SINIFTA KALDI`,0,t*.165)},sus:(e,t)=>{let n=t/2,r=t/100;e.translate(n,n),e.lineCap=e.lineJoin=`round`,e.fillStyle=`rgba(28,8,14,.82)`,e.beginPath(),e.arc(0,0,44*r,0,CT),e.fill(),e.strokeStyle=`#fff`,e.fillStyle=`#fff`,e.lineWidth=5*r,e.beginPath(),e.roundRect(-9*r,-27*r,18*r,34*r,9*r),e.fill(),e.beginPath(),e.arc(0,-3*r,18*r,.12,Math.PI-.12),e.moveTo(0,15*r),e.lineTo(0,26*r),e.moveTo(-10*r,26*r),e.lineTo(10*r,26*r),e.stroke(),e.strokeStyle=`#ff2b46`,e.lineWidth=8*r,e.beginPath(),e.arc(0,0,43*r,0,CT),e.moveTo(-30*r,-30*r),e.lineTo(30*r,30*r),e.stroke()},nota:(e,t)=>{e.fillStyle=`#ffd45c`,e.strokeStyle=`#6b3a00`,e.lineWidth=t*.035,e.lineJoin=`round`;let n=new Path2D,r=t/100;n.ellipse(30*r,76*r,15*r,11*r,-.4,0,CT),n.moveTo(85*r,66*r),n.ellipse(70*r,66*r,15*r,11*r,-.4,0,CT),n.moveTo(37*r,74*r),n.lineTo(37*r,22*r),n.lineTo(84*r,12*r),n.lineTo(84*r,64*r),n.lineTo(77*r,64*r),n.lineTo(77*r,31*r),n.lineTo(44*r,38*r),n.lineTo(44*r,74*r),n.closePath(),e.stroke(n),e.fill(n)},iz:(e,t)=>{e.fillStyle=`rgba(18,14,14,.85)`;for(let n=0;n<16;n++)for(let r of[-1,1])e.save(),e.translate(t/2+r*t*.2,(n+.5)*(t/16)),e.rotate(r*.5),e.fillRect(-t*.17,-t*.018,t*.34,t*.036),e.restore()},dalga:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,t*.4,t/2,t/2,t*.5);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.65,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},halka:(e,t)=>{let n=e.createRadialGradient(t/2,t/2,t*.3,t/2,t/2,t*.5);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.72,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)},kungfu:(e,t)=>{e.font=`900 ${t*.46}px "Yu Mincho", "SimSun", "Songti SC", "Noto Serif CJK SC", serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=20,e.strokeStyle=`#7a3200`,e.strokeText(`功夫`,t/2,t/2),e.fillStyle=`#ffd766`,e.fillText(`功夫`,t/2,t/2)},yarasa:(e,t)=>{e.fillStyle=`#140d1f`,e.strokeStyle=`#8a63d6`,e.lineWidth=5,e.beginPath();let n=t/100;for(let[t,r]of[[50,34],[46,26],[43,36],[34,40],[24,28],[4,30],[12,42],[14,56],[24,52],[31,62],[38,56],[50,74],[62,56],[69,62],[76,52],[86,56],[88,42],[96,30],[76,28],[66,40],[57,36],[54,26]])e.lineTo(t*n,r*n);e.closePath(),e.stroke(),e.fill(),e.fillStyle=`#fff`;for(let t of[47,53])e.beginPath(),e.arc(t*n,41*n,1.5*n,0,CT),e.fill()},kalp:(e,t)=>{e.fillStyle=`#ff4f7d`,e.strokeStyle=`#fff`,e.lineWidth=9;let n=t/2;e.beginPath(),e.moveTo(n,t*.85),e.bezierCurveTo(-t*.1,t*.5,t*.18,t*.02,n,t*.3),e.bezierCurveTo(t*.82,t*.02,t*1.1,t*.5,n,t*.85),e.stroke(),e.fill()}},EE={},eD=e=>EE[e]??=vD(256,256,TE[e]),tD=new md(1,1).rotateX(-Math.PI/2);function nD(e,t,n,{flat:r=!1,color:i=`#ffffff`,turn:a=0,tall:o=1,front:s=!0}={}){let c={map:eD(e),color:i,transparent:!0,depthWrite:!1},l=r?new I(tD,new mo(c)):new oo(new ya({...c,depthTest:!s,rotation:a}));return l.position.copy(t),r&&(l.rotation.y=a),l.scale.set(n,r?1:n*o,n*o),l.renderOrder=r?1:6,C9.add(l),l.userData.off=async(e=.3)=>{await B(e,e=>l.material.opacity=1-e),l.removeFromParent(),l.material.dispose()},l}function rD(e,t,n=6,r=1,i=.9){for(let a=0;a<n;a++){let n=e.clone().add(new M((wT()-.5)*r,(wT()-.3)*r*.6,(wT()-.5)*r)),a=new M((wT()-.5)*r,i*(.6+wT()),(wT()-.5)*r),o=nD(`duman`,n,.1,{color:t,front:!1});B(.7+wT()*.5,e=>{o.position.copy(n).addScaledVector(a,e),o.scale.setScalar(r*(.4+e)),o.material.opacity=.75*(1-e)}).then(()=>{o.removeFromParent(),o.material.dispose()})}}var iD=(e,t,n)=>new M(e,t,n),aD=Math.random,oD=13,sD=3,cD={},lD=new md(1,1),uD=(e,t,n)=>new tf({uniforms:{uMap:{value:e},uColor:{value:new F(t)},uA:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1,side:2,defines:n?{TAIL:1}:{},vertexShader:`attribute float aA;varying vec2 vUv;varying float vA;void main(){vUv=uv;vec4 p=vec4(position,1.);vA=1.;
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
    }`}),dD=(e,t=`#ff7a12`)=>vD(512,200,(n,r,i)=>{n.font=`${e.length>5?74:128}px "Dela Gothic One"`,n.textAlign=`center`,n.textBaseline=`middle`,n.lineJoin=`round`,n.lineWidth=34,n.strokeStyle=`#2a1206`,n.strokeText(e,r/2,i/2),n.lineWidth=14,n.strokeStyle=`#fff`,n.strokeText(e,r/2,i/2),n.fillStyle=t,n.fillText(e,r/2,i/2)});function fD(e,t,n,r,i){let a=new oo(new ya({map:e,transparent:!0,depthTest:!1,depthWrite:!1,rotation:r}));a.position.copy(t),a.renderOrder=9,C9.add(a),B(i,e=>{let t=Math.min(1,e*5),r=n*(.4+.6*z.back(t));a.scale.set(r*2.56,r,1),a.material.opacity=Math.min(1,(1-e)*4)},z.lin).then(()=>{a.removeFromParent(),a.material.dispose()})}async function pD(e,t,n,r,i){let a=Math.max(1,oC()*.9),o=new rr;o.position.copy(iD(t.x,0,t.z)),o.rotation.y=Math.PI/2,o.scale.x=-n,C9.add(o);let s=(e,r,i=0)=>iD(t.x+i,r,t.z+n*e),c=2.75,l=[`arhan-1`,`arhan-2`].filter(e=>cD[e]).map(e=>{let t=new I(lD,uD(cD[e],r,!0)),n=cD[e].image;return t.scale.set(c*n.width/n.height,c,1),t.renderOrder=4,t.visible=!1,o.add(t),t}),u=new gs(lD,new mo({color:`#ffe9b8`,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,side:2}),30),d=Array.from({length:30},()=>[aD(),.1+aD()*3.6,1+aD()*1.6,.012+aD()*.03]);u.frustumCulled=!1,u.renderOrder=3,o.add(u);let f=lD.clone(),p=new cs(new Float32Array(39),1);f.setAttribute(`aA`,p);let m=new gs(f,uD(cD.yumruk??null,r),39);m.frustumCulled=!1,m.renderOrder=6,m.visible=!!cD.yumruk,o.add(m);let h=new I(lD,uD(cD.yumruk??null,r));h.renderOrder=7,h.visible=!1,o.add(h);let g=new nr,_=-(l[0]?.scale.x??4)/2-.35,v=i?i.group.position.clone():null,y=(e,t=0)=>{i&&i.group.position.set(v.x,v.y+t,v.z+n*e)},b=(e,t=_,n=1.625)=>l.forEach((r,i)=>{r.visible=i===e,r.position.set(t,n,0)}),x=e=>d.forEach(([t,n,r,i],a)=>{g.position.set(-7+(t+e*2.4)%1*11,n,-.6),g.rotation.set(0,0,0),g.scale.set(r,i,1),g.updateMatrix(),u.setMatrixAt(a,g.matrix),u.instanceMatrix.needsUpdate=!0}),S=e.position.clone();tO(e=>Math.abs(e.x-t.x)>1),cS.forEach((e,n)=>{e.visible=h8[n]<t.x+1}),iC(s(-1.7,2.1,7.4*a),s(-1.35,1.55),.34,z.out),G(`throw`),l.length&&(e.visible=!1),await B(.3,e=>{b(1,_-2.6*(1-e)),l.forEach(t=>{t.material.uniforms.uA.value=e}),u.material.opacity=.55*e,x(e*.2)},z.out);let C=Array.from({length:oD},(e,t)=>({o:t/oD,last:1,y0:0,y1:0,z:0,s:1})),w=0,T=0,E=1.45;await B(E,e=>{if(C.forEach((t,n)=>{let r=(e*4.833333333333333+t.o)%1;r<t.last&&Object.assign(t,{y0:1.55+(aD()-.5)*1.5,y1:.55+aD()*1.25,z:.1+aD()*.7,s:.62+aD()*.3}),t.last=r;for(let e=0;e<sD;e++){let i=Math.max(0,r-e*.09),a=1-(1-Math.min(1,i/.55))**3,o=t.s*2.08*(1+.55*(1-a));g.position.set(-3.3+3.25*a-o/2+.12,t.y0+(t.y1-t.y0)*a,t.z-e*.01),g.rotation.set(0,0,Math.atan2(t.y1-t.y0,3.25)),g.scale.set(o,t.s,1),g.updateMatrix(),m.setMatrixAt(n*sD+e,g.matrix),p.setX(n*sD+e,Math.min(1,i*7)*Math.max(0,1-Math.max(0,r-.62)/.3)*[1,.35,.16][e])}}),m.instanceMatrix.needsUpdate=p.needsUpdate=!0,x(.2+e*E),b(Math.floor(e*E/.085)%2,_+(aD()-.5)*.07,1.625+(aD()-.5)*.06),e*E<w)return;w+=.06,T++;let t=s((aD()-.5)*.7,.5+aD()*1.4,.35),n=nD(`vurus`,t,.4,{turn:aD()*6}),r=.6+aD()*.7;B(.06,e=>n.scale.setScalar(.3+r*e)).then(()=>n.userData.off(.12)),y(.1+aD()*.14,aD()*.05),G(`punch`),sC(.13),T%2&&_D(t,`#ffd27a`,5,5,.26),T%5==1&&fD(cD.bas,s(.75+(aD()-.5)*1.1,1.9+aD()*.85,.6),.5+aD()*.16,(aD()-.5)*.5,.42)},z.lin),m.visible=!1,y(0),G(`charge`),eC(.85,.2),cD.yumruk&&(h.visible=!0),iC(s(-1.5,1.7,6.5*a),s(-1.05,1.5),.36,z.out),await B(.38,e=>{b(1,_-.75*e),h.scale.set(3.7*(.75+.25*e),1.78*(.75+.25*e),1),h.position.set(-3.1-.9*e,1.5+(aD()-.5)*.05*e,.8),h.material.uniforms.uA.value=e,u.material.opacity=.55*(1-e)},z.out),await B(.085,e=>{b(0,_-.75+.95*e),h.position.x=-4+2.3*e,h.scale.x=3.7*(1+.35*Math.sin(e*Math.PI))},z.in),vC(.55,.35),G(`boom`),G(`slam`),sC(.8),eC(.6,.3),_D(s(0,1.1),r,70,10,.4),SE(`rock`,s(.2,.2),16,{push:[0,5,n*3],wide:3}),rD(s(.3,.2),`#d9c7a2`,7,1.5,.8),fD(cD.son,s(.2,2.75,.8),.95,-n*.08,.85);let D=nD(`catlak`,s(.1,.06),3.4,{flat:!0,turn:aD()*6}),ee=nD(`vurus`,s(0,1.2,.4),1,{turn:aD()*6}),te=nD(`halka`,s(0,1.2,.4),.5);te.material.color.setRGB(2.4,1.5,.5),B(.09,e=>ee.scale.setScalar(1+2.2*e)).then(()=>ee.userData.off(.2)),B(.4,e=>{te.scale.setScalar(.5+7*e),te.material.opacity=1-e},z.out).then(()=>{te.removeFromParent(),te.material.dispose()}),V(1.1).then(()=>D.userData.off(.7)),B(.12,e=>y(.75*e,.3*e),z.out).then(()=>B(.32,e=>y(.75*(1-e),.3*(1-e)),z.io)),await V(.5),nO();for(let e of cS)e.visible=!0;let{uAlpha:O}=e.userData.u;e.position.copy(S),e.visible=!0,await B(.3,e=>{O.value=e;for(let t of[...l,h])t.material.uniforms.uA.value=1-e}),o.removeFromParent();for(let e of[...l,h,m,u])e.material.dispose();f.dispose(),m.dispose(),u.dispose()}var mD=(e,t,n)=>new M(e,t,n),hD=e=>{e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),[e.material??[]].flat().forEach(e=>e.dispose())})},gD=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`#fff`),n.addColorStop(.35,`rgba(255,255,255,.85)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new _c(e)})();function _D(e,t,n=22,r=4,i=.3){let a=new Float32Array(n*3),o=[];for(let t=0;t<n;t++)e.toArray(a,t*3),o.push(mD(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(r*(.4+Math.random())));let s=new ca().setAttribute(`position`,new vi(a,3)),c=new lc({color:new F(t).multiplyScalar(2),map:gD,size:i,transparent:!0,depthWrite:!1,blending:2}),l=new mc(s,c);l.frustumCulled=!1,C9.add(l),B(.6,t=>{for(let r=0;r<n;r++)for(let n=0;n<3;n++)a[r*3+n]=e.getComponent(n)+o[r].getComponent(n)*t*.6-(n===1?2.2*t*t:0);s.attributes.position.needsUpdate=!0,c.opacity=1-t},z.out).then(()=>hD(l))}function vD(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new _c(r);return i.colorSpace=O,i}var yD={gece:()=>({geo:new gd(.035,6,5),per:16,mat:new mo({color:new F(2.4,2.1,.9),transparent:!0}),move:(e,t,n)=>{e.position.set(t.x+Math.sin(n*(.5+t.a)+t.b*9)*.6,.5+t.b*1.7+Math.sin(n*.9+t.a*9)*.25,t.z+Math.cos(n*(.4+t.b)+t.a*7)*.6),e.scale.setScalar(Math.max(0,Math.sin(n*(1.2+t.a)+t.b*20)))}}),uyku:()=>({geo:new md(.55,.55),per:14,mat:new mo({transparent:!0,depthWrite:!1,map:vD(96,96,e=>{e.font=`78px "Dela Gothic One"`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=9,e.strokeStyle=`#1b2a86`,e.strokeText(`Z`,48,50),e.fillStyle=`#d5efff`,e.fillText(`Z`,48,50)})}),move:(e,t,n)=>{let r=(n*(.35+t.b*.35)+t.a*3.6)%3.6;e.position.set(t.x+Math.sin(n+t.a*9)*.3,r+.1,t.z),e.rotation.set(-.85,0,Math.sin(n*1.2+t.b*9)*.35),e.scale.setScalar(Math.min(1,r,(3.6-r)*1.2)*(.5+t.b*.8))}})};function bD(e,t){let n=new rf({roughness:.8,map:vD(128,128,e=>{e.fillStyle=`#8a5f33`,e.fillRect(0,0,128,128),e.fillStyle=`#6d4825`;for(let t=1;t<5;t++)e.fillRect(0,t*25.6-2,128,4);e.strokeStyle=`#a97a45`,e.lineWidth=17,e.strokeRect(8,8,112,112),e.beginPath(),e.moveTo(14,114),e.lineTo(114,14),e.stroke(),e.strokeStyle=`#4a2f17`,e.lineWidth=2,e.strokeRect(17,17,94,94)})}),r=new rr;r.position.x=e;for(let[e,t,i,a,o]of[[-1.36,.29,-.12,.58,.12],[-1.38,.76,-.1,.36,.5],[1.38,.25,.1,.5,-.2]]){let s=new I(new xc(a,a,a),n);s.position.set(e,t,i),s.rotation.y=o,s.castShadow=!0,r.add(s)}let i=vD(256,128,e=>{e.fillStyle=`#2b2f26`,e.fillRect(0,0,256,128),e.fillStyle=`#0c1a0e`,e.fillRect(20,24,216,80),e.fillStyle=`#7dff8a`,e.font=`700 50px monospace`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`7355608`,128,66)}),a=new rf({color:`#2b2f26`,roughness:.6}),o=new I(new xc(.84,.16,.42),[a,a,new mo({map:i}),a,a,a]);o.position.y=.09;let s=new I(new gd(.06,10,8),new mo({color:`#7dff8a`}));s.position.set(.5,.12,0);let c=new I(new md(1,1),new mo({transparent:!0,depthWrite:!1,depthTest:!1,map:vD(128,128,e=>{for(let[t,n]of[[14,`#06210c`],[8,`#6dff86`]]){e.strokeStyle=n,e.lineWidth=t,e.beginPath();for(let[t,n,r,i]of[[64,8,64,44],[64,84,64,120],[8,64,44,64],[84,64,120,64]])e.moveTo(t,n),e.lineTo(r,i);e.stroke()}})}));c.rotation.x=-.85,c.renderOrder=5,r.add(o,s,c);let l=[[0,1.65],[0,4.75],[.8,3.2],[0,1.65],[-.7,4.2]];return{group:r,step(e,n){r.scale.setScalar(n||.001),s.visible=e%1<.5;let i=Math.floor(e/1.4),a=Math.min(1,e%1.4*5),o=l[i%5],u=l[(i+1)%5],d=1-(1-a)**3;c.position.set(o[0]+(u[0]-o[0])*d,1.3,t*(o[1]+(u[1]-o[1])*d)),c.scale.setScalar(1.35-.45*d)}}}function xD(e,t,n){let{geo:r,mat:i,per:a,move:o}=yD[e]?.()??{per:0},s=t.flatMap(e=>Array.from({length:a},()=>({l:e,a:Math.random(),b:Math.random(),x:x9(e)+(Math.random()-.5)*(d8-.7),z:(Math.random()-.5)*y9*1.9}))),c=new gs(r,i,s.length);c.frustumCulled=!1;let l=new rr;a&&l.add(c);let u=new nr,d=new Set(t),f=0,p=e===`cs2`?bD(x9(t[0]),n):null;p&&l.add(p.group);let m=(e,t)=>{s.forEach((e,n)=>{o(u,e,t),d.has(e.l)||u.scale.setScalar(0),u.scale.multiplyScalar(f),u.updateMatrix(),c.setMatrixAt(n,u.matrix)}),c.instanceMatrix.needsUpdate=!0,p?.step(t,f)};return f3.add(m),{group:l,mask:e=>d=new Set(e),open:()=>B(2.2,e=>f=e,z.out),close:async()=>{await B(.5,e=>f=1-e),f3.delete(m)}}}function SD(){let e=i8({as:`eray`,color:`#d8c874`},rS),{armL:t,armR:n,u:r}=e.userData,i=new rr().add(e);e.position.set(0,-9,-u8-3),e.scale.setScalar(5.6);let a=0,o=(r,i)=>{t.rotation.set(-.2,0,-.35-Math.sin(i*1.2)*.04),n.rotation.set(-.5-1.6*a,0,.25+.5*a),e.rotation.y=Math.sin(i*.5)*.16};return f3.add(o),{group:i,mask(){},open:()=>B(2,t=>{e.position.y=-9+5.3*t},z.out),async hit(){await B(.18,e=>a=e,z.out),B(.5,e=>a=1-e)},async close(){await B(.7,t=>{r.uAlpha.value=1-t,e.position.y=-3.7-4*t},z.in),f3.delete(o)}}}function CD(e,t){let n=new tf({uniforms:{uTime:rS,uA:{value:0},uC:{value:new F(t)}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uTime,uA;uniform vec3 uC;varying vec2 vUv;
      void main(){float n=sin(vUv.x*40.+uTime*2.)*sin(vUv.x*23.-uTime*1.3)*.5+.5;float y=clamp(vUv.y,0.,1.);
      float a=pow(1.-y,2.5)*(.35+.65*n)*.7+smoothstep(.03,0.,y)*1.2;gl_FragColor=vec4(uC*a*uA,1.);}`}),r=new rr;for(let t of[-1,1]){if(e+t<0||e+t>=s8)continue;let i=(e+.5-c8+t/2)*d8,a=new md(S8(i)*2,1.9,80,1),o=a.attributes.position;for(let e=0;e<o.count;e++)o.setZ(e,-C8(-o.getX(e)));let s=new I(a,n);s.position.set(i,.95,0),s.rotation.y=Math.PI/2,r.add(s)}return{group:r,set:e=>n.uniforms.uA.value=e}}var wD=new Map;function TD(){return[...wD.values()].filter(e=>e.power.scope===`map`).at(-1)?.power.style??null}async function ED(e){let t=e.wall&&B(.5,t=>e.wall.set(1-t)).then(()=>hD(e.wall.group));await Promise.all([e.decor.close(),t]),hD(e.decor.group)}var eO=[];function tO(e){eO=C9.children.filter(t=>t.userData.unit&&e(t.position));for(let e of wD.values())eO.push(e.decor.group);for(let e of eO)e.visible=!1}function nO(){for(let e of eO)e.visible=!0;eO=[]}var rO=(e,t=2.5)=>new tf({uniforms:{uC:{value:new F(e)},uA:{value:1}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec3 vN,vV;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uC;uniform float uA;varying vec3 vN,vV;void main(){float f=pow(clamp(1.-abs(dot(normalize(vN),normalize(vV))),0.,1.),${t.toFixed(1)});gl_FragColor=vec4(uC*f*uA*1.6,1.);}`});async function iO(e,t,n,r){let{power:i}=e.card,a=ry[i.style].color,o=i.scope===`map`,s=e.group.position,c=o?0:x9(e.lane),l=oC();mT(2.1),G(`charge`),n({kind:`Alan genişletme`,name:i.name,sub:o?`Bütün harita`:`Tek koridor`,color:a}),eC(.72,.6);let u=e.fig.userData,d=(e,t)=>{let n=u.armL.rotation.z,r=u.armR.rotation.z;return B(t,t=>{u.armL.rotation.z=n+(-e-n)*t,u.armR.rotation.z=r+(e*.22-r)*t},z.back)};d(1.8,.8),tO(e=>e.z>s.z+.5),await iC(mD(s.x-.5,.95,s.z+5.9*Math.max(1,l*.9)),mD(s.x-1.1/l,1.65,s.z),.75);let f=new I(new gd(1,28,20),new mo({color:new F(a).lerp(new F(`#fff`),.6).multiplyScalar(2.2)}));f.position.set(s.x,3.05,s.z);let p=new Float32Array(960),m=Array.from({length:160},()=>({d:mD(Math.random()-.5,Math.random()-.4,Math.random()-.5).normalize(),o:Math.random()})),h=new cc(new ca().setAttribute(`position`,new vi(p,3)),new Cs({color:new F(a).multiplyScalar(1.8),transparent:!0,blending:2,depthWrite:!1}));h.frustumCulled=!1,C9.add(f,h),await B(1.1,e=>{f.scale.setScalar(.02+.2*e+Math.sin(e*60)*.012),m.forEach(({d:t,o:n},r)=>{let i=3.4*(1-(e*2.6+n)%1)+.15;for(let e=0;e<2;e++)for(let n=0;n<3;n++)p[r*6+e*3+n]=f.position.getComponent(n)+t.getComponent(n)*(i+e*(.12+i*.16))}),h.geometry.attributes.position.needsUpdate=!0,h.material.opacity=Math.min(1,e*3),sC(.05*e)},z.lin),hD(h),await B(.16,e=>f.scale.setScalar(.22*(1-e)+.01),z.in),nO(),vC(.55,.5),G(`domain`),pT(`alan`),sC(.55),m3||B(.9,e=>mC.uAb.value=.035*(1-e),z.out),hD(f),eC(0,1.6),_D(mD(s.x,2.2,s.z),a,60,9,.35);let g=[];for(let[e,n]of wD)t.forEach(e=>n.lanes.delete(e)),n.lanes.size?n.decor.mask(n.lanes):(wD.delete(e),g.push(ED(n)));let _={power:i,lanes:new Set(t),decor:i.style===`nobet`?SD():xD(i.style,t,e.side===0?-1:1),wall:o?null:CD(e.lane,a)};V(1.3).then(()=>n(`out`)),_.decor.mask(_.lanes),wD.set(e.uid,_),C9.add(_.decor.group),r();let v=new I(new gd(1,48,32),rO(a));v.position.copy(s),C9.add(v),B(1.5,e=>{v.scale.setScalar(.3+e*19),v.material.uniforms.uA.value=1-e},z.out).then(()=>hD(v)),_.wall&&(C9.add(_.wall.group),B(1.4,e=>_.wall.set(e))),i.style===`nobet`?iC(mD(3*l,4.5*l,17*l),mD(0,2.8,-6),1.7,z.out):i.style===`gece`?iC(mD(2.6*l,3.4*l,15.5*l),mD(-.4,5.8,-6),1.2,z.out):iC(o?mD(5.5*l,11*l,15.5*l):mD(c*.4+5*l,9.5*l,13*l),mD(c*.8,.3,0),1.7,z.out),await Promise.all([gS(t,i.style,s,mD(c,0,0),1.7),TS(TD(),i.style===`gece`?4.2:1.7),_.decor.open(),...g]),n(null),d(0,.5),await aC(.9)}async function aO(e,t){let n=wD.get(e);n&&(wD.delete(e),G(`collapse`),await Promise.all([gS(t,null,mD(t.length>1?0:x9(t[0]),0,0),mD(0,0,0),1.1),TS(TD(),1.1),ED(n)]))}function oO(e,t){let n=vD(128,128,e=>{e.font=`96px "Dela Gothic One"`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=16,e.strokeStyle=`#241a3a`,e.strokeText(`ゴ`,64,66),e.fillStyle=t,e.fillText(`ゴ`,64,66)});[[-1.5,.7],[-1.75,1.7],[-1.35,2.7],[1.45,.9],[1.8,1.9],[1.4,2.9]].forEach(([t,r],i)=>{let a=new oo(new ya({map:n,transparent:!0,depthTest:!1,opacity:0}));a.renderOrder=5,a.position.set(e.x+t,r,e.z),C9.add(a),B(2.3,n=>{let r=Math.min(1,Math.max(0,n*5-i*.35));a.material.opacity=r*(1-Math.max(0,n*6-5)),a.scale.setScalar(.55+.35*r),a.position.x=e.x+t*(1+n*.15)+Math.sin(n*70+i)*.025,a.material.rotation=Math.sin(n*60+i*2)*.06-t*.08},z.lin).then(()=>{a.removeFromParent(),a.material.dispose()})})}var sO={pos:[.6,.5,-.75],scale:1.16};async function cO(e,t,n,r){let i=e.card.power,a=e.group.position.clone(),o=i8(i,rS),{armL:s,armR:c,u:l}=o.userData,u=Math.max(1,oC()*.9),d=e.side===0?-1:1;e.stand=o,mT(1.6),G(`stand`),n({kind:`Ruh`,name:`「${i.name}」`,color:i.color}),eC(.6,.4),iC(mD(a.x-1.9,.95,a.z+6.6*u),mD(a.x-1.3/u,1.75,a.z),.6),oO(a,i.color),tO(e=>e.z>a.z+.5),C9.add(o);let f=new I(new wc(.95,1.15,4.4,40,1,!0),rO(i.color,1.6));f.position.set(a.x,2,a.z-.3),C9.add(f),_D(mD(a.x,.2,a.z),i.color,40,5),await B(.85,e=>{o.position.set(a.x+.42*e,-1.4+1.95*e,a.z-.3-.6*e),o.scale.setScalar(.35+1*e),l.uAlpha.value=Math.min(1,e),s.rotation.set(-.5*e,0,-.75*e),c.rotation.set(-1.3*e,0,.35*e),f.material.uniforms.uA.value=Math.sin(Math.min(1,e)*Math.PI),f.rotation.y=e*3},z.back),hD(f),sC(.2),await V(.75),n(`out`),nO(),i.act===`barrage`&&await pD(o,t,d,i.color,r),i.act===`timestop`&&await lO(o,a,u),n(null),eC(0,.6),e.group.add(o),o.position.sub(a);let p=o.position.clone(),m=o.scale.x,h=o.rotation.y,g=s.rotation.clone(),_=c.rotation.clone(),v=o.userData.rest??sO;B(.7,e=>{o.position.lerpVectors(p,mD(...v.pos),e),o.scale.setScalar(m+(v.scale-m)*e),o.rotation.y=h*(1-e),s.rotation.set(g.x+(-.4-g.x)*e,g.y*(1-e),g.z+(-.5-g.z)*e),c.rotation.set(_.x+(-.4-_.x)*e,_.y*(1-e),_.z+(.5-_.z)*e),l.uAlpha.value=1-.1*e}),await aC(.7)}async function lO(e,t,n){let{armL:r,armR:i}=e.userData;await B(.25,e=>{r.rotation.set(-.5-e,0,-.75-.9*e),i.rotation.set(-1.3-.2*e,0,.35+1.3*e)},z.back),await uO(t,n)}async function uO(e=mD(0,0,0),t=Math.max(1,oC()*.9)){let n=()=>{let[t,n]=gw(mD(e.x,1.8,e.z));mC.uC.value.set(t/innerWidth,1-n/innerHeight)};mT(2.2,90),G(`stop`),sC(.4),iC(mD(0,13*t,14*t),mD(0,0,.6),1.1,z.out),await B(1.1,e=>{n(),mC.uGray.value=.02+e*2.4,p3.world=1-e},z.io),await V(.8),await B(.7,e=>{mC.uGray.value=2.4*(1-e),p3.world=e}),mC.uGray.value=0,p3.world=1}async function dO(e){let t=e.stand;if(!t)return;e.stand=null;let n=t.userData.u.uAlpha.value,r=t.position.y;await B(.5,e=>{t.userData.u.uAlpha.value=n*(1-e),t.position.y=r+e*.8}),hD(t)}async function fO(e,t,n=.6){let r=new I(new dd(1.15,2),rO(t,1.4));r.position.set(e.x,.95,e.z),C9.add(r),await B(n,e=>{r.scale.setScalar(z.back(Math.min(1,e*2.5))||.01),r.material.uniforms.uA.value=1-e**3,r.rotation.y=e*2},z.lin),hD(r)}async function pO(e,t){let n=ry[t].color,r=[...wD.values()].find(e=>e.power.style===t&&e.decor.hit);if(r){let e=Math.max(1,oC()*.9);await iC(mD(0,5.5*e,16*e),mD(0,2.6,-6),.45),await r.decor.hit()}for(let t of e)for(let e=0;e<3;e++)_D(mD(x9(t)+(Math.random()-.5)*2,.4,(Math.random()-.5)*y9*1.7),n,14,5);G(`pulse`),sC(.3),await V(.35),r&&await aC(.45)}var q=(e,t,n)=>new M(e,t,n),mO=Math.random,hO=e=>e;function gO(e,t,n,r,{arc:i=0,spin:a=[0,0,0],side:o=0,e:s=hO,step:c}={}){let l=[e.rotation.x,e.rotation.y,e.rotation.z];return B(r,r=>{e.position.lerpVectors(t,n,r);let s=Math.sin(r*Math.PI);e.position.y+=s*i,e.position.x+=s*o,e.rotation.set(l[0]+a[0]*r,l[1]+a[1]*r,l[2]+a[2]*r),c?.(r)},s)}var _O=(e,t=.3)=>{let n=e.group.position.clone();return B(t,t=>e.group.position.lerpVectors(n,e.home,t))};async function vO({v:e,dir:t},n=1){await B(.13,r=>{e.group.position.z=e.home.z-t*.32*n*r}),G(`throw`),B(.1,r=>{e.group.position.z=e.home.z+t*(-.32+.6*r)*n}).then(()=>_O(e))}var yO=({v:e,dir:t})=>e.home.clone().add(q(.35,1.15,t*.35)),bO=({to:e},t=1)=>q(e.x,t,e.z).lerp(w9.position,.085),xO=(e,t=.16)=>{if(!e)return;let n=e.home.x;B(.25,r=>{e.group.position.x=n+Math.sin(r*26)*t*(1-r)})},SO=(e,t,n,r=1)=>gO(e,e.position.clone(),q(e.position.x+t,.2,e.position.z+n),.45,{arc:r,spin:[3,2,5]}).then(()=>mE(e)),CO=6,wO,TO,EO=[[0,-.25],[.02,-.1],[-.05,.1],[.04,.32],[.16,.5],[.3,.58],[.2,.62],[-.08,.6],[-.3,.64],[-.36,.58]],ek=(e,t,n)=>async r=>{await vO(r);let i=yO(r);await Promise.all(Array.from({length:t},async(a,o)=>{await V(o*.07);let s=pE(e),c=t>1?o/(t-1)-.5:0,l=bO(r,.95+o%3*.28).add(q(c*.95,0,0));o&&G(`card`),s.rotation.set(-1.45,0,mO()*3),await gO(s,i,l,.2,{side:c*1.5,spin:[0,0,14]}),s.rotation.set(-.35+mO()*.3,c*1.2,-c*1.3+(mO()-.5)*.5),G(`tick`),sC(.08),n&&SE(`chip`,l,3,{push:[0,4,-r.dir],wide:2}),V(.55+mO()*.25).then(()=>gO(s,l,q(l.x+c,.1,l.z-r.dir*.5),.3,{spin:[2,1,3],e:z.in})).then(()=>mE(s,.12))})),xO(r.foe)};function tk(e,t,n,r,i=`#ff2a2a`){let a=nD(`dalga`,e,.3,{color:i});B(n,n=>{a.position.lerpVectors(e,t,n),a.scale.setScalar(.3+r*n),a.material.opacity=Math.min(1,(1-n)*3.5)},hO).then(()=>{a.removeFromParent(),a.material.dispose()})}var nk=(e,t)=>e.home.clone().add(q(0,1.75,t*.25)),rk;async function ik(e,t,n){rk??=dD(`ALOOOO`,`#ff3b3b`);let r=e.home,i=oC(),a=e.fig.rotation.x,o=q(r.x,1.75,r.z+.3),{name:s,color:c}={...e.card.power,color:e.card.color};n({kind:`Yetenek`,name:s,sub:`Rakibin bütün kartları`,color:c}),eC(.8,.4),G(`charge`),tO(e=>e.z>r.z+.5),iC(q(r.x-.3,1.55,r.z+4.7*Math.max(1,i*.9)),q(r.x-.75/i,1.5,r.z),.6),await V(.35),await B(.4,t=>{e.fig.rotation.x=a-.12*t,e.group.scale.setScalar(1+.08*t)}),G(`roar`),vC(.3,.25),fD(rk,q(r.x+1.2/i,2.05,r.z+.6),.46,.09,.95);for(let e=0;e<7;e++)V(e*.1).then(()=>tk(o,o.clone().lerp(w9.position,.5),.5,4.2));await B(.75,t=>{e.fig.position.x=Math.sin(t*130)*.025,e.fig.rotation.x=a-.12+.22*Math.min(1,t*6),mO()<.3&&sC(.1)},hO),n(null),nO(),eC(.35,.3),aC(.4),await V(.2);for(let e=0;e<5;e++)V(e*.13).then(()=>{sC(.16);let e=nD(`dalga`,q(r.x,.09,r.z),1,{flat:!0});e.material.color.set(`#ff2a2a`),B(.7,t=>{e.scale.set(1+24*t,1,1+24*t),e.material.opacity=.75*Math.min(1,(1-t)*2)},hO).then(()=>{e.removeFromParent(),e.material.dispose()})});await B(.95,e=>{for(let n of t)n.group.position.x=n.home.x+Math.sin(e*120+n.home.x)*.11*Math.min(1,e*4)*(1-e*.6)},hO),e.fig.position.x=0;for(let e of t)e.group.position.x=e.home.x,_D(q(e.home.x,1,e.home.z),c,10,4,.3);eC(0,.6),B(.3,t=>{e.fig.rotation.x=a+.1*(1-t),e.group.scale.setScalar(1.08-.08*t)})}async function ak(e){G(`roar`),vC(.25,.3),eC(.45,.25);for(let e=0;e<6;e++)V(e*.13).then(()=>{sC(.2);let e=nD(`dalga`,q(0,.09,-11),1,{flat:!0});e.material.color.set(`#ff2a2a`),B(.9,t=>{e.scale.set(1+46*t,1,1+46*t),e.material.opacity=.8*Math.min(1,(1-t)*2)},hO).then(()=>{e.removeFromParent(),e.material.dispose()})});await B(1.15,t=>{for(let n of e)n.group.position.x=n.home.x+Math.sin(t*130+n.home.x)*.11*Math.min(1,t*3)*(1-t*.6)},hO);for(let t of e)t.group.position.x=t.home.x;eC(0,.6)}var ok={serhat:async function({v:e,foe:t,to:n,dir:r}){if(!wO){let e=new xc(.09,.09,1),t=new mo({color:new F(4,2.3,.5)});wO=Array.from({length:CO},()=>{let n=new I(e,t);return n.visible=!1,C9.add(n),n}),(TO=nD(`alev`,q(0,0,0),1)).material.color.setScalar(2.2),TO.visible=!1}let i=e.home.clone().add(q(.5,1.05,r*.35)),a=e.fig.rotation.z;await B(.14,t=>{e.group.position.z=e.home.z+r*.18*t}),G(`burst`),EO.forEach(async([o,s],c)=>{await V(c*.08),sC(.05),SE(`shell`,i,1,{push:[1.9,3.2,0],wide:.7}),TO.visible=!0,TO.position.copy(i),TO.material.rotation=mO()*6,TO.scale.setScalar(1.3+mO()*.6),e.fig.rotation.z=a+(mO()-.5)*.09,e.group.position.z=e.home.z+r*(.18-mO()*.12),V(.045).then(()=>{TO.visible=!1});let l=n.clone().add(q(o,1.05+s*.8,0)),u=wO[c%CO];u.visible=!0,u.scale.z=1.5,u.position.copy(i),u.lookAt(l),await B(.09,e=>u.position.lerpVectors(i,l,e),hO),u.visible=!1,t&&(t.group.position.x=t.home.x+(mO()-.5)*.12),c%2&&_D(l,`#ffc83d`,6,2.6,.2)}),await V(EO.length*.08+.12),e.fig.rotation.z=a,t&&(t.group.position.x=t.home.x),_O(e)},arhan:async function(e){let t=pE(`halter`),n=q(e.to.x,5.2,e.to.z),r=q(e.to.x,.75,e.to.z);t.position.copy(n),B(.24,t=>{e.v.group.position.y=.45*Math.sin(t*Math.PI)}),await B(.26,e=>{t.scale.setScalar(.2+.95*e),t.rotation.z=(1-e)*1.6},z.back),G(`throw`),await gO(t,n,r,.17,{e:z.in}),G(`slam`),sC(.45);let i=nD(`catlak`,q(e.to.x,.06,e.to.z),4.2,{flat:!0,turn:mO()*6});V(1.1).then(()=>i.userData.off(.5)),SE(`rock`,q(e.to.x,.2,e.to.z),18,{push:[0,5,0],wide:3}),rD(q(e.to.x,.3,e.to.z),`#cdb99a`,7,1.1,.5),gO(t,r,q(r.x,.75,r.z),.28,{arc:.5,spin:[0,0,.12]}).then(()=>mE(t,.25))},hasan:async function(e){await vO(e);let t=pE(`pasta`),n=bO(e,1.15);t.scale.setScalar(1.15),await gO(t,yO(e),n,.4,{arc:1.3,spin:[e.dir*1.5,5,0]}),mE(t,0),G(`splat`),sC(.2),SE(`cream`,n,26,{push:[0,3.6,-e.dir*1.2],wide:2.6});let r=nD(`krema`,n,.6);B(.16,e=>r.scale.setScalar(.6+1.7*e),z.back).then(()=>B(.8,e=>{r.position.y=n.y-.35*e*e})).then(()=>r.userData.off(.35))},emre:async function(e){let t=pE(`sise`),n=yO(e),r=bO(e,1.35),i=q(e.to.x,.07,e.to.z);t.scale.setScalar(1.3),t.position.copy(n),t.rotation.set(-e.dir*.5,0,.35),await vO(e,1.3),await gO(t,n,r,.42,{arc:1.25,side:.35,spin:[e.dir*14,0,2.4],step:()=>{mO()<.4&&SE(`icki`,t.position,1,{push:[0,.6,0],wide:.6,size:.8})}}),mE(t,0),G(`bottle`),sC(.32),SE(`cam`,r,30,{push:[0,4,e.dir*1.2],wide:3}),SE(`icki`,r,40,{push:[0,3.6,e.dir*1.4],wide:2.6,size:1.15}),rD(r,`#fff1cf`,7,.95,.5),_D(r,`#ffb93d`,16,4.4,.28);let a=nD(`birikinti`,i,.4,{flat:!0,turn:mO()*6});B(.35,e=>a.scale.set(.4+2.5*e,1,.4+2.5*e),z.out).then(()=>V(.7)).then(()=>a.userData.off(.5));let o=pE(`boyun`);if(o.scale.setScalar(1.3),o.position.copy(r),gO(o,r.clone(),q(r.x+1.1,.15,r.z-e.dir*.9),.5,{arc:1.5,spin:[7,2,9]}).then(()=>V(.45)).then(()=>mE(o)),xO(e.foe),e.foe){let t=e.foe.fig,n=t.rotation.z;B(.85,e=>{t.rotation.z=n+Math.sin(e*15)*.2*(1-e)},hO)}},eray:async function(e){await vO(e);let t=pE(`liste`),n=bO(e,1.25);t.rotation.x=-1.2,await gO(t,yO(e),n,.34,{arc:.35,spin:[0,0,19],side:.5}),G(`slap`),sC(.22),SE(`paper`,n,11,{push:[0,3.4,-e.dir*.8],wide:2.2}),xO(e.foe),t.rotation.set(-.5,0,.12),V(.4).then(()=>SO(t,.7,-e.dir*.8,.6))},kubilay:async function(e){await vO(e);let t=pE(`corap`),n=bO(e,1.3);t.scale.setScalar(1.15),await gO(t,yO(e),n,.36,{arc:.9,spin:[0,0,11],step:e=>{mO()<.3&&rD(t.position,`#9fbf3a`,1,.4,.2)}}),G(`thud`),sC(.28),xO(e.foe,.24),_D(n,`#fff1c4`,12,4),rD(n,`#94b82e`,9,1,1.1),SO(t,1,-e.dir*.9,1.1)},ardabaz:async function(e){let t=q(e.to.x,.08,e.to.z),n=nD(`rune`,t,.2,{flat:!0,color:`#ffffff`});n.material.color.setRGB(1.25,.1,.07),G(`charge`),B(.24,t=>{e.v.group.position.y=.35*Math.sin(t*Math.PI)}),await B(.42,e=>{let t=.2+3.3*e;n.scale.set(t,1,t),n.rotation.y=e*2.4},z.out);let r=[[`#ff2414`,.34],[`#e00a06`,.85]].map(([e,t])=>{let n=new I(new wc(t,t,9,30,1,!0),t<.5?new mo({color:new F(e).multiplyScalar(1.15),transparent:!0,opacity:.9,depthWrite:!1}):rO(e,.7));return C9.add(n),n});await B(.13,e=>r.forEach(n=>n.position.set(t.x,13.5-9*e,t.z)),z.in),G(`slam`),sC(.42),_D(q(t.x,.8,t.z),`#ff3a22`,34,7,.36),SE(`rock`,q(t.x,.2,t.z),8,{push:[0,4,0],wide:2.4}),B(.42,e=>{n.rotation.y=2.4+e;for(let t of r)t.scale.set(1-e||.001,1,1-e||.001)}).then(()=>{for(let e of r)e.removeFromParent(),e.geometry.dispose(),e.material.dispose();n.userData.off(.3)})},samet:async function(e){let t=bO(e,1.05),n=q(0,1,0).applyQuaternion(w9.quaternion),r=[[`ustdis`,1],[`altdis`,-1]].map(([e,n])=>({s:n,m:nD(e,t,2.3,{tall:.5})})),i=e=>r.forEach(({s:r,m:i})=>i.position.copy(t).addScaledVector(n,r*e));await B(.18,e=>{i(.5+.6*e),r.forEach(({m:t})=>t.material.opacity=e)},z.out),await V(.08),await B(.08,e=>i(1.1-.98*e),z.in),G(`chomp`),sC(.3),xO(e.foe),_D(t,`#fff3d6`,12,4),V(.16).then(()=>r.forEach(({m:e})=>e.userData.off(.18)))},cekmen:ek(`kart`,5),akif:async function(e){await vO(e,1.2);let t=pE(`boru`),n=bO(e,1.2);await gO(t,yO(e),n,.36,{arc:.7,spin:[0,2,-13]}),G(`clang`),sC(.32),xO(e.foe,.22),_D(n,`#ffd08a`,12,5),SO(t,-.9,-e.dir*.9,1.2),G(`steam`);for(let t=0;t<7;t++)V(t*.06).then(()=>SE(`drop`,q(e.to.x,.9,e.to.z),9,{push:[0,6.2,0],wide:1.5}));rD(q(e.to.x,1.3,e.to.z),`#ffffff`,7,1.1,1.6)},durukan:async function(e){let{v:t,foe:n,dir:r}=e,i=t.fig.rotation.x,a=nk(t,r),o=bO(e);await B(.2,e=>{t.fig.rotation.x=i-.16*e,t.group.scale.y=1+.06*e}),G(`voice`),B(.1,e=>{t.fig.rotation.x=i-.16+.3*e,t.group.scale.y=1.06-.06*e}).then(()=>B(.5,e=>{t.fig.rotation.x=i+.14*(1-e)}));for(let e=0;e<6;e++)V(e*.075).then(()=>tk(a,o,.3,2.6));await V(.27),sC(.12),n&&B(.42,e=>{n.group.position.x=n.home.x+Math.sin(e*90)*.09*(1-e)},hO),await V(.3),_D(o,`#ff6a5a`,16,4,.3)},"arhan-kungfu":async function(e){let{v:t,foe:n,to:r,dir:i}=e,a=q(r.x-.15,0,r.z-i*(n?1.05:.4)),o=t.group.position.clone();eC(.45,.2),G(`charge`);let s=nD(`kungfu`,q(r.x,2.7,r.z),.4,{tall:1});B(.3,e=>s.scale.setScalar(.4+2.6*e),z.back),await V(.22),G(`throw`),await B(.14,e=>{t.group.position.lerpVectors(o,a,e),_D(t.group.position.clone().setY(1),`#ffc84a`,3,1.5,.3)},z.in);for(let e=0;e<7;e++){let o=nD(`vurus`,q(r.x+(mO()-.5)*.9,.7+mO()*.9,r.z-i*.2),.5,{turn:mO()*6});G(`punch`),sC(.12),B(.07,e=>o.scale.setScalar(.5+.8*e)).then(()=>o.userData.off(.12)),t.group.position.x=a.x+(e%2?.16:-.16),n&&(n.group.position.x=n.home.x+(e%2?-.1:.1)),await V(.075)}n&&(n.group.position.x=n.home.x),await V(.14),G(`slam`),sC(.5),vC(.3,.3),eC(0,.7);for(let e of[0,.12])V(e).then(()=>{let e=nD(`halka`,q(r.x,.1,r.z),.4,{flat:!0});e.material.color.setRGB(2.4,1.6,.5),B(.5,t=>{let n=.4+7*t;e.scale.set(n,1,n),e.material.opacity=1-t},z.out).then(()=>e.userData.off(0))});_D(q(r.x,1.1,r.z),`#ffce54`,44,8,.36),V(.35).then(()=>{s.userData.off(.35),_O(t,.35)})},"eray-cinema":async function(e){let{v:t,foe:n,to:r}=e,i=document.body.classList,a=t.home.clone(),o=t.group.scale.clone(),s=q(a.x*.9,.1,a.z).lerp(w9.position,.1);eC(.72,.25),i.add(`sinema`,`siyahbeyaz`);let c=new wc(.15,1.7,9,32,1,!0).translate(0,-4.5,0),l=new mo({color:new F(1.5,1.45,1.3),transparent:!0,opacity:0,alphaMap:iE(),depthWrite:!1,side:2,blending:2}),u=new I(c,l);u.position.set(s.x,8.6,s.z-.6),C9.add(u),G(`charge`),await B(.32,e=>{t.group.position.lerpVectors(a,s,e),t.group.scale.copy(o).multiplyScalar(1+.45*e),l.opacity=.45*e},z.out);let d=pE(`yazi`),f=q(s.x*.88,5.1,s.z-1.4),p=q(r.x*.88,5.2,r.z-.6),m=q(r.x*.95,.9,r.z).lerp(w9.position,.08);if(d.position.copy(f),d.quaternion.copy(w9.quaternion),G(`clap`),vC(.35,.25),await B(.2,e=>d.scale.setScalar(.2+.8*e),z.back),await V(.5),G(`throw`),await B(.24,e=>{d.position.lerpVectors(f,p,e),d.position.y+=Math.sin(e*Math.PI)*.5},z.out),await B(.12,e=>d.position.lerpVectors(p,m,e),z.in),G(`slam`),sC(.6),vC(.5,.35),i.remove(`sinema`,`siyahbeyaz`),_D(q(r.x,1,r.z),`#ffffff`,46,8,.36),SE(`rock`,q(r.x,.2,r.z),8,{push:[0,3.6,0],wide:2.4}),rD(q(r.x,.25,r.z),`#cfcfd8`,10,1.4,.7),n){let e=n.group.scale.clone();B(.4,t=>n.group.scale.set(e.x*(1+.3*(1-t)),e.y*(.45+.55*t),e.z),z.back).then(()=>n.group.scale.copy(e))}B(.16,e=>{d.position.y=m.y+Math.sin(e*Math.PI)*.35,d.rotation.z=.09*e}),V(.5).then(async()=>{eC(0,.5),mE(d,.25);let e=t.group.position.clone(),n=t.group.scale.clone();await B(.35,r=>{l.opacity=.45*(1-r),t.group.position.lerpVectors(e,t.home,r),t.group.scale.lerpVectors(n,o,r)}),u.removeFromParent(),c.dispose(),l.dispose()})},"emre-kasket":async function(e){await vO(e);let t=pE(`kasket`),n=bO(e,1.35),r=yO(e);t.scale.setScalar(1.1),await gO(t,r,n,.34,{side:1.5,arc:.2,spin:[0,20,0]}),G(`slap`),sC(.26),xO(e.foe,.2),_D(n,`#9fc4f0`,14,5),SE(`bill`,n,18,{push:[0,4.4,-e.dir],wide:2.4}),gO(t,n,r,.42,{side:-1.5,arc:.4,spin:[0,22,0]}).then(()=>{G(`tick`),mE(t,.1)})},"emre-maske":async function(e){let{v:t,foe:n,to:r,dir:i}=e,a=t.home.clone().setY(1.1),o=q(r.x,1.1,r.z);eC(.72,.25),G(`stop`),rD(a,`#4b2d78`,8,1.1,.8);let s=Array.from({length:22},(e,t)=>({m:nD(`yarasa`,a,.1),a:mO()*6.3,r:.5+mO()*1.1,y:mO()*1.7-.5,late:t/22*.35,s:.55+mO()*.45})),c=(e,t,n)=>e.m.scale.set(n*e.s*(.55+.45*Math.abs(Math.sin(t*22+e.a))),n*e.s,1),l=t.fig.scale.x;B(.24,e=>t.group.scale.setScalar(1-e||.001)),await B(.62,e=>s.forEach(t=>{let n=Math.min(1,Math.max(0,(e-t.late)/.65)),r=n*n*(3-2*n),i=t.a+e*9;t.m.position.lerpVectors(a,o,r).add(q(Math.cos(i)*t.r*(.95+Math.sin(n*Math.PI)),t.y+Math.sin(n*Math.PI)*1.1,Math.sin(i)*t.r*.6)),c(t,e,Math.min(1,e*5)*1.1)}),hO),t.group.position.set(r.x+1,0,r.z+.25),B(.1,e=>t.group.scale.setScalar(e||.001)),await V(.12),G(`slam`),sC(.46),vC(.25,.3),xO(n,.22),_D(o,`#a07bff`,38,7,.36),eC(0,.7),B(.7,e=>s.forEach(t=>{t.m.position.add(q(Math.cos(t.a)*.11,.06,Math.sin(t.a)*.07)),c(t,e,1.1),t.m.material.opacity=Math.min(1,(1-e)*2)}),hO).then(()=>s.forEach(e=>e.m.userData.off(0))),V(.4).then(async()=>{rD(t.group.position.clone().setY(1),`#4b2d78`,6,1,.8),await B(.12,e=>t.group.scale.setScalar(1-e||.001)),t.group.position.copy(t.home),rD(a,`#4b2d78`,6,1,.8),await B(.16,e=>t.group.scale.setScalar(e||.001))}),t.fig.scale.setScalar(l)},"hasan-motorcu":async function(e){let{v:t,to:n,dir:r}=e,i=pE(`teker`),a=t.home.clone().add(q(-1.9,.92,r*.5)),o=q(n.x,.92,n.z-r*.2),s=q(n.x+(n.x-a.x)*.8,.92,n.z+r*1.9),c=a.distanceTo(o),l=Math.atan2(o.x-a.x,o.z-a.z),u=nD(`iz`,q(0,.07,0),1,{flat:!0});i.rotation.order=`YXZ`,i.rotation.y=l,i.position.copy(a),u.rotation.y=l,G(`engine`),await B(.3,e=>{i.scale.setScalar(.2+.8*e),i.rotation.x=e*9,mO()<.6&&rD(q(a.x,.2,a.z),`#d8d4cf`,1,.8,.5)},z.out),G(`throw`);let d=()=>{let e=nD(`alev`,i.position.clone().add(q((mO()-.5)*.4,-.35+mO()*.7,0)),1,{turn:mO()*6,front:!1}),t=.8+mO()*.6;B(.4,n=>{e.scale.setScalar(t*(1-.75*n)),e.position.y+=.03,e.material.opacity=1-n*n},hO).then(()=>e.userData.off(0))};await gO(i,a,o,.24,{spin:[c/.92+4,0,0],e:z.in,step:e=>{d(),u.scale.set(.75,1,c*e||.001),u.position.set(a.x+(o.x-a.x)*e/2,.07,a.z+(o.z-a.z)*e/2)}}),G(`slam`),sC(.42),xO(e.foe,.2),_D(q(n.x,1,n.z),`#ff8a2a`,34,7,.38),gO(i,o,s,.4,{arc:1.3,spin:[9,0,0],step:d}).then(()=>mE(i,.15)),V(1).then(()=>u.userData.off(.5))},"kubilay-jumpscare":async function(e){let{v:t,foe:n,to:r}=e,i=t.fig.children.find(e=>e.material?.map),a=i?.geometry.parameters;if(eC(.9,.12),G(`stop`),await V(.3),i&&!m3){let e=new oo(new ya({map:i.material.map,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),t=q(r.x,1.2,r.z),n=Math.min(5.6,12*Math.tan(w9.fov*Math.PI/360)*w9.aspect*1.1*(a.height/a.width));e.renderOrder=20,C9.add(e),G(`scare`);let o=w9.position.clone().add(w9.getWorldDirection(q(0,0,0)).multiplyScalar(6));await B(.16,r=>{e.position.lerpVectors(t,o,r);let i=1+(n-1)*r;e.scale.set(i*a.width/a.height,i,1)},z.in);let s=e.position.clone(),c=e.scale.clone();await B(.34,t=>{e.position.set(s.x+(mO()-.5)*.22,s.y-.4+(mO()-.5)*.22,s.z),e.scale.copy(c).multiplyScalar(1+.12*t),e.material.color.setRGB(1,mO()<.35?.35:1,mO()<.35?.35:1)},hO),e.removeFromParent(),e.material.dispose()}eC(0,.35),G(`slam`),sC(.5),xO(n,.3),_D(q(r.x,1.2,r.z),`#ff3030`,30,7,.34)},"kubilay-blok":async function(e){let t=pE(`tugla`),n=q(e.to.x,6.2,e.to.z),r=q(e.to.x,1.1,e.to.z);t.position.copy(n),B(.24,t=>{e.v.group.position.y=.45*Math.sin(t*Math.PI)}),await B(.24,e=>{t.scale.setScalar(.2+.95*e),t.rotation.y=1.2*(1-e)},z.back),G(`throw`),await gO(t,n,r,.2,{e:z.in}),mE(t,0),G(`slam`),G(`card`),sC(.42),xO(e.foe),SE(`brick`,q(e.to.x,1.1,e.to.z),36,{push:[0,5,0],wide:3.4}),_D(q(e.to.x,1.1,e.to.z),`#4fd0ff`,26,7,.3)},"ardabaz-damat":async function(e){await vO(e);let t=pE(`buket`),n=bO(e,1.2);t.scale.setScalar(1.2),await gO(t,yO(e),n,.44,{arc:1.7,spin:[e.dir*6.5,2,0],step:()=>{mO()<.5&&SE(`petal`,t.position,1,{push:[0,.5,0],wide:.6})}}),mE(t,.08),G(`slap`),G(`coin`),sC(.26),xO(e.foe),SE(`petal`,n,40,{push:[0,4.6,0],wide:3}),_D(n,`#ffd9e2`,16,5);for(let e=0;e<5;e++){let t=n.clone().add(q((e-2)*.45,.2,0)),r=nD(`kalp`,t,.1);B(.9,n=>{r.position.y=t.y+1.5*n+e%2*.3,r.scale.setScalar(.1+.45*Math.min(1,n*4)),r.material.opacity=Math.min(1,(1-n)*2.5)},hO).then(()=>r.userData.off(0))}},"cekmen-krupiye":ek(`altinKart`,8,!0),"akif-galerici":async function(e){let{v:t,to:n,dir:r}=e,i=pE(`araba`),a=t.home.clone().add(q(-2,0,-r*.4)).setY(.04),o=q(n.x,.04,n.z-r*1.1),s=q(n.x+(n.x-a.x)*.9,.04,n.z+r*4.2),c=Math.atan2(o.x-a.x,o.z-a.z);i.rotation.order=`YXZ`,i.rotation.y=c,i.position.copy(a);let l=(e=1)=>rD(q(i.position.x,.25,i.position.z-r*1.4),`#d8d4cf`,e,.8,.5);G(`engine`),await B(.34,e=>{i.scale.setScalar(.3+.95*e),i.rotation.x=-.1*Math.sin(e*Math.PI),mO()<.5&&l()},z.out),G(`throw`),await B(.26,e=>{i.position.lerpVectors(a,o,e),i.rotation.x=-.05,mO()<.5&&l()},z.in),G(`slam`),sC(.46),xO(e.foe,.28),_D(q(n.x,1,n.z),`#ffd25a`,30,7,.34),SE(`bill`,q(n.x,1,n.z),20,{push:[0,4.6,0],wide:2.6}),B(.6,e=>{i.position.lerpVectors(o,s,e),i.position.y=.04+Math.sin(Math.min(1,e*1.25)*Math.PI)*1.5,i.rotation.x=-.4*Math.cos(Math.min(1,e*1.25)*Math.PI)},hO).then(()=>{l(3),mE(i,.18)})},"serhat-ninja":async function(e){await vO(e);let t=pE(`bomba`),n=q(e.to.x-1.15,.06,e.to.z+.35),r=t.children[0];t.scale.setScalar(1.35),await gO(t,yO(e),n,.32,{arc:1.4,spin:[Math.PI*2,.35,0]}),G(`thud`),t.rotation.x=.35;for(let e of[.15,.11,.08,.055,.04])G(`tick`),r.scale.setScalar(2.4),nD(`alev`,r.getWorldPosition(q(0,0,0)),.7,{color:`#ff3020`}).userData.off(e),await V(e*.55),r.scale.setScalar(1),await V(e*.45);mE(t,0),G(`boom`),sC(.55),vC(.4,.3),xO(e.foe,.3);let i=nD(`alev`,q(e.to.x,1,e.to.z),1);i.material.color.setScalar(1.8),B(.38,e=>{i.scale.setScalar(1.5+5.5*e),i.material.opacity=1-e*e*e},z.out).then(()=>i.userData.off(0)),_D(q(e.to.x,.9,e.to.z),`#ff9a2a`,46,9,.4),SE(`rock`,q(e.to.x,.2,e.to.z),14,{push:[0,5.5,0],wide:3.2}),rD(q(e.to.x,.6,e.to.z),`#5a5450`,9,1.7,1.3)},"ardabaz-buyucu":async function(e){let{v:t,foe:n,to:r,dir:i}=e,a=t.home.clone().add(q(0,1.75,-.7)),o=nD(`rune`,a,.2,{front:!1}),s=q(r.x,.9,r.z);o.material.color.setRGB(1,.2,.16),o.renderOrder=0,eC(.55,.25),G(`charge`),B(.3,e=>{t.group.position.y=.4*Math.sin(e*Math.PI)});let c=Array.from({length:6},(e,t)=>{let n=t/6*Math.PI*2,r=pE(`kristal`);return r.position.copy(a).add(q(Math.cos(n)*1.35,Math.sin(n)*1.35,.1)),r.scale.setScalar(.001),{o:r,from:r.position.clone()}});await B(.42,e=>{o.scale.setScalar(.2+3.2*e),o.material.rotation=e*2.2,c.forEach(({o:t},n)=>{let r=Math.max(.001,Math.min(1,e*1.8-n*.12));t.scale.setScalar(r*.9),t.rotation.y=e*6+n})},z.out);let l=q(0,1,0);c.forEach(async({o:e,from:t},r)=>{await V(r*.07),G(`card`);let a=s.clone().add(q((mO()-.5)*.7,(mO()-.5)*.8,0)),o=a.clone().sub(t).normalize();e.quaternion.setFromUnitVectors(l,o),await B(.15,n=>e.position.lerpVectors(t,a,n),z.in),mE(e,0),sC(.08),SE(`shard`,a,4,{push:[0,2.6,-i],wide:1.8}),n&&(n.group.position.x=n.home.x+(mO()-.5)*.18)}),await V(.52);let u=[[0,0,2.3,0],[-.75,.25,1.5,.42],[.75,.2,1.6,-.42],[-.35,.6,1.2,.2],[.4,.62,1.15,-.22]].map(([e,t,n,i])=>{let a=pE(`kristal`);return a.position.set(r.x+e,-1,r.z+t-.15),a.rotation.z=i,a.scale.setScalar(n),{o:a,s:n}});G(`slam`),G(`glass`),sC(.52),vC(.25,.3),eC(0,.6),xO(n,.26),_D(q(r.x,1,r.z),`#ff3a22`,40,8,.36),SE(`shard`,q(r.x,.6,r.z),20,{push:[0,5.4,0],wide:3}),o.userData.off(.4),B(.12,e=>u.forEach(({o:t,s:n})=>{t.position.y=-1+e*(1+n*.42)}),z.out).then(()=>V(.45)).then(()=>u.forEach(({o:e})=>{SE(`shard`,e.position.clone().setY(.8),4,{push:[0,2,0],wide:1.6}),mE(e,.18)}))},"cekmen-kaptan":async function(e){let t=pE(`capa`),n=q(e.to.x,8.5,e.to.z+.1),r=q(e.to.x,.05,e.to.z+.1),i=q(e.to.x,.25,e.to.z);t.rotation.y=.5,t.scale.setScalar(1.2),B(.24,t=>{e.v.group.position.y=.35*Math.sin(t*Math.PI)}),G(`charge`);let a=nD(`duman`,q(e.to.x,.07,e.to.z),.4,{flat:!0,color:`#0b1a2a`});await B(.3,e=>{t.position.set(n.x,n.y-1.4*e,n.z),a.scale.set(.4+2.4*e,1,.4+2.4*e)},z.out),await gO(t,t.position.clone(),r,.17,{e:z.in}),G(`clang`),G(`slam`),sC(.52),xO(e.foe,.26),a.userData.off(.3),SE(`drop`,i,46,{push:[0,6.6,0],wide:3.2,size:1.7}),rD(i,`#dff4ff`,6,1.3,.9);for(let[t,n]of[[4.6,0],[6.6,.14]])V(n).then(()=>sk(e.to,`#7fd8ff`,t,.6));let o=nD(`catlak`,q(e.to.x,.06,e.to.z),3.4,{flat:!0,turn:mO()*6});V(1).then(()=>o.userData.off(.5)),V(.42).then(()=>gO(t,r,n,.5,{e:z.in})).then(()=>mE(t,0))},"hasan-profesor":async function(e){let t=pE(`damga`),n=q(e.to.x,5.4,e.to.z),r=q(e.to.x,.1,e.to.z);t.position.copy(n),B(.24,t=>{e.v.group.position.y=.35*Math.sin(t*Math.PI)}),await B(.28,e=>{t.scale.setScalar(.2+1.15*e),t.rotation.y=(1-e)*2-.16,t.position.y=5.4-1.6*e},z.back),G(`throw`),await gO(t,t.position.clone(),r,.13,{e:z.in}),G(`slam`),sC(.48),e.foe&&B(.4,t=>{e.foe.group.scale.y=1-.45*(1-t)},z.out).then(()=>e.foe.group.scale.setScalar(1));let i=nD(`kirksekiz`,q(e.to.x,.08,e.to.z),3.6,{flat:!0}),a=bO(e,1.15);SE(`paper`,q(e.to.x,.6,e.to.z),12,{push:[0,4.6,0],wide:3}),_D(q(e.to.x,.6,e.to.z),`#ff3a4a`,22,6,.32),await V(.1),gO(t,r,q(r.x,6.5,r.z),.34,{e:z.in}).then(()=>mE(t,.1)),await V(.14);let o=nD(`kirksekiz`,a,2.6);B(.12,e=>o.scale.setScalar(2.6-.9*e)).then(()=>G(`slap`)),V(1.1).then(()=>{i.userData.off(.5),o.userData.off(.4)})},"durukan-opera":async function(e){let{v:t,foe:n,dir:r}=e,i=t.fig.rotation.x,a=nk(t,r),o=bO(e);eC(.45,.25),await B(.24,e=>{t.fig.rotation.x=i-.18*e,t.group.scale.y=1+.07*e}),G(`voice`),B(.12,e=>{t.fig.rotation.x=i-.18+.28*e,t.group.scale.y=1.07-.07*e}).then(()=>B(.8,e=>{t.fig.rotation.x=i+.1*(1-e)}));for(let e=0;e<12;e++)V(e*.05).then(async()=>{let t=nD(`nota`,a,.2,{turn:(mO()-.5)*.7}),n=(e%2?1:-1)*(.4+mO()*.9),r=.6+mO()*.35;await B(.42,i=>{t.position.lerpVectors(a,o,i),t.position.x+=Math.sin(i*Math.PI)*n,t.position.y+=Math.sin(i*Math.PI)*.7+Math.sin(i*14+e)*.1,t.scale.setScalar(.2+r*i)},hO),_D(o,`#ffd45c`,4,3.4,.24),t.userData.off(.1)});for(let e=0;e<5;e++)V(.1+e*.12).then(()=>tk(a,o,.34,2.8,`#ffc23d`));await V(.44),n&&B(.6,e=>{n.group.position.x=n.home.x+Math.sin(e*110)*.1*(1-e*.5)},hO).then(()=>{n.group.position.x=n.home.x}),await V(.55),G(`glass`),sC(.4),vC(.2,.3),eC(0,.6),_D(o,`#ffe08a`,40,7,.36),SE(`mirror`,o,18,{push:[0,3.8,-r],wide:2.6,size:1.1}),sk(e.to,`#ffc23d`,6.4,.6)}};function sk(e,t,n,r=.7){let i=nD(`dalga`,e.clone().setY(.06),.1,{flat:!0,color:t});B(r,e=>{i.scale.set(n*e,1,n*e),i.material.opacity=1-e*e},z.out).then(()=>i.userData.off(0))}var ck=new hd(5.02,5.2,48,1,-Math.PI/2-1.25,1.5);async function lk(e){let t=e.group.position.clone(),n=e.side===0?1:-1,r=t.x<0?1:-1,i=q(r*.8,0,n*.6),a=new rr,o=pE(`bot`),s=q(t.x-i.x*.2,.95,t.z-i.z*.2);a.position.set(t.x-i.x*2,5.32,t.z-i.z*2),a.rotation.set(0,Math.atan2(-i.z,i.x),-2.2),o.scale.setScalar(1.2),o.position.set(0,-4.9,0),a.add(o),C9.add(a);let c=new mo({color:`#ffffff`,transparent:!0,opacity:0,depthWrite:!1,side:2}),l=[1,.86,.72].map(e=>{let t=new I(ck,c);return t.position.copy(a.position),t.rotation.y=a.rotation.y,t.scale.setScalar(e),t.renderOrder=5,C9.add(t),t});ck.setDrawRange(0,0),G(`charge`),sk(t,`#ff4a55`,3.4,.42),B(.42,n=>{e.group.position.x=t.x+Math.sin(n*60)*.05},hO),await B(.34,e=>{a.rotation.z=-2.2+.95*e,o.rotation.z=-.35*e},z.out),await V(.08),G(`throw`),await B(.15,e=>{a.rotation.z=-1.25+1.3*e,o.rotation.z=-.35+.5*e,c.opacity=.7*e,ck.setDrawRange(0,Math.floor(e*48)*6)},z.in),G(`slam`),sC(.65),vC(.22,.2),e.group.position.x=t.x,e.group.scale.set(1.2,.82,1),sk(t,`#ffffff`,6,.5),_D(s,`#ffb347`,34,7,.36),SE(`rock`,q(t.x,.2,t.z),9,{push:[i.x*2,3.4,i.z*2],wide:2}),rD(q(t.x,.25,t.z),`#d9c7a6`,8,1.3,.6);let u=nD(`vurus`,s,.7);B(.12,e=>u.scale.setScalar(.7+2.1*e)).then(()=>V(.12)).then(()=>u.userData.off(.2)),B(.3,e=>{c.opacity=.7*(1-e)}).then(()=>{for(let e of l)e.removeFromParent();c.dispose()}),await V(.07),B(.42,e=>{a.rotation.z=.05+.85*e},z.out).then(()=>B(.28,e=>{a.position.y=5.32+5*e,o.scale.setScalar(1.2*(1-e)||.001)},z.in)).then(()=>a.removeFromParent());let d=q(t.x+r*2.2,0,t.z+n*7),f=0;if(await B(.78,n=>{e.group.position.lerpVectors(t,d,n),e.group.position.y=t.y+Math.sin(n*Math.PI*.62)*5.4,e.group.rotation.z=-r*n*13,e.group.scale.setScalar(1-.85*n),n-f>.09&&(f=n,rD(e.group.position,`#ffffff`,1,.75*(1-n*.5),.1))},hO),n>0)return;e.group.scale.setScalar(.001),G(`ping`);let p=nD(`parilti`,e.group.position,.1);await B(.2,e=>{p.scale.setScalar(.1+2.3*e),p.material.rotation=e*.7},z.out),p.userData.off(.25)}var uk={async atildi(){G(`stop`),await V(.2)},async mikrofon(e,t){let n=t.group.position.clone().setY(1.05),r=nD(`sus`,n,4.5);r.material.opacity=0,G(`charge`),await B(.24,e=>{r.scale.setScalar(4.5-2.7*e),r.material.opacity=e},z.in),G(`clang`),sC(.3),sk(t.group.position,`#ff2b46`,5,.55),_D(n,`#ff5a6e`,22,4.5,.3),await B(.34,e=>{t.group.position.x=t.home.x+Math.sin(e*60)*.12*(1-e)},hO),t.group.position.x=t.home.x,V(.45).then(()=>r.userData.off(.35)),await V(.2)},async nitro(e,t){let n=t.group.position.clone();G(`steam`);for(let e=0;e<6;e++)V(e*.07).then(()=>{let r=q(n.x,.25+t.group.position.y*.5,n.z+.25);rD(r,e%2?`#ff73e8`:`#c98bff`,4,1.5,.8),_D(r,`#ffb3f3`,9,5,.3)});SE(`mirror`,q(n.x,.4,n.z),12,{push:[0,6,0],wide:3});for(let[e,t,r]of[[4,0,`#ff73e8`],[6,.16,`#b45cff`]])V(t).then(()=>sk(n,r,e,.6));await B(.5,e=>{t.group.position.y=Math.sin(e*Math.PI)*1.5},hO),t.group.position.y=0,G(`land`),sC(.22),_D(n.clone().setY(.5),`#ff9df0`,34,5.5,.3)},async burs(e){G(`coin`);for(let t=0;t<4;t++)V(t*.07).then(()=>SE(`bill`,q((t-1.5)*3.1,3,e*3.2),6,{push:[0,1.6,0],wide:3.2,size:2}));await V(.45),G(`coin`),await V(.3)},async kopya(e){G(`shuffle`);for(let t of[-2.6,0,2.6])SE(`paper`,q(t,.6,e*3.6),6,{push:[0,5.6,0],wide:3,size:1.9});await V(.35),G(`slap`),await V(.35)},async durum(e){G(`steam`);for(let t=0;t<2;t++)V(t*.22).then(()=>sk(q(0,0,e*3.2),`#ff8a1f`,13,1));for(let t of[-5,-1.7,1.7,5])rD(q(t,.4,e*3.2),`#ffb765`,5,2.1,1.9),_D(q(t,.5,e*3.2),`#ffcf7a`,9,3);await V(.6)},async butunleme(e){let t=q(0,0,e*3.2),n=nD(`halka`,t.clone().setY(.05),.1,{flat:!0,color:`#ffc040`});G(`charge`),B(.5,e=>n.scale.set(6.5-5*e,1,6.5-5*e),z.in),await V(.45),sk(t,`#ffc040`,13,.9),SE(`paper`,t.clone().setY(.4),14,{push:[0,6.4,0],wide:3,size:1.9}),_D(t.clone().setY(.6),`#ffd98a`,40,6),vC(.18,.3),G(`win`),n.userData.off(.6),await V(.35)}},dk=`uniform float uTime;${s3}float bump=0.;
vec3 n0(){return normalize(cross(dFdx(vL),dFdy(vL)));}
vec2 face(vec3 n){n=abs(n);return n.y>.8?vL.xz:n.x>n.z?vec2(vL.z,vL.y):vec2(vL.x,vL.y);}`,fk=`{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
  normal=normalize(abs(det)*normal-sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2));}`,pk=(e,t,n=``)=>s7(new rf({vertexColors:!0,roughness:e,metalness:0,side:2}),{uTime:rS},dk,t,n+fk),mk={wall:pk(.95,`
    vec2 q=face(n0());float a=fbm(q*4.5+vL.z*2.),b=vn(q*38.);
    vec2 br=q/vec2(.092,.04);br.x+=.5*mod(floor(br.y),2.);vec2 i=floor(br),f=abs(fract(br)-.5);
    float joint=max(smoothstep(.4,.47,f.x),smoothstep(.32,.44,f.y));
    vec3 brick=mix(mix(hex(122.,52.,38.),hex(176.,92.,62.),h21(i)),hex(150.,138.,124.),joint)*(.75+.4*b);
    float bare=smoothstep(.62,.65,a+smoothstep(.3,.08,vL.y)*.07); // sıvanın döküldüğü yer
    vec3 pl=vec3(1.)*(.82+.3*b*a+.12*vn(q*9.));
    pl*=mix(vec3(1.),vec3(.62,.56,.48),smoothstep(.45,.8,vn(vec2(q.x*16.,q.y*1.6)))*.5); // akıntı izi
    pl=mix(pl,vec3(.34,.4,.22),smoothstep(.22,.05,vL.y+a*.12)*.6); // dipte yosun
    bump=mix(b*.0035,-joint*.01,bare)-smoothstep(.0,.5,bare)*.006;
    diffuseColor.rgb=mix(diffuseColor.rgb*pl,brick*(.55+.45*diffuseColor.r),bare);`),stone:pk(.9,`
    vec2 q=face(n0()),br=q/vec2(.19,.1);br.x+=.5*mod(floor(br.y),2.);vec2 i=floor(br),f=abs(fract(br)-.5);
    float joint=max(smoothstep(.45,.49,f.x),smoothstep(.41,.47,f.y)),b=vn(q*30.);
    bump=b*.004-joint*.012;diffuseColor.rgb*=(.7+.35*h21(i)+.25*b)*(1.-joint*.55);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.14,.05),smoothstep(.55,.75,fbm(q*4.))*.5);`),brick:pk(.95,`
    vec2 q=face(n0()),br=q/vec2(.075,.036);br.x+=.5*mod(floor(br.y),2.);vec2 i=floor(br),f=abs(fract(br)-.5);
    float joint=max(smoothstep(.38,.47,f.x),smoothstep(.3,.44,f.y));bump=-joint*.01;
    diffuseColor.rgb*=mix(.7+.6*h21(i),1.25,joint)*(.8+.35*vn(q*40.));`),tile:pk(.7,`
    vec3 n=n0();vec2 q=vec2(abs(n.x)>abs(n.z)?vL.z:vL.x,vL.y/max(length(n.xz),.2));
    vec2 t=q/vec2(.074,.062);t.x+=.5*mod(floor(t.y),2.)+.06*h21(floor(t.yy));vec2 i=floor(t),f=fract(t);
    float r=h21(i),gap=max(smoothstep(.06,.0,min(f.x,1.-f.x)),smoothstep(.14,.0,f.y));
    vec3 c=diffuseColor.rgb*(.62+.75*r)*(.85+.3*vn(q*60.));
    c=mix(c,vec3(.13,.17,.07),smoothstep(.58,.75,fbm(q*5.+3.))*.55); // yosun
    bump=(1.-f.y)*.014+r*.004-gap*.012;diffuseColor.rgb=c*(1.-gap*.7);`),sheet:pk(.42,`
    vec3 n=n0();float x=abs(n.x)>abs(n.z)?vL.z:vL.x;float w=sin(x*125.);bump=w*.0045;
    float rust=smoothstep(.5,.68,fbm(vec2(x*7.,vL.y*5.)+5.));
    float seam=smoothstep(.012,.004,abs(fract(vL.y*4.6)-.5)/4.6);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.8+.25*w),vec3(.2,.075,.035),rust*.6)*(1.-seam*.5);`),trim:pk(.55,`float g=vn(vec2(vL.x*9.+vL.z*50.,vL.y*50.+vL.x*30.));bump=g*.002;diffuseColor.rgb*=.78+.4*g;`),glow:s7(new of({vertexColors:!0,side:2}),{uTime:rS},dk,`vec3 lamp=vColor.rgb;diffuseColor.rgb=vec3(0.);`,`totalEmissiveRadiance+=lamp*(.94+.06*sin(uTime*9.+floor(vL.x*7.)*4.));`)},hk=s7(new of({side:2}),{uTime:rS},dk,`diffuseColor.rgb=vec3(.01);`,`{
  vec2 p=vec2(vL.x,(vL.y-.72)*1.05);vec3 c=mix(hex(12.,26.,58.),hex(30.,84.,150.),fbm(p*5.+uTime*.12))*.8;
  c+=hex(255.,176.,60.)*smoothstep(.18,.6,fbm(p*4.+vec2(-uTime*.2,3.)))*smoothstep(-.1,.6,p.x)*.5;
  vec2 o=p-vec2(sin(uTime*.7)*.22,cos(uTime*.9)*.06);float r=length(o);
  float x=smoothstep(.008,.003,min(abs(o.x),abs(o.y)))*step(.025,r)*step(r,.12)+smoothstep(.007,.002,abs(r-.085));
  c+=vec3(.5,2.6,1.)*x;
  for(int i=0;i<5;i++){float k=float(i);vec2 b=abs(p-vec2(-.5+k*.055,.2))-vec2(.018,.014);c+=(i<4?vec3(.3,.9,2.4):vec3(2.4,1.4,.3)*(.6+.4*sin(uTime*4.)))*step(max(b.x,b.y),0.);}
  totalEmissiveRadiance+=c*(.85+.15*sin(vL.y*420.));}`),J=(e,t,n,r=.008)=>new u3(e,t,n,1,Math.min(r,e/3,t/3,n/3)),gk=(e,t,n=24,r=!1)=>new yd(new ul(e.map(e=>new M(...e)),r),n,t,7,r),_k=(e,t)=>`#${new F(e).getHexString()}|${t}`,vk=[`#17131a`,`#3a323c`],yk=[`#2c1c12`,`#6e4a30`],bk=[`#8a7c66`,`#d8c8a8`],xk=[`#4c4a4a`,`#8e8a84`];function Sk(){let e={},t={lists:e};for(let n in mk)e[n]=[],t[n]=(t,[r,i],...a)=>{let[o,s]=String(r).split(`|`),c=U(t,o,String(i??r).split(`|`)[0],...a);if(s)for(let e=0,t=c.attributes.color.array;e<t.length;e++)t[e]*=+s;e[n].push(c)};return t}function Ck(e,t,n,r,i=.03){let a=[e,t,n,r].map(e=>new M(...e)),o=a[1].clone().sub(a[0]).cross(a[3].clone().sub(a[0])).normalize().multiplyScalar(i),s=a.map(e=>e.clone().sub(o)),c=(e,t,n,r)=>[e,t,n,e,n,r],l=new ca().setFromPoints([...c(...a),...c(s[3],s[2],s[1],s[0]),...[0,1,2,3].flatMap(e=>c(s[e],s[(e+1)%4],a[(e+1)%4],a[e]))]);return l.computeVertexNormals(),l}var wk=(e,t,n)=>new cd(new wl([[-e/2,0],[e/2,0],[0,t]].map(e=>new j(...e))),{depth:n,bevelEnabled:!1}).translate(0,0,-n/2);function Tk(e,t,n,r,i,a,o=[1,1]){let s=new Et().makeRotationY(i).setPosition(...r),c=(t,n,r,i)=>e[t](n.translate(...i).applyMatrix4(s),r);c(`glow`,new md(t,n,1,4),a,[0,0,.006]);let l=.022;for(let e of[-1,1])c(`trim`,J(l,n+l*2,.035),yk,[e*(t/2+l/2),0,.01]),c(`trim`,J(t+l*2,l,.035),yk,[0,e*(n/2+l/2),.01]);for(let e=1;e<=o[0];e++)c(`trim`,J(.01,n,.018),yk,[-t/2+t*e/(o[0]+1),0,.012]);for(let e=1;e<=o[1];e++)c(`trim`,J(t,.01,.018),yk,[0,-n/2+n*e/(o[1]+1),.012]);c(`trim`,J(t+.09,.022,.06),xk,[0,-n/2-l-.01,.022])}function Ek(e,t,n,r){e.trim(gk([[t,n+.08,r-.08],[t,n+.11,r-.03],[t,n+.06,r]],.006),vk),e.trim(new Tc(.032,.03,6),vk,[t,n+.045,r]),e.glow(hx(.02,.015,.05,6),[_k(`#ffb14a`,3.2)],[t,n,r]),e.trim(hx(.02,.024,.012,6),vk,[t,n-.03,r])}function eA(e,t,n,r,i){let a=new Et().makeRotationFromEuler(new un(-.5,i,0,`YXZ`)).setPosition(t,n,r);e.trim(new gd(.12,22,8,0,6.2832,0,.85).rotateX(-Math.PI/2).translate(0,0,.1).applyMatrix4(a),[`#8d8a84`,`#d6d2c8`]),e.trim(hx(.004,.004,.12,6).rotateX(Math.PI/2).translate(0,0,.06).applyMatrix4(a),vk),e.trim(new gd(.014,10,8).translate(0,0,.12).applyMatrix4(a),vk)}function tA(e,t,n,r,i,a,o){let s=new Et().compose(new M(t,r,n),new at().setFromAxisAngle(new M(0,1,0),i),new M(a,a,a)),c=(t,n)=>e.trim(t.applyMatrix4(s),n);for(let e=0;e<5;e++){let t=e*1.2566;c(J(.1,.012,.02).translate(.05,.03,0).rotateY(t),vk),c(new gd(.014,8,6).translate(Math.cos(t)*.1,.014,-Math.sin(t)*.1),vk)}c(hx(.012,.014,.1,8).translate(0,.08,0),vk),c(J(.17,.045,.16,.015).translate(0,.15,0),o),c(J(.15,.24,.04,.015).rotateX(.12).translate(0,.29,.085),o),c(J(.09,.05,.03,.012).rotateX(.12).translate(0,.385,.075),vk);for(let e of[-1,1])c(J(.03,.2,.05,.01).rotateX(.12).translate(e*.08,.28,.07),o),c(J(.024,.016,.11).translate(e*.105,.225,.01),vk),c(J(.012,.08,.014).translate(e*.105,.185,.02),vk)}var nA={ev(){let e=Sk();e.stone(J(1.42,.08,1.16),xk,[0,.04,.02]),e.stone(J(.5,.05,.16),xk,[-.2,.025,.66]),e.wall(J(1.16,.72,.78,.004),bk,[0,.44,-.08]);for(let t of[-1,1])e.wall(wk(.78,.42,.04),bk,[t*.56,.8,-.08],[0,Math.PI/2,0]);let t=[`#39404a`,`#5c6674`];e.tile(Ck([-.68,.755,.41],[.68,.755,.41],[.68,1.25,-.08],[-.68,1.25,-.08]),t),e.tile(Ck([.68,.755,-.57],[-.68,.755,-.57],[-.68,1.25,-.08],[.68,1.25,-.08]),t),e.trim(J(1.38,.035,.05,.015),[`#2a2e36`,`#4a5260`],[0,1.255,-.08]),e.wall(J(.54,.72,.2,.004),bk,[.27,.44,.36]),e.wall(wk(.54,.4,.52),bk,[.27,.8,.2]),e.tile(Ck([-.06,.755,-.05],[-.06,.755,.55],[.27,1.225,.55],[.27,1.225,-.05]),t),e.tile(Ck([.6,.755,.55],[.6,.755,-.05],[.27,1.225,-.05],[.27,1.225,.55]),t),e.trim(J(.05,.035,.62,.015),[`#2a2e36`,`#4a5260`],[.27,1.232,.25]);for(let t of[-1,1])e.trim(J(.03,.56,.025),yk,[.27+t*.165,.975,.545],[0,0,t*.612]);let n=[_k(`#ff9a2e`,1.3),_k(`#ffce6a`,2.1)],r=[`#1a1712`,`#4a3a24`];Tk(e,.22,.24,[.27,.86,.462],0,n),Tk(e,.26,.24,[.27,.4,.462],0,r,[2,1]),Tk(e,.15,.17,[-.42,.62,.312],0,r);for(let[t,i]of[[-.25,n],[.08,r]])Tk(e,.17,.2,[.582,.5,t],Math.PI/2,i);for(let t of[-.25,.08])Tk(e,.17,.2,[-.582,.5,t],-Math.PI/2,r);e.trim(J(.2,.36,.03),yk,[-.2,.26,.315]),e.trim(J(.165,.33,.03),[`#541510`,`#9c3426`],[-.2,.25,.324]);for(let[t,n]of[[-.04,.33],[.04,.33],[-.04,.19],[.04,.19]])e.trim(J(.055,.1,.012),[`#6c1e16`,`#b04432`],[-.2+t,n,.34]);e.trim(new gd(.01,10,8),[`#8a5c22`,`#e6b659`],[-.135,.25,.345]),e.tile(Ck([-.4,.45,.55],[-.4,.45,.3],[-.2,.57,.3],[-.2,.57,.55],.02),t),e.tile(Ck([0,.45,.3],[0,.45,.55],[-.2,.57,.55],[-.2,.57,.3],.02),t);for(let t of[-1,1])e.trim(J(.022,.2,.022),yk,[-.2+t*.15,.37,.39],[.75,0,0]);Ek(e,-.2,.42,.44),e.brick(J(.17,.62,.17,.004),[`#5c2a20`,`#a05a42`],[-.42,1.18,-.24]),e.brick(J(.21,.05,.21,.004),[`#6c3428`,`#b06a50`],[-.42,1.49,-.24]);for(let t of[-1,1])e.trim(hx(.028,.034,.1,14),[`#6a3020`,`#c0684a`],[-.42+t*.045,1.56,-.24]);e.trim(gk([[-.68,.74,.42],[-.06,.74,.42]],.016),vk),e.trim(gk([[-.6,.74,.42],[-.6,.68,.36],[-.6,.5,.33],[-.6,.1,.33]],.013),vk),eA(e,.68,.8,.3,.7),e.trim(hx(.008,.008,.2,8),[`#8a8a90`,`#c8c8d0`],[.08,.13,.55],[0,.3,Math.PI/2]);for(let t of[-1,1])for(let[n,r]of[[.075,.045],[.093,.035]])e.trim(hx(r,r,.016,20),vk,[.08+t*n*.955,.13,.55-t*n*.3],[0,.3,Math.PI/2]);for(let[t,n,r,i]of[[-.42,.5,.2,`#a83a34`],[-.37,.52,-.1,`#a83a34`],[-.47,.44,.9,`#3c5a80`],[-.5,.52,.4,`#3c5a80`]])e.trim(J(.03,.028,.075,.01),[`#e0dcd0`,i],[t,.094,n],[0,r,0]);return e.trim(J(.14,.018,.14,.003),[`#8a6238`,`#c89a62`],[.44,.09,.53],[0,.25,0]),e.trim(J(.14,.14,.008,.003),[`#8a6238`,`#d0a46c`],[.425,.155,.46],[-.3,.25,0]),e.trim(hx(.055,.055,.006,20),[`#b0481c`,`#f0b040`],[.44,.102,.53]),{...e,light:[`#ff9a3a`,-.2,.62],flag:[.62,1,-.5]}},kafe(){let e=Sk(),t=[`#a8937a`,`#ecd9b4`];e.stone(J(1.46,.09,1.24),xk,[0,.045,.02]),e.stone(J(.34,.05,.14),xk,[.44,.025,.69]),e.wall(J(1.24,.6,.05,.004),t,[0,.39,-.5]),e.wall(J(.05,.6,1.02,.004),t,[-.6,.39,0]),e.wall(J(.05,.6,1.02,.004),t,[.6,.39,0]),e.wall(J(.8,.15,.05,.004),t,[-.2,.165,.5]),e.wall(J(1.24,.1,.05,.004),t,[0,.64,.5]),e.wall(J(.4,.6,.05,.004),t,[.42,.39,.5]),e.trim(J(1.16,.01,.96),[`#0c1018`,`#121a28`],[0,.1,0]),e.glow(new md(1.14,.55,1,3),[_k(`#0c2a58`,.7),_k(`#2f7fd0`,.9)],[0,.37,-.47]);for(let[t,n]of[[.28,4],[-.02,4],[-.32,4]]){e.trim(J(.9,.02,.15),yk,[-.12,.25,t]);for(let r=0;r<n;r++){let n=-.45+r*.22;e.trim(J(.17,.115,.012),vk,[n,.34,t-.008]),e.glow(new md(.15,.095),[_k(`#1f7cff`,1.3),_k(`#7fe0ff`,2.3)],[n,.34,t+.001])}}for(let t of[-.45,-.1,.25])e.glow(hx(.03,.05,.03,14),[_k(`#4ab8ff`,2)],[t,.63,.3]);for(let t of[-.42,-.2,.02])tA(e,t,.4,.09,0,.42,vk);for(let[t,n]of[[-.46,.22],[-.2,.22],[.06,.22]])e.glow(new md(n,.1),[_k(`#2a7cff`,.9),_k(`#7fd8ff`,1.5)],[t,.555,.505]);for(let t of[-.585,-.33,-.07,.19])e.trim(J(.026,.4,.05),vk,[t,.42,.515]);e.trim(J(.82,.026,.07),vk,[-.2,.245,.52]),e.trim(J(.8,.012,.03),vk,[-.2,.5,.515]);for(let t of[-.62,.62])for(let n of[-.52,.52])e.trim(J(.075,.64,.075),vk,[t,.41,n]),e.trim(J(.1,.05,.1),vk,[t,.115,n]);Tk(e,.3,.26,[.628,.42,.12],Math.PI/2,[_k(`#1c66d8`,1),_k(`#6fd0ff`,1.7)],[2,1]),Tk(e,.3,.26,[-.628,.42,.12],-Math.PI/2,[_k(`#1c66d8`,1),_k(`#6fd0ff`,1.7)],[2,1]),e.trim(J(.22,.42,.03),vk,[.42,.3,.53]),e.trim(J(.18,.39,.03),yk,[.42,.29,.54]),e.glow(new md(.12,.17),[_k(`#2a86ff`,1.2),_k(`#8fe4ff`,2)],[.42,.37,.557]),e.trim(J(.012,.17,.01),yk,[.42,.37,.56]),e.trim(J(.12,.012,.01),yk,[.42,.37,.56]),e.trim(gk([[.345,.24,.56],[.345,.26,.58],[.345,.34,.58],[.345,.36,.56]],.006),[`#8a5c22`,`#e6b659`]),e.sheet(Ck([.24,.5,.72],[.6,.5,.72],[.6,.6,.52],[.24,.6,.52],.014),[`#8a3a74`,`#cc82b4`]),Ek(e,.66,.42,.62),tA(e,.62,.5,.09,2.6,.62,[`#241c1c`,`#4e3e3a`]);let n=[`#7a3468`,`#c47aae`],r=[[.69,.7,.59],[.53,.8,.44],[.37,.96,.29],[.26,1.1,.19]];for(let t=0;t<3;t++){let[i,a,o]=r[t],[s,c,l]=r[t+1],u=.02;e.sheet(Ck([-i,a,o],[i,a,o],[s,c,l],[-s,c,l],u),n),e.sheet(Ck([i,a,-o],[-i,a,-o],[-s,c,-l],[s,c,-l],u),n),e.sheet(Ck([i,a,o],[i,a,-o],[s,c,-l],[s,c,l],u),n),e.sheet(Ck([-i,a,-o],[-i,a,o],[-s,c,l],[-s,c,-l],u),n)}for(let t of[-1,1])for(let n of[-1,1])e.trim(gk(r.map(([e,r,i])=>[t*e,r+.01,n*i]),.018),vk),e.trim(new Tc(.028,.13,8),vk,[t*.68,.79,n*.58]),e.trim(new gd(.026,12,8),vk,[t*.68,.725,n*.58]);e.trim(J(.54,.03,.4),vk,[0,1.105,0]);for(let t of[-.585,.585])e.trim(J(1.4,.045,.03),vk,[0,.69,t]);for(let t of[-.685,.685])e.trim(J(.03,.045,1.18),vk,[t,.69,0]);let i=new Et().makeRotationX(-.78).setPosition(.02,.98,.44),a=[_k(`#ff3fb4`,2.7)],o=(e,t,n=28)=>Array.from({length:n},(r,i)=>{let a=i/n*6.2832,o=1/(Math.abs(Math.cos(a))**3+Math.abs(Math.sin(a))**3)**(1/3);return[Math.cos(a)*e*o,Math.sin(a)*t*o,0]});e.trim(J(.74,.46,.02,.006).translate(0,0,-.035).applyMatrix4(i),[`#1a0c1c`,`#2c142c`]),e.glow(gk(o(.32,.18),.018,90,!0).applyMatrix4(i),a),e.glow(gk([[-.02,.18,0],[-.05,0,0],[-.02,-.18,0]],.013).applyMatrix4(i),a),e.glow(gk([[-.05,0,0],[-.32,0,0]],.013).applyMatrix4(i),a),e.glow(gk(o(.055,.026,16).map(([e,t])=>[e-.18,t,.004]),.008,40,!0).applyMatrix4(i),[_k(`#ffc0ea`,1.6)]),e.glow(gk([[.32,0,0],[.4,.05,0],[.38,.17,0],[.3,.27,0],[.18,.34,-.06]],.013).applyMatrix4(i),a),e.trim(J(.24,.17,.16),[`#6c6660`,`#b4aca0`],[-.36,1.06,-.18]),e.trim(new vd(.058,.007,6,24),vk,[-.38,1.06,-.096]),e.trim(new Cc(.055,20),[`#0c0a0c`,`#1a161a`],[-.38,1.06,-.098]);for(let t=0;t<4;t++)e.trim(J(.105,.012,.004),[`#4a4644`,`#7a7470`],[-.38,1.06,-.094],[0,0,t*.785]);e.trim(gk([[-.36,1,-.28],[-.52,.95,-.36],[-.68,.76,-.36],[-.67,.6,-.36],[-.66,.1,-.36]],.014,40),vk),eA(e,.12,1.22,-.08,.5),e.trim(hx(.007,.009,.42,7),vk,[-.08,1.32,-.1]);for(let[t,n]of[[1.38,.2],[1.44,.15],[1.5,.1]])e.trim(J(n,.007,.007,.002),vk,[-.08,t,-.1],[0,.4,0]);return{...e,light:[`#38a4ff`,-.15,.72],flag:[.5,.95,-.42]}},cs(){let e=Sk(),t=[`#3a3450`,`#6c6488`],n=[`#77757f`,`#c8c6d0`],r=[_k(`#ffb030`,2.8)],i=[_k(`#2f8cff`,2.4)];e.trim(J(1.5,.1,1.2,.012),t,[0,.05,0]),e.trim(J(1.4,.05,1.08,.01),[`#544a70`,`#7c709c`],[0,.12,-.02]);for(let t of[-.555,.525])e.glow(J(1.36,.012,.012,.003),t>0?r:i,[0,.147,t]);for(let t of[-.695,.695])e.glow(J(.012,.012,1.06,.003),r,[t,.147,-.015]);for(let[n,r]of[[.033,.67],[.066,.63]])e.trim(J(.4,.034,.1),t,[0,n,r]);for(let t=-3;t<=3;t++)e.trim(J(.006,.004,1.04,.001),[`#120e18`,`#1a1622`],[t*.2,.146,-.02]);e.trim(J(1.34,.78,.07,.012),t,[0,.55,-.5]),e.trim(J(1.24,.5,.02),vk,[0,.72,-.462]);for(let t of[-.6,.6])for(let n=0;n<3;n++)e.trim(J(.1,.1,.09),vk,[t,.25+n*.105,-.44]),e.trim(hx(.036,.03,.012,18),[`#28242c`,`#5a5460`],[t,.25+n*.105,-.392],[Math.PI/2,0,0]);let a=(t,r,i)=>{let a=new M(...t),o=new M(...r),s=o.clone().sub(a),c=Math.abs(s.y)>.5?new M(1,0,0):new M(0,1,0),l=c.clone().multiplyScalar(.032),u=s.clone().normalize().cross(c).multiplyScalar(.032),d=(t,r,i)=>e.trim(gk([t.toArray(),r.toArray()],i,1),n),f=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([e,t])=>l.clone().multiplyScalar(e).add(u.clone().multiplyScalar(t)));for(let e of f)d(a.clone().add(e),o.clone().add(e),.0075);for(let e=0;e<i;e++)for(let t=0;t<4;t++)d(a.clone().addScaledVector(s,e/i).add(f[(t+e)%4]),a.clone().addScaledVector(s,(e+1)/i).add(f[(t+e+1)%4]),.0045)};for(let t of[-.69,.69])a([t,.1,-.42],[t,1.16,-.42],8),a([t,1.16,-.42],[t,1.16,.2],5),e.trim(J(.12,.03,.12),vk,[t,.12,-.42]);a([-.69,1.16,-.42],[.69,1.16,-.42],10),a([-.69,1.16,.2],[.69,1.16,.2],10);for(let[t,n]of[[-.45,i],[-.15,i],[.15,i],[.45,r]])e.trim(hx(.03,.042,.08,16),vk,[t,1.09,.2],[.4,0,0]),e.glow(new Cc(.036,18),n,[t,1.05,.216],[Math.PI/2+.4,0,0]);for(let t=0;t<5;t++){let n=(t-2)/2,a=n*.54,o=-.04+n*n*.1,s=-n*.32,c=t===4,l=new Et().makeRotationY(s).setPosition(a,.145,o),u=e=>e.applyMatrix4(l);e.trim(u(J(.28,.018,.18).translate(0,.2,0)),yk);for(let t of[-1,1])e.trim(u(J(.016,.2,.15).translate(t*.115,.1,0)),vk);e.glow(u(J(.27,.006,.006,.002).translate(0,.195,.092)),c?r:i),e.trim(u(J(.2,.125,.014).rotateX(-.12).translate(0,.31,-.045)),vk),e.trim(u(J(.02,.05,.02).translate(0,.23,-.05)),vk),e.glow(u(new md(.184,.108).rotateX(-.12).translate(0,.31,-.036)),c?[_k(`#ff8a14`,1.6),_k(`#ffd05a`,2.4)]:[_k(`#1f6cff`,1.4),_k(`#7fd4ff`,2.2)]),e.trim(u(J(.13,.01,.045,.003).translate(-.02,.213,.045)),[`#1c1a22`,`#54505c`]),e.trim(u(J(.022,.012,.034,.005).translate(.08,.214,.045)),vk),tA(e,a+(c?.03:0),o+.24,.145,s+(c?.75:0),.78,c?[`#a8701c`,`#ffd268`]:[`#3c3450`,`#8a80a4`])}let o=new I(new md(1.2,.46).translate(0,.72,-.449),hk);return{...e,light:[`#ffae3a`,0,.7],flag:[-.69,1.12,-.42],extra:o}}},rA=s7(new of({vertexColors:!0,side:2}),{uTime:rS},dk,`vec3 fl=vColor.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33))),.25)*(.8+.25*sin(vL.x*40.-uTime*5.));`,`totalEmissiveRadiance+=fl*.16;`,`{float w=smoothstep(0.,.28,position.x);transformed.z+=w*sin(position.x*16.-uTime*5.)*.035;transformed.y+=w*sin(position.x*9.-uTime*4.)*.012;}`),iA=e=>new tf({uniforms:{uC:{value:new F(e)}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 uC;varying vec2 vP;void main(){vec2 q=abs(vP)-vec2(.66,.54);float d=length(max(q,0.))+min(max(q.x,q.y),0.);
    float s=.62*pow(1.-clamp(d/.36,0.,1.),2.),l=pow(clamp(1.-length((vP-vec2(0.,.62))*vec2(1.,1.5))/.62,0.,1.),2.)*.3;gl_FragColor=vec4(uC*l,s*(1.-l));}`}),aA={},oA=e=>aA[e]??=(()=>{let{lists:t,...n}=nA[e]();return{geos:Object.entries(t).filter(([,e])=>e.length).map(([e,t])=>[a3(y6(t)),mk[e]]),...n}})();function sA(e,t){let{geos:n,light:r,flag:i,extra:a}=oA(e),o=new rr;for(let[t,r]of n){let n=new I(t,r);n.receiveShadow=r!==mk.glow,n.castShadow=n.receiveShadow&&(r!==mk.trim||e===`cs`),o.add(n)}a&&o.add(a.clone());let s=new I(y6([U(hx(.009,.012,.62,8),...yk,[0,.31,0]),U(new gd(.022,12,8),`#8a5c22`,`#e6b659`,[0,.63,0])]),mk.trim),c=new I(U(new md(.28,.17,14,3).translate(.14,.52,0),t,t),rA);for(let e of[s,c])e.position.set(...i),e.castShadow=!0,o.add(e);let l=new I(new md(2.3,2.3).rotateX(-Math.PI/2),iA(r[0]));return l.position.y=.015,o.add(l),o}var cA=(e,t,n)=>new M(e,t,n),lA=[`#6e4412`,`#f0c060`],uA=[`#25222e`,`#6c6878`],dA={x:1.15,z:-.75,scale:.95};function fA(e,t,n){let r=(e,t)=>.86+.28*Math.abs(Math.sin(n+e*12.9+t*78.2)*43.7%1),i=e.map(([e,n],i)=>Array.from({length:t},(a,o)=>{let s=(o+i%2*.5)/t*Math.PI*2,c=n*r(o,i);return cA(Math.cos(s)*c,e+(n?(r(i,o)-1)*.16*n:0),Math.sin(s)*c)})),a=[];for(let e=0;e<i.length-1;e++)for(let n=0;n<t;n++){let r=i[e],o=i[e+1],s=(n+1)%t;e%2?a.push(r[n],o[s],r[s],r[n],o[n],o[s]):a.push(r[n],o[n],r[s],r[s],o[n],o[s])}let o=new ca().setFromPoints(a);return o.computeVertexNormals(),o}var pA=fA([[.3,0],[.62,.17],[1.18,.33],[1.62,.2],[1.98,0]],7,3),mA=fA([[-.17,0],[-.02,.06],[.06,.055],[.2,0]],5,9),hA=(e,t)=>new tf({uniforms:e,transparent:!0,side:2,defines:t?{ORBIT:1}:{},vertexShader:`uniform float uTime;varying vec3 vN,vV,vL;
    mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    void main(){vec3 p=position,n=normal;vL=p;
      #ifdef ORBIT
      p=(instanceMatrix*vec4(p,1.)).xyz;n=mat3(instanceMatrix)*n;float k=float(gl_InstanceID);
      p.y+=sin(uTime*1.3+k*2.1)*.06;mat2 r=r2(-uTime*.55);
      #else
      p.y+=sin(uTime*1.1)*.035;mat2 r=r2(uTime*.35);
      #endif
      p.xz=r*p.xz;n.xz=r*n.xz;
      vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vV=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uColor;uniform float uAlpha,uTime,uCrack;varying vec3 vN,vV,vL;${s3}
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
    }`});function gA(e){let t=new ul([[.5,.12],[.62,.42],[.58,.82],[.4,1.16],[.36,1.32]].map(([e,t])=>cA(e,t,0))),n=new yd(t,26,.075,8),r=n.attributes.position,i=cA(0,0,0),a=cA(0,0,0);for(let e=0;e<r.count;e++){let n=Math.floor(e/9)/26;t.getPointAt(n,a),i.fromBufferAttribute(r,e).sub(a).multiplyScalar(1.05-n).add(a),r.setXYZ(e,i.x,i.y,i.z)}return n.computeVertexNormals(),n.rotateY(e)}var _A=e=>{let t=Sk();return e(t),Object.entries(t.lists).filter(([,e])=>e.length).map(([e,t])=>[y6(t),mk[e]])},vA=_A(e=>{e.stone(hx(.74,.86,.09,8),uA,[0,.045,0]),e.stone(hx(.6,.68,.09,8),uA,[0,.135,0]);for(let[t,n]of[[.75,.092],[.61,.182]])e.trim(new vd(t,.016,6,8).rotateX(Math.PI/2),lA,[0,n,0]);e.trim(new fd([[.44,.17],[.46,.22],[.34,.26],[.2,.25],[0,.2]].map(e=>new j(...e)),32),lA);for(let t=0;t<4;t++){let n=Math.PI/4+t*Math.PI/2,r=Math.cos(n),i=-Math.sin(n);e.trim(gA(n),lA),e.trim(J(.2,.17,.17,.02),uA,[r*.55,.2,i*.55],[0,n,0]),e.trim(new vd(.068,.014,8,18),uA,[r*.605,.62,i*.605],[Math.PI/2,0,0])}}),yA=_A(e=>{e.stone(hx(.2,.28,.12,8),xk,[0,.06,0]),e.stone(hx(.13,.18,.72,10),xk,[0,.46,0]),e.trim(new vd(.155,.014,6,20).rotateX(Math.PI/2),lA,[0,.5,0]),e.stone(hx(.21,.14,.12,10),xk,[0,.86,0]);for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.stone(J(.09,.1,.06,.01),xk,[Math.cos(n)*.175,.96,Math.sin(n)*.175],[0,Math.PI/2-n,0])}for(let t=0;t<3;t++){let n=t/3*Math.PI*2;e.trim(new Tc(.024,.26,6),lA,[Math.cos(n)*.075,1,Math.sin(n)*.075],[Math.sin(n)*.2,0,-Math.cos(n)*.2])}}),bA=e=>{let t=new rr;for(let[n,r]of e){let e=new I(n,r);e.castShadow=e.receiveShadow=!0,t.add(e)}return t},xA=new Cc(1.7,40).rotateX(-Math.PI/2),SA=e=>new tf({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 uColor;uniform float uAlpha,uTime;varying vec2 vP;void main(){float d=length(vP)/1.7;gl_FragColor=vec4(uColor*pow(max(1.-d,0.),2.)*uAlpha*(.42+.08*sin(uTime*2.3)),1.);}`});function CA(e){let t={uColor:{value:new F(e)},uAlpha:{value:1},uCrack:{value:0},uTime:rS},n=bA(vA),r=hA(t,!1),i=hA(t,!0),a=new rr,o=new gs(mA,i,7),s=new nr;for(let e=0;e<7;e++){let t=e/7*Math.PI*2;s.position.set(Math.cos(t)*(.62+e%3*.07),1.35+Math.sin(e*2.4)*.3,Math.sin(t)*(.62+e%3*.07)),s.rotation.set(Math.sin(e*3)*.4,e,Math.cos(e*5)*.4),s.scale.setScalar(.7+e%3*.25),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}o.frustumCulled=!1,a.add(new I(pA,r),o);let c=new I(xA,SA(t));return c.position.y=.03,n.add(a,c),n.userData={u:t,heart:a,free:()=>{n.removeFromParent(),o.dispose();for(let e of[r,i,c.material])e.dispose()},rest:{still:!0}},n}function wA(e){let t=bA(yA),n=new I(mA,hA({...e,uCrack:{value:0}},!1));return n.position.y=1.22,n.scale.setScalar(.9),t.add(n),t.userData.free=()=>{t.removeFromParent(),n.material.dispose()},t}var TA=e=>cA(e.x+dA.x,0,e.z+dA.z);function EA(e,t,n){let r=t.clone().sub(e),i=new I(new wc(.05,.09,r.length(),10,1,!0),rO(n,.6));i.position.copy(e).addScaledVector(r,.5),i.quaternion.setFromUnitVectors(cA(0,1,0),r.normalize()),C9.add(i),B(.75,e=>{i.scale.x=i.scale.z=Math.sin(Math.min(1,e*1.15)*Math.PI)*(1+.25*Math.sin(e*60))||.001},z.lin).then(()=>{i.removeFromParent(),i.geometry.dispose(),i.material.dispose()})}async function ej(e,t,n,r){let i=e.card.power,a=e.group.position.clone(),o=Math.max(1,oC()*.9),s=1.75,c=CA(r),{u:l}=c.userData,u=a.z-1.75;e.stand=c;let d=[-1,1].map(e=>{let t=wA(l);return t.position.set(a.x+e*1.65,-2.6,u+.75),t.scale.setScalar(1.55),t});mT(1.8),G(`stand`),n({kind:`Ruh`,name:`「${i.name}」`,color:i.color}),eC(.55,.4),tO(e=>e.z>a.z+.5||e.distanceTo(a)>.1&&Math.abs(e.x-a.x)<2.4&&e.z<a.z),iC(cA(a.x-2.3,1.15,a.z+7.2*o),cA(a.x-1/o,2.05,a.z),.7),c.position.set(a.x,-3.8,u),c.scale.setScalar(s),C9.add(c,...d),await V(.3);for(let e=0;e<4;e++)_D(cA(a.x+(e-1.5)*.6,.1,u+.6),e%2?r:`#c8a878`,22,4.5);sC(.35),G(`land`),await B(1.15,e=>{c.position.y=-3.8*(1-e),c.position.x=a.x+(m3?0:Math.sin(e*70)*.03*(1-e))},z.out),G(`boom`),sC(.3),_D(cA(a.x,2.3,u),r,60,7,.4);let f=new I(new gd(1,32,20),rO(r,4));f.position.set(a.x,2.1,u),C9.add(f),B(.8,e=>{f.scale.setScalar(.4+e*4.5),f.material.uniforms.uA.value=1-e},z.out).then(()=>{f.removeFromParent(),f.geometry.dispose(),f.material.dispose()}),await Promise.all(d.map(async(e,t)=>{await V(t*.16),await B(.4,t=>e.position.y=-2.6*(1-t),z.back),G(`land`),sC(.12)})),await V(.45),n(`out`),nO(),iC(cA(a.x-3*o,5*o,a.z+10*o),cA(a.x,1,a.z),.45,z.out),await V(.35),G(`shield`);let p=[cA(a.x,2.2,u),...d.map(e=>e.position.clone().setY(1.9))];await Promise.all(t.map(e=>{for(let t of p)EA(t,e.clone().setY(.9),r);return fO(e,r,.95)})),n(null),eC(0,.6);let m=TA(a),h=dA.scale*cw.big;B(.7,e=>{c.position.set(a.x+(m.x-a.x)*e,0,u+(m.z-u)*e),c.scale.setScalar(s+(h-s)*e);for(let t of d)t.position.y=-2.6*e},z.io).then(()=>{for(let e of d)e.userData.free();c.userData.settled=!0}),await aC(.7)}var tj=fA([[-.13,0],[0,.07],[.12,0]],4,5);async function nj(e,t,n){let r=e.stand;if(!r)return;e.stand=null;let{u:i,heart:a,free:o}=r.userData,s=r.position.clone(),c=r.scale.x,l=Math.max(1,oC()*.9);r.userData.settled=!1,n&&(eC(.5,.3),iC(cA(s.x+1.6,1.7,s.z+6.4*l),cA(s.x+.5/l,1.2,s.z),.5),G(`stop`)),await B(n?.95:.3,e=>{i.uCrack.value=e,m3||(r.position.x=s.x+Math.sin(e*90)*.035*e)},z.lin),a.visible=!1;let u=cA(s.x,s.y+1.2*c,s.z);G(n?`boom`:`death`),n&&(vC(.35,.4),sC(.55)),_D(u,`#${i.uColor.value.getHexString()}`,70,8,.4);let d=hA({...i,uAlpha:{value:1},uCrack:{value:0},uTime:{value:0}},!0),f=new gs(tj,d,42),p=new nr;f.frustumCulled=!1;let m=Array.from({length:42},()=>({d:cA(Math.random()-.5,Math.random()*.9-.15,Math.random()-.5).normalize().multiplyScalar(2.2+Math.random()*3.6),s:(.6+Math.random()*1.5)*c,r:Math.random()*9}));f.position.copy(u),C9.add(f),n&&(t({kind:`Bir maç daha gitti`,name:`YENİLGİ`,color:`#ff4257`}),G(`lose`)),B(.5,e=>{i.uAlpha.value=1-e}),await B(1.15,e=>{m.forEach(({d:t,s:n,r},i)=>{p.position.set(t.x*e,Math.max(.05-u.y,t.y*e*1.2-4.4*e*e),t.z*e),p.rotation.set(r+e*9,r*2+e*6,r),p.scale.setScalar(n*(1-e**4)||.001),p.updateMatrix(),f.setMatrixAt(i,p.matrix)}),f.instanceMatrix.needsUpdate=!0},z.lin),f.removeFromParent(),f.dispose(),d.dispose(),n&&(await V(.35),t(null),eC(0,.5),aC(.6)),await B(.45,e=>r.position.y=s.y-1.6*c*e,z.in),o()}var rj=(e,t)=>`<svg class="ic ${e}" viewBox="0 0 24 24" aria-hidden="true"><path d="${t}"/></svg>`,ij=rj(`bolt`,`M14 1 4 14h6l-2 9L20 9h-7z`),aj=rj(`sword`,`M22 2l-1 6L11.5 17.5l2 2-2 2-3-3L4 23l-3-3 4.5-4.5-3-3 2-2 2 2L16 3z`),oj=rj(`heart`,`M12 22C4 16 1 12 1 7.5 1 4 3.5 2 6.5 2 9 2 11 3.5 12 5.5 13 3.5 15 2 17.5 2 20.5 2 23 4 23 7.5 23 12 20 16 12 22z`),sj={arhan:`M6 12h12M7 6v12M4 8.5v7M1.5 11v2M17 6v12M20 8.5v7M22.5 11v2`,hasan:`M3 13.5L17 6c2.5 1.600 4 4.300 4 7.500zM3 13.500V19h18v-5.500M3 16.200h18M14.500 5a1.800 1.800 0 1 1 3-1.500`,emre:`M10 2h4v5c0 2.500 3 3 3 6.500V22H7v-8.500C7 10 10 9.500 10 7zM7 14h10M7 18h10`,eray:`M6 4H5v18h14V4h-1M9 2h6v4H9zM8.500 11h7M8.500 14.500h7M8.500 18h4`,serhat:`M12 2v6M12 16v6M2 12h6M16 12h6M5 12a7 7 0 1 0 14 0a7 7 0 1 0-14 0M12 11.5v1`,kubilay:`M7 2h10v20H7zM10.500 19h3M10 9.500a2 2 0 0 1 4 0c0 1.500-2 1.500-2 3.500M12 15.500v.1`,emir:`M8 2v6M16 2v6M5 8h14v3.500a7 7 0 0 1-14 0zM12 18.500V22`,ardabaz:`M12 3v18M7.500 21h9M4 6.500h16M4 6.500L1.500 14h5zM20 6.500L17.500 14h5zM1.500 14c.8 2 4.200 2 5 0M17.500 14c.8 2 4.200 2 5 0`,samet:`M6 2v5.500a3 3 0 0 0 6 0V2M9 2v20M17.500 2c-2.500 3-2.500 8 0 11zM17.500 13v9`,durukan:`M4 9.500v5h3.500l4.500 4v-13l-4.500 4zM15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.300a8 8 0 0 1 0 11.400`,cekmen:`M2.500 6.500h19V10a2 2 0 0 0 0 4v3.500h-19V14a2 2 0 0 0 0-4zM15 7v2M15 11v2M15 15v2M6 10.500h5M6 13.500h4`,akif:`M3 3h8.500L21.500 13 13 21.500 3 11.500zM7.500 7.500v.1M11 13.500l3-3`,kopya:`M6 2h9l4 4v16H6zM15 2v4h4M9 11h7M9 14.500h7M9 18h4`,durum:`M7.500 9.500l8.500-3 1.500 4.500L12 22 9.500 21zM7.500 9.500C6.500 6 8.500 3 11.500 3.500c1-2 4.500-1 4.500 3M9 14l6.500-2`,kesinti:`M9.500 18h5M10.500 21.500h3M9.500 18c0-4-3-4.500-3-8.500a5.500 5.500 0 0 1 11 0c0 4-3 4.500-3 8.500M3 21L21 3`,siber:`M12 2.500a8 8 0 0 0-8 8c0 3 1.500 4.500 3 5.500v4h10v-4c1.500-1 3-2.500 3-5.500a8 8 0 0 0-8-8zM8.500 9.500v2.500M15.500 9.500v2.500M10.500 20v-2.500M13.500 20v-2.500`,burs:`M3 7.500h16.500V20H3zM3 7.500L16 3.500v4M19.500 11.500H15a2.200 2.200 0 0 0 0 4.500h4.500M15.500 13.700v.1`,butunleme:`M12 21V9M7.500 13L12 8.500l4.500 4.500M4.500 9a8 8 0 0 1 15 0M3.500 4.500l1 4.500 4.500-1`,atildi:`M13 3H4v18h9M9 12h12M17 8l4 4-4 4`,mikrofon:`M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7M3.500 3.500l17 17`,nitro:`M4 9h16v4H4zM5.500 13v8h13v-8M12 9v12M12 9C9 9 7 7.500 7.500 5.500S11 4 12 9c1-5 4-5.500 4.500-3.500S15 9 12 9z`,degis:`M3 8h16M15 4l4 4-4 4M21 16H5M9 12l-4 4 4 4`,cs:`M8 2.500h8l1 10H7zM4.500 9.500v5.500h15V9.500M12 15v4M7 21.500l5-2.500 5 2.500`,kafe:`M3 4h18v12H3zM8 20.500h8M12 16v4.500M7 8l2.500 2L7 12M12 12.500h4`,ev:`M2.500 11.500L12 3l9.500 8.500M5 9.500V21h14V9.500M10 21v-6.500h4V21M16 3.500v3`,energy:`M4 9h13v5a6.500 6.500 0 0 1-13 0zM17 10.500h2a2.200 2.200 0 0 1 0 4.500h-2.500M8 2.500c-1 1.500 1 2 0 3.500M12.500 2.500c-1 1.500 1 2 0 3.500`,hand:`M6 8h12v13H6zM9 8V5.500a3 3 0 0 1 6 0V8M9 13h6v4H9z`,full:`M3 11h18a9 8 0 0 1-18 0zM2 11h20M8 7.500c-1.200-1.500 1.200-2.500 0-4M12 7.500c-1.200-1.500 1.200-2.500 0-4M16 7.500c-1.200-1.500 1.200-2.500 0-4`,kantin:`M3 9l1.500-5h15L21 9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v9h14v-9M9 21v-5h6v5`,heal:`M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z`,atk:`M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5.500A1.500 1.500 0 0 1 4 18.500zM20 14h-3v6h1.500a1.500 1.500 0 0 0 1.500-1.500z`,ward:`M12 3l8 3v6c0 4.500-3.500 7.500-8 9-4.500-1.500-8-4.500-8-9V6z`,buzdolabi:`M6 2.500h12v19H6zM6 10h12M9 5.500v2M9 13v3.500`,parti:`M12 2v3M12 5a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15M4.500 12.500h15M12 5c-3.500 2.500-3.500 12.500 0 15M12 5c3.500 2.500 3.500 12.500 0 15`,takas:`M4 8h15l-3.500-3.500M20 16H5l3.500 3.500`,salon:`M3 9v6M6 6.500v11M18 6.500v11M21 9v6M6 12h12`,tezgah:`M5 8h14l1 13H4zM8.500 8a3.500 3.500 0 0 1 7 0M10 13a2 2 0 1 1 2.500 2v1M12.500 18.300v.2`,at:`M14 4H5v16h9M10 12h11M17.500 8.500L21 12l-3.500 3.500`,kupon:`M2.500 6.500h19V10a2 2 0 0 0 0 4v3.500h-19V14a2 2 0 0 0 0-4zM15 7v2M15 11v2M15 15v2M6 10.500h5M6 13.500h4`,play:`M8 4.500v15L19.500 12z`,account:`M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20.500c0-4 3.500-6 8-6s8 2 8 6`,kasa:`M3 9.500l2.500-5h13l2.500 5V20H3zM3 9.500h18M12 13l2.200 1.300v2.500L12 18l-2.200-1.200v-2.500zM7 4.500v5M17 4.500v5`,sefer:`M5 21V3M5 4h13l-3 4 3 4H5M12 17.500h.1M16 19.500h.1M20 17.500h.1`,solo:`M5 8h14v10H5zM12 4v4M12 3v.1M9.500 12v1.500M14.500 12v1.500M8 18v3M16 18v3M2.500 11v4M21.500 11v4`,daily:`M4 6h16v14H4zM4 10.500h16M8 3.500v4.500M16 3.500v4.500M9 15l2.200 2.200 4-4.200`,team:`M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1.500 20c0-4 2-6.500 5.500-6.500 2.500 0 4 1 5 3 1-2 2.500-3 5-3 3.500 0 5.500 2.500 5.500 6.500`,multi:`M8.500 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20c0-4 2.500-6 6.500-6s6.500 2 6.500 6M16 4.500a3.300 3.300 0 0 1 0 6M18 14.500c2.500.8 4 2.500 4 5.500`,teamHost:`M5 21V3h11v18M2.500 21h19M12.500 12v.1M16 6h3v15`,pairs:`M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1.500 20c0-4 2-6.500 5.500-6.500 2.500 0 4 1 5 3 1-2 2.500-3 5-3 3.500 0 5.500 2.500 5.500 6.500`,pals:`M12 20.500S3.500 15.500 3.500 9.300A4.600 4.600 0 0 1 12 6.700a4.600 4.600 0 0 1 8.500 2.600c0 6.200-8.500 11.200-8.500 11.200z`,hostDraft:`M9 4h6v9H9zM2.500 7.500l4-1M2.500 7.500l2 8M21.500 7.500l-4-1M21.500 7.500l-2 8M12 16v5M9.500 18.500L12 21l2.500-2.500`,decks:`M4 8h11v13H4zM7.500 8V5H18v13h-3M11 5V2h10v13h-3`,myDeck:`M4 8h11v13H4zM7.500 8V5H18v13h-3M11 5V2h10v13h-3`,cards:`M3 6l9.500-2.500 4 15L7 21zM15 5l6 2-3.500 11.500`,help:`M8 8.500a4 4 0 0 1 8 0c0 3-4 3-4 6.500M12 19.500v.1`,host:`M5 21V3h11v18M2.500 21h19M12.500 12v.1M16 6h3v15`,join:`M8 16a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12.500 11.500H22M18.500 11.500v3.500M22 11.500V14`,duo:`M4 3h16v18H4zM4 12h16M9 8l3-3 3 3M9 16l3 3 3-3`},cj=e=>`<span class="seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${sj[e.split(`+`)[0]]??``}"/></svg></span>`,lj=[`wss://138-2-189-50.sslip.io/discord-the-gathering`,`wss://broker.hivemq.com:8884/mqtt`,`wss://broker.emqx.io:8084/mqtt`],uj=`discord-the-gathering/2/`,dj=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,fj=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),e=>dj[e%31]).join(``),pj=(e=!1)=>{if(e)return`2`+fj(4);for(;;){let e=fj(5);if(e[0]!==`2`)return e}},mj=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,5),hj=2e3,gj=25e3,_j=9e4,vj=6e4,yj=new TextEncoder,bj=new TextDecoder,xj=e=>{let t=yj.encode(e);return[t.length>>8,t.length&255,...t]};function Sj(e,t){let n=[e],r=t.length;do n.push(r&127|(r>127?128:0)),r>>=7;while(r);return new Uint8Array([...n,...t])}function Cj(e,t,n,r){let i,a,o,s=!1,c=()=>{let l=i=new WebSocket(e,`mqtt`),u=[];a=!1,o=0,l.binaryType=`arraybuffer`,l.onopen=()=>l.send(Sj(16,[...xj(`MQTT`),4,2,0,180,...xj(`dtg`+fj(16))])),l.onclose=()=>{i===l&&!s&&setTimeout(()=>i===l&&!s&&c(),1500)},l.onmessage=e=>{if(!(i!==l||s))for(o=0,u.push(...new Uint8Array(e.data));;){let e=0,i=1;do{if(i>=u.length)return;e|=(u[i]&127)<<7*(i-1)}while(u[i++]&128);if(u.length<i+e)return;let o=u[0]>>4,s=u.slice(i,i+e);u=u.slice(i+e),o===2&&s[1]===0?l.send(Sj(130,[0,1,...xj(t),0])):o===9?(a=!0,r()):o===3&&n(bj.decode(new Uint8Array(s.slice(2+(s[0]<<8)+s[1]))))}}};return c(),{put(e){a&&i.readyState===1&&i.send(Sj(48,[...xj(t),...yj.encode(e)]))},beat(){a&&++o>4&&(i.close(),c())},close(){s=!0,i.close()}}}var wj=null,Tj=(e,t)=>wj?.push(e,t),Ej=e=>wj?.drop(e),eM=()=>wj?.end(),tM=()=>wj?.hold(),nM=()=>wj?.state();function rM(e,t,n,r){eM();let i=r?.id??fj(12),a=r?.sent??[],o=r?.peer??null,s=r?.got??0,c=Date.now()-_j+vj,l=!1,u=!1,d=[],f=e=>{u!==e&&(u=e,n.away?.(e))},p=(e,t=o)=>{for(let n of d)n.put(JSON.stringify({s:i,to:t,...e}))},m={push(e){p({t:`m`,n:a.push(e)-1,m:e})},hold(){p({t:`away`})},state:()=>({code:e,hosting:t,id:i,peer:o,sent:a,got:s}),end(e){wj===m&&(wj=null,clearInterval(_),clearTimeout(v),o&&p({t:`bye`}),setTimeout(()=>d.forEach(e=>e.close()),400),e&&n.fail(e))}};wj=m;let h=e=>{let r;try{r=JSON.parse(e)}catch{return}if(wj===m&&r&&r.s!==i){if(r.t===`hi`&&t){if(o&&o!==r.s)return p({t:`full`},r.s);let e=!o;o=r.s,c=Date.now(),f(!1),p({t:`ok`}),e&&(clearTimeout(v),n.open())}else if(r.to===i){if(r.t===`ok`&&!t&&!o)return o=r.s,c=Date.now(),clearTimeout(v),n.open();if(r.t===`full`&&!o)return m.end(`Bu oda dolu.`);if(r.s===o){if(r.t===`away`)return c=Date.now()-_j+vj,f(!0);if(c=Date.now(),f(!1),n.beat?.(),r.t===`bye`)m.end(`Rakip oyundan ayrıldı.`);else if(r.t===`m`&&r.n===s)s++,n.msg(r.m);else if(r.t===`beat`){for(let e=r.k;e<a.length;e++)p({t:`m`,n:e,m:a[e]});r.re||p({t:`beat`,k:s,re:1})}}}}},g=()=>{!t&&!o&&p({t:`hi`})},_=setInterval(()=>{if(o&&Date.now()-c>_j)return m.end(`Rakibin bağlantısı koptu.`);o&&Date.now()-c>12e3&&f(!0);for(let e of d)e.beat();o||t?p({t:`beat`,k:s}):g()},hj),v=r?0:setTimeout(()=>{l?t||m.end(`Oda bulunamadı. Kodu kontrol et; arkadaşın da oyunun sayfasını açık tutsun.`):m.end(`Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.`)},gj);d=lj.map(r=>Cj(r,uj+e,h,()=>{wj===m&&(l||(l=!0,t&&n.ready()),g())}))}var iM=6e4,aM=3e4;function oM(e,t,n){eM();let r=n?.id??fj(12),i=new Map((n?.mates??[]).map(([e,t])=>[e,{sent:t.sent,got:t.got,last:Date.now()-iM+aM,gone:!1}])),a=!1,o=[],s=(e,t)=>{for(let n of o)n.put(JSON.stringify({s:r,to:t,...e}))},c=(e,n)=>{let r=i.get(e);r.gone!==n&&(r.gone=n,t.away(e,n))},l={push(e,t){for(let[n,r]of i)(t===void 0||t===n)&&s({t:`m`,n:r.sent.push(e)-1,m:e},n)},drop(e){i.delete(e)&&(s({t:`bye`},e),t.left(e))},hold(){for(let e of i.keys())s({t:`away`},e)},state:()=>({code:e,hosting:!0,id:r,mates:[...i].map(([e,{sent:t,got:n}])=>[e,{sent:t,got:n}])}),end(e){if(wj===l){wj=null,clearInterval(d),clearTimeout(f);for(let e of i.keys())s({t:`bye`},e);setTimeout(()=>o.forEach(e=>e.close()),400),e&&t.fail(e)}}};wj=l;let u=e=>{let n;try{n=JSON.parse(e)}catch{return}if(wj!==l||!n||n.s===r||typeof n.s!=`string`)return;let a=i.get(n.s);if(n.t===`hi`){if(!a&&!t.free())return s({t:`full`},n.s);let e=!a;e&&i.set(n.s,a={sent:[],got:0,last:0,gone:!1}),a.last=Date.now(),s({t:`ok`},n.s),e&&t.join(n.s)}else if(n.to===r){if(!a)return n.t===`bye`?void 0:s({t:`bye`},n.s);if(n.t===`away`)return a.last=Date.now()-iM+aM,c(n.s,!0);if(a.last=Date.now(),c(n.s,!1),t.beat?.(),n.t===`bye`)i.delete(n.s),t.left(n.s);else if(n.t===`m`&&n.n===a.got)a.got++,t.msg(n.s,n.m);else if(n.t===`beat`){for(let e=n.k;e<a.sent.length;e++)s({t:`m`,n:e,m:a.sent[e]},n.s);n.re||s({t:`beat`,k:a.got,re:1},n.s)}}},d=setInterval(()=>{for(let e of o)e.beat();for(let[e,t]of[...i]){let n=Date.now()-t.last;n>iM?l.drop(e):(n>12e3&&c(e,!0),s({t:`beat`,k:t.got},e))}i.size||s({t:`beat`},`-`)},hj),f=n?0:setTimeout(()=>{a||l.end(`Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.`)},gj);o=lj.map(n=>Cj(n,uj+e,u,()=>{wj!==l||a||(a=!0,t.ready())}))}var sM=`aadaadadad`;function cM(e){let t=(sM[e.length]===`d`?oy:ay).map(e=>e.id).filter(t=>!e.includes(t));return Array.from({length:3},()=>t.splice(Math.floor(Math.random()*t.length),1)[0])}function lM(){let e=[];for(;e.length<10;)e.push(cM(e)[0]);return e}var uM=(e,t,n)=>new M(e,t,n),dM=new j,fM=`uniform float uH;float px(float w,vec4 m){return w*projectionMatrix[1][1]*uH*.5/-m.z;}`,pM=`float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),1.6);`,mM=(e,t,n,r)=>{let i=new mc(e,new tf({uniforms:{uH:{value:1},...t},vertexShader:n,fragmentShader:r,transparent:!0,depthWrite:!1,blending:2}));return i.frustumCulled=!1,i.onBeforeRender=()=>{i.material.uniforms.uH.value=T9.getDrawingBufferSize(dM).y},i},hM=120,gM=7;function _M(){let e=[],t=[];for(let n=0;n<hM;n++){let r=1-2*(n+.5)/hM,i=Math.sqrt(1-r*r),a=n*2.39996,o=.82+Math.random()*.3,s=Math.random();for(let n=0;n<gM;n++)e.push(Math.cos(a)*i*o,r*o,Math.sin(a)*i*o),t.push(n/gM,s)}return new ca().setAttribute(`position`,new xi(e,3)).setAttribute(`info`,new xi(t,2))}var vM=e=>mM(e,{uAge:{value:9},uAt:{value:uM(0,0,0)},uC:{value:new F},uPow:{value:1}},`
  uniform float uAge,uPow;uniform vec3 uAt;attribute vec2 info;varying float vA,vK;${fM}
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
  }`,`uniform vec3 uC;varying float vA,vK;void main(){${pM}gl_FragColor=vec4(mix(uC*2.6,vec3(3.4,3.1,2.6),vK)*a*vA,1.);}`),yM=[`#ffc24a`,`#ff5a5a`,`#6aa2ff`,`#b98bff`,`#5fe0a0`,`#ffe9b8`];function bM(){let e=_M(),t=new rr,n=Array.from({length:6},()=>vM(e));t.add(...n);let r=0,i=0;return{group:t,step(e){for(let t of n){let n=t.material.uniforms,r=n.uAge.value;n.uAge.value+=e,t.visible=n.uAge.value<2.4,r<0&&n.uAge.value>=0&&i<16&&G(`firework`)}if((r-=e)>0)return;let t=n.find(e=>!e.visible);if(!t)return;let a=t.material.uniforms,o=i%2?1:-1;a.uAge.value=-.75,a.uAt.value.set(o*(7+Math.random()*17),15+Math.random()*9,-42-Math.random()*14),a.uC.value.set(yM[i%yM.length]),a.uPow.value=6.5+Math.random()*4.5,t.visible=!0,r=i++<9?.22+Math.random()*.25:.7+Math.random()*.8}}}function xM(){let e=[],t=[];for(let n=0;n<420;n++)e.push((Math.random()-.5)*30,Math.random()*13,11-Math.random()*27),t.push(Math.random(),Math.random());let n=new ca().setAttribute(`position`,new xi(e,3)).setAttribute(`info`,new xi(t,2)),r={value:0};return{group:mM(n,{uTime:rS,uIn:r},`
      uniform float uTime,uIn;attribute vec2 info;varying float vA,vH;${fM}
      void main(){
        vec3 p=position;float t=uTime*(.35+info.x*.6);p.y=mod(p.y-t,13.);
        p.x+=sin(uTime*.6+info.y*30.)*.7;p.z+=cos(uTime*.5+info.x*30.)*.5;
        vH=step(.72,info.y);vA=uIn*smoothstep(0.,1.2,p.y)*smoothstep(13.,10.,p.y)*(vH>.5?.6+.4*sin(uTime*7.+info.x*50.):.5);
        vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px(.07+.1*info.x,m);
      }`,`varying float vA,vH;void main(){${pM}gl_FragColor=vec4(mix(vec3(.42,.4,.44),vec3(3.2,.9,.22),vH)*a*vA,1.);}`),step(e){r.value=Math.min(1,r.value+e*.8)}}}function SM(e){let t={value:0};return{mesh:new I(new md(64,64),new tf({uniforms:{uTime:rS,uIn:t,uC:{value:new F(e)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vP;void main(){vP=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uTime,uIn;uniform vec3 uC;varying vec2 vP;
      void main(){
        float r=length(vP),a=atan(vP.y,vP.x),t=uTime*.12;
        float s=pow(.5+.5*sin(a*9.+t*3.),3.)*.6+pow(.5+.5*sin(a*14.-t*4.+1.7),4.)*.5;
        float f=smoothstep(1.,.1,r)*(s*.55+.5*exp(-r*4.5));
        gl_FragColor=vec4(uC*f*uIn,1.);
      }`})),uIn:t}}var CM=null;async function wM({won:e,id:t,winners:n,losers:r,edge:i}){let a=e?`#ffc65c`:`#ff3b46`,o=Math.max(1,oC()*.9);tO(()=>!1),G(`boom`),vC(.9,.5),sC(.8);for(let t=-2;t<=2;t++)_D(uM(t*2.6,.5,i*6.4),e?`#ffd9a0`:`#ff5a4a`,30,8);let s=r.map(async(e,t)=>{await V(.35+t*.11),_D(e.home.clone().setY(.6),`#b8a8a0`,22,4),e.stand&&(e.stand.visible=!1),G(`fall`),await B(.7,t=>{e.group.position.y=-3.4*t},z.in),e.group.visible=!1}),c=iC(uM(0,5.2*o,15.5*o),uM(0,3.1,-6),2.2),l=e?TS(`gece`,2.6):Promise.all([ES(!0,2),eC(.5,1.6)]),u=new rr,d=i8({as:t,color:a},rS),f=SM(a),p=e?bM():xM(),{u:m,armL:h,armR:g}=d.userData;d.position.set(0,-11,-u8-3),d.scale.setScalar(e?5.8:6.3),f.mesh.position.set(0,5,-u8-8),u.add(f.mesh,d,p.group),C9.add(u);let _=0,v=t=>{_+=t,(!e||_>1.1)&&p.step(t),h.rotation.x=Math.sin(_*(e?1.6:.7))*.5,m3||n.forEach((e,t)=>{e.group.position.y=Math.max(0,Math.sin(_*5.2-t*.7))*.42*Math.min(1,_/2)*cw.big})};f3.add(v),CM={group:u,step:v,u:m,giant:d,glow:f,winners:n},g.rotation.x=0,await V(.8),G(`charge`);let y=B(1.5,t=>{d.position.y=-11+(e?7.4:6.9)*t,f.uIn.value=t*(e?.6:.5)},z.out);await Promise.all([y,c,l,...s])}var TM=()=>CC(1,.9);async function EM(){if(!CM)return;let{group:e,step:t,u:n,giant:r,glow:i,winners:a}=CM,o=r.position.y,s=i.uIn.value;CM=null,CC(0,.6),nO();for(let e of a)e.group.position.y=0;await Promise.all([eC(0,.6),TS(null,.8).then(()=>ES(!1,.4)),B(.6,e=>{r.position.y=o-5*e,n.uAlpha.value=1-e,i.uIn.value=s*(1-e)},z.in)]),f3.delete(t),e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.()})}function eN(e,t){let n=new Map,r=[],i=new Map,a=[0,0],o=[0,0],s=[t,t].flat(),c=null,l=(e,t,n)=>{c&&e!==c.owner&&(a[c.owner]+=t,o[c.owner]+=n,c.sum.dmg+=t,c.sum.down+=n)};for(let t of e)if(t.t===`play`){let e=t.owner+t.id;i.has(e)||i.set(e,{id:t.id,owner:t.owner,dmg:0,down:0}),n.set(t.uid,{owner:t.owner,sum:i.get(e)})}else if(t.t===`domain`)for(let e of t.lanes)r[e]=t.uid;else[`attack`,`stand`,`skill`,`brawl`].includes(t.t)?c=n.get(t.uid):[`late`,`wall`].includes(t.t)?c=null:t.t===`pulse`?c=n.get(r[t.lanes[0]]):t.t===`hit`?l(n.get(t.uid)?.owner,t.n,0):t.t===`death`?l(n.get(t.uid)?.owner,0,1):t.t===`hero`&&(l(t.p,s[t.p]-t.hp,0),s[t.p]=t.hp);let u=e=>[...i.values()].filter(t=>t.owner===e);return{dmg:a,down:o,star:e=>u(e).sort((e,t)=>t.dmg+t.down*3-e.dmg-e.down*3)[0]??null,cards:u}}var tN=/index-[\w-]+\.js/;function nN(e,t){let n=tN.exec(e)?.[0],r=tN.exec(t)?.[0];return n&&r&&n!==r?n:null}async function rN(e){let t=document.querySelector(`script[src*="/index-"]`)?.src;if(!t)return!1;try{let n=await fetch(location.pathname,{cache:`reload`,signal:AbortSignal.timeout(5e3)}),r=n.ok&&nN(await n.text(),t);return!r||sessionStorage.getItem(`surum`)===r||!e()?!1:(sessionStorage.setItem(`surum`,r),location.reload(),!0)}catch{return!1}}var iN=[`kasa`,`desteler`,`gorevler`,`ustalik`,`sefer`,`seferler`,`rehber`,`seviye`],aN=(e,t)=>JSON.stringify(e??null)===JSON.stringify(t??null),oN=(e,t)=>[...new Set([...e??[],...t??[]])];function sN(e,t,n){let r=r=>Math.max(0,r(n)+r(t)-r(e)),i=n=>!aN(t[n],e[n]),a=Object.fromEntries(iN.map(e=>[e,(i(e)?t[e]:n[e])??null])),[o,s,c]=[e,t,n].map(e=>l6(e.kasa)),l=s.gift===c.gift&&o.gift<s.gift,u=Math.max(0,c.boxes*100+c.fill+s.boxes*100+s.fill-o.boxes*100-o.fill-(l?100:0));if(a.kasa=l6({fill:u%100,boxes:Math.floor(u/100),gold:r(e=>l6(e.kasa).gold),gift:Math.max(s.gift,c.gift),own:Object.fromEntries(oN(Object.keys(s.own),Object.keys(c.own)).map(e=>[e,oN(s.own[e],c.own[e])])),on:aN(s.on,o.on)?c.on:s.on,...Object.fromEntries([`tag`,`icon`,`ring`].map(e=>[e,s[e]===o[e]?c[e]:s[e]]))}),t.ustalik&&n.ustalik&&(a.ustalik=Object.fromEntries(oN(Object.keys(n.ustalik),Object.keys(t.ustalik)).map(e=>[e,r(t=>t.ustalik?.[e]??0)]))),t.seviye&&n.seviye&&(a.seviye={xp:r(e=>e.seviye?.xp??0),al:Math.max(t.seviye.al,n.seviye.al)}),t.gorevler&&n.gorevler){let[e,r]=[t.gorevler,n.gorevler];a.gorevler=e.day===r.day?{...e,n:e.n.map((e,t)=>Math.max(e,r.n[t])),...(e.mac||r.mac)&&{mac:!0}}:e.day>r.day?e:r}return t.seferler&&n.seferler&&(a.seferler={open:oN(n.seferler.open,t.seferler.open),won:oN(n.seferler.won,t.seferler.won),top:Math.max(n.seferler.top||0,t.seferler.top||0)}),i(`desteler`)&&t.desteler?.own&&n.desteler?.own&&!aN(n.desteler,e.desteler)&&(a.desteler={...t.desteler,own:oN(t.desteler.own.map(e=>JSON.stringify(e)),n.desteler.own.map(e=>JSON.stringify(e))).map(e=>JSON.parse(e)).slice(0,6)}),a}var cN=()=>crypto.randomUUID().slice(0,18),lN=globalThis.location&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?`http://localhost:9002/`:`https://138-2-189-50.sslip.io/discord-the-gathering/hesap`;async function uN(e,t){let n;try{n=await fetch(lN,{method:`POST`,keepalive:[`mac`,`davet`,`kayit`].includes(e),body:JSON.stringify({is:e,...t}),signal:AbortSignal.timeout(9e3)})}catch{throw Error(`Sunucuya ulaşılamadı. İnternetini kontrol edip yeniden dene.`)}let r=await n.json().catch(()=>({}));if(!n.ok)throw Object.assign(Error(r.hata??`Sunucuda bir sorun çıktı. Biraz sonra yeniden dene.`),{code:n.status});return r}var dN=`9cee5955`,fN={durukan:{koy:[`Alo? Yok, bu benim normal sesim.`,`Ses bir, ki. Bas geldi mi?`,`Dur, boğazımı temizleyeyim. Öhöm.`,`Geldim. Camlar niye titriyor?`],vur:[`Bir oktav daha iniyorum!`,`Bunu ciğerden söylüyorum!`,`Kulağınla değil, karnınla duyacaksın!`,`Kulaklığı çıkar, böyle daha iyi duyulur!`,`Sesim kısılmadan bitirelim şunu!`],ol:[`Sesim... inceldi...`,`Kız aramasın şimdi, bu sesle açamam...`,`Bana bir ıhlamur... ballı olsun...`,`Mikrofonum... gitti...`],yan:{arhan:[`Sen kasını kas, ben sesimi.`],hasan:[`Hasan, espriyi ben söyleyeyim. Kalın sesle belki gülerler.`],emre:[`Emre, karaokede bas kısımlar bende.`],eray:[`Komutanım, tekmili ben vereyim. Ses bende.`],serhat:[`Serhat, mikrofonun cızırdıyor. Pardon, benmişim.`],kubilay:[`Kubilay, kız ararsa telefonu bana ver.`],ardabaz:[`Arda, takım konuşmasını aç. Oyunu sesimle taşırım.`],samet:[`Samet, siparişi ben vereyim. Beni ciddiye alıyorlar.`],cekmen:[`Çekmen, bankayı ben arayayım. Bu sese kredi verirler.`],akif:[`Akif, sen sat. Ben arkada ciddi ciddi öksürürüm.`],durukan:[`İki Durukan yan yana. Kolonlar dayanmaz.`]},kars:{arhan:[`Kasın var, basın yok.`],hasan:[`Espriyi duydum Hasan. Keşke duymasaydım.`],emre:[`Emre, sen beni şu an çift duyuyorsun.`],eray:[`Listeye yaz Eray: Durukan, iki oktav aşağıda.`],serhat:[`Ayak sesi mi duydun Serhat? Yok, konuşuyordum.`],kubilay:[`Uyan Kubilay! Tüh, sesim ninni gibi geldi.`],ardabaz:[`Arda, mute atsan da duyarsın.`],samet:[`O gurultu karnın mı Samet, yoksa ben miyim?`],cekmen:[`Çekmen, sesimin ineceğine oyna. Garanti kupon.`],akif:[`Akif, telefonda "Müdürüm" dediğin adam bendim.`],durukan:[`Burası yankı mı yapıyor?`]}}},pN=.4,mN=({koy:e,vur:t,ol:n,yan:r,kars:i})=>[e,t,n,...Object.values(r),...Object.values(i)].flat(),hN={durukan:[[.25,3.32],[3.82,3.45],[7.52,2.81],[10.58,2.55],[13.38,2.03],[15.66,2.16],[18.07,3.03],[21.35,2.26],[23.86,2.32],[26.43,1.82],[28.5,2.77],[31.52,2.3],[34.07,1.36],[35.68,2.31],[38.24,4.21],[42.7,2.76],[45.71,3.36],[49.32,4.05],[53.62,2.91],[56.78,4.08],[61.11,3.72],[65.08,4.71],[70.04,4.71],[75,3.15],[78.4,2.01],[80.66,2.96],[83.87,2.59],[86.71,3.49],[90.45,3.46],[94.16,3.98],[98.39,2.36],[101,3.08],[104.33,3.87],[108.45,4.29],[112.99,1.84]]};function gN(e,t,n,r){let i=fN[sy(e)],a=hN[sy(e)],o=r?i?.[t][sy(r)]:i?.[t];if(!a||!o?.length)return null;let s=m4(n*7919),c=s()>=pN;return t===`vur`&&c?null:a[mN(i).indexOf(o[Math.floor(s()*o.length)])]??null}var _N=[{name:`Gooner`,at:0},{name:`Kaybedenler Kulübü`,at:880},{name:`48'le Sınıfta Kalan`,at:930},{name:`50'yle Geçen`,at:980},{name:`Kupon Tutturan`,at:1040},{name:`Protein Canavarı`,at:1090},{name:`LoL'den Kurtulan`,at:1140},{name:`Akif'e Satış Koyan`,at:1190},{name:`Oyunu Yazan Adam`,at:1190,one:!0}],vN=({puan:e,birinci:t})=>_N.findLastIndex(n=>e>=n.at&&(!n.one||t)),yN=20,bN=e=>Number.isInteger(e)&&e>0?e:0,xN=e=>({xp:bN(e?.xp),al:Math.max(1,bN(e?.al))});function SN(e){let t=1,n=100;for(;e>=n;)e-=n,t++,n+=25;return{n:t,at:e,need:n}}function CN(e,t,n=Math.random){let r=[],{n:i}=SN(e.xp),a=0;for(;e.al<i;){let i=++e.al,o=i===10?2:3;if(i%10){a+=u6(t,yN),r.push(`Seviye ${i} oldun, kasan %${yN} daha doldu.`);continue}let s=E3.filter(e=>T3(e.id,e.look).tier===o&&!n6(t,e.id,e.look)),c=s[Math.floor(n()*s.length)];c?(t.own[c.id]??=[]).push(c.look):t.gold+=C3[o].price,r.push(`Seviye ${i} oldun! Hediyen: ${c?T3(c.id,c.look).name:`${C3[o].price} altın`}.`)}return{n:a,news:r}}var wN={arhan:{say:`turda iki kere vurur`,strikes:2,trait:`Turda iki kere vurur. Bir kartı devirince +1 alır.`},hasan:{say:`Arhan 8 hasar atar`,power:{amount:8,text:`LoL RP’si karşılığında Arhan’ı çağırır. Arhan 8 hasarlık yumruk atar, artanı arkaya geçer.`}},emre:{say:`gecesi iki kat işler`,power:{allyAtk:2,foeAtk:-2,text:`Şafak sökene kadar sokakta millete saldırır. Kartların +2, rakibinkiler −2 saldırı.`}},eray:{say:`yazılanlar 4 hasar alır`,power:{pulse:4,text:`Bütün rakip takımı nöbete yazar. Yazılanlar her turunun sonunda 4 hasar alır.`}},serhat:{say:`iki hedefe birden sıkar`,splits:1,trait:`Hedefini seçer, en zayıf karta da sıkar. Arda Baz’la +2 saldırı.`},kubilay:{say:`her vuruştan 2 az hasar alır`,armor:2,trait:`Her vuruştan 2 az hasar alır.`},ardabaz:{say:`8 kalkan verir`,power:{amount:8,text:`Bayıla bayıla LoL oynar. Buradaki kartlarına 8 kalkan verir.`}},samet:{say:`2 enerji yer, turda 2 can iyileşir`,regen:2,trait:`Tur başında 2 can iyileşir.`,power:{amount:2,text:`Gözünü rakibin enerjisine diker. Rakip sonraki turuna 2 enerji eksik başlar.`}},cekmen:{say:`her tur kesin 1 enerji getirir`,wage:1,trait:`Her tur başı +1 enerji.`},durukan:{say:`sesi 4 hasar verir`,power:{amount:4,text:`Sesini kasıp en kalın tonuyla konuşur. Rakibin bütün kartları 4 hasar alır.`}},akif:{say:`artık satış koymaz`,flaky:0,trait:`Artık satış koymaz. Arda Baz’la aynı yoldaysa +2 saldırı.`}},TN={ev:{pair:[`hasan`,`arhan`],name:`Ev Arkadaşları`,say:`Arhan’ın ruhu bir daha gitmez, Arhan turda üç kere vurur`},kavga:{pair:[`emre`,`eray`],name:`Büyük Kavga`,say:`Kavgaları artık kendilerini değil, o yoldaki rakipleri hırpalar`},oyun:{pair:[`serhat`,`ardabaz`],name:`CS mi, LoL mü?`,say:`Serhat üç hedefe sıkar, Arda’nın kalkanı bütün kartlarına gider`},laf:{pair:[`akif`,`ardabaz`],name:`Bitmeyen Tartışma`,say:`Akif turda iki kere vurur, Arda’nın kalkanı bütün kartlarına gider`},kanka:{pair:[`samet`,`ardabaz`],name:`Yakın Arkadaşlar`,say:`Samet 3 enerji yer, Arda’nın kalkanı bütün kartlarına gider`}},EN={hasan:{power:{amount:10,turns:99,text:`Arhan gelir ve bir daha gitmez. 10 hasarlık yumruk atar, artanı arkaya geçer.`}},arhan:{strikes:3,trait:`Turda üç kere vurur. Bir kartı devirince +1 alır.`},emre:{riot:3,trait:`Eray’la aynı yolda kavga eder: +2 saldırı, o yoldaki rakiplere her tur 3 hasar.`},eray:{riot:3,trait:`Emre’yle aynı yolda kavga eder: +2 saldırı, o yoldaki rakiplere her tur 3 hasar.`},serhat:{splits:2,trait:`Hedefini seçer, en zayıf iki karta da sıkar. Arda Baz’la +2 saldırı.`},ardabaz:{power:{wide:!0,text:`Bayıla bayıla LoL oynar. Bütün kartlarına 8 kalkan verir.`}},samet:{regen:3,trait:`Tur başında 3 can iyileşir.`,power:{amount:3,text:`Gözünü rakibin enerjisine diker. Rakip sonraki turuna 3 enerji eksik başlar.`}},akif:{strikes:2,trait:`Turda iki kere vurur, satış koymaz. Arda Baz’la aynı yoldaysa +2 saldırı.`}};for(let e of ay)for(let t=2;t<=4;t++){let n=`${e.id}+${t}`,{say:r,power:i,...a}=t>=3?wN[e.id]:{},{power:o,...s}=t>3&&EN[e.id]||{};R[n]={...e,...a,...s,id:n,lv:t,atk:e.atk+t-1,hp:e.hp+(t-1)*2,power:e.power&&{...e.power,...i,...o}}}var eP=e=>R[e].lv??1,tP=(e,t)=>t>1&&!R[e].type?`${e}+${t}`:e,nP=e=>tP(sy(e),eP(e)+1),rP=e=>!R[e].type&&eP(e)<3,iP=e=>`${eP(e)+1}. seviye: +1 saldırı, +2 can${eP(e)+1===3?`, ${wN[sy(e)].say}`:``}`,aP=20,oP=3,sP={serhat:[`serhat`,`samet`,`cekmen`,`kopya`,`durum`,`burs`],arhan:[`arhan`,`hasan`,`samet`,`cekmen`,`kopya`,`burs`],emre:[`emre`,`serhat`,`arhan`,`samet`,`kopya`,`burs`],hasan:[`hasan`,`arhan`,`serhat`,`samet`,`kopya`,`burs`],eray:[`eray`,`emre`,`serhat`,`samet`,`durum`,`burs`],kubilay:[`kubilay`,`serhat`,`arhan`,`samet`,`durum`,`burs`],ardabaz:[`ardabaz`,`serhat`,`samet`,`cekmen`,`kopya`,`burs`],samet:[`samet`,`ardabaz`,`serhat`,`arhan`,`kopya`,`burs`],cekmen:[`cekmen`,`serhat`,`arhan`,`samet`,`kopya`,`burs`],akif:[`akif`,`ardabaz`,`serhat`,`arhan`,`kopya`,`burs`],durukan:[`durukan`,`serhat`,`samet`,`cekmen`,`durum`,`burs`]},cP=[`serhat`,`arhan`,`emre`],lP={akif:{cards:[`akif`,`samet`,`cekmen`,`kopya`,`durum`,`burs`],say:[`Almanlar çevrimdışı, sana kaldım.`,`Almanlar yazdı, ben kaçar!`]},samet:{cards:[`samet`,`serhat`,`cekmen`,`durum`,`burs`,`kopya`],say:[`Yemek gelene kadar vaktim var.`,`Kurye kapıda, hemen dönerim!`]},cekmen:{cards:[`cekmen`,`samet`,`akif`,`kafe`,`burs`,`kopya`],say:[`Bu maça kupon yaptım, kendime oynadım.`,`Kupon yattı ya!`]},ardabaz:{cards:[`ardabaz`,`samet`,`akif`,`cekmen`,`ev`,`durum`],say:[`Bir el daha, sonra bırakıyorum.`,`Benlik bir şey yok, takım kötü!`]},serhat:{cards:[`serhat`,`samet`,`cekmen`,`cs`,`kafe`,`kopya`],say:[`YKS’yi sildim, seni mi silemeyeceğim?`,`Ping vardı, sayılmaz!`]},kubilay:{cards:[`kubilay`,`ardabaz`,`eray`,`samet`,`ev`,`durum`],say:[`Kameram açık. Uyursam kızma.`,`Uyuyordum, bu sayılmaz.`]},arhan:{cards:[`arhan`,`hasan`,`samet`,`cekmen`,`durum`,`kopya`],say:[`BAAASSS ULAN BAASS!`,`Son set. Bırakmam!`]},eray:{cards:[`eray`,`emre`,`kubilay`,`samet`,`kesinti`,`siber`],say:[`Adını nöbet listesine yazdım.`,`Bu gece nöbet sende!`]},emre:{cards:[`emre`,`eray`,`serhat`,`akif`,`siber`,`kopya`],say:[`Sınav haftaya, gece uzun.`,`Şafak mı söktü?`]},hasan:{cards:[`hasan`,`eray`,`arhan`,`kubilay`,`siber`,`kopya`],say:[`Ben 48 aldım, sen de alacaksın.`,`Kitapta mı? Pastaymış!`],boss:{exam:2,title:`Final Haftası`,color:`#ff4a3a`}},durukan:{cards:[`durukan`,`serhat`,`kubilay`,`emre`,`siber`,`cs`],say:[`Alooo? Sesim nasıl geliyor?`,`Boğazım kurudu, bir saniye!`],boss:{roar:3,title:`Ses Duvarı`}}},uP=[[`akif`,`samet`,`cekmen`],[`akif`,`samet`,`cekmen`,`ardabaz`],[`ardabaz`,`cekmen`,`samet`,`akif`,`serhat`],[`serhat`,`kubilay`,`arhan`],[`kubilay`,`arhan`,`eray`,`serhat`],[`eray`,`emre`,`arhan`,`kubilay`],[`emre`,`eray`,`hasan`,`durukan`],[`hasan`,`durukan`]],dP=[9,11,13,16,20,24,28,56],fP=[1,1,2,2,2,3,3,4],pP=[1,1,1,1,1,2,2,2],mP=uP.length,hP={energy:{name:`Sabah Kahvaltısı`,text:`Her kavganın ilk turuna 2 fazla enerjiyle başlarsın.`},hand:{name:`Dolu Çanta`,text:`Her kavgaya elinde 1 fazla kartla başlarsın.`},full:{name:`Anne Yemeği`,text:`En fazla canın 6 artar, hemen 6 can kazanırsın.`},heal:{name:`Uyku Düzeni`,text:`Kazandığın her kavgadan sonra 3 can daha alırsın.`},atk:{name:`Sesli Sohbet`,text:`Bütün kartların +1 saldırı kazanır.`},ward:{name:`Koltuk Minderi`,text:`Koyduğun her kart 2 kalkanla gelir.`}},gP={kubilay:`atk`,emre:`heal`,eray:`full`,akif:`energy`,durukan:`heal`},_P={energy:2,hand:1,heal:3,atk:1,ward:2},vP={kantin:{name:`Kantin`,text:`8 can kazanırsın.`,cost:-8},kupon:{name:`Çekmen’in Kuponu`,text:`Yarı ihtimalle bir kartın bedava seviye atlar. Yatarsa 5 can gider.`},salon:{name:`Spor Salonu`,text:`Arhan bir kartını çalıştırır, seviye atlatır. 4 canın gider.`,cost:4},tezgah:{name:`Akif’in Tezgâhı`,text:`Ne çıkacağını söylemez: 5 can verirsin, bir güç alırsın.`,cost:5},buzdolabi:{name:`Samet’in Buzdolabı`,text:`O boşaltmadan yetişirsin. En fazla canın 6 artar, 6 can kazanırsın.`,cost:-6,full:6},parti:{name:`Emre’nin Partisi`,text:`Canın tamamen dolar, ama sonraki kavganın ilk turuna 2 enerji eksik başlarsın.`,cost:-99},takas:{name:`Eray’ın Nöbet Takası`,text:`Rastgele bir arkadaşın nöbete gider, yerine başkası 2. seviye gelir.`},at:{name:`Sunucudan At`,text:`Bir kartını destenden atarsın, iyi kartların daha sık gelir.`}},yP=[3,5,mP-1],bP=(e,t)=>e[Math.floor(t()*e.length)],xP=[`Rakiplerin canı %15 fazla.`,`Rakipler 1 fazla kartla başlar.`,`Kavga arasında can yenilenmez.`,`Sefere 4 eksik canla çıkarsın.`,`Son dört rakibin kartları +1 saldırı.`];function SP(e,t=Math.random,n=0){let r=[],i=bP(uP.at(-1).filter(t=>t!==e),t),a=t=>t!==e&&t!==i&&!r.includes(t);for(let e of uP.slice(0,-1)){let n=e.filter(a);r.push(bP(n.length?n:Object.keys(lP).filter(a),t))}let o=aP-(n>3?4:0),s={v:2,tier:n,hero:e,deck:[...sP[e]],hp:o,full:o,energy:0,hand:0,heal:0,atk:0,ward:0,foes:[...r,i],at:0,step:`fight`,offer:null,doors:null};return gP[e]&&iF(s,gP[e]),s}function CP(e,t=e.at){let{name:n,title:r,color:i}=R[e.foes[t]],a=lP[e.foes[t]],o=t===mP-1?a.boss:null;return{name:n,title:r,color:i,...a,...o,hp:Math.round(dP[t]*(e.tier>0?1.15:1)),cards:a.cards.map((e,n)=>tP(e,n?pP[t]:fP[t])),boss:!!o}}function wP(e){let{hp:t,cards:n,exam:r,roar:i}=CP(e),{full:a,energy:o,debt:s=0,hand:c,atk:l,ward:u}=e;return{decks:[e.deck,n],rules:[{hp:e.hp,full:a,energy:o-s,hand:c,atk:l,ward:u},{hp:t,full:t,exam:r,roar:i,hand:+(e.tier>1),atk:+(e.tier>4&&e.at>=mP-4)}]}}function TP(e,t,n=Math.random){e.debt=0,e.hp=Math.min(e.full,t+(e.tier>2?0:oP)+e.heal),e.at===e.foes.length-1?e.step=`done`:(e.step=`reward`,e.offer=tF(e,n))}var EP=e=>Object.keys(TN).find(t=>{let[n,r]=TN[t].pair.map(t=>eP(e.deck.find(e=>sy(e)===t)??t));return Math.min(n,r)>=3&&Math.min(n,r)<4}),eF=e=>Object.values(TN).filter(t=>t.pair.includes(e)).map(t=>t.pair.find(t=>t!==e));function tF(e,t){let n=t=>e.deck.find(e=>sy(e)===t),r=n(e.hero),i=EP(e),a=eF(e.hero),o=e.deck.filter(rP),s=a.map(n).find(e=>e&&rP(e)),c=i?{t:`evo`,id:i}:r&&rP(r)?{t:`up`,id:r}:s?{t:`up`,id:s}:o.length?{t:`up`,id:bP(o,t)}:null,l=ay.filter(e=>!n(e.id)).map(e=>e.id),u=!a.some(n)&&a.filter(e=>l.includes(e)),d=(u?.length?bP(u,t):l.length&&bP(l,t))||null,f=[...Object.keys(hP).map(e=>({t:`perk`,id:e})),...oy.filter(e=>!n(e.id)).map(e=>({t:`new`,id:e.id})),...o.filter(e=>e!==c?.id).map(e=>({t:`up`,id:e}))],p=[c,d&&{t:`new`,id:tP(d,e.at>3?2:1)}].filter(Boolean);for(;p.length<3;)p.push(f.splice(Math.floor(t()*f.length),1)[0]);return p}var nF=(e,t,n)=>{e.deck[e.deck.indexOf(t)]=n},rF=(e,t)=>nF(e,t,nP(t));function iF(e,t){t===`full`?(e.full+=6,e.hp+=6):e[t]+=_P[t]}function aF(e,{t,id:n},r=Math.random){if(t===`up`)rF(e,n);else if(t===`new`)e.deck.push(n);else if(t===`evo`)for(let t of TN[n].pair)nF(e,e.deck.find(e=>sy(e)===t),tP(t,4));else iF(e,n);e.at++,e.offer=null,e.step=yP.includes(e.at)?`door`:`fight`,e.step===`door`&&(e.doors=oF(e,r))}function oF(e,t){let n=Object.keys(vP).filter(t=>t!==`kantin`&&e.hp>(vP[t].cost??0)+3&&(t!==`at`||e.deck.length>6)&&(t!==`salon`||e.deck.some(rP))&&(t!==`parti`||e.hp<e.full-3)&&(t!==`takas`||cF(e).length&&sF(e).length)),r=e.at===mP-1||!n.length?`kantin`:n.splice(Math.floor(t()*n.length),1)[0];return[r,bP(r===`kantin`?n:[...n,`kantin`],t)??`kupon`]}var sF=e=>ay.map(e=>e.id).filter(t=>!e.deck.some(e=>sy(e)===t)),cF=e=>e.deck.filter(t=>!R[t].type&&sy(t)!==e.hero&&eP(t)<3);function lF(e,t,n=Math.random){if(e.step=t===`at`?`kick`:`fight`,t===`kantin`&&(e.hp=Math.min(e.full,e.hp+8)),t===`buzdolabi`&&(e.full+=vP.buzdolabi.full,e.hp+=vP.buzdolabi.full),t===`parti`&&(e.hp=e.full,e.debt=2),[`kantin`,`at`,`buzdolabi`,`parti`].includes(t))return null;if(t===`takas`){let t=bP(cF(e),n),r=tP(bP(sF(e),n),2);return nF(e,t,r),{out:t,id:r}}if(t===`tezgah`){let t=bP(Object.keys(hP),n);return e.hp=Math.max(1,e.hp-vP.tezgah.cost),iF(e,t),{perk:t}}let r=e.deck.filter(rP);if(r.length&&(t===`salon`||n()<.5)){let i=bP(r,n);return rF(e,i),t===`salon`&&(e.hp=Math.max(1,e.hp-vP.salon.cost)),{won:!0,id:nP(i)}}return e.hp=Math.max(1,e.hp-5),{won:!1}}var uF=e=>e.deck.filter(t=>sy(t)!==e.hero&&(R[t].type||e.deck.filter(e=>!R[e].type).length>3)),dF=e=>e?.v===2&&(e.tier===void 0||Number.isInteger(e.tier)&&e.tier>=0&&e.tier<=xP.length)&&e.hero in sP&&Array.isArray(e.deck)&&e.deck.every(e=>e in R)&&e.foes?.length===mP&&e.foes.every(e=>e in lP)&&e.at in e.foes&&e.hp>0&&[void 0,0,2].includes(e.debt)&&[`fight`,`reward`,`door`,`kick`].includes(e.step)&&(e.step!==`reward`||Array.isArray(e.offer))&&(e.step!==`door`||Array.isArray(e.doors)&&e.doors.every(e=>e in vP)),fF=(e,t,n)=>new M(e,t,n),pF=e=>e.map(e=>new j(...e)),mF=`#e02a2a`,hF=(e,t,n)=>{let r=Object.assign(document.createElement(`canvas`),{width:e,height:t});return n(r.getContext(`2d`),e,t),Object.assign(new _c(r),{colorSpace:O,anisotropy:4})};function gF(e,t,n,r){e.save(),e.translate(t,n),e.rotate(-.14),e.strokeStyle=e.fillStyle=mF,e.lineWidth=r*.1,e.lineCap=`round`;for(let t of[1,1.09])e.beginPath(),e.ellipse(0,0,r*1.25*t,r*t,.1,.4*t,6.5*t),e.stroke();e.font=`400 ${r*1.15}px "Dela Gothic One", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`48`,0,r*.06),e.restore()}function _F(e,t,n){let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#f4ecd6`),r.addColorStop(1,`#d6c8a4`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(70, 110, 170, .38)`,e.lineWidth=2;for(let r=n*.1;r<n;r+=n*.052)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();e.strokeStyle=`rgba(200, 50, 50, .45)`,e.beginPath(),e.moveTo(t*.13,0),e.lineTo(t*.13,n),e.stroke()}var vF=()=>hF(256,340,(e,t,n)=>{_F(e,t,n),e.strokeStyle=`rgba(30, 40, 90, .75)`,e.lineWidth=3;for(let r=3;r<14;r++){e.beginPath();for(let i=.18;i<.4+r*37%50/100;i+=.02)e.lineTo(t*i,n*(.1+r*.052-.012-.012*Math.sin(i*90+r)));e.stroke()}gF(e,t*.76,n*.12,n*.07)}),yF=`uniform float uTime;${s3}`,bF=()=>s7(new rf({vertexColors:!0,roughness:.6}),{uTime:rS},yF,`diffuseColor.rgb*=.75+.45*fbm(vL.xy*7.+vL.z*5.);`,``),xF=`#c8912e`,SF=`#6b3417`,CF=()=>y6([H(new fd(new bl(pF([[0,1.42],[.14,1.4],[.21,1.28],[.2,1.14],[.1,1],[.085,.74],[.13,.5],[.24,.42]])).getPoints(42),40),SF),H(new wc(.25,.27,.07,32),xF,[0,.4,0]),H(new wc(.5,.56,.24,40),SF,[0,.25,0]),H(new vd(.555,.022,8,48),xF,[0,.14,0],[Math.PI/2,0,0]),H(new wc(.54,.54,.13,40),mF,[0,.065,0])]),wF=26;function TF(){let e=new md(.42,.56,4,4),t=e.attributes.position,n=new nr;for(let e=0;e<t.count;e++)t.setZ(e,Math.sin(t.getX(e)*7)*.03+t.getY(e)**2*.25);e.computeVertexNormals();let r=new gs(e,new rf({map:vF(),roughness:1,side:2}),wF);return r.frustumCulled=!1,r.step=e=>{for(let t=0;t<wF;t++){let i=e*(.32+t%3*.05)+t*2.4,a=2.05+t%5*.22;n.position.set(Math.cos(i)*a,.5+t*.37%1*3+Math.sin(e*.9+t)*.16,Math.sin(i)*a),n.rotation.set(Math.sin(e*.8+t)*.5,-i+Math.PI/2+Math.sin(t)*.6,Math.sin(e*.6+t*2)*.6),n.updateMatrix(),r.setMatrixAt(t,n.matrix)}r.instanceMatrix.needsUpdate=!0},r.step(0),r}var EF=e=>{e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),e.isInstancedMesh&&(e.material.map.dispose(),e.dispose()),e.material?.dispose()})};async function eI(e,t,{name:n,title:r,color:i},a){let o=Math.max(1,oC()*.9),s=new rr,c=i8({as:t,color:i},rS),l=TF();c.scale.setScalar(2),s.add(c),a||s.add(l),s.scale.setScalar(3.1),s.position.set(0,-14,-u8-3),C9.add(s);let u=(e,t)=>{l.step(t),c.userData.armL.rotation.x=Math.sin(t*.8)*.4};f3.add(u),mT(2.6),G(`stand`),eC(.45,.8);let d=iC(fF(0,4.6*o,14.5*o),fF(0,4.2,-6),1.3);for(let e=-2;e<=2;e++)_D(fF(e*2.4,.5,-u8+.4),e%2?`#f4ecd6`:`#ff5a3a`,26,6);sC(.4),await Promise.all([d,B(1.6,e=>{s.position.y=-14+10.4*e},z.out)]),e({kind:r,name:n,color:i}),await V(.5),a?await a():await iI(fF(4.2,0,.5),3.2),await V(.9),e(null),eC(0,.9),await Promise.all([B(.9,e=>{s.position.y=-3.6-12*e},z.in),aC(1)]),f3.delete(u),EF(s),a&&EF(l)}var tI=(()=>{let e;return()=>e??=hF(256,256,(e,t)=>{e.clearRect(0,0,t,t),gF(e,t/2,t/2,t*.34)})})(),nI=(e,t)=>{let n=new I(new md(e,e).rotateX(-Math.PI/2),new mo({map:tI(),transparent:!0,depthWrite:!1,opacity:t,toneMapped:!1}));return n.renderOrder=2,n};function rI(e){let t=nI(.95,0);t.rotation.x=.75,t.material.depthTest=!1,t.position.set(.95,2.25,.2),e.add(t),G(`stop`);let n=(e,r)=>{t.parent?.parent?(t.material.opacity=.8+.2*Math.sin(r*5),t.scale.setScalar(1+.06*Math.sin(r*5))):(f3.delete(n),t.geometry.dispose(),t.material.dispose())};f3.add(n)}async function iI(e,t,n=()=>{},r=()=>{}){let i=bF(),a=new I(CF(),i),o=nI(t*1.17,.95);a.castShadow=!0,a.scale.setScalar(t),a.rotation.set(.12,.4,-.1),C9.add(a),G(`charge`),await B(.55,t=>{a.position.set(e.x,11-6.2*t,e.z),n(t)},z.out),await B(.13,e=>{a.position.y=4.8-4.7*e,r(e)},z.in),G(`boom`),sC(.6),vC(.25,.3),_D(fF(e.x,.3,e.z),mF,46,7),_D(fF(e.x,.3,e.z),`#f4ecd6`,26,5),o.position.set(e.x,.09,e.z),C9.add(o),await V(.35),await B(.4,e=>{a.position.y=.1+11*e},z.in),a.removeFromParent(),a.geometry.dispose(),i.dispose(),B(2.2,e=>{o.material.opacity=.95*(1-Math.max(0,e*2-1))},z.lin).then(()=>{o.removeFromParent(),o.geometry.dispose(),o.material.dispose()})}function aI({group:e}){let t=e.position.clone();return iI(t,2.3,n=>{m3||(e.position.x=t.x+Math.sin(n*60)*.04*n)},t=>{e.scale.y=Math.max(.04,1-Math.max(0,t-.45)*1.8),t===1&&(e.visible=!1)})}var oI,sI=()=>oI??=(()=>{let e=new rr().add(TF(),new I(CF(),bF()),nI(1,.5));return uw(e).then(()=>e.children.slice().forEach(EF))})(),Y=e=>document.getElementById(e),cI=`bot`,X=0,lI=+(Math.random()<.5),uI=[],dI=``,Z=null,fI=!1,pI=null,mI=e=>e===X?0:1,hI=e=>cI===`duo`?e:mI(e),gI=e=>pI?.who[e].name&&!pI.who[e].bot?pI.who[e]:null,_I=e=>gI(e)?.name??[`Sen`,`1. rakip`,`Takım arkadaşın`,`2. rakip`][(e-CI()+4)%4],vI=e=>{let[t,n]=[e,e+2].map(gI);return e===X?gI((CI()+2)%4)?`Sen ve ${_I((CI()+2)%4)}`:`Siz`:t&&n?`${t.name} ve ${n.name}`:t||n?`${(t??n).name} ve bot`:`Rakipler`},yI=e=>cI===`team`?vI(e):cI===`duo`?`${e+1}. oyuncu`:e===X?`Sen`:dI||`Rakip`,bI=e=>cI===`team`?EI()?`Sıra sende`:`${_I(Sy(Q))} oynuyor`:cI===`duo`?`${yI(e)} oynuyor`:e===X?`Sıra sende`:`${yI(e)} oynuyor`,xI=[`#2f6bff`,`#ff2f4a`],SI=8,Q,CI=()=>cI===`team`?pI?.seat??0:X,wI=e=>cI===`team`?pI?!gI(e):e!==0:cI===`bot`&&e!==X,TI=()=>Q.seats[CI()],EI=()=>Sy(Q)===CI(),eL=!0,tL=null,nL=null,rL=[],iL,aL=[],oL=[],sL=new Map,cL=new Map,lL=()=>{try{let e=localStorage.getItem(`kasa`);return e?l6(JSON.parse(e)):t6()}catch{return t6()}},uL=lL(),dL={},fL=``,pL={},mL=e=>pI?{...pI.who[e].on,...pI.who[e+2].on,...e===X&&uL.on}:cI===`duo`||e===X?uL.on:cI===`net`?dL:{},hL=e=>{let t=Q.seats.indexOf(Q.players[e]);return gI(t)??gI((t+2)%4)};function gL(e){uL=lL();let t=e(uL);try{localStorage.setItem(`kasa`,JSON.stringify(uL))}catch{}return t}var _L=!1,vL=()=>_L?!pq&&$.open&&$.className===`home front`:!sessionStorage.getItem(`mac`),yL=rN(vL),bL=E5()>uL.gift&&gL(e=>function(e,t){return t<=e.gift?!1:(e.gift=t,e.boxes++,!0)}(e,E5()));await Promise.all([vb([...ay,...oy]),document.fonts.load(`40px "Dela Gothic One"`,`ゴAığ`),document.fonts.load(`600 40px "Grenze"`,`Aığ`)]);var xL=(e,t)=>`kart/${v6(e,t)}.webp`,SL=e=>{let[t,n]=e.split(`-`);return n?T3(t,n):R[t]},CL=(e,t)=>`<span class="avatar"><i>${e?`<img src="ikon/${e}.webp" alt="">`:cj(`account`)}</i>${t===`yok`?``:`<img class="ring" src="cerceve/${t}.webp" alt="" loading="lazy">`}</span>`,wL=({id:e,i:t,name:n},r=`span`,i=``,a=``)=>`<${r} class="etiket t${t}" style="--c:${R[e].color}"${i}><b>${n}</b>${a}</${r}>`;Y(`view`).append(T9.domElement),addEventListener(`resize`,()=>{lw(),Q&&(tz(null),ER())}),lw();var TL={domain:`Alan`,stand:`Ruh`,skill:`Yetenek`},EL=e=>eP(e)>3?`Evrim`:`${eP(e)}. seviye`,eR=e=>e>20?`hep`:`${e} tur`;function tR(e,t){let n=e.power,r=e.type?{event:`Olay, bir kerelik`,place:`Mekân, bir yola`}[e.type]:n?TL[n.kind]+(n.turns?`, ${eR(n.turns)}`:``)+(n.scope?n.scope===`map`?`, harita`:`, koridor`:``):`Hep açık`,i=`${n?`${n.text} `:``}${e.trait??(e.type?e.text:``)}`;return`<span class="art"><img src="${xL(e.id,t)}" alt="" draggable="false"></span><span class="cost" title="Oynamak için enerji">${ij}${e.cost}</span>${e.lv?`<span class="lv${e.lv>3?` evo`:``}">${EL(e.id)}</span>`:``}
    <div class="mid">${e.type?``:`<b class="a" title="Saldırı">${aj}${e.atk}</b>`}${cj(e.id)}${e.type?``:`<b class="h" title="Can">${oj}${e.hp}</b>`}</div>
    <div class="who"><h3>${e.name}</h3><small>${e.title}</small></div>
    <div class="kind"><span>${r}</span>${e.type?``:`<span title="Bu koridorda +1 saldırı">${ty[e.biome].name}</span>`}</div>
    <p${i.length>100?` class="long${i.length>138?` full`:``}"`:``}>${n?`<b class="use" title="Kullanmak için enerji">${ij}${n.cost}</b> `:``}${i}</p>`}function nR(e,t=`div`,n=uL.on){let r=document.createElement(t);r.className=`card ${e.type??e.power?.kind??``}`,r.style.setProperty(`--c`,e.color),e.type||r.style.setProperty(`--b`,ty[e.biome].color),r.innerHTML=tR(e,n);let i=T3(sy(e.id),n[sy(e.id)]);return i&&(r.dataset.tier=i.tier,r.style.setProperty(`--k`,C3[i.tier].color),r.style.setProperty(`--c`,i.color),r.querySelector(`h3`).textContent=i.name,r.querySelector(`h3`).classList.toggle(`long`,i.name.length>13)),r}function rR(){Y(`round`).innerHTML=`<small>Tur</small>${Cy(Q)}`;for(let e of[0,1]){let t=e===X?TI():Q.players[e],n=Y(`plate`+e);n.classList.toggle(`me`,!hI(e)),n.classList.toggle(`foe`,!!hI(e));let r=iL[e]/Q.players[e].full;n.firstChild||(n.innerHTML=`<div class="who2"></div><div class="life"><span><i class="lag"></i><i></i></span><em></em><b></b></div><div class="nick"></div><div class="pips"></div><div class="rankname"></div><div class="mate" hidden></div><div class="zones"></div>`),n.querySelectorAll(`.life i`).forEach(e=>e.style.transform=`scaleX(${r})`),n.querySelector(`.life b`).textContent=iL[e],Z&&e!==X&&!n.querySelector(`.rival`)&&n.insertAdjacentHTML(`beforeend`,`<img class="rival" src="${xL(Z.foes[Z.at])}" alt="">`),n.querySelector(`.life em`).textContent=yI(e)+(fI&&e!==X?` bekleniyor`:``);let i=e===X?uL:pI?hL(e):cI===`net`?{...pL,tag:fL}:null,a=cI===`duo`?null:b3(i?.tag??``),o=n.querySelector(`.nick`);o.dataset.at!==(a?.name??``)&&(o.dataset.at=a?.name??``,o.innerHTML=a?wL(a):``);let s=cI===`duo`?null:i,c=n.querySelector(`.who2`),l=s?`${s.icon} ${s.ring}`:``;c.dataset.at!==l&&(c.dataset.at=l,c.innerHTML=s?CL(s.icon,s.ring):``,n.classList.toggle(`ava`,!!s));let u=cI===`net`&&rq&&(e===X?rq.sen:rq.foe),d=n.querySelector(`.rankname`),f=u?vN(u):-1;d.dataset.i!==`${f}`&&(d.dataset.i=f,d.innerHTML=u?cq(f)+_N[f].name:``);let p=n.querySelector(`.pips`);if(p.setAttribute(`aria-label`,`${t.energy} enerji`),p.innerHTML=`<b>${ij}${t.energy}</b>`+Array.from({length:Math.max(t.maxEnergy??3,t.energy)},(e,n)=>`<i class="${n<t.energy?`on`:``}"></i>`).join(``),cI===`team`&&e===X){let e=(CI()+2)%4,{hand:t,energy:r}=Q.seats[e],i=n.querySelector(`.mate`);i.hidden=!1,i.innerHTML=`<span>${hV(_I(e))}</span>${Sy(Q)===e?`<b>${ij}${r}</b>`:``}<i class="faces">${t.map(e=>`<img src="${xL(e)}" alt="${R[e].name}" title="${R[e].name}, ${R[e].cost} enerji" style="--c:${R[e].color}">`).join(``)}</i>`}let m=[...new Set(Q.domains.filter(t=>t?.owner===e))].map(e=>`<p style="--z:${ry[e.power.style].color}"><span>${e.power.name}, ${e.turns} tur</span></p>`).join(``),h=n.querySelector(`.zones`);h.dataset.now!==m&&(h.dataset.now=m,h.innerHTML=m)}}var iR=()=>_w(Q.domains,e=>cz[hI(e.owner)]),aR=()=>pT(Q.winner===null?Q.domains.some(Boolean)?`alan`:Math.min(...iL)<=SI?`son`:`mac`:`menu`);function oR(e,t){iL[e]=t;let n=Y(`plate`+e);n.querySelectorAll(`.life i`).forEach(n=>n.style.transform=`scaleX(${t/Q.players[e].full})`),n.querySelector(`.life b`).textContent=t,n.classList.remove(`hurt`),n.offsetWidth,n.classList.add(`hurt`)}function sR(){let{hand:e,energy:t}=TI(),n=[...e];for(let e of aL){let t=n.indexOf(e);t>=0&&(n[t]=null)}aL=[...e],Y(`hand`).style.setProperty(`--n`,e.length),Y(`hand`).replaceChildren(...e.map((r,i)=>{let a=R[r],o=nR(a,`button`);return o.type=`button`,o.style.setProperty(`--d`,i-(e.length-1)/2),o.setAttribute(`aria-label`,a.type?`${a.name}, destek kartı, ${a.cost} enerji. ${a.text}`:`${a.name}, ${a.cost} enerji, ${a.atk} saldırı, ${a.hp} can. ${a.power?.text??``}`),o.classList.toggle(`dear`,a.cost>t),o.classList.toggle(`sel`,i===tL),o.classList.toggle(`new`,!!n[i]),o.dataset.i=i,o}))}function cR(e){Y(`hint`).textContent=e||Y(`hint`).textContent,e&&Y(`hint`).classList.toggle(`low`,!!(SR||gR)),Y(`hint`).classList.toggle(`on`,!!e)}function lR(e){if(tL===null)return[];if(gR)return gR.list().map(e=>({p:gR.side,lane:e.lane,row:e.row,level:gR.picks.includes(e.uid)?2.4:1}));let t=[],n=dR??e;for(let e of l8)for(let r of ly)S2(Q,X,tL,e,r)&&t.push({p:0,lane:e,row:r,level:n?.p===0&&n.lane===e&&n.row===r?2.4:1,old:!!uR({lane:e,row:r})});let r=t.some(e=>!e.old);return t.filter(e=>!e.old||!r||e.level>1)}var uR=e=>R[TI().hand[tL]].type?null:Q.board[X][e.lane][e.row],dR=null;function fR(e){if(dR?.el.remove(),dR=null,!e)return;let t=uR(e),n=R[TI().hand[tL]],r=document.createElement(`button`);r.type=`button`,r.className=`slide over`,r.innerHTML=`Yerine koy<b>${ij}${n.cost}</b>`,r.setAttribute(`aria-label`,`${R[t.id].name} yerine ${n.name} koy, ${n.cost} enerji`),dR={p:0,lane:e.lane,row:e.row,el:r},r.onclick=()=>sB(e);let[i,a]=gw(xz(sL.get(t.uid)));r.style.left=i+`px`,r.style.top=a+`px`,Y(`labels`).append(r),vw(lR()),cR(`${R[t.id].name} destene döner${Q.domains.some(e=>e?.uid===t.uid)?`, açtığı alan kapanır`:``}. ${n.name} gelir ama bu tur vurmaz.`)}function pR(e){if(tL=e,e!==null&&G(`pick`),tz(null),e!==null&&matchMedia(`(max-height: 450px)`).matches&&(Y(`inspect`).replaceChildren(nR(R[TI().hand[e]],`div`)),Y(`inspect`).className=`read`,Y(`inspect`).hidden=!1),fR(null),vR(e!==null&&S2(Q,X,e,0,`front`)&&R[TI().hand[e]]),document.querySelectorAll(`#hand .card`).forEach((t,n)=>t.classList.toggle(`sel`,n===e)),vw(lR()),Sq(),e===null)return cR(``);let t=R[TI().hand[e]],n=TI().energy,r=l8.findIndex(e=>ny(s8,e)===t.biome),i=wy(Q,X).filter(e=>by(Q,X,e.lane)===CI()).length===(cI===`team`?2*c8:8);cR(EI()?t.cost>n?`${t.name} ${t.cost} enerji istiyor, sende ${n} var.`:gR?gR.say:t.type===`event`?S2(Q,X,e,0,`front`)?`Kullanmak için kendi tarafına bırak.`:mR[t.act]:t.type===`place`?`Kuracağın yolu seç. O yoldaki eski mekânının yerine geçer.`:`${i?`Tahtan dolu: yerine koyacağın kartını seç, eskisi destene döner.`:`Parlayan bir yuva seç.`} ${cI===`team`&&+(r>=c8)!=CI()>>1?``:`${ty[t.biome].name} koridorunda +1 saldırı alır.`}${cI===`team`?` ${ty[4].gift}`:``}${t.aims?` Öne koyarsan sonraki turdan itibaren kime vuracağını seçersin.`:``}`:`Sıra sende değil.`)}var mR={blackout:`Rakibin açık alanı yok, şimdi işe yaramaz.`,revive:`Henüz devrilen kartın yok.`,swap:`Bir rakibin tahtada en az iki kartı olmalı.`,freeze:`Şu an donabilecek rakip kart yok.`,kick:`Rakibin tahtada kartı yok.`,mute:`Susturulacak yetenek kalmamış.`,gift:`Önce tahtaya bir kartını koy.`},hR={swap:{side:1,n:2,say:`Yerleri değişecek iki rakip kartı seç.`,does:`yer değiştirsin`},kick:{side:1,n:1,say:`Kanaldan atılacak rakip kartı seç.`,does:`kanaldan atılsın`},mute:{side:1,n:1,say:`Mikrofonu kapanacak rakip kartı seç.`,does:`susturulsun`},gift:{side:0,n:1,say:`Nitro alacak kartını seç.`,does:`Nitro alsın`}},gR=null,_R=e=>gR?.picks.length?T2(Q,e,Ty(Q,gR.picks[0])):wy(Q,1-X).some(t=>t!==e&&T2(Q,t,e));function vR(e){gR?.els.forEach(e=>e.remove()),gR=null;let t=e&&hR[e.act];t&&(gR={...t,picks:[],list:()=>t.n>1?wy(Q,1-X).filter(_R):C2[e.act](Q,X)},gR.els=gR.list().map(n=>{let r=document.createElement(`button`);r.type=`button`,r.className=`aim swap`,r.dataset.uid=n.uid,r.innerHTML=cj(e.id),r.setAttribute(`aria-label`,`${R[n.id].name} ${t.does}`),r.onclick=()=>yR(n.uid);let[i,a]=gw(xz(sL.get(n.uid)));return r.style.left=i+`px`,r.style.top=a+`px`,Y(`labels`).append(r),r}))}function yR(e){if(gR.picks=gR.picks.includes(e)?[]:[...gR.picks,e],gR.picks.length===gR.n)return iB({t:`play`,i:tL,lane:0,row:`front`,picks:gR.picks});for(let e of gR.els){e.hidden=!_R(Ty(Q,+e.dataset.uid));let t=gR.picks.includes(+e.dataset.uid);e.classList.toggle(`on`,t),e.setAttribute(`aria-pressed`,t)}vw(lR()),cR(gR.picks.length?`Şimdi ikincisini seç.`:gR.say)}var bR=[];function xR(e){let t=bR.length;for(let{el:e}of bR)e.remove();let n=e&&!eL&&e.owner===X&&Ty(Q,e.uid);bR=n?[n.lane-1,n.lane+1].filter(e=>i4(Q,n,e)).map(t=>{let r=document.createElement(`button`);r.type=`button`,r.className=`slide`,r.innerHTML=`Kaydır<b>${ij}1</b>`,r.title=`Turda bir kez. Kayan kart bu tur vurmaz.`,r.setAttribute(`aria-label`,`${e.card.name} kartını ${ty[ny(s8,t)].name} yoluna kaydır, 1 enerji. ${r.title}`),r.onclick=()=>iB({t:`slide`,uid:n.uid,lane:t});let[i,a]=gw(S9(0,t,n.row));return r.style.left=i+`px`,r.style.top=a+`px`,Y(`labels`).append(r),{el:r,slot:{p:0,lane:t,row:n.row,level:1}}}):[],(t||bR.length)&&vw(bR.map(e=>e.slot))}var SR=null;function CR(e){SR?.els.forEach(e=>e.remove()),SR&&tL===null&&cR(``);let t=e&&!eL&&e.owner===X&&Ty(Q,e.uid),n=t&&o4(Q,t)?wy(Q,1-X):[];return(SR=n.length?{v:e,els:n.map(n=>{let r=document.createElement(`button`);r.type=`button`,r.className=`aim`,r.classList.toggle(`on`,t.aim===n.uid),r.innerHTML=cj(`serhat`),r.setAttribute(`aria-label`,`${e.card.name}: ${R[n.id].name} ${t.aim===n.uid?`kartından nişanı kaldır`:`kartına nişan al`}`),r.onclick=()=>iB({t:`aim`,uid:t.uid,target:n.uid});let[i,a]=gw(xz(sL.get(n.uid)));return r.style.left=i+`px`,r.style.top=a+`px`,Y(`labels`).append(r),r})}:null)&&cR(`${e.card.name} kime vursun? Kartını okumak için ona yeniden dokun.`),!!SR}var wR=!1,TR=1;function ER(){if(Y(`labels`).querySelectorAll(`.peek`).forEach(e=>e.remove()),!wR||eL||!Q||!EI()||Q.winner!==null)return;let e=d4(Q),t=innerWidth,n=innerHeight,r=e=>gw(xz(sL.get(e))),i=e.hits.map(e=>{let[t,n]=r(e.uid),[i,a]=e.target?r(e.target):gw(new M(sL.get(e.uid).home.x,0,-6.6)),o=Math.hypot(i-t,a-n)||1,s=(i-t)/o,c=(a-n)/o,[l,u]=[i-s*30,a-c*30],d=Math.min(26,o*.16)*(sL.get(e.uid).row===`back`?1:-1);return`<path class="${e.maybe?`maybe`:``}" d="M${t+s*26} ${n+c*26}Q${(t+l)/2+d} ${(n+u)/2} ${l} ${u}" marker-end="url(#tip)"/>`}).join(``),a=document.createElement(`div`);a.className=`peek`,a.innerHTML=`<svg width="${t}" height="${n}" aria-hidden="true"><defs><marker id="tip" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0 10 5 0 10z"/></marker></defs>${i}</svg>`;let o=(e,n,r,i,o)=>{let s=document.createElement(`p`),c=[i&&`Devrilir`,o.some(e=>e.maybe)&&`satış koyabilir`,o.some(e=>e.twice)&&`iki kat olabilir`].filter(Boolean).join(`, `);s.innerHTML=`<b>${r?`−${r}`:`Kalkan tutar`}</b>${c?`<span>${c}</span>`:``}`,s.style.left=Math.min(t-60,Math.max(60,e))+`px`,s.style.top=n+`px`,a.append(s)};for(let[t,n]of Object.entries(e.loss))o(...r(+t),n,e.dead.includes(+t),e.hits.filter(e=>e.target===+t));if(e.hero){let t=Y(`plate`+(1-X)).getBoundingClientRect();o(t.left+t.width/2,t.bottom+16,e.hero,e.hero>=Q.players[1-X].hp,e.hits.filter(e=>!e.target))}Y(`labels`).append(a),!e.hits.length&&!Object.keys(e.loss).length&&cR(`Bu tur hiçbir kartın vurmuyor.`)}function ez(e){e!==wR&&(wR=e,tL===null&&cR(``),ER())}function tz(e){if(nL=e,CR(null),xR(e),Y(`inspect`).hidden=!e,Y(`inspect`).className=e?.lane>=c8?`left`:``,!e)return;let t=document.createElement(`p`);t.className=`joke`,t.textContent=e.card.joke,Y(`inspect`).replaceChildren(nR(e.card,`div`,mL(e.owner)),t)}function nz(e){let t=Y(`banner`);t.textContent=e,t.classList.remove(`on`),t.offsetWidth,t.classList.add(`on`)}function rz(e){let t=Y(`title`);if(e===`out`)return t.classList.add(`out`);document.body.classList.toggle(`cine`,!!e),e?(t.classList.remove(`out`),t.style.setProperty(`--t`,e.color),t.innerHTML=`<div class="k">${e.kind}</div><div class="n">${e.name}</div>${e.sub?`<div class="s">${e.sub}</div>`:``}`):(p3.speed=TR,t.classList.add(`out`))}function iz(e,t,n=``){let r=document.createElement(`div`);r.className=`pop `+n,r.textContent=t;let[i,a]=gw(e);r.style.top=a+`px`,r.onanimationend=()=>r.remove(),Y(`labels`).append(r);let o=r.offsetWidth/2+6;r.style.left=Math.min(innerWidth-o,Math.max(o,i))+`px`}for(let e of Object.keys(hN))Tw(`replik-${e}`);function az(e,t,n){let r=!gq&&gN(e.card.id,t,oL.length+e.uid,n);return r&&ST(`replik-${sy(e.card.id)}`,r),!!r}function oz(e){let t=[...sL.values()].filter(t=>t!==e&&t.lane===e.lane).sort((t,n)=>(t.owner===e.owner)-(n.owner===e.owner));for(let n of t){let t=n.owner===e.owner?`yan`:`kars`;if(az(e,t,n.card.id)||az(n,t,e.card.id))return!0}return!1}var sz=.13,cz=[[.12,.6,3.2],[3.2,.16,.4]],lz=new fd([[0,.13],[.95,.13],[.985,.12],[1,.095],[1,.02],[.98,0]].map(([e,t])=>new j(e,t)).reverse(),72),uz=cz.map(e=>s7(new of,{uC:{value:new F(...e)}},`uniform vec3 uC;const float uTime=0.;${s3}`,`
  float r=length(vL.xz),an=atan(vL.x,vL.z),top=step(.5,vN.y);
  float a=fbm(vL.xz*2.6+4.),b=fbm(vL.xz*11.+9.),t=an/6.2832*48.,f=abs(fract(t+.5)-.5)*6.2832*r/48.;
  vec3 st=mix(hex(50.,46.,56.),hex(104.,98.,106.),a*.8+b*.35)+smoothstep(.04,.0,abs(fbm(vL.xz*1.8+30.)-.5))*.05;
  float big=step(abs(mod(floor(t+.5)+.5,12.)-.5),.4);
  float gold=max(smoothstep(.016,.006,abs(r-.8)-.006),smoothstep(.012,.005,f)*step(.8,r)*step(r,.86+big*.03));
  diffuseColor.rgb=mix(st,hex(206.,158.,78.)*(.75+.4*b),gold*top);`,`totalEmissiveRadiance+=uC*(smoothstep(.022,.008,abs(length(vL.xz)-.925))*step(.5,vN.y)*.8+smoothstep(.02,.008,abs(vL.y-.055))*step(vN.y,.5)*.6);`)),dz=new hd(1.06,1.12,72).rotateX(-Math.PI/2),fz=e=>new I(lz,uz[e]),pz=1.06;async function mz(e,t){let n=Y(`cutin`),r=T3(sy(e.id),mL(t)[sy(e.id)]);n.style.setProperty(`--c`,r?.color??e.color),n.innerHTML=`<div class="band"><div class="fill"><i></i><img src="${xL(e.id,mL(t))}" alt=""></div><div class="txt"><small>${e.title}</small><b>${r?.name??e.name}</b></div></div>`,n.className=`on p${t}`,G(`cutin`),await V(.95),n.className=``,p3.speed=TR}function hz(e){let t=t=>e.label.querySelector(t);t(`.hp`).classList.toggle(`low`,e.hp<e.card.hp),t(`.hp b`).textContent=e.hp,t(`.sh`).textContent=e.shield?`+${e.shield}`:``;let n=Ty(Q,e.uid);if(!n)return;t(`.mark`).hidden=!wy(Q,1-n.owner).some(e=>e.aim===n.uid);let r=i2(Q,n);t(`.atk`).textContent=r,t(`.atk`).className=`atk ${r>e.card.atk?`up`:r<e.card.atk?`down`:``} ${n.fresh?`rest`:``}`;let i=Q.domains.find(e=>e?.uid===n.uid);t(`.state`).textContent={dondu:`Dondu`,uyuyor:`Dalıp gitti`}[u2(Q,n)]??(n.called?`Sınav!`:null)??(n.stand?`Ruh, ${eR(n.stand)}`:i?`Alan, ${i.turns} tur`:n.thawed&&Q.active!==n.owner?`Donmaz`:``);let a=t(`.target`),o=n.aim&&Ty(Q,n.aim);a.hidden=eL||n.owner!==X||!o4(Q,n)||!wy(Q,1-n.owner).length,a.classList.toggle(`on`,!!o),a.innerHTML=`${cj(`serhat`)}<span>${o?R[o.id].name:`Nişan al`}</span>`,a.title=o?`Hedef ${R[o.id].name}. Değiştirmek için bas.`:`Tur sonunda kime vuracağını seç. Seçmezsen karşısındakine vurur.`,a.setAttribute(`aria-label`,`${e.card.name}: ${a.title}`);let s=t(`.use`);s.hidden=eL||n.owner!==X||!c4(Q,n),e.halo.visible=!s.hidden,s.hidden||(s.innerHTML=`<span>${TL[e.card.power.kind]}</span><b>${ij}${e.card.power.cost}</b>`,s.title=`${e.card.power.name}: ${e.card.power.text}`,s.setAttribute(`aria-label`,`${e.card.name}, ${s.title} ${e.card.power.cost} enerji`))}f3.add((e,t)=>{for(let e of sL.values()){let n=/Dalıp|Dondu/.test(e.label.querySelector(`.state`).textContent),r=Math.sin(t*(n?1:2.6)+e.phase);if(e.fig.scale.set(1-r*.006,1+r*.012,1-r*.006).multiplyScalar(pz*cw.big),e.fig.rotation.z=n?.14:0,e.halo.material.opacity=.55+.35*Math.sin(t*4),e.stand?.userData.settled){let t=TA(e.home);e.stand.position.x+=(t.x-e.stand.position.x)*.15,e.stand.position.z+=(t.z-e.stand.position.z)*.15}else e.stand?.parent===e.group&&(e.stand.position.y=(e.stand.userData.rest?.pos[1]??.5)+Math.sin(t*1.8+e.phase)*.08)}});var gz=(e,t)=>{let[n,r]=y5[(e===0?s8:0)+t];return new M(n,0,r)};function _z(){for(let e of cL.values()){let t=!!n2(Q,e.owner,e.lane);e.group.position.copy(gz(mI(e.owner),e.lane)).setY(t?0:-.3),e.group.rotation.z=t?0:.22}}function vz(e){let t=cL.get(e);t&&(cL.delete(e),t.group.removeFromParent())}var yz=(e,t)=>[...cL.values()].find(n=>{let[r,i]=gw(n.group.position.clone().setY(.6));return Math.hypot(r-e,i-t)<40});function bz(){for(let e of sL.values()){let t=e.side===1&&e.row===`back`,[n,r]=gw(e.group.position.clone().add(new M(0,.12,t?.1:.62)));e.label.style.transform=`translate(${n.toFixed(1)}px,${r.toFixed(1)}px) translate(-50%,-10px)`}}var xz=e=>e.group.position.clone().setY(1),Sz=e=>new M(0,.8,mI(e)===0?7:-7),Cz=null,wz={play:async function(e){let t=R[e.id];await mz(t,e.owner);let n=new rr;n.userData.unit=!0;let r=n8(t,mL(e.owner));r.position.y=sz,r.scale.setScalar(pz*cw.big);let i=fz(hI(e.owner));i.castShadow=i.receiveShadow=!0;let a=new I(dz,new mo({color:new F(t.color).multiplyScalar(2.2),transparent:!0,depthWrite:!1}));if(a.position.y=.03,a.visible=!1,n.add(i,r,a),t.lv>3){let e=new I(dz,new mo({color:new F(`#ff5fd0`).multiplyScalar(1.8),transparent:!0,depthWrite:!1}));e.position.y=.05,e.scale.setScalar(1.16),n.add(e)}let o=S9(mI(e.owner),e.lane,e.row),s=document.createElement(`div`);s.className=`tag`,s.style.setProperty(`--side`,xI[hI(e.owner)]),s.style.setProperty(`--c`,t.color),s.innerHTML=`<div class="stats"><span class="at">${aj}<span class="atk"></span></span><span class="hp">${oj}<b></b></span><span class="sh"></span><span class="mark" title="Nişan alındı" hidden>${cj(`serhat`)}</span></div><span class="state"></span><button type="button" class="use" hidden></button><button type="button" class="target" hidden></button>`;let c={uid:e.uid,owner:e.owner,side:mI(e.owner),lane:e.lane,row:e.row,card:t,group:n,fig:r,halo:a,home:o,label:s,hp:e.hp,shield:0,stand:null,phase:Math.random()*6};s.querySelector(`.use`).onclick=()=>{iB({t:`use`,uid:c.uid})},s.querySelector(`.target`).onclick=()=>{let e=SR?.v===c;tz(null),e||CR(c)},sL.set(e.uid,c),C9.add(n),hz(c),Y(`labels`).append(s),await B(.34,e=>{n.position.set(o.x,5*(1-e),o.z),n.rotation.y=(1-e)*4},z.in),sC(.18),G(`land`),_D(o.clone().setY(.15),ty[ny(s8,e.lane)].color,16,3),B(.35,e=>n.scale.set(1+.25*(1-e),.7+.3*e,1+.25*(1-e)),z.back),oz(c)||az(c,`koy`),await V(.2)},async exam(e){let t=sL.get(e.uid);rI(t.group),hz(t),iz(xz(t).setY(1.9),`Sınavın var!`,`crit`),cR(`Sınava çağrılan: ${t.card.name}. Rakibin sıradaki turunda 48 alıp eline döner. Yerine başka kart koyarsan kurtulur.`),await V(1.4)},async breath(){G(`stop`),nz(`Boğazını temizliyor`),cR(`${dI} sesini açıyor. Sıradaki turunda bütün kartların 2 hasar alır.`),await V(1.1)},async wall(e){nz(`Ses Duvarı`),await ak([...sL.values()].filter(t=>t.owner!==e.p))},async fail(e){let t=sL.get(e.uid);sL.delete(e.uid),nL===t&&tz(null),t.label.remove(),t.stand&&(t.stand.userData.rest?.still?nj(t,rz):dO(t)),await aI(t),t.group.removeFromParent(),sR(),cR(`${t.card.name} 48 aldı, eline döndü.`),await V(.5)},async late(){nz(`Uzatma: her tur canlar azalır`),await V(.6)},async turn(e){cI===`duo`&&await nW(e.p),rR(),nz(bI(e.p)),await V(.75)},async aim(e){G(`pick`);for(let e of sL.values())hz(e);e.target&&_D(xz(sL.get(e.target)),`#6dff86`,8,2),await V(.25)},async slide(e){let t=sL.get(e.uid),n=t.home.clone();t.lane=e.lane,t.home=S9(t.side,t.lane,t.row),G(`pick`),await B(.34,e=>{t.group.position.lerpVectors(n,t.home,e),t.group.position.y=Math.sin(e*Math.PI)*.35}),G(`land`),sC(.08),_D(t.home.clone().setY(.1),ty[ny(s8,t.lane)].color,10,2),oz(t)},async swap(e){let t=e.uids.map(e=>sL.get(e)),n=t.map(e=>e.home.clone());for(let e of t){let t=Ty(Q,e.uid);Object.assign(e,{lane:t.lane,row:t.row,home:S9(e.side,t.lane,t.row)})}G(`pick`),await B(.6,e=>t.forEach((t,r)=>{t.group.position.lerpVectors(n[r],t.home,e),t.group.position.y=Math.sin(e*Math.PI)*(r?.5:1.9)})),G(`land`),sC(.12);for(let e of t)_D(e.home.clone().setY(.1),`#5fb8ff`,12,2),hz(e);await V(.2)},async redraw(e){if(G(`shuffle`),e.seat===CI())return sR();(cI===`net`||cI===`bot`)&&(cR(`${yI(1-X)} ${e.n} kart değiştirdi.`),await V(1.2),cR(``))},async draw(e){e.seat===CI()&&sR(),e.seat===CI()&&e.burned&&cR(`Elin dolu, ${R[e.id].name} yandı.`)},async attack(e){let t=sL.get(e.uid),n=sL.get(e.target),r=n?n.group.position:new M(t.home.x,0,t.side===0?-6.6:6.6),i=t.side===0?-1:1,a=new M(r.x,0,r.z-i*(n?1.05:0)),o=t.side===0?Math.PI:0;Cz={v:t,lucky:e.lucky,at:a.clone().setY(1.2)},az(t,`vur`);let s=ok[v6(t.card.id,mL(e.by??t.owner))]??ok[sy(t.card.id)];if(s)return s({v:t,foe:n,to:r,dir:i});await B(.16,e=>{t.group.position.z=t.home.z-i*.35*e,t.fig.rotation.y=o*e,t.fig.userData.armR.rotation.x=1.1*e});let c=t.group.position.clone();await B(.17,e=>{t.group.position.lerpVectors(c,a,e),t.group.position.y=Math.sin(e*Math.PI)*.7,t.fig.userData.armR.rotation.x=1.1-2.8*e},z.in),B(.4,e=>{t.group.position.lerpVectors(a,t.home,e),t.group.position.y=Math.sin(e*Math.PI)*.5,t.fig.rotation.y=o*(1-e),t.fig.userData.armR.rotation.x=-1.7*(1-e)})},async hit(e){let t=sL.get(e.uid),n=Cz?.lucky;Cz=null,t.hp=e.hp,t.shield=e.shield,hz(t),iz(xz(t).setY(1.7),e.n?n?`Kafadan! ${e.n}`:e.n:`Kalkan`,e.n?n?`crit head`:``:`block`),G(e.n?`hit`:`shield`,e.n),n&&G(`head`),_D(xz(t),e.n?`#ffd9a0`:`#ff7ac8`,18,4),sC(.08+e.n*.03);let r=t.fig.rotation.x;B(.3,e=>t.fig.rotation.x=r-Math.sin(e*Math.PI)*.35),await V(.3)},async hero(e){let t=Cz?.lucky,n=Cz?Cz.at:Sz(e.p);Cz=null,oR(e.p,e.hp),Z&&e.p!==X&&e.hp>0&&e.hp<=Q.players[e.p].full*.4&&tW(),G(`hit`,e.n+3),t&&G(`head`),aR(),iz(n,t?`Kafadan! ${e.n}`:e.n,t?`crit head`:`crit`),_D(n,xI[hI(e.p)],30,6),sC(.3),await V(.4)},async death(e){let t=sL.get(e.uid);sL.delete(e.uid),nL===t&&tz(null),t.label.remove(),az(t,`ol`),G(`death`),_D(xz(t),xI[hI(t.owner)],34,5),t.stand&&(t.stand.userData.rest?.still?nj(t,rz):dO(t)),await B(.35,e=>{t.group.scale.setScalar(1-e||.001),t.group.rotation.y=e*5,t.group.position.y=e*.9},z.in),t.group.removeFromParent(),t.fig.traverse(e=>e.geometry?.dispose())},async mute(e){hz(sL.get(e.uid))},async kick(e){let t=sL.get(e.uid);sL.delete(e.uid),nL===t&&tz(null),t.label.remove(),t.stand&&(t.stand.userData.rest?.still?nj(t,rz):dO(t)),await lk(t),t.group.removeFromParent(),t.fig.traverse(e=>e.geometry?.dispose()),t.owner===X&&sR()},async leave(e){let t=sL.get(e.uid);sL.delete(e.uid),nL===t&&tz(null),t.label.remove(),G(`pick`),iz(xz(t),t.owner===X?`Destene döndü`:`Destesine döndü`,`block`),t.stand&&(t.stand.userData.rest?.still?nj(t,rz):dO(t));let n=t.group.position.clone(),r=n.clone().add(new M(1.6,1.4,t.side===0?3.4:-3.4));await B(.4,e=>{t.group.position.lerpVectors(n,r,e),t.group.position.y+=Math.sin(e*Math.PI)*.9,t.group.scale.setScalar(1-e||.001),t.group.rotation.y=e*4},z.in),t.group.removeFromParent(),t.fig.traverse(e=>e.geometry?.dispose())},async shield(e){let t=sL.get(e.uid);t.shield=e.shield,hz(t),G(`shield`),iz(xz(t),`Kalkan`,`block`)},async feud(e){G(`hit`),iz(xz(sL.get(e.uids[0])),e.text),sC(.25),await Promise.all(e.uids.map(e=>{let{fig:t}=sL.get(e);return B(.4,e=>t.rotation.z=Math.sin(e*19)*.12*(1-e))}))},async brawl(e){G(`punch`),iz(xz(sL.get(e.uid)),`Kavga`,`block`),await V(.25)},async bond(e){let t=e.uids.map(e=>sL.get(e)),n=t.some(e=>e.card.id===`arhan`);G(`shield`),iz(xz(t[0]),n?`Ev arkadaşları!`:`Ayrılmaz ikili!`,`heal`),await Promise.all(t.map(e=>fO(e.group.position,n?`#ffd27a`:`#ff8ab8`,.7)))},async heal(e){let t=sL.get(e.uid),n=e.hp-t.hp;t.hp=e.hp,hz(t),G(`heal`),iz(xz(t),`+${n}`,`heal`),await fO(t.group.position,`#4dffa8`,.55)},async buff(e){let t=sL.get(e.uid);t.shield=e.shield??t.shield,hz(t),G(`heal`),iz(xz(t),`+${e.n} saldırı`,`heal`),await fO(t.group.position,t.card.color,.55)},async event(e){let t=R[e.id];await mz(t,e.p),e.uid||nz(t.name),t.act===`freeze`?(await uO(),await aC(.6)):t.act===`blackout`?(G(`collapse`),await eC(.92,.12),await V(.45),eC(0,.9)):uk[t.id]?await uk[t.id](mI(e.p)===0?1:-1,sL.get(e.uid)):(G(`heal`),await V(.4))},async place(e){let t=R[e.id],n=`${e.p}-${e.lane}`;await mz(t,e.p),vz(n);let r=sA(t.id,xI[hI(e.p)]);r.userData.unit=!0,r.rotation.y=-.3,r.scale.setScalar(1.12),cL.set(n,{owner:e.p,lane:e.lane,card:t,group:r}),C9.add(r);let i=gz(mI(e.p),e.lane);r.position.set(i.x,-2,i.z);let a=oC();iC(new M(i.x+1.6*a,2.6*a,i.z+4.6*a),new M(i.x-.15,.55,i.z),.55),await V(.3),G(`land`),sC(.12);for(let n=0;n<3;n++)_D(i.clone().add(new M((n-1)*.5,.05,.4)),n%2?t.color:ty[ny(s8,e.lane)].color,14,2.4);await B(.75,e=>{r.position.y=-1.7*(1-e),r.position.x=i.x+(1-e)*Math.sin(e*60)*.02},z.out),await V(.75),await aC(.6),_z(),await V(.25)},async note(e){let t=sL.get(e.uid);rR(),G(e.good?`coin`:`fail`),iz(xz(t),e.text,e.good?`heal`:`block`),await V(.6)},async skill(e){let t=sL.get(e.uid);if(t.card.power.act===`roar`)return ik(t,[...sL.values()].filter(e=>e.side!==t.side),rz);nz(t.card.power.name),G(`cutin`);let{armL:n,armR:r}=t.fig.userData;_D(xz(t).setY(2),ty[t.card.biome].color,26,4),await B(.55,e=>{let i=Math.sin(e*Math.PI);t.group.position.y=i*.6,t.fig.rotation.y=e*Math.PI*2,n.rotation.z=-2*i,r.rotation.z=2*i}),t.fig.rotation.y=0},domain:e=>iO(sL.get(e.uid),e.lanes,rz,iR),domainEnd:e=>(iR(),aO(e.uid,e.lanes)),pulse:e=>pO(e.lanes,e.style),stand(e){let t=sL.get(e.uid),n=sL.get(e.target),r=n?n.group.position.clone():new M(t.home.x,0,t.side===0?-6.2:6.2);return e.act===`guard`?ej(t,e.mates.map(e=>sL.get(e).group.position),rz,xI[hI(t.owner)]):cO(t,r,rz,n)},async standEnd(e){let t=sL.get(e.uid);t?.stand?.userData.rest?.still?await nj(t,rz,!0):t&&dO(t)},async win(e){let t=cI===`duo`||e.p===X,n=eN(oL,rL),r=n.star(e.p);if(iW.end(e.p),hq(),rq&&(rq.sonuc=t?`kazandim`:`kaybettim`,rq.next=0,sq()),tz(null),cR(``),Z&&t&&(function(e){Z.joined=!gU().open.includes(e)&&e,Z.joined&&_U(t=>t.open.push(e))}(Z.foes[Z.at]),TP(Z,Q.players[X].hp),Z.step===`done`&&_U(e=>{e.won.push(Z.hero),(Z.tier??0)===e.top&&e.top<xP.length&&(Z.rose=++e.top)}),cU(),Z.step===`reward`))return Z.news=dH(!1,n).news,EU();Z&&lU(),await V(.35),Y(`banner`).classList.remove(`on`),document.body.classList.add(`cine`);let i=[...sL.values()];try{await wM({won:t,id:v6(r?.id??`arhan`,mL(e.p)),winners:i.filter(t=>t.owner===e.p),losers:i.filter(t=>t.owner!==e.p),edge:mI(1-e.p)?-1:1})}finally{rz(null),document.body.classList.add(`home`),G(t?`win`:`lose`),pT(`menu`),sH(t,n,r)}}};async function Tz(e){oL.push(...e);for(let t of e)try{await wz[t.t](t)}catch(e){console.error(`"${t.t}" animasyonu hata verdi`,e),rz(null),p3.world=1}aR(),Ez()}function Ez(){rR(),sR();for(let e of sL.values())hz(e);_z(),Y(`end`).disabled=eL||!EI(),Y(`end`).textContent=EI()||cI===`duo`?`Turu bitir`:Q.active===X?`Takımda`:`Rakipte`,!eL&&Tq!==Q.turn&&(Tq=Q.turn,wq=Date.now()+Cq*1e3),mq(),ER(),Sq(),!eL&&EI()&&e4(Q)&&!$.open&&eB()}function eB(){let{hand:e}=TI();yB(`redraw`,`<h1>Açılış elin</h1><p>İstemediğin kartlara dokun, yerlerine destenden yenileri gelir. Maçta bir kez yapabilirsin.</p><div class="offer"></div><button type="button" class="go">Elim iyi</button>`);let t=$.querySelector(`.go`),n=new Set;$.querySelector(`.offer`).append(...e.map((e,r)=>{let i=document.createElement(`button`);return i.type=`button`,i.className=`take`,i.setAttribute(`aria-pressed`,!1),i.setAttribute(`aria-label`,`${R[e].name}, ${R[e].cost} enerji`),i.append(nR(R[e])),i.onclick=()=>{n.delete(r)||n.add(r),i.setAttribute(`aria-pressed`,n.has(r)),t.textContent=n.size?`${n.size} kartı değiştir`:`Elim iyi`},i})),t.onclick=async()=>{bB(),await iB({t:`redraw`,picks:[...n]}),cI===`team`&&cR(`${innerWidth<innerHeight?`Telefonu yan çevirirsen tahta büyür. `:``}${rB()} Canınız ortak.`)},t.focus()}async function tB(e){if(eL)return;eL=!0,pR(null),cR(``);let t=e();Ez(),await Tz(t),await nB(),eL=!1,Ez(),aB()}async function nB(){for(;Q.winner===null&&wI(Sy(Q));)await oB()}var rB=()=>CI()<2?`Soldaki üç yol senin, sağdakiler arkadaşının.`:`Sağdaki üç yol senin, soldakiler arkadaşının.`;function iB(e){if(!eL)return pq?(pq.moves.push(e),pI?CK(e):Tj(e)):iW.move(e),yq&&(yq[e.t]=!0),tB(()=>h4(Q,e))}function aB(){if(!eL&&Q&&Q.winner===null&&uI.length){if(uI[0].t===`bot`)return SK(uI.shift().seat),wI(Sy(Q))?tB(()=>[]):(Ez(),aB());(cI===`net`||pI)&&!EI()&&tB(()=>h4(Q,uI.shift()))}}async function oB(){eL=!0,p3.speed=TR=cI===`team`?1.6:1,Ez(),await V(.4);for(let e,t=0;t<40&&(e=p4(Q));t++)await Tz(e()),await V(.35);await Tz(u4(Q)),p3.speed=TR=1}function sB(e){if(!gR){if(uR(e)&&(dR?.lane!==e.lane||dR.row!==e.row))return fR(e);iB({t:`play`,i:tL,lane:e.lane,row:e.row})}}var cB=e=>{let t=Q.board[gR.side?1-X:X][e.lane][e.row],n=t&&gR.list().includes(t);return n&&yR(t.uid),!!n};function lB(e,t){let n=null,r=-1/0;for(let i of sL.values()){let a=new M().setFromMatrixColumn(w9.matrixWorld,1).multiplyScalar(1.45*pz*cw.big).add(i.group.position),[o,s]=gw(i.group.position),c=gw(a)[1];t<s&&t>c&&Math.abs(e-o)<(s-c)*.4&&s>r&&([n,r]=[i,s])}return n}var uB=null;Y(`hand`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.card`);if(!t||eL)return;let n=+t.dataset.i;uB={i:n,el:t,x:e.clientX,y:e.clientY,was:tL===n,ghost:null}}),Y(`hand`).addEventListener(`keydown`,e=>{let t=e.target.closest(`.card`);!t||eL||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),pR(tL===+t.dataset.i?null:+t.dataset.i))}),addEventListener(`keydown`,e=>{if(e.key===`Enter`&&!yG.hidden&&document.activeElement===document.body)return e.preventDefault(),wG(!0);if(e.key===`Escape`&&(mB({type:`pointercancel`}),pR(null),tz(null)),eL||tL===null)return;let t=[`Digit1`,`Digit2`,`Digit3`,`Digit4`,`KeyQ`,`KeyW`,`KeyE`,`KeyR`].indexOf(e.code);if(t<0)return;let n={lane:t%4,row:t<4?`front`:`back`};S2(Q,X,tL,n.lane,n.row)&&sB(n)}),addEventListener(`pointermove`,e=>{if(uB&&!uB.ghost&&Math.hypot(e.clientX-uB.x,e.clientY-uB.y)>9&&!eL&&(pR(uB.i),uB.ghost=nR(R[TI().hand[uB.i]]),uB.ghost.classList.add(`ghost`),uB.el.classList.add(`drag`),document.body.append(uB.ghost)),uB?.ghost&&(uB.ghost.style.left=e.clientX+`px`,uB.ghost.style.top=e.clientY+`px`),tL!==null){if(uB?.ghost){let t=dB(e.clientY);t!==uB.ghost.classList.contains(`home`)&&(uB.ghost.classList.toggle(`home`,t),cR(t?`Bırakırsan elinde kalır.`:`Kartı yuvanın üstüne bırak.`)),vw(lR(fB(e.clientX,e.clientY)))}else vw(lR(pB(e.clientX,e.clientY)))}});var dB=e=>{let t=[...Y(`hand`).querySelectorAll(`.card:not(.sel):not(.drag)`)].map(e=>e.getBoundingClientRect().top);return e>(t.length?Math.min(...t):Y(`hand`).getBoundingClientRect().top+Y(`hand`).offsetHeight*.32)};function fB(e,t){if(dB(t))return null;let n=pB(e,t);if(!n||gR||R[TI().hand[tL]].type||uR(n))return n;let r=S9(n.p,n.lane,n.row),[i,a]=gw(r),[o]=gw(r.clone().add(new M(1.9,0,0)));return Math.hypot(e-i,(t-a)*1.35)<o-i?n:null}function pB(e,t){let n=hw(e,t);if(gR||n?.p===0&&S2(Q,X,tL,n.lane,n.row)&&!uR(n))return n;let r=lB(e,t);return r?.owner===X?{p:0,lane:r.lane,row:r.row}:n}var mB=e=>{if(!uB)return;let t=uB;if(uB=null,t.ghost?.remove(),t.el.classList.remove(`drag`),eL)return;if(!t.ghost)return pR(t.was?null:t.i);let n=e.type===`pointerup`&&fB(e.clientX,e.clientY);if(gR)return void(n?.p===gR.side&&cB(n));n&&n.p===0&&S2(Q,X,tL,n.lane,n.row)?sB(n):R[TI().hand[tL]].cost<=TI().energy&&pR(null)};addEventListener(`pointerup`,mB),addEventListener(`pointercancel`,mB),T9.domElement.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`cine`)||Y(`cutin`).classList.contains(`on`)){p3.speed=4;return}let t=tL!==null&&!eL?pB(e.clientX,e.clientY):hw(e.clientX,e.clientY);if(tL!==null&&!eL){if(gR&&t?.p===gR.side&&cB(t))return;if(t?.p===0&&S2(Q,X,tL,t.lane,t.row))return sB(t);pR(null)}let n=t?.p===0&&bR.find(e=>e.slot.lane===t.lane&&e.slot.row===t.row);if(n)return n.el.click();let r=yz(e.clientX,e.clientY);if(r)return tz(r===nL?null:r);let i=t&&Q.board[t.p===0?X:1-X][t.lane][t.row],a=lB(e.clientX,e.clientY)??(i&&sL.get(i.uid));if(SR&&a&&a.owner!==X)return iB({t:`aim`,uid:SR.v.uid,target:a.uid});let o=a&&SR?.v===a;tz(a===nL||!a?null:a),a&&!o&&nL===a&&CR(a)&&(nL=null,Y(`inspect`).hidden=!0)});var hB=0;Y(`end`).addEventListener(`pointerdown`,e=>{hB=e.pointerType===`mouse`?0:e.timeStamp}),Y(`end`).onclick=e=>{let t=hB&&e.timeStamp-hB>400;hB=0,e.detail&&Y(`end`).blur(),t||iB({t:`end`})},Y(`end`).addEventListener(`contextmenu`,e=>e.preventDefault());var gB=e=>ez(document.elementFromPoint(e.clientX,e.clientY)===Y(`end`));addEventListener(`pointermove`,gB),addEventListener(`pointerdown`,gB),addEventListener(`pointerup`,e=>{e.pointerType!==`mouse`&&ez(!1)}),addEventListener(`pointercancel`,()=>ez(!1)),Y(`end`).addEventListener(`focus`,()=>{Y(`end`).matches(`:focus-visible`)&&ez(!0)}),Y(`end`).addEventListener(`blur`,()=>ez(!1)),Y(`help`).onclick=()=>aH();var $=Y(`menu`),_B=!1;$.addEventListener(`input`,e=>{e.target.id===`ad`&&_W(e.target.value),e.target.dataset.vol&&uT(e.target.dataset.vol,+e.target.value)}),$.addEventListener(`change`,e=>{e.target.dataset.vol===`sfx`&&G(`land`)}),addEventListener(`click`,e=>{let t=e.target.closest?.(`button`);t&&G(t.id===`end`?`end`:`tap`)},!0);var vB=()=>`<div class="sound">${[[`music`,`Müzik`],[`sfx`,`Efekt`]].map(([e,t])=>`<label>${t}<input type="range" min="0" max="100" value="${ww[e]}" data-vol="${e}"></label>`).join(``)}</div>`;function yB(e,t,n=!0){document.body.append(yG),$.className=e,$.innerHTML=t,uG.hidden||$.append(uG),Q&&$.append(yG),_B=n,$.open||$.showModal(),$.scrollTop=0}function bB(){_B=!1,$.close(),document.body.append(yG)}$.addEventListener(`close`,()=>{_B?$.showModal():$.open||document.body.append(yG)}),$.addEventListener(`click`,e=>{$.classList.contains(`end`)&&$.classList.add(`now`);let t=e.target.closest(`[data-go]`)?.dataset.go;t&&cH[t]()});var xB=([e,t,n])=>`<button type="button" data-go="${e}">${cj(e)}<b>${t}</b>${n?`<span>${n}</span>`:``}</button>`,SB=(e,t)=>`<button type="button" data-go="${e}">${t}</button>`,CB=e=>`<div class="lineup" aria-hidden="true">${e.map((e,t)=>`<figure style="--c:${e.color};--i:${t};--v:${t%2?1:-1}"><img src="${xL(e.id)}" alt=""></figure>`).join(``)}</div>`,wB=[`arhan`,`emre`,`hasan`,`akif`].map(e=>R[e]),TB=(()=>{let e=T9.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return/Windows/.test(navigator.userAgent)&&/Intel(?!.*Arc)|Radeon(\(TM\))? (Vega|\d+M|Graphics)/i.test(n)})(),EB=``,eV=()=>{let e=aW.who()?.haber??[],t=e.reduce((e,t)=>e+t.miktar,0);return t?`${e.length>1?`Arkadaşların`:hV(e[0].kimden)} sana ${t} altın yolladı`:``},tV=()=>`${cj(`pals`)}<span><b>Arkadaşlar</b>${aW.who()?.anahtar?dG()&&`<small>${dG()}</small>`:`<small>Eklemek için hesap aç</small>`}</span>`,nV=()=>`<button type="button" class="me crew" data-go="pals">${tV()}</button>`,rV=()=>{try{return!aW.who()?.anahtar&&!localStorage.getItem(`hesapSoruldu`)}catch{return!1}},iV=()=>{try{localStorage.setItem(`hesapSoruldu`,`1`)}catch{}},aV=()=>{let e=aW.who(),t=e?.anahtar;return`<button type="button" class="me${t?``:` new`}" data-go="account">${t?CL(uL.icon,uL.ring):cj(`account`)}<span><b>${t?hV(e.isim):`Giriş yap`}</b><small>${t?`${b3(uL.tag)?`<i>${b3(uL.tag).name}</i>`:``}${lH}${uL.gold}`:`ya da hesap aç`}</small></span></button>`},oV=Object.entries({"arhan-kungfu":49,hasan:50,emre:49,eray:50,serhat:50,kubilay:53,ardabaz:51,samet:37,cekmen:49,akif:53,durukan:52}).map(e=>[Math.random(),e]).sort((e,t)=>e[0]-t[0]).slice(0,5).map(([,[e,t]])=>`<i style="--f:${t}%"><img src="friends/${e}.webp" alt=""><b style="-webkit-mask-image:url(friends/${e}.webp);mask-image:url(friends/${e}.webp)"></b></i>`).join(``),sV=()=>`<div class="cast" aria-hidden="true">${oV}</div><div class="say"><h1 class="logo"><img src="logo.webp" alt="Discord: The Gathering"></h1><nav>
    ${[[`play`,`Oyna`],[`sefer`,`Sefer`,uU()&&`Yarım kalan seferin var`],[`kasa`,`Envanter`,eV()||uL.boxes&&`${bL?`Yılbaşı hediyen geldi, `:``}${uL.boxes} kasan açılmayı bekliyor`]].map(xB).join(``)}</nav>
    <div class="foot">${SB(`help`,`Nasıl oynanır`)}${SB(`options`,`Ayarlar`)}</div></div>${aV()}${nV()}${rV()?`
    <div class="ask"><div role="dialog" aria-labelledby="askTitle"><h2 id="askTitle">Hesap açmak ister misin?</h2>
    <p>Kasan, kostümlerin ve destelerin kaybolmaz, telefonda da bilgisayarda da aynı olur. Arkadaş eklemek ve ranklı oynamak için de gerekiyor.</p>
    <div class="row"><button type="button" data-go="account">Hesap aç ya da gir</button>${SB(`later`,`Şimdi değil`)}</div></div></div>`:``}`;function cV(){yB(`home front`,EB=sV()),$.querySelector(`.ask button`)?.focus()}function lV(){yB(`home`,`<div class="say"><h1>Oyna</h1><nav>
    ${[[`solo`,`Bota karşı`],[`daily`,`Günün Maçı`,gH().mac?`Bugünün kasasını aldın`:t7(gH().day).text],[`pairs`,`2'ye 2`,`Arkadaşınla ya da botlarla`],[`multi`,`Arkadaşına karşı`,`Online ya da aynı ekranda`]].map(xB).join(``)}</nav>${vH()}
    <div class="row">${SB(`home`,`Geri`)}${SB(`ladder`,`Sıralama`)}</div></div>`)}var uV=()=>E9&&document.fullscreenEnabled?SB(`full`,document.fullscreenElement?`Tam ekrandan çık`:`Tam ekran`):``,dV=null;E9&&navigator.wakeLock&&setInterval(async()=>{document.hidden||!Q||Q.winner!==null?(dV?.release(),dV=null):(!dV||dV.released)&&(dV=await navigator.wakeLock.request(`screen`).catch(()=>null))},4e3),E9&&(Y(`skip`).textContent=`Hızlandırmak için dokun`);function fV(){yB(`home`,`<div class="say"><h1>Ayarlar</h1>${vB()}${TB?`<button type="button" class="tip" data-go="gpu">Oyun kasıyor mu? Hızlandır</button>`:``}<p class="fine">Oyunu dengelemek için maçların (desteler, hamleler, sonuç) adın yazılmadan kaydedilir.</p><div class="row">${uV()}${SB(`home`,`Geri`)}</div></div>`)}function pV(e=``){iG(),bV=null,yB(`home`,`<div class="say"><h1>Arkadaşına karşı</h1><p class="error" role="alert">${e}</p>${oG?``:yW()}<nav>
    ${[[`host`,`Oda kur`],[`join`,`Odaya katıl`],[`hostDraft`,`Seçmece odası`,`Desteyi ikiniz de o an kurarsınız`],[`duo`,`Aynı ekranda`,`Sırayla, tek cihazda`]].map(xB).join(``)}</nav>
    <div class="row">${SB(`play`,`Geri`)}${SB(`myDeck`,`Deste: ${hV(SV().name)}`)}</div></div>`)}var mV=e=>`<header><h1>Envanter</h1><div class="tabs">${[[`kasa`,`Kozmetik`],[`decks`,`Desteler`],[`cards`,`Kartlar`]].map(([t,n])=>`<button type="button" data-go="${t}"${t===e?` aria-current="page"`:``}>${n}</button>`).join(``)}</div>${SB(`kasaBack`,`Geri`)}</header>`,hV=e=>e.replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),gV=6;function _V(){try{let e=JSON.parse(localStorage.getItem(`desteler`));return{sel:e.sel|0,own:e.own.filter(e=>typeof e.name==`string`&&py(e.cards)).slice(0,gV)}}catch{return{sel:0,own:[]}}}var vV=_V(),yV=()=>[...cy,...vV.own],bV=null,xV=null,SV=()=>bV??yV()[vV.sel]??cy[0],CV=()=>{try{localStorage.setItem(`desteler`,JSON.stringify(vV))}catch{}},wV=null,TV=()=>bV?lM():cy[Math.floor(Math.random()*cy.length)].cards,EV=()=>pI?pI.who.map(e=>e.deck):cI===`team`?[SV().cards,TV(),TV(),TV()]:cI===`bot`?[SV().cards,TV()]:wV,eH;function tH(e,t,n,r,i=!1){eH={title:e,ok:t,done:n,back:r,can:i,draft:!1},bV=xV=null,yV()[vV.sel]||(vV.sel=0);let a=e=>`<i class="trio">${e.map(e=>e?`<img src="${xL(e,uL.on)}" alt="" style="--c:${R[e].color}">`:`<span>?</span>`).join(``)}</i>`,o=(e,t,n)=>`<label class="deck"><input type="radio" name="deck" value="${e}" ${e===vV.sel?`checked`:``}>${a(n)}<b>${hV(t)}</b></label>`;yB(`cards decks${t?``:` inv`}`,`${t?`<header><h1>${e}</h1><div class="row">${SB(`deckBack`,`Geri`)}</div></header>`:mV(`decks`)}
    <div class="choose"><div class="list"><div role="radiogroup" aria-label="Desteler">${yV().map((e,t)=>o(t,e.name,e.cards.slice(0,3))).join(``)}${i?o(-1,`Seçmece`,[``,``,``]):``}</div>${SB(`deckNew`,`Yeni deste`)}</div><section class="stage" aria-live="polite"></section></div>`);let s=()=>{let e=SV(),n=vV.sel>=cy.length,r=vV.own.length>=gV,i=$.querySelector(`.stage`),a=e.cards.toSorted((e,t)=>!!R[e].type-!!R[t].type||R[e].cost-R[t].cost),o=a.filter(e=>!R[e].type).length;i.innerHTML=`<div class="about"><h2>${eH.draft?`Seçmece`:hV(e.name)}</h2><p>${eH.draft?`Hazır deste yok: önüne üç kart gelir, birini alırsın. 10 seçimde desten hazır.`:`${e.text??`Kendi desten.`} ${o} arkadaş, ${a.length-o} destek; her birinden ikişer tane.`}</p></div>
      <div class="row">${t?SB(`deckDone`,t):``}${eH.draft?``:SB(`deckEdit`,n?`Düzenle`:`Kopyala ve değiştir`)}</div><div class="spread"></div>`;let s=i.querySelector(`[data-go=deckEdit]`);s&&(s.disabled=!n&&r),$.querySelector(`[data-go=deckNew]`).disabled=r,i.querySelector(`.spread`).append(...eH.draft?Array.from({length:10},()=>Object.assign(document.createElement(`span`),{className:`slot`,textContent:`?`})):a.map((e,t)=>{let n=Object.assign(document.createElement(`button`),{type:`button`,className:`mini`});return n.append(nR(R[e],`div`)),n.style.setProperty(`--i`,t),n.onclick=()=>nH(e,n),n}))};s();let c=$.querySelector(`.deck:has(:checked)`),l=c.closest(`.list`);l.scrollLeft=c.offsetLeft-l.offsetLeft-(l.clientWidth-c.offsetWidth)/2,$.querySelector(`.list`).onchange=e=>{eH.draft=+e.target.value<0,eH.draft||(vV.sel=+e.target.value,CV()),G(`pick`),s()}}function nH(e,t){let n=Object.assign(document.createElement(`button`),{type:`button`,className:`zoom`});n.setAttribute(`aria-label`,`${R[e].name}, kapat`),n.append(nR(R[e],`div`)),n.onclick=()=>{n.remove(),t.focus({preventScroll:!0})},n.onkeydown=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),n.click())},$.append(n),n.focus(),G(`pick`)}function rH(e,t){let n=[];bV=null;let r=()=>{yB(`cards decks draft`,`<header><h1>Seçmece</h1><output aria-live="polite">${n.length+1}/10</output><div class="row">${SB(``,`Vazgeç`)}</div></header>
      <p>Birini al. Destene ikişer tane girer.</p><div class="offer"></div><i class="faces">${Array.from({length:10},(e,t)=>n[t]?`<img src="${xL(n[t])}" alt="${hV(R[n[t]].name)}" style="--c:${R[n[t]].color}">`:`<span></span>`).join(``)}</i>`),$.querySelector(`.row button`).onclick=t;let i=cM(n).map(t=>{let i=Object.assign(document.createElement(`button`),{type:`button`,className:`take`});return i.append(nR(R[t])),i.onclick=()=>{if(n.push(t),G(`pick`),n.length<10)return r();bV={name:`Seçmece`,cards:n},e()},i});$.querySelector(`.offer`).append(...i),i[0].focus({focusVisible:!1})};r()}function iH(e,t){let n=new Set(t.cards),r=vV.own[e];yB(`cards build`,`<header><input class="name" aria-label="Destenin adı" maxlength="22" value="${hV(t.name)}"><output></output>
    <div class="row">${SB(``,`Kaydet`)}${r?SB(``,`Sil`):``}${SB(``,`Vazgeç`)}</div></header><p>10 kart seç. Desteye her birinden iki tane girer, deste bitince kullandıkların yeniden karılır.</p><div class="grid"></div>`);let[i,...a]=$.querySelectorAll(`.row button`),o=$.querySelector(`.grid`),s=$.querySelector(`.name`),c=e=>{let t=document.createElement(`label`);return t.className=`pick`,t.innerHTML=`<input type="checkbox" value="${e.id}" aria-label="${hV(e.name)}" ${n.has(e.id)?`checked`:``}>`,t.append(nR(e)),t};o.append(...ay.map(c),Object.assign(document.createElement(`h2`),{textContent:`Destek kartları`}),...oy.map(c));let l=()=>{let e=n.size,t=[...n].reduce((e,t)=>e+R[t].cost,0)/(e||1);$.querySelector(`output`).textContent=`${e}/10 kart, ortalama ${t.toFixed(1).replace(`.`,`,`)} enerji`,i.disabled=e!==10;for(let t of o.querySelectorAll(`input`))t.disabled=e===10&&!t.checked};o.onchange=e=>{n[e.target.checked?`add`:`delete`](e.target.value),G(`pick`),l()};let u=()=>{CV(),tH(eH.title,eH.ok,eH.done,eH.back,eH.can)};i.onclick=()=>{vV.own[e]={name:s.value.trim()||`Adsız deste`,cards:[...n]},vV.sel=cy.length+e,u()},a.at(-1).onclick=u,r&&(a[0].onclick=()=>{if(a[0].textContent===`Sil`)return void(a[0].textContent=`Emin misin?`);vV.own.splice(e,1),vV.sel=0,u()}),l()}function aH(){yB(`split`,`<div class="say"><h1>Nasıl oynanır</h1><p>${cI===`team`?`${rB()} ${Q.maxHp} canınız ortak, eliniz ve enerjiniz ayrı.`:Z?`Rakibin canını bitiren kavgayı kazanır, kalan canın sonraki kavgaya taşınır.`:`${Q&&xV?`<b>${xV.name}:</b> ${xV.text} `:``}Rakibin ${Q?.players[0].full??25} canını bitiren kazanır.`} Destendeki her karttan ikişer tane var.</p><p class="key"><span>${ij}Enerji, kartın bedeli</span><span>${aj}Saldırı</span><span>${oj}Can</span></p><ul>
    <li><b>Kart koy.</b> Her koridorda bir ön, bir arka yuvan var. Kart kendi biyomunda +1 saldırı alır; ${cI===`team`?`Kızıl Orman her karta tur başı 1 can, Kül Vadisi +1 saldırı verir; `:``}üstüne alan açılırsa bu bonus kapanır. Duran kartının üstüne yenisini de koyabilirsin, eskisi destene döner.</li>
    <li><b>Alan aç, ruh çağır.</b> Alan koridoru ya da bütün haritayı ele geçirir. Ruh durduğu sürece +2 saldırı verir. Her kart yeteneğini tahtada bir kez kullanır.</li>
    <li><b>Kaydır.</b> Turda bir kez, 1 enerjiye tahtadaki kartını yandaki boş yuvaya geçir: karta dokun, parlayan yuvayı seç. Kayan kart o tur vurmaz.</li>
    <li><b>Destek ver.</b> Olay kartı bir kez işler; Yer Değiştir'i seçince iki rakip karta, Kanaldan At'ta bir rakip karta, Nitro Hediyesi'nde kendi kartına dokun. Mekân bir yola kurulup kalır, üstünde rakibin alanı varken çalışmaz.</li>
    <li><b>Turu bitir.</b> Kartların kendiliğinden vurur, konduğu tur vurmaz; ön cephe tam, arka cephe yarım güçle. Koridor boşsa hasarı rakip yer. Düğmenin üstünde dur ya da basılı tut, kimin kime vuracağını gör.</li>
    <li><b>Nişan al.</b> Serhat öndeyken hedefini sen seçersin: yeşil düğmeye bas.</li>
    <li><b>Alanı kır.</b> Açan kartı yok et ya da üstüne kendi alanını aç; en son açılan kazanır.</li></ul>
    ${vB()}<div class="row">${Q?SB(`back`,`Oyuna dön`)+SB(`quit`,rq&&Q.winner===null?`Pes et`:`Maçı bırak`):SB(`back`,`Geri`)}</div></div>${CB(wB)}`,!Q)}var oH=e=>`<h1 aria-label="${e}">${[...e].map((e,t)=>`<span aria-hidden="true" style="--i:${t}">${e===` `?`&nbsp;`:e}</span>`).join(``)}</h1>`;function sH(e,t,n){let r=dH(e,t,e&&Z?100:void 0);if(oW(),$.open&&_B)return;let i=Q.winner,[a,o]=cI===`duo`?[0,1]:[X,1-X],s=n&&R[n.id],c=Z,l=(e,t)=>`<tr><td>${t(a)}</td><th scope="row">${e}</th><td>${t(o)}</td></tr>`;yB(`end ${e?`won`:`lost`}`,`<div class="say">${oH(cI===`duo`?`${yI(i)} kazandı`:cI===`team`?e?`Kazandınız`:`Kaybettiniz`:e?c?`Sefer senin`:`Kazandın`:`Kaybettin`)}
    ${c?`<p class="trip">${e?`${dI} devrildi. ${mP} kavganın hepsini kazandın.${c.joined?` ${R[c.joined].name} aranıza katıldı.`:``}`:`${c.at?`${c.at} kavga kazandın, `:``}${dI} seni durdurdu.`}</p>`:``}
    ${cI===`net`?lq(rq):``}
    ${s?`<div class="star" style="--c:${s.color}"><img src="${xL(s.id,mL(i))}" alt=""><p><span>${e?`Maçın yıldızı`:cI===`team`?`Sizi bitiren`:`Seni bitiren`}</span><b>${T3(sy(s.id),mL(i)[sy(s.id)])?.name??s.name}</b><span>${n.dmg} hasar verdi${n.down?`, ${n.down} kart devirdi`:``}</span></p></div>`:``}
    <table><thead><tr><th scope="col"></th><td>${Cy(Q)}. turda bitti</td><th scope="col"></th></tr></thead><tbody>${l(`Verilen hasar`,e=>t.dmg[e])}${l(`Devrilen rakip`,e=>t.down[e])}${l(`Kalan can`,e=>Math.max(0,Q.players[e].hp))}</tbody></table>
    ${xH(r)}${yH(r.news)}
    <div class="row">${SB(`again`,c?`Yeni sefer`:pI&&!pI.solo?`Odaya dön`:`Yeniden oyna`)}${uL.boxes?SB(`kasa`,`Kasayı aç`):``}${SB(`quit`,`Ana menü`)}</div></div>`),$.querySelectorAll(`thead th`).forEach((e,t)=>{e.textContent=yI([a,o][t])}),V(m3?0:1.1).then(TM)}var cH={solo:()=>tH(`Desteni seç`,`Kapış`,()=>eJ(`bot`),lV,!0),daily:()=>{let e=t7(gH().day);tH(e.name,`Kapış`,()=>{xV=e,eJ(`bot`)},lV,!0)},sefer:()=>vU(),kasa:()=>tU(),etiket:()=>eU(),avatar:()=>EH(),kasaOpen:()=>sU(),kasaBuy:()=>{gL(h6)&&G(`coin`),sU()},kasaBack:()=>Q?cH.quit():cV(),seferOn:()=>{Z=uU(),bU()},full:async()=>{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),fV()},pairs:()=>dK(),team:()=>tH(`Desteni seç`,`Kapış`,()=>uK({name:SV().name,cards:SV().cards,drafted:!!bV}),dK,!0),teamHost:()=>tH(`Desteni seç`,`Odayı kur`,()=>uK({room:pj(!0),host:!0}),dK),hallDeck:()=>tH(`Desten`,`Tamam`,yK,yK),hallStart:()=>bK(),duo:()=>tH(`1. oyuncu, desteni seç`,`Devam`,()=>{let e=SV().cards;tH(`2. oyuncu, desteni seç`,`Kapış`,()=>{wV=[e,SV().cards],eJ(`duo`)},()=>cH.duo(),!0)},pV,!0),decks:()=>tH(`Desteler`,``,cV,cV),joinDeck:()=>{let e=Y(`code`).value,t=()=>tG(e);tH(`Desten`,`Tamam`,t,t)},myDeck:()=>tH(`Desten`,`Tamam`,pV,pV),deckDone:()=>{let e=eH;e.draft?rH(e.done,()=>tH(e.title,e.ok,e.done,e.back,e.can)):e.done()},deckBack:()=>eH.back(),deckNew:()=>iH(vV.own.length,{name:`${vV.own.length+1}. destem`,cards:[]}),deckEdit:()=>{let e=vV.sel-cy.length;e<0?iH(vV.own.length,{name:`${SV().name} 2`,cards:SV().cards}):iH(e,SV())},multi:()=>pV(),home:cV,play:lV,options:fV,join:tG,cards:function(){yB(`cards inv`,`${mV(`cards`)}<div class="grid"></div>`),$.querySelector(`.grid`).append(...ay.map(e=>nR(e)),Object.assign(document.createElement(`h2`),{textContent:`Destek kartları`}),...oy.map(e=>nR(e)))},later:()=>{iV(),cV()},account:()=>uW(),accountLeave:()=>dW(),accountErase:()=>fW(),accountReset:()=>pW(),host:()=>EW(!1),pals:()=>aW.who()?.anahtar?vG():uW(),hostDraft:()=>EW(!0),help:aH,gpu:function(){yB(`split`,`<div class="say"><h1>Oyun kasıyor mu?</h1><p>Tarayıcın oyunu işlemcinin içindeki zayıf ekran kartıyla çalıştırıyor. Bilgisayarında NVIDIA ya da AMD kartı da varsa oyunu ona geçirebilirsin.</p><ul>
    <li><b>Grafik ayarını aç.</b> Windows'ta Ayarlar, Sistem, Ekran, Grafik.</li>
    <li><b>Tarayıcını seç.</b> Listede yoksa "Masaüstü uygulaması ekle" ile bul.</li>
    <li><b>Yüksek performans yap.</b> Seçenekler'e bas, bunu işaretle, kaydet.</li>
    <li><b>Tarayıcıyı kapatıp aç.</b> Bütün pencereleri kapat, sonra oyuna dön.</li></ul>
    <p>Tek ekran kartın varsa bu ayar bir şey değiştirmez.</p><div class="row">${SB(`options`,`Geri`)}</div></div>${CB(wB)}`)},back:()=>Q?bB():cV(),again:()=>{if(cI===`net`)return oK(!0);if(pI&&!pI.solo)return document.body.classList.add(`home`),lK.host?(lK.who[lK.seat].here=!0,hK(),_K()):(Tj({t:`here`}),hK()),void 0;if(pI=null,Z)return vU();let e=()=>{bB(),tJ()};bV&&cI!==`duo`?rH(e,()=>cH.quit()):e()},ladder:()=>dq(),ladderAll:()=>fq(),quit:()=>{rq&&!rq.over&&!rq.gone&&Q?.winner===null&&aW.match(rq.id,`kaybettim`).catch(()=>{}),iW.end(null,X),hq(),iG(),location.reload()}},lH=`<svg class="ic coin" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.500a10.500 10.500 0 1 0 0 21 10.500 10.500 0 0 0 0-21zm0 3.500l6 3.500v7L12 19l-6-3.500v-7z"/></svg>`,uH=(e,t)=>C3[T3(e,t).tier],dH=(e,t,n=e?50:25)=>{let r=cI!==`duo`&&o7(oL,t,X,{won:Q.winner===X,sefer:!!Z}),i=r?_H(e=>function(e,t){return i7(e.day).filter((n,r)=>{let i=e.n[r];return e.n[r]=Math.min(n.n,i+n.count(t)),i<n.n&&e.n[r]===n.n})}(e,r)):[],a=r?hH(e=>S3(e,r.cards)):[],o=xV&&e&&_H(e=>!e.mac&&(e.mac=!0)),s=e&&Z?.rose,c=[...s?[`Sefer’in ${s}. kademesi açıldı, 1 kasa kazandın.`]:[],...o?[`Günün Maçı senin: 1 kasa kazandın.`]:[],...i.map(e=>`Görev tamam: ${e.text}`),...a.length?[`Yeni etiket: ${a.map(e=>`“${e.name}”`).join(`, `)}. ${a.reduce((e,t)=>e+t.gold,0)} altın kazandın, etiketi Envanter’de takabilirsin.`]:[]],l=fH(),u=SN(l.xp);r&&(l.xp+=e?100:40);let d=r?e?25:10:0,f=gL(e=>{let t=e.fill,f=n+i.length*40;return e.gold+=a.reduce((e,t)=>e+t.gold,d),e.boxes+=!!o+!!s,{gold:d,from:t,add:f,n:u6(e,f),news:[...c,...CN(l,e).news],level:r&&[u,SN(l.xp)]}});try{localStorage.setItem(`seviye`,JSON.stringify(l))}catch{}return f},fH=()=>{try{return xN(JSON.parse(localStorage.getItem(`seviye`)))}catch{return xN(null)}},pH=(e,t)=>bH(e.n===t.n?e.at/e.need*100:0,t.at/t.need*100,`Seviye`),mH=()=>{try{return x3(JSON.parse(localStorage.getItem(`ustalik`)),ay.map(e=>e.id))}catch{return{}}};function hH(e){let t=mH(),n=e(t);try{localStorage.setItem(`ustalik`,JSON.stringify(t))}catch{}return n}var gH=()=>{try{return a7(JSON.parse(localStorage.getItem(`gorevler`)))}catch{return a7(null)}};function _H(e){let t=gH(),n=e(t);try{localStorage.setItem(`gorevler`,JSON.stringify(t))}catch{}return n}var vH=()=>{let{day:e,n:t}=gH();return`<section class="quests"><h2>Bugünün görevleri</h2><ul>${i7(e).map((e,n)=>`<li class="${t[n]===e.n?`ok`:``}"><span>${e.text}</span><b>${t[n]===e.n?`Tamam`:`${t[n]}/${e.n}`}</b></li>`).join(``)}</ul><p>Biten görev kasayı %40 doldurur.</p></section>`},yH=e=>e?.length?`<p class="quest">${e.join(`<br>`)}</p>`:``,bH=(e,t,n=`Kasa`)=>`<div class="meter" role="progressbar" aria-label="${n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(t)}"><i style="--from:${e/100};--to:${t/100}"></i></div>`,xH=({gold:e,from:t,add:n,n:r,level:i})=>`<div class="paid">${e?`<b class="gain">${lH}+${e}</b>`:``}<div><b>${r?`Kasa doldu`:`Kasa %${t+n}`}</b>${bH(t,r?100:t+n)}</div>${i?`<div><b>Seviye ${i[1].n}</b>${pH(...i)}</div>`:``}</div>`,SH=(e,t)=>uL.boxes?SB(`kasaOpen`,e):`<button type="button" class="price" data-go="kasaBuy"${uL.gold<250?` disabled`:``}>${lH}250 ${t}</button>`,CH=0,wH=e=>{let t=mH(),n=Object.keys(v3).length*_3.length;return`<div class="racks">${[[`kasa`,`Kostümler`,Object.values(uL.own).flat().length,E3.length],[`etiket`,`Etiketler`,Object.keys(v3).reduce((e,n)=>e+y3(t[n]??0),0),n],[`avatar`,`Avatar`,Object.keys(v3).length+2*TH().length+a6.filter(e=>SN(fH().xp).n>=e.at).length,Object.keys(v3).length+2*i6.length+a6.length]].map(([t,n,r,i])=>`<button type="button" data-go="${t}"${t===e?` aria-current="page"`:``}>${n} <span>${r}/${i}</span></button>`).join(``)}</div>`},TH=()=>i6.filter(e=>n6(uL,...e.split(`-`)));function EH(){let{n:e}=SN(fH().xp),t=TH(),n=b3(uL.tag),r=(e,t,n,r,i)=>`<button type="button" class="pick" data-${e}="${t}"${r?` aria-pressed="${uL[e]===t}"`:` disabled`}>${i}<b>${n}</b></button>`,i=(e,n)=>i6.map(i=>r(e,i,SL(i).name,t.includes(i),n(i))).join(``);yB(`cards inv`,`${mV(`kasa`)}${wH(`avatar`)}
    <div class="faceside"><div class="you">${CL(uL.icon,uL.ring)}<div><b>${hV(aW.who()?.isim||gW||`Sen`)}</b>${n?wL(n):``}</div></div>
    <p class="how">Efsanevi kostüm, kendi ikonunu ve çerçevesini de getirir. Öbür çerçeveler seviyeyle açılır, şu an ${e}. seviyedesin.</p></div>
    <h2>İkonlar</h2><div class="picks">${Object.keys(v3).map(e=>r(`icon`,e,R[e].name,!0,CL(e,`yok`))).join(``)}${i(`icon`,e=>CL(e,`yok`))}</div>
    <h2>Çerçeveler</h2><div class="picks">${a6.map((t,n)=>r(`ring`,`${n}`,e>=t.at?t.name:`${t.at}. seviye`,e>=t.at,CL(``,n))).join(``)}${i(`ring`,e=>CL(``,e))}</div>`);for(let e of[`icon`,`ring`])$.querySelectorAll(`button[data-${e}]`).forEach(t=>{t.onclick=()=>{let n=t.dataset[e],r=$.scrollTop;gL(t=>{t[e]=e===`icon`&&t.icon===n?``:n}),G(`pick`),EH(),$.scrollTop=r,$.querySelector(`button[data-${e}="${n}"]`).focus({focusVisible:!1,preventScroll:!0})}})}function eU(){let e=mH(),t=Object.keys(v3).flatMap(t=>_3.map((n,r)=>({...b3(`${t}:${r}`),full:Math.min(100,Math.floor((e[t]??0)/n.at*100))}))).sort((e,t)=>t.full-e.full);yB(`cards inv`,`${mV(`kasa`)}${wH(`etiket`)}
    <p class="how">Taktığın etiket maçta can barının altında durur. Bir arkadaşın kartıyla oynadıkça onun etiketleri açılır; açılınca sırayla ${_3.map(e=>e.gold).join(`, `)} altın verir.</p>
    <div class="labels">${t.map(e=>e.full===100?wL(e,`button`,` type="button" data-tag="${e.id}:${e.i}" aria-pressed="${uL.tag===`${e.id}:${e.i}`}"`,`<small>${R[e.id].name}</small>`):wL(e,`div`,``,`<small>${R[e.id].name}${e.full?`, %${e.full}`:``}</small>`)).join(``)}</div>`);let n=$.querySelectorAll(`[data-tag]`);n.forEach(e=>{e.onclick=()=>{gL(t=>{t.tag=t.tag===e.dataset.tag?``:e.dataset.tag}),G(`pick`),n.forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.tag===uL.tag))}})}function tU(){aW.seen(),yB(`cards kasa inv`,`${mV(`kasa`)}${wH(`kasa`)}
    <section class="vault"><img class="box" src="kasa/kapali.webp" alt=""><div><h2>${uL.boxes?`${uL.boxes} kasan var`:`Kasa %${uL.fill}`}</h2>${uL.boxes?``:`${bH(uL.fill,uL.fill)}<p>Kazanınca %50, kaybedince %25 dolar.</p>`}</div>
      ${SH(`Kasayı aç`,`altına kasa aç`)}<b class="gold">${lH}${uL.gold} altın</b></section>
    <div class="shelf">${ay.filter(e=>w3[e.id]).map(e=>{let t=Object.keys(w3[e.id]),n=t.filter(t=>n6(uL,e.id,t)).length,r=uL.on[e.id];return`<button type="button" class="thumb" data-id="${e.id}" style="--t:${r?uH(e.id,r).color:`var(--gold)`}" aria-label="${e.name}, ${t.length} kostümden ${n} tanesi sende"><img src="${xL(e.id,uL.on)}" alt="" loading="lazy"><b>${e.name}</b><span>${n}/${t.length}</span></button>`}).join(``)}</div>
    <details class="odds"><summary>Kasadan ne çıkar?</summary><table><thead><tr><th scope="col">Kostüm</th><th scope="col">İhtimal</th><th scope="col">Aynısı çıkarsa</th></tr></thead><tbody>${d6.map(e=>`<tr style="--t:${e.color}"><th scope="row">${e.name}</th><td>%${Math.round(e.odds/f6*100)}</td><td>${lH}${e.gold}</td></tr>`).join(``)}</tbody></table>
      <p>Kasadan bir kostüm çıkar. ${[...m6].reverse().map(([e,t])=>`%${t} ihtimalle ${e}`).join(`, `)} tane birden çıkar. Kostümler yalnız süstür, kartın gücünü değiştirmez.</p></details>`),$.scrollTop=CH,CH=0,$.querySelectorAll(`.thumb`).forEach(e=>{e.onclick=()=>{CH=$.scrollTop,nU(e.dataset.id)}})}function nU(e,t=uL.on[e]??``){let n=t=>!t||n6(uL,e,t),r=(uL.on[e]??``)===t,i=t&&uH(e,t),a=n(t)?0:Math.max(0,i.price-uL.gold),o=t=>t?T3(e,t).name:R[e].name;yB(`loot look`,`<div class="offer"></div><div class="pickside"><h1>${o(t)}</h1><div class="looks">${[``,...Object.keys(w3[e])].map(r=>`<button type="button" class="thumb${n(r)?``:` no`}" data-l="${r}" style="--t:${r?uH(e,r).color:`var(--gold)`}" aria-pressed="${r===t}" aria-label="${o(r)}${r?`, ${uH(e,r).name}`:``}${n(r)?``:`, sende yok`}" title="${o(r)}"><img src="${xL(e,{[e]:r})}" alt=""></button>`).join(``)}</div>
    ${n(t)?``:`<p>Sende ${uL.gold} altın var${a?`, ${a} daha lazım`:``}.</p>`}
    <div class="row"><button type="button" class="do"${r||a?` disabled`:``}>${r?`Takılı`:n(t)?`Tak`:`Satın al, ${i.price} altın`}</button>${SB(`kasa`,`Geri`)}</div></div>`),$.querySelector(`.offer`).append(rU(e,t)),$.querySelectorAll(`.thumb`).forEach(t=>{t.onclick=()=>{nU(e,t.dataset.l),$.querySelector(`[data-l="${t.dataset.l}"]`).focus({focusVisible:!1})}}),$.querySelector(`.do`).onclick=()=>{let r=n(t);gL(n=>{(r||function(e,t,n){let{price:r}=C3[T3(t,n).tier];return e.gold<r||n6(e,t,n)?!1:(e.gold-=r,(e.own[t]??=[]).push(n),!0)}(n,e,t))&&_6(n,e,t)}),G(r?`pick`:`coin`),nU(e,t)}}function rU(e,t,n=``){let r=Object.assign(document.createElement(`div`),{className:`prize`});return t&&r.style.setProperty(`--t`,uH(e,t).color),r.append(nR(R[e],`div`,{[e]:t})),r.insertAdjacentHTML(`beforeend`,`<b>${t?uH(e,t).name:`Asıl kart`}</b>${n?`<span>${n}</span>`:``}`),r}var iU=64,aU=58,oU=3;async function sU(){let e=gL(e=>g6(e));if(bL=!1,!e)return tU();let t=({id:e,look:t})=>`<i style="--c:${R[e].color};--t:${uH(e,t).color}"><img src="${xL(e,{[e]:t})}" alt=""><span>${T3(e,t).name}</span></i>`;yB(`opening`,`<img class="box" src="kasa/kapali.webp" alt=""><img class="box lit" src="kasa/acik.webp" alt=""><h1>${e.length>1?`${e.length} kostüm birden!`:``}</h1>
    <div class="reels" style="--n:${e.length}">${e.map(e=>`<div class="reel"><div>${Array.from({length:iU},(n,r)=>t(r===aU?e:p6())).join(``)}</div></div>`).join(``)}</div>`);let n=$.firstElementChild,r=()=>n.isConnected,i,a=!1,o=new Promise(e=>{i=e});$.onclick=()=>i(!0);let s=Promise.all([...$.querySelectorAll(`.reel img`)].map(e=>e.decode().catch(()=>{})));if(G(`charge`),await Promise.race([Promise.all([V(m3?0:1.1),Promise.race([s,V(3)])]),o]),!r()||($.classList.add(`burst`),G(`boom`),await Promise.race([V(m3?0:.75),o]),!r())||($.classList.add(`spin`),$.onclick=()=>{a=!0},m3||await Promise.all([...$.querySelectorAll(`.reel`)].map(async(t,n)=>{let i=t.firstElementChild,o=i.children[1].offsetLeft-i.children[0].offsetLeft,s=i.children[0].offsetWidth,c=aU*o+s*(.2+Math.random()*.6)-t.clientWidth/2,l=T3(e[n].id,e[n].look).tier,u=8+n*.9,d=1-(oU+n*.5)/u,f=-1,p=0;await new Promise(e=>B(u,n=>{a&&!p&&n<d&&(p=d-n);let s=Math.min(1,n+p),l=c*(1-(1-s)**3),u=Math.floor((l+t.clientWidth/2)/o);i.style.transform=`translateX(${-l}px)`,u!==f&&r()&&(f=u,G(`reel`)),s===1&&e()},e=>e)),r()&&(i.children[aU].classList.add(`hit`),G(l>1?`win`:`coin`),await V(.8))})),$.onclick=null,!r()))return;let c=e.length===1&&e[0];yB(`loot fresh`,`<h1>${c?c.old?`Bu sende vardı`:T3(c.id,c.look).name:`Kasadan çıkanlar`}</h1><div class="offer"></div>
    <div class="row">${uL.boxes||uL.gold>=250?SH(`Bir kasa daha aç`,`altına bir daha aç`):``}${SB(`kasa`,`Envantere git`)}</div>`),$.querySelector(`.offer`).append(...e.map(e=>{let t=rU(e.id,e.look,e.old?`Sende vardı, +${uH(e.id,e.look).gold} altın`:``);if(e.old)return t;let n=Object.assign(document.createElement(`button`),{type:`button`,className:`put`,textContent:`Tak`});return n.onclick=()=>{gL(t=>_6(t,e.id,e.look)),G(`pick`),n.textContent=`Takıldı`,n.disabled=!0},t.append(n),t}))}var cU=()=>{try{localStorage.setItem(`sefer`,JSON.stringify(Z))}catch{}},lU=()=>{try{localStorage.removeItem(`sefer`)}catch{}};function uU(){try{let e=JSON.parse(localStorage.getItem(`sefer`));return dF(e)?e:null}catch{return null}}var dU=e=>`<i class="faces">${e.map(e=>`<img src="${xL(e,uL.on)}" alt="${R[e].name}" title="${R[e].name}${eP(e)>1?`, ${EL(e)}`:``}" ${eP(e)>1?`data-lv="${eP(e)}"`:``} style="--c:${R[e].color}">`).join(``)}</i>`,fU=e=>`<ol class="trail" aria-label="Rakipler">${e.foes.map((t,n)=>`<li class="${n<e.at?`done`:n===e.at?`now`:``}" style="--c:${R[t].color}"><img src="${xL(t)}" alt=""><span>${n>e.at&&n<mP-1?`?`:R[t].name}</span></li>`).join(``)}</ol>`,pU=e=>`<div class="bag"><b class="hp">${oj}${e.hp}/${e.full}</b>${e.tier?`<b>${e.tier}. kademe</b>`:``}${dU(e.deck)}</div>`;function mU(e){$.querySelector(`.offer`).append(...e.map(({el:e,text:t,go:n,big:r})=>{let i=Object.assign(document.createElement(`button`),{type:`button`,className:r?`take evo`:`take`});return i.append(e,Object.assign(document.createElement(`span`),{className:`why`,textContent:t})),i.onclick=()=>{G(`pick`),n()},i}))}var hU=(e,{name:t,text:n})=>{let r=Object.assign(document.createElement(`div`),{className:`tile`});return r.innerHTML=`${cj(e)}<b>${t}</b><p>${n}</p>`,r};function gU(){let e=null;try{e=JSON.parse(localStorage.getItem(`seferler`))}catch{}let t=e=>Array.isArray(e)?e.filter(e=>Object.hasOwn(sP,e)):[],n=[...new Set(t(e?.won))];return{open:[...new Set([...cP,...t(e?.open)])],won:n,top:Math.min(xP.length,Math.max(+(n.length>0),Number.isInteger(e?.top)?e.top:0))}}function _U(e){let t=gU();e(t);try{localStorage.setItem(`seferler`,JSON.stringify(t))}catch{}}function vU(){let e=uU(),t=gU();Z=null,sI(),yB(`sefer pick`,`<h1>Sefer</h1><p>Bir arkadaşını seç, küçük destesiyle yola çık. ${mP} rakip var, sonuncusu patron. Yendiğin arkadaşın kilidi açılır.</p>
    ${e?`<div class="row">${SB(`seferOn`,`Devam et: ${R[e.hero].name}, ${e.at+1}. kavga`)}</div>`:``}
    <div class="heroes">${Object.keys(sP).map(e=>{let n=t.open.includes(e);return`<button type="button" data-hero="${e}" ${n?``:`disabled title="Seferde yenersen açılır"`} style="--c:${R[e].color}"><img src="${xL(e,n?uL.on:void 0)}" alt=""><b>${R[e].name}</b>${t.won.includes(e)?`<span>Seferi bitirdi</span>`:``}</button>`}).join(``)}</div>
    <div class="row">${SB(Q?`quit`:`home`,`Geri`)}</div>`),$.querySelectorAll(`[data-hero]`).forEach(e=>{e.onclick=()=>{G(`pick`),yU(e.dataset.hero)}})}function yU(e){let t=Object.values(TN).filter(t=>t.pair.includes(e)).map(t=>R[t.pair.find(t=>t!==e)].name),{top:n}=gU(),r=n;yB(`sefer`,`<h1>${R[e].name} ile sefer</h1><div class="offer"></div><p>Yanında: ${sP[e].slice(1).map(e=>R[e].name).join(`, `)}.${gP[e]?` ${hP[gP[e]].name} ile başlar: ${hP[gP[e]].text.replace(/^./,e=>e.toLocaleLowerCase(`tr`))}`:``}${t.length?` ${t.join(`, `)} ile kimyası var: ikisi de 3. seviye olursa evrilirler.`:``}</p>
    ${n?`<div class="step" role="group" aria-label="Zorluk"><button type="button" data-d="-1" aria-label="Kolaylaştır">−</button><output aria-live="polite"></output><button type="button" data-d="1" aria-label="Zorlaştır">+</button></div>`:``}
    <div class="row"><button type="button" class="go">Yola çık</button>${SB(`sefer`,`Geri`)}</div>`),$.querySelector(`.offer`).append(nR(R[e]));let i=()=>{$.querySelector(`.step output`).innerHTML=`<b>${r?`${r}. kademe`:`Normal zorluk`}</b><span>${r?xP.slice(0,r).join(` `):`Ek kural yok.`}</span>`,$.querySelectorAll(`[data-d]`).forEach(e=>e.disabled=r+ +e.dataset.d<0||r+ +e.dataset.d>n)};$.querySelectorAll(`[data-d]`).forEach(e=>{e.onclick=()=>{r+=+e.dataset.d,G(`pick`),i()}}),n&&i(),$.querySelector(`.go`).onclick=()=>{G(`pick`),Z=SP(e,void 0,r),cU(),bU()}}function bU(){({fight:TU,reward:xU,door:CU,kick:wU})[Z.step]()}function xU(){yB(`sefer`,`<h1>Ödülünü seç</h1>${Z.joined?`<p class="joined">${R[Z.joined].name} aranıza katıldı. Artık onunla da sefere çıkabilirsin.</p>`:``}${yH(Z.news)}${fU({...Z,at:Z.at+1})}<div class="offer"></div>${pU(Z)}`),mU(Z.offer.map(e=>{let t=()=>{aF(Z,e),cU(),e.t===`evo`?SU(TN[e.id]):bU()};if(e.t===`perk`)return{el:hU(e.id,hP[e.id]),text:`Bütün sefer boyunca`,go:t};if(e.t===`new`)return{el:nR(R[e.id]),text:`Yeni kart: destene iki tane girer`,go:t};if(e.t===`evo`){let[n,r]=TN[e.id].pair;return{el:nR(R[`${n===Z.hero?n:r}+4`]),text:`Evrim, ${R[n].name} ve ${R[r].name}: ${TN[e.id].say}`,go:t,big:!0}}return{el:nR(R[`${sy(e.id)}+${eP(e.id)+1}`]),text:iP(e.id),go:t}}))}function SU({pair:e,name:t,say:n}){yB(`sefer fuse`,`<div class="clash" aria-hidden="true">${e.map(e=>`<img src="friends/${e}.webp" alt="">`).join(``)}</div>
    <h1>${t}</h1><p>${n}.</p><div class="offer"></div><div class="row"><button type="button">Yola devam</button></div>`),$.querySelector(`.offer`).append(...e.map(e=>nR(R[`${e}+4`]))),$.querySelector(`.row button`).onclick=bU,G(`charge`),setTimeout(()=>{G(`slam`),G(`win`)},m3?0:920)}function CU(){yB(`sefer doors`,`<h1>${Z.at===mP-1?`Patrondan önce iki kapı`:`Hangi kapı?`}</h1>${fU(Z)}<div class="offer"></div>${pU(Z)}`),mU(Z.doors.map(e=>({el:hU(e,vP[e]),text:vP[e].cost?`Canın ${Math.min(Z.full+(vP[e].full??0),Z.hp-vP[e].cost)} olur`:e===`kupon`?`Risk senin`:e===`takas`?`Kimin gideceği belli olmaz`:`Destende ${Z.deck.length} çeşit kart var`,go:()=>{let t=lF(Z,e);if(cU(),Z.step===`kick`)return wU();if(!t)return G(`heal`),TU();let n=t.perk?[`${hP[t.perk].name} çıktı`,hP[t.perk].text]:t.out?[`Nöbet değişti`,`${R[t.out].name} gitti, ${R[t.id].name} 2. seviye geldi.`]:t.won?[e===`salon`?`Son set bitti!`:`Kupon tuttu!`,`${R[t.id].name} artık ${eP(t.id)}. seviye.`]:[`Kupon yattı`,`5 can gitti, ${Z.hp} canın kaldı. Çekmen “haftaya kesin” diyor.`];G(t.won===!1?`lose`:`win`),yB(`sefer`,`<h1>${n[0]}</h1><p>${n[1]}</p><div class="offer"></div><div class="row"><button type="button">${Z.at===mP-1?`Patrona git`:`Yola devam`}</button></div>`),$.querySelector(`.offer`).append(t.perk?hU(t.perk,hP[t.perk]):nR(R[t.id??`cekmen`])),$.querySelector(`.row button`).onclick=TU}})))}function wU(){yB(`sefer pick`,`<h1>Kim atılsın?</h1><p>Seçtiğin kart bu sefer boyunca destenden çıkar.</p><div class="heroes">${uF(Z).map(e=>`<button type="button" data-kick="${e}" style="--c:${R[e].color}"><img src="${xL(e,uL.on)}" alt=""><b>${R[e].name}</b>${eP(e)>1?`<span>${EL(e)}</span>`:``}</button>`).join(``)}</div>`),$.querySelectorAll(`[data-kick]`).forEach(e=>{e.onclick=()=>{G(`fail`),function(e,t){e.deck.splice(e.deck.indexOf(t),1),e.step=`fight`}(Z,e.dataset.kick),cU(),TU()}})}async function TU(){let e=Z.foes[Z.at],t=CP(Z),n=R[Z.hero],[r,i]=[Z.at+1,mP];dI=t.name;let a=(e,t,n,r,i)=>`<div class="half ${e}" style="--c:${n}"><img src="friends/${t}.webp" alt=""><p><small>${r}</small><b>${i}</b></p></div>`;yB(`duel`,`${a(`a`,Z.hero,n.color,`Sen, ${Z.hp} can`,n.name)}${a(`b`,e,t.color,`${t.boss?`Patron: `:``}${t.title}, ${t.hp} can`,t.name)}<strong>VS</strong><q>${t.say[0]}</q><span class="no">${r}/${i}</span>`),G(`cutin`);let o;await Promise.race([new Promise(e=>setTimeout(e,3400)),new Promise(e=>(o=e,$.querySelectorAll(`.half`).forEach(e=>e.onclick=o)))]),Q?(bB(),tJ()):eJ(`bot`)}async function EU(){G(`win`),rz({kind:`${Z.at+1}. kavga senin`,name:`${dI} devrildi`,color:`#ffc65c`});let e=[...sL.values()];await Promise.all(e.map(async(e,t)=>{if(e.owner===X)return B(1.5,n=>{e.group.position.y=Math.abs(Math.sin(n*9-t*.6))*.45*(1-n)});await V(.1*t),_D(xz(e),`#b8a8a0`,20,4),await B(.6,t=>{e.group.position.y=-3.2*t},z.in),e.group.visible=!1})),await V(.5),rz(null),document.body.classList.add(`home`),xU()}var eW=!1;function tW(){if(eW)return;eW=!0;let e=Object.assign(document.createElement(`q`),{textContent:CP(Z).say[1]});Y(`plate1`).append(e),setTimeout(()=>e.remove(),5e3)}async function nW(e){await V(.5),yB(`pass p${e}`,`<div class="say"><h1>Sıra ${e+1}. oyuncuda</h1><p>Ekranı ona ver. Hazır olunca elini açsın.</p><button type="button">Elimi aç</button></div>`),X=e,tz(null);for(let e of sL.values())e.side=mI(e.owner),e.home=S9(e.side,e.lane,e.row),e.group.position.copy(e.home);_z(),Y(`hand`).replaceChildren(),aL=[],await new Promise(e=>$.querySelector(`button`).onclick=e),bB(),sR()}var rW=Object.fromEntries([`getItem`,`setItem`,`removeItem`].map(e=>[e,(...t)=>localStorage[e](...t)])),iW=function(e,t,n=Date.now){let r=(t,n)=>{try{return JSON.parse(e.getItem(t))??n}catch{return n}},i=(t,n)=>{try{e.setItem(t,JSON.stringify(n))}catch{}},a=null,o=!1,s=()=>{let e=r(`iz`);return e||i(`iz`,e=crypto.randomUUID().slice(0,8)),e};async function c(){if(!o){o=!0;try{for(let e;(e=r(`kayitlar`,[])).length;){try{await t(e[0])}catch(e){if(e.code!==400)break}i(`kayitlar`,r(`kayitlar`,[]).filter(t=>t.kayit.id!==e[0].kayit.id))}}finally{o=!1}}}return{flush:c,start({ben:e,hamleler:t=[],...r}){a={ben:e,t:n(),kayit:{kural:dN,...structuredClone(r),hamleler:t,esit:!!r.kurallar&&r.kurallar[0]===r.kurallar[1],id:`${r.mod}-${r.tohum>>>0}`}}},move(e){a?.kayit.hamleler.push(e)},end(e,t){if(!a)return null;let{ben:o,t:l,kayit:u}=a;if(a=null,e===null&&!u.hamleler.some(e=>e.t===`end`))return null;let d={ben:o,iz:s(),kayit:structuredClone({...u,kazanan:e,...e===null&&{cikan:t},sn:Math.round((n()-l)/1e3)})};return i(`kayitlar`,[...r(`kayitlar`,[]).filter(e=>e.kayit.id!==u.id),d].slice(-20)),c(),d}}}(rW,e=>uN(`kayit`,e)),aW=function(e,t,n=e=>e()){let r=t=>{try{return JSON.parse(e.getItem(t))}catch{return null}},i=(t,n)=>n===null?e.removeItem(t):e.setItem(t,JSON.stringify(n)),a=()=>{let e=Object.fromEntries(iN.map(e=>[e,r(e)]));return{...e,kasa:l6(e.kasa)}},o=()=>r(`hesap`);async function s(e,n){try{return await t(e,{anahtar:o().anahtar,...n})}catch(e){throw e.code===401&&i(`hesap`,{...o(),anahtar:void 0}),e}}function c(e,t){let n=a(),s=aN(e.veri,t)?n:sN(t,n,e.veri);for(let e of iN)aN(s[e],r(e))||i(e,s[e]);i(`hesap`,{...o(),isim:e.isim,yonetici:e.yonetici,haber:e.haber,rev:e.rev,taban:e.veri,yolda:void 0})}let l=()=>n(async()=>{let e=o();if(!e?.anahtar)return;let t=await s(`al`,{id:e.yolda?.id});c(t,t.yazildi?e.yolda.veri:e.taban);for(let t=0;t<5;t++){e=o();let t=a(),n=cN();if(aN(t,e.taban))return;i(`hesap`,{...e,yolda:{id:n,veri:t}});let r=await s(`yaz`,{rev:e.rev,id:n,veri:t});r.cakisma?c(r,e.taban):i(`hesap`,{...o(),rev:r.rev,taban:t,yolda:void 0})}});return{who:o,sync:l,async enter(e,r,s){await n(async()=>{let n=o(),l=await t(e,{isim:r,sifre:s,veri:a(),id:n?.yolda?.id});i(`hesap`,{...n?.isim===l.isim?n:{},anahtar:l.anahtar}),c(l,e===`ac`?l.veri:n?.isim===l.isim?l.yazildi?n.yolda.veri:n.taban:{})}),await l().catch(()=>{})},async give(e,t,r){await l(),await n(async()=>c(await s(`yolla`,{kime:e,miktar:t,id:r}),o().taban))},newId:cN,match:(e,t)=>s(`mac`,{id:e,sonuc:t}),table:()=>s(`siralama`),pals:e=>s(`kankalar`,{macta:e}),pal:(e,t)=>s(`kanka`,{kime:e,sil:t}),invite:(e,t)=>s(`davet`,{kime:e,oda:t}),reset:e=>s(`sifirla`,{kime:e}),async seen(){let e=o(),t=e?.haber?.at(-1)?.id;t&&(i(`hesap`,{...e,haber:[]}),await s(`gordum`,{son:t}).catch(()=>{}))},async leave(){if(await l(),!aN(a(),o().taban))throw Error(`Kaydın sunucuya yazılamadı. Biraz sonra yeniden dene.`);await s(`cik`).catch(()=>{});for(let t of[...iN,`hesap`,`ad`])e.removeItem(t)},async erase(t){await s(`sil`,{sifre:t}),e.removeItem(`hesap`)}}}(rW,uN,e=>navigator.locks?navigator.locks.request(`hesap`,e):e());async function oW(){try{if(!aW.who()?.anahtar)return;await aW.sync()}catch{return}sW()}function sW(){uL=lL(),vV=_V(),$.open&&$.className===`home front`&&sV()!==EB&&cV()}setInterval(()=>document.hidden||oW(),6e4),document.addEventListener(`visibilitychange`,()=>oW());var cW=(e,t,n)=>`<label class="who">${e}<input name="${t}" spellcheck="false" ${n}></label>`;function lW(e,t){yB(`home room account`,`<div class="say">${e}</div>`);let n=$.querySelector(`form`),r=$.querySelector(`.error`);n.onsubmit=async e=>{e.preventDefault();let i=[...n.querySelectorAll(`button`)];r.textContent=``;for(let e of i)e.disabled=!0;try{await t(Object.fromEntries(new FormData(n)),e.submitter?.value)}catch(e){if(!n.isConnected)return;r.textContent=e.message;for(let e of i)e.disabled=!1}}}function uW(e=``){iV();let t=aW.who();if(!t?.anahtar)return lW(`<h1>Hesap</h1><p>Kasan, kostümlerin, destelerin ve seferin her cihazda aynı olur.</p><p class="error" role="alert"></p>
      <form>${cW(`Kullanıcı adı`,`isim`,`required minlength="3" maxlength="14" autocomplete="username" autocapitalize="none" value="${hV(t?.isim??``)}"`)}${cW(`Şifre`,`sifre`,`type="password" required minlength="6" maxlength="72" autocomplete="current-password"`)}
      <p class="fine">Hesabında yalnız adın, şifrenin özeti ve oyun kaydın durur. Maçların, dengeyi ayarlamak için adın yazılmadan ayrıca kaydedilir. Başka yerde kullandığın şifreyi yazma.</p>
      <div class="row"><button value="gir">Giriş yap</button><button value="ac">Hesap aç</button>${SB(`home`,`Geri`)}</div></form>`,async({isim:e,sifre:t},n)=>{await aW.enter(n===`ac`?`ac`:`gir`,e,t),gW||_W(aW.who().isim),sW(),uW(n===`ac`?`Hesabın açıldı.`:`Hoş geldin.`)});let n=aW.newId();lW(`<h1>${hV(t.isim)}</h1><p class="purse">${lH}<b>${uL.gold}</b> altının var</p><p class="done" role="status">${hV(e)}</p>
    <form><h2>Arkadaşına altın yolla</h2><p class="error" role="alert"></p>${cW(`Kullanıcı adı`,`kime`,`required maxlength="14" autocomplete="off" autocapitalize="none"`)}${cW(`Miktar`,`miktar`,`type="number" inputmode="numeric" required min="1" max="100000" step="1"`)}
    ${t.yonetici?`<p class="fine">Yöneticisin, yolladığın altın senden düşmez.</p>`:``}<div class="row"><button>Yolla</button>${t.yonetici?SB(`accountReset`,`Şifre sıfırla`):``}${SB(`home`,`Geri`)}</div></form>
    <div class="foot">${SB(`accountLeave`,`Çıkış yap`)}${SB(`accountErase`,`Hesabı sil`)}</div>`,async({kime:e,miktar:t})=>{await aW.give(e.trim(),+t,n),sW(),G(`coin`),uW(`${e.trim()} ${t} altın aldı.`)}),$.querySelector(`[name=kime]`).oninput=$.querySelector(`[name=miktar]`).oninput=()=>{n=aW.newId()}}var dW=()=>lW(`<h1>Çıkış yap</h1><p>Kaydın hesabında durur, bu tarayıcıdan silinir. Yeniden girince hepsi geri gelir.</p><p class="error" role="alert"></p>
  <form><div class="row"><button>Çıkış yap</button>${SB(`account`,`Geri`)}</div></form>`,async()=>{await aW.leave(),location.reload()}),fW=()=>lW(`<h1>Hesabı sil</h1><p>Hesabın ve sunucudaki kaydın kalıcı olarak silinir. Bu cihazdaki kaydın kalır.</p><p class="error" role="alert"></p>
  <form>${cW(`Şifre`,`sifre`,`type="password" required maxlength="72" autocomplete="current-password"`)}<div class="row"><button>Hesabı sil</button>${SB(`account`,`Geri`)}</div></form>`,async({sifre:e})=>{await aW.erase(e),uW()}),pW=(e=``)=>lW(`<h1>Şifre sıfırla</h1><p>Şifresini unutan arkadaşına yeni şifre verir, eskisi çalışmaz.</p><p class="done" role="status">${hV(e)}</p><p class="error" role="alert"></p>
  <form>${cW(`Kullanıcı adı`,`kime`,`required maxlength="14" autocomplete="off" autocapitalize="none"`)}<div class="row"><button>Yeni şifre ver</button>${SB(`account`,`Geri`)}</div></form>`,async({kime:e})=>{let t=await aW.reset(e.trim());pW(`${t.isim} için yeni şifre: ${t.sifre}`)}),mW=14,hW=e=>[...String(e??``).replace(/\p{C}/gu,``).trim()].slice(0,mW).join(``),gW=``;try{gW=hW(localStorage.getItem(`ad`))}catch{}function _W(e){gW=hW(e);try{localStorage.setItem(`ad`,gW)}catch{}}var vW=()=>aW.who()?.anahtar?aW.who().isim:gW,yW=()=>`<label class="who">Adın<input id="ad" maxlength="${mW}" autocomplete="nickname" spellcheck="false" placeholder="Rakibin bunu görür" value="${hV(gW)}"></label>`,bW=[...JSON.stringify([ay,oy])].reduce((e,t)=>e*31+t.charCodeAt(0)|0,20),xW=!1,SW=+(Math.random()<.5),CW=[!1,!1],wW=e=>yB(`home room`,`<div class="say">${e}</div>`),TW=!1;function EW(e,t=``){let n=pj();t&&nG.set(t,Date.now()),TW=e,wW(`<h1>Oda açılıyor</h1><div class="row">${SB(`multi`,`Vazgeç`)}</div>`),xW=!0,rM(n,!0,{...cK,ready(){wW(`<h1>Oda hazır</h1><output class="code" aria-label="Oda kodu">${n}</output><p>${t?`${hV(t)} çağrıldı. Kabul ettiği an maç başlar.`:`Kodu arkadaşına gönder, bu sayfayı açık tut. Girdiği an maç başlar.`}</p>
        <div class="kinds" role="group" aria-label="Maç türü"><button type="button">Dostluk</button><button type="button">Ranklı</button></div><p class="fine" role="status"></p>
        <div class="row"><button type="button" class="copy">Daveti kopyala</button>${SB(`multi`,`Vazgeç`)}</div>`),eG(),t&&aW.invite(t,n).catch(e=>{let t=$.querySelector(`.code + p`);t&&(t.textContent=`Davet gitmedi: ${e.message} Kodu elle yolla.`)}),$.querySelector(`.copy`).onclick=async e=>{let t=e.target;try{await navigator.clipboard.writeText(`Discord: The Gathering ${oq()?`ranklı maç`:`oda`} kodu: ${n}
${location.origin}${location.pathname}?oda=${n}`),t.textContent=`Kopyalandı`}catch{t.textContent=`Kodu elle yaz`}}},open:eK})}function eG(e=``){let[t,n]=$.querySelectorAll(`.kinds button`),r=oq();t.setAttribute(`aria-pressed`,!r),n.setAttribute(`aria-pressed`,r),$.querySelector(`.fine`).textContent=e||(r?`Puan oynar, arkadaşının da hesabı olmalı. Çıkan ya da 30 saniye kopan kaybeder.`:`Deneme maçı, puan oynamaz.`),t.onclick=n.onclick=e=>{let t=e.currentTarget===n;if(t&&!aW.who()?.anahtar)return eG(`Ranklı oynamak için önce ana menüden hesap aç.`);iq=t;try{localStorage.setItem(`rankli`,+t)}catch{}eG()}}function tG(e=``){iG(),wW(`<h1>Odaya katıl</h1><form><label for="code">Arkadaşının gönderdiği 5 harfli kod</label>
    <input id="code" class="code" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${mj(e)}">${yW()}
    <div class="row"><button>Katıl</button>${SB(`joinDeck`,`Deste: ${hV(SV().name)}`)}${SB(`multi`,`Geri`)}</div></form>`);let t=Y(`code`),n=$.querySelector(`form button`);t.oninput=()=>{t.value=mj(t.value),n.disabled=t.value.length<5},t.oninput(),t.focus(),$.querySelector(`form`).onsubmit=e=>{if(e.preventDefault(),n.disabled=t.disabled=!0,n.textContent=`Bağlanıyor`,xW=!1,t.value[0]===`2`)return uK({room:t.value});rM(t.value,!1,cK)}}var nG=new Map,rG=12e4,iG=()=>{aG(),eM()};function aG(e){for(let t of e?[e]:[...nG.keys()])nG.delete(t)&&aW.invite(t,null).catch(()=>{})}var oG=null,sG=!1,cG=0,lG=new Set,uG=document.createElement(`div`);uG.id=`ring`,uG.setAttribute(`role`,`status`),uG.hidden=!0,document.body.append(uG);function dG(){let e=oG?.liste??[],t=e.filter(e=>e.durum===`istek`).length,n=e.filter(e=>e.acik).length;return t?`${t} arkadaşlık isteğin var`:n?`${n} arkadaşın oyunda`:``}async function fG(){if(sG||document.hidden)return;if(!aW.who()?.anahtar)oG=null;else try{oG=await aW.pals(!!Q)}catch(e){sG=e.message===`Bilinmeyen istek.`;return}pG(),hG(),gG();let e=$.querySelector(`.crew`),t=tV();e&&e.shown!==t&&(e.innerHTML=e.shown=t,EB=sV())}setInterval(()=>{Q&&++cG%4!=0||fG()},8e3);function pG(){let e=!Q&&$.open&&oG?.davet.find(e=>!lG.has(e.oda)&&e.oda!==lK?.code);if(!e){uG.hidden=!0;return}if(!uG.hidden&&uG.dataset.oda===e.oda)return;uG.dataset.oda=e.oda,uG.innerHTML=`<p><b>${hV(e.kimden)}</b> seni ${e.oda[0]===`2`?`2'ye 2 maça`:`maça`} çağırıyor</p><div class="row"><button type="button">Katıl</button><button type="button">Şimdi değil</button></div>`;let[t,n]=uG.querySelectorAll(`button`),r=()=>{lG.add(e.oda),uG.hidden=!0};n.onclick=r,t.onclick=()=>{r(),tG(e.oda),$.querySelector(`form`).requestSubmit()},uG.hidden=!1,$.append(uG),G(`charge`)}var mG={istek:`İstek attı`,bekliyor:`Bekleniyor`};function hG(){let e=$.querySelector(`ul.pals`);if(!e||gK())return;let t=[...oG?.liste??[]].sort((e,t)=>(t.durum===`istek`)-(e.durum===`istek`)||t.acik-e.acik).map(e=>`<li${e.acik?` class="on"`:``} data-n="${hV(e.isim)}">${CL(o6(e.ikon),s6(e.cerceve))}<b>${hV(e.isim)}</b><span>${mG[e.durum]??(e.macta?`Maçta`:e.acik?`Oyunda`:`Kapalı`)}</span>${e.durum===`istek`?`<button type="button" data-do="ekle">Kabul et</button>`:e.acik&&!e.macta?`<button type="button" data-do="davet">Davet et</button>`:``}<button type="button" class="x" data-do="sil" aria-label="${hV(e.isim)}: ${e.durum===`kanka`?`arkadaşlıktan çıkar`:e.durum===`istek`?`reddet`:`isteği geri al`}">×</button></li>`).join(``)||`<li class="none">Henüz kimse yok. Arkadaşının kullanıcı adını yazıp ekle, o da kabul etsin.</li>`;e.shown!==t&&(e.innerHTML=e.shown=t)}function gG(){let e=$.querySelector(`.callers`);if(!e)return;let t=lK.who.map(e=>e?.name);for(let e of t)e&&aG(e);let n=t.includes(void 0)?(oG?.liste??[]).filter(e=>e.acik&&!e.macta&&!t.includes(e.isim)):[],r=n.length?`<h2>Arkadaşını çağır</h2><ul class="pals">${n.map(e=>{let t=Date.now()-nG.get(e.isim)<rG;return`<li class="on">${CL(o6(e.ikon),s6(e.cerceve))}<b>${hV(e.isim)}</b><button type="button" data-n="${hV(e.isim)}"${t?` disabled`:``}>${t?`Çağrıldı`:`Çağır`}</button></li>`}).join(``)}</ul>`:``;if(e.shown!==r){e.innerHTML=e.shown=r;for(let t of e.querySelectorAll(`button`))t.onclick=()=>_G(t.dataset.n)}}function _G(e){nG.set(e,Date.now()),gG(),aW.invite(e,lK.code).catch(t=>{nG.delete(e),gG();let n=$.querySelector(`.hall .fine`)??$.querySelector(`.fine`);gK()&&n&&(n.textContent=`Davet gitmedi: ${t.message}`)})}function vG(){yB(`home room palsPage`,`<div class="say"><h1>Arkadaşlar</h1><p class="error" role="alert"></p><ul class="pals"></ul>
    <form>${cW(`Kullanıcı adı`,`kime`,`required minlength="3" maxlength="14" autocomplete="off" autocapitalize="none"`)}<div class="row"><button>Arkadaş ekle</button>${SB(`home`,`Geri`)}</div></form></div>`),hG(),fG();let e=$.querySelector(`.error`),t=$.querySelector(`form`),n=async(t,n)=>{e.textContent=``;try{return oG=await aW.pal(t,n),hG(),!0}catch(t){return e.textContent=t.message,!1}};t.onsubmit=async e=>{e.preventDefault(),await n(t.kime.value.trim())&&t.reset()},$.querySelector(`ul.pals`).onclick=e=>{let t=e.target.closest(`[data-do]`),r=t?.closest(`li`).dataset.n;if(t){if(t.dataset.do===`davet`)t.outerHTML=`<button type="button" data-do="tek">1'e 1</button><button type="button" data-do="cift">2'ye 2</button>`;else{if(t.dataset.do===`tek`)return EW(!1,r);if(t.dataset.do===`cift`)return uK({room:pj(!0),host:!0,call:r});t.dataset.do===`sil`&&!t.dataset.sure&&oG.liste.find(e=>e.isim===r)?.durum===`kanka`?(t.dataset.sure=1,t.textContent=`Silinsin mi?`):n(r,t.dataset.do===`sil`)}}}}var yG=Y(`chat`),bG=yG.querySelector(`ol`),xG=yG.querySelector(`input`),SG=Y(`talk`),CG=0;function wG(e){yG.classList.toggle(`open`,e),SG.setAttribute(`aria-expanded`,e),CG=0,SG.textContent=e?`Kapat`:`Sohbet`,bG.scrollTop=bG.scrollHeight,e?xG.focus():document.activeElement?.blur()}function TG(e,t,n=!1){let r=document.createElement(`li`),i=document.createElement(`b`);i.textContent=e?dI||`Rakip`:`Sen`,r.className=e&&!n?`foe new`:`me new`,pI&&e&&(i.textContent=e),r.append(i,` `+t),bG.append(r),bG.children.length>60&&bG.firstChild.remove(),bG.scrollTop=bG.scrollHeight,setTimeout(()=>r.classList.remove(`new`),9e3),e&&(G(`pick`),yG.classList.contains(`open`)||(SG.textContent=`Sohbet (${++CG})`))}SG.onclick=()=>wG(!yG.classList.contains(`open`)),yG.querySelector(`form`).onsubmit=e=>{e.preventDefault();let t=xG.value.trim();t&&(xG.value=``,Tj({t:`chat`,x:t,seat:pI?.seat}),TG(0,t),mq())},yG.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Escape`&&(e.preventDefault(),wG(!1))});var EG=null;function eK(){if(!TW)return rK();tK=[!1,!1],Tj({t:`draft`,v:bW}),nK()}var tK=[!1,!1];function nK(){hq();let e=Q?`quit`:`multi`;rH(()=>{tK[0]=!0,xW||Tj({t:`drafted`}),wW(`<h1>Desten hazır</h1><p>Rakibin hâlâ seçiyor, bitirince maç başlar.</p><div class="row">${SB(e,`Vazgeç`)}</div>`),xW&&tK[1]&&rK()},()=>cH[e]())}function rK(){let[e]=crypto.getRandomValues(new Uint32Array(1));EG={seed:e,seat:SW,rank:oq()?aW.newId():null},Tj({t:`start`,seed:e,you:1-SW,v:bW,deck:SV().cards,name:vW(),on:uL.on,tag:uL.tag,icon:uL.icon,ring:uL.ring,rank:EG.rank}),SW=1-SW}function iK(e,t,n){if(X=t,rq=n?{id:n}:null,sq(),pq={seed:e,moves:[]},uI=[],CW=[!1,!1],!Q)return eJ(`net`,m4(e));bB(),tJ(.1,m4(e))}var aK=`Kartlarınız aynı sürüm değil. İkiniz de sayfayı yenileyin.`;function oK(e){if(CW[+!e]=!0,e){Tj({t:`again`});let e=$.querySelector(`[data-go=again]`);e.disabled=!0,e.textContent=`Rakip bekleniyor`}xW&&CW[0]&&CW[1]&&eK()}function sK(e){if(pq&&iW.end(null,1-X),hq(),!Q)return rN(()=>!Q&&!pq),pV(e);xG.disabled=!0,xG.placeholder=`Rakip yok`;let t=rq?.foe?rq:null;t&&(t.gone=!0,t.next=0),yB(`split`,`<div class="say"><h1>Maç bitti</h1><p>${e}</p>${lq(t)}<div class="row">${SB(`quit`,`Ana menü`)}</div></div>${CB(wB)}`)}var cK={ready(){},open(){},msg:function(e){if(e?.t===`start`&&!xW){if(e.v!==bW||!py(e.deck))return iG(),sK(aK);let t=e.you===0?0:1,n=SV().cards,r=typeof e.rank==`string`&&aW.who()?.anahtar?e.rank:null;Tj({t:`deck`,deck:n,name:vW(),on:uL.on,tag:uL.tag,icon:uL.icon,ring:uL.ring,rank:!!r}),aq=r?`Ranklı maç. Çıkan ya da 30 saniye kopan kaybeder.`:e.rank?`Rakibin ranklı istedi ama hesabın yok, bu maç puana sayılmaz.`:``,dL=r6(e.on),fL=e.tag,pL={icon:o6(e.icon),ring:s6(e.ring)},dI=hW(e.name),wV=t?[e.deck,n]:[n,e.deck],iK(e.seed|0,t,r)}else if(e?.t===`deck`&&xW&&EG){if(!py(e.deck))return iG(),sK(aK);wV=EG.seat?[e.deck,SV().cards]:[SV().cards,e.deck],dL=r6(e.on),fL=e.tag,pL={icon:o6(e.icon),ring:s6(e.ring)},dI=hW(e.name);let{seed:t,seat:n,rank:r}=EG;EG=null,aq=r?e.rank?`Ranklı maç. Çıkan ya da 30 saniye kopan kaybeder.`:`${dI||`Rakibin`} hesap açmamış, bu maç puana sayılmaz.`:``,iK(t,n,e.rank?r:null)}else if(e?.t===`draft`&&!xW){if(e.v!==bW)return iG(),sK(aK);nK()}else e?.t===`drafted`&&xW?(tK[1]=!0,tK[0]&&rK()):e?.t===`again`?oK(!1):e?.t===`chat`?TG(1,String(e.x).slice(0,200)):pq&&(pq.moves.push(e),uI.push(e),aB());mq()},fail:sK,beat:()=>sq(),away(e){fI=e,pq&&Q&&(rR(),cR(e?`${yI(1-X)} bağlantısını kaybetti, ${rq?.foe?`30 saniyede dönmezse sen kazanırsın`:`geri dönmesi bekleniyor`}.`:``))}},lK=null,uK=e=>{history.replaceState({team:e},``),location.reload()};function dK(){iG(),bV=null,yB(`home`,`<div class="say"><h1>2'ye 2</h1>${oG?``:yW()}<nav>
    ${[[`teamHost`,`Oda kur`,`İki kişiyseniz iki bota karşı, dört kişiyseniz birbirinize karşı`],[`join`,`Odaya katıl`],[`team`,`Tek başına`,`Takım arkadaşın da rakipler de bot`]].map(xB).join(``)}</nav>
    <div class="row">${SB(`play`,`Geri`)}</div></div>`)}var fK=()=>({name:vW()||`Misafir`,deck:SV().cards,on:uL.on,tag:uL.tag,icon:uL.icon,ring:uL.ring,here:!0}),pK=e=>py(e?.deck)?{name:hW(e.name)||`Misafir`,deck:e.deck,on:r6(e.on),tag:b3(e.tag)?e.tag:``,icon:o6(e.icon),ring:s6(e.ring),here:!!e.here}:null,mK=({id:e,...t})=>t;function hK(){let{who:e,seat:t,host:n,code:r}=lK,i=[t,(t+2)%4],a=[(t+1)%4,(t+3)%4],o=e.filter(e=>e&&!e.here),s=e.filter(Boolean).length,c=n=>{let r=e[n];return`<button type="button" class="spot" data-i="${n}"${r?` disabled`:``}>${CL(r?.icon??``,r?.ring??`yok`)}<b>${r?hV(r.name):`Bot`}</b><span>${n===t?`Sen`:r?r.here?``:`Maç sonunda`:`Buraya geç`}</span></button>`};yB(`home room hall`,`<div class="say"><h1>2'ye 2</h1><output class="code" aria-label="Oda kodu">${r}</output>
    <div class="teams">${[[`Sizin takım`,i],[`Rakip takım`,a]].map(([e,t])=>`<section><h2>${e}</h2>${t.map(c).join(``)}</section>`).join(``)}</div>
    <p class="fine" role="status">${o.length?`${hV(o[0].name)} odaya dönünce başlayabilirsiniz.`:n?s===1?`Kodu arkadaşına yolla. Boş yerlere bot geçer.`:s===4?`Herkes tamam.`:`Boş yerlere bot geçer.`:`${hV(e.find(e=>e?.host)?.name??`Kuran`)} başlatınca maç açılır.`}</p>
    <div class="row">${n?`<button type="button" data-go="hallStart"${o.length?` disabled`:``}>Başlat</button><button type="button" class="copy">Daveti kopyala</button>`:``}${SB(`hallDeck`,`Deste: ${hV(SV().name)}`)}${SB(`quit`,`Çık`)}</div></div><div class="callers"></div>`),gG();for(let e of $.querySelectorAll(`.spot`))e.onclick=()=>n?vK(t,+e.dataset.i):Tj({t:`to`,to:+e.dataset.i});let l=$.querySelector(`.copy`);l&&(l.onclick=async()=>{try{await navigator.clipboard.writeText(`Discord: The Gathering 2'ye 2 oda kodu: ${r}
${location.origin}${location.pathname}?oda=${r}`),l.textContent=`Kopyalandı`}catch{l.textContent=`Kodu elle yaz`}})}var gK=()=>$.open&&$.classList.contains(`hall`);function _K(){lK.seat=lK.who.findIndex(e=>e?.host);let e=lK.who.map(e=>e&&{...mK(e),deck:void 0});lK.who.forEach((t,n)=>{t?.id&&Tj({t:`hall`,who:e,you:n},t.id)}),gK()&&hK()}function vK(e,t){![0,1,2,3].includes(t)||lK.who[t]||pq||([lK.who[t],lK.who[e]]=[lK.who[e],null],_K())}function yK(){lK.host?Object.assign(lK.who[lK.seat],fK()):Tj({t:`card`,card:fK()}),hK()}function bK(){let[e]=crypto.getRandomValues(new Uint32Array(1)),t=lK.who.map(e=>e?{...e}:{deck:cy[Math.floor(Math.random()*cy.length)].cards});e&1&&t.push(t.shift());for(let[n,r]of t.entries())r.id&&Tj({t:`start`,seed:e,you:n,v:bW,who:t.map(mK)},r.id);for(let e of lK.who)e&&(e.here=!1);xK(e,t.findIndex(e=>e.host),t)}function xK(e,t,n){if(aG(),pI={seat:t,who:n},pq={seed:e,moves:[]},uI=[],aq=`${t<2?`Soldaki üç yol senin`:`Sağdaki üç yol senin`}. Canınız ortak.`,!Q)return eJ(`team`,m4(e));bB(),tJ(.1,m4(e))}function SK(e){gI(e)&&e!==CI()&&(cR(`${pI.who[e].name} çıktı, yerine bot oynuyor.`),pI.who[e].bot=!0)}function CK(e,t){if(!lK.host)return Tj({t:`mv`,m:e});for(let n of pI.who)n.id&&n.id!==t&&!n.bot&&Tj(e.t===`bot`?e:{t:`mv`,m:e},n.id)}function wK(e,t){lK.host&&CK(e,t),pq.moves.push(e),uI.push(e),aB(),mq()}var TK=(e,t)=>{gI(e)&&TG(gI(e).name,String(t).slice(0,200),e%2===X)},EK={free:()=>!pq&&lK.who.includes(null),ready(){pq||(hK(),lK.first&&_G(lK.first),lK.first=``)},join(){},beat(){},msg(e,t){let n=lK.who.findIndex(t=>t?.id===e);if(t?.t===`sit`){let n=t.v===bW&&pK(t.card),r=[2,1,3].map(e=>(lK.seat+e)%4).find(e=>!lK.who[e]);if(!n||pq||r===void 0)return Tj({t:`no`,why:n?`Oda dolu ya da maç başlamış.`:aK},e),setTimeout(()=>Ej(e),1500);lK.who[r]={...n,id:e},G(`pick`),_K()}else if(!(n<0)){if(t?.t===`to`)vK(n,t.to);else if(t?.t===`card`&&!pq){let r=pK(t.card);r&&(lK.who[n]={...r,id:e},_K())}else if(t?.t===`here`)lK.who[n].here=!0,_K();else if(pq&&t?.t===`mv`)wK(t.m,e);else if(pI&&t?.t===`chat`){let n=pI.who.findIndex(t=>t.id===e);for(let r of pI.who)r.id&&r.id!==e&&Tj({t:`chat`,x:t.x,seat:n},r.id);TK(n,t.x),mq()}}},left(e){let t=lK.who.findIndex(t=>t?.id===e),n=pI?.who.findIndex(t=>t.id===e)??-1;t>=0&&(lK.who[t]=null),pq&&n>=0&&wK({t:`bot`,seat:n}),_K()},away(e,t){let n=pq?pI.who.findIndex(t=>t.id===e):-1;if(!(n<0)){for(let r of pI.who)r.id&&r.id!==e&&Tj({t:`away`,seat:n,gone:t},r.id);eq(n,t)}},fail:nq},eq=(e,t)=>{pq&&gI(e)&&cR(t?`${_I(e)} bağlantısını kaybetti, dönmezse yerine bot geçer.`:``)},tq={open(){Tj({t:`sit`,v:bW,card:fK()})},msg(e){if(e?.t===`no`)iG(),nq(String(e.why));else if(e?.t===`hall`)lK={...lK,seat:e.you&3,who:Array.from({length:4},(t,n)=>{let r=e.who[n];return r?{name:hW(r.name)||`Misafir`,icon:o6(r.icon),ring:s6(r.ring),here:!!r.here,host:!!r.host}:null})},!pq&&$.classList.contains(`room`)&&hK();else if(e?.t===`start`){let t=e.who?.length===4?e.who.map(e=>e?.name?pK(e):py(e?.deck)?{deck:e.deck}:null):[];if(e.v!==bW||!t.length||t.includes(null))return iG(),nq(aK);xK(e.seed|0,e.you&3,t)}else pq&&e?.t===`mv`?wK(e.m):pq&&e?.t===`bot`?wK({t:`bot`,seat:e.seat&3}):e?.t===`away`?eq(e.seat&3,e.gone):pI&&e?.t===`chat`&&TK(e.seat&3,e.x);mq()},fail:nq,away(e){pq&&cR(e?`Odayı kuranın bağlantısı koptu, dönmesi bekleniyor.`:``)}};function nq(e){if(pI&&Q){let e=!!pq;if(hq(),pI.solo=!0,xG.disabled=!0,xG.placeholder=`Oda kapandı`,e){for(let e=0;e<4;e++)if(e!==pI.seat){let t={t:`bot`,seat:e};iW.move(t),uI.push(t)}}if(e)return aB(),cR(`Odayla bağlantın bitti, maç botlarla sürüyor.`);let t=$.querySelector(`[data-go=again]`);if(t&&(t.textContent=`Yeniden oyna`),!gK())return}wW(`<h1>Oda kapandı</h1><p>${hV(e.startsWith(`Rakip`)?`Odayı kuran çıktı.`:e)}</p><div class="row">${SB(`quit`,`Ana menü`)}</div>`)}var rq=null,iq=!1,aq=``;try{iq=localStorage.getItem(`rankli`)===`1`}catch{}var oq=()=>iq&&!!aW.who()?.anahtar;async function sq(){let e=rq;if(!(!e||e.over||e.asking||Date.now()<(e.next??0))){e.asking=!0;try{let t=await aW.match(e.id,e.sonuc);if(e!==rq)return;let n=!!e.foe;if([e.sen,e.foe]=[t.sen,t.rakip],e.foe&&!n&&Q&&cI===`net`&&rR(),!t.bitti||!e.sonuc&&(!Q||eL))return;e.over=t.bitti;let r=$.querySelector(`.elo`);if(!e.sonuc)uq(e);else if(r){let t=document.createElement(`template`);t.innerHTML=lq(e),r.className=t.content.firstChild.className,r.replaceChildren(...t.content.firstChild.childNodes)}}catch{}finally{e.asking=!1,e.next=Date.now()+(e.sonuc||e.gone||!e.foe?2e3:7e3)}}}setInterval(sq,1e3);var cq=e=>`<img class="badge" src="rank/${e+1}.webp" alt="">`;function lq(e){if(!e)return``;if(!e.over)return`<p class="elo" role="status">Puanın işleniyor</p>`;let{kazandin:t,fark:n}=e.over,r=vN(e.sen),i=vN({...e.sen,puan:e.sen.puan-n});return t===null?`<p class="elo" role="status">İki tarafın sonucu uyuşmadı, puan oynamadı.</p>`:`<p class="elo ${t?`up`:`down`}" role="status">${cq(r)}<b>${t?`+`:`−`}${Math.abs(n)}</b><span>${r>i?`Yeni rankın`:r<i?`Rankın düştü`:`Rankın`}<em>${_N[r].name}</em></span><i>${e.sen.puan} puan</i></p>`}function uq(e){let t=e.over.kazandin,n=t&&dH(!0,eN(oL,rL));hq(),iG(),t&&oW(),tz(null),yB(`split`,`<div class="say"><h1>${t?`Rakip çıktı, kazandın`:t===null?`Maç sayılmadı`:`Koptun, kaybettin`}</h1>${lq(e)}${n?xH(n)+yH(n.news):``}<div class="row">${SB(`quit`,`Ana menü`)}</div></div>${CB(wB)}`)}async function dq(){let e=SN(fH().xp),t=aW.who()?.anahtar,n=(t,n=``)=>yB(`home room ladder`,`<div class="say"><h1>Sıralama</h1><div class="mylevel"><b>Seviye ${e.n}</b>${pH(e,e)}</div>${t}<div class="row">${SB(`play`,`Geri`)}${SB(`ladderAll`,`Ranklar`)}${n}</div></div>`);if(!t)return n(`<p>Listeye girmek için hesap açıp ranklı maç oyna.</p>`,SB(`account`,`Hesap aç`));n(`<p role="status">Liste geliyor</p>`);let r=$.firstElementChild,i,a;try{i=await aW.table()}catch(e){a=e.message}if(r.isConnected){if(a)return n(`<p class="error" role="alert">${a}</p>`);n(i.liste.length?`<div class="list"><table><thead><tr><th scope="col"></th><th scope="col">Oyuncu</th><th scope="col">Rank</th><th scope="col">Puan</th><th scope="col">G-M</th></tr></thead><tbody>${i.liste.map((e,t)=>`<tr${e.isim===i.sen.isim?` class="me"`:``}><td>${t+1}</td><th scope="row"><div>${CL(o6(e.ikon),s6(e.cerceve))}${hV(e.isim)}</div></th><td>${cq(vN(e))}<span>${_N[vN(e)].name}</span></td><td>${e.puan}</td><td>${e.galip}-${e.maglup}</td></tr>`).join(``)}</tbody></table></div>`:`<p>Henüz ranklı maç oynayan yok. Oda kurunca Ranklı'yı seç, ilk sen gir.</p>`)}}var fq=()=>yB(`home room ladder`,`<div class="say"><h1>Ranklar</h1><ol class="ranks">${_N.map((e,t)=>`<li>${cq(t)}<b>${e.name}</b><span>${e.one?`Tek kişi, listenin birincisi`:e.at?`${e.at} puan`:`En dip`}</span></li>`).reverse().join(``)}</ol><p class="fine">Herkes 1000 puanla başlar.</p><div class="row">${SB(`ladder`,`Geri`)}</div></div>`),pq=null;function mq(){if(pq)try{sessionStorage.setItem(`mac`,JSON.stringify({...pq,v:bW,me:X,pair:wV,rival:dI,theirs:dL,theirTag:fL,theirFace:pL,table:pI,hall:lK,seat:SW,drafting:TW,drafted:bV,due:wq,turn:Tq,chat:bG.innerHTML,net:nM(),ranked:rq?.id}))}catch{}}function hq(){pq=null;try{sessionStorage.removeItem(`mac`)}catch{}}addEventListener(`pagehide`,()=>{if(pq)return tM();iW.end(null,X),iG()});var gq=!1,_q=()=>document.hidden||performance.now()-nJ>2e3;async function vq(e){if(!gq){for(gq=!0,bT(!0);e();)g3(.1),await new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=e,t.port2.postMessage(0)});bT(!1),gq=!1,aR()}}var yq=null;function bq(){yq=null;try{localStorage.setItem(`rehber`,`1`)}catch{}Sq()}function xq(){if(!yq||eL||gR||e4(Q)||Q?.winner!==null||!EI())return null;if(!yq.asked)return{text:`<b>İlk maçın mı?</b> Oynarken adım adım göstereyim.`,ok:`Göster`,no:`Atla`,done:()=>{yq.asked=!0,Sq()}};let{hand:e}=TI(),t=e=>l8.some(t=>ly.some(n=>S2(Q,X,e,t,n)));return!yq.play&&e.some((e,n)=>t(n))?tL===null||!t(tL)?{at:`hand`,text:`<b>Elinden bir kart seç.</b> Köşesindeki ${ij} bedeli, senin enerjin can barının altında. Gri kartlara enerjin yetmiyor.`}:{text:R[e[tL]].type===`event`?`<b>Kartı oyna.</b> Olay kartını kendi tarafına bırak.`:`<b>Parlayan bir yere koy.</b> Ön sıra arkayı korur, arka sıra yarım güçle vurur.`}:yq.end?yq.use?{text:`<b>Hazırsın.</b> Rakibin ${Q.players[0].full} canını bitiren kazanır. "Turu bitir"in üstünde durursan ya da telefonda basılı tutarsan kimin kime vuracağını görürsün. Kalanı Menü'de, "Nasıl oynanır"da.`,ok:`Anladım`,done:bq}:wy(Q,X).some(e=>c4(Q,e))?{at:`use`,text:`<b>Yeteneğini kullan.</b> Parlayan kartın yanındaki düğmeye bas. Her kart tahtada bunu bir kez yapabilir.`}:null:{at:`end`,text:`<b>${yq.play?`Şimdi turu bitir.`:`Bu tur kart koyacak enerjin yok, turu bitir.`}</b> Kartların tur sonunda karşısındakine kendiliğinden vurur, ama konduğu tur beklerler.`}}function Sq(){let e=Y(`guide`),t=xq();if(e.hidden=!t,document.body.dataset.guide=t?.at??``,!t||e.dataset.text===t.text)return;e.dataset.text=t.text,e.innerHTML=`<p>${t.text}</p><div>${t.ok?`<button type="button" class="ok">${t.ok}</button>`:``}${t.done===bq?``:`<button type="button" class="no">${t.no??`Rehberi kapat`}</button>`}</div>`,t.ok&&(e.querySelector(`.ok`).onclick=t.done);let n=e.querySelector(`.no`);n&&(n.onclick=bq)}var Cq=75,wq=0,Tq=-1;setInterval(()=>{(cI===`net`||pI)&&Q&&eL&&_q()&&vq(()=>eL&&_q());let e=!!pq&&Q?.winner===null&&Tq===Q.turn,t=e?Math.max(0,Math.ceil((wq-Date.now())/1e3)):-1,n=Y(`end`);if(+n.dataset.left===t)return e&&!t&&(!eL&&EI()&&($.classList.contains(`redraw`)&&bB(),mB({type:`pointercancel`}),iB({t:`end`}),nz(`Süren doldu`)),void 0);n.dataset.left=t,n.style.setProperty(`--left`,t/Cq),n.classList.toggle(`timed`,e),n.classList.toggle(`late`,e&&t<=15),e&&EI()&&(t===15&&!eL&&nz(`Son 15 saniye`),t&&t<=5&&G(`tap`))},250);var Eq=[[`akif`,1,0,`front`],[`arhan`,0,0,`front`],[`emre`,2,0,`front`],[`eray`,3,0,`back`],[`serhat`,1,1,`back`],[`hasan`,2,1,`front`],[`kubilay`,3,1,`back`]].map(([e,t,n,r])=>{let i=new rr().add(fz(n),n8(R[e]));return i.children[1].scale.setScalar(pz),i.children[1].position.y=sz,i.position.copy(S9(n,t,r)),i.traverse(e=>e.castShadow=!0),C9.add(i),i});function eJ(e,t,n){cI=e,yG.hidden=e!==`net`&&!pI,document.body.classList.toggle(`big`,o8),bB();for(let e of Eq)e.removeFromParent(),e.children[1].traverse(e=>e.geometry?.dispose());SC(!1),tJ(1.3,t,n)}async function tJ(e=.1,t,n){eL=!0;let r=Q;if(oL=[],await Promise.all([EM(),Promise.race([Promise.all([yb(mL(X)),yb(mL(1-X))]),new Promise(e=>setTimeout(e,1500))])]),r){let e=[...new Set(r.domains.filter(Boolean))];await Promise.all(e.map(e=>aO(e.uid,l8.filter(t=>r.domains[t]===e)))),await Promise.all([...sL.keys()].map(e=>wz.death({uid:e})));for(let e of[...cL.keys()])vz(e)}let i=Z&&wP(Z),a=!1;try{a=!r&&!n&&!Z&&cI!==`duo`&&cI!==`team`&&!localStorage.getItem(`rehber`)}catch{}cI===`bot`&&!Z&&!a?(X=lI,lI=1-X):cI!==`net`&&(X=pI?pI.seat%2:0);let o=i?i.decks:EV(),s=pq?.seed??crypto.getRandomValues(new Uint32Array(1))[0],c=cI===`bot`&&X?[o[1],o[0]]:o,l=i?.rules??(xV?[xV.rule,xV.rule]:void 0);if(Q=hy(t??m4(s),c,l),iW.start({ben:CI(),mod:Z?`sefer`:xV?`gunun`:cI===`net`?rq?`rank`:`net`:cI===`team`&&pI?`takim`:cI,tohum:s,desteler:c,kurallar:l??null,secmece:!!bV,botlar:Q.seats.flatMap((e,t)=>wI(t)?[t]:[]),...pq&&{hamleler:pq.moves}}),rL=iL=Q.players.map(e=>e.hp),iL=[...iL],eW=!1,Y(`plate1`).querySelector(`.rival`)?.remove(),aL=[],yq=a?{}:null,[Tq,wq]=n?[n.turn,Math.max(n.due,Date.now()+2e4)]:[-1,0],Y(`banner`).classList.remove(`on`),pT(`mac`),G(`shuffle`),n){yB(`home room curtain`,`<div class="say"><h1>Maça dönülüyor</h1><p>Hamleler yeniden oynatılıyor.</p><div class="row">${SB(`quit`,`Maçı bırak`)}</div></div>`);let t=!1,r=vq(()=>!t);await aC(e);for(let e of n.moves)await nB(),e.t===`bot`?SK(e.seat):await Tz(h4(Q,e));t=!0,await r,Q.winner===null&&pq&&bB()}else await aC(e);cI===`duo`&&await nW(0),i&&CP(Z).boss&&await eI(rz,Z.foes[Z.at],CP(Z),Q.players[1].roar&&(()=>ak([...sL.values()]))),document.body.classList.remove(`home`),xV&&(Ez(),nz(xV.name),cR(xV.text),await V(1.8)),Q.winner===null&&nz(bI(Q.active)),await nB(),eL=!1,Ez(),pq&&aq&&(cR(aq),aq=``),aB()}var nJ=performance.now(),rJ=!1,iJ=0;for(let e of[`pointermove`,`pointerdown`,`keydown`,`wheel`])addEventListener(e,()=>iJ=performance.now(),{passive:!0,capture:!0});var aJ=()=>$.open&&!$.matches(`.home:not(.curtain), .end`);T9.setAnimationLoop(e=>{if(!rJ)return void(nJ=e);(Q&&eL||h3())&&(iJ=e);let t=e-iJ>1200;if(e-nJ<(t?30:12))return;let n=Math.min(.05,Math.max(0,(e-nJ)/1e3));!t&&!aJ()&&sw(e-nJ),nJ=e,gq||(g3(n),aJ()||(fw(n,Q?eL||Q.domains.some(Boolean):!1),bz()))}),SC(!0),pT(`menu`),await Promise.race([yL,new Promise(e=>setTimeout(e,1e3))])&&await new Promise(()=>{}),_L=!0,oW(),iW.flush(),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&vL()&&rN(vL)});var oJ=new URLSearchParams(location.search).get(`oda`);if(oJ&&o8)hq(),location.reload();else if(oJ)history.replaceState(null,``,location.pathname),hq(),tG(oJ);else if(history.state?.team){let e=history.state.team;history.replaceState(null,``),bV=e.drafted?e:null,e.room?function(e,t,n){xW=t,lK={code:e,host:t,first:n,seat:0,who:[t?{...fK(),host:!0}:null,null,null,null]},wW(`<h1>${t?`Oda açılıyor`:`Odaya giriliyor`}</h1><div class="row">${SB(`quit`,`Vazgeç`)}</div>`),fG(),t?oM(e,EK):rM(e,!1,tq)}(e.room,!!e.host,e.call):eJ(`team`)}else(function(){let e;try{e=JSON.parse(sessionStorage.getItem(`mac`))}catch{}if(!e?.net)return!1;if(e.v!==bW&&o8)return hq(),location.reload(),!0;if(e.v!==bW)return hq(),pV(`Oyun güncellendi, yarım kalan maça dönülemiyor.`),!0;if({me:X,pair:wV,rival:dI,seat:SW,drafting:TW,drafted:bV}=e,dL=r6(e.theirs),fL=e.theirTag,pL={icon:o6(e.theirFace?.icon),ring:s6(e.theirFace?.ring)},xW=e.net.hosting,pq={seed:e.seed,moves:[...e.moves]},e.table){[pI,lK]=[e.table,e.hall];for(let e of pI.who)delete e.bot;bG.innerHTML=e.chat;for(let e of bG.children)e.classList.remove(`new`);return xW?oM(e.net.code,EK,e.net):rM(e.net.code,!1,tq,e.net),eJ(`team`,m4(e.seed),e),!0}rq=e.ranked?{id:e.ranked}:null,sq(),bG.innerHTML=e.chat;for(let e of bG.children)e.classList.remove(`new`);return rM(e.net.code,xW,cK,e.net),eJ(`net`,m4(e.seed),e),!0})()||cV();Y(`load`).className=`arena`,await new Promise(e=>setTimeout(e,60)),await async function(){[uS.value,dS.value]=await ux(T9,l8.map(e=>ax(e,.1))),await v9(C9,mS,T9)}(),await uw(C9).catch(()=>{}),rJ=!0,document.body.classList.add(`shown`),Y(`load`).remove(),fG(),await new Promise(e=>setTimeout(e,1500)),async function(){await uw(new I(sS[0][0].geometry,sS[0][1]));for(let[e,t]of sS)e.material.dispose(),e.material=t}().then(async function(){for(let e in nA)await new Promise(e=>setTimeout(e,400)),await uw(sA(e,`#ffffff`))}).then(function(){let e=new rr;for(let t in lE)e.add(fE(t));for(let t in _E)e.add(xE(t).m.clone());for(let e in TE)eD(e);return e.add(new oo(new ya({map:eD(`vurus`),transparent:!0,depthWrite:!1,depthTest:!1})),new I(tD,new mo({map:eD(`rune`),transparent:!0,depthWrite:!1}))),uw(e)}).then(function(){let e=CA(`#ffffff`),t=wA(e.userData.u);return uw(new rr().add(e,t)).then(()=>{e.userData.free(),t.userData.free()})}).then(async function(){let e=new cp;if(await Promise.all([`arhan-1`,`arhan-2`,`yumruk`].map(t=>e.loadAsync(`./ruh/${t}.webp`).then(e=>{e.colorSpace=O,cD[t]=e}).catch(()=>{}))),cD.bas=dD(`BAS!`),cD.son=dD(`BAAASSS!`),!cD.yumruk)return;let t=new rr,n=new gs(lD.clone(),uD(cD.yumruk,`#fff`),1);n.geometry.setAttribute(`aA`,new cs(new Float32Array(1),1)),t.add(n,...[`arhan-1`,`arhan-2`].map(e=>new I(lD,uD(cD[e],`#fff`,!0))),...[`bas`,`son`].map(e=>new oo(new ya({map:cD[e],transparent:!0,depthTest:!1})))),await uw(t)}).then(function(){let e=[bM().group,xM().group,SM(`#fff`).mesh],t=new rr().add(...e);return uw(t).then(()=>t.traverse(e=>{e.geometry?.dispose()}))});
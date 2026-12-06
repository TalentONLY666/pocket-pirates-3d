(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hr="172",Cc=0,fa=1,Rc=2,bl=1,El=2,Dn=3,On=0,Ze=1,me=2,zn=0,Bi=1,no=2,pa=3,ma=4,Pc=5,ai=100,Ic=101,Lc=102,Dc=103,Uc=104,Nc=200,Fc=201,zc=202,Bc=203,Jo=204,jo=205,Oc=206,kc=207,Hc=208,Gc=209,Vc=210,Wc=211,Xc=212,Yc=213,qc=214,Qo=0,tr=1,er=2,Hi=3,nr=4,ir=5,sr=6,or=7,Tl=0,Zc=1,$c=2,Kn=0,Kc=1,Jc=2,jc=3,Al=4,Qc=5,th=6,eh=7,Cl=300,Gi=301,Vi=302,rr=303,ar=304,co=306,gs=1e3,hi=1001,lr=1002,xn=1003,nh=1004,bs=1005,bn=1006,vo=1007,ui=1008,kn=1009,Rl=1010,Pl=1011,vs=1012,Gr=1013,di=1014,Nn=1015,Zi=1016,Vr=1017,Wr=1018,Wi=1020,Il=35902,Ll=1021,Dl=1022,vn=1023,Ul=1024,Nl=1025,Oi=1026,Xi=1027,Fl=1028,Xr=1029,zl=1030,Yr=1031,qr=1033,Zs=33776,$s=33777,Ks=33778,Js=33779,cr=35840,hr=35841,ur=35842,dr=35843,fr=36196,pr=37492,mr=37496,gr=37808,vr=37809,xr=37810,_r=37811,yr=37812,Mr=37813,wr=37814,Sr=37815,br=37816,Er=37817,Tr=37818,Ar=37819,Cr=37820,Rr=37821,js=36492,Pr=36494,Ir=36495,Bl=36283,Lr=36284,Dr=36285,Ur=36286,ih=3200,sh=3201,Ol=0,oh=1,Zn="",je="srgb",Yi="srgb-linear",io="linear",de="srgb",vi=7680,ga=519,rh=512,ah=513,lh=514,kl=515,ch=516,hh=517,uh=518,dh=519,va=35044,xa="300 es",Fn=2e3,so=2001;class $i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _a=1234567;const cs=Math.PI/180,xs=180/Math.PI;function Ki(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Zr(s,t){return(s%t+t)%t}function fh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ph(s,t,e){return s!==t?(e-s)/(t-s):0}function hs(s,t,e){return(1-e)*s+e*t}function mh(s,t,e,n){return hs(s,t,1-Math.exp(-e*n))}function gh(s,t=1){return t-Math.abs(Zr(s,t*2)-t)}function vh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function _h(s,t){return s+Math.floor(Math.random()*(t-s+1))}function yh(s,t){return s+Math.random()*(t-s)}function Mh(s){return s*(.5-Math.random())}function wh(s){s!==void 0&&(_a=s);let t=_a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sh(s){return s*cs}function bh(s){return s*xs}function Eh(s){return(s&s-1)===0&&s!==0}function Th(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ah(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ch(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ii(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const zt={DEG2RAD:cs,RAD2DEG:xs,generateUUID:Ki,clamp:$t,euclideanModulo:Zr,mapLinear:fh,inverseLerp:ph,lerp:hs,damp:mh,pingpong:gh,smoothstep:vh,smootherstep:xh,randInt:_h,randFloat:yh,randFloatSpread:Mh,seededRandom:wh,degToRad:Sh,radToDeg:bh,isPowerOfTwo:Eh,ceilPowerOfTwo:Th,floorPowerOfTwo:Ah,setQuaternionFromProperEuler:Ch,normalize:Ge,denormalize:Ii};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,i,o,r,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],y=i[4],x=i[7],C=i[2],E=i[5],R=i[8];return o[0]=r*v+a*_+l*C,o[3]=r*m+a*y+l*E,o[6]=r*p+a*x+l*R,o[1]=c*v+h*_+u*C,o[4]=c*m+h*y+u*E,o[7]=c*p+h*x+u*R,o[2]=d*v+f*_+g*C,o[5]=d*m+f*y+g*E,o[8]=d*p+f*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*o-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xo.makeScale(t,e)),this}rotate(t){return this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xo=new Yt;function Hl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function oo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rh(){const s=oo("canvas");return s.style.display="block",s}const ya={};function Li(s){s in ya||(ya[s]=!0,console.warn(s))}function Ph(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Ih(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ma=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wa=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dh(){const s={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===de&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===de&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Yi]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Ma,fromXYZ:wa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Ma,fromXYZ:wa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),s}const re=Dh();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xi;class Uh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xi===void 0&&(xi=oo("canvas")),xi.width=t.width,xi.height=t.height;const n=xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Bn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nh=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(_o(i[r].image)):o.push(_o(i[r]))}else o=_o(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function _o(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fh=0;class We extends $i{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=hi,i=hi,o=bn,r=ui,a=vn,l=kn,c=We.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Ki(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Cl;We.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,C=(p+1)/2,E=(h+d)/4,R=(u+v)/4,I=(g+m)/4;return y>x&&y>C?y<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(y),i=E/n,o=R/n):x>C?x<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(x),n=E/i,o=I/i):C<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(C),n=R/o,i=I/o),this.set(n,i,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zh extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Gl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends zh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vl extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bh extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _s{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),E=Math.atan2(C,p*_);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}const x=a*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yo=new A,Sa=new _s;class ys{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,fn):fn.fromBufferAttribute(o,r),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),Ts.subVectors(this.max,ts),_i.subVectors(t.a,ts),yi.subVectors(t.b,ts),Mi.subVectors(t.c,ts),Hn.subVectors(yi,_i),Gn.subVectors(Mi,yi),ti.subVectors(_i,Mi);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ti.z,ti.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ti.z,0,-ti.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ti.y,ti.x,0];return!Mo(e,_i,yi,Mi,Ts)||(e=[1,0,0,0,1,0,0,0,1],!Mo(e,_i,yi,Mi,Ts))?!1:(As.crossVectors(Hn,Gn),e=[As.x,As.y,As.z],Mo(e,_i,yi,Mi,Ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new A,new A,new A,new A,new A,new A,new A,new A],fn=new A,Es=new ys,_i=new A,yi=new A,Mi=new A,Hn=new A,Gn=new A,ti=new A,ts=new A,Ts=new A,As=new A,ei=new A;function Mo(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ei.fromArray(s,o);const a=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Oh=new ys,es=new A,wo=new A;class $r{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Oh.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(es,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(wo)),this.expandByPoint(es.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new A,So=new A,Cs=new A,Vn=new A,bo=new A,Rs=new A,Eo=new A;class Wl{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){So.copy(t).add(e).multiplyScalar(.5),Cs.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(So);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Cs),a=Vn.dot(this.direction),l=-Vn.dot(Cs),c=Vn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(So).addScaledVector(Cs,d),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,i,o){bo.subVectors(e,t),Rs.subVectors(n,t),Eo.crossVectors(bo,Rs);let r=this.direction.dot(Eo),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Rs.crossVectors(Vn,Rs));if(l<0)return null;const c=a*this.direction.dot(bo.cross(Vn));if(c<0||l+c>r)return null;const h=-a*Vn.dot(Eo);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,i,o,r,a,l,c,h,u,d,f,g,v,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,i,o,r,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/wi.setFromMatrixColumn(t,0).length(),o=1/wi.setFromMatrixColumn(t,1).length(),r=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kh,t,Hh)}lookAt(t,e,n){const i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Wn.crossVectors(n,Ke),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Wn.crossVectors(n,Ke)),Wn.normalize(),Ps.crossVectors(Ke,Wn),i[0]=Wn.x,i[4]=Ps.x,i[8]=Ke.x,i[1]=Wn.y,i[5]=Ps.y,i[9]=Ke.y,i[2]=Wn.z,i[6]=Ps.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],y=n[7],x=n[11],C=n[15],E=i[0],R=i[4],I=i[8],S=i[12],M=i[1],L=i[5],k=i[9],H=i[13],O=i[2],W=i[6],F=i[10],Z=i[14],B=i[3],J=i[7],lt=i[11],_t=i[15];return o[0]=r*E+a*M+l*O+c*B,o[4]=r*R+a*L+l*W+c*J,o[8]=r*I+a*k+l*F+c*lt,o[12]=r*S+a*H+l*Z+c*_t,o[1]=h*E+u*M+d*O+f*B,o[5]=h*R+u*L+d*W+f*J,o[9]=h*I+u*k+d*F+f*lt,o[13]=h*S+u*H+d*Z+f*_t,o[2]=g*E+v*M+m*O+p*B,o[6]=g*R+v*L+m*W+p*J,o[10]=g*I+v*k+m*F+p*lt,o[14]=g*S+v*H+m*Z+p*_t,o[3]=_*E+y*M+x*O+C*B,o[7]=_*R+y*L+x*W+C*J,o[11]=_*I+y*k+x*F+C*lt,o[15]=_*S+y*H+x*Z+C*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+o*r*d-i*r*f+i*c*h-o*l*h)+m*(+e*c*u-e*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,x=h*v*c-g*u*c+g*a*f-r*v*f-h*a*p+r*u*p,C=g*u*l-h*v*l-g*a*d+r*v*d+h*a*m-r*u*m,E=e*_+n*y+i*x+o*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=_*R,t[1]=(v*d*o-u*m*o-v*i*f+n*m*f+u*i*p-n*d*p)*R,t[2]=(a*m*o-v*l*o+v*i*c-n*m*c-a*i*p+n*l*p)*R,t[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*f-n*l*f)*R,t[4]=y*R,t[5]=(h*m*o-g*d*o+g*i*f-e*m*f-h*i*p+e*d*p)*R,t[6]=(g*l*o-r*m*o-g*i*c+e*m*c+r*i*p-e*l*p)*R,t[7]=(r*d*o-h*l*o+h*i*c-e*d*c-r*i*f+e*l*f)*R,t[8]=x*R,t[9]=(g*u*o-h*v*o-g*n*f+e*v*f+h*n*p-e*u*p)*R,t[10]=(r*v*o-g*a*o+g*n*c-e*v*c-r*n*p+e*a*p)*R,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*f-e*a*f)*R,t[12]=C*R,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*R,t[14]=(g*a*i-r*v*i-g*n*l+e*v*l+r*n*m-e*a*m)*R,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,g=o*u,v=r*h,m=r*u,p=a*u,_=l*c,y=l*h,x=l*u,C=n.x,E=n.y,R=n.z;return i[0]=(1-(v+p))*C,i[1]=(f+x)*C,i[2]=(g-y)*C,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+p))*E,i[6]=(m+_)*E,i[7]=0,i[8]=(g+y)*R,i[9]=(m-_)*R,i[10]=(1-(d+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=wi.set(i[0],i[1],i[2]).length();const r=wi.set(i[4],i[5],i[6]).length(),a=wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const c=1/o,h=1/r,u=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Fn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Fn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===so)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Fn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*c,f=(n+i)*h;let g,v;if(a===Fn)g=(r+o)*u,v=-2*u;else if(a===so)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new A,pn=new ve,kh=new A(0,0,0),Hh=new A(1,1,1),Wn=new A,Ps=new A,Ke=new A,ba=new ve,Ea=new _s;class En{constructor(t=0,e=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ba.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ba,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ea.setFromEuler(this),this.setFromQuaternion(Ea,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Kr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gh=0;const Ta=new A,Si=new _s,Pn=new ve,Is=new A,ns=new A,Vh=new A,Wh=new _s,Aa=new A(1,0,0),Ca=new A(0,1,0),Ra=new A(0,0,1),Pa={type:"added"},Xh={type:"removed"},bi={type:"childadded",child:null},To={type:"childremoved",child:null};class Te extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new A,e=new En,n=new _s,i=new A(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new Yt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(Aa,t)}rotateY(t){return this.rotateOnAxis(Ca,t)}rotateZ(t){return this.rotateOnAxis(Ra,t)}translateOnAxis(t,e){return Ta.copy(t).applyQuaternion(this.quaternion),this.position.add(Ta.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Aa,t)}translateY(t){return this.translateOnAxis(Ca,t)}translateZ(t){return this.translateOnAxis(Ra,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ns,Is,this.up):Pn.lookAt(Is,ns,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Si.setFromRotationMatrix(Pn),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pa),bi.child=t,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xh),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pa),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Vh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new A(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new A,In=new A,Ao=new A,Ln=new A,Ei=new A,Ti=new A,Ia=new A,Co=new A,Ro=new A,Po=new A,Io=new fe,Lo=new fe,Do=new fe;class gn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){mn.subVectors(i,e),In.subVectors(n,e),Ao.subVectors(t,e);const r=mn.dot(mn),a=mn.dot(In),l=mn.dot(Ao),c=In.dot(In),h=In.dot(Ao),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ln.x),l.addScaledVector(r,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Io.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Io.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,n),Do.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Io,o.x),r.addScaledVector(Lo,o.y),r.addScaledVector(Do,o.z),r}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),In.subVectors(t,e),mn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),mn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Ei.subVectors(i,n),Ti.subVectors(o,n),Co.subVectors(t,n);const l=Ei.dot(Co),c=Ti.dot(Co);if(l<=0&&c<=0)return e.copy(n);Ro.subVectors(t,i);const h=Ei.dot(Ro),u=Ti.dot(Ro);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ei,r);Po.subVectors(t,o);const f=Ei.dot(Po),g=Ti.dot(Po);if(g>=0&&f<=g)return e.copy(o);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ti,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ia.subVectors(o,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Ia,a);const p=1/(m+v+d);return r=v*p,a=d*p,e.copy(n).addScaledVector(Ei,r).addScaledVector(Ti,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Uo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Zr(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Uo(r,o,t+1/3),this.g=Uo(r,o,t),this.b=Uo(r,o,t-1/3)}return re.toWorkingColorSpace(this,i),this}setStyle(t,e=je){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=Xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return re.fromWorkingColorSpace(Be.copy(this),t),Math.round($t(Be.r*255,0,255))*65536+Math.round($t(Be.g*255,0,255))*256+Math.round($t(Be.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,o=Be.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=je){re.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Ls);const n=hs(Xn.h,Ls.h,e),i=hs(Xn.s,Ls.s,e),o=hs(Xn.l,Ls.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new kt;kt.NAMES=Xl;let Yh=0;class Ms extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Bi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=jo,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ga&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pe extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new A,Ds=new gt;class nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),o=Ge(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==va&&(t.usage=this.usage),t}}class Yl extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ql extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qh=0;const rn=new ve,No=new Te,Ai=new A,Je=new ys,is=new ys,De=new A;class Oe extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hl(t)?ql:Yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Yt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Je.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];is.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(Je.min,is.min),Je.expandByPoint(De),De.addVectors(Je.max,is.max),Je.expandByPoint(De)):(Je.expandByPoint(is.min),Je.expandByPoint(is.max))}Je.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)De.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(De));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(Ai.fromBufferAttribute(t,c),De.add(Ai)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new A,l[I]=new A;const c=new A,h=new A,u=new A,d=new gt,f=new gt,g=new gt,v=new A,m=new A;function p(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,I),f.fromBufferAttribute(o,S),g.fromBufferAttribute(o,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(v),a[S].add(v),a[M].add(v),l[I].add(m),l[S].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,S=_.length;I<S;++I){const M=_[I],L=M.start,k=M.count;for(let H=L,O=L+k;H<O;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new A,x=new A,C=new A,E=new A;function R(I){C.fromBufferAttribute(i,I),E.copy(C);const S=a[I];y.copy(S),y.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(E,S);const L=x.dot(l[I])<0?-1:1;r.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,S=_.length;I<S;++I){const M=_[I],L=M.start,k=M.count;for(let H=L,O=L+k;H<O;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new A,o=new A,r=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new nn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const La=new ve,ni=new Wl,Us=new $r,Da=new A,Ns=new A,Fs=new A,zs=new A,Fo=new A,Bs=new A,Ua=new A,Os=new A;class T extends Te{constructor(t=new Oe,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){Bs.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Fo.fromBufferAttribute(u,t),r?Bs.addScaledVector(Fo,h):Bs.addScaledVector(Fo.sub(e),h))}e.add(Bs)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(o),ni.copy(t.ray).recast(t.near),!(Us.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Us,Da)===null||ni.origin.distanceToSquared(Da)>(t.far-t.near)**2))&&(La.copy(o).invert(),ni.copy(t.ray).applyMatrix4(La),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=y;x<C;x+=3){const E=a.getX(x),R=a.getX(x+1),I=a.getX(x+2);i=ks(this,p,t,n,c,h,u,E,R,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=ks(this,r,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=y;x<C;x+=3){const E=x,R=x+1,I=x+2;i=ks(this,p,t,n,c,h,u,E,R,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;i=ks(this,r,t,n,c,h,u,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Zh(s,t,e,n,i,o,r,a){let l;if(t.side===Ze?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===On,a),l===null)return null;Os.copy(a),Os.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Os);return c<e.near||c>e.far?null:{distance:c,point:Os.clone(),object:s}}function ks(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,Ns),s.getVertexPosition(l,Fs),s.getVertexPosition(c,zs);const h=Zh(s,t,e,n,Ns,Fs,zs,Ua);if(h){const u=new A;gn.getBarycoord(Ua,Ns,Fs,zs,u),i&&(h.uv=gn.getInterpolatedAttribute(i,a,l,c,u,new gt)),o&&(h.uv1=gn.getInterpolatedAttribute(o,a,l,c,u,new gt)),r&&(h.normal=gn.getInterpolatedAttribute(r,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new A,materialIndex:0};gn.getNormal(Ns,Fs,zs,d.normal),h.face=d,h.barycoord=u}return h}class Tt extends Oe{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(v,m,p,_,y,x,C,E,R,I,S){const M=x/R,L=C/I,k=x/2,H=C/2,O=E/2,W=R+1,F=I+1;let Z=0,B=0;const J=new A;for(let lt=0;lt<F;lt++){const _t=lt*L-H;for(let Bt=0;Bt<W;Bt++){const Kt=Bt*M-k;J[v]=Kt*_,J[m]=_t*y,J[p]=O,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=E>0?1:-1,h.push(J.x,J.y,J.z),u.push(Bt/R),u.push(1-lt/I),Z+=1}}for(let lt=0;lt<I;lt++)for(let _t=0;_t<R;_t++){const Bt=d+_t+W*lt,Kt=d+_t+W*(lt+1),K=d+(_t+1)+W*(lt+1),nt=d+(_t+1)+W*lt;l.push(Bt,Kt,nt),l.push(Kt,K,nt),B+=6}a.addGroup(f,B,S),f+=B,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=qi(s[e]);for(const i in n)t[i]=n[i]}return t}function $h(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Zl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const $l={clone:qi,merge:Ve};var Kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kh,this.fragmentShader=Jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=$h(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kl extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new A,Na=new gt,Fa=new gt;class Qe extends Kl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Na,Fa),e.subVectors(Fa,Na)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Ri=1;class jh extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Qe(Ci,Ri,t,e);i.layers=this.layers,this.add(i);const o=new Qe(Ci,Ri,t,e);o.layers=this.layers,this.add(o);const r=new Qe(Ci,Ri,t,e);r.layers=this.layers,this.add(r);const a=new Qe(Ci,Ri,t,e);a.layers=this.layers,this.add(a);const l=new Qe(Ci,Ri,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Ci,Ri,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jl extends We{constructor(t,e,n,i,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qh extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tt(5,5,5),o=new hn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:zn});o.uniforms.tEquirect.value=e;const r=new T(i,o),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=bn),new jh(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class Jr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new Jr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tu extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const zo=new A,eu=new A,nu=new Yt;class qn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=zo.subVectors(n,e).cross(eu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(zo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nu.getNormalMatrix(t),i=this.coplanarPoint(zo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new $r,Hs=new A;class jr{constructor(t=new qn,e=new qn,n=new qn,i=new qn,o=new qn,r=new qn){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],_=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-o,d-c,m-f,x-p).normalize(),n[1].setComponents(l+o,d+c,m+f,x+p).normalize(),n[2].setComponents(l+r,d+h,m+g,x+_).normalize(),n[3].setComponents(l-r,d-h,m-g,x-_).normalize(),n[4].setComponents(l-a,d-u,m-v,x-y).normalize(),e===Fn)n[5].setComponents(l+a,d+u,m+v,x+y).normalize();else if(e===so)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Hs.x=i.normal.x>0?t.max.x:t.min.x,Hs.y=i.normal.y>0?t.max.y:t.min.y,Hs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ot extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}class iu extends We{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jl extends We{constructor(t,e,n,i,o,r,a,l,c,h=Oi){if(h!==Oi&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=di),n===void 0&&h===Xi&&(n=Wi),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new gt:new A);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,i=[],o=[],r=[],a=new A,l=new ve;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new A)}o[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($t(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos($t(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qr extends Tn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class su extends Qr{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ta(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const Gs=new A,Bo=new ta,Oo=new ta,ko=new ta;class ou extends Tn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(Gs.subVectors(i[0],i[1]).add(i[0]),c=Gs);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(Gs.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Bo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Oo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),ko.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Oo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ko.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Bo.calc(l),Oo.calc(l),ko.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function za(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function ru(s,t){const e=1-s;return e*e*t}function au(s,t){return 2*(1-s)*s*t}function lu(s,t){return s*s*t}function us(s,t,e,n){return ru(s,t)+au(s,e)+lu(s,n)}function cu(s,t){const e=1-s;return e*e*e*t}function hu(s,t){const e=1-s;return 3*e*e*s*t}function uu(s,t){return 3*(1-s)*s*s*t}function du(s,t){return s*s*s*t}function ds(s,t,e,n,i){return cu(s,t)+hu(s,e)+uu(s,n)+du(s,i)}class Ql extends Tn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ds(t,i.x,o.x,r.x,a.x),ds(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fu extends Tn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ds(t,i.x,o.x,r.x,a.x),ds(t,i.y,o.y,r.y,a.y),ds(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tc extends Tn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends Tn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ec extends Tn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(us(t,i.x,o.x,r.x),us(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Tn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(us(t,i.x,o.x,r.x),us(t,i.y,o.y,r.y),us(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nc extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(za(a,l.x,c.x,h.x,u.x),za(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var Ba=Object.freeze({__proto__:null,ArcCurve:su,CatmullRomCurve3:ou,CubicBezierCurve:Ql,CubicBezierCurve3:fu,EllipseCurve:Qr,LineCurve:tc,LineCurve3:pu,QuadraticBezierCurve:ec,QuadraticBezierCurve3:mu,SplineCurve:nc});class gu extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ba[i.type]().fromJSON(i))}return this}}class vu extends gu{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new tc(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new ec(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new Ql(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new Qr(t,e,n,i,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ea extends Oe{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=$t(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new A,d=new gt,f=new A,g=new A,v=new A;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const y=n+_*h*i,x=Math.sin(y),C=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*C,r.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),a.push(d.x,d.y);const R=l[3*E+0]*x,I=l[3*E+1],S=l[3*E+0]*C;c.push(R,I,S)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,C=x,E=x+t.length,R=x+t.length+1,I=x+1;o.push(C,E,I),o.push(R,I,E)}this.setIndex(o),this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.points,t.segments,t.phiStart,t.phiLength)}}class Ee extends ea{constructor(t=1,e=1,n=4,i=8){const o=new vu;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Ee(t.radius,t.length,t.capSegments,t.radialSegments)}}class na extends Oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new A,h=new gt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xt extends Oe{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function _(){const x=new A,C=new A;let E=0;const R=(e-t)/n;for(let I=0;I<=o;I++){const S=[],M=I/o,L=M*(e-t)+t;for(let k=0;k<=i;k++){const H=k/i,O=H*l+a,W=Math.sin(O),F=Math.cos(O);C.x=L*W,C.y=-M*n+m,C.z=L*F,u.push(C.x,C.y,C.z),x.set(W,R,F).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-M),S.push(g++)}v.push(S)}for(let I=0;I<i;I++)for(let S=0;S<o;S++){const M=v[S][I],L=v[S+1][I],k=v[S+1][I+1],H=v[S][I+1];(t>0||S!==0)&&(h.push(M,L,H),E+=3),(e>0||S!==o-1)&&(h.push(L,k,H),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){const C=g,E=new gt,R=new A;let I=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const O=k/i*l+a,W=Math.cos(O),F=Math.sin(O);R.x=S*F,R.y=m*M,R.z=S*W,u.push(R.x,R.y,R.z),d.push(0,M,0),E.x=W*.5+.5,E.y=F*.5*M+.5,f.push(E.x,E.y),g++}for(let k=0;k<i;k++){const H=C+k,O=L+k;x===!0?h.push(O,O+1,H):h.push(O+1,O,H),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class we extends xt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new we(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ho extends Oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(o.slice(),3)),this.setAttribute("uv",new ce(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new A,x=new A,C=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],x),f(e[E+2],C),l(y,x,C,_)}function l(_,y,x,C){const E=C+1,R=[];for(let I=0;I<=E;I++){R[I]=[];const S=_.clone().lerp(x,I/E),M=y.clone().lerp(x,I/E),L=E-I;for(let k=0;k<=L;k++)k===0&&I===E?R[I][k]=S:R[I][k]=S.clone().lerp(M,k/L)}for(let I=0;I<E;I++)for(let S=0;S<2*(E-I)-1;S++){const M=Math.floor(S/2);S%2===0?(d(R[I][M+1]),d(R[I+1][M]),d(R[I][M])):(d(R[I][M+1]),d(R[I+1][M+1]),d(R[I+1][M]))}}function c(_){const y=new A;for(let x=0;x<o.length;x+=3)y.x=o[x+0],y.y=o[x+1],y.z=o[x+2],y.normalize().multiplyScalar(_),o[x+0]=y.x,o[x+1]=y.y,o[x+2]=y.z}function h(){const _=new A;for(let y=0;y<o.length;y+=3){_.x=o[y+0],_.y=o[y+1],_.z=o[y+2];const x=m(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;r.push(x,1-C)}g(),u()}function u(){for(let _=0;_<r.length;_+=6){const y=r[_+0],x=r[_+2],C=r[_+4],E=Math.max(y,x,C),R=Math.min(y,x,C);E>.9&&R<.1&&(y<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),C<.2&&(r[_+4]+=1))}}function d(_){o.push(_.x,_.y,_.z)}function f(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const _=new A,y=new A,x=new A,C=new A,E=new gt,R=new gt,I=new gt;for(let S=0,M=0;S<o.length;S+=9,M+=6){_.set(o[S+0],o[S+1],o[S+2]),y.set(o[S+3],o[S+4],o[S+5]),x.set(o[S+6],o[S+7],o[S+8]),E.set(r[M+0],r[M+1]),R.set(r[M+2],r[M+3]),I.set(r[M+4],r[M+5]),C.copy(_).add(y).add(x).divideScalar(3);const L=m(C);v(E,M+0,_,L),v(R,M+2,y,L),v(I,M+4,x,L)}}function v(_,y,x,C){C<0&&_.x===1&&(r[y]=_.x-1),x.x===0&&x.z===0&&(r[y]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.vertices,t.indices,t.radius,t.details)}}class ro extends ho{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ro(t.radius,t.detail)}}class Re extends ho{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Re(t.radius,t.detail)}}class Pe extends Oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-r;for(let y=0;y<c;y++){const x=y*u-o;g.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const y=_+c*p,x=_+c*(p+1),C=_+1+c*(p+1),E=_+1+c*p;f.push(y,x,E),f.push(x,C,E)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.widthSegments,t.heightSegments)}}class cn extends Oe{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new A,g=new gt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=o+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,y=_,x=_+n+1,C=_+n+2,E=_+1;a.push(y,x,E),a.push(x,C,E)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pt extends Oe{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const E=C/e;u.x=-t*Math.cos(i+E*o)*Math.sin(r+y*a),u.y=t*Math.cos(r+y*a),u.z=t*Math.sin(i+E*o)*Math.sin(r+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+x,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=h[p][_+1],x=h[p][_],C=h[p+1][_],E=h[p+1][_+1];(p!==0||r>0)&&f.push(y,x,E),(p!==n-1||l<Math.PI)&&f.push(x,C,E)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _e extends Oe{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,_=(i+1)*f+g;r.push(v,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fi extends Ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xu extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _u extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ia extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yu extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ho=new ve,Oa=new A,ka=new A;class ic{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oa.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oa),ka.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ka),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ha=new ve,ss=new A,Go=new A;class Mu extends ic{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ss.setFromMatrixPosition(t.matrixWorld),n.position.copy(ss),Go.copy(n.position),Go.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Go),n.updateMatrixWorld(),i.makeTranslation(-ss.x,-ss.y,-ss.z),Ha.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha)}}class en extends ia{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sa extends Kl{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wu extends ic{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ga extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new wu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Su extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class sc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Va(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Va();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Va(){return performance.now()}const Wa=new ve;class bu{constructor(t,e,n=0,i=1/0){this.ray=new Wl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wa.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wa),this}intersectObject(t,e=!0,n=[]){return Nr(t,this,n,e),n.sort(Xa),n}intersectObjects(t,e=!0,n=[]){for(let i=0,o=t.length;i<o;i++)Nr(t[i],this,n,e);return n.sort(Xa),n}}function Xa(s,t){return s.distance-t.distance}function Nr(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let r=0,a=o.length;r<a;r++)Nr(o[r],t,e,!0)}}function Ya(s,t,e,n){const i=Eu(n);switch(e){case Ll:return s*t;case Ul:return s*t;case Nl:return s*t*2;case Fl:return s*t/i.components*i.byteLength;case Xr:return s*t/i.components*i.byteLength;case zl:return s*t*2/i.components*i.byteLength;case Yr:return s*t*2/i.components*i.byteLength;case Dl:return s*t*3/i.components*i.byteLength;case vn:return s*t*4/i.components*i.byteLength;case qr:return s*t*4/i.components*i.byteLength;case Zs:case $s:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ks:case Js:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hr:case dr:return Math.max(s,16)*Math.max(t,8)/4;case cr:case ur:return Math.max(s,8)*Math.max(t,8)/2;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _r:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case br:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Er:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ar:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Cr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case js:case Pr:case Ir:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bl:case Lr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Dr:case Ur:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Eu(s){switch(s){case kn:case Rl:return{byteLength:1,components:1};case vs:case Pl:case Zi:return{byteLength:2,components:1};case Vr:case Wr:return{byteLength:2,components:4};case di:case Gr:case Nn:return{byteLength:4,components:1};case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oc(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Tu(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ku=`#define PI 3.141592653589793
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
} // validated`,Ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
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
}`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xd=`uniform bool receiveShadow;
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
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bd=`PhysicalMaterial material;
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
#endif`,Ed=`struct PhysicalMaterial {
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
}`,Td=`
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,df=`float getShadowMask() {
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cf=`uniform sampler2D t2D;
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,Nf=`#define DISTANCE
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
}`,Ff=`#define DISTANCE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Vf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
}`,Xf=`#define MATCAP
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
}`,Yf=`#define MATCAP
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
}`,qf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,$f=`#define PHONG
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
}`,Kf=`#define PHONG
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
}`,Jf=`#define STANDARD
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
}`,jf=`#define STANDARD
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
}`,Qf=`#define TOON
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
}`,tp=`#define TOON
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,op=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Au,alphahash_pars_fragment:Cu,alphamap_fragment:Ru,alphamap_pars_fragment:Pu,alphatest_fragment:Iu,alphatest_pars_fragment:Lu,aomap_fragment:Du,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:Fu,begin_vertex:zu,beginnormal_vertex:Bu,bsdfs:Ou,iridescence_fragment:ku,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Gu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:Yu,color_pars_fragment:qu,color_pars_vertex:Zu,color_vertex:$u,common:Ku,cube_uv_reflection_fragment:Ju,defaultnormal_vertex:ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:od,envmap_common_pars_fragment:rd,envmap_pars_fragment:ad,envmap_pars_vertex:ld,envmap_physical_pars_fragment:_d,envmap_vertex:cd,fog_vertex:hd,fog_pars_vertex:ud,fog_fragment:dd,fog_pars_fragment:fd,gradientmap_pars_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:vd,lights_pars_begin:xd,lights_toon_fragment:yd,lights_toon_pars_fragment:Md,lights_phong_fragment:wd,lights_phong_pars_fragment:Sd,lights_physical_fragment:bd,lights_physical_pars_fragment:Ed,lights_fragment_begin:Td,lights_fragment_maps:Ad,lights_fragment_end:Cd,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:Pd,logdepthbuf_pars_vertex:Id,logdepthbuf_vertex:Ld,map_fragment:Dd,map_pars_fragment:Ud,map_particle_fragment:Nd,map_particle_pars_fragment:Fd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Bd,morphinstance_vertex:Od,morphcolor_vertex:kd,morphnormal_vertex:Hd,morphtarget_pars_vertex:Gd,morphtarget_vertex:Vd,normal_fragment_begin:Wd,normal_fragment_maps:Xd,normal_pars_fragment:Yd,normal_pars_vertex:qd,normal_vertex:Zd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:Jd,clearcoat_pars_fragment:jd,iridescence_pars_fragment:Qd,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:of,dithering_pars_fragment:rf,roughnessmap_fragment:af,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:hf,shadowmap_vertex:uf,shadowmask_pars_fragment:df,skinbase_vertex:ff,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:vf,specularmap_pars_fragment:xf,tonemapping_fragment:_f,tonemapping_pars_fragment:yf,transmission_fragment:Mf,transmission_pars_fragment:wf,uv_pars_fragment:Sf,uv_pars_vertex:bf,uv_vertex:Ef,worldpos_vertex:Tf,background_vert:Af,background_frag:Cf,backgroundCube_vert:Rf,backgroundCube_frag:Pf,cube_vert:If,cube_frag:Lf,depth_vert:Df,depth_frag:Uf,distanceRGBA_vert:Nf,distanceRGBA_frag:Ff,equirect_vert:zf,equirect_frag:Bf,linedashed_vert:Of,linedashed_frag:kf,meshbasic_vert:Hf,meshbasic_frag:Gf,meshlambert_vert:Vf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:Yf,meshnormal_vert:qf,meshnormal_frag:Zf,meshphong_vert:$f,meshphong_frag:Kf,meshphysical_vert:Jf,meshphysical_frag:jf,meshtoon_vert:Qf,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:op,sprite_frag:rp},ct={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ve([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ve([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ve([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ve([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ve([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ve([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ve([ct.points,ct.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ve([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ve([ct.common,ct.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ve([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ve([ct.sprite,ct.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ve([ct.common,ct.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ve([ct.lights,ct.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Sn.physical={uniforms:Ve([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Vs={r:0,b:0,g:0},si=new En,ap=new ve;function lp(s,t,e,n,i,o,r){const a=new kt(0);let l=o===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const C=g(y);C===null?p(a,l):C&&C.isColor&&(p(C,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const C=g(x);C&&(C.isCubeTexture||C.mapping===co)?(h===void 0&&(h=new T(new Tt(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:qi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),si.copy(x.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(si)),h.material.toneMapped=re.getTransfer(C.colorSpace)!==de,(u!==C||d!==C.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new T(new Pe(2,2),new hn({name:"BackgroundMaterial",uniforms:qi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=re.getTransfer(C.colorSpace)!==de,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Vs,Zl(s)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,x,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:_}}function cp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(M,L,k,H,O){let W=!1;const F=u(H,k,L);o!==F&&(o=F,c(o.object)),W=f(M,H,k,O),W&&g(M,H,k,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,x(M,L,k,H),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,k){const H=k.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let W=O[L.id];W===void 0&&(W={},O[L.id]=W);let F=W[H];return F===void 0&&(F=d(l()),W[H]=F),F}function d(M){const L=[],k=[],H=[];for(let O=0;O<e;O++)L[O]=0,k[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,L,k,H){const O=o.attributes,W=L.attributes;let F=0;const Z=k.getAttributes();for(const B in Z)if(Z[B].location>=0){const lt=O[B];let _t=W[B];if(_t===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;F++}return o.attributesNum!==F||o.index!==H}function g(M,L,k,H){const O={},W=L.attributes;let F=0;const Z=k.getAttributes();for(const B in Z)if(Z[B].location>=0){let lt=W[B];lt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));const _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),O[B]=_t,F++}o.attributes=O,o.attributesNum=F,o.index=H}function v(){const M=o.newAttributes;for(let L=0,k=M.length;L<k;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const k=o.newAttributes,H=o.enabledAttributes,O=o.attributeDivisors;k[M]=1,H[M]===0&&(s.enableVertexAttribArray(M),H[M]=1),O[M]!==L&&(s.vertexAttribDivisor(M,L),O[M]=L)}function _(){const M=o.newAttributes,L=o.enabledAttributes;for(let k=0,H=L.length;k<H;k++)L[k]!==M[k]&&(s.disableVertexAttribArray(k),L[k]=0)}function y(M,L,k,H,O,W,F){F===!0?s.vertexAttribIPointer(M,L,k,O,W):s.vertexAttribPointer(M,L,k,H,O,W)}function x(M,L,k,H){v();const O=H.attributes,W=k.getAttributes(),F=L.defaultAttributeValues;for(const Z in W){const B=W[Z];if(B.location>=0){let J=O[Z];if(J===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){const lt=J.normalized,_t=J.itemSize,Bt=t.get(J);if(Bt===void 0)continue;const Kt=Bt.buffer,K=Bt.type,nt=Bt.bytesPerElement,ht=K===s.INT||K===s.UNSIGNED_INT||J.gpuType===Gr;if(J.isInterleavedBufferAttribute){const at=J.data,Ct=at.stride,Dt=J.offset;if(at.isInstancedInterleavedBuffer){for(let it=0;it<B.locationSize;it++)p(B.location+it,at.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let it=0;it<B.locationSize;it++)m(B.location+it);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let it=0;it<B.locationSize;it++)y(B.location+it,_t/B.locationSize,K,lt,Ct*nt,(Dt+_t/B.locationSize*it)*nt,ht)}else{if(J.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)p(B.location+at,J.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let at=0;at<B.locationSize;at++)m(B.location+at);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let at=0;at<B.locationSize;at++)y(B.location+at,_t/B.locationSize,K,lt,_t*nt,_t/B.locationSize*at*nt,ht)}}else if(F!==void 0){const lt=F[Z];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(B.location,lt);break;case 3:s.vertexAttrib3fv(B.location,lt);break;case 4:s.vertexAttrib4fv(B.location,lt);break;default:s.vertexAttrib1fv(B.location,lt)}}}}_()}function C(){I();for(const M in n){const L=n[M];for(const k in L){const H=L[k];for(const O in H)h(H[O].object),delete H[O];delete L[k]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const k in L){const H=L[k];for(const O in H)h(H[O].object),delete H[O];delete L[k]}delete n[M.id]}function R(M){for(const L in n){const k=n[L];if(k[M.id]===void 0)continue;const H=k[M.id];for(const O in H)h(H[O].object),delete H[O];delete k[M.id]}}function I(){S(),r=!0,o!==i&&(o=i,c(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function hp(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function up(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){return!(R!==vn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==kn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!I)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:C,maxSamples:E}}function dp(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new qn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):c();else{const _=o?0:n,y=_*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let C=0;C!==y;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)r.copy(u[y]).applyMatrix4(_,a),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function fp(s){let t=new WeakMap;function e(r,a){return a===rr?r.mapping=Gi:a===ar&&(r.mapping=Vi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===rr||a===ar)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Qh(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Fi=4,qa=[.125,.215,.35,.446,.526,.582],li=20,Vo=new sa,Za=new kt;let Wo=null,Xo=0,Yo=0,qo=!1;const ri=(1+Math.sqrt(5))/2,Pi=1/ri,$a=[new A(-ri,Pi,0),new A(ri,Pi,0),new A(-Pi,0,ri),new A(Pi,0,ri),new A(0,ri,-Pi),new A(0,ri,Pi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wo,Xo,Yo),this._renderer.xr.enabled=qo,t.scissorTest=!1,Ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Zi,format:vn,colorSpace:Yi,depthBuffer:!1},i=Ja(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ja(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pp(o)),this._blurMaterial=mp(o,t,e)}return i}_compileMaterial(t){const e=new T(this._lodPlanes[0],t);this._renderer.compile(e,Vo)}_sceneToCubeUV(t,e,n,i){const a=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Za),h.toneMapping=Kn,h.autoClear=!1;const f=new pe({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new T(new Tt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Za),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;Ws(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gi||t.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ja());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new T(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Ws(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=$a[(i-o-1)%$a.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new T(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*li-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):li;m>li&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const p=[];let _=0;for(let R=0;R<li;++R){const I=R/v,S=Math.exp(-I*I/2);p.push(S),R===0?_+=S:R<m&&(_+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[i],C=3*x*(i>y-Fi?i-y+Fi:0),E=4*(this._cubeSize-x);Ws(e,C,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Vo)}}function pp(s){const t=[],e=[],n=[];let i=s;const o=s-Fi+1+qa.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-Fi?l=qa[r-s+Fi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,I=E>2?0:-1,S=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];_.set(S,v*g*E),y.set(d,m*g*E);const M=[E,E,E,E,E,E];x.set(M,p*g*E)}const C=new Oe;C.setAttribute("position",new nn(_,v)),C.setAttribute("uv",new nn(y,m)),C.setAttribute("faceIndex",new nn(x,p)),t.push(C),i>Fi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ja(s,t,e){const n=new Jn(s,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function mp(s,t,e){const n=new Float32Array(li),i=new A(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oa(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ja(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oa(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Qa(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function oa(){return`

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
	`}function gp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===rr||l===ar,h=l===Gi||l===Vi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ka(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ka(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function vp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Li("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xp(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){const C=_[y+0],E=_[y+1],R=_[y+2];d.push(C,E,E,R,R,C)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const C=y+0,E=y+1,R=y+2;d.push(C,E,E,R,R,C)}}else return;const m=new(Hl(d)?ql:Yl)(d,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _p(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(n,f,o,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Mp(s,t,e){const n=new WeakMap,i=new fe;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let C=a.attributes.position.count*x,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*E*4*u),I=new Vl(R,C,E,u);I.type=Nn,I.needsUpdate=!0;const S=x*4;for(let L=0;L<u;L++){const k=p[L],H=_[L],O=y[L],W=C*E*4*L;for(let F=0;F<k.count;F++){const Z=F*S;g===!0&&(i.fromBufferAttribute(k,F),R[W+Z+0]=i.x,R[W+Z+1]=i.y,R[W+Z+2]=i.z,R[W+Z+3]=0),v===!0&&(i.fromBufferAttribute(H,F),R[W+Z+4]=i.x,R[W+Z+5]=i.y,R[W+Z+6]=i.z,R[W+Z+7]=0),m===!0&&(i.fromBufferAttribute(O,F),R[W+Z+8]=i.x,R[W+Z+9]=i.y,R[W+Z+10]=i.z,R[W+Z+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new gt(C,E)},n.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function wp(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const rc=new We,tl=new jl(1,1),ac=new Vl,lc=new Bh,cc=new Jl,el=[],nl=[],il=new Float32Array(16),sl=new Float32Array(9),ol=new Float32Array(4);function Ji(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=el[i];if(o===void 0&&(o=new Float32Array(i),el[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function uo(s,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Sp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function Ap(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;ol.set(n),s.uniformMatrix2fv(this.addr,!1,ol),Le(e,n)}}function Cp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;sl.set(n),s.uniformMatrix3fv(this.addr,!1,sl),Le(e,n)}}function Rp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;il.set(n),s.uniformMatrix4fv(this.addr,!1,il),Le(e,n)}}function Pp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function Lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Up(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Bp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(tl.compareFunction=kl,o=tl):o=rc,e.setTexture2D(t||o,i)}function Op(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lc,i)}function kp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cc,i)}function Hp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ac,i)}function Gp(s){switch(s){case 5126:return Sp;case 35664:return bp;case 35665:return Ep;case 35666:return Tp;case 35674:return Ap;case 35675:return Cp;case 35676:return Rp;case 5124:case 35670:return Pp;case 35667:case 35671:return Ip;case 35668:case 35672:return Lp;case 35669:case 35673:return Dp;case 5125:return Up;case 36294:return Np;case 36295:return Fp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Vp(s,t){s.uniform1fv(this.addr,t)}function Wp(s,t){const e=Ji(t,this.size,2);s.uniform2fv(this.addr,e)}function Xp(s,t){const e=Ji(t,this.size,3);s.uniform3fv(this.addr,e)}function Yp(s,t){const e=Ji(t,this.size,4);s.uniform4fv(this.addr,e)}function qp(s,t){const e=Ji(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zp(s,t){const e=Ji(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $p(s,t){const e=Ji(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Kp(s,t){s.uniform1iv(this.addr,t)}function Jp(s,t){s.uniform2iv(this.addr,t)}function jp(s,t){s.uniform3iv(this.addr,t)}function Qp(s,t){s.uniform4iv(this.addr,t)}function tm(s,t){s.uniform1uiv(this.addr,t)}function em(s,t){s.uniform2uiv(this.addr,t)}function nm(s,t){s.uniform3uiv(this.addr,t)}function im(s,t){s.uniform4uiv(this.addr,t)}function sm(s,t,e){const n=this.cache,i=t.length,o=uo(e,i);Ie(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||rc,o[r])}function om(s,t,e){const n=this.cache,i=t.length,o=uo(e,i);Ie(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||lc,o[r])}function rm(s,t,e){const n=this.cache,i=t.length,o=uo(e,i);Ie(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||cc,o[r])}function am(s,t,e){const n=this.cache,i=t.length,o=uo(e,i);Ie(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ac,o[r])}function lm(s){switch(s){case 5126:return Vp;case 35664:return Wp;case 35665:return Xp;case 35666:return Yp;case 35674:return qp;case 35675:return Zp;case 35676:return $p;case 5124:case 35670:return Kp;case 35667:case 35671:return Jp;case 35668:case 35672:return jp;case 35669:case 35673:return Qp;case 5125:return tm;case 36294:return em;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}class cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gp(e.type)}}class hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lm(e.type)}}class um{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Zo=/(\w+)(\])?(\[|\.)?/g;function rl(s,t){s.seq.push(t),s.map[t.id]=t}function dm(s,t,e){const n=s.name,i=n.length;for(Zo.lastIndex=0;;){const o=Zo.exec(n),r=Zo.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){rl(e,c===void 0?new cm(a,s,t):new hm(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new um(a),rl(e,u)),e=u}}}class Qs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);dm(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function al(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const fm=37297;let pm=0;function mm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const ll=new Yt;function gm(s){re._getMatrix(ll,re.workingColorSpace,s);const t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case io:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function cl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+mm(s.getShaderSource(t),r)}else return i}function vm(s,t){const e=gm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xm(s,t){let e;switch(t){case Kc:e="Linear";break;case Jc:e="Reinhard";break;case jc:e="Cineon";break;case Al:e="ACESFilmic";break;case th:e="AgX";break;case eh:e="Neutral";break;case Qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xs=new A;function _m(){re.getLuminanceCoefficients(Xs);const s=Xs.x.toFixed(4),t=Xs.y.toFixed(4),e=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ym(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function Mm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function ls(s){return s!==""}function hl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ul(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fr(s){return s.replace(Sm,Em)}const bm=new Map;function Em(s,t){let e=Zt[t];if(e===void 0){const n=bm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fr(e)}const Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(s){return s.replace(Tm,Am)}function Am(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function fl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===El?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function Rm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gi:case Vi:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function Im(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Tl:t="ENVMAP_BLENDING_MULTIPLY";break;case Zc:t="ENVMAP_BLENDING_MIX";break;case $c:t="ENVMAP_BLENDING_ADD";break}return t}function Lm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dm(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Cm(e),c=Rm(e),h=Pm(e),u=Im(e),d=Lm(e),f=ym(e),g=Mm(o),v=i.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),p.length>0&&(p+=`
`)):(m=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),p=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,vm("linearToOutputTexel",e.outputColorSpace),_m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),r=Fr(r),r=hl(r,e),r=ul(r,e),a=Fr(a),a=hl(a,e),a=ul(a,e),r=dl(r),a=dl(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+r,x=_+p+a,C=al(i,i.VERTEX_SHADER,y),E=al(i,i.FRAGMENT_SHADER,x);i.attachShader(v,C),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(L){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(v).trim(),H=i.getShaderInfoLog(C).trim(),O=i.getShaderInfoLog(E).trim();let W=!0,F=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,C,E);else{const Z=cl(i,C,"vertex"),B=cl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+Z+`
`+B)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||O==="")&&(F=!1);F&&(L.diagnostics={runnable:W,programLog:k,vertexShader:{log:H,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(C),i.deleteShader(E),I=new Qs(i,v),S=wm(i,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,fm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}let Um=0;class Nm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fm(t),e.set(t,n)),n}}class Fm{constructor(t){this.id=Um++,this.code=t,this.usedTimes=0}}function zm(s,t,e,n,i,o,r){const a=new Kr,l=new Nm,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,L,k,H){const O=k.fog,W=H.geometry,F=S.isMeshStandardMaterial?k.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),B=Z&&Z.mapping===co?Z.image.height:null,J=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=lt!==void 0?lt.length:0;let Bt=0;W.morphAttributes.position!==void 0&&(Bt=1),W.morphAttributes.normal!==void 0&&(Bt=2),W.morphAttributes.color!==void 0&&(Bt=3);let Kt,K,nt,ht;if(J){const he=Sn[J];Kt=he.vertexShader,K=he.fragmentShader}else Kt=S.vertexShader,K=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),ht=l.getFragmentShaderID(S);const at=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Dt=H.isInstancedMesh===!0,it=H.isBatchedMesh===!0,Rt=!!S.map,Ft=!!S.matcap,Qt=!!Z,D=!!S.aoMap,ke=!!S.lightMap,Jt=!!S.bumpMap,Pt=!!S.normalMap,yt=!!S.displacementMap,ie=!!S.emissiveMap,At=!!S.metalnessMap,P=!!S.roughnessMap,w=S.anisotropy>0,G=S.clearcoat>0,Q=S.dispersion>0,et=S.iridescence>0,j=S.sheen>0,It=S.transmission>0,ft=w&&!!S.anisotropyMap,wt=G&&!!S.clearcoatMap,ee=G&&!!S.clearcoatNormalMap,rt=G&&!!S.clearcoatRoughnessMap,St=et&&!!S.iridescenceMap,Ot=et&&!!S.iridescenceThicknessMap,Ht=j&&!!S.sheenColorMap,bt=j&&!!S.sheenRoughnessMap,te=!!S.specularMap,qt=!!S.specularColorMap,ge=!!S.specularIntensityMap,U=It&&!!S.transmissionMap,ut=It&&!!S.thicknessMap,$=!!S.gradientMap,tt=!!S.alphaMap,vt=S.alphaTest>0,mt=!!S.alphaHash,Xt=!!S.extensions;let ye=Kn;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ye=s.toneMapping);const Fe={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:K,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:ht,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:it,batchingColor:it&&H._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&H.instanceColor!==null,instancingMorph:Dt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Yi,alphaToCoverage:!!S.alphaToCoverage,map:Rt,matcap:Ft,envMap:Qt,envMapMode:Qt&&Z.mapping,envMapCubeUVHeight:B,aoMap:D,lightMap:ke,bumpMap:Jt,normalMap:Pt,displacementMap:d&&yt,emissiveMap:ie,normalMapObjectSpace:Pt&&S.normalMapType===oh,normalMapTangentSpace:Pt&&S.normalMapType===Ol,metalnessMap:At,roughnessMap:P,anisotropy:w,anisotropyMap:ft,clearcoat:G,clearcoatMap:wt,clearcoatNormalMap:ee,clearcoatRoughnessMap:rt,dispersion:Q,iridescence:et,iridescenceMap:St,iridescenceThicknessMap:Ot,sheen:j,sheenColorMap:Ht,sheenRoughnessMap:bt,specularMap:te,specularColorMap:qt,specularIntensityMap:ge,transmission:It,transmissionMap:U,thicknessMap:ut,gradientMap:$,opaque:S.transparent===!1&&S.blending===Bi&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:vt,alphaHash:mt,combine:S.combine,mapUv:Rt&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:ke&&v(S.lightMap.channel),bumpMapUv:Jt&&v(S.bumpMap.channel),normalMapUv:Pt&&v(S.normalMap.channel),displacementMapUv:yt&&v(S.displacementMap.channel),emissiveMapUv:ie&&v(S.emissiveMap.channel),metalnessMapUv:At&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:ft&&v(S.anisotropyMap.channel),clearcoatMapUv:wt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(S.sheenRoughnessMap.channel),specularMapUv:te&&v(S.specularMap.channel),specularColorMapUv:qt&&v(S.specularColorMap.channel),specularIntensityMapUv:ge&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:ut&&v(S.thicknessMap.channel),alphaMapUv:tt&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(Rt||tt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:H.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:Rt&&S.map.isVideoTexture===!0&&re.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:ie&&S.emissiveMap.isVideoTexture===!0&&re.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===me,flipSided:S.side===Ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&S.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let L;if(M){const k=Sn[M];L=$l.clone(k.uniforms)}else L=S.uniforms;return L}function C(S,M){let L;for(let k=0,H=h.length;k<H;k++){const O=h[k];if(O.cacheKey===M){L=O,++L.usedTimes;break}}return L===void 0&&(L=new Dm(s,M,S,o),h.push(L)),L}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function Bm(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function Om(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function pl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ml(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Om),n.length>1&&n.sort(d||pl),i.length>1&&i.sort(d||pl)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function km(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new ml,s.set(n,[r])):i>=o.length?(r=new ml,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Hm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new kt};break;case"SpotLight":e={position:new A,direction:new A,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function Gm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Vm=0;function Wm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xm(s){const t=new Hm,e=Gm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const i=new A,o=new ve,r=new ve;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,C=0,E=0,R=0;c.sort(Wm);for(let S=0,M=c.length;S<M;S++){const L=c[S],k=L.color,H=L.intensity,O=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*H,u+=k.g*H,d+=k.b*H;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],H);R++}else if(L.isDirectionalLight){const F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,B=e.get(L);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=F,f++}else if(L.isSpotLight){const F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(k).multiplyScalar(H),F.distance=O,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[v]=F;const Z=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,Z.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[v]=Z.matrix,L.castShadow){const B=e.get(L);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=W,x++}v++}else if(L.isRectAreaLight){const F=t.get(L);F.color.copy(k).multiplyScalar(H),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=F,m++}else if(L.isPointLight){const F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){const Z=L.shadow,B=e.get(L);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=F,g++}else if(L.isHemisphereLight){const F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(H),F.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[p]=F,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==C||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=C,I.numLightProbes=R,n.version=Vm++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(y.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function gl(s){const t=new Xm(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Ym(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new gl(s),t.set(i,[a])):o>=r.length?(a=new gl(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zm=`uniform sampler2D shadow_pass;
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
}`;function $m(s,t,e){let n=new jr;const i=new gt,o=new gt,r=new fe,a=new xu({depthPacking:sh}),l=new _u,c={},h=e.maxTextureSize,u={[On]:Ze,[Ze]:On,[me]:me},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:qm,fragmentShader:Zm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new T(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let p=this.type;this.render=function(E,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=p!==Dn&&this.type===Dn,O=p===Dn&&this.type!==Dn;for(let W=0,F=E.length;W<F;W++){const Z=E[W],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const J=B.getFrameExtents();if(i.multiply(J),o.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/J.x),i.x=o.x*J.x,B.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/J.y),i.y=o.y*J.y,B.mapSize.y=o.y)),B.map===null||H===!0||O===!0){const _t=this.type!==Dn?{minFilter:xn,magFilter:xn}:{};B.map!==null&&B.map.dispose(),B.map=new Jn(i.x,i.y,_t),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const lt=B.getViewportCount();for(let _t=0;_t<lt;_t++){const Bt=B.getViewport(_t);r.set(o.x*Bt.x,o.y*Bt.y,o.x*Bt.z,o.y*Bt.w),k.viewport(r),B.updateMatrices(Z,_t),n=B.getFrustum(),x(R,I,B.camera,Z,this.type)}B.isPointLightShadow!==!0&&this.type===Dn&&_(B,I),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,L)};function _(E,R){const I=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Jn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,I,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,I,f,v,null)}function y(E,R,I,S){let M=null;const L=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const k=M.uuid,H=R.uuid;let O=c[k];O===void 0&&(O={},c[k]=O);let W=O[H];W===void 0&&(W=M.clone(),O[H]=W,R.addEventListener("dispose",C)),M=W}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Dn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=s.properties.get(M);k.light=I}return M}function x(E,R,I,S,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Dn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const H=t.update(E),O=E.material;if(Array.isArray(O)){const W=H.groups;for(let F=0,Z=W.length;F<Z;F++){const B=W[F],J=O[B.materialIndex];if(J&&J.visible){const lt=y(E,J,S,M);E.onBeforeShadow(s,E,R,I,H,lt,B),s.renderBufferDirect(I,null,H,lt,E,B),E.onAfterShadow(s,E,R,I,H,lt,B)}}}else if(O.visible){const W=y(E,O,S,M);E.onBeforeShadow(s,E,R,I,H,W,null),s.renderBufferDirect(I,null,H,W,E,null),E.onAfterShadow(s,E,R,I,H,W,null)}}const k=E.children;for(let H=0,O=k.length;H<O;H++)x(k[H],R,I,S,M)}function C(E){E.target.removeEventListener("dispose",C);for(const I in c){const S=c[I],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Km={[Qo]:tr,[er]:sr,[nr]:or,[Hi]:ir,[tr]:Qo,[sr]:er,[or]:nr,[ir]:Hi};function Jm(s,t){function e(){let U=!1;const ut=new fe;let $=null;const tt=new fe(0,0,0,0);return{setMask:function(vt){$!==vt&&!U&&(s.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){U=vt},setClear:function(vt,mt,Xt,ye,Fe){Fe===!0&&(vt*=ye,mt*=ye,Xt*=ye),ut.set(vt,mt,Xt,ye),tt.equals(ut)===!1&&(s.clearColor(vt,mt,Xt,ye),tt.copy(ut))},reset:function(){U=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,ut=!1,$=null,tt=null,vt=null;return{setReversed:function(mt){if(ut!==mt){const Xt=t.get("EXT_clip_control");ut?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const ye=vt;vt=null,this.setClear(ye)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?at(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(mt){$!==mt&&!U&&(s.depthMask(mt),$=mt)},setFunc:function(mt){if(ut&&(mt=Km[mt]),tt!==mt){switch(mt){case Qo:s.depthFunc(s.NEVER);break;case tr:s.depthFunc(s.ALWAYS);break;case er:s.depthFunc(s.LESS);break;case Hi:s.depthFunc(s.LEQUAL);break;case nr:s.depthFunc(s.EQUAL);break;case ir:s.depthFunc(s.GEQUAL);break;case sr:s.depthFunc(s.GREATER);break;case or:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=mt}},setLocked:function(mt){U=mt},setClear:function(mt){vt!==mt&&(ut&&(mt=1-mt),s.clearDepth(mt),vt=mt)},reset:function(){U=!1,$=null,tt=null,vt=null,ut=!1}}}function i(){let U=!1,ut=null,$=null,tt=null,vt=null,mt=null,Xt=null,ye=null,Fe=null;return{setTest:function(he){U||(he?at(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(he){ut!==he&&!U&&(s.stencilMask(he),ut=he)},setFunc:function(he,un,An){($!==he||tt!==un||vt!==An)&&(s.stencilFunc(he,un,An),$=he,tt=un,vt=An)},setOp:function(he,un,An){(mt!==he||Xt!==un||ye!==An)&&(s.stencilOp(he,un,An),mt=he,Xt=un,ye=An)},setLocked:function(he){U=he},setClear:function(he){Fe!==he&&(s.clearStencil(he),Fe=he)},reset:function(){U=!1,ut=null,$=null,tt=null,vt=null,mt=null,Xt=null,ye=null,Fe=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,C=null,E=null,R=new kt(0,0,0),I=0,S=!1,M=null,L=null,k=null,H=null,O=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Z=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=Z>=2);let J=null,lt={};const _t=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Kt=new fe().fromArray(_t),K=new fe().fromArray(Bt);function nt(U,ut,$,tt){const vt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(U,mt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<$;Xt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(ut+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return mt}const ht={};ht[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),at(s.DEPTH_TEST),r.setFunc(Hi),Jt(!1),Pt(fa),at(s.CULL_FACE),D(zn);function at(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ct(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Dt(U,ut){return u[U]!==ut?(s.bindFramebuffer(U,ut),u[U]=ut,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function it(U,ut){let $=f,tt=!1;if(U){$=d.get(ut),$===void 0&&($=[],d.set(ut,$));const vt=U.textures;if($.length!==vt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Xt=vt.length;mt<Xt;mt++)$[mt]=s.COLOR_ATTACHMENT0+mt;$.length=vt.length,tt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,tt=!0);tt&&s.drawBuffers($)}function Rt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Ft={[ai]:s.FUNC_ADD,[Ic]:s.FUNC_SUBTRACT,[Lc]:s.FUNC_REVERSE_SUBTRACT};Ft[Dc]=s.MIN,Ft[Uc]=s.MAX;const Qt={[Nc]:s.ZERO,[Fc]:s.ONE,[zc]:s.SRC_COLOR,[Jo]:s.SRC_ALPHA,[Vc]:s.SRC_ALPHA_SATURATE,[Hc]:s.DST_COLOR,[Oc]:s.DST_ALPHA,[Bc]:s.ONE_MINUS_SRC_COLOR,[jo]:s.ONE_MINUS_SRC_ALPHA,[Gc]:s.ONE_MINUS_DST_COLOR,[kc]:s.ONE_MINUS_DST_ALPHA,[Wc]:s.CONSTANT_COLOR,[Xc]:s.ONE_MINUS_CONSTANT_COLOR,[Yc]:s.CONSTANT_ALPHA,[qc]:s.ONE_MINUS_CONSTANT_ALPHA};function D(U,ut,$,tt,vt,mt,Xt,ye,Fe,he){if(U===zn){v===!0&&(Ct(s.BLEND),v=!1);return}if(v===!1&&(at(s.BLEND),v=!0),U!==Pc){if(U!==m||he!==S){if((p!==ai||x!==ai)&&(s.blendEquation(s.FUNC_ADD),p=ai,x=ai),he)switch(U){case Bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFunc(s.ONE,s.ONE);break;case pa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ma:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case pa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ma:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,C=null,E=null,R.set(0,0,0),I=0,m=U,S=he}return}vt=vt||ut,mt=mt||$,Xt=Xt||tt,(ut!==p||vt!==x)&&(s.blendEquationSeparate(Ft[ut],Ft[vt]),p=ut,x=vt),($!==_||tt!==y||mt!==C||Xt!==E)&&(s.blendFuncSeparate(Qt[$],Qt[tt],Qt[mt],Qt[Xt]),_=$,y=tt,C=mt,E=Xt),(ye.equals(R)===!1||Fe!==I)&&(s.blendColor(ye.r,ye.g,ye.b,Fe),R.copy(ye),I=Fe),m=U,S=!1}function ke(U,ut){U.side===me?Ct(s.CULL_FACE):at(s.CULL_FACE);let $=U.side===Ze;ut&&($=!$),Jt($),U.blending===Bi&&U.transparent===!1?D(zn):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function Pt(U){U!==Cc?(at(s.CULL_FACE),U!==L&&(U===fa?s.cullFace(s.BACK):U===Rc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),L=U}function yt(U){U!==k&&(F&&s.lineWidth(U),k=U)}function ie(U,ut,$){U?(at(s.POLYGON_OFFSET_FILL),(H!==ut||O!==$)&&(s.polygonOffset(ut,$),H=ut,O=$)):Ct(s.POLYGON_OFFSET_FILL)}function At(U){U?at(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function P(U){U===void 0&&(U=s.TEXTURE0+W-1),J!==U&&(s.activeTexture(U),J=U)}function w(U,ut,$){$===void 0&&(J===null?$=s.TEXTURE0+W-1:$=J);let tt=lt[$];tt===void 0&&(tt={type:void 0,texture:void 0},lt[$]=tt),(tt.type!==U||tt.texture!==ut)&&(J!==$&&(s.activeTexture($),J=$),s.bindTexture(U,ut||ht[U]),tt.type=U,tt.texture=ut)}function G(){const U=lt[J];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){Kt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Kt.copy(U))}function bt(U){K.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function te(U,ut){let $=c.get(ut);$===void 0&&($=new WeakMap,c.set(ut,$));let tt=$.get(U);tt===void 0&&(tt=s.getUniformBlockIndex(ut,U.name),$.set(U,tt))}function qt(U,ut){const tt=c.get(ut).get(U);l.get(ut)!==tt&&(s.uniformBlockBinding(ut,tt,U.__bindingPointIndex),l.set(ut,tt))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,lt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,C=null,E=null,R=new kt(0,0,0),I=0,S=!1,M=null,L=null,k=null,H=null,O=null,Kt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:at,disable:Ct,bindFramebuffer:Dt,drawBuffers:it,useProgram:Rt,setBlending:D,setMaterial:ke,setFlipSided:Jt,setCullFace:Pt,setLineWidth:yt,setPolygonOffset:ie,setScissorTest:At,activeTexture:P,bindTexture:w,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:St,texImage3D:Ot,updateUBOMapping:te,uniformBlockBinding:qt,texStorage2D:ee,texStorage3D:rt,texSubImage2D:j,texSubImage3D:It,compressedTexSubImage2D:ft,compressedTexSubImage3D:wt,scissor:Ht,viewport:bt,reset:ge}}function jm(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):oo("canvas")}function v(P,w,G){let Q=1;const et=At(P);if((et.width>G||et.height>G)&&(Q=G/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Q*et.width),It=Math.floor(Q*et.height);u===void 0&&(u=g(j,It));const ft=w?g(j,It):u;return ft.width=j,ft.height=It,ft.getContext("2d").drawImage(P,0,0,j,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+It+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,w,G,Q,et=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=w;if(w===s.RED&&(G===s.FLOAT&&(j=s.R32F),G===s.HALF_FLOAT&&(j=s.R16F),G===s.UNSIGNED_BYTE&&(j=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.R8UI),G===s.UNSIGNED_SHORT&&(j=s.R16UI),G===s.UNSIGNED_INT&&(j=s.R32UI),G===s.BYTE&&(j=s.R8I),G===s.SHORT&&(j=s.R16I),G===s.INT&&(j=s.R32I)),w===s.RG&&(G===s.FLOAT&&(j=s.RG32F),G===s.HALF_FLOAT&&(j=s.RG16F),G===s.UNSIGNED_BYTE&&(j=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RG8UI),G===s.UNSIGNED_SHORT&&(j=s.RG16UI),G===s.UNSIGNED_INT&&(j=s.RG32UI),G===s.BYTE&&(j=s.RG8I),G===s.SHORT&&(j=s.RG16I),G===s.INT&&(j=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGB8UI),G===s.UNSIGNED_SHORT&&(j=s.RGB16UI),G===s.UNSIGNED_INT&&(j=s.RGB32UI),G===s.BYTE&&(j=s.RGB8I),G===s.SHORT&&(j=s.RGB16I),G===s.INT&&(j=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),G===s.UNSIGNED_INT&&(j=s.RGBA32UI),G===s.BYTE&&(j=s.RGBA8I),G===s.SHORT&&(j=s.RGBA16I),G===s.INT&&(j=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),w===s.RGBA){const It=et?io:re.getTransfer(Q);G===s.FLOAT&&(j=s.RGBA32F),G===s.HALF_FLOAT&&(j=s.RGBA16F),G===s.UNSIGNED_BYTE&&(j=It===de?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(P,w){let G;return P?w===null||w===di||w===Wi?G=s.DEPTH24_STENCIL8:w===Nn?G=s.DEPTH32F_STENCIL8:w===vs&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===di||w===Wi?G=s.DEPTH_COMPONENT24:w===Nn?G=s.DEPTH_COMPONENT32F:w===vs&&(G=s.DEPTH_COMPONENT16),G}function C(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),I(w),w.isVideoTexture&&h.delete(w)}function R(P){const w=P.target;w.removeEventListener("dispose",R),M(w)}function I(P){const w=n.get(P);if(w.__webglInit===void 0)return;const G=P.source,Q=d.get(G);if(Q){const et=Q[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(P),Object.keys(Q).length===0&&d.delete(G)}n.remove(P)}function S(P){const w=n.get(P);s.deleteTexture(w.__webglTexture);const G=P.source,Q=d.get(G);delete Q[w.__cacheKey],r.memory.textures--}function M(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let et=0;et<w.__webglFramebuffer[Q].length;et++)s.deleteFramebuffer(w.__webglFramebuffer[Q][et]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=P.textures;for(let Q=0,et=G.length;Q<et;Q++){const j=n.get(G[Q]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(G[Q])}n.remove(P)}let L=0;function k(){L=0}function H(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function O(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function W(P,w){const G=n.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,P,w);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function F(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){K(G,P,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function Z(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){K(G,P,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function B(P,w){const G=n.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const J={[gs]:s.REPEAT,[hi]:s.CLAMP_TO_EDGE,[lr]:s.MIRRORED_REPEAT},lt={[xn]:s.NEAREST,[nh]:s.NEAREST_MIPMAP_NEAREST,[bs]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[vo]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},_t={[rh]:s.NEVER,[dh]:s.ALWAYS,[ah]:s.LESS,[kl]:s.LEQUAL,[lh]:s.EQUAL,[uh]:s.GEQUAL,[ch]:s.GREATER,[hh]:s.NOTEQUAL};function Bt(P,w){if(w.type===Nn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===bn||w.magFilter===vo||w.magFilter===bs||w.magFilter===ui||w.minFilter===bn||w.minFilter===vo||w.minFilter===bs||w.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,J[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,J[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,J[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,lt[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==bs&&w.minFilter!==ui||w.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const Q=w.source;let et=d.get(Q);et===void 0&&(et={},d.set(Q,et));const j=O(w);if(j!==P.__cacheKey){et[j]===void 0&&(et[j]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,G=!0),et[j].usedTimes++;const It=et[P.__cacheKey];It!==void 0&&(et[P.__cacheKey].usedTimes--,It.usedTimes===0&&S(w)),P.__cacheKey=j,P.__webglTexture=et[j].texture}return G}function K(P,w,G){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const et=Kt(P,w),j=w.source;e.bindTexture(Q,P.__webglTexture,s.TEXTURE0+G);const It=n.get(j);if(j.version!==It.__version||et===!0){e.activeTexture(s.TEXTURE0+G);const ft=re.getPrimaries(re.workingColorSpace),wt=w.colorSpace===Zn?null:re.getPrimaries(w.colorSpace),ee=w.colorSpace===Zn||ft===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let rt=v(w.image,!1,i.maxTextureSize);rt=ie(w,rt);const St=o.convert(w.format,w.colorSpace),Ot=o.convert(w.type);let Ht=y(w.internalFormat,St,Ot,w.colorSpace,w.isVideoTexture);Bt(Q,w);let bt;const te=w.mipmaps,qt=w.isVideoTexture!==!0,ge=It.__version===void 0||et===!0,U=j.dataReady,ut=C(w,rt);if(w.isDepthTexture)Ht=x(w.format===Xi,w.type),ge&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Ht,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Ht,rt.width,rt.height,0,St,Ot,null));else if(w.isDataTexture)if(te.length>0){qt&&ge&&e.texStorage2D(s.TEXTURE_2D,ut,Ht,te[0].width,te[0].height);for(let $=0,tt=te.length;$<tt;$++)bt=te[$],qt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,bt.width,bt.height,St,Ot,bt.data):e.texImage2D(s.TEXTURE_2D,$,Ht,bt.width,bt.height,0,St,Ot,bt.data);w.generateMipmaps=!1}else qt?(ge&&e.texStorage2D(s.TEXTURE_2D,ut,Ht,rt.width,rt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,St,Ot,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,rt.width,rt.height,0,St,Ot,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){qt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ht,te[0].width,te[0].height,rt.depth);for(let $=0,tt=te.length;$<tt;$++)if(bt=te[$],w.format!==vn)if(St!==null)if(qt){if(U)if(w.layerUpdates.size>0){const vt=Ya(bt.width,bt.height,w.format,w.type);for(const mt of w.layerUpdates){const Xt=bt.data.subarray(mt*vt/bt.data.BYTES_PER_ELEMENT,(mt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,mt,bt.width,bt.height,1,St,Xt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,rt.depth,St,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ht,bt.width,bt.height,rt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,rt.depth,St,Ot,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ht,bt.width,bt.height,rt.depth,0,St,Ot,bt.data)}else{qt&&ge&&e.texStorage2D(s.TEXTURE_2D,ut,Ht,te[0].width,te[0].height);for(let $=0,tt=te.length;$<tt;$++)bt=te[$],w.format!==vn?St!==null?qt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,bt.width,bt.height,St,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ht,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,bt.width,bt.height,St,Ot,bt.data):e.texImage2D(s.TEXTURE_2D,$,Ht,bt.width,bt.height,0,St,Ot,bt.data)}else if(w.isDataArrayTexture)if(qt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ht,rt.width,rt.height,rt.depth),U)if(w.layerUpdates.size>0){const $=Ya(rt.width,rt.height,w.format,w.type);for(const tt of w.layerUpdates){const vt=rt.data.subarray(tt*$/rt.data.BYTES_PER_ELEMENT,(tt+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,St,Ot,vt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Ot,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,rt.width,rt.height,rt.depth,0,St,Ot,rt.data);else if(w.isData3DTexture)qt?(ge&&e.texStorage3D(s.TEXTURE_3D,ut,Ht,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Ot,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,rt.width,rt.height,rt.depth,0,St,Ot,rt.data);else if(w.isFramebufferTexture){if(ge)if(qt)e.texStorage2D(s.TEXTURE_2D,ut,Ht,rt.width,rt.height);else{let $=rt.width,tt=rt.height;for(let vt=0;vt<ut;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ht,$,tt,0,St,Ot,null),$>>=1,tt>>=1}}else if(te.length>0){if(qt&&ge){const $=At(te[0]);e.texStorage2D(s.TEXTURE_2D,ut,Ht,$.width,$.height)}for(let $=0,tt=te.length;$<tt;$++)bt=te[$],qt?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,St,Ot,bt):e.texImage2D(s.TEXTURE_2D,$,Ht,St,Ot,bt);w.generateMipmaps=!1}else if(qt){if(ge){const $=At(rt);e.texStorage2D(s.TEXTURE_2D,ut,Ht,$.width,$.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Ot,rt)}else e.texImage2D(s.TEXTURE_2D,0,Ht,St,Ot,rt);m(w)&&p(Q),It.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function nt(P,w,G){if(w.image.length!==6)return;const Q=Kt(P,w),et=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);const j=n.get(et);if(et.version!==j.__version||Q===!0){e.activeTexture(s.TEXTURE0+G);const It=re.getPrimaries(re.workingColorSpace),ft=w.colorSpace===Zn?null:re.getPrimaries(w.colorSpace),wt=w.colorSpace===Zn||It===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ee=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,St=[];for(let tt=0;tt<6;tt++)!ee&&!rt?St[tt]=v(w.image[tt],!0,i.maxCubemapSize):St[tt]=rt?w.image[tt].image:w.image[tt],St[tt]=ie(w,St[tt]);const Ot=St[0],Ht=o.convert(w.format,w.colorSpace),bt=o.convert(w.type),te=y(w.internalFormat,Ht,bt,w.colorSpace),qt=w.isVideoTexture!==!0,ge=j.__version===void 0||Q===!0,U=et.dataReady;let ut=C(w,Ot);Bt(s.TEXTURE_CUBE_MAP,w);let $;if(ee){qt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,te,Ot.width,Ot.height);for(let tt=0;tt<6;tt++){$=St[tt].mipmaps;for(let vt=0;vt<$.length;vt++){const mt=$[vt];w.format!==vn?Ht!==null?qt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,mt.width,mt.height,Ht,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,te,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,mt.width,mt.height,Ht,bt,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,te,mt.width,mt.height,0,Ht,bt,mt.data)}}}else{if($=w.mipmaps,qt&&ge){$.length>0&&ut++;const tt=At(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,St[tt].width,St[tt].height,Ht,bt,St[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,St[tt].width,St[tt].height,0,Ht,bt,St[tt].data);for(let vt=0;vt<$.length;vt++){const Xt=$[vt].image[tt].image;qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Xt.width,Xt.height,Ht,bt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,te,Xt.width,Xt.height,0,Ht,bt,Xt.data)}}else{qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ht,bt,St[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Ht,bt,St[tt]);for(let vt=0;vt<$.length;vt++){const mt=$[vt];qt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Ht,bt,mt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,te,Ht,bt,mt.image[tt])}}}m(w)&&p(s.TEXTURE_CUBE_MAP),j.__version=et.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ht(P,w,G,Q,et,j){const It=o.convert(G.format,G.colorSpace),ft=o.convert(G.type),wt=y(G.internalFormat,It,ft,G.colorSpace),ee=n.get(w),rt=n.get(G);if(rt.__renderTarget=w,!ee.__hasExternalTextures){const St=Math.max(1,w.width>>j),Ot=Math.max(1,w.height>>j);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,j,wt,St,Ot,w.depth,0,It,ft,null):e.texImage2D(et,j,wt,St,Ot,0,It,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,et,rt.__webglTexture,0,Jt(w)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,et,rt.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(P,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const Q=w.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,j=x(w.stencilBuffer,et),It=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=Jt(w);Pt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,j,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,j,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,j,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,P)}else{const Q=w.textures;for(let et=0;et<Q.length;et++){const j=Q[et],It=o.convert(j.format,j.colorSpace),ft=o.convert(j.type),wt=y(j.internalFormat,It,ft,j.colorSpace),ee=Jt(w);G&&Pt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,wt,w.width,w.height):Pt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,wt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,wt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const et=Q.__webglTexture,j=Jt(w);if(w.depthTexture.format===Oi)Pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(w.depthTexture.format===Xi)Pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Dt(P){const w=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=Q}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,P)}else if(G){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),at(w.__webglDepthbuffer[Q],P,!1);else{const et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),at(w.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(P,w,G){const Q=n.get(P);w!==void 0&&ht(Q.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Dt(P)}function Rt(P){const w=P.texture,G=n.get(P),Q=n.get(w);P.addEventListener("dispose",R);const et=P.textures,j=P.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,r.memory.textures++),j){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let wt=0;wt<w.mipmaps.length;wt++)G.__webglFramebuffer[ft][wt]=s.createFramebuffer()}else G.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)G.__webglFramebuffer[ft]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(It)for(let ft=0,wt=et.length;ft<wt;ft++){const ee=n.get(et[ft]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&Pt(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const wt=et[ft];G.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const ee=o.convert(wt.format,wt.colorSpace),rt=o.convert(wt.type),St=y(wt.internalFormat,ee,rt,wt.colorSpace,P.isXRRenderTarget===!0),Ot=Jt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,St,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),at(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)ht(G.__webglFramebuffer[ft][wt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,wt);else ht(G.__webglFramebuffer[ft],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ft=0,wt=et.length;ft<wt;ft++){const ee=et[ft],rt=n.get(ee);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),Bt(s.TEXTURE_2D,ee),ht(G.__webglFramebuffer,P,ee,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(ee)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Q.__webglTexture),Bt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)ht(G.__webglFramebuffer[wt],P,w,s.COLOR_ATTACHMENT0,ft,wt);else ht(G.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,ft,0);m(w)&&p(ft),e.unbindTexture()}P.depthBuffer&&Dt(P)}function Ft(P){const w=P.textures;for(let G=0,Q=w.length;G<Q;G++){const et=w[G];if(m(et)){const j=_(P),It=n.get(et).__webglTexture;e.bindTexture(j,It),p(j),e.unbindTexture()}}}const Qt=[],D=[];function ke(P){if(P.samples>0){if(Pt(P)===!1){const w=P.textures,G=P.width,Q=P.height;let et=s.COLOR_BUFFER_BIT;const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(P),ft=w.length>1;if(ft)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[wt]);const ee=n.get(w[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,G,Q,0,0,G,Q,et,s.NEAREST),l===!0&&(Qt.length=0,D.length=0,Qt.push(s.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Qt.push(j),D.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,It.__webglColorRenderbuffer[wt]);const ee=n.get(w[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Jt(P){return Math.min(i.maxSamples,P.samples)}function Pt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(P){const w=r.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function ie(P,w){const G=P.colorSpace,Q=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Yi&&G!==Zn&&(re.getTransfer(G)===de?(Q!==vn||et!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function At(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=it,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Pt}function Qm(s,t){function e(n,i=Zn){let o;const r=re.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===Vr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return s.BYTE;if(n===Pl)return s.SHORT;if(n===vs)return s.UNSIGNED_SHORT;if(n===Gr)return s.INT;if(n===di)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===Zi)return s.HALF_FLOAT;if(n===Ll)return s.ALPHA;if(n===Dl)return s.RGB;if(n===vn)return s.RGBA;if(n===Ul)return s.LUMINANCE;if(n===Nl)return s.LUMINANCE_ALPHA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Xi)return s.DEPTH_STENCIL;if(n===Fl)return s.RED;if(n===Xr)return s.RED_INTEGER;if(n===zl)return s.RG;if(n===Yr)return s.RG_INTEGER;if(n===qr)return s.RGBA_INTEGER;if(n===Zs||n===$s||n===Ks||n===Js)if(r===de)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Zs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Zs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cr||n===hr||n===ur||n===dr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===cr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ur)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fr||n===pr||n===mr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===fr||n===pr)return r===de?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===mr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gr||n===vr||n===xr||n===_r||n===yr||n===Mr||n===wr||n===Sr||n===br||n===Er||n===Tr||n===Ar||n===Cr||n===Rr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===gr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_r)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===br)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Er)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ar)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rr)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===js||n===Pr||n===Ir)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===js)return r===de?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ir)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===Lr||n===Dr||n===Ur)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===js)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Lr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ur)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const t0={type:"move"};class $o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`;class i0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new hn({vertexShader:e0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new T(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s0 extends $i{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new i0,m=e.getContextAttributes();let p=null,_=null;const y=[],x=[],C=new gt;let E=null;const R=new Qe;R.viewport=new fe;const I=new Qe;I.viewport=new fe;const S=[R,I],M=new Su;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=y[K];return nt===void 0&&(nt=new $o,y[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=y[K];return nt===void 0&&(nt=new $o,y[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=y[K];return nt===void 0&&(nt=new $o,y[K]=nt),nt.getHandSpace()};function H(K){const nt=x.indexOf(K.inputSource);if(nt===-1)return;const ht=y[nt];ht!==void 0&&(ht.update(K.inputSource,K.frame,c||r),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",W);for(let K=0;K<y.length;K++){const nt=x[K];nt!==null&&(x[K]=null,y[K].disconnect(nt))}L=null,k=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",O),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ht=null,at=null,Ct=null;m.depth&&(Ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Xi:Oi,at=m.stencil?Wi:di);const Dt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Jn(d.textureWidth,d.textureHeight,{format:vn,type:kn,depthTexture:new jl(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Jn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(K){for(let nt=0;nt<K.removed.length;nt++){const ht=K.removed[nt],at=x.indexOf(ht);at>=0&&(x[at]=null,y[at].disconnect(ht))}for(let nt=0;nt<K.added.length;nt++){const ht=K.added[nt];let at=x.indexOf(ht);if(at===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=x.length){x.push(ht),at=Dt;break}else if(x[Dt]===null){x[Dt]=ht,at=Dt;break}if(at===-1)break}const Ct=y[at];Ct&&Ct.connect(ht)}}const F=new A,Z=new A;function B(K,nt,ht){F.setFromMatrixPosition(nt.matrixWorld),Z.setFromMatrixPosition(ht.matrixWorld);const at=F.distanceTo(Z),Ct=nt.projectionMatrix.elements,Dt=ht.projectionMatrix.elements,it=Ct[14]/(Ct[10]-1),Rt=Ct[14]/(Ct[10]+1),Ft=(Ct[9]+1)/Ct[5],Qt=(Ct[9]-1)/Ct[5],D=(Ct[8]-1)/Ct[0],ke=(Dt[8]+1)/Dt[0],Jt=it*D,Pt=it*ke,yt=at/(-D+ke),ie=yt*-D;if(nt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ie),K.translateZ(yt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ct[10]===-1)K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const At=it+yt,P=Rt+yt,w=Jt-ie,G=Pt+(at-ie),Q=Ft*Rt/P*At,et=Qt*Rt/P*At;K.projectionMatrix.makePerspective(w,G,Q,et,At,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let nt=K.near,ht=K.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=I.near=R.near=nt,M.far=I.far=R.far=ht,(L!==M.near||k!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,k=M.far),R.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,M.layers.mask=R.layers.mask|I.layers.mask;const at=K.parent,Ct=M.cameras;J(M,at);for(let Dt=0;Dt<Ct.length;Dt++)J(Ct[Dt],at);Ct.length===2?B(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),lt(K,M,at)};function lt(K,nt,ht){ht===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let _t=null;function Bt(K,nt){if(h=nt.getViewerPose(c||r),g=nt,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let at=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let Dt=0;Dt<ht.length;Dt++){const it=ht[Dt];let Rt=null;if(f!==null)Rt=f.getViewport(it);else{const Qt=u.getViewSubImage(d,it);Rt=Qt.viewport,Dt===0&&(t.setRenderTargetTextures(_,Qt.colorTexture,d.ignoreDepthValues?void 0:Qt.depthStencilTexture),t.setRenderTarget(_))}let Ft=S[Dt];Ft===void 0&&(Ft=new Qe,Ft.layers.enable(Dt),Ft.viewport=new fe,S[Dt]=Ft),Ft.matrix.fromArray(it.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(it.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Dt===0&&(M.matrix.copy(Ft.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(Ft)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Dt=u.getDepthInformation(ht[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,i.renderState)}}for(let ht=0;ht<y.length;ht++){const at=x[ht],Ct=y[ht];at!==null&&Ct!==void 0&&Ct.update(at,nt,c||r)}_t&&_t(K,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Kt=new oc;Kt.setAnimationLoop(Bt),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}}const oi=new En,o0=new ve;function r0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,oi.copy(x),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(oi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function a0(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));const C=y.program;n.updateUBOMapping(_,C);const E=t.render.frame;o[_.id]!==E&&(d(_),o[_.id]=E)}function h(_){const y=u();_.__bindingPointIndex=y;const x=s.createBuffer(),C=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const y=i[_.id],x=_.uniforms,C=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,R=x.length;E<R;E++){const I=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,M=I.length;S<M;S++){const L=I[S];if(f(L,E,S,C)===!0){const k=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let O=0;for(let W=0;W<H.length;W++){const F=H[W],Z=v(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,k+O,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,x,C){const E=_.value,R=y+"_"+x;if(C[R]===void 0)return typeof E=="number"||typeof E=="boolean"?C[R]=E:C[R]=E.clone(),!0;{const I=C[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return C[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(_){const y=_.uniforms;let x=0;const C=16;for(let R=0,I=y.length;R<I;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,L=S.length;M<L;M++){const k=S[M],H=Array.isArray(k.value)?k.value:[k.value];for(let O=0,W=H.length;O<W;O++){const F=H[O],Z=v(F),B=x%C,J=B%Z.boundary,lt=B+J;x+=J,lt!==0&&C-lt<Z.storage&&(x+=C-lt),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=Z.storage}}}const E=x%C;return E>0&&(x+=C-E),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete o[y.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);r=[],i={},o={}}return{bind:l,update:c,dispose:p}}class l0{constructor(t={}){const{canvas:e=Rh(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=Kn,this.toneMappingExposure=1;const x=this;let C=!1,E=0,R=0,I=null,S=-1,M=null;const L=new fe,k=new fe;let H=null;const O=new kt(0);let W=0,F=e.width,Z=e.height,B=1,J=null,lt=null;const _t=new fe(0,0,F,Z),Bt=new fe(0,0,F,Z);let Kt=!1;const K=new jr;let nt=!1,ht=!1;this.transmissionResolutionScale=1;const at=new ve,Ct=new ve,Dt=new A,it=new fe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function Qt(){return I===null?B:1}let D=n;function ke(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hr}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){const N="webgl2";if(D=ke(N,b),D===null)throw ke(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Jt,Pt,yt,ie,At,P,w,G,Q,et,j,It,ft,wt,ee,rt,St,Ot,Ht,bt,te,qt,ge,U;function ut(){Jt=new vp(D),Jt.init(),qt=new Qm(D,Jt),Pt=new up(D,Jt,t,qt),yt=new Jm(D,Jt),Pt.reverseDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),ie=new yp(D),At=new Bm,P=new jm(D,Jt,yt,At,Pt,qt,ie),w=new fp(x),G=new gp(x),Q=new Tu(D),ge=new cp(D,Q),et=new xp(D,Q,ie,ge),j=new wp(D,et,Q,ie),Ht=new Mp(D,Pt,P),rt=new dp(At),It=new zm(x,w,G,Jt,Pt,ge,rt),ft=new r0(x,At),wt=new km,ee=new Ym(Jt),Ot=new lp(x,w,G,yt,j,f,l),St=new $m(x,j,Pt),U=new a0(D,ie,Pt,yt),bt=new hp(D,Jt,ie),te=new _p(D,Jt,ie),ie.programs=It.programs,x.capabilities=Pt,x.extensions=Jt,x.properties=At,x.renderLists=wt,x.shadowMap=St,x.state=yt,x.info=ie}ut();const $=new s0(x,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(F,Z,!1))},this.getSize=function(b){return b.set(F,Z)},this.setSize=function(b,N,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=b,Z=N,e.width=Math.floor(b*B),e.height=Math.floor(N*B),X===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(F*B,Z*B).floor()},this.setDrawingBufferSize=function(b,N,X){F=b,Z=N,B=X,e.width=Math.floor(b*X),e.height=Math.floor(N*X),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(_t)},this.setViewport=function(b,N,X,q){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,N,X,q),yt.viewport(L.copy(_t).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,N,X,q){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,N,X,q),yt.scissor(k.copy(Bt).multiplyScalar(B).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(b){yt.setScissorTest(Kt=b)},this.setOpaqueSort=function(b){J=b},this.setTransparentSort=function(b){lt=b},this.getClearColor=function(b){return b.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(b=!0,N=!0,X=!0){let q=0;if(b){let z=!1;if(I!==null){const st=I.texture.format;z=st===qr||st===Yr||st===Xr}if(z){const st=I.texture.type,dt=st===kn||st===di||st===vs||st===Wi||st===Vr||st===Wr,Mt=Ot.getClearColor(),Et=Ot.getClearAlpha(),Gt=Mt.r,Vt=Mt.g,Ut=Mt.b;dt?(g[0]=Gt,g[1]=Vt,g[2]=Ut,g[3]=Et,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Gt,v[1]=Vt,v[2]=Ut,v[3]=Et,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}N&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ot.dispose(),wt.dispose(),ee.dispose(),At.dispose(),w.dispose(),G.dispose(),j.dispose(),ge.dispose(),U.dispose(),It.dispose(),$.dispose(),$.removeEventListener("sessionstart",ra),$.removeEventListener("sessionend",aa),jn.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=ie.autoReset,N=St.enabled,X=St.autoUpdate,q=St.needsUpdate,z=St.type;ut(),ie.autoReset=b,St.enabled=N,St.autoUpdate=X,St.needsUpdate=q,St.type=z}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xt(b){const N=b.target;N.removeEventListener("dispose",Xt),ye(N)}function ye(b){Fe(b),At.remove(b)}function Fe(b){const N=At.get(b).programs;N!==void 0&&(N.forEach(function(X){It.releaseProgram(X)}),b.isShaderMaterial&&It.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,q,z,st){N===null&&(N=Rt);const dt=z.isMesh&&z.matrixWorld.determinant()<0,Mt=wc(b,N,X,q,z);yt.setMaterial(q,dt);let Et=X.index,Gt=1;if(q.wireframe===!0){if(Et=et.getWireframeAttribute(X),Et===void 0)return;Gt=2}const Vt=X.drawRange,Ut=X.attributes.position;let ne=Vt.start*Gt,ae=(Vt.start+Vt.count)*Gt;st!==null&&(ne=Math.max(ne,st.start*Gt),ae=Math.min(ae,(st.start+st.count)*Gt)),Et!==null?(ne=Math.max(ne,0),ae=Math.min(ae,Et.count)):Ut!=null&&(ne=Math.max(ne,0),ae=Math.min(ae,Ut.count));const Se=ae-ne;if(Se<0||Se===1/0)return;ge.setup(z,q,Mt,X,Et);let Me,se=bt;if(Et!==null&&(Me=Q.get(Et),se=te,se.setIndex(Me)),z.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*Qt()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(z.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),yt.setLineWidth(Nt*Qt()),z.isLineSegments?se.setMode(D.LINES):z.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else z.isPoints?se.setMode(D.POINTS):z.isSprite&&se.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)se.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))se.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Nt=z._multiDrawStarts,Ue=z._multiDrawCounts,le=z._multiDrawCount,dn=Et?Q.get(Et).bytesPerElement:1,gi=At.get(q).currentProgram.getUniforms();for(let $e=0;$e<le;$e++)gi.setValue(D,"_gl_DrawID",$e),se.render(Nt[$e]/dn,Ue[$e])}else if(z.isInstancedMesh)se.renderInstances(ne,Se,z.count);else if(X.isInstancedBufferGeometry){const Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ue=Math.min(X.instanceCount,Nt);se.renderInstances(ne,Se,Ue)}else se.render(ne,Se)};function he(b,N,X){b.transparent===!0&&b.side===me&&b.forceSinglePass===!1?(b.side=Ze,b.needsUpdate=!0,Ss(b,N,X),b.side=On,b.needsUpdate=!0,Ss(b,N,X),b.side=me):Ss(b,N,X)}this.compile=function(b,N,X=null){X===null&&(X=b),p=ee.get(X),p.init(N),y.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==X&&b.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const q=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const st=z.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){const Mt=st[dt];he(Mt,X,z),q.add(Mt)}else he(st,X,z),q.add(st)}),y.pop(),p=null,q},this.compileAsync=function(b,N,X=null){const q=this.compile(b,N,X);return new Promise(z=>{function st(){if(q.forEach(function(dt){At.get(dt).currentProgram.isReady()&&q.delete(dt)}),q.size===0){z(b);return}setTimeout(st,10)}Jt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let un=null;function An(b){un&&un(b)}function ra(){jn.stop()}function aa(){jn.start()}const jn=new oc;jn.setAnimationLoop(An),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(b){un=b,$.setAnimationLoop(b),b===null?jn.stop():jn.start()},$.addEventListener("sessionstart",ra),$.addEventListener("sessionend",aa),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,N,I),p=ee.get(b,y.length),p.init(N),y.push(p),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Ct),ht=this.localClippingEnabled,nt=rt.init(this.clippingPlanes,ht),m=wt.get(b,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&mo(st,N,-1/0,x.sortObjects)}mo(b,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,lt),Ft=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ft&&Ot.addToRenderList(m,b),this.info.render.frame++,nt===!0&&rt.beginShadows();const X=p.state.shadowsArray;St.render(X,b,N),nt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){const st=N.cameras;if(z.length>0)for(let dt=0,Mt=st.length;dt<Mt;dt++){const Et=st[dt];ca(q,z,b,Et)}Ft&&Ot.render(b);for(let dt=0,Mt=st.length;dt<Mt;dt++){const Et=st[dt];la(m,b,Et,Et.viewport)}}else z.length>0&&ca(q,z,b,N),Ft&&Ot.render(b),la(m,b,N);I!==null&&R===0&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,N),ge.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function mo(b,N,X,q){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||K.intersectsSprite(b)){q&&it.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ct);const dt=j.update(b),Mt=b.material;Mt.visible&&m.push(b,dt,Mt,X,it.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||K.intersectsObject(b))){const dt=j.update(b),Mt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),it.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),it.copy(dt.boundingSphere.center)),it.applyMatrix4(b.matrixWorld).applyMatrix4(Ct)),Array.isArray(Mt)){const Et=dt.groups;for(let Gt=0,Vt=Et.length;Gt<Vt;Gt++){const Ut=Et[Gt],ne=Mt[Ut.materialIndex];ne&&ne.visible&&m.push(b,dt,ne,X,it.z,Ut)}}else Mt.visible&&m.push(b,dt,Mt,X,it.z,null)}}const st=b.children;for(let dt=0,Mt=st.length;dt<Mt;dt++)mo(st[dt],N,X,q)}function la(b,N,X,q){const z=b.opaque,st=b.transmissive,dt=b.transparent;p.setupLightsView(X),nt===!0&&rt.setGlobalState(x.clippingPlanes,X),q&&yt.viewport(L.copy(q)),z.length>0&&ws(z,N,X),st.length>0&&ws(st,N,X),dt.length>0&&ws(dt,N,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ca(b,N,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Jn(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Zi:kn,minFilter:ui,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const st=p.state.transmissionRenderTarget[q.id],dt=q.viewport||L;st.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);const Mt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(O),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Ft&&Ot.render(X);const Et=x.toneMapping;x.toneMapping=Kn;const Gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),nt===!0&&rt.setGlobalState(x.clippingPlanes,q),ws(b,X,q),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ut=0,ne=N.length;Ut<ne;Ut++){const ae=N[Ut],Se=ae.object,Me=ae.geometry,se=ae.material,Nt=ae.group;if(se.side===me&&Se.layers.test(q.layers)){const Ue=se.side;se.side=Ze,se.needsUpdate=!0,ha(Se,X,q,Me,se,Nt),se.side=Ue,se.needsUpdate=!0,Vt=!0}}Vt===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}x.setRenderTarget(Mt),x.setClearColor(O,W),Gt!==void 0&&(q.viewport=Gt),x.toneMapping=Et}function ws(b,N,X){const q=N.isScene===!0?N.overrideMaterial:null;for(let z=0,st=b.length;z<st;z++){const dt=b[z],Mt=dt.object,Et=dt.geometry,Gt=q===null?dt.material:q,Vt=dt.group;Mt.layers.test(X.layers)&&ha(Mt,N,X,Et,Gt,Vt)}}function ha(b,N,X,q,z,st){b.onBeforeRender(x,N,X,q,z,st),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(x,N,X,q,b,st),z.transparent===!0&&z.side===me&&z.forceSinglePass===!1?(z.side=Ze,z.needsUpdate=!0,x.renderBufferDirect(X,N,q,z,b,st),z.side=On,z.needsUpdate=!0,x.renderBufferDirect(X,N,q,z,b,st),z.side=me):x.renderBufferDirect(X,N,q,z,b,st),b.onAfterRender(x,N,X,q,z,st)}function Ss(b,N,X){N.isScene!==!0&&(N=Rt);const q=At.get(b),z=p.state.lights,st=p.state.shadowsArray,dt=z.state.version,Mt=It.getParameters(b,z.state,st,N,X),Et=It.getProgramCacheKey(Mt);let Gt=q.programs;q.environment=b.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(b.isMeshStandardMaterial?G:w).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",Xt),Gt=new Map,q.programs=Gt);let Vt=Gt.get(Et);if(Vt!==void 0){if(q.currentProgram===Vt&&q.lightsStateVersion===dt)return da(b,Mt),Vt}else Mt.uniforms=It.getUniforms(b),b.onBeforeCompile(Mt,x),Vt=It.acquireProgram(Mt,Et),Gt.set(Et,Vt),q.uniforms=Mt.uniforms;const Ut=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),da(b,Mt),q.needsLights=bc(b),q.lightsStateVersion=dt,q.needsLights&&(Ut.ambientLightColor.value=z.state.ambient,Ut.lightProbe.value=z.state.probe,Ut.directionalLights.value=z.state.directional,Ut.directionalLightShadows.value=z.state.directionalShadow,Ut.spotLights.value=z.state.spot,Ut.spotLightShadows.value=z.state.spotShadow,Ut.rectAreaLights.value=z.state.rectArea,Ut.ltc_1.value=z.state.rectAreaLTC1,Ut.ltc_2.value=z.state.rectAreaLTC2,Ut.pointLights.value=z.state.point,Ut.pointLightShadows.value=z.state.pointShadow,Ut.hemisphereLights.value=z.state.hemi,Ut.directionalShadowMap.value=z.state.directionalShadowMap,Ut.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ut.spotShadowMap.value=z.state.spotShadowMap,Ut.spotLightMatrix.value=z.state.spotLightMatrix,Ut.spotLightMap.value=z.state.spotLightMap,Ut.pointShadowMap.value=z.state.pointShadowMap,Ut.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Vt,q.uniformsList=null,Vt}function ua(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Qs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function da(b,N){const X=At.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function wc(b,N,X,q,z){N.isScene!==!0&&(N=Rt),P.resetTextureUnits();const st=N.fog,dt=q.isMeshStandardMaterial?N.environment:null,Mt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Yi,Et=(q.isMeshStandardMaterial?G:w).get(q.envMap||dt),Gt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Vt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,ae=!!X.morphAttributes.color;let Se=Kn;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=x.toneMapping);const Me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=Me!==void 0?Me.length:0,Nt=At.get(q),Ue=p.state.lights;if(nt===!0&&(ht===!0||b!==M)){const He=b===M&&q.id===S;rt.setState(q,b,He)}let le=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ue.state.version||Nt.outputColorSpace!==Mt||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Et||q.fog===!0&&Nt.fog!==st||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==rt.numPlanes||Nt.numIntersection!==rt.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Vt||Nt.morphTargets!==Ut||Nt.morphNormals!==ne||Nt.morphColors!==ae||Nt.toneMapping!==Se||Nt.morphTargetsCount!==se)&&(le=!0):(le=!0,Nt.__version=q.version);let dn=Nt.currentProgram;le===!0&&(dn=Ss(q,N,z));let gi=!1,$e=!1,Qi=!1;const xe=dn.getUniforms(),sn=Nt.uniforms;if(yt.useProgram(dn.program)&&(gi=!0,$e=!0,Qi=!0),q.id!==S&&(S=q.id,$e=!0),gi||M!==b){yt.buffers.depth.getReversed()?(at.copy(b.projectionMatrix),Ih(at),Lh(at),xe.setValue(D,"projectionMatrix",at)):xe.setValue(D,"projectionMatrix",b.projectionMatrix),xe.setValue(D,"viewMatrix",b.matrixWorldInverse);const Xe=xe.map.cameraPosition;Xe!==void 0&&Xe.setValue(D,Dt.setFromMatrixPosition(b.matrixWorld)),Pt.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,$e=!0,Qi=!0)}if(z.isSkinnedMesh){xe.setOptional(D,z,"bindMatrix"),xe.setOptional(D,z,"bindMatrixInverse");const He=z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),xe.setValue(D,"boneTexture",He.boneTexture,P))}z.isBatchedMesh&&(xe.setOptional(D,z,"batchingTexture"),xe.setValue(D,"batchingTexture",z._matricesTexture,P),xe.setOptional(D,z,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",z._indirectTexture,P),xe.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",z._colorsTexture,P));const on=X.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Ht.update(z,X,dn),($e||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,xe.setValue(D,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(sn.envMap.value=Et,sn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(sn.envMapIntensity.value=N.environmentIntensity),$e&&(xe.setValue(D,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&Sc(sn,Qi),st&&q.fog===!0&&ft.refreshFogUniforms(sn,st),ft.refreshMaterialUniforms(sn,q,B,Z,p.state.transmissionRenderTarget[b.id]),Qs.upload(D,ua(Nt),sn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Qs.upload(D,ua(Nt),sn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(D,"center",z.center),xe.setValue(D,"modelViewMatrix",z.modelViewMatrix),xe.setValue(D,"normalMatrix",z.normalMatrix),xe.setValue(D,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const He=q.uniformsGroups;for(let Xe=0,go=He.length;Xe<go;Xe++){const Qn=He[Xe];U.update(Qn,dn),U.bind(Qn,dn)}}return dn}function Sc(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function bc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,N,X){At.get(b.texture).__webglTexture=N,At.get(b.depthTexture).__webglTexture=X;const q=At.get(b);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const X=At.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0};const Ec=D.createFramebuffer();this.setRenderTarget=function(b,N=0,X=0){I=b,E=N,R=X;let q=!0,z=null,st=!1,dt=!1;if(b){const Et=At.get(b);if(Et.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Et.__webglFramebuffer===void 0)P.setupRenderTarget(b);else if(Et.__hasExternalTextures)P.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ut=b.depthTexture;if(Et.__boundDepthTexture!==Ut){if(Ut!==null&&At.has(Ut)&&(b.width!==Ut.image.width||b.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(dt=!0);const Vt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?z=Vt[N][X]:z=Vt[N],st=!0):b.samples>0&&P.useMultisampledRTT(b)===!1?z=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[X]:z=Vt,L.copy(b.viewport),k.copy(b.scissor),H=b.scissorTest}else L.copy(_t).multiplyScalar(B).floor(),k.copy(Bt).multiplyScalar(B).floor(),H=Kt;if(X!==0&&(z=Ec),yt.bindFramebuffer(D.FRAMEBUFFER,z)&&q&&yt.drawBuffers(b,z),yt.viewport(L),yt.scissor(k),yt.setScissorTest(H),st){const Et=At.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Et.__webglTexture,X)}else if(dt){const Et=At.get(b.texture),Gt=N;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,X,Gt)}else if(b!==null&&X!==0){const Et=At.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(b,N,X,q,z,st,dt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){yt.bindFramebuffer(D.FRAMEBUFFER,Mt);try{const Et=b.texture,Gt=Et.format,Vt=Et.type;if(!Pt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-q&&X>=0&&X<=b.height-z&&D.readPixels(N,X,q,z,qt.convert(Gt),qt.convert(Vt),st)}finally{const Et=I!==null?At.get(I).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,q,z,st,dt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){const Et=b.texture,Gt=Et.format,Vt=Et.type;if(!Pt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-q&&X>=0&&X<=b.height-z){yt.bindFramebuffer(D.FRAMEBUFFER,Mt);const Ut=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ut),D.bufferData(D.PIXEL_PACK_BUFFER,st.byteLength,D.STREAM_READ),D.readPixels(N,X,q,z,qt.convert(Gt),qt.convert(Vt),0);const ne=I!==null?At.get(I).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,ne);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ph(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ut),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,st),D.deleteBuffer(Ut),D.deleteSync(ae),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,X=0){b.isTexture!==!0&&(Li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const q=Math.pow(2,-X),z=Math.floor(b.image.width*q),st=Math.floor(b.image.height*q),dt=N!==null?N.x:0,Mt=N!==null?N.y:0;P.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,dt,Mt,z,st),yt.unbindTexture()};const Tc=D.createFramebuffer(),Ac=D.createFramebuffer();this.copyTextureToTexture=function(b,N,X=null,q=null,z=0,st=null){b.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1],N=arguments[2],st=arguments[3]||0,X=null),st===null&&(z!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=z,z=0):st=0);let dt,Mt,Et,Gt,Vt,Ut,ne,ae,Se;const Me=b.isCompressedTexture?b.mipmaps[st]:b.image;if(X!==null)dt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Gt=X.min.x,Vt=X.min.y,Ut=X.isBox3?X.min.z:0;else{const on=Math.pow(2,-z);dt=Math.floor(Me.width*on),Mt=Math.floor(Me.height*on),b.isDataArrayTexture?Et=Me.depth:b.isData3DTexture?Et=Math.floor(Me.depth*on):Et=1,Gt=0,Vt=0,Ut=0}q!==null?(ne=q.x,ae=q.y,Se=q.z):(ne=0,ae=0,Se=0);const se=qt.convert(N.format),Nt=qt.convert(N.type);let Ue;N.isData3DTexture?(P.setTexture3D(N,0),Ue=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Ue=D.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Ue=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const le=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gi=D.getParameter(D.UNPACK_SKIP_PIXELS),$e=D.getParameter(D.UNPACK_SKIP_ROWS),Qi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const xe=b.isDataArrayTexture||b.isData3DTexture,sn=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const on=At.get(b),He=At.get(N),Xe=At.get(on.__renderTarget),go=At.get(He.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,Xe.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,go.__webglFramebuffer);for(let Qn=0;Qn<Et;Qn++)xe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(b).__webglTexture,z,Ut+Qn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(N).__webglTexture,st,Se+Qn)),D.blitFramebuffer(Gt,Vt,dt,Mt,ne,ae,dt,Mt,D.DEPTH_BUFFER_BIT,D.NEAREST);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||At.has(b)){const on=At.get(b),He=At.get(N);yt.bindFramebuffer(D.READ_FRAMEBUFFER,Tc),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ac);for(let Xe=0;Xe<Et;Xe++)xe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,z,Ut+Xe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,z),sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,st,Se+Xe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,st),z!==0?D.blitFramebuffer(Gt,Vt,dt,Mt,ne,ae,dt,Mt,D.COLOR_BUFFER_BIT,D.NEAREST):sn?D.copyTexSubImage3D(Ue,st,ne,ae,Se+Xe,Gt,Vt,dt,Mt):D.copyTexSubImage2D(Ue,st,ne,ae,Gt,Vt,dt,Mt);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else sn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ue,st,ne,ae,Se,dt,Mt,Et,se,Nt,Me.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Ue,st,ne,ae,Se,dt,Mt,Et,se,Me.data):D.texSubImage3D(Ue,st,ne,ae,Se,dt,Mt,Et,se,Nt,Me):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,st,ne,ae,dt,Mt,se,Nt,Me.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,st,ne,ae,Me.width,Me.height,se,Me.data):D.texSubImage2D(D.TEXTURE_2D,st,ne,ae,dt,Mt,se,Nt,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,le),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gi),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qi),st===0&&N.generateMipmaps&&D.generateMipmap(Ue),yt.unbindTexture()},this.copyTextureToTexture3D=function(b,N,X=null,q=null,z=0){return b.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,b=arguments[2],N=arguments[3],z=arguments[4]||0),Li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,X,q,z)},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&P.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?P.setTextureCube(b,0):b.isData3DTexture?P.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?P.setTexture2DArray(b,0):P.setTexture2D(b,0),yt.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,yt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const c0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const h0=new sa(-1,1,1,-1,0,1);class u0 extends Oe{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const d0=new u0;class f0{constructor(t){this._mesh=new T(d0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,h0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hc extends fo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$l.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new f0(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class vl extends fo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class p0 extends fo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class m0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new Jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hc(c0),this.copyPass.material.blending=zn,this.clock=new sc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vl!==void 0&&(r instanceof vl?n=!0:r instanceof p0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class g0 extends fo{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new kt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const v0={uniforms:{tDiffuse:{value:null},uResolution:{value:new gt(1280,720)},uFocusY:{value:.48},uRange:{value:.23},uStrength:{value:2.35},uSaturation:{value:1.14},uNightFactor:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocusY;
    uniform float uRange;
    uniform float uStrength;
    uniform float uSaturation;
    uniform float uNightFactor;
    varying vec2 vUv;

    void main() {
      // 计算距焦平面的纵向距离（模拟移轴微距镜头的上下模糊）
      float dist = abs(vUv.y - uFocusY);
      float blurAmount = smoothstep(uRange, 0.56, dist) * uStrength;

      vec2 texel = 1.0 / uResolution;
      vec4 col = vec4(0.0);

      if (blurAmount > 0.02) {
        // 13-tap 柔和圆盘模糊（兼顾微缩景深质感与高帧率）
        float total = 0.0;
        vec2 offsets[13];
        offsets[0]  = vec2( 0.0,  0.0);
        offsets[1]  = vec2( 1.0,  0.0);
        offsets[2]  = vec2(-1.0,  0.0);
        offsets[3]  = vec2( 0.0,  1.0);
        offsets[4]  = vec2( 0.0, -1.0);
        offsets[5]  = vec2( 0.7,  0.7);
        offsets[6]  = vec2(-0.7,  0.7);
        offsets[7]  = vec2( 0.7, -0.7);
        offsets[8]  = vec2(-0.7, -0.7);
        offsets[9]  = vec2( 1.8,  0.4);
        offsets[10] = vec2(-1.8, -0.4);
        offsets[11] = vec2( 0.4,  1.8);
        offsets[12] = vec2(-0.4, -1.8);

        for (int i = 0; i < 13; i++) {
          float w = (i == 0) ? 2.0 : (i < 9 ? 1.1 : 0.7);
          col += texture2D(tDiffuse, clamp(vUv + offsets[i] * texel * blurAmount * 2.2, 0.002, 0.998)) * w;
          total += w;
        }
        col /= total;
      } else {
        col = texture2D(tDiffuse, vUv);
      }

      // 织梦岛风格：轻微提升饱和度与柔和亮部暖调
      float luma = dot(col.rgb, vec3(0.299, 0.587, 0.114));
      col.rgb = mix(vec3(luma), col.rgb, uSaturation);

      // 极轻微的边缘柔光暗角
      vec2 center = vUv - 0.5;
      float vig = 1.0 - dot(center, center) * mix(0.22, 0.42, uNightFactor);
      col.rgb *= vig;

      gl_FragColor = vec4(col.rgb, 1.0);
    }
  `};class x0{constructor(t){this.container=t,this.width=window.innerWidth,this.height=window.innerHeight,this.scene=new tu,this.scene.background=new kt(7066866),this.scene.fog=new Jr(8051957,.0052),this.camera=new Qe(40,this.width/this.height,.5,420),this.camera.position.set(0,26,28),this.isMobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||window.innerWidth<860,this.renderer=new l0({antialias:!this.isMobile,powerPreference:"high-performance"}),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.isMobile?1.5:2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=El,this.renderer.toneMapping=Al,this.renderer.toneMappingExposure=1.12,t.appendChild(this.renderer.domElement),this.composer=new m0(this.renderer),this.renderPass=new g0(this.scene,this.camera),this.composer.addPass(this.renderPass),this.tiltShiftPass=new hc(v0),this.tiltShiftPass.uniforms.uResolution.value.set(this.width,this.height),this.composer.addPass(this.tiltShiftPass),this.setupLights(),this.setupSkyClouds(),this.dayTime=.28,this.nightFactor=0,window.addEventListener("resize",()=>this.onResize())}setupLights(){this.hemiLight=new yu(14350335,16771522,1.18),this.scene.add(this.hemiLight),this.sunLight=new Ga(16775140,2.05),this.sunLight.position.set(28,42,22),this.sunLight.castShadow=!0;const t=this.isMobile?1024:2048;this.sunLight.shadow.mapSize.width=t,this.sunLight.shadow.mapSize.height=t;const e=42;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=140,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new Ga(10217727,.45),this.rimLight.position.set(-25,18,-28),this.scene.add(this.rimLight)}setupSkyClouds(){this.clouds=[];const t=new fi({color:16777215,roughness:.75,metalness:0});for(let e=0;e<14;e++){const n=new ot,i=3+e%3;for(let a=0;a<i;a++){const l=2.6+Math.sin(a*2.1+e)*1.1,c=new T(new pt(l,12,10),t);c.position.set((a-(i-1)/2)*2.4,Math.sin(a)*.6,a%2*.8),c.scale.set(1.2,.78,1),n.add(c)}const o=e/14*Math.PI*2,r=75+e%4*22;n.position.set(Math.cos(o)*r,24+e%3*4,Math.sin(o)*r),n.userData={speed:.8+e%3*.4,baseZ:n.position.z},this.scene.add(n),this.clouds.push(n)}}update(t,e,n=!0){n&&(this.dayTime=(this.dayTime+t/180)%1);const i=(this.dayTime-.15)*Math.PI*2,o=Math.sin(i),r=Math.cos(i),a=zt.smoothstep(-o,-.05,.45),l=Math.max(0,1-Math.abs(o-.08)*3.8);this.nightFactor=a;const c=r*32+12,h=Math.max(18,o*36+24);this.sunLight.position.set(e.x+c,h,e.z+22),this.sunLight.target.position.set(e.x,0,e.z);const d=new kt(7066866),f=new kt(16752232),g=new kt(1780558),v=d.clone().lerp(f,l*.72).lerp(g,a);this.scene.background.copy(v),this.scene.fog.color.copy(v);const m=new kt(16774622),p=new kt(16753755),_=new kt(8959231);this.sunLight.color.copy(m).lerp(p,l*.85).lerp(_,a),this.sunLight.intensity=zt.lerp(2.05,1.18,a),this.hemiLight.intensity=zt.lerp(1.18,.78,a),this.hemiLight.color.setHex(a>.5?8038128:14350335),this.tiltShiftPass.uniforms.uNightFactor.value=a;for(const y of this.clouds)y.position.x+=y.userData.speed*t,y.position.x>160&&(y.position.x=-160)}setMorning(){this.dayTime=.28}render(){this.composer.render()}onResize(){this.width=window.innerWidth,this.height=window.innerHeight,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height),this.composer.setSize(this.width,this.height),this.tiltShiftPass.uniforms.uResolution.value.set(this.width,this.height)}}const Un=[{id:"home",name:"漂流海滩岛",subtitle:"温暖的初始营地",biome:"tropical",x:0,z:0,radius:26,hillRadius:15,hillHeight:2.2,hillOffsetX:-3,hillOffsetZ:-4,colorSand:16242827,colorGrass:6474057,colorCliff:12157523,dockAngle:.45,treasureCount:1,gemColor:null},{id:"coral",name:"藏宝礁石岛",subtitle:"椰子蟹与黄金宝箱",biome:"coral",x:68,z:-48,radius:21,hillRadius:11,hillHeight:2.5,hillOffsetX:2,hillOffsetZ:-2,colorSand:16507554,colorGrass:5228413,colorCliff:13208424,dockAngle:2.4,treasureCount:2,gemId:"gem_emerald",gemName:"翡翠海之泪",gemColor:3008667},{id:"volcano",name:"火山宝石岛",subtitle:"熔岩铁矿与骷髅卫士",biome:"volcano",x:-66,z:-56,radius:23,hillRadius:13,hillHeight:3.4,hillOffsetX:0,hillOffsetZ:-1,colorSand:6775662,colorGrass:4801618,colorCliff:3683135,dockAngle:.8,treasureCount:2,gemId:"gem_ruby",gemName:"熔岩红宝石",gemColor:16729440},{id:"mist",name:"迷雾幽灵岛",subtitle:"荧光蘑菇与远古沉船",biome:"mist",x:-56,z:62,radius:20,hillRadius:10,hillHeight:2.3,hillOffsetX:-2,hillOffsetZ:2,colorSand:10135992,colorGrass:4881292,colorCliff:5397875,dockAngle:-.7,treasureCount:2,gemId:"gem_sapphire",gemName:"星辉蓝宝石",gemColor:4241663}],os=[{tier:1,name:"袖珍单桅帆船",speed:14.5,turnSpeed:2.1,maxHp:100,cannons:1,cannonDamage:24,desc:"轻巧灵活的玩具木帆船，配有 1 门迷你黄铜炮。"},{tier:2,name:"武装海盗炮舰",speed:18.5,turnSpeed:2.35,maxHp:160,cannons:2,cannonDamage:38,desc:"加厚船体并安装双联黄铜炮与红白海盗帆，破浪更快！"},{tier:3,name:"黄金微缩盖伦船",speed:22.5,turnSpeed:2.6,maxHp:240,cannons:3,cannonDamage:55,desc:"传说级双桅海盗旗舰！金色船首像、三连发齐射与极速航行。"}],uc=[{id:"cook_fish",category:"survival",name:"炭烤海鱼串",icon:"🐟",desc:"在篝火上烤得金黄酥脆。回复 40 生命与 45 活力。",cost:{fish:1,wood:1},result:{cookedFish:1}},{id:"craft_potion",category:"survival",name:"荧光海蓝药水",icon:"🧪",desc:"神秘荧光液体。瞬间回复满生命与 30 活力。",cost:{coconut:2,stone:1,gold:10},result:{potion:1}},{id:"repair_ship",category:"ship",name:"紧急船体修补",icon:"🔨",desc:"用结实原木修补船板，恢复 60 点船体耐久。",cost:{wood:3},action:"repairShip"},{id:"build_shelter",category:"camp",name:"棕榈叶庇护所",icon:"⛺",desc:"在营地搭建舒适小窝，靠近可休息到天亮并回满生命！",cost:{wood:6,coconut:2},building:"shelter",once:!0},{id:"build_workbench",category:"camp",name:"木匠工作台",icon:"🧰",desc:"解锁精钢弯刀与海盗旗舰升级蓝图。",cost:{wood:5,stone:4},building:"workbench",once:!0},{id:"build_fishrack",category:"camp",name:"营地晾鱼架",icon:"🎣",desc:"精致营地设施，每隔一段时间自动为你晒好一条烤鱼！",cost:{wood:4,fish:1},building:"fishrack",once:!0},{id:"build_turret",category:"camp",name:"自动椰子炮台",icon:"🥥",desc:"建在海滩营地，自动瞄准并炮击靠近营地的海蟹与怪物！",cost:{wood:5,stone:4,coconut:2},building:"turret",once:!0},{id:"craft_bombs",category:"survival",name:"卡通圆炸弹 ×3",icon:"💣",desc:"按 [5] 投掷！可大范围爆破怪物、矿石与地牢裂缝秘密墙！",cost:{stone:2,iron:1,wood:1},result:{bomb:3}},{id:"upgrade_sword",category:"gear",name:"精钢海盗弯刀",icon:"⚔️",desc:"攻击力与砍伐效率大幅提升（需先建造木匠工作台）。",cost:{iron:4,wood:3,gold:25},requiresBuilding:"workbench",action:"upgradeSword",once:!0},{id:"upgrade_ship_2",category:"ship",name:"升级：武装海盗炮舰 (T2)",icon:"⛵",desc:"双炮齐发、更高耐久与航速（需木匠工作台）。",cost:{wood:10,iron:4,gold:40},requiresBuilding:"workbench",action:"upgradeShip2",once:!0},{id:"upgrade_ship_3",category:"ship",name:"升级：黄金微缩盖伦船 (T3)",icon:"🏴‍☠️",desc:"双桅旗舰，三连发炮击与黄金船首像！（需 T2 船）",cost:{wood:14,iron:8,gold:80},requiresShipTier:2,action:"upgradeShip3",once:!0}],Ko={wood:{name:"原木",icon:"🪵"},stone:{name:"圆石",icon:"🪨"},iron:{name:"铁矿",icon:"⛏️"},coconut:{name:"青椰子",icon:"🥥"},fish:{name:"海鱼",icon:"🐠"},cookedFish:{name:"烤鱼串",icon:"🍢"},potion:{name:"荧光药水",icon:"🧪"},bomb:{name:"圆炸弹",icon:"💣"},gold:{name:"金币",icon:"🪙"}};class _0{constructor(t){const e=[];for(let l=0;l<4;l++){const c=Un[l]||{x:999,z:999,radius:1};e.push(new A(c.x,c.z,c.radius))}this.uniforms={uTime:{value:0},uIslands:{value:e},uShallowColor:{value:new kt(3925720)},uMidColor:{value:new kt(1488089)},uDeepColor:{value:new kt(1144760)},uFoamColor:{value:new kt(16187391)},uNightFactor:{value:0},uShipPos:{value:new gt(0,0)},uShipSpeed:{value:0}};const n=`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;

      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        float w1 = sin(worldPosition.x * 0.22 + uTime * 1.9) * cos(worldPosition.z * 0.20 + uTime * 1.45);
        float w2 = sin((worldPosition.x + worldPosition.z) * 0.14 - uTime * 1.25);
        float wave = (w1 * 0.16 + w2 * 0.12);
        worldPosition.y += wave;

        vWorldPos = worldPosition.xyz;
        vWave = wave;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,i=`
      uniform float uTime;
      uniform vec3 uIslands[4];
      uniform vec3 uShallowColor;
      uniform vec3 uMidColor;
      uniform vec3 uDeepColor;
      uniform vec3 uFoamColor;
      uniform float uNightFactor;
      uniform vec2 uShipPos;
      uniform float uShipSpeed;

      varying vec3 vWorldPos;
      varying float vWave;

      // 风格化焦散网格函数（仿织梦岛树脂果冻水底纹理）
      float caustics(vec2 p, float t) {
        vec2 uv1 = p * 0.26 + vec2(t * 0.12, t * 0.08);
        vec2 uv2 = p * 0.22 - vec2(t * 0.09, -t * 0.11);
        float c1 = sin(uv1.x * 3.1 + sin(uv1.y * 2.7 + t)) * cos(uv1.y * 2.9 + cos(uv1.x * 2.4));
        float c2 = sin(uv2.x * 3.5 - cos(uv2.y * 2.5 - t * 0.8)) * cos(uv2.y * 3.2);
        float c = abs(c1 + c2) * 0.5;
        return smoothstep(0.55, 0.92, c);
      }

      void main() {
        // 计算到最近岛屿岸边的距离
        float minDist = 999.0;
        for (int i = 0; i < 4; i++) {
          float d = length(vWorldPos.xz - uIslands[i].xy) - uIslands[i].z;
          minDist = min(minDist, d);
        }

        // 浅滩到深海渐变
        float shallowMask = 1.0 - smoothstep(-1.5, 11.0, minDist);
        float deepMask = smoothstep(7.0, 28.0, minDist);

        vec3 waterCol = mix(uMidColor, uDeepColor, deepMask);
        waterCol = mix(waterCol, uShallowColor, shallowMask);

        // 焦散亮纹（浅滩更明显，营造果冻清澈感）
        float caust = caustics(vWorldPos.xz, uTime);
        waterCol += vec3(0.24, 0.36, 0.34) * caust * (0.28 + shallowMask * 0.55);

        // 卡通岸边周期性白色泡沫环
        float shoreWave = sin(minDist * 2.6 - uTime * 3.2) * 0.5 + 0.5;
        float foamBand = (1.0 - smoothstep(0.0, 2.8, abs(minDist + 0.6))) * smoothstep(0.32, 0.68, shoreWave + (1.0 - smoothstep(0.0, 1.4, abs(minDist + 0.4))) * 0.55);
        // 紧贴沙滩边的持续细白泡沫
        float edgeFoam = 1.0 - smoothstep(-0.3, 1.25, abs(minDist + 0.65));

        // 船身周围水花涟漪
        float shipDist = length(vWorldPos.xz - uShipPos);
        float shipRing = (1.0 - smoothstep(1.8, 3.6 + uShipSpeed * 0.08, shipDist)) *
                         smoothstep(0.2, 0.7, sin(shipDist * 4.0 - uTime * 7.0) * 0.5 + 0.5) * 0.75;

        float totalFoam = clamp(max(max(foamBand * 0.85, edgeFoam * 0.9), shipRing), 0.0, 1.0);
        waterCol = mix(waterCol, uFoamColor, totalFoam);

        // 波峰柔和高光点（塑料/果冻光泽感）
        float sparkle = smoothstep(0.18, 0.27, vWave) * 0.22;
        waterCol += vec3(sparkle);

        // 夜间偏冷深蓝调
        vec3 nightTint = vec3(0.26, 0.42, 0.68);
        waterCol = mix(waterCol, waterCol * nightTint, uNightFactor * 0.72);

        // 远景淡淡融入海天雾
        float camDist = length(vWorldPos.xz - cameraPosition.xz);
        float fogFactor = 1.0 - exp(-pow(camDist * 0.0052, 2.0));
        vec3 fogCol = mix(vec3(0.48, 0.86, 0.96), vec3(0.11, 0.17, 0.31), uNightFactor);
        waterCol = mix(waterCol, fogCol, clamp(fogFactor, 0.0, 0.92));

        // 浅滩微透明，看到底沙更有果冻质感
        float alpha = mix(0.95, 0.78, shallowMask * (1.0 - totalFoam));
        gl_FragColor = vec4(waterCol, alpha);
      }
    `,o=new Pe(460,460,140,140);o.rotateX(-Math.PI/2),this.material=new hn({uniforms:this.uniforms,vertexShader:n,fragmentShader:i,transparent:!0,depthWrite:!1}),this.mesh=new T(o,this.material),this.mesh.position.y=0,this.mesh.renderOrder=2,t.add(this.mesh);const r=new Pe(480,480);r.rotateX(-Math.PI/2);const a=new fi({color:2001830,roughness:.9});this.seabed=new T(r,a),this.seabed.position.y=-2.2,t.add(this.seabed)}update(t,e,n,i){this.uniforms.uTime.value+=t,this.uniforms.uNightFactor.value=e,n&&(this.uniforms.uShipPos.value.set(n.x,n.z),this.uniforms.uShipSpeed.value=i)}}class y0{constructor(t){this.scene=t,this.particles=[],this.sharedSphere=new pt(.18,8,6),this.sharedBox=new Tt(.22,.22,.22),this.sharedStar=new Re(.22,0),this.sharedRing=new cn(.35,.62,20),this.sharedRing.rotateX(-Math.PI/2),this.shockRings=[],this.fireflies=[];const e=new pe({color:16771435});for(let n=0;n<24;n++){const i=new T(new pt(.09,6,6),e);i.visible=!1;const o=Math.random()*Math.PI*2,r=3+Math.random()*19;i.userData={baseX:Math.cos(o)*r,baseZ:Math.sin(o)*r,phase:Math.random()*Math.PI*2,speed:1.2+Math.random()*1.4},t.add(i),this.fireflies.push(i)}}spawnBurst(t,{count:e=10,color:n=16777215,shape:i="sphere",speed:o=4.5,upSpeed:r=4.5,gravity:a=12,scale:l=1,life:c=.65,emissive:h=!1}={}){const u=i==="box"?this.sharedBox:i==="star"?this.sharedStar:this.sharedSphere,d=h?new pe({color:n,transparent:!0,opacity:1}):new fi({color:n,roughness:.35,transparent:!0,opacity:1});for(let f=0;f<e;f++){const g=new T(u,d);g.position.copy(t),g.position.x+=(Math.random()-.5)*.4,g.position.z+=(Math.random()-.5)*.4;const v=l*(.65+Math.random()*.7);g.scale.setScalar(v);const m=Math.random()*Math.PI*2,p=o*(.35+Math.random()*.75),_=Math.cos(m)*p,y=Math.sin(m)*p,x=r*(.55+Math.random()*.75);this.scene.add(g),this.particles.push({mesh:g,mat:d,vx:_,vy:x,vz:y,gravity:a,life:c*(.75+Math.random()*.45),maxLife:c,initScale:v,rotSpeed:(Math.random()-.5)*9})}}spawnWakeBubble(t,e=1.2){const n=new pe({color:16777215,transparent:!0,opacity:.92,depthWrite:!1}),i=new T(this.sharedSphere,n);i.position.set(t.x+(Math.random()-.5)*.7,.26,t.z+(Math.random()-.5)*.7),i.scale.set(e,e*.3,e),i.renderOrder=4,this.scene.add(i),this.particles.push({mesh:i,mat:n,vx:(Math.random()-.5)*.6,vy:.08,vz:(Math.random()-.5)*.6,gravity:0,life:.75,maxLife:.75,initScale:e,isFlat:!0,rotSpeed:0})}spawnWaterSplash(t){this.spawnBurst(t,{count:18,color:15925247,shape:"sphere",speed:3.2,upSpeed:9.5,gravity:16,scale:1.6,life:.85,emissive:!0}),this.spawnBurst(t,{count:10,color:5302496,shape:"sphere",speed:5.5,upSpeed:4.5,gravity:13,scale:1.2,life:.65,emissive:!0})}spawnCampfireSmoke(t){const e=new pe({color:16774628,transparent:!0,opacity:.55}),n=new T(this.sharedSphere,e);n.position.set(t.x+(Math.random()-.5)*.3,t.y+.7,t.z+(Math.random()-.5)*.3),n.scale.setScalar(.65),this.scene.add(n),this.particles.push({mesh:n,mat:e,vx:(Math.random()-.5)*.4,vy:1.9+Math.random()*.7,vz:(Math.random()-.5)*.4,gravity:-.4,life:1.35,maxLife:1.35,initScale:.65,grow:!0,rotSpeed:1})}spawnHitImpact(t,{color:e=16770142,isCrit:n=!1,dir:i=null}={}){const o=new pe({color:n?7402495:e,transparent:!0,opacity:.94,side:me,depthWrite:!1}),r=new T(this.sharedRing,o);if(r.position.set(t.x,Math.max(.35,t.y),t.z),r.scale.setScalar(.5),r.renderOrder=5,this.scene.add(r),this.shockRings.push({mesh:r,mat:o,life:n?.36:.24,maxLife:n?.36:.24,maxScale:n?4.5:2.7}),i){const a=Math.atan2(i.z,i.x),l=n?16:10,c=new pe({color:n?7403775:e,transparent:!0,opacity:1});for(let h=0;h<l;h++){const u=new T(this.sharedStar,c);u.position.copy(t);const d=(Math.random()-.5)*1.15,f=a+d,g=(n?9.5:6.8)*(.55+Math.random()*.65),v=(n?1.4:1)*(.65+Math.random()*.6);u.scale.setScalar(v),this.scene.add(u),this.particles.push({mesh:u,mat:c,vx:Math.cos(f)*g,vy:(n?6.5:4.6)*(.5+Math.random()*.7),vz:Math.sin(f)*g,gravity:14,life:n?.55:.4,maxLife:n?.55:.4,initScale:v,rotSpeed:(Math.random()-.5)*14})}}else this.spawnBurst(t,{count:n?18:11,color:n?7402495:e,shape:"star",speed:n?7.8:5.4,upSpeed:n?7.5:5,gravity:13,scale:n?1.45:1.05,life:n?.65:.48,emissive:!0});this.spawnBurst(t,{count:n?10:6,color:16777215,shape:"sphere",speed:n?6.2:4.2,upSpeed:n?5.5:3.8,gravity:11,scale:.72,life:.34,emissive:!0})}spawnBombExplosion(t){this.spawnBurst(t,{count:20,color:16743199,shape:"sphere",speed:7.5,upSpeed:8.5,gravity:10,scale:1.75,life:.75,emissive:!0}),this.spawnBurst(t,{count:14,color:16774877,shape:"sphere",speed:5.2,upSpeed:6.2,gravity:3,scale:2.1,life:.95,emissive:!0}),this.spawnBurst(t,{count:12,color:16770125,shape:"star",speed:8.5,upSpeed:9.5,gravity:12,scale:1.4,life:.8,emissive:!0})}update(t,e,n,i){for(let r=this.particles.length-1;r>=0;r--){const a=this.particles[r];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),a.mat.dispose(),this.particles.splice(r,1);continue}a.vy-=a.gravity*t,a.mesh.position.x+=a.vx*t,a.mesh.position.y+=a.vy*t,a.mesh.position.z+=a.vz*t,a.rotSpeed&&(a.mesh.rotation.x+=a.rotSpeed*t,a.mesh.rotation.y+=a.rotSpeed*t);const l=Math.max(0,a.life/a.maxLife);if(a.isFlat){const c=a.initScale*(1.35-l*.35);a.mesh.scale.set(c,c*.25,c),a.mat.opacity=l*.85}else if(a.grow){const c=a.initScale*(1+(1-l)*1.4);a.mesh.scale.setScalar(c),a.mat.opacity=l*.55}else a.mesh.scale.setScalar(a.initScale*l),a.mat.opacity=Math.min(1,l*1.6)}for(let r=this.shockRings.length-1;r>=0;r--){const a=this.shockRings[r];if(a.life-=t,a.life<=0){this.scene.remove(a.mesh),a.mat.dispose(),this.shockRings.splice(r,1);continue}const l=1-a.life/a.maxLife;a.mesh.scale.setScalar(.5+l*a.maxScale),a.mat.opacity=(1-l)*.92}const o=n>.35;for(const r of this.fireflies)if(r.visible=o,o){const a=r.userData;r.position.set(a.baseX+Math.sin(e*a.speed+a.phase)*1.2,1.4+Math.sin(e*a.speed*1.6+a.phase)*.6,a.baseZ+Math.cos(e*a.speed*.9+a.phase)*1.2);const l=.65+Math.sin(e*5+a.phase)*.45;r.scale.setScalar(l)}}}class M0{constructor(t,e=22){this.scene=t,this.maxSegments=e,this.samples=[],this.active=!1,this.maxAge=.22;const n=(e+1)*2;this.positions=new Float32Array(n*3),this.uvs=new Float32Array(n*2),this.alphas=new Float32Array(n);const i=[];for(let o=0;o<e;o++){const r=o*2,a=r+1,l=r+2,c=r+3;i.push(r,a,l,a,c,l)}this.geometry=new Oe,this.geometry.setAttribute("position",new nn(this.positions,3)),this.geometry.setAttribute("uv",new nn(this.uvs,2)),this.geometry.setAttribute("aAlpha",new nn(this.alphas,1)),this.geometry.setIndex(i),this.geometry.setDrawRange(0,0),this.uniforms={uCoreColor:{value:new kt(16777215)},uEdgeColor:{value:new kt(16769405)},uIntensity:{value:1}},this.material=new hn({uniforms:this.uniforms,vertexShader:`
        attribute float aAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uCoreColor;
        uniform vec3 uEdgeColor;
        uniform float uIntensity;
        varying vec2 vUv;
        varying float vAlpha;

        void main() {
          // vUv.y: 0=刀根, 1=刀尖；刀尖处更明亮锐利，刀根柔和淡出
          float bladeMask = smoothstep(0.0, 0.35, vUv.y);
          float tipHot = smoothstep(0.55, 0.98, vUv.y);
          // 头部尖锐渐显、尾部平滑羽化消失
          float tailFade = pow(clamp(vAlpha, 0.0, 1.0), 1.45);
          float headFade = smoothstep(0.0, 0.14, 1.0 - vUv.x);

          vec3 col = mix(uEdgeColor, uCoreColor, tipHot * 0.85 + 0.12) * uIntensity;
          float alpha = bladeMask * tailFade * headFade * 0.92;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:no,side:me}),this.mesh=new T(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,t.add(this.mesh),this.crossFlashes=[],this.flashGeo=new Pe(1.9,.28)}setStyle(t=1,e=!1){t>=3?(this.uniforms.uCoreColor.value.setHex(16776166),this.uniforms.uEdgeColor.value.setHex(e?16743199:16765491),this.uniforms.uIntensity.value=e?1.45:1.2):t===2?(this.uniforms.uCoreColor.value.setHex(16777215),this.uniforms.uEdgeColor.value.setHex(e?3729663:7134207),this.uniforms.uIntensity.value=e?1.4:1.15):(this.uniforms.uCoreColor.value.setHex(16777215),this.uniforms.uEdgeColor.value.setHex(e?16758861:16773288),this.uniforms.uIntensity.value=e?1.35:1.1)}beginStroke(t=1,e=!1){this.samples=[],this.active=!0,this.maxAge=e?.28:.2,this.setStyle(t,e)}endStroke(){this.active=!1}spawnCrossFlash(t,e=16774048,n=!1){const i=new ot;i.position.copy(t);const o=new pe({color:n?7403775:e,transparent:!0,opacity:1,blending:no,depthWrite:!1,side:me}),r=new T(this.flashGeo,o);r.rotation.z=Math.PI*.22+(Math.random()-.5)*.4;const a=new T(this.flashGeo,o);a.rotation.z=r.rotation.z+Math.PI*.5,a.scale.set(.65,.8,1),i.add(r,a),i.scale.setScalar(n?1.55:1.05),i.renderOrder=9,this.scene.add(i),this.crossFlashes.push({group:i,mat:o,life:n?.22:.15,maxLife:n?.22:.15,initScale:n?1.55:1.05})}addSample(t,e){if(this.samples.length>0){const n=this.samples[0],i=n.tip.distanceTo(e);if(i>.32){const o=Math.min(4,Math.ceil(i/.26));for(let r=1;r<o;r++){const a=r/o;this.samples.unshift({base:n.base.clone().lerp(t,a),tip:n.tip.clone().lerp(e,a),age:0})}}}this.samples.unshift({base:t.clone(),tip:e.clone(),age:0}),this.samples.length>this.maxSegments+1&&(this.samples.length=this.maxSegments+1)}update(t,e){for(let i=this.samples.length-1;i>=0;i--)this.samples[i].age+=t,this.samples[i].age>=this.maxAge&&this.samples.splice(i,1);const n=this.samples.length;if(n<2)this.geometry.setDrawRange(0,0);else{for(let i=0;i<n;i++){const o=this.samples[i],r=i/Math.max(1,n-1),a=Math.max(0,1-o.age/this.maxAge)*(1-r*.72),l=i*2,c=i*2+1;this.positions[l*3]=o.base.x,this.positions[l*3+1]=o.base.y,this.positions[l*3+2]=o.base.z,this.positions[c*3]=o.tip.x,this.positions[c*3+1]=o.tip.y,this.positions[c*3+2]=o.tip.z,this.uvs[l*2]=r,this.uvs[l*2+1]=0,this.uvs[c*2]=r,this.uvs[c*2+1]=1,this.alphas[l]=a,this.alphas[c]=a}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0,this.geometry.setDrawRange(0,(n-1)*6)}for(let i=this.crossFlashes.length-1;i>=0;i--){const o=this.crossFlashes[i];if(o.life-=t,o.life<=0){this.scene.remove(o.group),o.mat.dispose(),this.crossFlashes.splice(i,1);continue}e&&o.group.quaternion.copy(e.quaternion);const r=1-o.life/o.maxLife;o.group.scale.setScalar(o.initScale*(.75+r*.85)),o.mat.opacity=1-r}}}class w0{constructor(){this.ctx=null,this.muted=!1,this.bgmPlaying=!1,this.bgmTimer=null,this.stepIdx=0}init(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}toggleMute(){return this.muted=!this.muted,this.muted?this.stopBgm():this.startBgm(),this.muted}playTone(t,e=.12,n="triangle",i=.16,o=null,r=0){if(this.muted||!this.ctx)return;const a=this.ctx.currentTime+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,a),o&&l.frequency.exponentialRampToValueAtTime(Math.max(30,o),a+e),c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(i,a+.015),c.gain.exponentialRampToValueAtTime(.001,a+e),l.connect(c),c.connect(this.ctx.destination),l.start(a),l.stop(a+e+.02)}playNoise(t=.14,e=.12,n=1200){if(this.muted||!this.ctx)return;const i=Math.floor(this.ctx.sampleRate*t),o=this.ctx.createBuffer(1,i,this.ctx.sampleRate),r=o.getChannelData(0);for(let u=0;u<i;u++)r[u]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=o;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=n;const c=this.ctx.createGain(),h=this.ctx.currentTime;c.gain.setValueAtTime(e,h),c.gain.exponentialRampToValueAtTime(.001,h+t),a.connect(l),l.connect(c),c.connect(this.ctx.destination),a.start(h)}playSlash(t=1,e=!1){this.init();const n=t===3||e?380:t===2?620:520;this.playNoise(e?.14:.085,e?.15:.1,e?1700:2500),this.playTone(n,e?.14:.09,"triangle",e?.16:.12,n*.36),e&&this.playTone(140,.16,"sine",.16,55)}playChopWood(){this.init(),this.playTone(220,.08,"triangle",.24,105),this.playTone(95,.09,"sine",.18,48),this.playTone(390,.05,"sine",.12,220,.015)}playMineRock(){this.init(),this.playTone(820,.1,"square",.09,1220),this.playTone(1380,.09,"triangle",.11,900,.015),this.playTone(115,.08,"sine",.16,55)}playPickup(){this.init(),this.playTone(587,.08,"sine",.14,880),this.playTone(880,.12,"triangle",.14,1174,.06)}playHitEnemy(t=!1){this.init(),this.playTone(t?125:190,t?.17:.1,"sawtooth",t?.18:.14,52),this.playTone(t?88:110,t?.2:.12,"sine",t?.28:.18,36),this.playNoise(t?.12:.07,t?.18:.12,t?1200:950),t&&this.playTone(980,.09,"triangle",.13,1480,.01)}playKillConfirm(){this.init(),this.playTone(95,.24,"sine",.3,34),this.playTone(660,.1,"triangle",.14,990,.02),this.playTone(990,.15,"sine",.14,1320,.08)}playHurt(){this.init(),this.playTone(240,.18,"sawtooth",.16,95)}playCannon(){this.init(),this.playTone(135,.28,"sine",.28,38),this.playNoise(.26,.22,650)}playSplash(){this.init(),this.playNoise(.22,.15,1600),this.playTone(320,.14,"sine",.1,140)}playEat(){this.init(),this.playTone(340,.07,"triangle",.16,460),this.playTone(460,.09,"triangle",.16,620,.09)}playBuild(){this.init(),[392,494,587,784].forEach((e,n)=>this.playTone(e,.14,"triangle",.15,null,n*.07))}playTreasureFanfare(){this.init(),[523.25,659.25,783.99,1046.5].forEach((e,n)=>{const i=n===3?.45:.14;this.playTone(e,i,"triangle",.18,null,n*.12),this.playTone(e*.5,i,"sine",.1,null,n*.12)})}playFishBite(){this.init(),this.playTone(680,.08,"sine",.18,920),this.playTone(920,.12,"sine",.18,1240,.08)}playJump(){this.init(),this.playTone(280,.14,"sine",.16,620),this.playTone(420,.1,"triangle",.09,760,.03)}playLand(){this.init(),this.playTone(170,.07,"triangle",.12,95)}playFootstep(t=!1){if(this.muted||!this.ctx||this.ctx.state!=="running")return;const e=t?220:175,n=(Math.random()-.5)*35;this.playTone(e+n,.04,"triangle",t?.055:.035,95)}startBgm(){if(this.muted||this.bgmPlaying)return;this.init(),this.bgmPlaying=!0;const t=[523.25,0,659.25,587.33,523.25,783.99,0,659.25,698.46,0,659.25,587.33,523.25,392,0,440,523.25,659.25,783.99,0,880,783.99,659.25,523.25,587.33,0,493.88,392,523.25,0,0,0],e=[130.81,0,196,0,130.81,0,196,0,174.61,0,130.81,0,196,0,146.83,0];this.bgmTimer=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=="running")return;const n=t[this.stepIdx%t.length],i=e[this.stepIdx%e.length];n>0&&this.playTone(n,.16,"triangle",.048),i>0&&this.playTone(i,.22,"sine",.055),this.stepIdx++},230)}stopBgm(){this.bgmPlaying=!1,this.bgmTimer&&(clearInterval(this.bgmTimer),this.bgmTimer=null)}}function ji(s,t,e,n=1,i=1){const o=document.createElement("canvas");o.width=s,o.height=t;const r=o.getContext("2d");e(r,s,t);const a=new iu(o);return a.colorSpace=je,(n>1||i>1)&&(a.wrapS=gs,a.wrapT=gs,a.repeat.set(n,i)),a.needsUpdate=!0,a}function to(s="skull"){const t=s===2?"stripes":s===3?"crown":s===1?"skull":s;return ji(512,512,(e,n,i)=>{const o=t==="ghost";if(e.fillStyle=o?"#163847":t==="crown"?"#fff7e0":"#fdf6e4",e.fillRect(0,0,n,i),t==="stripes"){e.fillStyle="#e54b4b";for(let l=0;l<5;l+=2)e.fillRect(0,l*(i/5),n,i/5);e.fillStyle="#fdf6e4",e.beginPath(),e.arc(n/2,i/2,155,0,Math.PI*2),e.fill()}else t==="crown"?(e.strokeStyle="#f2b82c",e.lineWidth=28,e.strokeRect(18,18,n-36,i-36)):o&&(e.strokeStyle="#42ffd2",e.lineWidth=22,e.strokeRect(20,20,n-40,i-40));e.strokeStyle=o?"rgba(66, 255, 210, 0.35)":"rgba(160, 130, 95, 0.28)",e.lineWidth=4,e.setLineDash([12,10]),e.strokeRect(26,26,n-52,i-52),e.setLineDash([]);const r=n/2,a=i/2-12;if(t==="crown"){e.fillStyle="#f5b822",e.beginPath(),e.moveTo(r-110,a+75),e.lineTo(r-125,a-45),e.lineTo(r-50,a+10),e.lineTo(r,a-85),e.lineTo(r+50,a+10),e.lineTo(r+125,a-45),e.lineTo(r+110,a+75),e.closePath(),e.fill(),e.fillStyle="#ff4560",e.beginPath(),e.arc(r,a+28,20,0,Math.PI*2),e.fill();return}e.fillStyle=o?"#52ffe0":"#5e4b3c",e.save(),e.translate(r,a+58);for(const l of[-.42,.42]){e.save(),e.rotate(l),e.beginPath(),e.roundRect(-105,-14,210,28,14),e.fill();for(const c of[-105,105])e.beginPath(),e.arc(c,-12,16,0,Math.PI*2),e.arc(c,12,16,0,Math.PI*2),e.fill();e.restore()}e.restore(),e.beginPath(),e.arc(r,a-12,82,0,Math.PI*2),e.fill(),e.beginPath(),e.roundRect(r-52,a+28,104,58,22),e.fill(),e.fillStyle=o?"#163847":"#fdf6e4",e.beginPath(),e.ellipse(r-30,a-8,21,24,0,0,Math.PI*2),e.ellipse(r+30,a-8,21,24,0,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(r,a+22,9,0,Math.PI*2),e.fill(),e.strokeStyle=o?"#163847":"#fdf6e4",e.lineWidth=7,e.lineCap="round";for(const l of[-24,0,24])e.beginPath(),e.moveTo(r+l,a+56),e.lineTo(r+l,a+78),e.stroke()})}function S0(){return ji(256,256,(s,t,e)=>{s.fillStyle="#ffffff",s.fillRect(0,0,t,e),s.fillStyle="#2d88e8";const n=6;for(let i=0;i<n;i+=2)s.fillRect(0,i*e/n,t,e/n)})}function xl(s="#c57f45",t="#8f5528"){return ji(256,256,(e,n,i)=>{e.fillStyle=s,e.fillRect(0,0,n,i);const o=4;for(let r=0;r<o;r++){const a=r*i/o;e.fillStyle=r%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.05)",e.fillRect(0,a,n,i/o),e.fillStyle=t,e.fillRect(0,a,n,4),e.strokeStyle="rgba(90, 48, 18, 0.14)",e.lineWidth=3,e.beginPath(),e.moveTo(0,a+i/(o*2)),e.bezierCurveTo(n*.3,a+10,n*.7,a+i/o-10,n,a+i/(o*2)),e.stroke()}})}function b0(){return ji(256,256,(s,t,e)=>{s.fillStyle="#b9713b",s.fillRect(0,0,t,e),s.strokeStyle="#7e4920",s.lineWidth=5;for(let o=42;o<t;o+=42)s.beginPath(),s.moveTo(o,0),s.lineTo(o,e),s.stroke();const n=t/2,i=e/2;s.fillStyle="#fff9ec",s.beginPath(),s.arc(n,i-10,42,0,Math.PI*2),s.fill(),s.beginPath(),s.roundRect(n-24,i+16,48,28,10),s.fill(),s.fillStyle="#8b4d20",s.beginPath(),s.arc(n-15,i-10,9,0,Math.PI*2),s.arc(n+15,i-10,9,0,Math.PI*2),s.fill()})}function _l(s,t){return ji(256,256,(e,n,i)=>{e.fillStyle=s,e.fillRect(0,0,n,i),e.fillStyle=t;for(let o=0;o<45;o++){const r=(Math.sin(o*12.9898)*43758.5453%1+1)%1*n,a=(Math.sin(o*78.233)*43758.5453%1+1)%1*i,l=4+o%6*2.2;e.beginPath(),e.arc(r,a,l,0,Math.PI*2),e.fill()}},4,4)}function E0(){return ji(256,256,(s,t,e)=>{s.fillStyle="#b4b2a8",s.fillRect(0,0,t,e),s.fillStyle="#7c7a70",s.fillRect(28,52,200,26),s.fillStyle="#5c5b53",s.beginPath(),s.roundRect(42,86,62,46,14),s.roundRect(152,86,62,46,14),s.fill(),s.fillStyle="#d8d6cc",s.beginPath(),s.arc(73,109,14,0,Math.PI*2),s.arc(183,109,14,0,Math.PI*2),s.fill(),s.fillStyle="#8b897f",s.beginPath(),s.roundRect(108,92,40,74,12),s.fill(),s.fillStyle="#5a5850",s.beginPath(),s.roundRect(54,182,148,38,12),s.fill(),s.fillStyle="#dcdad0";for(let n=68;n<=176;n+=28)s.fillRect(n,190,16,22)})}function Y(s,t={}){return new fi({color:s,roughness:t.roughness??.34,metalness:t.metalness??.04,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??0,map:t.map??null,transparent:t.transparent??!1,opacity:t.opacity??1,side:t.side??On})}const V={skin:Y(16764848,{roughness:.32}),cheek:Y(16748174,{roughness:.4}),eyeBlack:Y(1446938,{roughness:.08,metalness:.1}),eyeWhite:Y(16777215,{roughness:.1}),hairBrown:Y(7225123,{roughness:.38}),redCloth:Y(15022916,{roughness:.42}),hatDark:Y(4140327,{roughness:.36}),leather:Y(8144421,{roughness:.35}),darkPants:Y(2961982,{roughness:.45}),gold:Y(16302898,{roughness:.22,metalness:.65}),brass:Y(15116346,{roughness:.26,metalness:.58}),steel:Y(14082798,{roughness:.2,metalness:.72}),ironDark:Y(4870752,{roughness:.32,metalness:.55}),woodLight:Y(15049827,{roughness:.36,map:xl("#e8a768","#b06d35")}),woodDark:Y(12219456,{roughness:.38,map:xl("#c27a44","#854c24")}),trunk:Y(12088638,{roughness:.44}),palmLeaf:Y(4570175,{roughness:.28}),palmLeafLight:Y(6870090,{roughness:.28}),coconutGreen:Y(7653682,{roughness:.24}),stoneGrey:Y(10134443,{roughness:.48}),mossGreen:Y(6734915,{roughness:.36}),bone:Y(16117468,{roughness:.28}),rope:Y(14860419,{roughness:.55}),shirtStriped:Y(16777215,{roughness:.4,map:S0()}),shieldWood:Y(16777215,{roughness:.38,map:b0()}),totemStone:Y(16777215,{roughness:.45,map:E0()}),lavaGlow:Y(16734751,{roughness:.2,emissive:16729344,emissiveIntensity:1.15}),mushroomGlow:Y(5105407,{roughness:.22,emissive:1947903,emissiveIntensity:.85}),coralPink:Y(16739229,{roughness:.32}),coralOrange:Y(16748098,{roughness:.32}),coralPurple:Y(10316799,{roughness:.32})};function T0(){const s=new ot,t=new ot;s.add(t);const e=new ot;t.add(e);const n=Pt=>(Pt.castShadow=!0,Pt.receiveShadow=!0,Pt),i=new ot;i.position.set(-.22,.45,0);const o=new ot;o.position.set(.22,.45,0);for(const Pt of[i,o]){const yt=n(new T(new Ee(.14,.16,6,10),V.darkPants));yt.position.y=-.1,Pt.add(yt);const ie=n(new T(new pt(.2,12,10),V.leather));ie.scale.set(.95,.78,1.25),ie.position.set(0,-.32,.05),Pt.add(ie);const At=n(new T(new xt(.17,.16,.12,12),V.leather));At.position.y=-.22,Pt.add(At)}e.add(i,o);const r=n(new T(new xt(.36,.42,.68,16),V.shirtStriped));r.position.y=.78,e.add(r);const a=n(new T(new xt(.42,.43,.16,16),V.leather));a.position.y=.56,e.add(a);const l=n(new T(new Tt(.2,.19,.1),V.gold));l.position.set(0,.56,.41),e.add(l);const c=n(new T(new _e(.41,.055,8,20),V.leather));c.position.set(0,.82,0),c.rotation.set(.15,0,.72),e.add(c);const h=new ot;h.position.y=1.48,e.add(h);const u=n(new T(new pt(.52,20,18),V.skin));u.scale.set(1.03,.96,.98),h.add(u);for(const Pt of[-1,1]){const yt=n(new T(new pt(.11,10,8),V.skin));yt.position.set(Pt*.51,-.02,0),h.add(yt)}for(const Pt of[-1,1]){const yt=new T(new Ee(.068,.08,6,10),V.eyeBlack);yt.position.set(Pt*.17,.03,.47),h.add(yt);const ie=new T(new pt(.028,8,8),V.eyeWhite);ie.position.set(Pt*.17+.025,.07,.525),h.add(ie);const At=new T(new pt(.075,8,8),V.cheek);At.scale.set(1.2,.7,.4),At.position.set(Pt*.3,-.09,.43),h.add(At);const P=new T(new Ee(.03,.1,4,8),V.hairBrown);P.position.set(Pt*.18,.17,.47),P.rotation.z=Pt*-.18+Math.PI/2,h.add(P)}const d=new T(new _e(.07,.018,6,12,Math.PI),V.hairBrown);d.position.set(0,-.12,.48),d.rotation.z=Math.PI,h.add(d);const f=n(new T(new _e(.49,.095,10,22),V.redCloth));f.rotation.x=Math.PI/2,f.position.y=.22,h.add(f);const g=n(new T(new we(.11,.35,8),V.redCloth));g.position.set(.28,.1,-.45),g.rotation.set(-.6,0,-.5),h.add(g);const v=new ot;v.position.set(0,.34,.02),v.rotation.x=-.08,h.add(v);const m=n(new T(new pt(.46,16,12,0,Math.PI*2,0,Math.PI*.55),V.hatDark));m.scale.set(1.05,.9,1.05),v.add(m);const p=new xt(.68,.52,.28,3,1,!0),_=Y(4140327,{roughness:.35,side:me}),y=n(new T(p,_));y.position.y=.14,y.rotation.y=Math.PI,v.add(y);const x=new T(new _e(.58,.04,8,3),V.gold);x.rotation.x=Math.PI/2,x.rotation.z=Math.PI/6,x.position.y=.27,v.add(x);const C=new ot;C.position.set(-.46,1.15,.04),e.add(C);const E=n(new T(new Ee(.11,.14,6,10),Y(15743032)));E.rotation.z=.15,C.add(E);const R=n(new T(new pt(.11,10,10),Y(15743032)));R.position.set(0,.16,.02),C.add(R);const I=new T(new we(.055,.11,8),V.gold);I.position.set(0,.14,.13),I.rotation.x=Math.PI/2+.25,C.add(I);const S=new T(new pt(.08,8,8),Y(2672458));S.scale.set(.4,1.1,.8),S.position.set(-.11,.02,-.02),C.add(S);const M=new T(new pt(.08,8,8),Y(2660080));M.scale.set(.4,1.1,.8),M.position.set(.11,.02,-.02),C.add(M);for(const Pt of[-1,1]){const yt=new T(new pt(.025,6,6),V.eyeBlack);yt.position.set(Pt*.075,.18,.085),C.add(yt)}const L=new ot;L.position.set(.44,.96,0),e.add(L);const k=n(new T(new Ee(.11,.24,6,10),V.shirtStriped));k.position.y=-.14,L.add(k);const H=n(new T(new pt(.12,10,10),V.skin));H.position.y=-.32,L.add(H);const O=new ot;O.position.set(0,-.34,.12),O.rotation.x=Math.PI*.42,L.add(O);const W=new ot,F=n(new T(new xt(.05,.055,.24,8),V.leather)),Z=n(new T(new _e(.11,.032,8,12,Math.PI),V.gold));Z.position.set(0,.1,.05),Z.rotation.y=Math.PI/2;const B=V.steel.clone(),J=n(new T(new Tt(.06,.72,.2),B));J.position.set(0,.5,.03),J.rotation.x=-.12,W.add(F,Z,J),O.add(W);const lt=new Te;lt.position.set(0,.22,.05);const _t=new Te;_t.position.set(0,1.38,.08),O.add(lt,_t);const Bt=new ot,Kt=n(new T(new xt(.045,.05,.78,8),V.woodLight));Kt.position.y=.3;const K=n(new T(new Tt(.12,.14,.68),V.ironDark));K.position.y=.66,Bt.add(Kt,K),Bt.visible=!1,O.add(Bt);const nt=new ot,ht=n(new T(new xt(.025,.048,1.85,8),Y(6537014)));ht.position.y=.85;const at=n(new T(new xt(.09,.09,.08,10),V.brass));at.rotation.z=Math.PI/2,at.position.set(.06,.25,.08),nt.add(ht,at),nt.visible=!1,O.add(nt);const Ct=new ot;Ct.position.set(-.44,.96,0),e.add(Ct);const Dt=n(new T(new Ee(.11,.24,6,10),V.shirtStriped));Dt.position.y=-.14,Ct.add(Dt);const it=n(new T(new pt(.12,10,10),V.skin));it.position.y=-.32,Ct.add(it);const Rt=new ot;Rt.position.set(-.12,-.26,.16),Rt.rotation.y=-.4;const Ft=n(new T(new xt(.38,.38,.08,16),V.shieldWood));Ft.rotation.x=Math.PI/2;const Qt=n(new T(new _e(.38,.045,8,20),V.ironDark));Rt.add(Ft,Qt),Ct.add(Rt);const D=new cn(.75,1.65,18,1,-Math.PI*.45,Math.PI*.9);D.rotateX(-Math.PI/2);const ke=new pe({color:16775377,transparent:!0,opacity:0,side:me}),Jt=new T(D,ke);return Jt.position.set(0,.95,.35),s.add(Jt),{root:s,bodyPivot:t,customModelMount:e,headGroup:h,leftLeg:i,rightLeg:o,leftArm:Ct,rightArm:L,parrotGroup:C,pLeftWing:S,pRightWing:M,tools:{sword:W,pickaxe:Bt,rod:nt},toolMount:O,bladeBase:lt,bladeTip:_t,swordBladeMat:B,slashMesh:Jt,slashMat:ke,isCustomModel:!1,setTool(Pt){W.visible=Pt==="sword",Bt.visible=Pt==="pickaxe",nt.visible=Pt==="rod"},upgradeSwordVisual(){B.color.setHex(8975615),B.emissive.setHex(1481687),B.emissiveIntensity=.45,J.scale.set(1.15,1.22,1.15)},upgradeKingSwordVisual(){B.color.setHex(16769366),B.emissive.setHex(16751872),B.emissiveIntensity=.72,J.scale.set(1.28,1.35,1.25)}}}const dc=[{id:"cat_helm",name:"橘猫舵手 · 布丁",icon:"🐱",role:"天才航海领航员",bonusDesc:"船只航速 +18%，转向更加灵巧顺滑！",cost:{gold:35,cookedFish:2}},{id:"dog_gunner",name:"柴犬炮手 · 阿柴",icon:"🐶",role:"热血火炮装填手",bonusDesc:"火炮伤害 +25%，炮击装填冷却缩短 20%！",cost:{gold:50,iron:3}},{id:"frog_mate",name:"青蛙大副 · 咕呱",icon:"🐸",role:"木匠兼幸运采掘师",bonusDesc:"持续自动修复船体耐久 (+1.8/s)，砍树挖矿 35% 概率双倍暴击！",cost:{gold:45,coconut:3}}],fc={hulls:[{id:"classic",name:"经典原木船体",icon:"🪵",price:0,desc:"温暖治愈的涂漆原木微缩质感。"},{id:"navy",name:"皇家深蓝海军舰",icon:"⚓",price:30,desc:"优雅皇家蓝涂装搭配抛光黄金护栏。"},{id:"crimson",name:"烈焰赤红海盗船",icon:"🔥",price:40,desc:"霸气暗红战船，红黑撞色气场拉满！"},{id:"ghost",name:"幽灵翡翠荧光船",icon:"👻",price:70,freeWithGhostDungeon:!0,desc:"通体散发幽绿海蓝微光（通关幽灵沉船地牢免费解锁！）。"}],sails:[{id:"skull",name:"经典笑脸骷髅帆",icon:"🏴‍☠️",price:0,desc:"经典奶油白布面配可爱笑脸骷髅。"},{id:"stripes",name:"活力红白条纹帆",icon:"🚩",price:20,desc:"热血海盗红白横条纹涂装。"},{id:"crown",name:"海盗王黄金冠帆",icon:"👑",price:30,desc:"奢华金边与闪耀黄金皇冠徽章。"},{id:"ghost",name:"幽灵荧光章鱼帆",icon:"🪼",price:40,freeWithGhostDungeon:!0,desc:"深蓝夜幕底色配发光青绿幽灵徽记！"}],figureheads:[{id:"none",name:"简约原木斜桅",icon:"⛵",price:0,desc:"轻便原木斜桅造型。"},{id:"shark",name:"萌凶鲨鱼船首像",icon:"🦈",price:25,desc:"张开大嘴的可爱圆润蓝灰鲨鱼冲角！"},{id:"gull",name:"黄金海鸥展翅像",icon:"🕊️",price:35,desc:"闪闪发光的纯金海鸥，象征顺风顺水。"},{id:"lantern",name:"幽灵翡翠夜明灯",icon:"🏮",price:45,desc:"船头悬挂发光翡翠灯笼，夜晚照亮前方海域！"}]};function qe(s){return s.castShadow=!0,s.receiveShadow=!0,s}function A0(){const s=new ot,t=Y(16096573,{roughness:.34}),e=Y(16773590,{roughness:.38}),n=qe(new T(new Ee(.24,.28,6,12),t));n.position.y=.38,s.add(n);const i=new T(new pt(.18,10,8),e);i.position.set(0,.36,.14),s.add(i);const o=qe(new T(new pt(.32,14,12),t));o.position.y=.86,s.add(o);for(const l of[-1,1]){const c=qe(new T(new we(.11,.22,6),t));c.position.set(l*.2,1.16,0),c.rotation.z=-l*.22,s.add(c);const h=new T(new pt(.048,8,8),V.eyeBlack);h.position.set(l*.11,.88,.28),s.add(h)}const r=qe(new T(new xt(.18,.22,.12,10),Y(3049702)));r.position.set(0,1.18,.02),s.add(r);const a=qe(new T(new Ee(.06,.32,4,8),t));return a.position.set(0,.35,-.32),a.rotation.x=-.6,s.add(a),{root:s,animPart:a}}function C0(){const s=new ot,t=Y(15114060,{roughness:.36}),e=Y(16775144,{roughness:.38}),n=qe(new T(new Ee(.26,.3,6,12),t));n.position.y=.4,s.add(n);const i=qe(new T(new _e(.24,.07,6,14),V.redCloth));i.rotation.x=Math.PI/2,i.position.y=.65,s.add(i);const o=qe(new T(new pt(.34,14,12),t));o.position.y=.92,s.add(o);const r=qe(new T(new pt(.15,10,8),e));r.scale.set(1.1,.85,1.15),r.position.set(0,.86,.26),s.add(r);const a=new T(new pt(.045,6,6),V.eyeBlack);a.position.set(0,.91,.41),s.add(a);for(const c of[-1,1]){const h=qe(new T(new we(.1,.22,6),t));h.position.set(c*.22,1.22,.02),h.rotation.z=-c*.18,s.add(h);const u=new T(new pt(.048,8,8),V.eyeBlack);u.position.set(c*.13,.96,.29),s.add(u)}const l=qe(new T(new _e(.31,.055,8,16),V.redCloth));return l.rotation.x=Math.PI/2,l.position.y=1.1,s.add(l),{root:s,animPart:o}}function R0(){const s=new ot,t=Y(5426268,{roughness:.28}),e=Y(13366682,{roughness:.35}),n=qe(new T(new pt(.34,14,12),t));n.scale.set(1.12,.95,1),n.position.y=.42,s.add(n);const i=new T(new pt(.24,10,8),e);i.position.set(0,.38,.18),s.add(i);for(const a of[-1,1]){const l=qe(new T(new pt(.14,10,8),t));l.position.set(a*.19,.78,.12),s.add(l);const c=new T(new pt(.095,8,8),V.eyeWhite);c.position.set(a*.19,.8,.22),s.add(c);const h=new T(new pt(.055,8,8),V.eyeBlack);h.position.set(a*.19,.8,.29),s.add(h)}const o=qe(new T(new xt(.18,.18,.24,12),V.redCloth));o.position.set(0,.45,.38),s.add(o);const r=new T(new xt(.17,.17,.04,12),V.rope);return r.position.set(0,.58,.38),s.add(r),{root:s,animPart:o}}function P0(){const s=new ot,t=new ot;s.add(t);const e=it=>(it.castShadow=!0,it.receiveShadow=!0,it),n={classic:{hull:V.woodDark,deck:V.woodLight,rail:V.woodLight},navy:{hull:Y(2050429,{roughness:.32}),deck:V.woodLight,rail:V.gold},crimson:{hull:Y(10887983,{roughness:.3}),deck:Y(6043174,{roughness:.4}),rail:Y(3024425,{roughness:.35})},ghost:{hull:Y(1927280,{roughness:.25,emissive:1484955,emissiveIntensity:.45}),deck:Y(2849400,{roughness:.35}),rail:Y(5439456,{roughness:.2,emissive:2287296,emissiveIntensity:.75})}},i=e(new T(new pt(2.15,20,14,0,Math.PI*2,Math.PI*.48,Math.PI*.52),n.classic.hull));i.scale.set(.95,.85,1.65),i.position.y=1.05,t.add(i);const o=e(new T(new xt(1.9,1.85,.24,18),n.classic.deck));o.scale.set(.92,1,1.56),o.position.y=.92,t.add(o);const r=e(new T(new _e(1.95,.16,10,24),n.classic.rail));r.rotation.x=Math.PI/2,r.scale.set(.92,1.55,1),r.position.y=1.25,t.add(r);const a=e(new T(new Tt(2.6,.72,1.55),n.classic.hull));a.position.set(0,1.28,-2.05),t.add(a);const l=new ot;l.position.set(0,1.98,-1.65);const c=e(new T(new _e(.42,.055,8,16),V.woodLight));l.add(c);for(let it=0;it<4;it++){const Rt=new T(new xt(.03,.03,1.05,6),V.brass);Rt.rotation.z=it*Math.PI/4,l.add(Rt)}t.add(l);const h=e(new T(new xt(.08,.15,2.2,10),V.woodLight));h.position.set(0,1.68,3.3),h.rotation.x=Math.PI*.37,t.add(h);for(const it of[-1,1]){const Rt=new T(new _e(.24,.06,6,12,Math.PI),V.ironDark);Rt.position.set(it*1.85,.75,.9),Rt.rotation.y=it*Math.PI/2,Rt.rotation.z=Math.PI,t.add(Rt);for(let Ft=-1;Ft<=0;Ft++){const Qt=new T(new _e(.16,.045,6,12),V.brass);Qt.position.set(it*1.88,.72,Ft*.85-.3),Qt.rotation.y=Math.PI/2,t.add(Qt)}}const u=e(new T(new xt(.13,.19,4.7,10),V.woodDark));u.position.set(0,3.1,.35),t.add(u);const d=e(new T(new xt(.54,.42,.6,12),V.woodLight));d.position.set(0,4.75,.35),t.add(d);const f=new T(new xt(.04,.04,.9,6),V.woodDark);f.position.set(0,5.45,.35),t.add(f);const g=Y(2761504,{side:me}),v=new T(new Pe(.85,.45),g);v.position.set(.42,5.65,.35),t.add(v);const m=e(new T(new xt(.08,.08,3.5,8),V.woodLight));m.rotation.z=Math.PI/2,m.position.set(0,4.05,.55),t.add(m);const p=new Pe(3.15,2.35,10,8),_=p.attributes.position;for(let it=0;it<_.count;it++){const Rt=_.getX(it),Ft=_.getY(it),Qt=Math.cos(Rt/1.7*Math.PI*.5)*Math.cos(Ft/1.3*Math.PI*.5)*.52;_.setZ(it,Qt)}p.computeVertexNormals();const y=new fi({map:to("skull"),roughness:.46,metalness:.02,side:me}),x=e(new T(p,y));x.position.set(0,2.9,.65),t.add(x);const C=new ot;C.position.set(0,1.55,3.45),t.add(C);const E=new ot,R=Y(5408952,{roughness:.25}),I=e(new T(new we(.48,1.15,10),R));I.rotation.x=Math.PI/2;const S=e(new T(new we(.18,.55,6),R));S.position.set(0,.45,-.1),S.rotation.x=-.35,E.add(I,S);for(const it of[-1,1]){const Rt=new T(new pt(.08,6,6),V.eyeBlack);Rt.position.set(it*.28,.1,.1),E.add(Rt)}E.visible=!1,C.add(E);const M=new ot,L=e(new T(new Ee(.2,.45,6,10),V.gold));L.rotation.x=Math.PI/2,M.add(L);for(const it of[-1,1]){const Rt=e(new T(new Tt(.95,.08,.35),V.gold));Rt.position.set(it*.55,.14,-.05),Rt.rotation.z=it*.26,M.add(Rt)}M.visible=!1,C.add(M);const k=new ot,H=new T(new xt(.05,.05,.65,6),V.ironDark);H.position.y=.25;const O=new T(new Re(.36,1),Y(5439456,{emissive:2555858,emissiveIntensity:1.5,roughness:.1}));O.position.set(0,-.1,.22);const W=new en(5111771,4.5,22);W.position.set(0,.2,1.2),k.add(H,O,W),k.visible=!1,C.add(k);function F(){const it=new ot,Rt=e(new T(new xt(.14,.21,.95,12),V.brass));Rt.rotation.x=Math.PI/2,Rt.position.set(0,.22,.15);const Ft=new T(new _e(.15,.04,8,12),V.gold);Ft.position.set(0,.22,.62);const Qt=e(new T(new Tt(.45,.24,.52),V.woodDark));return Qt.position.y=.1,it.add(Rt,Ft,Qt),it}const Z=F();Z.position.set(0,1.15,2.25),t.add(Z);const B=F();B.position.set(-1.35,1.15,1.35),B.visible=!1,t.add(B);const J=F();J.position.set(1.35,1.15,1.35),J.visible=!1,t.add(J);const lt=new ot;lt.visible=!1;const _t=e(new T(new xt(.09,.12,3.2,8),V.woodDark));_t.position.set(0,2.8,-2),lt.add(_t);const Bt=new fi({map:to("crown"),roughness:.45,side:me}),Kt=e(new T(new Pe(2,1.5),Bt));Kt.position.set(0,3.1,-1.8),lt.add(Kt);const K=Y(16768875,{emissive:16758830,emissiveIntensity:1.1});for(const it of[-.65,0,.65]){const Rt=new T(new Tt(.38,.34,.08),K);Rt.position.set(it,1.35,-2.84),lt.add(Rt)}t.add(lt);const nt=A0();nt.root.position.set(-1.05,1.05,-.55),nt.root.rotation.y=.25,nt.root.visible=!1,t.add(nt.root);const ht=C0();ht.root.position.set(.88,1.05,1.25),ht.root.rotation.y=-.15,ht.root.visible=!1,t.add(ht.root);const at=R0();at.root.position.set(1.05,1.65,-2.1),at.root.rotation.y=-.3,at.root.visible=!1,t.add(at.root);const Ct=new Te;Ct.position.set(0,1.65,-2.15),t.add(Ct);let Dt={hull:"classic",sail:"skull",figurehead:"none"};return{root:s,hullPivot:t,helmGroup:l,mainSail:x,topFlag:v,pilotSeat:Ct,cannons:[Z,B,J],crewMeshes:{cat_helm:nt,dog_gunner:ht,frog_mate:at},setTier(it){Z.visible=it===1||it===3,B.visible=it>=2,J.visible=it>=2,lt.visible=it>=3,it===2&&Dt.sail==="skull"?this.applyCustomization({...Dt,sail:"stripes"}):it===3&&Dt.sail!=="ghost"&&this.applyCustomization({...Dt,sail:"crown"})},applyCustomization({hull:it="classic",sail:Rt="skull",figurehead:Ft="none"}){Dt={hull:it,sail:Rt,figurehead:Ft};const Qt=n[it]||n.classic;i.material=Qt.hull,a.material=Qt.hull,o.material=Qt.deck,r.material=Qt.rail;const D=to(Rt);y.map=D,y.emissive.setHex(Rt==="ghost"?1484938:0),y.emissiveIntensity=Rt==="ghost"?.35:0,y.needsUpdate=!0,Bt.map=D,Bt.needsUpdate=!0,E.visible=Ft==="shark",M.visible=Ft==="gull",k.visible=Ft==="lantern"},syncCrewVisibility(it){nt.root.visible=!!it.cat_helm,ht.root.visible=!!it.dog_gunner,at.root.visible=!!it.frog_mate},updateCrewAnim(it){nt.root.visible&&(nt.animPart.rotation.z=Math.sin(it*5.2)*.42,nt.root.position.y=1.05+Math.abs(Math.sin(it*3.2))*.06),ht.root.visible&&(ht.animPart.rotation.y=Math.sin(it*2.8)*.25,ht.root.position.y=1.05+Math.abs(Math.sin(it*4+1))*.08),at.root.visible&&(at.animPart.scale.y=1+Math.sin(it*10)*.14,at.root.position.y=1.65+Math.abs(Math.sin(it*5))*.08),k.visible&&(O.rotation.y=it*2.2)}}}function Wt(s){return s.castShadow=!0,s.receiveShadow=!0,s}function I0(s=1){const t=new ot,e=(Math.random()-.5)*.25,n=5;let i=0,o=0;for(let l=0;l<n;l++){const c=(.36-l*.04)*s,h=(.31-l*.04)*s,u=.85*s,d=Wt(new T(new xt(h,c,u,9),V.trunk));d.position.set(o,i+u*.45,0),d.rotation.z=e*(l+1)*.45,t.add(d),i+=u*.88,o-=Math.sin(e*(l+1)*.45)*u*.85}const r=new ot;r.position.set(o,i+.1*s,0),t.add(r);const a=7;for(let l=0;l<a;l++){const c=l/a*Math.PI*2,h=new ot;h.rotation.y=c;const u=l%2===0?V.palmLeaf:V.palmLeafLight,d=Wt(new T(new pt(.55*s,10,8),u));d.scale.set(.65,.24,2.35),d.position.set(0,.15*s,1.15*s),d.rotation.x=.28,h.add(d);const f=Wt(new T(new pt(.36*s,8,6),u));f.scale.set(.55,.2,1.5),f.position.set(0,-.35*s,2.15*s),f.rotation.x=.72,h.add(f),r.add(h)}for(let l=0;l<3;l++){const c=l/3*Math.PI*2+.5,h=Wt(new T(new pt(.24*s,10,8),V.coconutGreen));h.position.set(Math.cos(c)*.34*s,-.22*s,Math.sin(c)*.34*s),r.add(h)}return t}function L0(s){const t=new ot,e=Y(s==="volcano"?3813947:5393515),n=Wt(new T(new xt(.22,.34,2.6,8),e));n.position.y=1.3,t.add(n);const i=s==="volcano"?Y(14239798,{roughness:.35}):Y(5028016,{roughness:.3,emissive:1465968,emissiveIntensity:.35});for(let o=0;o<3;o++){const r=Wt(new T(new pt(.95-o*.15,12,10),i));r.position.set(Math.cos(o*2.1)*.55,2.65+(o===0?.45:0),Math.sin(o*2.1)*.55),t.add(r)}return t}function D0(s="stone"){const t=new ot,e=s==="iron"?Y(6515576):V.stoneGrey,n=Wt(new T(new ro(.95,1),e));n.scale.set(1.15,.78,1),n.position.y=.52,t.add(n);const i=Wt(new T(new ro(.55,1),e));if(i.position.set(.75,.32,.38),t.add(i),s==="stone"){const o=Wt(new T(new pt(.72,10,8,0,Math.PI*2,0,Math.PI*.45),V.mossGreen));o.scale.set(1.12,.65,.98),o.position.y=.75,t.add(o)}else if(s==="iron"){const o=Y(9426687,{roughness:.18,metalness:.75,emissive:1727368,emissiveIntensity:.25});for(let r=0;r<4;r++){const a=Wt(new T(new Re(.28,0),o)),l=r/4*Math.PI*2+.3;a.position.set(Math.cos(l)*.55,.85+r%2*.2,Math.sin(l)*.55),a.rotation.set(.4,l,.3),t.add(a)}}return t}function U0(){const s=new ot;for(let i=0;i<8;i++){const o=i/8*Math.PI*2,r=Wt(new T(new pt(.24,8,8),V.stoneGrey));r.scale.set(1.1,.65,.9),r.position.set(Math.cos(o)*.78,.14,Math.sin(o)*.78),s.add(r)}for(let i=0;i<3;i++){const o=Wt(new T(new xt(.11,.12,1.15,8),V.woodDark));o.position.y=.22,o.rotation.z=Math.PI/2-.28,o.rotation.y=i/3*Math.PI*2,s.add(o)}const t=new T(new we(.48,1.18,9),Y(16740127,{emissive:16732416,emissiveIntensity:1.3}));t.position.y=.72,s.add(t);const e=new T(new we(.28,.78,8),Y(16769095,{emissive:16764966,emissiveIntensity:1.5}));e.position.y=.58,s.add(e);const n=new en(16751421,4.2,18,1.6);return n.position.y=1.45,s.add(n),{root:s,outerFlame:t,innerFlame:e,light:n}}function N0(){const s=new ot;for(const o of[-1.25,1.25])for(const r of[-1,1]){const a=Wt(new T(new xt(.11,.13,2.9,8),V.woodDark));a.position.set(r*.85,1.15,o),a.rotation.z=r*.62,s.add(a)}const t=Wt(new T(new xt(.12,.12,3.1,8),V.woodDark));t.rotation.x=Math.PI/2,t.position.y=2.25,s.add(t);for(const o of[-1,1]){const r=Wt(new T(new Tt(.24,2.55,2.95),V.palmLeaf));r.position.set(o*.92,1.2,0),r.rotation.z=o*.65,s.add(r)}const e=Wt(new T(new Tt(1.5,.25,2.1),Y(15880814)));e.position.set(0,.14,0),s.add(e);const n=Wt(new T(new Tt(1.54,.27,1.25),Y(3909877)));n.position.set(0,.16,.38),s.add(n);const i=Wt(new T(new Tt(1.1,.24,.45),Y(16774877)));return i.position.set(0,.32,-.68),s.add(i),s}function F0(){const s=new ot,t=Wt(new T(new Tt(2.2,.22,1.25),V.woodLight));t.position.y=.95,s.add(t);for(const r of[-.88,.88])for(const a of[-.45,.45]){const l=Wt(new T(new Tt(.2,.92,.2),V.woodDark));l.position.set(r,.46,a),s.add(l)}const e=Wt(new T(new Tt(.85,.04,.65),Y(3839208)));e.position.set(-.35,1.08,0),e.rotation.y=.12,s.add(e);const n=Wt(new T(new xt(.05,.05,.55,8),V.woodDark));n.rotation.z=Math.PI/2,n.position.set(.55,1.12,.15),s.add(n);const i=Wt(new T(new Tt(.18,.2,.34),V.ironDark));i.position.set(.75,1.15,.15),s.add(i);const o=Wt(new T(new Tt(.85,.85,.85),V.woodDark));return o.position.set(-1.55,.42,.2),o.rotation.y=.25,s.add(o),s}function z0(){const s=new ot;for(const n of[-1.05,1.05])for(const i of[-.35,.35]){const o=Wt(new T(new xt(.06,.08,1.9,6),V.woodDark));o.position.set(n,.88,i*.6),o.rotation.x=i*.6,s.add(o)}const t=Wt(new T(new xt(.06,.06,2.4,8),V.woodLight));t.rotation.z=Math.PI/2,t.position.y=1.68,s.add(t);const e=Y(7059701,{roughness:.25});for(let n=-1;n<=1;n++){const i=Wt(new T(new pt(.22,10,8),e));i.scale.set(.65,1.65,.48),i.position.set(n*.56,1.15,0),s.add(i)}return s}function B0(){const s=new ot,t=7;for(let e=0;e<t;e++){const n=Wt(new T(new Tt(3.2,.24,.72),V.woodLight));n.position.set(0,.55,e*.82),n.rotation.y=(Math.random()-.5)*.04,s.add(n)}for(const e of[-1.45,1.45])for(const n of[.5,2.8,5]){const i=Wt(new T(new xt(.22,.24,2.2,10),V.woodDark));i.position.set(e,.15,n),s.add(i)}return s}function O0(){const s=new ot,t=Wt(new T(new xt(2.1,2.4,.45,14),V.stoneGrey));t.position.y=.22,s.add(t);const e=Wt(new T(new Tt(1.35,2.6,1.25),V.totemStone));e.position.y=1.65,s.add(e);const n=Wt(new T(new xt(.85,.78,.42,10),V.stoneGrey));n.position.y=3.12,s.add(n);const i={},o=[{id:"gem_emerald",x:-1.15,z:1.05,color:3008667},{id:"gem_ruby",x:0,z:1.45,color:16729440},{id:"gem_sapphire",x:1.15,z:1.05,color:4241663}];for(const r of o){const a=Wt(new T(new xt(.32,.38,.55,8),V.stoneGrey));a.position.set(r.x,.55,r.z),s.add(a);const l=new T(new Re(.32,0),Y(r.color,{emissive:r.color,emissiveIntensity:1.1,roughness:.12}));l.position.set(r.x,1.15,r.z),l.visible=!1,s.add(l),i[r.id]=l}return{root:s,gemSlots:i}}function po(s=!1,t=16769095){const e=new ot,n=Wt(new T(new Tt(1.35,.72,.92),V.woodLight));n.position.y=.36,e.add(n);const i=Wt(new T(new Tt(1.42,.14,.98),V.gold));i.position.y=.68,e.add(i);const o=Wt(new T(new Tt(.24,.28,.12),V.gold));o.position.set(0,.62,.48),e.add(o);const r=new ot;r.position.set(0,.72,-.45),e.add(r);const a=Wt(new T(new xt(.46,.46,1.36,12,1,!1,0,Math.PI),V.woodLight));a.rotation.z=Math.PI/2,a.position.set(0,0,.45),r.add(a);const l=new T(new xt(.49,.49,.16,12,1,!1,0,Math.PI),V.gold);l.rotation.z=Math.PI/2,l.position.set(0,0,.45),r.add(l);const c=new T(new pt(.45,10,8),Y(16765491,{emissive:16756224,emissiveIntensity:.4,metalness:.7,roughness:.2}));c.scale.set(1.25,.45,.8),c.position.set(0,.65,0),e.add(c);let h=null;return s&&(h=new T(new Re(.35,0),Y(t,{emissive:t,emissiveIntensity:1.2,roughness:.1})),h.position.y=1.95,e.add(h)),{root:e,lidPivot:r,beacon:h}}function k0(){const s=new ot,t=[V.coralPink,V.coralOrange,V.coralPurple];for(let e=0;e<4;e++){const n=.65+Math.random()*.65,i=Wt(new T(new Ee(.16,n,6,8),t[e%3]));i.position.set((Math.random()-.5)*.75,n*.5,(Math.random()-.5)*.75),i.rotation.set((Math.random()-.5)*.5,0,(Math.random()-.5)*.5),s.add(i)}return s}function pc(){const s=new ot,t=Wt(new T(new xt(.16,.22,.75,8),Y(14479103)));t.position.y=.36;const e=Wt(new T(new pt(.62,12,10,0,Math.PI*2,0,Math.PI*.55),V.mushroomGlow));return e.position.y=.68,s.add(t,e),s}function yl(){const s=new ot,t=Wt(new T(new Tt(2.6,1.35,4.6),V.woodDark));t.rotation.set(.22,.4,-.32),t.position.y=.35,s.add(t);const e=Wt(new T(new xt(.14,.2,3.2,8),V.woodDark));return e.position.set(.2,1.5,.3),e.rotation.z=-.35,s.add(e),s}function H0(){const s=new ot,t=Wt(new T(new xt(.55,.52,1.05,12),V.woodDark));t.rotation.z=Math.PI*.38,s.add(t);for(const e of[-.28,.28]){const n=new T(new _e(.54,.05,6,14),V.ironDark);n.rotation.x=Math.PI/2,n.position.y=e,t.add(n)}return s}function an(s){return s.castShadow=!0,s.receiveShadow=!0,s}function mc(){const s=new ot,t=new ot;s.add(t);const e=Y(15748410,{roughness:.26}),n=Y(8145446,{roughness:.42}),i=an(new T(new pt(.55,14,12),e));i.scale.set(1.2,.72,1),i.position.y=.45,t.add(i);const o=an(new T(new pt(.62,14,10,0,Math.PI*2,0,Math.PI*.56),n));o.position.set(0,.62,-.05),o.rotation.x=-.15,t.add(o);for(const r of[-1,1]){const a=new T(new xt(.05,.06,.25,8),e);a.position.set(r*.24,.76,.42),t.add(a);const l=new T(new pt(.11,10,8),V.eyeWhite);l.position.set(r*.24,.9,.45),t.add(l);const c=new T(new pt(.065,8,8),V.eyeBlack);c.position.set(r*.24,.9,.53),t.add(c);const h=an(new T(new pt(.24,10,8),e));h.scale.set(.95,.85,1.4),h.position.set(r*.65,.45,.48),t.add(h);for(let u=0;u<2;u++){const d=an(new T(new Ee(.06,.26,4,6),e));d.position.set(r*.62,.22,-.05-u*.24),d.rotation.z=r*.55,t.add(d)}}return{root:s,body:t}}function gc(){const s=new ot,t=new ot;s.add(t);for(const c of[-1,1]){const h=an(new T(new xt(.065,.065,.46,8),V.bone));h.position.set(c*.16,.25,0),t.add(h)}const e=an(new T(new Ee(.26,.25,6,12),V.bone));e.position.y=.72,t.add(e);const n=an(new T(new _e(.26,.07,6,12),Y(7161817)));n.rotation.x=Math.PI/2,n.position.y=.98,t.add(n);const i=an(new T(new pt(.42,14,12),V.bone));i.position.y=1.34,t.add(i);const o=an(new T(new Tt(.36,.2,.28),V.bone));o.position.set(0,1.06,.12),t.add(o);const r=Y(16730734,{emissive:16722773,emissiveIntensity:.9});for(const c of[-1,1]){const h=new T(new pt(.11,8,8),V.eyeBlack);h.position.set(c*.15,1.36,.35),t.add(h);const u=new T(new pt(.045,6,6),r);u.position.set(c*.15,1.36,.43),t.add(u)}const a=an(new T(new xt(.32,.42,.24,12),V.hatDark));a.position.set(0,1.72,-.02),a.rotation.z=.14,t.add(a);const l=an(new T(new Tt(.07,.65,.16),V.ironDark));return l.position.set(.45,.92,.32),l.rotation.x=.9,t.add(l),{root:s,body:t}}function vc(){const s=new ot,t=new ot;s.add(t);const e=Y(5436159,{roughness:.15,emissive:1746943,emissiveIntensity:.55,transparent:!0,opacity:.88}),n=an(new T(new pt(.54,16,12),e));n.scale.set(1.05,.85,1.05),n.position.y=.95,t.add(n);const i=new T(new pt(.24,10,8),Y(16742632,{emissive:16728790,emissiveIntensity:.9}));i.position.y=.95,t.add(i);for(const o of[-1,1]){const r=new T(new pt(.065,8,8),V.eyeBlack);r.position.set(o*.18,.96,.48),t.add(r)}for(let o=0;o<4;o++){const r=o/4*Math.PI*2+.4,a=new T(new Ee(.065,.42,4,8),e);a.position.set(Math.cos(r)*.28,.45,Math.sin(r)*.28),t.add(a)}return{root:s,body:t}}function G0(){const s=new ot,t=Y(16777215,{roughness:.35}),e=new T(new Ee(.14,.3,6,8),t);e.rotation.x=Math.PI/2,s.add(e);const n=new T(new we(.06,.16,6),V.gold);n.rotation.x=Math.PI/2,n.position.z=.3,s.add(n);const i=new T(new Tt(.65,.05,.22),t);i.position.set(-.34,.04,0);const o=new T(new Tt(.65,.05,.22),t);return o.position.set(.34,.04,0),s.add(i,o),{root:s,leftWing:i,rightWing:o}}function V0(){const s=new ot,t=Y(4634101,{roughness:.22}),e=new T(new Ee(.28,.85,8,12),t);e.rotation.x=Math.PI/2,s.add(e);const n=new T(new we(.14,.35,8),t);n.rotation.x=Math.PI/2,n.position.set(0,-.04,.72),s.add(n);const i=new T(new we(.14,.36,6),t);i.position.set(0,.34,-.05),i.rotation.x=-.4,s.add(i);const o=new T(new Tt(.65,.08,.32),t);return o.position.set(0,0,-.78),s.add(o),s}const W0=[{id:"buy_wood",name:"结实原木 ×5",icon:"🪵",price:15,give:{wood:5},desc:"修船、搭营地的万能好木料！"},{id:"buy_iron",name:"精炼铁矿 ×3",icon:"⛏️",price:25,give:{iron:3},desc:"锻造精钢弯刀与武装炮舰的必备矿石。"},{id:"buy_bombs",name:"卡通圆炸弹 ×3",icon:"💣",price:20,give:{bomb:3},desc:"按 [5] 投掷！范围爆破怪物、矿石与地牢裂缝墙！"},{id:"buy_fish",name:"炭烤海鱼串 ×2",icon:"🍢",price:18,give:{cookedFish:2},desc:"刚出炉的香脆烤鱼，回复大量生命与活力。"},{id:"buy_potion",name:"荧光海蓝药水 ×1",icon:"🧪",price:30,give:{potion:1},desc:"探险地牢与挑战外岛的保命神器！"}];function X0(){const s=new ot,t=new ot;s.add(t);const e=m=>(m.castShadow=!0,m.receiveShadow=!0,m),n=Y(7260514,{roughness:.34}),i=Y(3048005,{roughness:.3}),o=Y(15454858,{roughness:.38});for(const m of[-.36,.36])for(const p of[-.28,.28]){const _=e(new T(new xt(.14,.16,.32,10),n));_.position.set(m,.16,p),t.add(_)}const r=e(new T(new pt(.68,16,12,0,Math.PI*2,0,Math.PI*.58),i));r.scale.set(1,.95,1.18),r.position.set(0,.36,-.06),t.add(r);const a=e(new T(new _e(.68,.09,8,20),o));a.rotation.x=Math.PI/2,a.scale.set(1,1.15,1),a.position.set(0,.38,-.06),t.add(a);const l=e(new T(new Tt(.55,.34,.42),V.woodLight));l.position.set(0,1.05,-.18),l.rotation.x=-.14,t.add(l);const c=new T(new _e(.12,.03,6,10,Math.PI),V.brass);c.position.set(0,1.24,-.18),t.add(c);const h=new ot;h.position.set(0,.68,.66),t.add(h);const u=e(new T(new pt(.32,14,12),n));u.scale.set(1,.92,1.12),h.add(u);const d=e(new T(new xt(.24,.28,.14,12),Y(2980041)));d.position.set(0,.28,-.02),d.rotation.x=-.12,h.add(d);for(const m of[-1,1]){const p=new T(new _e(.095,.022,6,14),V.gold);p.position.set(m*.12,.04,.31),h.add(p);const _=new T(new pt(.048,8,8),V.eyeBlack);_.position.set(m*.12,.04,.3),h.add(_)}const f=new T(new Tt(.08,.02,.02),V.gold);f.position.set(0,.04,.31),h.add(f);const g=e(new T(new we(.1,.22,8),V.eyeWhite));g.rotation.x=Math.PI,g.position.set(0,-.22,.22),h.add(g);const v=new T(new Re(.18,0),Y(16769095,{emissive:16757504,emissiveIntensity:.9}));return v.position.set(0,1.95,.2),s.add(v),{root:s,body:t,headGroup:h,badge:v}}function Y0(){const s=new ot,t=a=>(a.castShadow=!0,a.receiveShadow=!0,a),e=t(new T(new xt(.72,.92,.65,12),V.stoneGrey));e.position.y=.32,s.add(e);const n=t(new T(new xt(.75,.78,.18,12),V.woodLight));n.position.y=.68,s.add(n);const i=new ot;i.position.y=.95,s.add(i);const o=t(new T(new xt(.24,.34,1.25,12),V.woodDark));o.rotation.x=Math.PI/2,o.position.set(0,.15,.35),i.add(o);const r=new T(new _e(.25,.05,8,14),V.brass);r.position.set(0,.15,.94),i.add(r);for(let a=0;a<3;a++){const l=a/3*Math.PI*2,c=t(new T(new pt(.2,8,8),V.coconutGreen));c.position.set(.85+Math.cos(l)*.2,.2,.4+Math.sin(l)*.2),s.add(c)}return{root:s,headPivot:i}}class q0{constructor(t){this.scene=t,this.resourceNodes=[],this.chests=[],this.enemies=[],this.barrels=[],this.seagulls=[],this.dolphins=[],this.colliders=[],this.buildings={},this.campfire=null,this.totemAltar=null,this.turtleNpc=null,this.turret=null,this.turretBalls=[],this.turretCd=0,this.dockWorldPos=new A,this.isRaining=!1,this.weatherTimer=38,this.rainDrops=[],this.buildAllIslands(),this.buildFloatingBarrels(),this.buildAmbientWildlife(),this.buildRainSystem()}buildAllIslands(){for(const t of Un)this.buildSingleIsland(t)}buildSingleIsland(t){const e=new ot;e.position.set(t.x,0,t.z),this.scene.add(e);const n=_l("#"+t.colorSand.toString(16).padStart(6,"0"),"rgba(255,255,255,0.12)"),i=Y(16777215,{map:n,roughness:.45}),o=new T(new xt(t.radius*.94,t.radius*1.18,2.35,36),i);o.position.y=-.68,o.receiveShadow=!0,e.add(o);const r=Y(t.colorCliff,{roughness:.52}),a=_l("#"+t.colorGrass.toString(16).padStart(6,"0"),"rgba(255,255,255,0.14)"),l=Y(16777215,{map:a,roughness:.36}),c=new T(new xt(t.hillRadius*.96,t.hillRadius*1.06,t.hillHeight,28),r);c.position.set(t.hillOffsetX,.5+t.hillHeight*.45,t.hillOffsetZ),c.castShadow=!0,c.receiveShadow=!0,e.add(c);const h=new T(new xt(t.hillRadius*.94,t.hillRadius*1.01,.45,28),l);h.position.set(t.hillOffsetX,.5+t.hillHeight*.92,t.hillOffsetZ),h.receiveShadow=!0,e.add(h),t.id==="home"?this.populateHomeIsland(t,e):t.id==="coral"?this.populateCoralIsland(t,e):t.id==="volcano"?this.populateVolcanoIsland(t,e):t.id==="mist"&&this.populateMistIsland(t,e)}populateHomeIsland(t,e){const n=B0(),i=t.radius*.88,o=Math.sin(t.dockAngle)*i,r=Math.cos(t.dockAngle)*i;n.position.set(o,.15,r),n.rotation.y=t.dockAngle,e.add(n),this.dockWorldPos.set(t.x+Math.sin(t.dockAngle)*(i+6.5),0,t.z+Math.cos(t.dockAngle)*(i+6.5)),this.campfire=U0(),this.campfire.root.position.set(5.5,.5,9.5),e.add(this.campfire.root),this.colliders.push({x:5.5,z:9.5,r:.95}),this.totemAltar=O0();const a=-6.5,l=-6.5,c=this.getGroundHeight(a,l);this.totemAltar.root.position.set(a,c,l),this.totemAltar.root.rotation.y=.6,e.add(this.totemAltar.root),this.colliders.push({x:a,z:l,r:1.9});const h=N0();h.position.set(1.2,.5,11.8),h.rotation.y=.35,h.visible=!1,e.add(h);const u=F0();u.position.set(9.8,.5,7.2),u.rotation.y=-.5,u.visible=!1,e.add(u);const d=z0();d.position.set(3.2,.5,15.2),d.rotation.y=.25,d.visible=!1,e.add(d);const f=Y0();f.root.position.set(-1.5,.5,7.5),f.root.visible=!1,e.add(f.root),this.turret=f,this.turtleNpc=X0(),this.turtleNpc.root.position.set(11.4,.5,13.8),this.turtleNpc.root.rotation.y=-1.2,e.add(this.turtleNpc.root),this.colliders.push({x:11.4,z:13.8,r:.95}),this.buildings={shelter:{mesh:h,built:!1,pos:new A(1.2,.5,11.8)},workbench:{mesh:u,built:!1,pos:new A(9.8,.5,7.2)},fishrack:{mesh:d,built:!1,pos:new A(3.2,.5,15.2)},turret:{mesh:f.root,built:!1,pos:new A(-1.5,.5,7.5)}},this.spawnChest(t.x-10.5,t.z+11.5,{gold:25,wood:4,coconut:2,label:"漂流补给宝箱"});const g=[[-12,-10],[4,-14],[9,-11],[13,-4],[-15,2],[-11,-1],[2,-5],[-4,4],[14,4]];for(const[m,p]of g)this.spawnResourceNode("palm",t.x+m,t.z+p);const v=[[-14,-5,"stone"],[10,-12,"stone"],[-7,7,"stone"],[15,-1,"stone"],[6,-16,"iron"],[11,-7,"iron"]];for(const[m,p,_]of v)this.spawnResourceNode(_,t.x+m,t.z+p);this.spawnEnemy("crab",t.x-12,t.z-12),this.spawnEnemy("crab",t.x+11,t.z-12)}populateCoralIsland(t,e){const n=yl();n.position.set(7.5,.5,6.5),e.add(n);for(let i=0;i<8;i++){const o=i/8*Math.PI*2+.2,r=t.radius*.72,a=k0();a.position.set(Math.cos(o)*r,.45,Math.sin(o)*r),e.add(a)}for(let i=0;i<6;i++){const o=i/6*Math.PI*2;this.spawnResourceNode("palm",t.x+Math.cos(o)*10,t.z+Math.sin(o)*10)}this.spawnResourceNode("iron",t.x-9,t.z+4),this.spawnResourceNode("iron",t.x+8,t.z-8),this.spawnResourceNode("stone",t.x-4,t.z-12),this.spawnChest(t.x+t.hillOffsetX,t.z+t.hillOffsetZ,{gold:45,gemId:t.gemId,gemName:t.gemName,gemColor:t.gemColor,label:"翡翠海盗秘宝"}),this.spawnChest(t.x-10,t.z-5,{gold:30,iron:3,label:"珊瑚暗藏宝箱"}),this.spawnEnemy("crab",t.x+5,t.z-4),this.spawnEnemy("crab",t.x-6,t.z+6),this.spawnEnemy("skeleton",t.x+2,t.z-7)}populateVolcanoIsland(t,e){const n=new T(new xt(4.2,4.6,.35,18),V.lavaGlow);n.position.set(t.hillOffsetX,.5+t.hillHeight+.08,t.hillOffsetZ),e.add(n);const i=new en(16733474,5,22);i.position.set(t.hillOffsetX,.5+t.hillHeight+2.5,t.hillOffsetZ),e.add(i);for(let o=0;o<5;o++){const r=o/5*Math.PI*2+.4;this.spawnResourceNode("volcano_tree",t.x+Math.cos(r)*13,t.z+Math.sin(r)*13)}for(let o=0;o<6;o++){const r=o/6*Math.PI*2;this.spawnResourceNode("iron",t.x+Math.cos(r)*10.5,t.z+Math.sin(r)*10.5)}this.spawnChest(t.x+5.8,t.z+2.5,{gold:55,gemId:t.gemId,gemName:t.gemName,gemColor:t.gemColor,label:"熔岩红宝石宝箱"}),this.spawnChest(t.x-11,t.z-8,{gold:35,iron:4,label:"黑曜石铁箱"}),this.spawnEnemy("skeleton",t.x+7,t.z+6),this.spawnEnemy("skeleton",t.x-8,t.z+7),this.spawnEnemy("skeleton",t.x-3,t.z-12)}populateMistIsland(t,e){const n=yl();n.position.set(-8.5,.5,-5.5),n.rotation.y=2.1,e.add(n);for(let o=0;o<9;o++){const r=o/9*Math.PI*2,a=7+o%3*3.8,l=pc(),c=t.x+Math.cos(r)*a,h=t.z+Math.sin(r)*a;l.position.set(Math.cos(r)*a,this.getGroundHeight(c,h),Math.sin(r)*a),e.add(l)}const i=new en(3856639,4,24);i.position.set(t.hillOffsetX,5.5,t.hillOffsetZ),e.add(i);for(let o=0;o<5;o++){const r=o/5*Math.PI*2;this.spawnResourceNode("mist_tree",t.x+Math.cos(r)*11.5,t.z+Math.sin(r)*11.5)}this.spawnResourceNode("iron",t.x+9,t.z-6),this.spawnResourceNode("stone",t.x-9,t.z+7),this.spawnChest(t.x+t.hillOffsetX,t.z+t.hillOffsetZ,{gold:60,gemId:t.gemId,gemName:t.gemName,gemColor:t.gemColor,label:"星辉幽灵秘宝"}),this.spawnChest(t.x+9,t.z+7,{gold:35,potion:1,label:"沉船药水箱"}),this.spawnEnemy("jelly",t.x+6,t.z+3),this.spawnEnemy("jelly",t.x-6,t.z-5),this.spawnEnemy("jelly",t.x+1,t.z-9),this.spawnEnemy("skeleton",t.x-8,t.z+6)}spawnResourceNode(t,e,n){const i=this.getGroundHeight(e,n);let o,r=3,a=.95;t==="palm"?(o=I0(.85+Math.random()*.25),a=.7):t==="volcano_tree"||t==="mist_tree"?(o=L0(t==="volcano_tree"?"volcano":"mist"),a=.75):(o=D0(t),r=t==="iron"?4:3,a=1.05),o.position.set(e,i,n),o.rotation.y=Math.random()*Math.PI*2,this.scene.add(o),this.resourceNodes.push({type:t,mesh:o,x:e,y:i,z:n,radius:a,hp:r,maxHp:r,depleted:!1,respawnTimer:0,hitShake:0,swayPhase:Math.random()*Math.PI*2})}spawnChest(t,e,n){const i=this.getGroundHeight(t,e),o=po(!!n.gemId,n.gemColor);o.root.position.set(t,i,e),o.root.rotation.y=Math.random()*Math.PI*.8-.4,this.scene.add(o.root),this.chests.push({...o,x:t,y:i,z:e,loot:n,opened:!1,openAnim:0})}spawnEnemy(t,e,n){const i=this.getGroundHeight(e,n);let o,r=40,a=12,l=3.2;t==="crab"?(o=mc(),r=36,a=10,l=3.4):t==="skeleton"?(o=gc(),r=55,a=15,l=3.8):(o=vc(),r=48,a=13,l=3.1),o.root.position.set(e,i,n),this.scene.add(o.root),this.enemies.push({type:t,...o,homeX:e,homeZ:n,x:e,y:i,z:n,hp:r,maxHp:r,damage:a,speed:l,alive:!0,respawnTimer:0,attackCd:0,hitFlash:0,knockVx:0,knockVz:0,phase:Math.random()*Math.PI*2})}buildFloatingBarrels(){const t=[[28,-12],[44,-28],[32,18],[52,-16],[-26,-24],[-42,-35],[-34,16],[-28,36],[12,-38],[-12,34],[48,8],[-48,8],[-15,-52],[22,-46]];for(const[e,n]of t){const i=H0();i.position.set(e,.05,n),this.scene.add(i),this.barrels.push({mesh:i,x:e,z:n,active:!0,respawnTimer:0,phase:Math.random()*Math.PI*2})}}buildAmbientWildlife(){for(let t=0;t<6;t++){const e=G0();this.scene.add(e.root),this.seagulls.push({...e,centerX:t%2===0?0:Un[t%Un.length].x,centerZ:t%2===0?0:Un[t%Un.length].z,radius:16+t*4,height:11+t%3*2.5,angle:t/6*Math.PI*2,speed:.35+t%3*.08})}for(let t=0;t<3;t++){const e=V0();this.scene.add(e),this.dolphins.push({mesh:e,centerX:30*Math.cos(t*2.2),centerZ:30*Math.sin(t*2.2)-10,radius:10+t*3,angle:t*2,speed:.75})}}buildRainSystem(){const t=new pe({color:14219007,transparent:!0,opacity:.62}),e=new xt(.025,.025,1.25,4);this.rainGroup=new ot,this.rainGroup.visible=!1,this.scene.add(this.rainGroup);for(let n=0;n<72;n++){const i=new T(e,t);i.position.set((Math.random()-.5)*44,Math.random()*20,(Math.random()-.5)*44),i.rotation.z=.14,i.userData={speed:20+Math.random()*9},this.rainGroup.add(i),this.rainDrops.push(i)}}getGroundHeight(t,e){let n=-1.5;for(const i of Un){const o=Math.hypot(t-i.x,e-i.z);if(o<i.radius*1.05){let r=.5;if(o>i.radius*.85){const l=(o-i.radius*.85)/(i.radius*.2);r=zt.lerp(.5,-.35,l)}const a=Math.hypot(t-(i.x+i.hillOffsetX),e-(i.z+i.hillOffsetZ));if(a<i.hillRadius+2.4){const l=.5+i.hillHeight+.04;if(a<i.hillRadius-.5)r=Math.max(r,l);else{const c=1-(a-(i.hillRadius-.5))/2.9;r=Math.max(r,zt.lerp(.5,l,zt.clamp(c,0,1)))}}n=Math.max(n,r)}}return n}getIslandAt(t,e,n=0){for(const i of Un)if(Math.hypot(t-i.x,e-i.z)<=i.radius+n)return i;return null}revealBuilding(t,e){const n=this.buildings[t];!n||n.built||(n.built=!0,n.mesh.visible=!0,n.mesh.scale.setScalar(.05),n.popAnim=.01,e&&e.spawnBurst(n.pos.clone().add(new A(0,1,0)),{count:18,color:16774064,shape:"star",speed:5,upSpeed:6,scale:1.3,life:.9,emissive:!0}))}update(t,e,n,i,o,r,a){var l;if(this.turtleNpc&&(this.turtleNpc.headGroup.rotation.x=Math.sin(e*2.2)*.12,this.turtleNpc.badge.rotation.y=e*2.6,this.turtleNpc.badge.position.y=1.95+Math.sin(e*3.5)*.12),this.weatherTimer-=t,this.weatherTimer<=0&&(this.isRaining=!this.isRaining,this.weatherTimer=this.isRaining?24:58,o||a==null||a(this.isRaining?"🌦️ 热带阵雨来啦！清凉雨丝正在滋润群岛":"🌤️ 雨过天晴，温暖的阳光洒满海滩！")),this.rainGroup.visible=this.isRaining&&!o,this.rainGroup.visible&&i){this.rainGroup.position.set(i.x,0,i.z);for(const c of this.rainDrops)c.position.y-=c.userData.speed*t,c.position.x-=2.4*t,c.position.y<.2&&(c.position.y=19+Math.random()*4,c.position.x=(Math.random()-.5)*44,c.position.z=(Math.random()-.5)*44)}if((l=this.buildings.turret)!=null&&l.built&&this.turret&&!o){this.turretCd=Math.max(0,this.turretCd-t);const c=this.buildings.turret.pos;let h=null,u=24;for(const d of this.enemies){if(!d.alive)continue;const f=Math.hypot(d.x-c.x,d.z-c.z);f<u&&(u=f,h=d)}if(h){const d=Math.atan2(h.x-c.x,h.z-c.z);if(this.turret.headPivot.rotation.y=d,this.turretCd<=0){this.turretCd=2.2;const f=new T(new pt(.24,8,8),V.coconutGreen),g=new A(c.x,c.y+1.15,c.z);f.position.copy(g),f.castShadow=!0,this.scene.add(f);const v=new A(h.x-c.x,0,h.z-c.z).normalize();this.turretBalls.push({mesh:f,pos:g,vel:v.multiplyScalar(18).add(new A(0,4.2,0)),life:2})}}}for(let c=this.turretBalls.length-1;c>=0;c--){const h=this.turretBalls[c];h.life-=t,h.vel.y-=14*t,h.pos.addScaledVector(h.vel,t),h.mesh.position.copy(h.pos);let u=!1;for(const d of this.enemies)if(d.alive&&Math.hypot(h.pos.x-d.x,h.pos.z-d.z)<1.6){r==null||r(d,18,h.vel.clone().normalize()),u=!0;break}(u||h.pos.y<=.3||h.life<=0)&&(n==null||n.spawnBurst(h.pos,{count:8,color:7653682,speed:3.5,upSpeed:4}),this.scene.remove(h.mesh),this.turretBalls.splice(c,1))}if(this.campfire){const c=1+Math.sin(e*14)*.14;this.campfire.outerFlame.scale.set(1,c,1),this.campfire.innerFlame.scale.set(1,1+Math.cos(e*18)*.18,1),this.campfire.light.intensity=3.8+Math.sin(e*11)*.7,Math.random()<t*2.2&&n.spawnCampfireSmoke(this.campfire.root.position)}for(const c of Object.keys(this.buildings)){const h=this.buildings[c];h.popAnim&&h.popAnim<1&&(h.popAnim=Math.min(1,h.popAnim+t*2.8),1+Math.sin(h.popAnim*Math.PI)*.25*(1-h.popAnim*.4),h.mesh.scale.setScalar(h.popAnim<.7?h.popAnim/.7*1.15:zt.lerp(1.15,1,(h.popAnim-.7)/.3)),h.popAnim>=1&&h.mesh.scale.setScalar(1))}for(const c of this.resourceNodes){if(c.depleted){c.respawnTimer-=t,c.respawnTimer<=0&&(c.depleted=!1,c.hp=c.maxHp,c.mesh.visible=!0,c.mesh.scale.setScalar(1));continue}if(c.hitShake>0){c.hitShake=Math.max(0,c.hitShake-t*5);const h=1+Math.sin(c.hitShake*Math.PI*2)*.16;c.mesh.scale.set(h,2-h,h)}else c.mesh.scale.setScalar(1);c.type==="palm"&&(c.mesh.rotation.z=Math.sin(e*1.5+c.swayPhase)*.04)}for(const c of this.chests)c.opened&&c.openAnim<1&&(c.openAnim=Math.min(1,c.openAnim+t*3.5),c.lidPivot.rotation.x=-c.openAnim*1.75),c.beacon&&(c.beacon.visible=!c.opened,c.opened||(c.beacon.rotation.y=e*2.2,c.beacon.position.y=1.95+Math.sin(e*3.2)*.22));if(this.totemAltar)for(const c of Object.values(this.totemAltar.gemSlots))c.visible&&(c.rotation.y=e*2,c.position.y=1.15+Math.sin(e*3)*.12);for(const c of this.barrels){if(!c.active){c.respawnTimer-=t,c.respawnTimer<=0&&(c.active=!0,c.mesh.visible=!0);continue}c.mesh.position.y=.05+Math.sin(e*2.2+c.phase)*.16,c.mesh.rotation.y=e*.5+c.phase}for(const c of this.seagulls){c.angle+=c.speed*t,c.root.position.set(c.centerX+Math.cos(c.angle)*c.radius,c.height+Math.sin(e*2+c.angle)*.6,c.centerZ+Math.sin(c.angle)*c.radius),c.root.rotation.y=-c.angle;const h=Math.sin(e*8+c.angle)*.48;c.leftWing.rotation.z=h,c.rightWing.rotation.z=-h}for(const c of this.dolphins){c.angle+=c.speed*t;const h=Math.sin(c.angle*3);c.mesh.position.set(c.centerX+Math.cos(c.angle)*c.radius,h*1.45-.35,c.centerZ+Math.sin(c.angle)*c.radius),c.mesh.rotation.y=-c.angle,c.mesh.rotation.x=-Math.cos(c.angle*3)*.7}}}const fs={x:56,z:48,aggroRadius:34};class Z0{constructor(t,e,n){this.scene=t,this.particles=e,this.audio=n,this.home=new A(fs.x,0,fs.z),this.maxHp=260,this.hp=this.maxHp,this.state="submerged",this.emergeProgress=0,this.respawnTimer=0,this.hitFlash=0,this.slamCd=3.2,this.inkCd=4.6,this.activeSlams=[],this.inkBalls=[],this.buildVisuals()}buildVisuals(){const t=d=>(d.castShadow=!0,d.receiveShadow=!0,d);this.vortexGroup=new ot,this.vortexGroup.position.set(this.home.x,.14,this.home.z);const e=new pe({color:12744959,transparent:!0,opacity:.55,side:me,depthWrite:!1}),n=new T(new cn(11.5,13,36),e);n.rotation.x=-Math.PI/2;const i=new T(new cn(5.2,6.2,28),e);i.rotation.x=-Math.PI/2,this.vortexGroup.add(n,i),this.vortexGroup.renderOrder=3,this.scene.add(this.vortexGroup),this.root=new ot,this.root.position.set(this.home.x,-7.5,this.home.z),this.scene.add(this.root),this.bodyPivot=new ot,this.root.add(this.bodyPivot),this.purpleMat=Y(11691775,{roughness:.22,emissive:3871334,emissiveIntensity:.32});const o=Y(13736447,{roughness:.24,emissive:4528757,emissiveIntensity:.28}),r=Y(16770447,{roughness:.28,emissive:6702080,emissiveIntensity:.2}),a=t(new T(new pt(3.2,22,18),this.purpleMat));a.scale.set(1.02,1.18,1.02),a.position.y=2.6,this.bodyPivot.add(a);for(let d=0;d<4;d++){const f=d/4*Math.PI*2+.4,g=new T(new pt(.45,10,8),o);g.scale.set(1,.5,1),g.position.set(Math.cos(f)*2.1,4.4,Math.sin(f)*2.1),this.bodyPivot.add(g)}const l=new ot;l.position.set(.35,6.1,0),l.rotation.z=-.18;const c=t(new T(new xt(1.15,.95,.72,10),V.gold));l.add(c);for(let d=0;d<5;d++){const f=d/5*Math.PI*2,g=t(new T(new we(.28,.65,6),V.gold));g.position.set(Math.cos(f)*.98,.55,Math.sin(f)*.98),l.add(g)}const h=new T(new Re(.28,0),Y(16726108,{emissive:16720452,emissiveIntensity:.9}));h.position.set(0,.05,1.08),l.add(h),this.bodyPivot.add(l),this.crownGroup=l;for(const d of[-1,1]){const f=new T(new pt(.68,14,12),V.eyeWhite);f.position.set(d*1.25,2.7,2.75),this.bodyPivot.add(f);const g=new T(new pt(.38,12,10),V.eyeBlack);g.position.set(d*1.25,2.66,3.22),this.bodyPivot.add(g);const v=new T(new pt(.14,8,8),V.eyeWhite);v.position.set(d*1.25+.14,2.84,3.5),this.bodyPivot.add(v);const m=t(new T(new Ee(.18,.85,6,8),Y(4922744)));m.position.set(d*1.28,3.45,2.95),m.rotation.z=Math.PI/2-d*.34,this.bodyPivot.add(m)}const u=t(new T(new _e(.55,.24,10,16),o));u.position.set(0,1.55,3.05),this.bodyPivot.add(u),this.tentacles=[];for(let d=0;d<4;d++){const f=d/4*Math.PI*2+Math.PI/4,g=new ot;g.position.set(Math.cos(f)*6.2,.2,Math.sin(f)*6.2),g.rotation.y=-f;let v=0,m=0;for(let p=0;p<4;p++){const _=.72-p*.13,y=1.55-p*.12,x=t(new T(new Ee(_,y,6,10),this.purpleMat));x.position.set(0,v+y*.55,m),x.rotation.x=.22*(p-.5),g.add(x);const C=new T(new pt(_*.42,8,6),r);C.position.set(0,v+y*.45,m-_*.78),g.add(C),v+=y*.92,m+=p*.32}this.root.add(g),this.tentacles.push({pivot:g,baseAngle:f,phase:d*1.55,slamAnim:0})}}checkCannonHit(t,e,n){if(this.state!=="active")return!1;if(Math.hypot(t.x-this.home.x,t.z-this.home.z)<4.4&&t.y<7.2)return this.takeDamage(e,t,n),!0;for(const o of this.tentacles){const r=new A;if(o.pivot.getWorldPosition(r),Math.hypot(t.x-r.x,t.z-r.z)<2.2&&t.y<5.5)return this.takeDamage(Math.round(e*.85),t,n),!0}return!1}takeDamage(t,e,n){this.hp=Math.max(0,this.hp-t),this.hitFlash=.24,this.audio.playHitEnemy(),this.particles.spawnBurst(e,{count:14,color:16771691,shape:"star",speed:5.5,upSpeed:6.5,scale:1.35,emissive:!0}),this.hp<=0&&(this.state="defeated",this.respawnTimer=90,this.clearAttacks(),this.audio.playTreasureFanfare(),this.particles.spawnWaterSplash(new A(this.home.x,.4,this.home.z)),this.particles.spawnBurst(new A(this.home.x,3.2,this.home.z),{count:34,color:16766530,shape:"star",speed:8,upSpeed:10,scale:1.65,life:1.3,emissive:!0}),n==null||n())}clearAttacks(){for(const t of this.activeSlams)this.scene.remove(t.ringMesh),this.scene.remove(t.fillMesh);this.activeSlams=[];for(const t of this.inkBalls)this.scene.remove(t.mesh);this.inkBalls=[]}spawnSlamWarning(t,e,n){const o=new cn(3.85,4.2,28);o.rotateX(-Math.PI/2);const r=new pe({color:16726866,transparent:!0,opacity:.9,side:me,depthWrite:!1}),a=new T(o,r);a.position.set(t,.22,e),a.renderOrder=4,this.scene.add(a);const l=new na(4.2,24);l.rotateX(-Math.PI/2);const c=new pe({color:16734827,transparent:!0,opacity:.28,side:me,depthWrite:!1}),h=new T(l,c);h.position.set(t,.2,e),h.scale.setScalar(.05),h.renderOrder=3,this.scene.add(h);const u=n?1.15:1.45;this.activeSlams.push({x:t,z:e,radius:4.2,timer:u,maxTimer:u,ringMesh:a,fillMesh:h,tentacleIdx:Math.floor(Math.random()*4)})}spawnInkVolley(t,e){const n=e?3:2,i=Y(5381253,{roughness:.15,emissive:8069836,emissiveIntensity:.45}),o=new pt(.45,10,8),r=new A(t.x-this.home.x,0,t.z-this.home.z),a=Math.max(4,r.length());r.normalize();const l=new A(-r.z,0,r.x);for(let c=0;c<n;c++){const h=(c-(n-1)/2)*3.8,u=new A(this.home.x,2.5,this.home.z),d=new T(o,i);d.position.copy(u),d.castShadow=!0,this.scene.add(d);const f=Math.min(1.6,Math.max(.85,a/18)),g=t.x+l.x*h,v=t.z+l.z*h,m=(g-u.x)/f,p=(v-u.z)/f,_=(.5*14*f*f-u.y)/f;this.inkBalls.push({mesh:d,pos:u,vel:new A(m,_,p),life:f+.5})}this.audio.playCannon()}update(t,e,n,i,o,r){this.vortexGroup.rotation.y=e*.55;const a=Math.hypot(n.x-this.home.x,n.z-this.home.z);if(this.state==="defeated"){this.root.position.y=zt.lerp(this.root.position.y,-8.5,Math.min(1,t*2.5)),this.bodyPivot.rotation.y+=t*4.5,this.respawnTimer-=t,this.respawnTimer<=0&&(this.hp=this.maxHp,this.state="submerged");return}if(this.state==="submerged"){this.root.position.y=-7.5,i&&a<fs.aggroRadius&&(this.state="emerging",this.emergeProgress=0,this.audio.playSplash(),this.particles.spawnWaterSplash(new A(this.home.x,.3,this.home.z)),r==null||r("🐙 警告！海上霸主【迷你克拉肯】破水而出！用 [空格/F] 发射火炮迎战！",4500));return}if(this.state==="emerging"){this.emergeProgress=Math.min(1,this.emergeProgress+t*1.15),this.root.position.y=zt.lerp(-7.5,-.35,this.emergeProgress),this.emergeProgress>=1&&(this.state="active");return}if(!i||a>62){this.clearAttacks(),this.hp=this.maxHp,this.state="submerged";return}const l=this.hp<this.maxHp*.5,c=Math.atan2(n.x-this.home.x,n.z-this.home.z);if(this.bodyPivot.rotation.y=c,this.root.position.y=-.35+Math.sin(e*(l?3.5:2.1))*.35,this.hitFlash>0){this.hitFlash=Math.max(0,this.hitFlash-t);const h=1+Math.sin(this.hitFlash*28)*.14;this.bodyPivot.scale.set(h,2-h,h),this.purpleMat.emissive.setHex(16751103),this.purpleMat.emissiveIntensity=this.hitFlash*3.2}else this.bodyPivot.scale.setScalar(1),this.purpleMat.emissive.setHex(l?9048156:3871334),this.purpleMat.emissiveIntensity=l?.55:.32;for(const h of this.tentacles){const u=l?4.4:2.6;h.pivot.rotation.z=Math.sin(e*u+h.phase)*.24,h.pivot.rotation.x=Math.cos(e*u*.8+h.phase)*.22,h.slamAnim>0&&(h.slamAnim=Math.max(0,h.slamAnim-t*2.5),h.pivot.rotation.x+=Math.sin(h.slamAnim*Math.PI)*.85)}this.slamCd-=t,this.slamCd<=0&&(this.slamCd=l?2.8:4,this.spawnSlamWarning(n.x,n.z,l));for(let h=this.activeSlams.length-1;h>=0;h--){const u=this.activeSlams[h];u.timer-=t;const d=1-Math.max(0,u.timer/u.maxTimer);u.fillMesh.scale.setScalar(Math.max(.05,d)),u.ringMesh.material.opacity=.55+Math.sin(e*24)*.35,u.timer<=0&&(this.tentacles[u.tentacleIdx].slamAnim=1,this.particles.spawnWaterSplash(new A(u.x,.2,u.z)),this.audio.playSplash(),Math.hypot(n.x-u.x,n.z-u.z)<u.radius+1.1&&(o==null||o(l?22:16,"🐙 被克拉肯的巨型触手拍中了！")),this.scene.remove(u.ringMesh),this.scene.remove(u.fillMesh),this.activeSlams.splice(h,1))}this.inkCd-=t,this.inkCd<=0&&(this.inkCd=l?3.5:4.8,this.spawnInkVolley(n,l));for(let h=this.inkBalls.length-1;h>=0;h--){const u=this.inkBalls[h];u.life-=t,u.vel.y-=14*t,u.pos.addScaledVector(u.vel,t),u.mesh.position.copy(u.pos);let d=!1;Math.hypot(u.pos.x-n.x,u.pos.z-n.z)<2.5&&u.pos.y<3.2&&u.pos.y>-.5&&(d=!0,o==null||o(12,"🟣 船身被克拉肯墨汁球击中！")),(d||u.pos.y<=.1||u.life<=0)&&(this.particles.spawnBurst(new A(u.pos.x,.3,u.pos.z),{count:10,color:9386984,speed:4,upSpeed:5,scale:1.1,emissive:!0}),this.scene.remove(u.mesh),this.inkBalls.splice(h,1))}}getHudStatus(){return this.state!=="active"&&this.state!=="emerging"?null:{name:this.hp<this.maxHp*.5?"🐙 海上霸主 · 迷你克拉肯（狂暴！）":"🐙 海上霸主 · 迷你克拉肯",hp:this.hp,maxHp:this.maxHp}}}const yn={x:-3.2,z:-13.8},jt={x:320,y:.5,z:0};class $0{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.inDungeon=!1,this.solved={block:!1,braziers:!1,guards:!1},this.gateOpened=!1,this.gateAnim=0,this.bossChestOpened=!1,this.bossChestAnim=0,this.secretWallCracked=!1,this.halfW=10.6,this.halfD=9,this.gateZ=-3.8,this.braziers=[],this.guards=[],this.spikes=[],this.spikeTimer=0,this.spikesUp=!1,this.buildOverworldEntrance(),this.buildDungeonRoom()}buildOverworldEntrance(){const t=new ot,e=this.world.getGroundHeight(yn.x,yn.z);t.position.set(yn.x,e,yn.z),t.rotation.y=.25;const n=u=>(u.castShadow=!0,u.receiveShadow=!0,u),i=Y(8160398,{roughness:.48}),o=Y(1314844,{roughness:.9});for(const u of[-1.45,1.45]){const d=n(new T(new Tt(1.1,2.7,1.6),i));d.position.set(u,1.35,0),t.add(d);const f=n(new T(new xt(.08,.1,1,8),V.woodDark));f.position.set(u*1.12,1.5,.9),t.add(f);const g=new T(new we(.24,.58,8),Y(16749606,{emissive:16737792,emissiveIntensity:1.5}));g.position.set(u*1.12,2.2,.9),t.add(g)}const r=n(new T(new Tt(4.3,1.05,1.85),i));r.position.set(0,2.85,0),t.add(r);const a=n(new T(new pt(.46,12,10),V.gold));a.position.set(0,3.05,.92),t.add(a);const l=new T(new Tt(2.1,2.3,.4),o);l.position.set(0,1.15,.45),t.add(l);const c=new T(new Pe(1.75,2),new pe({color:16762954,transparent:!0,opacity:.25}));c.position.set(0,1.1,.68),t.add(c);const h=new en(16755251,3.2,10);h.position.set(0,2,1.6),t.add(h),this.scene.add(t),this.entranceMesh=t,this.entrancePos=new A(yn.x,e,yn.z+1.4),this.world.colliders.push({x:yn.x,z:yn.z-.3,r:1.8})}buildDungeonRoom(){const t=jt.x,e=jt.y,n=jt.z,i=new ot;i.position.set(t,e,n),this.scene.add(i),this.roomRoot=i;const o=O=>(O.castShadow=!0,O.receiveShadow=!0,O),r=new T(new Pe(110,110),new pe({color:1183772}));r.rotation.x=-Math.PI/2,r.position.y=-.35,i.add(r);const a=Y(13220254,{roughness:.48}),l=Y(11706501,{roughness:.5}),c=2;for(let O=-5;O<=5;O++)for(let W=-5;W<=4;W++){const Z=W<=-2?(O+W)%2===0?Y(14271114,{roughness:.42}):Y(12888946,{roughness:.45}):(O+W)%2===0?a:l,B=new T(new Tt(c-.08,.3,c-.08),Z);B.position.set(O*c,-.15,W*c+.5),B.receiveShadow=!0,i.add(B)}const h=Y(7040898,{roughness:.5}),u=Y(2762552,{roughness:.65}),d=(O,W,F,Z,B)=>{const J=o(new T(new Tt(O,W,F),h));J.position.set(Z,W/2,B),i.add(J);const lt=new T(new Tt(O+.04,.14,F+.04),u);lt.position.set(Z,W+.07,B),i.add(lt)};d(24.6,3.2,1.4,0,-10.3),d(1.4,3.2,20.6,-11.6,-.2),d(1.4,3.2,20.6,11.6,-.2),d(9.2,2.2,1.4,-7.2,9.8),d(9.2,2.2,1.4,7.2,9.8),d(8.8,2.8,1,-7.2,this.gateZ),d(8.8,2.8,1,7.2,this.gateZ),this.gateGroup=new ot,this.gateGroup.position.set(0,0,this.gateZ);const f=o(new T(new Tt(5.6,.28,.36),V.ironDark));f.position.y=2.4,this.gateGroup.add(f);for(let O=-2.4;O<=2.4;O+=.8){const W=o(new T(new xt(.1,.1,2.6,8),V.ironDark));W.position.set(O,1.25,0),this.gateGroup.add(W)}const g=o(new T(new Tt(.95,.95,.45),V.gold));g.position.set(0,1.35,0),this.gateGroup.add(g),i.add(this.gateGroup);const v=new en(16768934,3.4,38,1.2);v.position.set(0,9.5,0),i.add(v);const m=[[-10.6,-7],[10.6,-7],[-10.6,4.5],[10.6,4.5]];for(const[O,W]of m){const F=new T(new xt(.12,.08,.8,8),V.brass);F.position.set(O,2.1,W),i.add(F);const Z=new T(new we(.26,.65,8),Y(16750891,{emissive:16736768,emissiveIntensity:1.5}));Z.position.set(O,2.75,W),i.add(Z);const B=new en(16748075,2.6,14);B.position.set(O*.88,3.1,W),i.add(B)}this.exitLocalPos=new A(0,0,8.2);const p=new pe({color:5436120,transparent:!0,opacity:.72,side:me}),_=new T(new cn(1,1.45,24),p);_.rotation.x=-Math.PI/2,_.position.set(0,.06,8.2),i.add(_),this.exitRing=_,this.plateLocalPos=new A(-7.6,0,-.8),this.plateMesh=o(new T(new xt(.98,1.08,.22,16),Y(3909887,{emissive:1468620,emissiveIntensity:.45}))),this.plateMesh.position.set(this.plateLocalPos.x,.11,this.plateLocalPos.z),i.add(this.plateMesh),this.pushBlockLocalPos=new A(-5.2,0,3.2),this.pushBlockMesh=new ot;const y=o(new T(new Tt(1.55,1.55,1.55),V.woodLight));y.position.y=.78;const x=o(new T(new Tt(1.64,.26,1.64),V.gold));x.position.y=.78;const C=new T(new Re(.32,0),Y(5428991,{emissive:2267630,emissiveIntensity:.6}));C.position.y=1.65,this.pushBlockMesh.add(y,x,C),this.pushBlockMesh.position.set(this.pushBlockLocalPos.x,0,this.pushBlockLocalPos.z),i.add(this.pushBlockMesh);const E=[[6.8,3.2],[6.8,-.8]];for(const[O,W]of E){const F=new ot;F.position.set(O,0,W);const Z=o(new T(new xt(.75,.45,.95,12),V.brass));Z.position.y=.48,F.add(Z);const B=new T(new we(.45,1.15,9),Y(16743972,{emissive:16731648,emissiveIntensity:1.5}));B.position.y=1.38,B.visible=!1,F.add(B);const J=new en(16747563,3.5,10);J.position.y=1.8,J.visible=!1,F.add(J),i.add(F),this.braziers.push({group:F,flame:B,light:J,x:O,z:W,lit:!1})}const R=[[0,2.2],[-2.2,.2],[2.2,.2]],I=Y(15068661,{roughness:.2,metalness:.7}),S=Y(4933721,{roughness:.5});for(const[O,W]of R){const F=new ot;F.position.set(O,0,W);const Z=new T(new Tt(1.7,.14,1.7),S);Z.position.y=.07,F.add(Z);const B=new ot;for(const J of[-.45,.45])for(const lt of[-.45,.45]){const _t=o(new T(new we(.22,.85,8),I));_t.position.set(J,.42,lt),B.add(_t)}B.position.y=-.8,F.add(B),i.add(F),this.spikes.push({x:O,z:W,cones:B,base:Z})}const M=[[-1.8,-1.2],[2.2,1.6]];for(const[O,W]of M){const F=gc(),Z=new T(new we(.14,.5,6),V.redCloth);Z.position.set(.25,1.95,0),Z.rotation.z=-.35,F.body.add(Z),F.root.position.set(O,0,W),i.add(F.root),this.guards.push({...F,localX:O,localZ:W,homeX:O,homeZ:W,hp:65,maxHp:65,alive:!0,attackCd:0,hitFlash:0,knockVx:0,knockVz:0,phase:Math.random()*Math.PI*2})}const L=po(!0,16765491);L.root.scale.setScalar(1.32),L.root.position.set(0,0,-7.2),i.add(L.root),this.bossChest=L;for(const O of[-4.2,4.2]){const W=o(new T(new we(1.5,1.15,12),V.gold));W.position.set(O,.55,-7.6),i.add(W)}this.secretWallGroup=new ot,this.secretWallGroup.position.set(10.85,1.25,1.2);const k=o(new T(new Tt(.45,2.2,2.2),Y(9076076,{roughness:.55})));this.secretWallGroup.add(k);const H=new T(new Re(.32,0),Y(16751406,{emissive:16736768,emissiveIntensity:.85}));H.position.set(-.26,.1,0),this.secretWallGroup.add(H),i.add(this.secretWallGroup)}tryBlastSecretWall(t,e,n){if(!this.inDungeon||this.secretWallCracked)return!1;const i=t.x-jt.x,o=t.z-jt.z;return Math.hypot(i-10.6,o-1.2)<3.6?(this.secretWallCracked=!0,this.secretWallGroup.visible=!1,e.addItem("gold",80),e.addItem("potion",1),e.addItem("bomb",2),this.audio.playTreasureFanfare(),this.particles.spawnBurst(new A(jt.x+10.5,jt.y+1.4,jt.z+1.2),{count:28,color:16769090,shape:"star",speed:6.5,upSpeed:8,scale:1.5,emissive:!0}),n==null||n("💥 轰隆！炸开了织梦岛风格隐藏裂纹墙！发现秘密宝库：🪙80金币 + 🧪1药水 + 💣2炸弹！",5500),!0):!1}getSpawnWorldPos(){return new A(jt.x,jt.y,jt.z+6.4)}getExitWorldPos(){return this.entrancePos.clone().add(new A(0,0,1.2))}resolveDungeonMovement(t,e,n,i,o,r){let a=t-jt.x,l=e-jt.z;a=zt.clamp(a,-this.halfW,this.halfW);const c=this.gateOpened?-8.8:this.gateZ+.95;l=zt.clamp(l,c,this.halfD);const h=a-this.pushBlockLocalPos.x,u=l-this.pushBlockLocalPos.z,d=1.28;if(Math.abs(h)<d&&Math.abs(u)<d){if(!this.solved.block&&Math.hypot(n,i)>.5){let f=0,g=0;Math.abs(h)>Math.abs(u)?f=-Math.sign(h)*3.6*o:g=-Math.sign(u)*3.6*o;const v=zt.clamp(this.pushBlockLocalPos.x+f,-9.6,-2.5),m=zt.clamp(this.pushBlockLocalPos.z+g,-2.6,6.2);this.pushBlockLocalPos.set(v,0,m),this.pushBlockMesh.position.set(v,0,m),Math.hypot(v-this.plateLocalPos.x,m-this.plateLocalPos.z)<.85&&(this.solved.block=!0,this.pushBlockLocalPos.copy(this.plateLocalPos),this.pushBlockMesh.position.set(this.plateLocalPos.x,0,this.plateLocalPos.z),this.plateMesh.material.color.setHex(3991668),this.plateMesh.material.emissive.setHex(1615942),this.plateMesh.position.y=.03,this.audio.playTreasureFanfare(),this.particles.spawnBurst(new A(jt.x+this.plateLocalPos.x,jt.y+1.2,jt.z+this.plateLocalPos.z),{count:20,color:5439370,shape:"star",speed:5,upSpeed:6,emissive:!0}),r==null||r("🧩 机关解开 (1/3)：石箱已稳稳压住蓝色踏板！"),this.checkUnlockGate(r))}Math.abs(h)>Math.abs(u)?a=this.pushBlockLocalPos.x+Math.sign(h||1)*d:l=this.pushBlockLocalPos.z+Math.sign(u||1)*d}return{x:jt.x+a,y:jt.y,z:jt.z+l}}handleDungeonMelee(t,e,n,i,o){const r=t.x-jt.x,a=t.z-jt.z;let l=!1;for(const c of this.guards)c.alive&&Math.hypot(c.localX-r,c.localZ-a)<1.95&&(c.hp-=e,c.hitFlash=.22,c.knockVx=n.x*7,c.knockVz=n.z*7,this.audio.playHitEnemy(),this.particles.spawnBurst(new A(jt.x+c.localX,jt.y+1.1,jt.z+c.localZ),{count:10,color:16770155,shape:"star",speed:4.5,upSpeed:5,emissive:!0}),c.hp<=0&&(c.alive=!1,c.root.visible=!1,i.addItem("gold",20),this.audio.playPickup(),o==null||o("💀 击败地牢精英骷髅船长！获得 🪙 20 金币"),this.guards.every(h=>!h.alive)&&!this.solved.guards&&(this.solved.guards=!0,this.audio.playTreasureFanfare(),o==null||o("⚔️ 机关解开：地牢守卫已全部肃清！"),this.checkUnlockGate(o))),l=!0);for(const c of this.braziers)!c.lit&&Math.hypot(c.x-r,c.z-a)<1.85&&(this.lightBrazier(c,o),l=!0);return l}lightBrazier(t,e){t.lit||(t.lit=!0,t.flame.visible=!0,t.light.visible=!0,this.audio.playBuild(),this.particles.spawnBurst(new A(jt.x+t.x,jt.y+1.4,jt.z+t.z),{count:14,color:16754219,shape:"star",speed:4,upSpeed:5,emissive:!0}),this.braziers.every(n=>n.lit)&&!this.solved.braziers?(this.solved.braziers=!0,this.audio.playTreasureFanfare(),e==null||e("🔥 机关解开：两座古代黄铜火盆已全部点燃！"),this.checkUnlockGate(e)):e==null||e("🔥 已点燃 1/2 座古铜火盆！"))}checkUnlockGate(t){!this.gateOpened&&this.solved.block&&this.solved.braziers&&this.solved.guards&&(this.gateOpened=!0,this.audio.playTreasureFanfare(),this.particles.spawnBurst(new A(jt.x,jt.y+1.5,jt.z+this.gateZ),{count:26,color:16770142,shape:"star",speed:6,upSpeed:7,scale:1.4,emissive:!0}),t==null||t("🚪 轰隆隆——北侧铁栅栏封印大门已开启！快去领取海盗王秘宝！",4800))}detectDungeonInteract(t){const e=t.x-jt.x,n=t.z-jt.z;if(Math.hypot(e-this.exitLocalPos.x,n-this.exitLocalPos.z)<2.3)return{type:"exitDungeon",label:"[E] 离开地牢，返回「漂流海滩岛」"};if(this.gateOpened&&!this.bossChestOpened&&Math.hypot(e,n+7.2)<2.8)return{type:"openDungeonChest",label:"[E] 开启「海盗王传奇大宝箱」！"};for(const i of this.braziers)if(!i.lit&&Math.hypot(e-i.x,n-i.z)<2.3)return{type:"lightBrazier",brazier:i,label:"[E] 点燃古代黄铜火盆"};return!this.solved.block&&Math.hypot(e-this.pushBlockLocalPos.x,n-this.pushBlockLocalPos.z)<2.6?{type:"hint",label:"💡 朝着蓝色圆踏板方向直接走过去推动石箱！"}:null}openDungeonChest(t,e,n){this.bossChestOpened||(this.bossChestOpened=!0,this.audio.playTreasureFanfare(),t.addItem("gold",150),t.addItem("iron",5),t.addItem("potion",2),t.swordLevel=3,e==null||e(),this.particles.spawnBurst(new A(jt.x,jt.y+1.5,jt.z-7.2),{count:36,color:16769090,shape:"star",speed:7,upSpeed:9,scale:1.6,life:1.35,emissive:!0}),n==null||n("👑 获得海盗王秘宝：【黄金海盗王之刃】 + 🪙150 金币 + ⛏️5 铁矿 + 🧪2 药水！",5500))}update(t,e,n,i,o){if(!this.inDungeon)return;this.exitRing.rotation.z=e*1.4;const r=1+Math.sin(e*4)*.08;this.exitRing.scale.setScalar(r),this.gateOpened&&this.gateAnim<1&&(this.gateAnim=Math.min(1,this.gateAnim+t*1.2),this.gateGroup.position.y=-this.gateAnim*2.85),this.bossChestOpened&&this.bossChestAnim<1&&(this.bossChestAnim=Math.min(1,this.bossChestAnim+t*3.2),this.bossChest.lidPivot.rotation.x=-this.bossChestAnim*1.75),this.bossChest.beacon&&(this.bossChest.beacon.visible=!this.bossChestOpened,this.bossChest.beacon.rotation.y=e*2.4);for(const d of this.braziers)d.lit&&d.flame.scale.set(1,1+Math.sin(e*15+d.x)*.16,1);this.spikeTimer+=t;const a=this.spikeTimer%3.4;this.spikesUp=a>2;const l=a>1.4&&a<=2,c=this.spikesUp?.02:-.82,h=n.x-jt.x,u=n.z-jt.z;for(const d of this.spikes){d.cones.position.y=zt.lerp(d.cones.position.y,c,Math.min(1,t*14)),d.base.material.color.setHex(l?14239816:this.spikesUp?10367538:4933721);const f=n.y>jt.y+.65;this.spikesUp&&!f&&i<=0&&Math.hypot(h-d.x,u-d.z)<.95&&(o==null||o(10,"⚠️ 踩到了地牢伸缩尖刺！可用 [空格] 跳过或 [Shift] 翻滚越过"))}for(const d of this.guards){if(!d.alive)continue;if(d.attackCd=Math.max(0,d.attackCd-t),d.hitFlash>0){d.hitFlash=Math.max(0,d.hitFlash-t);const g=1+Math.sin(d.hitFlash*28)*.18;d.body.scale.set(g,2-g,g)}else d.body.scale.setScalar(1);Math.hypot(d.knockVx,d.knockVz)>.2&&(d.localX=zt.clamp(d.localX+d.knockVx*t,-9.5,9.5),d.localZ=zt.clamp(d.localZ+d.knockVz*t,this.gateZ+1.1,7.2),d.knockVx*=Math.pow(.06,t),d.knockVz*=Math.pow(.06,t));const f=Math.hypot(h-d.localX,u-d.localZ);if(f<10.5){const g=(h-d.localX)/Math.max(.01,f),v=(u-d.localZ)/Math.max(.01,f);d.root.rotation.y=Math.atan2(g,v),f>1.4?(d.localX=zt.clamp(d.localX+g*3.4*t,-9.5,9.5),d.localZ=zt.clamp(d.localZ+v*3.4*t,this.gateZ+1.1,7.2)):d.attackCd<=0&&i<=0&&(d.attackCd=1.3,o==null||o(14,"💀 被地牢精英骷髅船长砍中！"))}d.root.position.set(d.localX,Math.abs(Math.sin(e*6+d.phase))*.1,d.localZ)}}getHudProgress(){return this.inDungeon?{block:this.solved.block,braziers:this.solved.braziers,guards:this.solved.guards,gateOpened:this.gateOpened}:null}}function K0(){const s=new ot,t=new ot;s.add(t);const e=p=>(p.castShadow=!0,p.receiveShadow=!0,p),n=Y(3549742,{roughness:.36}),i=Y(13184062,{roughness:.32}),o=Y(5439387,{emissive:2025080,emissiveIntensity:1.2}),r=e(new T(new pt(1.95,18,12,0,Math.PI*2,Math.PI*.48,Math.PI*.52),n));r.scale.set(.95,.85,1.58),r.position.y=.98,t.add(r);const a=e(new T(new xt(1.75,1.7,.22,16),Y(5914678)));a.scale.set(.92,1,1.52),a.position.y=.88,t.add(a);const l=e(new T(new _e(1.8,.15,8,22),i));l.rotation.x=Math.PI/2,l.scale.set(.92,1.5,1),l.position.y=1.18,t.add(l);const c=new T(new pt(.24,10,8),o);c.position.set(0,1.85,-2.55),t.add(c);const h=e(new T(new xt(.12,.16,4.3,8),n));h.position.set(0,2.9,.2),t.add(h);const u=e(new T(new xt(.07,.07,3.1,8),n));u.rotation.z=Math.PI/2,u.position.set(0,3.85,.4),t.add(u);const d=new fi({map:to(2),color:16763080,roughness:.45,side:me}),f=e(new T(new Pe(2.85,2.1),d));f.position.set(0,2.75,.52),t.add(f);const g=e(new T(new xt(.14,.2,.9,10),V.ironDark));g.rotation.x=Math.PI/2,g.position.set(0,1.25,2.2),t.add(g);const v=new T(new Pe(2.6,.34),new pe({color:1709088,side:me}));v.position.set(0,5.45,0);const m=new T(new Pe(2.44,.22),new pe({color:16729434,side:me}));return m.position.set(0,5.45,.02),s.add(v,m),{root:s,hullPivot:t,hpBg:v,hpFill:m,sailMat:d}}class J0{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.ships=[],this.enemyBalls=[],this.ballGeo=new pt(.24,10,8),this.ballMat=Y(16728632,{emissive:16720384,emissiveIntensity:.7,roughness:.25}),this.spawnShip({cx:2,cz:-52,rx:32,rz:16,angle:0,name:"黑帆掠夺号"}),this.spawnShip({cx:-32,cz:26,rx:22,rz:20,angle:2.2,name:"赤潮骷髅舰"})}spawnShip(t){const e=K0(),n=t.cx+Math.cos(t.angle)*t.rx,i=t.cz+Math.sin(t.angle)*t.rz;e.root.position.set(n,0,i),this.scene.add(e.root),this.ships.push({...e,patrol:t,name:t.name,x:n,z:i,rotY:0,hp:95,maxHp:95,alive:!0,sinking:0,respawnTimer:0,fireCd:2,hitFlash:0})}checkCannonHit(t,e,n,i){for(const o of this.ships)if(o.alive&&Math.hypot(t.x-o.x,t.z-o.z)<3&&t.y<4.8){o.hp=Math.max(0,o.hp-e),o.hitFlash=.24,this.audio.playHitEnemy(),i==null||i(new A(o.x,3.5,o.z),`-${e}!`,"#ffe44d"),this.particles.spawnBurst(t,{count:14,color:16754224,shape:"star",speed:5.5,upSpeed:6,emissive:!0});const r=Math.max(.01,o.hp/o.maxHp);return o.hpFill.scale.x=r,o.hpFill.position.x=-(1-r)*1.22,o.hp<=0&&(o.alive=!1,o.sinking=.01,o.respawnTimer=68,o.hpBg.visible=!1,o.hpFill.visible=!1,this.audio.playTreasureFanfare(),this.particles.spawnBombExplosion(new A(o.x,1.4,o.z)),this.particles.spawnWaterSplash(new A(o.x,.2,o.z)),n==null||n(o)),!0}return!1}update(t,e,n,i,o,r){for(const a of this.ships){if(!a.alive){a.sinking>0&&a.sinking<1?(a.sinking=Math.min(1,a.sinking+t*.9),a.root.position.y=-a.sinking*5.2,a.hullPivot.rotation.z=a.sinking*.9,a.sinking>=1&&(a.root.visible=!1)):(a.respawnTimer-=t,a.respawnTimer<=0&&(a.alive=!0,a.hp=a.maxHp,a.sinking=0,a.x=a.patrol.cx+Math.cos(a.patrol.angle)*a.patrol.rx,a.z=a.patrol.cz+Math.sin(a.patrol.angle)*a.patrol.rz,a.root.position.set(a.x,0,a.z),a.hullPivot.rotation.z=0,a.root.visible=!0,a.hpBg.visible=!0,a.hpFill.visible=!0,a.hpFill.scale.x=1,a.hpFill.position.x=0));continue}if(n&&(a.hpBg.quaternion.copy(n.quaternion),a.hpFill.quaternion.copy(n.quaternion)),a.hitFlash>0){a.hitFlash=Math.max(0,a.hitFlash-t);const v=1+Math.sin(a.hitFlash*28)*.14;a.hullPivot.scale.set(v,2-v,v)}else a.hullPivot.scale.setScalar(1);const l=Math.hypot(i.x-a.x,i.z-a.z);let c,h,u=6.2;if(o&&l<32){const v=Math.atan2(a.z-i.z,a.x-i.x)+.65;c=i.x+Math.cos(v)*14,h=i.z+Math.sin(v)*14,u=8.4,a.fireCd-=t,a.fireCd<=0&&l<28&&(a.fireCd=2.6,this.fireEnemyCannon(a,i))}else a.patrol.angle+=t*.24,c=a.patrol.cx+Math.cos(a.patrol.angle)*a.patrol.rx,h=a.patrol.cz+Math.sin(a.patrol.angle)*a.patrol.rz;const d=c-a.x,f=h-a.z;if(Math.hypot(d,f)>.5){let m=Math.atan2(d,f)-a.rotY;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;a.rotY+=m*Math.min(1,t*2.8);const p=a.x+Math.sin(a.rotY)*u*t,_=a.z+Math.cos(a.rotY)*u*t;this.world.getIslandAt(p,_,4)?a.rotY+=t*2.6:(a.x=p,a.z=_)}a.root.position.set(a.x,Math.sin(e*2.3+a.patrol.angle)*.14,a.z),a.root.rotation.y=a.rotY,a.hullPivot.rotation.z=Math.sin(e*1.8)*.05}for(let a=this.enemyBalls.length-1;a>=0;a--){const l=this.enemyBalls[a];l.life-=t,l.vel.y-=15*t,l.pos.addScaledVector(l.vel,t),l.mesh.position.copy(l.pos);let c=!1;o&&Math.hypot(l.pos.x-i.x,l.pos.z-i.z)<2.5&&l.pos.y<3&&(c=!0,r==null||r(12,"💥 遭到敌方海盗巡逻船炮击！")),(c||l.pos.y<=.1||l.life<=0)&&(this.particles.spawnWaterSplash(new A(l.pos.x,.15,l.pos.z)),this.scene.remove(l.mesh),this.enemyBalls.splice(a,1))}}fireEnemyCannon(t,e){const n=new A(t.x,1.6,t.z),i=new T(this.ballGeo,this.ballMat);i.position.copy(n),this.scene.add(i);const o=Math.max(5,Math.hypot(e.x-t.x,e.z-t.z)),r=Math.min(1.5,Math.max(.75,o/20)),a=(e.x-t.x)/r,l=(e.z-t.z)/r,c=(.5*15*r*r-n.y)/r;this.enemyBalls.push({mesh:i,pos:n,vel:new A(a,c,l),life:r+.4}),this.audio.playCannon()}}const Mn={x:-66,z:-41.2},oe={x:-320,y:.5,z:0};class j0{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.inDungeon=!1,this.solved={crystalL:!1,crystalR:!1,crabBoss:!1},this.gateOpened=!1,this.gateAnim=0,this.chestOpened=!1,this.chestAnim=0,this.halfW=10.6,this.halfD=9,this.gateZ=-3.8,this.crystals=[],this.buildOverworldEntrance(),this.buildLavaRoom()}buildOverworldEntrance(){const t=new ot,e=this.world.getGroundHeight(Mn.x,Mn.z);t.position.set(Mn.x,e,Mn.z);const n=h=>(h.castShadow=!0,h.receiveShadow=!0,h),i=Y(3814466,{roughness:.46}),o=V.lavaGlow;for(const h of[-1.5,1.5]){const u=n(new T(new Tt(1.15,2.8,1.6),i));u.position.set(h,1.4,0),t.add(u);const d=new T(new Re(.36,0),o);d.position.set(h,3.05,.35),t.add(d)}const r=n(new T(new Tt(4.4,1.1,1.8),i));r.position.set(0,2.95,0),t.add(r);const a=new T(new Tt(2.1,2.35,.4),Y(1575180));a.position.set(0,1.18,.48),t.add(a);const l=new T(new Pe(1.8,2.05),new pe({color:16734756,transparent:!0,opacity:.35}));l.position.set(0,1.12,.72),t.add(l);const c=new en(16733474,4,12);c.position.set(0,2.1,1.8),t.add(c),this.scene.add(t),this.entrancePos=new A(Mn.x,e,Mn.z+1.5),this.world.colliders.push({x:Mn.x,z:Mn.z-.3,r:1.8})}buildLavaRoom(){const t=new ot;t.position.set(oe.x,oe.y,oe.z),this.scene.add(t),this.roomRoot=t;const e=p=>(p.castShadow=!0,p.receiveShadow=!0,p),n=new T(new Pe(110,110),new pe({color:1707026}));n.rotation.x=-Math.PI/2,n.position.y=-.45,t.add(n);const i=Y(4998743,{roughness:.45}),o=Y(4077640,{roughness:.48}),r=Y(7881529,{roughness:.4}),a=Y(6501678,{roughness:.42});for(let p=-5;p<=5;p++)for(let _=-5;_<=4;_++){const x=_<=-2?(p+_)%2===0?r:a:(p+_)%2===0?i:o,C=new T(new Tt(1.92,.3,1.92),x);C.position.set(p*2,-.15,_*2+.5),C.receiveShadow=!0,t.add(C)}for(const p of[-10.1,10.1]){const _=new T(new Tt(1.4,.14,18.6),V.lavaGlow);_.position.set(p,.04,-.2),t.add(_)}const l=Y(3090744,{roughness:.5}),c=Y(1578015,{roughness:.7}),h=(p,_,y,x,C)=>{const E=e(new T(new Tt(p,_,y),l));E.position.set(x,_/2,C),t.add(E);const R=new T(new Tt(p+.04,.14,y+.04),c);R.position.set(x,_+.07,C),t.add(R)};h(24.6,3.3,1.4,0,-10.3),h(1.4,3.3,20.6,-11.6,-.2),h(1.4,3.3,20.6,11.6,-.2),h(9.2,2.2,1.4,-7.2,9.8),h(9.2,2.2,1.4,7.2,9.8),h(8.8,2.9,1,-7.2,this.gateZ),h(8.8,2.9,1,7.2,this.gateZ),this.gateGroup=new ot,this.gateGroup.position.set(0,0,this.gateZ);const u=e(new T(new Tt(5.6,2.7,.45),Y(4858920)));u.position.y=1.35;const d=new T(new Re(.65,0),V.lavaGlow);d.position.set(0,1.4,.25),this.gateGroup.add(u,d),t.add(this.gateGroup);const f=new en(16758924,3.8,40,1.15);f.position.set(0,9.5,0),t.add(f),this.exitLocalPos=new A(0,0,8.2),this.exitRing=new T(new cn(1,1.45,24),new pe({color:5436120,transparent:!0,opacity:.78,side:me})),this.exitRing.rotation.x=-Math.PI/2,this.exitRing.position.set(0,.06,8.2),t.add(this.exitRing);const g=[{key:"crystalL",x:-7,z:1.5},{key:"crystalR",x:7,z:1.5}];for(const p of g){const _=e(new T(new xt(.62,.78,.9,10),l));_.position.set(p.x,.45,p.z),t.add(_);const y=Y(5414399,{emissive:1790648,emissiveIntensity:.55,roughness:.15}),x=e(new T(new Re(.55,0),y));x.position.set(p.x,1.55,p.z),t.add(x),this.crystals.push({key:p.key,x:p.x,z:p.z,mesh:x,mat:y,lit:!1})}const v=mc();v.root.scale.setScalar(1.95),v.root.position.set(0,0,.6);const m=new T(new we(.28,.45,6),V.gold);m.position.set(0,1.25,0),v.body.add(m),t.add(v.root),this.crabBoss={...v,localX:0,localZ:.6,hp:150,maxHp:150,alive:!0,attackCd:0,hitFlash:0,knockVx:0,knockVz:0},this.bossChest=po(!0,16734756),this.bossChest.root.scale.setScalar(1.38),this.bossChest.root.position.set(0,0,-7.2),t.add(this.bossChest.root)}getSpawnWorldPos(){return new A(oe.x,oe.y,oe.z+6.4)}getExitWorldPos(){return this.entrancePos.clone().add(new A(0,0,1.2))}resolveMovement(t,e){let n=zt.clamp(t-oe.x,-9,9);const i=this.gateOpened?-8.8:this.gateZ+.95;let o=zt.clamp(e-oe.z,i,this.halfD);return{x:oe.x+n,y:oe.y,z:oe.z+o}}activateCrystal(t,e){t.lit||(t.lit=!0,this.solved[t.key]=!0,t.mat.color.setHex(16769095),t.mat.emissive.setHex(16746496),t.mat.emissiveIntensity=1.2,this.audio.playBuild(),this.particles.spawnBurst(new A(oe.x+t.x,oe.y+1.6,oe.z+t.z),{count:18,color:16765517,shape:"star",speed:5,upSpeed:6,emissive:!0}),e==null||e("✨ 熔岩水晶开关已激活！"),this.checkUnlockGate(e))}handleMelee(t,e,n,i,o,r){const a=t.x-oe.x,l=t.z-oe.z;for(const h of this.crystals)!h.lit&&Math.hypot(h.x-a,h.z-l)<2.1&&this.activateCrystal(h,o);const c=this.crabBoss;c.alive&&Math.hypot(c.localX-a,c.localZ-l)<2.6&&(c.hp=Math.max(0,c.hp-e),c.hitFlash=.22,c.knockVx=n.x*5.2,c.knockVz=n.z*5.2,this.audio.playHitEnemy(),r==null||r(new A(oe.x+c.localX,oe.y+2.4,oe.z+c.localZ),`-${e}!`,"#ff9e42"),this.particles.spawnBurst(new A(oe.x+c.localX,oe.y+1.3,oe.z+c.localZ),{count:14,color:16749622,shape:"star",speed:5,upSpeed:6,emissive:!0}),c.hp<=0&&(c.alive=!1,c.root.visible=!1,this.solved.crabBoss=!0,i.addItem("gold",45),i.addItem("iron",3),this.audio.playTreasureFanfare(),o==null||o("🦀 击败【熔岩巨蟹王】！获得 🪙45金币 + ⛏️3铁矿！"),this.checkUnlockGate(o)))}checkUnlockGate(t){!this.gateOpened&&this.solved.crystalL&&this.solved.crystalR&&this.solved.crabBoss&&(this.gateOpened=!0,this.audio.playTreasureFanfare(),this.particles.spawnBurst(new A(oe.x,oe.y+1.5,oe.z+this.gateZ),{count:28,color:16751158,shape:"star",speed:6.5,upSpeed:7.5,emissive:!0}),t==null||t("🌋 熔岩封印门已开启！快前往北侧宝库开启火山大宝箱！",4800))}detectInteract(t){const e=t.x-oe.x,n=t.z-oe.z;if(Math.hypot(e-this.exitLocalPos.x,n-this.exitLocalPos.z)<2.3)return{type:"exitVolcanoDungeon",label:"[E] 离开神殿，返回「火山宝石岛」"};if(this.gateOpened&&!this.chestOpened&&Math.hypot(e,n+7.2)<2.8)return{type:"openVolcanoChest",label:"[E] 开启「熔岩王传奇大宝箱」"};for(const i of this.crystals)if(!i.lit&&Math.hypot(e-i.x,n-i.z)<2.4)return{type:"activateCrystal",crystal:i,label:"[E] 激活古代熔岩水晶开关"};return null}openChest(t,e){this.chestOpened||(this.chestOpened=!0,t.hasFlameCannon=!0,t.clearedVolcanoDungeon=!0,t.addItem("gold",180),t.addItem("iron",8),t.addItem("bomb",3),t.saveToLocal(),this.audio.playTreasureFanfare(),this.particles.spawnBurst(new A(oe.x,oe.y+1.6,oe.z-7.2),{count:38,color:16743206,shape:"star",speed:7.5,upSpeed:9.5,scale:1.65,life:1.4,emissive:!0}),e==null||e("🔥 获得【炎龙船首核心】！你的海盗船永久解锁烈焰火炮（炮伤+35%）+ 🪙180金币 + ⛏️8铁矿 + 💣3炸弹！",6200))}update(t,e,n,i,o){if(!this.inDungeon)return;this.exitRing.rotation.z=e*1.4,this.gateOpened&&this.gateAnim<1&&(this.gateAnim=Math.min(1,this.gateAnim+t*1.2),this.gateGroup.position.y=-this.gateAnim*2.95),this.chestOpened&&this.chestAnim<1&&(this.chestAnim=Math.min(1,this.chestAnim+t*3.2),this.bossChest.lidPivot.rotation.x=-this.chestAnim*1.75),this.bossChest.beacon&&(this.bossChest.beacon.visible=!this.chestOpened,this.bossChest.beacon.rotation.y=e*2.5);for(const a of this.crystals)a.mesh.rotation.y=e*(a.lit?3.5:1.5),a.mesh.position.y=1.55+Math.sin(e*3+a.x)*.14;const r=this.crabBoss;if(r.alive){if(r.attackCd=Math.max(0,r.attackCd-t),r.hitFlash>0){r.hitFlash=Math.max(0,r.hitFlash-t);const h=1+Math.sin(r.hitFlash*28)*.14;r.body.scale.set(h,2-h,h)}else r.body.scale.setScalar(1);Math.hypot(r.knockVx,r.knockVz)>.2&&(r.localX=zt.clamp(r.localX+r.knockVx*t,-7.8,7.8),r.localZ=zt.clamp(r.localZ+r.knockVz*t,this.gateZ+1.6,6.8),r.knockVx*=Math.pow(.06,t),r.knockVz*=Math.pow(.06,t));const a=n.x-oe.x,l=n.z-oe.z,c=Math.hypot(a-r.localX,l-r.localZ);if(c<12){const h=(a-r.localX)/Math.max(.01,c),u=(l-r.localZ)/Math.max(.01,c);r.root.rotation.y=Math.atan2(h,u),c>2.2?(r.localX=zt.clamp(r.localX+h*3.1*t,-7.8,7.8),r.localZ=zt.clamp(r.localZ+u*3.1*t,this.gateZ+1.6,6.8)):r.attackCd<=0&&i<=0&&(r.attackCd=1.35,o==null||o(16,"🦀 被熔岩巨蟹王的大钳子夹中了！"))}r.root.position.set(r.localX,Math.abs(Math.sin(e*5.2))*.15,r.localZ)}}getHudProgress(){return this.inDungeon?{title:"🌋 熔岩神殿地牢",items:[{label:"💎 左熔岩水晶",done:this.solved.crystalL},{label:"💎 右熔岩水晶",done:this.solved.crystalR},{label:"🦀 熔岩巨蟹王",done:this.solved.crabBoss}]}:null}}const wn={x:-56,z:75.2},ue={x:0,y:.5,z:-320};class Q0{constructor(t,e,n,i){this.scene=t,this.world=e,this.particles=n,this.audio=i,this.inDungeon=!1,this.lanterns=[],this.solved={lanterns:!1,queenBoss:!1},this.gateOpened=!1,this.gateAnim=0,this.chestOpened=!1,this.chestAnim=0,this.halfW=10.6,this.halfD=9,this.gateZ=-3.8,this.buildOverworldEntrance(),this.buildShipwreckRoom()}buildOverworldEntrance(){const t=new ot,e=this.world.getGroundHeight(wn.x,wn.z);t.position.set(wn.x,e,wn.z);const n=h=>(h.castShadow=!0,h.receiveShadow=!0,h),i=Y(3822174,{roughness:.48}),o=Y(5439456,{emissive:2287296,emissiveIntensity:1.3,roughness:.15});for(const h of[-1.5,1.5]){const u=n(new T(new Tt(1.05,2.8,1.55),i));u.position.set(h,1.4,0),u.rotation.z=h*-.08,t.add(u);const d=new T(new Re(.32,0),o);d.position.set(h*1.1,2.95,.45),t.add(d)}const r=n(new T(new Tt(4.4,1,1.7),i));r.position.set(0,2.88,0),t.add(r);const a=new T(new Tt(2.1,2.35,.4),Y(661280));a.position.set(0,1.18,.48),t.add(a);const l=new T(new Pe(1.8,2.05),new pe({color:4390866,transparent:!0,opacity:.34}));l.position.set(0,1.12,.72),t.add(l);const c=new en(3866584,4.2,13);c.position.set(0,2.1,1.8),t.add(c),this.scene.add(t),this.entrancePos=new A(wn.x,e,wn.z+1.5),this.world.colliders.push({x:wn.x,z:wn.z-.3,r:1.8})}buildShipwreckRoom(){const t=new ot;t.position.set(ue.x,ue.y,ue.z),this.scene.add(t),this.roomRoot=t;const e=_=>(_.castShadow=!0,_.receiveShadow=!0,_),n=new T(new Pe(110,110),new pe({color:726817}));n.rotation.x=-Math.PI/2,n.position.y=-.45,t.add(n);const i=Y(3825006,{roughness:.42}),o=Y(3166046,{roughness:.45}),r=Y(2977909,{roughness:.36}),a=Y(2382945,{roughness:.38});for(let _=-5;_<=5;_++)for(let y=-5;y<=4;y++){const C=y<=-2?(_+y)%2===0?r:a:(_+y)%2===0?i:o,E=new T(new Tt(1.92,.3,1.92),C);E.position.set(_*2,-.15,y*2+.5),E.receiveShadow=!0,t.add(E)}const l=Y(2637386,{roughness:.5}),c=Y(1253417,{roughness:.7}),h=(_,y,x,C,E)=>{const R=e(new T(new Tt(_,y,x),l));R.position.set(C,y/2,E),t.add(R);const I=new T(new Tt(_+.04,.14,x+.04),c);I.position.set(C,y+.07,E),t.add(I)};h(24.6,3.3,1.4,0,-10.3),h(1.4,3.3,20.6,-11.6,-.2),h(1.4,3.3,20.6,11.6,-.2),h(9.2,2.2,1.4,-7.2,9.8),h(9.2,2.2,1.4,7.2,9.8),h(8.8,2.9,1,-7.2,this.gateZ),h(8.8,2.9,1,7.2,this.gateZ);for(const[_,y]of[[-9.4,6.2],[9.4,6.2],[-9.4,-7.8],[9.4,-7.8]]){const x=pc();x.position.set(_,0,y),t.add(x)}this.gateGroup=new ot,this.gateGroup.position.set(0,0,this.gateZ);const u=e(new T(new Tt(5.6,2.7,.42),Y(2051929)));u.position.y=1.35;const d=new T(new Re(.62,0),Y(5439456,{emissive:2287296,emissiveIntensity:1.4}));d.position.set(0,1.4,.25),this.gateGroup.add(u,d),t.add(this.gateGroup);const f=new en(8975871,3.6,42,1.15);f.position.set(0,9.5,0),t.add(f),this.exitLocalPos=new A(0,0,8.2),this.exitRing=new T(new cn(1,1.45,24),new pe({color:5439456,transparent:!0,opacity:.78,side:me})),this.exitRing.rotation.x=-Math.PI/2,this.exitRing.position.set(0,.06,8.2),t.add(this.exitRing);const g=[[-7.2,4.2],[7.2,4.2],[0,-1.6]];for(const[_,y]of g){const x=new ot;x.position.set(_,0,y);const C=e(new T(new xt(.14,.24,1.5,8),V.ironDark));C.position.y=.75,x.add(C);const E=Y(5004907,{roughness:.35}),R=e(new T(new Re(.42,1),E));R.position.y=1.65,x.add(R);const I=new en(4390866,3.8,11);I.position.y=1.9,I.visible=!1,x.add(I),t.add(x),this.lanterns.push({group:x,orb:R,orbMat:E,light:I,x:_,z:y,lit:!1})}const v=vc();v.root.scale.setScalar(2.2),v.root.position.set(0,.3,1.8);const m=new T(new Re(.24,0),Y(16744693,{emissive:16727016,emissiveIntensity:1.2}));m.position.set(0,1.55,0),v.body.add(m);const p=new T(new cn(1.25,1.45,24),new pe({color:5436159,transparent:!0,opacity:.65,side:me}));p.rotation.x=-Math.PI/2,p.position.y=.15,v.root.add(p),t.add(v.root),this.queenBoss={...v,shockRing:p,localX:0,localZ:1.8,hp:180,maxHp:180,alive:!0,attackCd:0,hitFlash:0,knockVx:0,knockVz:0},this.bossChest=po(!0,4390866),this.bossChest.root.scale.setScalar(1.38),this.bossChest.root.position.set(0,0,-7.2),t.add(this.bossChest.root)}getSpawnWorldPos(){return new A(ue.x,ue.y,ue.z+6.4)}getExitWorldPos(){return this.entrancePos.clone().add(new A(0,0,1.2))}resolveMovement(t,e){const n=zt.clamp(t-ue.x,-9.8,9.8),i=this.gateOpened?-8.8:this.gateZ+.95,o=zt.clamp(e-ue.z,i,this.halfD);return{x:ue.x+n,y:ue.y,z:ue.z+o}}lightLantern(t,e){if(t.lit)return;t.lit=!0,t.orbMat.color.setHex(5439456),t.orbMat.emissive.setHex(2287296),t.orbMat.emissiveIntensity=1.4,t.light.visible=!0,this.audio.playBuild(),this.particles.spawnBurst(new A(ue.x+t.x,ue.y+1.8,ue.z+t.z),{count:16,color:5439456,shape:"star",speed:4.8,upSpeed:5.8,emissive:!0});const n=this.lanterns.filter(i=>i.lit).length;n>=this.lanterns.length&&!this.solved.lanterns?(this.solved.lanterns=!0,this.audio.playTreasureFanfare(),e==null||e("🏮 机关解开：3 盏幽灵鬼火灯笼已全部点亮！"),this.checkUnlockGate(e)):e==null||e(`🏮 已点亮 ${n}/3 盏幽灵鬼火灯笼！`)}handleMelee(t,e,n,i,o,r,a){var u,d;const l=t.x-ue.x,c=t.z-ue.z;for(const f of this.lanterns)!f.lit&&Math.hypot(f.x-l,f.z-c)<2.2&&this.lightLantern(f,o);const h=this.queenBoss;if(h.alive&&Math.hypot(h.localX-l,h.localZ-c)<2.75){h.hp=Math.max(0,h.hp-e),h.hitFlash=.22,h.knockVx=n.x*5.6,h.knockVz=n.z*5.6,this.audio.playHitEnemy(),a==null||a(.32,.14);const f=new A(ue.x+h.localX,ue.y+2.2,ue.z+h.localZ);r==null||r(f,`-${e}!`,"#52ffe0"),(d=(u=this.particles).spawnHitImpact)==null||d.call(u,f,{color:5439456,isCrit:e>=35}),h.hp<=0&&(h.alive=!1,h.root.visible=!1,this.solved.queenBoss=!0,i.addItem("gold",55),i.addItem("potion",2),this.audio.playTreasureFanfare(),a==null||a(.65,.28),o==null||o("🪼 击败【幽灵水母女皇】！获得 🪙55金币 + 🧪2荧光药水！"),this.checkUnlockGate(o))}}checkUnlockGate(t){!this.gateOpened&&this.solved.lanterns&&this.solved.queenBoss&&(this.gateOpened=!0,this.audio.playTreasureFanfare(),this.particles.spawnBurst(new A(ue.x,ue.y+1.5,ue.z+this.gateZ),{count:28,color:5439456,shape:"star",speed:6.5,upSpeed:7.5,emissive:!0}),t==null||t("👻 沉船船长室木闸门已开启！快去开启幽灵秘宝大箱！",4800))}detectInteract(t){const e=t.x-ue.x,n=t.z-ue.z;if(Math.hypot(e-this.exitLocalPos.x,n-this.exitLocalPos.z)<2.3)return{type:"exitGhostDungeon",label:"[E] 离开沉船，返回「迷雾幽灵岛」"};if(this.gateOpened&&!this.chestOpened&&Math.hypot(e,n+7.2)<2.8)return{type:"openGhostChest",label:"[E] 开启「幽灵船长秘宝大箱」"};for(const i of this.lanterns)if(!i.lit&&Math.hypot(e-i.x,n-i.z)<2.4)return{type:"lightGhostLantern",lantern:i,label:"[E] 点亮幽灵鬼火灯笼"};return null}openChest(t,e,n){this.chestOpened||(this.chestOpened=!0,t.hasGhostEmblem=!0,t.clearedGhostDungeon=!0,t.unlockedHulls.add("ghost"),t.unlockedSails.add("ghost"),t.addItem("gold",220),t.addItem("potion",3),t.addItem("bomb",4),t.saveToLocal(),e==null||e(),this.audio.playTreasureFanfare(),this.particles.spawnBurst(new A(ue.x,ue.y+1.6,ue.z-7.2),{count:40,color:5439456,shape:"star",speed:8,upSpeed:10,scale:1.7,life:1.45,emissive:!0}),n==null||n("👻 获得【幽灵风帆徽章】(移速+22% 翻滚冷却减半) + 免费解锁【幽灵荧光船皮肤】+ 🪙220金币！",6400))}update(t,e,n,i,o){if(!this.inDungeon)return;this.exitRing.rotation.z=e*1.4,this.gateOpened&&this.gateAnim<1&&(this.gateAnim=Math.min(1,this.gateAnim+t*1.2),this.gateGroup.position.y=-this.gateAnim*2.95),this.chestOpened&&this.chestAnim<1&&(this.chestAnim=Math.min(1,this.chestAnim+t*3.2),this.bossChest.lidPivot.rotation.x=-this.chestAnim*1.75),this.bossChest.beacon&&(this.bossChest.beacon.visible=!this.chestOpened,this.bossChest.beacon.rotation.y=e*2.5);for(const a of this.lanterns)a.lit&&(a.orb.rotation.y=e*3,a.orb.position.y=1.65+Math.sin(e*4+a.x)*.1);const r=this.queenBoss;if(r.alive){r.attackCd=Math.max(0,r.attackCd-t),r.shockRing.rotation.z=e*2.6;const a=1+Math.sin(e*6)*.14;if(r.shockRing.scale.setScalar(a),r.hitFlash>0){r.hitFlash=Math.max(0,r.hitFlash-t);const u=1+Math.sin(r.hitFlash*28)*.15;r.body.scale.set(u,2-u,u)}else r.body.scale.setScalar(1);Math.hypot(r.knockVx,r.knockVz)>.2&&(r.localX=zt.clamp(r.localX+r.knockVx*t,-8.2,8.2),r.localZ=zt.clamp(r.localZ+r.knockVz*t,this.gateZ+1.6,6.8),r.knockVx*=Math.pow(.06,t),r.knockVz*=Math.pow(.06,t));const l=n.x-ue.x,c=n.z-ue.z,h=Math.hypot(l-r.localX,c-r.localZ);if(h<13){const u=(l-r.localX)/Math.max(.01,h),d=(c-r.localZ)/Math.max(.01,h);r.root.rotation.y=Math.atan2(u,d),h>2.35?(r.localX=zt.clamp(r.localX+u*3.3*t,-8.2,8.2),r.localZ=zt.clamp(r.localZ+d*3.3*t,this.gateZ+1.6,6.8)):r.attackCd<=0&&i<=0&&(r.attackCd=1.25,o==null||o(17,"⚡ 被幽灵水母女皇的荧光电环击中！"))}r.root.position.set(r.localX,.35+Math.sin(e*3.8)*.28,r.localZ)}}getHudProgress(){return this.inDungeon?{title:"👻 幽灵沉船地牢",items:[{label:`🏮 幽灵灯笼 (${this.lanterns.filter(e=>e.lit).length}/3)`,done:this.solved.lanterns},{label:"🪼 水母女皇 Boss",done:this.solved.queenBoss},{label:"🚪 船长室宝库",done:this.gateOpened}]}:null}}class tg{constructor(){this.maxHp=100,this.hp=100,this.maxEnergy=100,this.energy=100,this.shipTier=1,this.shipMaxHp=os[0].maxHp,this.shipHp=this.shipMaxHp,this.swordLevel=1,this.hasKrakenCrown=!1,this.hasFlameCannon=!1,this.hasGhostEmblem=!1,this.clearedHomeDungeon=!1,this.clearedVolcanoDungeon=!1,this.clearedGhostDungeon=!1,this.sunkEnemyShips=0,this.claimedAchievements=new Set,this.crew={cat_helm:!1,dog_gunner:!1,frog_mate:!1},this.shipCustom={hull:"classic",sail:"skull",figurehead:"none"},this.unlockedHulls=new Set(["classic"]),this.unlockedSails=new Set(["skull"]),this.unlockedFigureheads=new Set(["none"]),this.activeTool="sword",this.inv={wood:3,stone:1,iron:0,coconut:2,fish:1,cookedFish:1,potion:0,bomb:2,gold:20},this.gems={gem_emerald:!1,gem_ruby:!1,gem_sapphire:!1},this.gemsPlaced={gem_emerald:!1,gem_ruby:!1,gem_sapphire:!1},this.victoryAchieved=!1,this.built={shelter:!1,workbench:!1,fishrack:!1,turret:!1},this.completedOnce=new Set,this.fishRackTimer=0,this.starveTimer=0,this.autoSaveTimer=0}saveToLocal(){try{const t={hp:this.hp,energy:this.energy,shipTier:this.shipTier,shipHp:this.shipHp,swordLevel:this.swordLevel,hasKrakenCrown:this.hasKrakenCrown,hasFlameCannon:this.hasFlameCannon,hasGhostEmblem:this.hasGhostEmblem,clearedHomeDungeon:this.clearedHomeDungeon,clearedVolcanoDungeon:this.clearedVolcanoDungeon,clearedGhostDungeon:this.clearedGhostDungeon,sunkEnemyShips:this.sunkEnemyShips,claimedAchievements:Array.from(this.claimedAchievements),crew:this.crew,shipCustom:this.shipCustom,unlockedHulls:Array.from(this.unlockedHulls),unlockedSails:Array.from(this.unlockedSails),unlockedFigureheads:Array.from(this.unlockedFigureheads),inv:this.inv,gems:this.gems,gemsPlaced:this.gemsPlaced,victoryAchieved:this.victoryAchieved,built:this.built,completedOnce:Array.from(this.completedOnce)};return localStorage.setItem("pocket_pirates_save_v1",JSON.stringify(t)),!0}catch{return!1}}loadFromLocal(){var t;try{const e=localStorage.getItem("pocket_pirates_save_v1");if(!e)return!1;const n=JSON.parse(e);return!n||!n.inv?!1:(this.hp=n.hp??100,this.energy=n.energy??100,this.shipTier=n.shipTier??1,this.shipMaxHp=((t=os[this.shipTier-1])==null?void 0:t.maxHp)??100,this.shipHp=n.shipHp??this.shipMaxHp,this.swordLevel=n.swordLevel??1,this.hasKrakenCrown=!!n.hasKrakenCrown,this.hasFlameCannon=!!n.hasFlameCannon,this.hasGhostEmblem=!!n.hasGhostEmblem,this.clearedHomeDungeon=!!n.clearedHomeDungeon,this.clearedVolcanoDungeon=!!n.clearedVolcanoDungeon,this.clearedGhostDungeon=!!n.clearedGhostDungeon,this.sunkEnemyShips=n.sunkEnemyShips??0,this.claimedAchievements=new Set(n.claimedAchievements||[]),n.crew&&(this.crew={...this.crew,...n.crew}),n.shipCustom&&(this.shipCustom={...this.shipCustom,...n.shipCustom}),n.unlockedHulls&&(this.unlockedHulls=new Set(["classic",...n.unlockedHulls])),n.unlockedSails&&(this.unlockedSails=new Set(["skull",...n.unlockedSails])),n.unlockedFigureheads&&(this.unlockedFigureheads=new Set(["none",...n.unlockedFigureheads])),this.inv={...this.inv,...n.inv},this.gems={...this.gems,...n.gems},this.gemsPlaced={...this.gemsPlaced,...n.gemsPlaced},this.victoryAchieved=!!n.victoryAchieved,this.built={...this.built,...n.built},this.completedOnce=new Set(n.completedOnce||[]),!0)}catch{return!1}}clearSave(){try{localStorage.removeItem("pocket_pirates_save_v1")}catch{}}getAchievements(){return[{id:"ach_camp",icon:"⛺",title:"营地建筑师",desc:"在漂流海滩岛建造庇护所或木匠工作台",done:this.built.shelter||this.built.workbench,rewardGold:25},{id:"ach_home_dg",icon:"🏛️",title:"地下寻宝者",desc:"通关主岛「海盗王微缩地牢」并夺得黄金海盗王之刃",done:this.clearedHomeDungeon||this.swordLevel>=3,rewardGold:40},{id:"ach_volcano_dg",icon:"🌋",title:"熔岩征服者",desc:"通关火山岛「熔岩神殿地牢」解锁烈焰火炮",done:this.clearedVolcanoDungeon||this.hasFlameCannon,rewardGold:50},{id:"ach_ghost_dg",icon:"👻",title:"幽灵沉船探险家",desc:"通关迷雾岛「幽灵沉船地牢」夺得幽灵风帆徽章",done:this.clearedGhostDungeon||this.hasGhostEmblem,rewardGold:60},{id:"ach_crew",icon:"🐾",title:"萌宠海盗团",desc:"在船员招募面板招募至少 1 位动物海盗船员",done:Object.values(this.crew).some(Boolean),rewardGold:30},{id:"ach_ship_hunter",icon:"🏴‍☠️",title:"海战猎手",desc:"在海战中击沉至少 1 艘敌对骷髅海盗巡逻船",done:this.sunkEnemyShips>=1,rewardGold:35},{id:"ach_kraken",icon:"🐙",title:"深海屠龙者",desc:"击败东南漩涡海域的「迷你克拉肯 Boss」",done:this.hasKrakenCrown,rewardGold:60},{id:"ach_king",icon:"👑",title:"群岛海盗王",desc:"集齐 3 颗远古海盗宝石并在石像图腾完全觉醒",done:this.victoryAchieved,rewardGold:100}]}claimAchievement(t){const e=this.getAchievements().find(n=>n.id===t);return!e||!e.done||this.claimedAchievements.has(t)?0:(this.claimedAchievements.add(t),this.addItem("gold",e.rewardGold),this.saveToLocal(),e.rewardGold)}recruitCrew(t){const e=dc.find(n=>n.id===t);return e?this.crew[t]?{ok:!1,msg:"已在船上"}:this.canAfford(e.cost)?(this.spend(e.cost),this.crew[t]=!0,this.saveToLocal(),{ok:!0,msg:`${e.icon} ${e.name} 已登船加入你的海盗团！`}):{ok:!1,msg:"材料/金币不足"}:{ok:!1,msg:"未知船员"}}selectShipCustom(t,e){const n=fc[t],i=n==null?void 0:n.find(c=>c.id===e);if(!i)return{ok:!1,msg:"未知样式"};const o={hulls:this.unlockedHulls,sails:this.unlockedSails,figureheads:this.unlockedFigureheads},r={hulls:"hull",sails:"sail",figureheads:"figurehead"},a=o[t],l=r[t];if(!a.has(e))if(i.freeWithGhostDungeon&&this.clearedGhostDungeon)a.add(e);else{if((this.inv.gold||0)<i.price)return{ok:!1,msg:"金币不足"};this.inv.gold-=i.price,a.add(e)}return this.shipCustom[l]=e,this.saveToLocal(),{ok:!0,msg:`🎨 已换装：${i.name}！`}}getShipSpec(){return os[this.shipTier-1]}addItem(t,e=1){this.inv[t]===void 0&&(this.inv[t]=0),this.inv[t]+=e}canAfford(t){for(const[e,n]of Object.entries(t))if((this.inv[e]||0)<n)return!1;return!0}spend(t){if(!this.canAfford(t))return!1;for(const[e,n]of Object.entries(t))this.inv[e]-=n;return!0}canCraftRecipe(t){return t.once&&this.completedOnce.has(t.id)?{ok:!1,reason:"已完成"}:t.requiresBuilding&&!this.built[t.requiresBuilding]?{ok:!1,reason:"需先建工作台"}:t.requiresShipTier&&this.shipTier<t.requiresShipTier?{ok:!1,reason:`需先升级 T${t.requiresShipTier} 船`}:t.action==="repairShip"&&this.shipHp>=this.shipMaxHp?{ok:!1,reason:"船体已满耐久"}:this.canAfford(t.cost)?{ok:!0,reason:""}:{ok:!1,reason:"材料不足"}}craft(t,e){var o,r,a,l,c;const n=uc.find(h=>h.id===t);if(!n)return{ok:!1,msg:"未知配方"};const i=this.canCraftRecipe(n);if(!i.ok)return{ok:!1,msg:i.reason};if(this.spend(n.cost),n.once&&this.completedOnce.add(n.id),n.result)for(const[h,u]of Object.entries(n.result))this.addItem(h,u);return n.building&&(this.built[n.building]=!0,(o=e==null?void 0:e.onBuild)==null||o.call(e,n.building)),n.action==="repairShip"?(this.shipHp=Math.min(this.shipMaxHp,this.shipHp+60),(r=e==null?void 0:e.onToast)==null||r.call(e,"🔨 船体已修复 +60 耐久！")):n.action==="upgradeSword"?(this.swordLevel=2,(a=e==null?void 0:e.onUpgradeSword)==null||a.call(e)):n.action==="upgradeShip2"?(this.shipTier=2,this.shipMaxHp=os[1].maxHp,this.shipHp=this.shipMaxHp,(l=e==null?void 0:e.onUpgradeShip)==null||l.call(e,2)):n.action==="upgradeShip3"&&(this.shipTier=3,this.shipMaxHp=os[2].maxHp,this.shipHp=this.shipMaxHp,(c=e==null?void 0:e.onUpgradeShip)==null||c.call(e,3)),{ok:!0,msg:`成功制作：${n.name}！`}}consumeFood(t,e){return this.hp<50&&this.inv.potion>0?(this.inv.potion--,this.hp=this.maxHp,this.energy=Math.min(this.maxEnergy,this.energy+30),t.playEat(),e("🧪 喝下荧光海蓝药水，生命回满！"),!0):this.inv.cookedFish>0&&(this.hp<this.maxHp||this.energy<85)?(this.inv.cookedFish--,this.hp=Math.min(this.maxHp,this.hp+40),this.energy=Math.min(this.maxEnergy,this.energy+45),t.playEat(),e("🍢 吃下香喷喷的炭烤海鱼串！+40 生命 +45 活力"),!0):this.inv.coconut>0&&(this.energy<this.maxEnergy||this.hp<this.maxHp)?(this.inv.coconut--,this.hp=Math.min(this.maxHp,this.hp+15),this.energy=Math.min(this.maxEnergy,this.energy+28),t.playEat(),e("🥥 喝下冰爽青椰子汁！+15 生命 +28 活力"),!0):this.inv.potion>0&&this.hp<this.maxHp?(this.inv.potion--,this.hp=this.maxHp,this.energy=Math.min(this.maxEnergy,this.energy+30),t.playEat(),e("🧪 喝下荧光药水，活力满满！"),!0):(e("背包里暂无可食用的烤鱼/椰子，去砍椰子树或钓鱼吧！"),!1)}takeDamage(t){return this.hp=Math.max(0,this.hp-t),this.hp<=0}damageShip(t){return this.shipHp=Math.max(0,this.shipHp-t),this.shipHp<=0}restAtShelter(){this.hp=this.maxHp,this.energy=Math.min(this.maxEnergy,this.energy+35)}getGemCount(){return Object.values(this.gems).filter(Boolean).length}getPlacedGemCount(){return Object.values(this.gemsPlaced).filter(Boolean).length}update(t,e,n){const i=e?.55:.2;this.energy=Math.max(0,this.energy-i*t),this.energy>65&&this.hp<this.maxHp?this.hp=Math.min(this.maxHp,this.hp+.9*t):this.energy<=0&&(this.starveTimer+=t,this.starveTimer>=4&&(this.starveTimer=0,this.hp=Math.max(10,this.hp-3),n("🥥 肚子咕咕叫啦！按 [4] 吃烤鱼或喝椰子汁补充活力"))),this.built.fishrack&&(this.fishRackTimer+=t,this.fishRackTimer>=28&&(this.fishRackTimer=0,this.addItem("cookedFish",1),n("🎣 营地晾鱼架为你晒好了一串炭烤海鱼！"))),this.crew.frog_mate&&(this.shipHp<this.shipMaxHp&&(this.shipHp=Math.min(this.shipMaxHp,this.shipHp+1.8*t)),this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+.6*t))),this.autoSaveTimer+=t,this.autoSaveTimer>=10&&(this.autoSaveTimer=0,this.saveToLocal())}}const Ml=new pe({color:16777215});function Ys(s,t=85){if(!s)return;const e=[];s.traverse(n=>{n.isMesh&&n.material&&n.material!==Ml&&(e.push({mesh:n,mat:n.material}),n.material=Ml)}),setTimeout(()=>{for(const n of e)n.mesh&&(n.mesh.material=n.mat)},t)}class eg{constructor(t,e,n,i,o,r,a,l,c,h,u,d,f,g,v,m){this.scene=t,this.world=e,this.player=n,this.ship=i,this.survival=o,this.particles=r,this.audio=a,this.ui=l,this.kraken=c,this.dungeon=h,this.enemyShips=u,this.volcanoDungeon=d,this.ghostDungeon=f,this.juice=g||{shake:()=>{},hitStop:()=>{},slowMo:()=>{},fovKick:()=>{}},this.onScreenShake=(p,_,y)=>this.juice.shake(p,_,y),this.slashTrail=v,this.camera=m,this.transitioning=!1,this.touchMove={x:0,y:0},this.raycaster=new bu,this.mouseNdc=new gt,this.mouseLeftDown=!1,this.lastMouseClientX=window.innerWidth/2,this.lastMouseClientY=window.innerHeight/2,this._bladeBaseWorld=new A,this._bladeTipWorld=new A,this.mode="walk",this.playerPos=new A(7.5,.5,13.5),this.playerRotY=0,this.player.root.position.copy(this.playerPos),this.shipPos=e.dockWorldPos.clone(),this.shipRotY=.5,this.shipSpeed=0,this.ship.root.position.copy(this.shipPos),this.ship.root.rotation.y=this.shipRotY,this.keys={},this.walkCycle=0,this.curVx=0,this.curVz=0,this.runBlend=0,this.turnLean=0,this.shiftHoldTime=0,this.isSprinting=!1,this.stepDustTimer=0,this.footstepPhase=0,this.cameraYaw=0,this.cameraZoom=1,this.isRightDragging=!1,this.lastMouseX=0,this.velY=0,this.isGrounded=!0,this.jumpCount=0,this.landSquash=0,this.jumpStretch=0,this.melee={active:!1,step:1,elapsed:0,windup:.065,activeDur:.11,recover:.095,didHit:!1,trailStarted:!1,lungeVel:0,isHeavy:!1,isAir:!1,startRotY:0},this.nextComboStep=1,this.comboWindowTimer=0,this.attackBuffered=!1,this.hitComboCount=0,this.hitComboExpire=0,this.attackTimer=0,this.attackCd=0,this.rollTimer=0,this.rollCd=0,this.rollDir=new A,this.invulnTimer=0,this.cannonCd=0,this.wakeTimer=0,this.cannonballs=[],this.cannonBallGeo=new pt(.24,10,8),this.bombs=[],this.bombCd=0,this.fishingState={active:!1,phase:"wait",timer:0,biteWindow:0},this.bobber=this.createFishingBobber(),this.bobber.visible=!1,this.scene.add(this.bobber),this.currentInteract=null,this.currentIslandName="漂流海滩岛",this.bindInput()}createFishingBobber(){const t=new ot,e=new T(new pt(.2,10,8,0,Math.PI*2,0,Math.PI*.5),V.redCloth),n=new T(new pt(.2,10,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),V.eyeWhite),i=new T(new cn(.28,.38,16),new pe({color:16777215,transparent:!0,opacity:.75,side:me}));return i.rotation.x=-Math.PI/2,t.add(e,n,i),t.userData={ring:i},t}bindInput(){window.addEventListener("keydown",t=>{const e=t.code;if(this.keys[e]=!0,this.ui.isModalOpen()){(e==="Escape"||e==="KeyB"||e==="KeyJ"||e==="KeyU")&&this.ui.closeAllModals();return}(e==="ArrowLeft"||e==="ArrowRight"||e==="ArrowUp"||e==="ArrowDown")&&t.preventDefault(),e==="Space"?(t.preventDefault(),this.mode==="walk"?this.triggerJump():this.triggerPrimaryAction()):e==="KeyE"?this.triggerInteract():e==="KeyF"||e==="KeyK"?this.triggerPrimaryAction():e==="KeyC"?this.triggerRoll():e==="ShiftLeft"||e==="ShiftRight"?t.repeat||(this.shiftHoldTime=0):e==="Digit1"?this.selectTool("sword"):e==="Digit2"?this.selectTool("pickaxe"):e==="Digit3"?this.selectTool("rod"):e==="Digit4"?this.survival.consumeFood(this.audio,n=>this.ui.showToast(n)):e==="Digit5"?this.throwBomb():e==="KeyB"?this.ui.toggleBuildModal():e==="KeyJ"?this.ui.toggleJournalModal():e==="KeyU"&&this.ui.toggleCrewModal()}),window.addEventListener("keyup",t=>{const e=t.code;(e==="ShiftLeft"||e==="ShiftRight")&&this.shiftHoldTime<.2&&this.mode==="walk"&&this.triggerRoll(),this.keys[e]=!1}),window.addEventListener("contextmenu",t=>{t.target.tagName==="CANVAS"&&t.preventDefault()}),window.addEventListener("pointerdown",t=>{if(t.target.tagName==="CANVAS"&&t.pointerType==="mouse"){if(t.button===2){this.isRightDragging=!0,this.lastMouseX=t.clientX;return}t.button===0&&(this.ui.isModalOpen()||!this.ui.gameStarted||(this.mouseLeftDown=!0,this.lastMouseClientX=t.clientX,this.lastMouseClientY=t.clientY,this.aimTowardMouse(t.clientX,t.clientY),this.triggerPrimaryAction()))}}),window.addEventListener("pointermove",t=>{if(t.pointerType==="mouse"&&(this.lastMouseClientX=t.clientX,this.lastMouseClientY=t.clientY),!this.isRightDragging)return;const e=t.clientX-this.lastMouseX;this.lastMouseX=t.clientX,this.cameraYaw-=e*.007}),window.addEventListener("pointerup",t=>{t.button===0&&(this.mouseLeftDown=!1),t.button===2&&(this.isRightDragging=!1)}),window.addEventListener("blur",()=>{this.mouseLeftDown=!1,this.isRightDragging=!1}),window.addEventListener("wheel",t=>{t.target.tagName!=="CANVAS"||this.ui.isModalOpen()||(this.cameraZoom=zt.clamp(this.cameraZoom+t.deltaY*5e-4,.72,1.38))},{passive:!0})}aimTowardMouse(t,e){if(!this.camera||this.mode!=="walk")return;this.mouseNdc.x=t/window.innerWidth*2-1,this.mouseNdc.y=-(e/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.mouseNdc,this.camera);const n=new qn(new A(0,1,0),-this.playerPos.y),i=new A;if(this.raycaster.ray.intersectPlane(n,i)){const o=i.x-this.playerPos.x,r=i.z-this.playerPos.z;Math.hypot(o,r)>.35&&(this.playerRotY=Math.atan2(o,r))}}selectTool(t){this.mode==="fishing"&&this.cancelFishing(),this.survival.activeTool=t,this.player.setTool(t),this.ui.highlightTool(t)}triggerJump(){if(!(this.mode!=="walk"||this.transitioning)&&(this.isGrounded||this.jumpCount<2)){const t=!this.isGrounded&&this.jumpCount===1;this.velY=t?9.6:11.4,this.isGrounded=!1,this.jumpCount++,this.jumpStretch=1,this.landSquash=0,this.audio.playJump(),this.particles.spawnBurst(this.playerPos.clone(),{count:t?10:7,color:t?16774594:16245672,shape:t?"star":"sphere",speed:3,upSpeed:2,scale:.95,life:.42,emissive:t})}}triggerRoll(){this.mode!=="walk"||this.rollCd>0||this.rollTimer>0||(this.rollTimer=.3,this.rollCd=this.survival.hasGhostEmblem?.38:.75,this.invulnTimer=.38,this.rollDir.set(Math.sin(this.playerRotY),0,Math.cos(this.playerRotY)).normalize(),this.audio.playSlash(),this.particles.spawnBurst(this.playerPos,{count:7,color:16245672,speed:2.5,upSpeed:2.2,scale:.9,life:.4}))}triggerPrimaryAction(){if(this.mode==="fishing"){this.pullFishingRod();return}if(this.mode==="sail"){this.fireCannons();return}if(this.survival.activeTool==="rod"){this.tryStartFishing();return}this.performMeleeAction()}performMeleeAction(){if(this.rollTimer>0)return;if(this.melee.active){this.melee.elapsed>=this.melee.windup+this.melee.activeDur*.35&&(this.attackBuffered=!0);return}const t=!this.isGrounded,e=t?4:this.nextComboStep,n=e===3||e===4;this.melee={active:!0,step:e,elapsed:0,windup:e===3?.095:e===4?.06:e===2?.055:.065,activeDur:e===3?.165:e===4?.125:.11,recover:e===3?.14:.09,didHit:!1,trailStarted:!1,lungeVel:e===3?11.5:e===4?6.5:7.8,isHeavy:n,isAir:t,startRotY:this.playerRotY},this.nextComboStep=t?1:e%3+1,this.comboWindowTimer=.95,this.attackBuffered=!1,this.audio.playSlash(e,n)}executeMeleeHitCheck(){var f,g,v,m,p,_,y;const t=this.melee,e=new A(Math.sin(this.playerRotY),0,Math.cos(this.playerRotY)),n=t.step===3?.6:1.5,i=t.step===3?2.85:2.15,o=this.playerPos.clone().addScaledVector(e,n),r=this.survival.swordLevel>=3?38:this.survival.swordLevel===2?26:14,a=t.step===3?1.55:t.step===4?1.45:t.step===2?1.12:1,l=Math.round((r+(this.survival.hasKrakenCrown?10:0))*a),c=t.isHeavy;t.step===4?this.ui.spawnFloatText(this.playerPos.clone().add(new A(0,2.35,0)),"⚡ 跳劈重斩!","#70f3ff",!0):t.step===3&&this.ui.spawnFloatText(this.playerPos.clone().add(new A(0,2.35,0)),"🌀 旋风终结斩!","#ffe047",!0);const h=(x,C,E=!1)=>{var R;this.hitComboCount++,this.hitComboExpire=2.6,this.ui.updateCombo(this.hitComboCount),(R=this.slashTrail)==null||R.spawnCrossFlash(x,C,c||E),this.particles.spawnHitImpact(x,{color:C,isCrit:c||E,dir:e}),this.juice.hitStop(E?.088:c?.068:.042),this.juice.shake(E?.58:c?.44:.24,E?.24:c?.18:.11,e),(c||E)&&this.juice.fovKick(E?-3.6:-2.4),E&&(this.juice.slowMo(.16,.35),this.audio.playKillConfirm())};if((f=this.dungeon)!=null&&f.inDungeon){this.dungeon.handleDungeonMelee(o,l,e,this.survival,(C,E)=>this.ui.showToast(C,E))&&h(o.clone().add(new A(0,1,0)),16770142,!1);return}if((g=this.volcanoDungeon)!=null&&g.inDungeon){const x=((v=this.volcanoDungeon.crabBoss)==null?void 0:v.hp)||0;this.volcanoDungeon.handleMelee(o,l,e,this.survival,(E,R)=>this.ui.showToast(E,R),(E,R,I)=>this.ui.spawnFloatText(E,R,I,c));const C=((m=this.volcanoDungeon.crabBoss)==null?void 0:m.hp)||0;C<x&&(Ys(this.volcanoDungeon.crabBoss.body,90),h(o.clone().add(new A(0,1.1,0)),16749622,C<=0));return}if((p=this.ghostDungeon)!=null&&p.inDungeon){const x=((_=this.ghostDungeon.queenBoss)==null?void 0:_.hp)||0;this.ghostDungeon.handleMelee(o,l,e,this.survival,(E,R)=>this.ui.showToast(E,R),(E,R,I)=>this.ui.spawnFloatText(E,R,I,c),(E,R)=>this.juice.shake(E,R,e));const C=((y=this.ghostDungeon.queenBoss)==null?void 0:y.hp)||0;C<x&&(Ys(this.ghostDungeon.queenBoss.body,90),h(o.clone().add(new A(0,1.2,0)),5439456,C<=0));return}let u=!1;for(const x of this.world.enemies){if(!x.alive)continue;if(Math.hypot(x.x-o.x,x.z-o.z)<i){const E=new A(x.x-this.playerPos.x,0,x.z-this.playerPos.z).normalize(),R=this.damageEnemy(x,l,E,c,t.step===3?1.65:1);h(new A(x.x,x.y+1.1,x.z),16770155,R),u=!0}}const d=this.survival.swordLevel===2?2:this.survival.swordLevel>=3?3:1;for(const x of this.world.resourceNodes){if(x.depleted)continue;if(Math.hypot(x.x-o.x,x.z-o.z)<x.radius+(t.step===3?1.85:1.45)){x.hitShake=1,Ys(x.mesh,65);const E=x.type==="stone"||x.type==="iron",R=(E&&this.survival.activeTool==="pickaxe"?2:d)+(t.step===3?1:0);x.hp-=R;const I=new A(x.x,x.y+1.2,x.z),S=x.hp<=0;if(E?(this.audio.playMineRock(),this.particles.spawnBurst(I,{count:S?16:11,color:x.type==="iron"?9426687:11581632,shape:"box",speed:5.2,upSpeed:6}),h(I,x.type==="iron"?9426687:14213352,S)):(this.audio.playChopWood(),this.particles.spawnBurst(I,{count:S?16:11,color:14258764,shape:"box",speed:4.8,upSpeed:6}),h(I,16769152,S)),S&&this.harvestNodeComplete(x),u=!0,t.step!==3)break}}if(!u){for(const x of this.world.chests)if(!x.opened&&Math.hypot(x.x-o.x,x.z-o.z)<1.85){this.openChest(x);break}}}updateMeleeState(t){var i,o,r,a,l,c;if(this.comboWindowTimer>0&&(this.comboWindowTimer-=t,this.comboWindowTimer<=0&&!this.melee.active&&(this.nextComboStep=1)),this.hitComboExpire>0&&(this.hitComboExpire-=t,this.hitComboExpire<=0&&(this.hitComboCount=0)),this.mouseLeftDown&&this.mode==="walk"&&!this.melee.active&&!this.ui.isModalOpen()&&this.survival.activeTool!=="rod"&&(this.aimTowardMouse(this.lastMouseClientX,this.lastMouseClientY),this.performMeleeAction()),!this.melee.active){this.player.toolMount&&this.player.toolMount.scale.lerp(new A(1,1,1),Math.min(1,t*16)),this.player.rightArm.rotation.z*=.8,this.player.slashMat.opacity=0;return}const e=this.melee;e.elapsed+=t;const n=e.windup+e.activeDur+e.recover;if(e.elapsed<e.windup){const h=e.elapsed/e.windup;e.step===1?(this.player.rightArm.rotation.set(-2.05*h,-.85*h,-.55*h),this.player.customModelMount.rotation.y=-.35*h):e.step===2?(this.player.rightArm.rotation.set(-1.35*h,1.05*h,.45*h),this.player.customModelMount.rotation.y=.42*h):e.step===3?(this.player.rightArm.rotation.set(-1.55*h,-1.25*h,-.75*h),this.player.customModelMount.rotation.y=-.65*h,this.player.customModelMount.rotation.x=-.15*h):(this.player.rightArm.rotation.set(-2.75*h,0,0),this.player.customModelMount.rotation.x=-.25*h)}else if(e.elapsed<e.windup+e.activeDur){const h=(e.elapsed-e.windup)/e.activeDur,u=1-Math.pow(1-h,3);if(e.trailStarted||(e.trailStarted=!0,(i=this.slashTrail)==null||i.beginStroke(this.survival.swordLevel,e.isHeavy)),h<.65){const d=e.lungeVel*(1-h)*t,f=this.playerPos.x+Math.sin(this.playerRotY)*d,g=this.playerPos.z+Math.cos(this.playerRotY)*d;((o=this.dungeon)!=null&&o.inDungeon||(r=this.volcanoDungeon)!=null&&r.inDungeon||(a=this.ghostDungeon)!=null&&a.inDungeon||this.world.getGroundHeight(f,g)>.16)&&(this.curVx=Math.sin(this.playerRotY)*e.lungeVel*.55,this.curVz=Math.cos(this.playerRotY)*e.lungeVel*.55)}if(this.player.toolMount){const d=e.isHeavy?1.38:1.2;this.player.toolMount.scale.set(1.08,d,1.08)}e.step===1?(this.player.rightArm.rotation.set(-2.05+u*3.1,-.85+u*2.1,-.55+u*1.15),this.player.customModelMount.rotation.y=-.35+u*.85):e.step===2?(this.player.rightArm.rotation.set(-1.35+Math.sin(u*Math.PI)*.45,1.05-u*2.45,.45-u*.95),this.player.customModelMount.rotation.y=.42-u*1.02):e.step===3?(this.player.rightArm.rotation.set(-1.45,-.3,-1.25),this.player.customModelMount.rotation.y=-.65+u*(Math.PI*2+.65),this.player.customModelMount.rotation.x=.18):(this.player.rightArm.rotation.set(-2.75+u*3.85,0,0),this.player.customModelMount.rotation.x=-.25+u*.58),this.player.root.updateMatrixWorld(!0),this.player.bladeBase&&this.player.bladeTip&&this.slashTrail&&(this.player.bladeBase.getWorldPosition(this._bladeBaseWorld),this.player.bladeTip.getWorldPosition(this._bladeTipWorld),this.slashTrail.addSample(this._bladeBaseWorld,this._bladeTipWorld)),!e.didHit&&h>=.34&&(e.didHit=!0,this.executeMeleeHitCheck())}else if(e.elapsed<n){e.trailStarted&&(e.trailStarted=!1,(l=this.slashTrail)==null||l.endStroke());const h=(e.elapsed-e.windup-e.activeDur)/e.recover;this.player.rightArm.rotation.x*=1-h*.25,this.player.rightArm.rotation.y*=1-h*.25,this.player.rightArm.rotation.z*=1-h*.25,this.player.customModelMount.rotation.y*=1-h*.3,this.player.toolMount&&this.player.toolMount.scale.lerp(new A(1,1,1),.35)}else e.active=!1,(c=this.slashTrail)==null||c.endStroke(),this.player.customModelMount.rotation.y=0,this.player.rightArm.rotation.set(0,0,0),this.attackBuffered&&this.mode==="walk"&&(this.attackBuffered=!1,this.performMeleeAction())}harvestNodeComplete(t){t.depleted=!0,t.mesh.visible=!1,t.respawnTimer=42;const e=this.survival.crew.frog_mate&&Math.random()<.35,n=e?2:1,i=new A(t.x,t.y+1.2,t.z);if(e&&this.ui.spawnFloatText(i.clone().add(new A(0,.8,0)),"🐸 双倍暴击!","#52ff8a"),t.type==="palm"){this.survival.addItem("wood",2*n);const o=Math.random()<.72;o&&this.survival.addItem("coconut",1*n),this.audio.playPickup(),this.ui.showToast(o?`🪵 获得 原木 ×${2*n}、🥥 青椰子 ×${n}`:`🪵 获得 原木 ×${2*n}`),this.particles.spawnBurst(i,{count:14,color:7133512,shape:"sphere",speed:4.5,upSpeed:6})}else t.type==="volcano_tree"||t.type==="mist_tree"?(this.survival.addItem("wood",3*n),this.audio.playPickup(),this.ui.showToast(`🪵 获得 珍稀原木 ×${3*n}`)):t.type==="stone"?(this.survival.addItem("stone",2*n),this.audio.playPickup(),this.ui.showToast(`🪨 获得 圆石 ×${2*n}`)):t.type==="iron"&&(this.survival.addItem("iron",2*n),this.survival.addItem("stone",1*n),this.audio.playPickup(),this.ui.showToast(`⛏️ 获得 铁矿 ×${2*n}、🪨 圆石 ×${n}`),this.particles.spawnBurst(i,{count:14,color:9426687,shape:"star",speed:5,upSpeed:6,emissive:!0}))}damageEnemy(t,e,n,i=!1,o=1){if(t.hp-=e,t.hitFlash=.26,t.knockVx=n.x*8.2*o,t.knockVz=n.z*8.2*o,t.hitHop=i?.85:.45,Ys(t.body,i?110:85),this.audio.playHitEnemy(i),this.ui.spawnFloatText(new A(t.x,t.y+1.9,t.z),i?`-${e}💥`:`-${e}!`,i?"#ffea4d":"#fff5c4",i),t.hp<=0){t.alive=!1,t.root.visible=!1,t.respawnTimer=45;const r=t.type==="crab"?8:t.type==="skeleton"?14:12;return this.survival.addItem("gold",r),t.type==="crab"?(this.survival.addItem("coconut",1),this.ui.showToast(`🦀 击败椰子蟹！获得 🪙 金币 ×${r}、🥥 青椰子 ×1`)):t.type==="skeleton"?(this.survival.addItem("iron",1),this.ui.showToast(`💀 击败骷髅水手！获得 🪙 金币 ×${r}、⛏️ 铁矿 ×1`)):(this.survival.addItem("potion",1),this.ui.showToast(`🪼 击败荧光水母！获得 🪙 金币 ×${r}、🧪 荧光药水 ×1`)),this.audio.playPickup(),!0}return!1}openChest(t){if(t.opened)return;t.opened=!0,this.audio.playTreasureFanfare();const e=t.loot,n=[];e.gold&&(this.survival.addItem("gold",e.gold),n.push(`🪙 金币 ×${e.gold}`)),e.wood&&(this.survival.addItem("wood",e.wood),n.push(`🪵 原木 ×${e.wood}`)),e.iron&&(this.survival.addItem("iron",e.iron),n.push(`⛏️ 铁矿 ×${e.iron}`)),e.coconut&&(this.survival.addItem("coconut",e.coconut),n.push(`🥥 青椰子 ×${e.coconut}`)),e.potion&&(this.survival.addItem("potion",e.potion),n.push(`🧪 荧光药水 ×${e.potion}`)),e.gemId&&(this.survival.gems[e.gemId]=!0,n.push(`💎 传说宝石【${e.gemName}】！`)),this.particles.spawnBurst(new A(t.x,t.y+1,t.z),{count:24,color:e.gemColor||16767053,shape:"star",speed:5.5,upSpeed:8,scale:1.4,life:1.05,emissive:!0}),this.ui.showToast(`🎉 打开${e.label}：${n.join("、")}`,4200)}tryStartFishing(){const t=new A(Math.sin(this.playerRotY),0,Math.cos(this.playerRotY)),e=this.playerPos.clone().addScaledVector(t,3.8);if(this.world.getGroundHeight(e.x,e.z)>.12){this.ui.showToast("🎣 请面向大海浅滩或站在码头边再甩竿钓鱼！");return}this.mode="fishing",this.selectTool("rod"),this.fishingState={active:!0,phase:"wait",timer:1.8+Math.random()*2.2,biteWindow:0},this.bobber.position.set(e.x,.08,e.z),this.bobber.visible=!0,this.audio.playSplash(),this.particles.spawnBurst(this.bobber.position,{count:8,color:16056319,speed:2.2,upSpeed:3.2,emissive:!0}),this.ui.setFishingBanner("🎣 浮标漂浮中... 看到水花跳动时立刻按 [空格/点击] 拉竿！")}pullFishingRod(){if(this.fishingState.active){if(this.fishingState.phase==="bite"){this.audio.playTreasureFanfare();const t=Math.random()<.25;this.survival.addItem("fish",1),t?(this.survival.addItem("gold",15),this.ui.showToast("🐠 哇！钓到一条肥美海鱼，还附带一袋 🪙 15 金币！")):this.ui.showToast("🐠 成功钓起一条鲜活海鱼！去篝火旁按 [B] 烤成炭烤海鱼串吧"),this.particles.spawnWaterSplash(this.bobber.position)}else this.audio.playSplash(),this.ui.showToast("💦 拉竿太早啦，鱼儿还没咬钩呢！");this.cancelFishing()}}cancelFishing(){this.mode="walk",this.fishingState.active=!1,this.bobber.visible=!1,this.ui.setFishingBanner(null)}detectInteractable(){var r,a,l;if(this.transitioning){this.currentInteract=null;return}if((r=this.dungeon)!=null&&r.inDungeon){this.currentInteract=this.dungeon.detectDungeonInteract(this.playerPos);return}if((a=this.volcanoDungeon)!=null&&a.inDungeon){this.currentInteract=this.volcanoDungeon.detectInteract(this.playerPos);return}if((l=this.ghostDungeon)!=null&&l.inDungeon){this.currentInteract=this.ghostDungeon.detectInteract(this.playerPos);return}if(this.mode==="fishing"){this.currentInteract={type:"cancelFish",label:"[空格] 拉竿 / [E] 收竿"};return}if(this.mode==="sail"){const c=this.world.getIslandAt(this.shipPos.x,this.shipPos.z,6.2);c?this.currentInteract={type:"disembark",island:c,label:`[E] 靠岸登上「${c.name}」`}:this.currentInteract={type:"sailHint",label:"[WASD] 航行 · [空格/F] 发射黄铜火炮"};return}if(this.dungeon&&Math.hypot(this.playerPos.x-this.dungeon.entrancePos.x,this.playerPos.z-this.dungeon.entrancePos.z)<2.9){this.currentInteract={type:"enterDungeon",label:"[E] 进入「海盗王微缩地牢」"};return}if(this.volcanoDungeon&&Math.hypot(this.playerPos.x-this.volcanoDungeon.entrancePos.x,this.playerPos.z-this.volcanoDungeon.entrancePos.z)<2.9){this.currentInteract={type:"enterVolcanoDungeon",label:"[E] 进入「火山熔岩神殿地牢」"};return}if(this.ghostDungeon&&Math.hypot(this.playerPos.x-this.ghostDungeon.entrancePos.x,this.playerPos.z-this.ghostDungeon.entrancePos.z)<2.9){this.currentInteract={type:"enterGhostDungeon",label:"[E] 进入「迷雾幽灵沉船地牢」"};return}if(this.world.turtleNpc){const c=this.world.turtleNpc.root.position;if(Math.hypot(this.playerPos.x-c.x,this.playerPos.z-c.z)<2.9){this.currentInteract={type:"turtleShop",label:"[E] 与老海龟船匠对话 / 逛海盗商铺"};return}}if(Math.hypot(this.playerPos.x-this.shipPos.x,this.playerPos.z-this.shipPos.z)<6.5){this.currentInteract={type:"boardShip",label:`[E] 登上「${this.survival.getShipSpec().name}」扬帆出海`};return}for(const c of this.world.chests)if(!c.opened&&Math.hypot(this.playerPos.x-c.x,this.playerPos.z-c.z)<2.6){this.currentInteract={type:"chest",chest:c,label:`[E] 打开「${c.loot.label}」`};return}if(this.world.totemAltar){const c=this.world.totemAltar.root.position;if(Math.hypot(this.playerPos.x-c.x,this.playerPos.z-c.z)<3.4){const h=Object.keys(this.survival.gems).filter(u=>this.survival.gems[u]&&!this.survival.gemsPlaced[u]);if(h.length>0)this.currentInteract={type:"altar",unplaced:h,label:"[E] 将远古宝石镶嵌到石像图腾！"};else{const u=this.survival.getPlacedGemCount();this.currentInteract={type:"altarInfo",label:u>=3?"🏆 远古海盗图腾已完全觉醒！":`🗿 图腾祭坛：已镶嵌 ${u}/3 颗海盗宝石`}}return}}const e=this.world.buildings.shelter;if(e&&e.built&&Math.hypot(this.playerPos.x-e.pos.x,this.playerPos.z-e.pos.z)<2.8){this.currentInteract={type:"rest",label:"[E] 在棕榈庇护所休息至清晨（回满生命）"};return}if(this.world.campfire){const c=this.world.campfire.root.position;if(Math.hypot(this.playerPos.x-c.x,this.playerPos.z-c.z)<2.6){this.currentInteract={type:"openBuild",label:"[E] 在篝火旁烹饪烤鱼与建造营地"};return}}const n=this.world.buildings.workbench;if(n&&n.built&&Math.hypot(this.playerPos.x-n.pos.x,this.playerPos.z-n.pos.z)<2.6){this.currentInteract={type:"openBuild",label:"[E] 使用木匠工作台升级武器与战船"};return}const i=new A(Math.sin(this.playerRotY),0,Math.cos(this.playerRotY));if(this.world.getGroundHeight(this.playerPos.x+i.x*3.5,this.playerPos.z+i.z*3.5)<=.12){this.currentInteract={type:"fish",label:"[E] 在海边甩竿钓鱼"};return}this.currentInteract=null}triggerInteract(){var e,n;if(!this.currentInteract||this.transitioning)return;const t=this.currentInteract;if(t.type==="enterDungeon")this.transitioning=!0,this.audio.playBuild(),this.ui.playTransition(()=>{this.dungeon.inDungeon=!0,this.playerPos.copy(this.dungeon.getSpawnWorldPos()),this.playerRotY=Math.PI,this.player.root.position.copy(this.playerPos),this.transitioning=!1,this.ui.showToast("🏛️ 欢迎来到海盗王微缩地牢！解开 3 处机关开启宝库铁门！",4600)});else if(t.type==="exitDungeon")this.transitioning=!0,this.audio.playPickup(),this.ui.playTransition(()=>{this.dungeon.inDungeon=!1,this.playerPos.copy(this.dungeon.getExitWorldPos()),this.playerRotY=0,this.player.root.position.copy(this.playerPos),this.transitioning=!1,this.ui.showToast("🌴 已返回「漂流海滩岛」")});else if(t.type==="lightBrazier")this.dungeon.lightBrazier(t.brazier,(i,o)=>this.ui.showToast(i,o));else if(t.type==="openDungeonChest")this.survival.clearedHomeDungeon=!0,this.dungeon.openDungeonChest(this.survival,()=>{this.player.upgradeKingSwordVisual();const i=document.getElementById("slot-sword-name");i&&(i.textContent="海盗王刃"),this.survival.saveToLocal()},(i,o)=>this.ui.showToast(i,o));else if(t.type==="enterVolcanoDungeon")this.transitioning=!0,this.audio.playBuild(),this.ui.playTransition(()=>{this.volcanoDungeon.inDungeon=!0,this.playerPos.copy(this.volcanoDungeon.getSpawnWorldPos()),this.playerRotY=Math.PI,this.player.root.position.copy(this.playerPos),this.transitioning=!1,this.ui.showToast("🌋 踏入火山熔岩神殿！激活双水晶并击败【熔岩巨蟹王】解锁烈焰火炮！",4800)});else if(t.type==="exitVolcanoDungeon")this.transitioning=!0,this.audio.playPickup(),this.ui.playTransition(()=>{this.volcanoDungeon.inDungeon=!1,this.playerPos.copy(this.volcanoDungeon.getExitWorldPos()),this.playerRotY=0,this.player.root.position.copy(this.playerPos),this.transitioning=!1,this.ui.showToast("🌋 已返回「火山宝石岛」")});else if(t.type==="activateCrystal")this.volcanoDungeon.activateCrystal(t.crystal,(i,o)=>this.ui.showToast(i,o));else if(t.type==="openVolcanoChest")this.volcanoDungeon.openChest(this.survival,(i,o)=>this.ui.showToast(i,o));else if(t.type==="enterGhostDungeon")this.transitioning=!0,this.audio.playBuild(),this.ui.playTransition(()=>{this.ghostDungeon.inDungeon=!0,this.playerPos.copy(this.ghostDungeon.getSpawnWorldPos()),this.playerRotY=Math.PI,this.player.root.position.copy(this.playerPos),this.transitioning=!1,this.ui.showToast("👻 潜入迷雾幽灵沉船！点亮 3 盏鬼火灯笼并击败【幽灵水母女皇】！",4800)});else if(t.type==="exitGhostDungeon")this.transitioning=!0,this.audio.playPickup(),this.ui.playTransition(()=>{this.ghostDungeon.inDungeon=!1,this.playerPos.copy(this.ghostDungeon.getExitWorldPos()),this.playerRotY=0,this.player.root.position.copy(this.playerPos),this.transitioning=!1,this.ui.showToast("🌫️ 已返回「迷雾幽灵岛」")});else if(t.type==="lightGhostLantern")this.ghostDungeon.lightLantern(t.lantern,(i,o)=>this.ui.showToast(i,o));else if(t.type==="openGhostChest")this.ghostDungeon.openChest(this.survival,()=>{this.ship.applyCustomization(this.survival.shipCustom)},(i,o)=>this.ui.showToast(i,o));else if(t.type==="turtleShop")this.audio.playPickup(),this.ui.openShopModal();else if(t.type==="cancelFish")this.cancelFishing();else if(t.type==="boardShip")this.boardShip();else if(t.type==="disembark")this.disembarkShip(t.island);else if(t.type==="chest")this.openChest(t.chest);else if(t.type==="rest")this.survival.restAtShelter(),(n=(e=this.ui).onRestMorning)==null||n.call(e),this.audio.playBuild(),this.ui.showToast("☀️ 在棕榈叶小屋舒舒服服睡到了天亮！生命已回满");else if(t.type==="openBuild")this.ui.toggleBuildModal();else if(t.type==="fish")this.tryStartFishing();else if(t.type==="altar"){for(const o of t.unplaced)this.survival.gemsPlaced[o]=!0,this.world.totemAltar.gemSlots[o].visible=!0;this.audio.playTreasureFanfare(),this.particles.spawnBurst(this.world.totemAltar.root.position.clone().add(new A(0,2,0)),{count:30,color:16770142,shape:"star",speed:6,upSpeed:9,scale:1.5,life:1.3,emissive:!0});const i=this.survival.getPlacedGemCount();i>=3&&!this.survival.victoryAchieved?(this.survival.victoryAchieved=!0,this.survival.addItem("gold",200),this.ui.showVictoryBanner()):this.ui.showToast(`✨ 远古宝石已镶嵌！图腾进度：${i}/3，继续探索其他海岛吧！`,3800)}}boardShip(){this.mode="sail",this.shipSpeed=0,this.audio.playBuild(),this.ui.showToast("⛵ 扬帆起航！WASD 掌舵航行，[空格/F] 发射火炮，靠近岛屿按 [E] 登岛",3500)}disembarkShip(t){const e=new A(t.x-this.shipPos.x,0,t.z-this.shipPos.z).normalize(),n=t.radius*.82;this.playerPos.set(t.x-e.x*n,.5,t.z-e.z*n),this.playerPos.y=Math.max(.5,this.world.getGroundHeight(this.playerPos.x,this.playerPos.z)),this.player.root.position.copy(this.playerPos),this.mode="walk",this.shipSpeed=0,this.audio.playPickup(),this.ui.showToast(`🏝️ 已登上「${t.name}」— ${t.subtitle}`)}fireCannons(){if(this.cannonCd>0)return;const t=this.survival.getShipSpec();this.cannonCd=this.survival.crew.dog_gunner?.52:.65,this.audio.playCannon(),this.onScreenShake(.32,.16);const e=new A(Math.sin(this.shipRotY),0,Math.cos(this.shipRotY)),n=new A(e.z,0,-e.x),i=t.cannons===1?[0]:t.cannons===2?[-1.1,1.1]:[-1.2,0,1.2],o=this.survival.hasFlameCannon,r=this.survival.crew.dog_gunner?1.25:1,a=Math.round(t.cannonDamage*(o?1.35:1)*r);for(const l of i){const c=this.shipPos.clone().addScaledVector(e,2.5).addScaledVector(n,l);c.y=1.6;const h=o?Y(16739103,{emissive:16726784,emissiveIntensity:1.4,roughness:.15}):Y(2632756,{roughness:.25,metalness:.6}),u=new T(this.cannonBallGeo,h);o&&u.scale.setScalar(1.32),u.position.copy(c),u.castShadow=!0,this.scene.add(u);const d=e.clone().multiplyScalar(28).addScaledVector(n,l*1.1);d.y=6.2,this.cannonballs.push({mesh:u,pos:c,vel:d,damage:a,isFlame:o,life:2.2}),this.particles.spawnBurst(c,{count:6,color:16765542,speed:3.5,upSpeed:3.5,scale:1,life:.35,emissive:!0})}}throwBomb(){if(this.mode!=="walk"||this.bombCd>0)return;if((this.survival.inv.bomb||0)<=0){this.ui.showToast("💣 背包里没有圆炸弹了！可在工坊 [B] 制作或找老海龟船匠购买");return}this.survival.inv.bomb--,this.bombCd=.6,this.audio.playSlash();const t=new ot,e=Y(2435122,{roughness:.2,metalness:.55}),n=new T(new pt(.38,14,12),e);n.castShadow=!0;const i=new T(new xt(.14,.16,.14,10),V.brass);i.position.y=.38;const o=new T(new Re(.14,0),Y(16756262,{emissive:16737792,emissiveIntensity:1.8}));o.position.set(.08,.56,0),t.add(n,i,o);const r=new A(Math.sin(this.playerRotY),0,Math.cos(this.playerRotY)),a=this.playerPos.clone().add(new A(0,1,0)).addScaledVector(r,.6);t.position.copy(a),this.scene.add(t),this.bombs.push({mesh:t,bodyMat:e,spark:o,pos:a,vel:r.multiplyScalar(7.2).add(new A(0,5.2,0)),fuse:1.35,grounded:!1}),this.ui.showToast("💣 投出卡通圆炸弹！快躲开！",1400)}updateBombs(t,e){var n;this.bombCd=Math.max(0,this.bombCd-t);for(let i=this.bombs.length-1;i>=0;i--){const o=this.bombs[i];if(o.fuse-=t,!o.grounded){o.vel.y-=16*t,o.pos.addScaledVector(o.vel,t);const l=(n=this.dungeon)!=null&&n.inDungeon?.88:Math.max(.45,this.world.getGroundHeight(o.pos.x,o.pos.z)+.36);o.pos.y<=l&&(o.pos.y=l,o.grounded=!0,o.vel.set(0,0,0))}o.mesh.position.copy(o.pos);const r=Math.sin(e*(o.fuse<.5?42:18))>0;o.bodyMat.emissive.setHex(r?16726831:0),o.bodyMat.emissiveIntensity=r?.9:0,o.spark.rotation.y=e*14;const a=1+Math.max(0,1-o.fuse/1.35)*.28;o.mesh.scale.setScalar(a),o.fuse<=0&&(this.detonateBomb(o.pos),this.scene.remove(o.mesh),this.bombs.splice(i,1))}}detonateBomb(t){var e,n,i;if(this.audio.playCannon(),this.particles.spawnBombExplosion(t),this.particles.spawnHitImpact(t,{color:16747051,isCrit:!0}),this.onScreenShake(.75,.3),(e=this.dungeon)!=null&&e.inDungeon){this.dungeon.tryBlastSecretWall(t,this.survival,(o,r)=>this.ui.showToast(o,r)),this.dungeon.handleDungeonMelee(t,55,new A(0,0,1),this.survival,(o,r)=>this.ui.showToast(o,r));return}if((n=this.volcanoDungeon)!=null&&n.inDungeon){this.volcanoDungeon.handleMelee(t,55,new A(0,0,1),this.survival,(o,r)=>this.ui.showToast(o,r),(o,r,a)=>this.ui.spawnFloatText(o,r,a));return}if((i=this.ghostDungeon)!=null&&i.inDungeon){this.ghostDungeon.handleMelee(t,55,new A(0,0,1),this.survival,(o,r)=>this.ui.showToast(o,r),(o,r,a)=>this.ui.spawnFloatText(o,r,a),(o,r)=>this.onScreenShake(o,r));return}for(const o of this.world.enemies)if(o.alive&&Math.hypot(o.x-t.x,o.z-t.z)<5){const r=new A(o.x-t.x,0,o.z-t.z).normalize();this.damageEnemy(o,55,r)}for(const o of this.world.resourceNodes)!o.depleted&&Math.hypot(o.x-t.x,o.z-t.z)<4.5&&this.harvestNodeComplete(o)}update(t,e){var h,u,d,f,g,v,m;this.keys.ArrowLeft&&(this.cameraYaw+=2.15*t),this.keys.ArrowRight&&(this.cameraYaw-=2.15*t),this.keys.ArrowUp&&(this.cameraZoom=Math.max(.72,this.cameraZoom-.85*t)),this.keys.ArrowDown&&(this.cameraZoom=Math.min(1.38,this.cameraZoom+.85*t)),this.attackCd=Math.max(0,this.attackCd-t),this.rollCd=Math.max(0,this.rollCd-t),this.invulnTimer=Math.max(0,this.invulnTimer-t),this.cannonCd=Math.max(0,this.cannonCd-t),this.updateBombs(t,e);let i=!1;this.mode==="walk"?i=this.updateWalk(t,e):this.mode==="sail"?i=this.updateSail(t,e):this.mode==="fishing"&&this.updateFishing(t,e);const o=Math.sin(e*2.2)*.14;this.ship.root.position.set(this.shipPos.x,o,this.shipPos.z),this.ship.hullPivot.rotation.z=Math.sin(e*1.7)*.045,this.ship.hullPivot.rotation.x=Math.cos(e*1.4)*.03+this.shipSpeed*.008,this.ship.topFlag.rotation.y=Math.sin(e*6.5)*.22;const r=1+Math.abs(this.shipSpeed)*.012;this.ship.mainSail.scale.set(1,1,r);const a=Math.sin(e*9)*.28;this.player.pLeftWing.rotation.z=a,this.player.pRightWing.rotation.z=-a,this.player.parrotGroup.position.y=(this.player.isCustomModel?1.55:1.15)+Math.sin(e*4.5)*.08,(u=(h=this.player).updateMixer)==null||u.call(h,t),this.updateMeleeState(t),this.updateCannonballs(t),!((d=this.dungeon)!=null&&d.inDungeon)&&!((f=this.volcanoDungeon)!=null&&f.inDungeon)&&!((g=this.ghostDungeon)!=null&&g.inDungeon)&&this.updateEnemies(t,e),(m=(v=this.ship).updateCrewAnim)==null||m.call(v,e),this.detectInteractable();const l=this.getFocusPosition(),c=this.world.getIslandAt(l.x,l.z,4);return this.currentIslandName=c?c.name:"蔚蓝群岛海域",i}hurtPlayer(t,e){var i,o,r;if(this.invulnTimer>0)return;this.invulnTimer=.65,this.audio.playHurt(),this.onScreenShake(.45,.2),this.particles.spawnHitImpact(this.playerPos.clone().add(new A(0,1,0)),{color:16732776}),e&&this.ui.showToast(e,2200),this.survival.takeDamage(t)&&(this.survival.hp=this.survival.maxHp,this.survival.energy=80,(i=this.dungeon)!=null&&i.inDungeon?(this.playerPos.copy(this.dungeon.getSpawnWorldPos()),this.ui.showToast("🦜 小鹦鹉把你救回了地牢入口！",3500)):(o=this.volcanoDungeon)!=null&&o.inDungeon?(this.playerPos.copy(this.volcanoDungeon.getSpawnWorldPos()),this.ui.showToast("🦜 小鹦鹉把你救回了熔岩神殿入口！",3500)):(r=this.ghostDungeon)!=null&&r.inDungeon?(this.playerPos.copy(this.ghostDungeon.getSpawnWorldPos()),this.ui.showToast("🦜 小鹦鹉把你救回了幽灵沉船入口！",3500)):(this.playerPos.set(7.5,.5,13.5),this.ui.showToast("🦜 小鹦鹉把晕倒的你拖回了漂流海滩篝火旁！",3800)))}hurtShip(t,e){this.audio.playHurt(),this.onScreenShake(.62,.25),this.particles.spawnHitImpact(this.shipPos.clone().add(new A(0,1.5,0)),{color:16739146,isCrit:!0}),e&&this.ui.showToast(e,2600),this.survival.damageShip(t)&&(this.survival.shipHp=Math.round(this.survival.shipMaxHp*.65),this.shipPos.copy(this.world.dockWorldPos),this.shipSpeed=0,this.ui.showToast("🌊 船体进水严重！海风将你安全送回漂流海滩码头，按 [B] 修补船体再战！",4800))}updateWalk(t,e){var k,H,O,W;let n=this.touchMove.x,i=this.touchMove.y;this.keys.KeyW&&(i-=1),this.keys.KeyS&&(i+=1),this.keys.KeyA&&(n-=1),this.keys.KeyD&&(n+=1);const o=Math.cos(this.cameraYaw),r=Math.sin(this.cameraYaw),a=n*o+i*r,l=-n*r+i*o,c=!!(this.keys.ShiftLeft||this.keys.ShiftRight),h=Math.hypot(this.touchMove.x,this.touchMove.y)>.84;c?this.shiftHoldTime+=t:this.shiftHoldTime=0;const u=Math.hypot(a,l)>.05;this.isSprinting=(c||h)&&u&&this.survival.energy>5&&this.rollTimer<=0;const d=this.survival.hasGhostEmblem?1.22:1,f=(this.survival.energy>35?7.6:6)*d,g=this.isSprinting?f*1.48:f;let v=0,m=0;if(this.rollTimer>0)this.rollTimer=Math.max(0,this.rollTimer-t),this.curVx=this.rollDir.x*15,this.curVz=this.rollDir.z*15,this.player.bodyPivot.rotation.x=(1-this.rollTimer/.3)*Math.PI*2,this.turnLean*=.8;else{this.player.bodyPivot.rotation.x=0;const F=Math.hypot(a,l);if(F>.01){v=a/F*g,m=l/F*g;let J=Math.atan2(v,m)-this.playerRotY;for(;J>Math.PI;)J-=Math.PI*2;for(;J<-Math.PI;)J+=Math.PI*2;this.playerRotY+=J*Math.min(1,t*(this.isSprinting?13:15)),this.turnLean=zt.lerp(this.turnLean,zt.clamp(-J*.45,-.26,.26),Math.min(1,t*10))}else this.turnLean=zt.lerp(this.turnLean,0,Math.min(1,t*10));const Z=u?this.isGrounded?15:8.5:this.isGrounded?13:3.5;this.curVx=zt.lerp(this.curVx,v,Math.min(1,t*Z)),this.curVz=zt.lerp(this.curVz,m,Math.min(1,t*Z))}const p=this.curVx,_=this.curVz,y=Math.hypot(p,_);this.isSprinting&&y>7&&(this.survival.energy=Math.max(0,this.survival.energy-1.6*t));const x=this.playerPos.x+p*t,C=this.playerPos.z+_*t;let E=this.playerPos.y;if((k=this.dungeon)!=null&&k.inDungeon){const F=this.dungeon.resolveDungeonMovement(x,C,p,_,t,(Z,B)=>this.ui.showToast(Z,B));this.playerPos.x=F.x,this.playerPos.z=F.z,E=F.y}else if((H=this.volcanoDungeon)!=null&&H.inDungeon){const F=this.volcanoDungeon.resolveMovement(x,C);this.playerPos.x=F.x,this.playerPos.z=F.z,E=F.y}else if((O=this.ghostDungeon)!=null&&O.inDungeon){const F=this.ghostDungeon.resolveMovement(x,C);this.playerPos.x=F.x,this.playerPos.z=F.z,E=F.y}else{const F=this.world.getGroundHeight(x,C);if(F>.1){let Z=!1;if(!(!this.isGrounded&&this.playerPos.y-F>1.25)){for(const J of this.world.colliders)if(Math.hypot(x-J.x,C-J.z)<J.r+.45){Z=!0;break}if(!Z){for(const J of this.world.resourceNodes)if(!J.depleted&&Math.hypot(x-J.x,C-J.z)<J.radius+.35){Z=!0;break}}}Z?E=Math.max(.5,this.world.getGroundHeight(this.playerPos.x,this.playerPos.z)):(this.playerPos.x=x,this.playerPos.z=C,E=F)}else E=Math.max(.5,this.world.getGroundHeight(this.playerPos.x,this.playerPos.z))}!this.isGrounded||this.velY>0||this.playerPos.y>E+.18?(this.velY-=28*t,this.playerPos.y+=this.velY*t,this.playerPos.y<=E?(this.playerPos.y=E,this.velY<-4.5&&(this.landSquash=1,this.audio.playLand(),this.particles.spawnBurst(this.playerPos.clone(),{count:6,color:16245672,speed:2.5,upSpeed:1.4,scale:.75,life:.35})),this.velY=0,this.isGrounded=!0,this.jumpCount=0):this.isGrounded=!1):(this.playerPos.y=zt.lerp(this.playerPos.y,E,Math.min(1,t*16)),this.isGrounded=!0,this.jumpCount=0),this.jumpStretch=Math.max(0,this.jumpStretch-t*4.5),this.landSquash=Math.max(0,this.landSquash-t*5.2);let R=1,I=1,S=1;if(this.jumpStretch>0){const F=Math.sin(this.jumpStretch*Math.PI);I=1+F*.22,R=S=1-F*.12}else if(this.landSquash>0){const F=Math.sin(this.landSquash*Math.PI);I=1-F*.2,R=S=1+F*.16}const M=zt.clamp(y/11.2,0,1);this.runBlend=zt.lerp(this.runBlend,this.isGrounded?M:0,Math.min(1,t*12));const L=y>.45;if(!this.isGrounded&&this.rollTimer<=0){if(this.player.bodyPivot.rotation.z=zt.lerp(this.player.bodyPivot.rotation.z,this.turnLean*.7,Math.min(1,t*8)),this.player.bodyPivot.position.y=zt.lerp(this.player.bodyPivot.position.y,0,Math.min(1,t*10)),this.player.customModelMount){const F=zt.clamp(-this.velY*.026,-.22,.25);this.player.customModelMount.rotation.x=zt.lerp(this.player.customModelMount.rotation.x,F,Math.min(1,t*10))}}else if(this.rollTimer<=0){const F=10.5+this.runBlend*9.5,Z=Math.sin(this.walkCycle);this.runBlend>.04&&(this.walkCycle+=t*F);const B=Math.sin(this.walkCycle),J=Math.abs(B);if(this.runBlend>.22&&(Z<0&&B>=0||Z>0&&B<=0)&&this.audio.playFootstep(this.isSprinting),this.isSprinting&&y>7.5&&(this.stepDustTimer+=t,this.stepDustTimer>.11)){this.stepDustTimer=0;const K=new A(-Math.sin(this.playerRotY)*.45,.1,-Math.cos(this.playerRotY)*.45);this.particles.spawnBurst(this.playerPos.clone().add(K),{count:3,color:(W=this.dungeon)!=null&&W.inDungeon?14275269:16444368,speed:1.6,upSpeed:1.8,gravity:6,scale:.65,life:.36})}const lt=Math.sin(e*3.2)*.03*(1-this.runBlend),_t=J*(.14+this.runBlend*.22)*this.runBlend;if(this.player.bodyPivot.position.y=lt+_t,this.jumpStretch<=0&&this.landSquash<=0){const K=(J-.45)*.14*this.runBlend;I*=1+K+Math.sin(e*3.2)*.018*(1-this.runBlend),R*=1-K*.6,S*=1-K*.6}const Bt=B*(.08+this.runBlend*.07)*this.runBlend;if(this.player.bodyPivot.rotation.z=zt.lerp(this.player.bodyPivot.rotation.z,Bt+this.turnLean,Math.min(1,t*16)),this.player.customModelMount&&!this.melee.active){const K=this.runBlend*(this.isSprinting?.26:.12);this.player.customModelMount.rotation.x=zt.lerp(this.player.customModelMount.rotation.x,K,Math.min(1,t*12));const nt=Math.cos(this.walkCycle)*.14*this.runBlend;this.player.customModelMount.rotation.y=zt.lerp(this.player.customModelMount.rotation.y,nt,Math.min(1,t*14))}const Kt=B*(.55+this.runBlend*.35)*this.runBlend;this.player.leftLeg.rotation.x=Kt,this.player.rightLeg.rotation.x=-Kt,this.melee.active||(this.player.rightArm.rotation.x=-Kt*.85-(this.isSprinting?.25:0)),this.player.leftArm.rotation.x=Kt*.8}return this.player.bodyPivot.scale.set(R,I,S),this.player.root.position.copy(this.playerPos),this.player.root.rotation.y=this.playerRotY,L}updateSail(t,e){const n=this.survival.getShipSpec();let i=-this.touchMove.y;this.keys.KeyW&&(i+=1),this.keys.KeyS&&(i-=.55);let o=-this.touchMove.x;this.keys.KeyA&&(o+=1),this.keys.KeyD&&(o-=1);const r=this.survival.crew.cat_helm?1.18:1,a=(this.survival.hasKrakenCrown?1.25:1)*r,l=i*n.speed*a;this.shipSpeed=zt.lerp(this.shipSpeed,l,Math.min(1,t*3.2)),this.shipRotY+=o*n.turnSpeed*r*t*(i<0?-.8:1),this.ship.helmGroup.rotation.z-=o*t*4.5;const c=this.shipPos.x+Math.sin(this.shipRotY)*this.shipSpeed*t,h=this.shipPos.z+Math.cos(this.shipRotY)*this.shipSpeed*t,u=Math.hypot(c,h),d=this.world.getIslandAt(c,h,2.2);if(!d&&u<155)this.shipPos.x=c,this.shipPos.z=h;else if(d){const g=new A(this.shipPos.x-d.x,0,this.shipPos.z-d.z).normalize();this.shipPos.x+=g.x*.22,this.shipPos.z+=g.z*.22,this.shipSpeed*=.35}this.ship.root.rotation.y=this.shipRotY;const f=new A;if(this.ship.pilotSeat.getWorldPosition(f),this.player.root.position.copy(f),this.player.root.rotation.y=this.shipRotY,this.player.bodyPivot.position.y=0,this.player.leftLeg.rotation.x=0,this.player.rightLeg.rotation.x=0,Math.abs(this.shipSpeed)>1.8&&(this.wakeTimer+=t,this.wakeTimer>.08)){this.wakeTimer=0;const g=this.shipPos.clone().add(new A(-Math.sin(this.shipRotY)*2.9,0,-Math.cos(this.shipRotY)*2.9));this.particles.spawnWakeBubble(g,1.35)}for(const g of this.world.barrels)if(g.active&&Math.hypot(this.shipPos.x-g.x,this.shipPos.z-g.z)<3.5){g.active=!1,g.mesh.visible=!1,g.respawnTimer=50;const v=Math.random();v<.45?(this.survival.addItem("wood",3),this.ui.showToast("🛢️ 捞起海上漂浮木桶：🪵 原木 ×3！")):v<.8?(this.survival.addItem("gold",15),this.ui.showToast("🛢️ 捞起海盗漂流桶：🪙 金币 ×15！")):(this.survival.addItem("coconut",2),this.survival.addItem("fish",1),this.ui.showToast("🛢️ 捞起补给桶：🥥 椰子 ×2、🐠 海鱼 ×1！")),this.audio.playPickup(),this.particles.spawnBurst(new A(g.x,.6,g.z),{count:12,color:16768875,shape:"star",speed:4,upSpeed:5,emissive:!0})}return Math.abs(this.shipSpeed)>1}updateFishing(t,e){const n=this.fishingState;if(n.active)if(n.phase==="wait"){n.timer-=t,this.bobber.position.y=.06+Math.sin(e*4.5)*.06;const i=1+Math.sin(e*3)*.15;this.bobber.userData.ring.scale.setScalar(i),n.timer<=0&&(n.phase="bite",n.biteWindow=1.65,this.audio.playFishBite(),this.particles.spawnWaterSplash(this.bobber.position),this.ui.setFishingBanner("❗ 有大鱼咬钩啦！快按 [空格 / 点击左键] 拉竿！",!0))}else n.phase==="bite"&&(n.biteWindow-=t,this.bobber.position.y=-.18+Math.sin(e*32)*.12,n.biteWindow<=0&&(this.ui.showToast("💨 哎呀，鱼儿溜走啦！再试一次吧"),this.cancelFishing()))}updateCannonballs(t){for(let e=this.cannonballs.length-1;e>=0;e--){const n=this.cannonballs[e];n.life-=t,n.vel.y-=18*t,n.pos.addScaledVector(n.vel,t),n.mesh.position.copy(n.pos);let i=!1;if(this.kraken&&this.kraken.checkCannonHit(n.pos,n.damage,()=>{this.survival.addItem("gold",120),this.survival.addItem("iron",6),this.survival.addItem("potion",2),this.survival.hasKrakenCrown=!0,this.survival.saveToLocal(),this.onScreenShake(.95,.42),this.ui.showToast("🏆 击败海上霸主【迷你克拉肯】！获得【克拉肯之冠】(航速+25% 攻击+10) + 🪙120 金币 + ⛏️6 铁矿！",6e3)})&&(this.onScreenShake(.45,.18),this.particles.spawnHitImpact(n.pos,{color:16765517,isCrit:n.isFlame}),n.isFlame&&this.particles.spawnBombExplosion(n.pos),i=!0),!i&&this.enemyShips&&this.enemyShips.checkCannonHit(n.pos,n.damage,o=>{this.survival.sunkEnemyShips++,this.survival.addItem("gold",45),this.survival.addItem("wood",5),this.survival.addItem("bomb",2),this.survival.saveToLocal(),this.onScreenShake(.85,.35),this.ui.showToast(`🏴‍☠️ 击沉敌舰「${o.name}」！掠夺 🪙45金币 + 🪵5原木 + 💣2炸弹！`,4500)},(o,r,a)=>this.ui.spawnFloatText(o,r,a))&&(this.onScreenShake(.4,.16),this.particles.spawnHitImpact(n.pos,{color:16749622,isCrit:n.isFlame}),n.isFlame&&this.particles.spawnBombExplosion(n.pos),i=!0),!i){for(const o of this.world.enemies)if(o.alive&&Math.hypot(n.pos.x-o.x,n.pos.z-o.z)<2.2&&Math.abs(n.pos.y-(o.y+.8))<2.2){this.damageEnemy(o,n.damage,n.vel.clone().normalize()),i=!0;break}}(i||n.pos.y<=.1||n.life<=0)&&(this.world.getGroundHeight(n.pos.x,n.pos.z)<=.15?(this.particles.spawnWaterSplash(new A(n.pos.x,.1,n.pos.z)),this.audio.playSplash()):this.particles.spawnBurst(n.pos,{count:14,color:16747325,speed:5,upSpeed:6,scale:1.3,emissive:!0}),this.scene.remove(n.mesh),this.cannonballs.splice(e,1))}}updateEnemies(t,e){for(const n of this.world.enemies){if(!n.alive){n.respawnTimer-=t,n.respawnTimer<=0&&(n.alive=!0,n.hp=n.maxHp,n.x=n.homeX,n.z=n.homeZ,n.y=this.world.getGroundHeight(n.x,n.z),n.root.position.set(n.x,n.y,n.z),n.root.visible=!0);continue}if(n.attackCd=Math.max(0,n.attackCd-t),n.hitFlash>0){n.hitFlash=Math.max(0,n.hitFlash-t);const l=1+Math.sin(n.hitFlash*30)*.24;n.body.scale.set(l,2-l,l),n.body.rotation.x=-Math.sin(n.hitFlash/.26*Math.PI)*.42}else n.body.scale.setScalar(1),n.body.rotation.x*=.8;if(n.hitHop>0&&(n.hitHop=Math.max(0,n.hitHop-t*3.8)),Math.hypot(n.knockVx,n.knockVz)>.2){const l=n.x+n.knockVx*t,c=n.z+n.knockVz*t;this.world.getGroundHeight(l,c)>.15&&(n.x=l,n.z=c),n.knockVx*=Math.pow(.06,t),n.knockVz*=Math.pow(.06,t)}const i=Math.hypot(this.playerPos.x-n.x,this.playerPos.z-n.z),o=Math.hypot(n.x-n.homeX,n.z-n.homeZ);if(this.mode==="walk"&&i<9.5&&o<14){const l=(this.playerPos.x-n.x)/Math.max(.01,i),c=(this.playerPos.z-n.z)/Math.max(.01,i);if(n.root.rotation.y=Math.atan2(l,c),i>1.45){const h=n.x+l*n.speed*t,u=n.z+c*n.speed*t;this.world.getGroundHeight(h,u)>.18&&(n.x=h,n.z=u)}else if(n.attackCd<=0&&this.invulnTimer<=0){n.attackCd=1.25,this.invulnTimer=.6,this.audio.playHurt();const h=this.survival.takeDamage(n.damage);this.particles.spawnBurst(this.playerPos.clone().add(new A(0,1,0)),{count:8,color:16732776,speed:4,upSpeed:4,emissive:!0}),h&&(this.survival.hp=this.survival.maxHp,this.survival.energy=80,this.playerPos.set(7.5,.5,13.5),this.ui.showToast("🦜 小鹦鹉把晕倒的你拖回了漂流海滩篝火旁！",3800))}}else{const l=n.homeX+Math.sin(e*.7+n.phase)*2.8,c=n.homeZ+Math.cos(e*.6+n.phase)*2.8,h=l-n.x,u=c-n.z,d=Math.hypot(h,u);if(d>.25){const f=n.x+h/d*(n.speed*.45)*t,g=n.z+u/d*(n.speed*.45)*t;this.world.getGroundHeight(f,g)>.18&&(n.x=f,n.z=g,n.root.rotation.y=Math.atan2(h,u))}}n.y=Math.max(.45,this.world.getGroundHeight(n.x,n.z));const r=n.hitHop>0?Math.sin(n.hitHop*Math.PI)*.95:0,a=n.type==="jelly"?Math.sin(e*3.8+n.phase)*.22:Math.abs(Math.sin(e*6+n.phase))*.12;n.root.position.set(n.x,n.y+a+r,n.z)}}getFocusPosition(){return this.mode==="sail"?this.shipPos:this.playerPos}}class ng{constructor(t,e,n){this.survival=t,this.audio=e,this.callbacks=n,this.gameStarted=!1,this.elTitle=document.getElementById("title-screen"),this.elHud=document.getElementById("hud"),this.elBarHp=document.getElementById("bar-hp"),this.elTxtHp=document.getElementById("txt-hp"),this.elBarEnergy=document.getElementById("bar-energy"),this.elTxtEnergy=document.getElementById("txt-energy"),this.elBarShip=document.getElementById("bar-ship"),this.elTxtShip=document.getElementById("txt-ship"),this.elInvBar=document.getElementById("inv-bar"),this.elIslandName=document.getElementById("island-name"),this.elTimeIcon=document.getElementById("time-icon"),this.elInteract=document.getElementById("interact-prompt"),this.elFishing=document.getElementById("fishing-banner"),this.elToastBox=document.getElementById("toast-container"),this.elBuildModal=document.getElementById("build-modal"),this.elRecipeGrid=document.getElementById("recipe-grid"),this.elVictoryModal=document.getElementById("victory-modal"),this.elGemPlaced=document.getElementById("gem-placed-txt"),this.elBossWrap=document.getElementById("boss-bar-wrap"),this.elBossName=document.getElementById("boss-name"),this.elBossFill=document.getElementById("boss-hp-fill"),this.elDungeonBar=document.getElementById("dungeon-bar"),this.elDgTitle=document.getElementById("dg-title"),this.elDgBlock=document.getElementById("dg-block"),this.elDgBraziers=document.getElementById("dg-braziers"),this.elDgGuards=document.getElementById("dg-guards"),this.elSceneFade=document.getElementById("scene-fade"),this.elShopModal=document.getElementById("shop-modal"),this.elShopGrid=document.getElementById("shop-grid"),this.elTurtleDialog=document.getElementById("turtle-dialog"),this.elJournalModal=document.getElementById("journal-modal"),this.elJournalGrid=document.getElementById("journal-grid"),this.elCrewModal=document.getElementById("crew-modal"),this.elCrewBody=document.getElementById("crew-panel-body"),this.crewTab="crew",this.elTouchControls=document.getElementById("touch-controls"),this.elTouchAction=document.getElementById("tbtn-action"),this.elTouchInteract=document.getElementById("tbtn-interact"),this.elJoystickHint=document.getElementById("joystick-hint"),this.elFloatLayer=document.getElementById("float-text-layer"),this.elComboBadge=document.getElementById("combo-badge"),this.elComboNum=document.getElementById("combo-num"),this.elComboSub=document.getElementById("combo-sub"),this.comboResetTimer=null,this.elSlotBombName=document.getElementById("slot-bomb-name"),this.camera=null,this.minimapCanvas=document.getElementById("minimap"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.onRestMorning=n.onRestMorning,this.bindButtons()}bindButtons(){var a,l,c,h,u,d,f,g,v,m,p,_,y;document.getElementById("btn-start").addEventListener("click",()=>{var x,C;this.gameStarted=!0,this.elTitle.classList.add("hidden"),this.elHud.classList.remove("hidden"),this.audio.startBgm(),this.audio.playTreasureFanfare(),(C=(x=this.callbacks).onStartGame)==null||C.call(x),this.showToast("🌴 欢迎来到漂流海滩岛！砍椰树、建营地，再走到东南木码头按 [E] 扬帆出海！",4600)});const t=document.getElementById("btn-mute");t.addEventListener("click",()=>{const x=this.audio.toggleMute();t.textContent=x?"🔇 静音":"🔊 音效"}),(a=document.getElementById("btn-crew"))==null||a.addEventListener("click",()=>this.toggleCrewModal()),(l=document.getElementById("btn-close-crew"))==null||l.addEventListener("click",()=>this.closeAllModals()),(c=this.elCrewModal)==null||c.addEventListener("click",x=>{x.target===this.elCrewModal&&this.closeAllModals()}),(h=document.getElementById("tab-crew"))==null||h.addEventListener("click",()=>{this.crewTab="crew",this.renderCrewModal()}),(u=document.getElementById("tab-skin"))==null||u.addEventListener("click",()=>{this.crewTab="skin",this.renderCrewModal()}),(d=document.getElementById("btn-journal"))==null||d.addEventListener("click",()=>this.toggleJournalModal()),(f=document.getElementById("btn-close-journal"))==null||f.addEventListener("click",()=>this.closeAllModals()),(g=this.elJournalModal)==null||g.addEventListener("click",x=>{x.target===this.elJournalModal&&this.closeAllModals()});const n=new URLSearchParams(window.location.search).get("mobile")==="1",i=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);(n||i||window.innerWidth<860)&&this.elTouchControls&&(this.elTouchControls.classList.remove("hidden"),document.body.classList.add("mobile-mode")),(v=document.getElementById("btn-touch-toggle"))==null||v.addEventListener("click",()=>{var x,C;(x=this.elTouchControls)==null||x.classList.toggle("hidden"),document.body.classList.toggle("mobile-mode",!((C=this.elTouchControls)!=null&&C.classList.contains("hidden")))});const r=document.getElementById("btn-fullscreen");r==null||r.addEventListener("click",()=>{var x,C,E;document.fullscreenElement?(E=document.exitFullscreen)==null||E.call(document).catch(()=>{}):(C=(x=document.documentElement).requestFullscreen)==null||C.call(x).catch(()=>{})}),(m=this.elInteract)==null||m.addEventListener("pointerdown",x=>{var C,E;x.preventDefault(),(E=(C=this.callbacks).onTouchInteract)==null||E.call(C)}),this.bindTouchJoystick(),(p=document.getElementById("btn-reset"))==null||p.addEventListener("click",()=>{confirm("确定清除本地存档并重新开始全新的漂流冒险吗？")&&(this.survival.clearSave(),window.location.reload())}),document.getElementById("btn-close-build").addEventListener("click",()=>this.closeAllModals()),this.elBuildModal.addEventListener("click",x=>{x.target===this.elBuildModal&&this.closeAllModals()}),(_=document.getElementById("btn-close-shop"))==null||_.addEventListener("click",()=>this.closeAllModals()),(y=this.elShopModal)==null||y.addEventListener("click",x=>{x.target===this.elShopModal&&this.closeAllModals()}),document.getElementById("btn-continue").addEventListener("click",()=>{this.elVictoryModal.classList.add("hidden")}),document.querySelectorAll(".hotbar-slot").forEach(x=>{x.addEventListener("click",()=>{var R,I,S,M;const C=x.dataset.tool,E=x.dataset.action;C&&((I=(R=this.callbacks).onSelectTool)==null||I.call(R,C)),E==="eat"&&this.survival.consumeFood(this.audio,L=>this.showToast(L)),E==="bomb"&&((M=(S=this.callbacks).onThrowBomb)==null||M.call(S)),E==="build"&&this.toggleBuildModal()})})}isModalOpen(){return!this.elBuildModal.classList.contains("hidden")||!this.elVictoryModal.classList.contains("hidden")||!this.elShopModal.classList.contains("hidden")||!this.elJournalModal.classList.contains("hidden")||!this.elCrewModal.classList.contains("hidden")}toggleBuildModal(){this.gameStarted&&(this.elBuildModal.classList.contains("hidden")?(this.closeAllModals(),this.renderRecipes(),this.elBuildModal.classList.remove("hidden")):this.closeAllModals())}toggleJournalModal(){this.gameStarted&&(this.elJournalModal.classList.contains("hidden")?(this.closeAllModals(),this.renderJournal(),this.elJournalModal.classList.remove("hidden")):this.closeAllModals())}toggleCrewModal(){this.gameStarted&&(this.elCrewModal.classList.contains("hidden")?(this.closeAllModals(),this.renderCrewModal(),this.elCrewModal.classList.remove("hidden")):this.closeAllModals())}closeBuildModal(){this.elBuildModal.classList.add("hidden")}closeAllModals(){this.elBuildModal.classList.add("hidden"),this.elShopModal.classList.add("hidden"),this.elJournalModal.classList.add("hidden"),this.elCrewModal.classList.add("hidden")}renderCrewModal(){var e,n;(e=document.getElementById("tab-crew"))==null||e.classList.toggle("active",this.crewTab==="crew"),(n=document.getElementById("tab-skin"))==null||n.classList.toggle("active",this.crewTab==="skin"),this.elCrewBody.innerHTML="";const t=this.survival;if(this.crewTab==="crew"){const i=document.createElement("p");i.className="modal-sub",i.textContent="招募可爱动物船员登船陪伴航行，每位船员都会赋予你强力永久被动增益！",this.elCrewBody.appendChild(i);const o=document.createElement("div");o.className="recipe-grid";for(const r of dc){const a=!!t.crew[r.id],l=t.canAfford(r.cost),c=Object.entries(r.cost).map(([u,d])=>{const f=t.inv[u]||0,g=Ko[u]||{name:u,icon:"📦"};return`<span class="cost-tag ${f<d?"missing":""}">${g.icon} ${g.name} ${f}/${d}</span>`}).join(""),h=document.createElement("div");h.className="recipe-card"+(a?" done":""),h.innerHTML=`
          <div class="recipe-top">
            <span class="recipe-icon">${r.icon}</span>
            <span class="recipe-name">${r.name}</span>
          </div>
          <div class="recipe-desc"><b>${r.role}</b><br/>${r.bonusDesc}</div>
          <div class="recipe-costs">${c}</div>
          <button class="toy-btn craft-btn" ${!a&&l?"":"disabled"}>
            ${a?"✅ 已登船效力":l?"招募登船！":"金币或物资不足"}
          </button>
        `,h.querySelector(".craft-btn").addEventListener("click",()=>{var d,f;const u=t.recruitCrew(r.id);u.ok&&(this.audio.playTreasureFanfare(),(f=(d=this.callbacks).onRecruitCrew)==null||f.call(d),this.showToast(u.msg,4200),this.renderCrewModal())}),o.appendChild(h)}this.elCrewBody.appendChild(o)}else{const i=document.createElement("p");i.className="modal-sub",i.innerHTML=`实时定制你的袖珍海盗船外观！（当前持有：<b>🪙 ${t.inv.gold||0} 金币</b>）`,this.elCrewBody.appendChild(i);const o=[{key:"hulls",field:"hull",title:"🎨 船体涂装皮肤",unlocked:t.unlockedHulls},{key:"sails",field:"sail",title:"🏴‍☠️ 船帆徽章样式",unlocked:t.unlockedSails},{key:"figureheads",field:"figurehead",title:"🦈 船首像与灯光装饰",unlocked:t.unlockedFigureheads}];for(const r of o){const a=document.createElement("div");a.className="skin-section-title",a.textContent=r.title,this.elCrewBody.appendChild(a);const l=document.createElement("div");l.className="recipe-grid";for(const c of fc[r.key]){const h=r.unlocked.has(c.id)||c.freeWithGhostDungeon&&t.clearedGhostDungeon,u=t.shipCustom[r.field]===c.id,d=(t.inv.gold||0)>=c.price,f=document.createElement("div");f.className="recipe-card",f.innerHTML=`
            <div class="recipe-top">
              <span class="recipe-icon">${c.icon}</span>
              <span class="recipe-name">${c.name}</span>
            </div>
            <div class="recipe-desc">${c.desc}</div>
            <div class="recipe-costs">
              <span class="cost-tag ${!h&&!d?"missing":""}">
                ${h?"✨ 已拥有":`🪙 ${c.price} 金币`}
              </span>
            </div>
            <button class="toy-btn craft-btn" ${u||!h&&!d?"disabled":""}>
              ${u?"✅ 正在使用":h?"立即装备":`解锁并换装 (🪙${c.price})`}
            </button>
          `,f.querySelector(".craft-btn").addEventListener("click",()=>{var v,m;const g=t.selectShipCustom(r.key,c.id);g.ok&&(this.audio.playBuild(),(m=(v=this.callbacks).onShipCustomChange)==null||m.call(v),this.showToast(g.msg),this.renderCrewModal())}),l.appendChild(f)}this.elCrewBody.appendChild(l)}}}renderJournal(){const t=this.survival.getAchievements();this.elJournalGrid.innerHTML="";for(const e of t){const n=this.survival.claimedAchievements.has(e.id),i=document.createElement("div");i.className="recipe-card"+(n?" done":""),i.innerHTML=`
        <div class="recipe-top">
          <span class="recipe-icon">${e.icon}</span>
          <span class="recipe-name">${e.title}</span>
        </div>
        <div class="recipe-desc">${e.desc}</div>
        <div class="recipe-costs">
          <span class="cost-tag">${e.done?"✅ 已达成":"⏳ 进行中"} · 赏金 🪙${e.rewardGold}</span>
        </div>
        <button class="toy-btn craft-btn" ${e.done&&!n?"":"disabled"}>
          ${n?"🏆 已领取赏金":e.done?`领取 🪙${e.rewardGold} 金币`:"尚未达成"}
        </button>
      `,i.querySelector(".craft-btn").addEventListener("click",()=>{const o=this.survival.claimAchievement(e.id);o>0&&(this.audio.playTreasureFanfare(),this.showToast(`🏆 领取海盗成就【${e.title}】赏金：🪙 +${o} 金币！`),this.renderJournal())}),this.elJournalGrid.appendChild(i)}}isTouchVisible(){return this.elTouchControls&&!this.elTouchControls.classList.contains("hidden")}bindTouchJoystick(){var l,c,h,u,d;const t=document.getElementById("joystick-zone"),e=document.getElementById("joystick-knob"),n=document.getElementById("camera-touch-pad");if(!t||!e)return;let i=null;const o=44,r=(f,g)=>{var E,R;const v=t.getBoundingClientRect(),m=v.left+v.width/2,p=v.top+v.height/2;let _=f-m,y=g-p;const x=Math.hypot(_,y);x>o&&(_=_/x*o,y=y/x*o);const C=Math.min(1,x/o);e.style.transform=`translate(${_}px, ${y}px)`,t.classList.toggle("sprinting",C>.84),this.elJoystickHint&&(this.elJoystickHint.textContent=C>.84?"⚡ 疾跑中!":"推到底疾跑"),(R=(E=this.callbacks).onTouchMove)==null||R.call(E,_/o,y/o)};t.addEventListener("pointerdown",f=>{f.preventDefault(),i=f.pointerId,t.setPointerCapture(f.pointerId),r(f.clientX,f.clientY)}),t.addEventListener("pointermove",f=>{f.pointerId===i&&r(f.clientX,f.clientY)});const a=f=>{var g,v;i!==null&&f.pointerId!==i||(i=null,e.style.transform="translate(0px, 0px)",t.classList.remove("sprinting"),this.elJoystickHint&&(this.elJoystickHint.textContent="推到底疾跑"),(v=(g=this.callbacks).onTouchMove)==null||v.call(g,0,0))};if(t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),n){const f=new Map;let g=null;n.addEventListener("pointerdown",m=>{m.preventDefault(),n.setPointerCapture(m.pointerId),f.set(m.pointerId,{x:m.clientX,y:m.clientY}),g=null}),n.addEventListener("pointermove",m=>{var y,x,C,E;if(!f.has(m.pointerId))return;const p=f.get(m.pointerId),_=m.clientX-p.x;if(f.set(m.pointerId,{x:m.clientX,y:m.clientY}),f.size===1)(x=(y=this.callbacks).onTouchRotate)==null||x.call(y,-_*.0085);else if(f.size===2){const R=Array.from(f.values()),I=Math.hypot(R[0].x-R[1].x,R[0].y-R[1].y);g!==null&&((E=(C=this.callbacks).onTouchZoom)==null||E.call(C,(g-I)*.004)),g=I}});const v=m=>{f.delete(m.pointerId),g=null};n.addEventListener("pointerup",v),n.addEventListener("pointercancel",v)}(l=document.getElementById("tbtn-jump"))==null||l.addEventListener("pointerdown",f=>{var g,v;f.preventDefault(),(v=(g=this.callbacks).onTouchJump)==null||v.call(g)}),(c=document.getElementById("tbtn-action"))==null||c.addEventListener("pointerdown",f=>{var g,v;f.preventDefault(),(v=(g=this.callbacks).onTouchAction)==null||v.call(g)}),(h=document.getElementById("tbtn-interact"))==null||h.addEventListener("pointerdown",f=>{var g,v;f.preventDefault(),(v=(g=this.callbacks).onTouchInteract)==null||v.call(g)}),(u=document.getElementById("tbtn-roll"))==null||u.addEventListener("pointerdown",f=>{var g,v;f.preventDefault(),(v=(g=this.callbacks).onTouchRoll)==null||v.call(g)}),(d=document.getElementById("tbtn-bomb"))==null||d.addEventListener("pointerdown",f=>{var g,v;f.preventDefault(),(v=(g=this.callbacks).onThrowBomb)==null||v.call(g)})}openShopModal(){this.gameStarted&&(this.closeAllModals(),this.renderShop(),this.elShopModal.classList.remove("hidden"))}renderShop(){const t=this.survival;let e="「嘎吱嘎吱…年轻人！欢迎来到老海龟船匠的小铺！北边山崖有个古老石洞，听说里面藏着海盗王的黄金圣剑，东边石墙还有道裂纹能用【炸弹】炸开呢！」";t.swordLevel>=3&&!t.hasKrakenCrown?e="「哦嚯！你竟然拿到了海盗王之刃！快去东南方的紫色漩涡海域挑战【迷你克拉肯】，打赢它能获得传说的克拉肯之冠！」":t.hasKrakenCrown&&t.getPlacedGemCount()<3?e="「连迷你克拉肯都被你打趴下了！现在只差集齐三座外岛的远古宝石，带回主岛高地的石像图腾镶嵌，就能成为群岛之王啦！」":t.victoryAchieved&&(e="「向伟大的群岛海盗王致敬！老海龟随时为你备齐最顶级的炸弹与补给，尽情享受这片微缩大海吧！」"),this.elTurtleDialog.innerHTML=`${e}<br /><span style="color:#b86812;font-weight:800;">当前持有：🪙 ${t.inv.gold||0} 金币</span>`,this.elShopGrid.innerHTML="";for(const n of W0){const i=(t.inv.gold||0)>=n.price,o=document.createElement("div");o.className="recipe-card",o.innerHTML=`
        <div class="recipe-top">
          <span class="recipe-icon">${n.icon}</span>
          <span class="recipe-name">${n.name}</span>
        </div>
        <div class="recipe-desc">${n.desc}</div>
        <div class="recipe-costs">
          <span class="cost-tag ${i?"":"missing"}">🪙 ${n.price} 金币</span>
        </div>
        <button class="toy-btn craft-btn" ${i?"":"disabled"}>
          ${i?"购买":"金币不足"}
        </button>
      `,o.querySelector(".craft-btn").addEventListener("click",()=>{if(!((t.inv.gold||0)<n.price)){t.inv.gold-=n.price;for(const[r,a]of Object.entries(n.give))t.addItem(r,a);t.saveToLocal(),this.audio.playPickup(),this.showToast(`🐢 从老海龟处购得：${n.name}！`),this.renderShop()}}),this.elShopGrid.appendChild(o)}}spawnFloatText(t,e,n="#ffe44d",i=!1){if(!this.camera||!this.elFloatLayer)return;const o=t.clone().project(this.camera);if(o.z>1)return;const r=(o.x*.5+.5)*window.innerWidth,a=(-o.y*.5+.5)*window.innerHeight,l=document.createElement("div");l.className="float-text"+(i?" crit":""),l.textContent=e,l.style.left=`${r}px`,l.style.top=`${a}px`,l.style.color=n,l.style.setProperty("--drift-x",`${Math.round((Math.random()-.5)*46)}px`),this.elFloatLayer.appendChild(l),setTimeout(()=>{l.parentNode&&l.remove()},860)}updateCombo(t){if(this.elComboBadge){if(t<2){this.elComboBadge.classList.add("hidden");return}this.elComboNum.textContent=String(t),this.elComboSub.textContent=t>=8?"👑 无双海盗斩!":t>=5?"⚡ 狂暴连击!":"🔥 畅快连击",this.elComboBadge.classList.remove("hidden","pop"),this.elComboBadge.offsetWidth,this.elComboBadge.classList.add("pop"),this.comboResetTimer&&clearTimeout(this.comboResetTimer),this.comboResetTimer=setTimeout(()=>{this.elComboBadge.classList.add("hidden")},2600)}}showVictoryBanner(){this.elVictoryModal.classList.remove("hidden")}highlightTool(t){document.querySelectorAll(".hotbar-slot[data-tool]").forEach(e=>{e.classList.toggle("active",e.dataset.tool===t)})}setFishingBanner(t,e=!1){if(!t){this.elFishing.classList.add("hidden"),this.elFishing.classList.remove("bite");return}this.elFishing.textContent=t,this.elFishing.classList.remove("hidden"),this.elFishing.classList.toggle("bite",e)}showToast(t,e=3e3){const n=document.createElement("div");for(n.className="toast-item",n.textContent=t,this.elToastBox.appendChild(n);this.elToastBox.children.length>3;)this.elToastBox.removeChild(this.elToastBox.firstChild);setTimeout(()=>{n.parentNode&&n.remove()},e)}renderRecipes(){this.elRecipeGrid.innerHTML="";for(const t of uc){const e=this.survival.canCraftRecipe(t),n=t.once&&this.survival.completedOnce.has(t.id),i=document.createElement("div");i.className="recipe-card"+(n?" done":"");const o=Object.entries(t.cost).map(([a,l])=>{const c=this.survival.inv[a]||0,h=Ko[a]||{name:a,icon:"📦"};return`<span class="cost-tag ${c<l?"missing":""}">${h.icon} ${h.name} ${c}/${l}</span>`}).join("");i.innerHTML=`
        <div class="recipe-top">
          <span class="recipe-icon">${t.icon}</span>
          <span class="recipe-name">${t.name}</span>
        </div>
        <div class="recipe-desc">${t.desc}</div>
        <div class="recipe-costs">${o}</div>
        <button class="toy-btn craft-btn" ${e.ok?"":"disabled"}>
          ${n?"✅ 已完成":e.ok?"立即制作 / 建造":e.reason}
        </button>
      `,i.querySelector(".craft-btn").addEventListener("click",()=>{const a=this.survival.craft(t.id,{onBuild:l=>{var c,h;return(h=(c=this.callbacks).onBuild)==null?void 0:h.call(c,l)},onUpgradeSword:()=>{var l,c;document.getElementById("slot-sword-name").textContent="精钢刀",(c=(l=this.callbacks).onUpgradeSword)==null||c.call(l)},onUpgradeShip:l=>{var c,h;return(h=(c=this.callbacks).onUpgradeShip)==null?void 0:h.call(c,l)},onToast:l=>this.showToast(l)});a.ok&&(this.audio.playBuild(),this.showToast(`✨ ${a.msg}`),this.renderRecipes())}),this.elRecipeGrid.appendChild(i)}}playTransition(t){this.elSceneFade.classList.add("active"),setTimeout(()=>{t==null||t(),setTimeout(()=>{this.elSceneFade.classList.remove("active")},120)},240)}updateHud(t,e,n,i,o,r,a,l){var p,_;if(!this.gameStarted)return;const c=this.survival,h=!!(o!=null&&o.inDungeon||a!=null&&a.inDungeon||l!=null&&l.inDungeon);this.elBarHp.style.width=`${c.hp/c.maxHp*100}%`,this.elTxtHp.textContent=Math.ceil(c.hp),this.elBarEnergy.style.width=`${c.energy/c.maxEnergy*100}%`,this.elTxtEnergy.textContent=Math.ceil(c.energy),this.elBarShip.style.width=`${c.shipHp/c.shipMaxHp*100}%`,this.elTxtShip.textContent=`T${c.shipTier}`;const u=i==null?void 0:i.getHudStatus();u&&!h?(this.elBossWrap.classList.remove("hidden"),this.elBossName.textContent=u.name,this.elBossFill.style.width=`${u.hp/u.maxHp*100}%`):this.elBossWrap.classList.add("hidden");const d=o==null?void 0:o.getHudProgress(),f=a==null?void 0:a.getHudProgress(),g=l==null?void 0:l.getHudProgress();if(d)this.elDungeonBar.classList.remove("hidden"),this.elDgTitle.textContent="🏛️ 海盗王微缩地牢",this.elDgBlock.textContent="📦 推箱压板",this.elDgBraziers.textContent="🔥 点燃双火盆",this.elDgGuards.textContent="💀 击败守卫",this.elDgBlock.classList.toggle("solved",d.block),this.elDgBraziers.classList.toggle("solved",d.braziers),this.elDgGuards.classList.toggle("solved",d.guards);else if(f||g){const y=f||g;this.elDungeonBar.classList.remove("hidden"),this.elDgTitle.textContent=y.title,this.elDgBlock.textContent=y.items[0].label,this.elDgBraziers.textContent=y.items[1].label,this.elDgGuards.textContent=y.items[2].label,this.elDgBlock.classList.toggle("solved",y.items[0].done),this.elDgBraziers.classList.toggle("solved",y.items[1].done),this.elDgGuards.classList.toggle("solved",y.items[2].done)}else this.elDungeonBar.classList.add("hidden");document.getElementById("gem-emerald").classList.toggle("collected",c.gems.gem_emerald),document.getElementById("gem-ruby").classList.toggle("collected",c.gems.gem_ruby),document.getElementById("gem-sapphire").classList.toggle("collected",c.gems.gem_sapphire),this.elGemPlaced.textContent=`祭坛 ${c.getPlacedGemCount()}/3`;const m=["wood","stone","iron","coconut","fish","cookedFish","potion","bomb","gold"].map(y=>{const x=Ko[y];return`<span class="inv-chip" title="${x.name}">${x.icon} ${c.inv[y]||0}</span>`}).join("");if(this._lastInvHtml!==m&&(this._lastInvHtml=m,this.elInvBar.innerHTML=m),this.elSlotBombName&&(this.elSlotBombName.textContent=`炸弹(${c.inv.bomb||0})`),this.elIslandName.textContent=o!=null&&o.inDungeon?"海盗王微缩地牢":a!=null&&a.inDungeon?"火山熔岩神殿":l!=null&&l.inDungeon?"迷雾幽灵沉船":t.currentIslandName,this.elTimeIcon.textContent=o!=null&&o.inDungeon?"🏛️":a!=null&&a.inDungeon?"🌋":l!=null&&l.inDungeon?"👻":e.isRaining?"🌦️":n>.45?"🌙":n>.15?"🌅":"☀️",t.currentInteract)if(this.elInteract.textContent=t.currentInteract.label,this.elInteract.classList.remove("hidden"),this.elTouchInteract&&t.currentInteract.type!=="sailHint"&&t.currentInteract.type!=="hint"){const y=t.currentInteract.label.replace(/^\[E\]\s*/,"").slice(0,10);this.elTouchInteract.textContent=`⚡ ${y}`,this.elTouchInteract.classList.remove("hidden")}else(p=this.elTouchInteract)==null||p.classList.add("hidden");else this.elInteract.classList.add("hidden"),(_=this.elTouchInteract)==null||_.classList.add("hidden");this.elTouchAction&&(this.elTouchAction.textContent=t.mode==="sail"?"🔥 开炮":t.mode==="fishing"?"🎣 拉竿":"⚔️ 攻击"),this.drawMinimap(t,e,i,o,r,a,l)}drawMinimap(t,e,n,i,o,r,a){const l=this.minimapCtx,c=this.minimapCanvas.width,h=this.minimapCanvas.height,u=c/2,d=h/2,f=.62;if(l.clearRect(0,0,c,h),i!=null&&i.inDungeon||r!=null&&r.inDungeon||a!=null&&a.inDungeon){const I=!!(r!=null&&r.inDungeon),S=!!(a!=null&&a.inDungeon),M=I?-320:S?0:320,L=S?-320:0,k=I?r.gateOpened:S?a.gateOpened:i.gateOpened;l.fillStyle=I?"#261015":S?"#0e222b":"#1b172b",l.fillRect(0,0,c,h),l.strokeStyle=I?"#ff6a33":S?"#42ffd2":"#d9a74a",l.lineWidth=3,l.strokeRect(24,24,96,96),l.strokeStyle=k?"#3ce874":"#ff5566",l.beginPath(),l.moveTo(24,54),l.lineTo(120,54),l.stroke(),l.fillStyle="#ffdf4d",l.beginPath(),l.arc(u,38,4.5,0,Math.PI*2),l.fill();const H=u+(t.playerPos.x-M)*4,O=d+(t.playerPos.z-L)*4.4;l.fillStyle="#ff3b4e",l.strokeStyle="#fff",l.lineWidth=1.6,l.beginPath(),l.arc(H,O,4.5,0,Math.PI*2),l.fill(),l.stroke();return}const g=l.createRadialGradient(u,d,8,u,d,u);g.addColorStop(0,"#30cfe0"),g.addColorStop(1,"#1279b0"),l.fillStyle=g,l.fillRect(0,0,c,h),l.strokeStyle="rgba(255,255,255,0.18)",l.lineWidth=1,l.beginPath(),l.arc(u,d,34,0,Math.PI*2),l.arc(u,d,58,0,Math.PI*2),l.stroke();const v=u+fs.x*f,m=d+fs.z*f;l.strokeStyle=(n==null?void 0:n.state)==="defeated"?"rgba(180,140,220,0.35)":"#d470ff",l.fillStyle=(n==null?void 0:n.state)==="defeated"?"rgba(120,60,180,0.12)":"rgba(180,60,255,0.28)",l.lineWidth=2,l.beginPath(),l.arc(v,m,9.5,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle="#ff578c",l.beginPath(),l.arc(v,m,3.2,0,Math.PI*2),l.fill();for(const I of Un){const S=u+I.x*f,M=d+I.z*f,L=I.radius*f;l.fillStyle="rgba(130, 245, 232, 0.45)",l.beginPath(),l.arc(S,M,L+3.5,0,Math.PI*2),l.fill(),l.fillStyle="#"+I.colorSand.toString(16).padStart(6,"0"),l.beginPath(),l.arc(S,M,L,0,Math.PI*2),l.fill(),l.fillStyle="#"+I.colorGrass.toString(16).padStart(6,"0"),l.beginPath(),l.arc(S+I.hillOffsetX*f,M+I.hillOffsetZ*f,I.hillRadius*f,0,Math.PI*2),l.fill()}const p=(I,S,M)=>{const L=u+I*f,k=d+S*f;l.fillStyle=M,l.strokeStyle="#fff",l.lineWidth=1.2,l.beginPath(),l.moveTo(L,k-4.2),l.lineTo(L+4.2,k),l.lineTo(L,k+4.2),l.lineTo(L-4.2,k),l.closePath(),l.fill(),l.stroke()};p(yn.x,yn.z,"#ff8c24"),p(Mn.x,Mn.z,"#ff384c"),p(wn.x,wn.z,"#42ffd2");for(const I of e.chests){if(I.opened)continue;const S=u+I.x*f,M=d+I.z*f;l.fillStyle=I.loot.gemId?"#ffea47":"#ffad33",l.beginPath(),l.arc(S,M,I.loot.gemId?3.5:2.2,0,Math.PI*2),l.fill()}if(o)for(const I of o.ships){if(!I.alive)continue;const S=u+I.x*f,M=d+I.z*f;l.fillStyle="#24151c",l.strokeStyle="#ff4258",l.lineWidth=1.8,l.beginPath(),l.arc(S,M,3.8,0,Math.PI*2),l.fill(),l.stroke()}const _=u+t.shipPos.x*f,y=d+t.shipPos.z*f;l.fillStyle="#ffffff",l.strokeStyle="#5c3314",l.lineWidth=1.5,l.beginPath(),l.arc(_,y,4.2,0,Math.PI*2),l.fill(),l.stroke();const x=t.getFocusPosition(),C=u+x.x*f,E=d+x.z*f,R=-Math.PI/2-(t.cameraYaw||0);l.fillStyle="rgba(255, 255, 255, 0.28)",l.beginPath(),l.moveTo(C,E),l.arc(C,E,19,R-.45,R+.45),l.closePath(),l.fill(),l.fillStyle="#ff3b4e",l.strokeStyle="#ffffff",l.lineWidth=1.8,l.beginPath(),l.arc(C,E,4.5,0,Math.PI*2),l.fill(),l.stroke()}}const ig=document.getElementById("game-container"),Ne=new x0(ig),Ce=Ne.scene,sg=new _0(Ce),tn=new y0(Ce),xc=new M0(Ce,26),mi=new w0,_n=new q0(Ce),zr=new Z0(Ce,tn,mi),Di=new $0(Ce,_n,tn,mi),Br=new J0(Ce,_n,tn,mi),Ui=new j0(Ce,_n,tn,mi),Ni=new Q0(Ce,_n,tn,mi),pi=T0();Ce.add(pi.root);const ln=P0();Ce.add(ln.root);const Ae=new tg,_c=Ae.loadFromLocal();var Sl;if(_c){for(const[s,t]of Object.entries(Ae.built))t&&_n.revealBuilding(s,null);if(Ae.shipTier>1&&ln.setTier(Ae.shipTier),ln.applyCustomization(Ae.shipCustom),ln.syncCrewVisibility(Ae.crew),Ae.swordLevel>=3){pi.upgradeKingSwordVisual();const s=document.getElementById("slot-sword-name");s&&(s.textContent="海盗王刃")}else if(Ae.swordLevel===2){pi.upgradeSwordVisual();const s=document.getElementById("slot-sword-name");s&&(s.textContent="精钢刀")}for(const[s,t]of Object.entries(Ae.gemsPlaced))t&&((Sl=_n.totemAltar)!=null&&Sl.gemSlots[s])&&(_n.totemAltar.gemSlots[s].visible=!0)}let Or=0,ci=0,kr=.01;const ao=new A;let ps=0,zi=0,lo=1;const yc=40;let qs=yc,ms=0;const eo={shake(s=.3,t=.15,e=null){(s>=Or||ci<=0)&&(Or=s,ci=t,kr=Math.max(.01,t),e?ao.copy(e).normalize():ao.set(0,0,0))},hitStop(s=.045){ps=Math.max(ps,s)},slowMo(s=.16,t=.35){zi=Math.max(zi,s),lo=Math.min(lo,t)},fovKick(s=-2.6){ms=Math.min(ms,s)}};let Lt=null;const $n=new ng(Ae,mi,{onStartGame:()=>{_c&&$n.showToast("💾 已自动读取存档！鼠标左键支持指哪打哪 3 段连击，按 [U] 招募萌宠船员",4600)},onSelectTool:s=>Lt==null?void 0:Lt.selectTool(s),onThrowBomb:()=>Lt==null?void 0:Lt.throwBomb(),onRecruitCrew:()=>{ln.syncCrewVisibility(Ae.crew),eo.shake(.28,.16),tn.spawnBurst(Lt.shipPos.clone().add(new A(0,2,0)),{count:22,color:16768845,shape:"star",speed:5.5,upSpeed:7,emissive:!0})},onShipCustomChange:()=>{ln.applyCustomization(Ae.shipCustom),tn.spawnHitImpact(Lt.shipPos.clone().add(new A(0,1.8,0)),{color:5439456,isCrit:!0})},onTouchMove:(s,t)=>{Lt&&(Lt.touchMove.x=s,Lt.touchMove.y=t)},onTouchRotate:s=>{Lt&&(Lt.cameraYaw+=s)},onTouchZoom:s=>{Lt&&(Lt.cameraZoom=zt.clamp(Lt.cameraZoom+s,.72,1.38))},onTouchAction:()=>Lt==null?void 0:Lt.triggerPrimaryAction(),onTouchJump:()=>Lt==null?void 0:Lt.triggerJump(),onTouchInteract:()=>Lt==null?void 0:Lt.triggerInteract(),onTouchRoll:()=>Lt==null?void 0:Lt.triggerRoll(),onBuild:s=>{_n.revealBuilding(s,tn),eo.shake(.32,.16),Ae.saveToLocal()},onUpgradeSword:()=>{pi.upgradeSwordVisual(),Ae.saveToLocal(),tn.spawnBurst(Lt.playerPos.clone().add(new A(0,1.2,0)),{count:18,color:7402495,shape:"star",speed:5,upSpeed:6,emissive:!0})},onUpgradeShip:s=>{ln.setTier(s),ln.applyCustomization(Ae.shipCustom),eo.shake(.42,.22),Ae.saveToLocal(),tn.spawnBurst(Lt.shipPos.clone().add(new A(0,2,0)),{count:26,color:16768845,shape:"star",speed:6.5,upSpeed:7.5,scale:1.4,emissive:!0})},onRestMorning:()=>{Ne.setMorning(),Ae.saveToLocal()}});$n.camera=Ne.camera;Lt=new eg(Ce,_n,pi,ln,Ae,tn,mi,$n,zr,Di,Br,Ui,Ni,eo,xc,Ne.camera);const rs=new A(4,1,8),as=new A(0,24,30);let wl="overworld";const og=new sc;let Ye=0;function Mc(){requestAnimationFrame(Mc);const s=Math.min(.05,og.getDelta());let t=s,e=!1;ps>0?(ps=Math.max(0,ps-s),t=0,e=!0):zi>0&&(zi=Math.max(0,zi-s),t=s*lo,zi<=0&&(lo=1)),Ye+=t;const n=$n.gameStarted,i=Di.inDungeon||Ui.inDungeon||Ni.inDungeon,o=Di.inDungeon?"home_dg":Ui.inDungeon?"volcano_dg":Ni.inDungeon?"ghost_dg":"overworld";let r=!1;if(n)t>0&&(r=Lt.update(t,Ye),Ae.update(t,r,l=>$n.showToast(l)),i||(zr.update(t,Ye,Lt.shipPos,Lt.mode==="sail",(l,c)=>Lt.hurtShip(l,c),(l,c)=>$n.showToast(l,c)),Br.update(t,Ye,Ne.camera,Lt.shipPos,Lt.mode==="sail",(l,c)=>Lt.hurtShip(l,c))),Di.update(t,Ye,Lt.playerPos,Lt.invulnTimer,(l,c)=>Lt.hurtPlayer(l,c)),Ui.update(t,Ye,Lt.playerPos,Lt.invulnTimer,(l,c)=>Lt.hurtPlayer(l,c)),Ni.update(t,Ye,Lt.playerPos,Lt.invulnTimer,(l,c)=>Lt.hurtPlayer(l,c)));else{const l=Ye*.22+.5,c=new A(4,.8,7);Ne.camera.position.set(c.x+Math.sin(l)*28,20.5,c.z+Math.cos(l)*28),Ne.camera.lookAt(c),ln.root.position.y=Math.sin(Ye*2.2)*.14,ln.hullPivot.rotation.z=Math.sin(Ye*1.7)*.04,ln.updateCrewAnim(Ye);const h=Math.sin(Ye*9)*.25;pi.pLeftWing.rotation.z=h,pi.pRightWing.rotation.z=-h}const a=Lt.getFocusPosition();if(t>0&&(_n.update(t,Ye,tn,a,i,(l,c,h)=>Lt.damageEnemy(l,c,h),l=>{n&&$n.showToast(l,3200)}),Ne.update(t,a,n&&!i),sg.update(t,Ne.nightFactor,Lt.shipPos,Math.abs(Lt.shipSpeed)),tn.update(t,Ye,i?0:Ne.nightFactor,a)),xc.update(e?s*.15:s,Ne.camera),Di.inDungeon?(Ce.background.setHex(1183772),Ce.fog.density=5e-4):Ui.inDungeon?(Ce.background.setHex(1707026),Ce.fog.density=5e-4):Ni.inDungeon?(Ce.background.setHex(726817),Ce.fog.density=5e-4):Ce.fog.density=.0052,n){const l=Lt.mode==="sail",c=Lt.cameraZoom||1,h=(i?19.5:l?26.5:18.5)*c,u=(i?14.5:l?25:17.5)*c,d=Lt.cameraYaw||0,f=new A(a.x,a.y+.85,a.z),g=new A(a.x+Math.sin(d)*u,a.y+h,a.z+Math.cos(d)*u);o!==wl?(wl=o,rs.copy(f),as.copy(g)):(rs.lerp(f,Math.min(1,s*8)),as.lerp(g,Math.min(1,s*7.5)));const v=yc+ms;ms=zt.lerp(ms,0,Math.min(1,s*9.5)),Math.abs(qs-v)>.02&&(qs=zt.lerp(qs,v,Math.min(1,s*18)),Ne.camera.fov=qs,Ne.camera.updateProjectionMatrix());let m=0,p=0,_=0;if(ci>0){ci=Math.max(0,ci-s);const y=Math.pow(ci/kr,1.3),x=Or*y,C=Math.sin((1-ci/kr)*Math.PI*3)*x;m=(Math.random()-.5)*1.4*x+ao.x*C*.9,p=(Math.random()-.5)*1.3*x,_=(Math.random()-.5)*1.4*x+ao.z*C*.9}e&&(m+=(Math.random()-.5)*.14,p+=(Math.random()-.5)*.12),Ne.camera.position.set(as.x+m,as.y+p,as.z+_),Ne.camera.lookAt(rs.x+m*.4,rs.y+p*.4,rs.z+_*.4),$n.updateHud(Lt,_n,Ne.nightFactor,zr,Di,Br,Ui,Ni)}Ne.render()}Mc();

(()=>{var Zd=0,gu=1,$d=2;var wf=1,vh=2,mi=3,Gi=0,Ke=1,Xn=2,ei=0,Hi=1,nr=2,_u=3,xu=4,Jd=5,us=100,Kd=101,Qd=102,jd=103,tp=104,ep=200,np=201,ip=202,sp=203,Yl=204,Zl=205,rp=206,ap=207,op=208,lp=209,cp=210,hp=211,up=212,fp=213,dp=214,$l=0,Jl=1,Kl=2,ir=3,Ql=4,jl=5,tc=6,ec=7,yh=0,pp=1,mp=2,Vi=0,Mh=1,bh=2,Sh=3,jr=4,gp=5,Eh=6,wh=7;var Tf=300,sr=301,rr=302,nc=303,ic=304,So=306,ar=1e3,ps=1001,sc=1002,yn=1003,_p=1004;var ga=1005;var jn=1006,dl=1007;var ms=1008;var vi=1009,Af=1010,Rf=1011,qr=1012,Th=1013,gs=1014,ti=1015,bn=1016,Ah=1017,Rh=1018,or=1020,Cf=35902,If=1021,Pf=1022,qn=1023,Lf=1024,Uf=1025,js=1026,lr=1027,Ch=1028,Ih=1029,Df=1030,Ph=1031;var Lh=1033,Va=33776,Ga=33777,Wa=33778,Xa=33779,rc=35840,ac=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,_c=37813,xc=37814,vc=37815,yc=37816,Mc=37817,bc=37818,Sc=37819,Ec=37820,wc=37821,qa=36492,Tc=36494,Ac=36495,Nf=36283,Rc=36284,Cc=36285,Ic=36286;var Ya=2300,Pc=2301,pl=2302,vu=2400,yu=2401,Mu=2402;var xp=3200,vp=3201;var Uh=0,yp=1,ki="",sn="srgb",pr="srgb-linear",Eo="linear",re="srgb";var Os=7680;var bu=519,Mp=512,bp=513,Sp=514,Ff=515,Ep=516,wp=517,Tp=518,Ap=519,Su=35044;var Eu="300 es",_i=2e3,Za=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,Lc=180/Math.PI;function ta(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Rp(i,t){return(i%t+t)%t}function gl(i,t,e){return(1-e)*i+e*t}function Dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(t,e,n,s,r,a,o,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,l)}set(t,e,n,s,r,a,o,h,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],u=n[7],f=n[2],p=n[5],_=n[8],x=s[0],g=s[3],d=s[6],A=s[1],m=s[4],M=s[7],U=s[2],E=s[5],b=s[8];return r[0]=a*x+o*A+h*U,r[3]=a*g+o*m+h*E,r[6]=a*d+o*M+h*b,r[1]=l*x+c*A+u*U,r[4]=l*g+c*m+u*E,r[7]=l*d+c*M+u*b,r[2]=f*x+p*A+_*U,r[5]=f*g+p*m+_*E,r[8]=f*d+p*M+_*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-n*r*c+n*o*h+s*r*l-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=c*a-o*l,f=o*h-c*r,p=l*r-a*h,_=e*u+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=u*x,t[1]=(s*l-c*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(c*e-s*h)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*h-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+t,-s*l,s*h,-s*(-l*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_l=new zt;function Of(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=$a("canvas");return i.style.display="block",i}var wu={};function Hr(i){i in wu||(wu[i]=!0,console.warn(i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xt={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tu=[.64,.33,.3,.6,.15,.06],Au=[.2126,.7152,.0722],Ru=[.3127,.329],Cu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt.define({[pr]:{primaries:Tu,whitePoint:Ru,transfer:Eo,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:Au,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:Tu,whitePoint:Ru,transfer:re,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:Au,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var Bs,Uc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=$a("canvas")),Bs.width=t.width,Bs.height=t.height;let n=Bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$a("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,Ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ta(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dp=0,fn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ps,s=ps,r=jn,a=ms,o=qn,h=vi,l=i.DEFAULT_ANISOTROPY,c=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ta(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Tf;fn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],c=h[4],u=h[8],f=h[1],p=h[5],_=h[9],x=h[2],g=h[6],d=h[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,M=(p+1)/2,U=(d+1)/2,E=(c+f)/4,b=(u+x)/4,T=(_+g)/4;return m>M&&m>U?m<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(m),s=E/n,r=b/n):M>U?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=T/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=b/r,s=T/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(u-x)/A,this.z=(f-c)/A,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ka=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(o===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(u!==x||h!==f||l!==p||c!==_){let g=1-o,d=h*f+l*p+c*_+u*x,A=d>=0?1:-1,m=1-d*d;if(m>Number.EPSILON){let U=Math.sqrt(m),E=Math.atan2(U,d*A);g=Math.sin(g*E)/U,o=Math.sin(o*E)/U}let M=o*A;if(h=h*g+f*M,l=l*g+p*M,c=c*g+_*M,u=u*g+x*M,g===1-o){let U=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=U,l*=U,c*=U,u*=U}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],l=n[s+2],c=n[s+3],u=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+c*u+h*p-l*f,t[e+1]=h*_+c*f+l*u-o*p,t[e+2]=l*_+c*p+o*f-h*u,t[e+3]=c*_-o*u-h*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(s/2),u=o(r/2),f=h(n/2),p=h(s/2),_=h(r/2);switch(a){case"XYZ":this._x=f*c*u+l*p*_,this._y=l*p*u-f*c*_,this._z=l*c*_+f*p*u,this._w=l*c*u-f*p*_;break;case"YXZ":this._x=f*c*u+l*p*_,this._y=l*p*u-f*c*_,this._z=l*c*_-f*p*u,this._w=l*c*u+f*p*_;break;case"ZXY":this._x=f*c*u-l*p*_,this._y=l*p*u+f*c*_,this._z=l*c*_+f*p*u,this._w=l*c*u-f*p*_;break;case"ZYX":this._x=f*c*u-l*p*_,this._y=l*p*u+f*c*_,this._z=l*c*_-f*p*u,this._w=l*c*u+f*p*_;break;case"YZX":this._x=f*c*u+l*p*_,this._y=l*p*u+f*c*_,this._z=l*c*_-f*p*u,this._w=l*c*u-f*p*_;break;case"XZY":this._x=f*c*u-l*p*_,this._y=l*p*u-f*c*_,this._z=l*c*_+f*p*u,this._w=l*c*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],l=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-h)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(c-h)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=n*c+a*o+s*l-r*h,this._y=s*c+a*h+r*o-n*l,this._z=r*c+a*l+n*h-s*o,this._w=a*c-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-e)*c)/l,f=Math.sin(e*c)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,l=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+h*l+a*u-o*c,this.y=n+h*c+o*l-r*u,this.z=s+h*u+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new L,Pu=new In,yi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),xa.subVectors(this.max,Nr),zs.subVectors(t.a,Nr),ks.subVectors(t.b,Nr),Hs.subVectors(t.c,Nr),Di.subVectors(ks,zs),Ni.subVectors(Hs,ks),ss.subVectors(zs,Hs);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ss.z,ss.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ss.z,0,-ss.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ss.y,ss.x,0];return!yl(e,zs,ks,Hs,xa)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,zs,ks,Hs,xa))?!1:(va.crossVectors(Di,Ni),e=[va.x,va.y,va.z],yl(e,zs,ks,Hs,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,_a=new yi,zs=new L,ks=new L,Hs=new L,Di=new L,Ni=new L,ss=new L,Nr=new L,xa=new L,va=new L,rs=new L;function yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),h=t.dot(rs),l=e.dot(rs),c=n.dot(rs);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var Np=new yi,Fr=new L,Ml=new L,Xi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Ml)),this.expandByPoint(Fr.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new L,bl=new L,ya=new L,Fi=new L,Sl=new L,Ma=new L,El=new L,Qa=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bl.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ya),o=Fi.dot(this.direction),h=-Fi.dot(ya),l=Fi.lengthSq(),c=Math.abs(1-a*a),u,f,p,_;if(c>0)if(u=a*h-o,f=a*o-h,_=r*c,u>=0)if(f>=-_)if(f<=_){let x=1/c;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*h)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*h)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*h)+l;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-h),r),p=-u*u+f*(f+2*h)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-h),r),p=f*(f+2*h)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-h),r),p=-u*u+f*(f+2*h)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bl).addScaledVector(ya,f),p}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){Sl.subVectors(e,t),Ma.subVectors(n,t),El.crossVectors(Sl,Ma);let a=this.direction.dot(El),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,t);let h=o*this.direction.dot(Ma.crossVectors(Fi,Ma));if(h<0)return null;let l=o*this.direction.dot(Sl.cross(Fi));if(l<0||h+l>a)return null;let c=-o*Fi.dot(El);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class i{constructor(t,e,n,s,r,a,o,h,l,c,u,f,p,_,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,l,c,u,f,p,_,x,g)}set(t,e,n,s,r,a,o,h,l,c,u,f,p,_,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=h,d[2]=l,d[6]=c,d[10]=u,d[14]=f,d[3]=p,d[7]=_,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*c,p=a*u,_=o*c,x=o*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=p+_*l,e[5]=f-x*l,e[9]=-o*h,e[2]=x-f*l,e[6]=_+p*l,e[10]=a*h}else if(t.order==="YXZ"){let f=h*c,p=h*u,_=l*c,x=l*u;e[0]=f+x*o,e[4]=_*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-_,e[6]=x+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*c,p=h*u,_=l*c,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*c,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*c,p=a*u,_=o*c,x=o*u;e[0]=h*c,e[4]=_*l-p,e[8]=f*l+x,e[1]=h*u,e[5]=x*l+f,e[9]=p*l-_,e[2]=-l,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,p=a*l,_=o*h,x=o*l;e[0]=h*c,e[4]=x-f*u,e[8]=_*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=p*u+_,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*h,p=a*l,_=o*h,x=o*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=f*u+x,e[5]=a*c,e[9]=p*u-_,e[2]=_*u-p,e[6]=o*c,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Oi.crossVectors(n,xn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Oi.crossVectors(n,xn)),Oi.normalize(),ba.crossVectors(xn,Oi),s[0]=Oi.x,s[4]=ba.x,s[8]=xn.x,s[1]=Oi.y,s[5]=ba.y,s[9]=xn.y,s[2]=Oi.z,s[6]=ba.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],u=n[5],f=n[9],p=n[13],_=n[2],x=n[6],g=n[10],d=n[14],A=n[3],m=n[7],M=n[11],U=n[15],E=s[0],b=s[4],T=s[8],y=s[12],v=s[1],C=s[5],N=s[9],B=s[13],G=s[2],Y=s[6],W=s[10],tt=s[14],X=s[3],at=s[7],mt=s[11],yt=s[15];return r[0]=a*E+o*v+h*G+l*X,r[4]=a*b+o*C+h*Y+l*at,r[8]=a*T+o*N+h*W+l*mt,r[12]=a*y+o*B+h*tt+l*yt,r[1]=c*E+u*v+f*G+p*X,r[5]=c*b+u*C+f*Y+p*at,r[9]=c*T+u*N+f*W+p*mt,r[13]=c*y+u*B+f*tt+p*yt,r[2]=_*E+x*v+g*G+d*X,r[6]=_*b+x*C+g*Y+d*at,r[10]=_*T+x*N+g*W+d*mt,r[14]=_*y+x*B+g*tt+d*yt,r[3]=A*E+m*v+M*G+U*X,r[7]=A*b+m*C+M*Y+U*at,r[11]=A*T+m*N+M*W+U*mt,r[15]=A*y+m*B+M*tt+U*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],f=t[10],p=t[14],_=t[3],x=t[7],g=t[11],d=t[15];return _*(+r*h*u-s*l*u-r*o*f+n*l*f+s*o*p-n*h*p)+x*(+e*h*p-e*l*f+r*a*f-s*a*p+s*l*c-r*h*c)+g*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*c-n*l*c)+d*(-s*o*c-e*h*u+e*o*f+s*a*u-n*a*f+n*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],f=t[10],p=t[11],_=t[12],x=t[13],g=t[14],d=t[15],A=u*g*l-x*f*l+x*h*p-o*g*p-u*h*d+o*f*d,m=_*f*l-c*g*l-_*h*p+a*g*p+c*h*d-a*f*d,M=c*x*l-_*u*l+_*o*p-a*x*p-c*o*d+a*u*d,U=_*u*h-c*x*h-_*o*f+a*x*f+c*o*g-a*u*g,E=e*A+n*m+s*M+r*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return t[0]=A*b,t[1]=(x*f*r-u*g*r-x*s*p+n*g*p+u*s*d-n*f*d)*b,t[2]=(o*g*r-x*h*r+x*s*l-n*g*l-o*s*d+n*h*d)*b,t[3]=(u*h*r-o*f*r-u*s*l+n*f*l+o*s*p-n*h*p)*b,t[4]=m*b,t[5]=(c*g*r-_*f*r+_*s*p-e*g*p-c*s*d+e*f*d)*b,t[6]=(_*h*r-a*g*r-_*s*l+e*g*l+a*s*d-e*h*d)*b,t[7]=(a*f*r-c*h*r+c*s*l-e*f*l-a*s*p+e*h*p)*b,t[8]=M*b,t[9]=(_*u*r-c*x*r-_*n*p+e*x*p+c*n*d-e*u*d)*b,t[10]=(a*x*r-_*o*r+_*n*l-e*x*l-a*n*d+e*o*d)*b,t[11]=(c*o*r-a*u*r-c*n*l+e*u*l+a*n*p-e*o*p)*b,t[12]=U*b,t[13]=(c*x*s-_*u*s+_*n*f-e*x*f-c*n*g+e*u*g)*b,t[14]=(_*o*s-a*x*s-_*n*h+e*x*h+a*n*g-e*o*g)*b,t[15]=(a*u*s-c*o*s+c*n*h-e*u*h-a*n*f+e*o*f)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,c*o+n,c*h-s*a,0,l*h-s*o,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,l=r+r,c=a+a,u=o+o,f=r*l,p=r*c,_=r*u,x=a*c,g=a*u,d=o*u,A=h*l,m=h*c,M=h*u,U=n.x,E=n.y,b=n.z;return s[0]=(1-(x+d))*U,s[1]=(p+M)*U,s[2]=(_-m)*U,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(f+d))*E,s[6]=(g+A)*E,s[7]=0,s[8]=(_+m)*b,s[9]=(g-A)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let l=1/r,c=1/a,u=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=c,Gn.elements[5]*=c,Gn.elements[6]*=c,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=_i){let h=this.elements,l=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(o===_i)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Za)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_i){let h=this.elements,l=1/(e-t),c=1/(n-s),u=1/(a-r),f=(e+t)*l,p=(n+s)*c,_,x;if(o===_i)_=(a+r)*u,x=-2*u;else if(o===Za)_=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*l,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*c,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=x,h[14]=-_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new L,Gn=new te,Fp=new L(0,0,0),Op=new L(1,1,1),Oi=new L,ba=new L,xn=new L,Lu=new te,Uu=new In,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],c=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Du=new L,Gs=new In,fi=new te,Sa=new L,Or=new L,zp=new L,kp=new In,Nu=new L(1,0,0),Fu=new L(0,1,0),Ou=new L(0,0,1),Bu={type:"added"},Hp={type:"removed"},Ws={type:"childadded",child:null},wl={type:"childremoved",child:null},Be=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Qe,n=new In,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Or,Sa,this.up):fi.lookAt(Sa,Or,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(fi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),l=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new L(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new L,di=new L,Tl=new L,pi=new L,Xs=new L,qs=new L,zu=new L,Al=new L,Rl=new L,Cl=new L,Il=new Re,Pl=new Re,Ll=new Re,fs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),di.subVectors(n,e),Tl.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(di),h=Wn.dot(Tl),l=di.dot(di),c=di.dot(Tl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*h-o*c)*f,_=(a*c-o*h)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,pi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,pi.x),h.addScaledVector(a,pi.y),h.addScaledVector(o,pi.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Ll.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),di.subVectors(t,e),Wn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Wn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),Al.subVectors(t,n);let h=Xs.dot(Al),l=qs.dot(Al);if(h<=0&&l<=0)return e.copy(n);Rl.subVectors(t,s);let c=Xs.dot(Rl),u=qs.dot(Rl);if(c>=0&&u<=c)return e.copy(s);let f=h*u-c*l;if(f<=0&&h>=0&&c<=0)return a=h/(h-c),e.copy(n).addScaledVector(Xs,a);Cl.subVectors(t,r);let p=Xs.dot(Cl),_=qs.dot(Cl);if(_>=0&&p<=_)return e.copy(r);let x=p*l-h*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(qs,o);let g=c*_-p*u;if(g<=0&&u-c>=0&&p-_>=0)return zu.subVectors(r,s),o=(u-c)/(u-c+(p-_)),e.copy(s).addScaledVector(zu,o);let d=1/(g+x+f);return a=x*d,o=f*d,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=Rp(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return Xt.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Xt.fromWorkingColorSpace(Je.copy(this),t),Math.round(Xe(Je.r*255,0,255))*65536+Math.round(Xe(Je.g*255,0,255))*256+Math.round(Xe(Je.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=sn){Xt.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(Ea);let n=gl(Bi.h,Ea.h,e),s=gl(Bi.s,Ea.s,e),r=gl(Bi.l,Ea.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new gt;gt.NAMES=Bf;var Vp=0,Mi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ta(),this.name="",this.blending=Hi,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Zl&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ni=class extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new L,wa=new ot,he=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Su&&(t.usage=this.usage),t}};var to=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=0,Cn=new te,Dl=new Be,Ys=new L,vn=new yi,Br=new yi,Ge=new L,Ie=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?eo:to)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(vn.min,Br.min),vn.expandByPoint(Ge),Ge.addVectors(vn.max,Br.max),vn.expandByPoint(Ge)):(vn.expandByPoint(Br.min),vn.expandByPoint(Br.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Ge.fromBufferAttribute(o,l),h&&(Ys.fromBufferAttribute(t,l),Ge.add(Ys)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let T=0;T<n.count;T++)o[T]=new L,h[T]=new L;let l=new L,c=new L,u=new L,f=new ot,p=new ot,_=new ot,x=new L,g=new L;function d(T,y,v){l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,v),c.sub(l),u.sub(l),p.sub(f),_.sub(f);let C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(x.copy(c).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(c,-_.x).multiplyScalar(C),o[T].add(x),o[y].add(x),o[v].add(x),h[T].add(g),h[y].add(g),h[v].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let T=0,y=A.length;T<y;++T){let v=A[T],C=v.start,N=v.count;for(let B=C,G=C+N;B<G;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let m=new L,M=new L,U=new L,E=new L;function b(T){U.fromBufferAttribute(s,T),E.copy(U);let y=o[T];m.copy(y),m.sub(U.multiplyScalar(U.dot(y))).normalize(),M.crossVectors(E,y);let C=M.dot(h[T])<0?-1:1;a.setXYZW(T,m.x,m.y,m.z,C)}for(let T=0,y=A.length;T<y;++T){let v=A[T],C=v.start,N=v.count;for(let B=C,G=C+N;B<G;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,h=new L,l=new L,c=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,_),h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(c),h.add(c),l.add(c),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,f=new l.constructor(h.length*c),p=0,_=0;for(let x=0,g=h.length;x<g;x++){o.isInterleavedBufferAttribute?p=h[x]*o.data.stride+o.offset:p=h[x]*c;for(let d=0;d<c;d++)f[_++]=l[p++]}return new he(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],l=t(h,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,u=l.length;c<u;c++){let f=l[c],p=t(f,n);h.push(p)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];c.push(p.toJSON(t.data))}c.length>0&&(s[h]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let f=0,p=u.length;f<p;f++)c.push(u[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new te,as=new Qa,Ta=new Xi,Hu=new L,Aa=new L,Ra=new L,Ca=new L,Nl=new L,Ia=new L,Vu=new L,Pa=new L,ae=class extends Be{constructor(t=new Ie,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ia.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=o[h],u=r[h];c!==0&&(Nl.fromBufferAttribute(u,t),a?Ia.addScaledVector(Nl,c):Ia.addScaledVector(Nl.sub(e),c))}e.add(Ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Ta.containsPoint(as.origin)===!1&&(as.intersectSphere(Ta,Hu)===null||as.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),as.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],d=a[g.materialIndex],A=Math.max(g.start,p.start),m=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=A,U=m;M<U;M+=3){let E=o.getX(M),b=o.getX(M+1),T=o.getX(M+2);s=La(this,d,t,n,l,c,u,E,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=_,d=x;g<d;g+=3){let A=o.getX(g),m=o.getX(g+1),M=o.getX(g+2);s=La(this,a,t,n,l,c,u,A,m,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],d=a[g.materialIndex],A=Math.max(g.start,p.start),m=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let M=A,U=m;M<U;M+=3){let E=M,b=M+1,T=M+2;s=La(this,d,t,n,l,c,u,E,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(h.count,p.start+p.count);for(let g=_,d=x;g<d;g+=3){let A=g,m=g+1,M=g+2;s=La(this,a,t,n,l,c,u,A,m,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,a,o){let h;if(t.side===Ke?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===Gi,o),h===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,a,o,h,l){i.getVertexPosition(o,Aa),i.getVertexPosition(h,Ra),i.getVertexPosition(l,Ca);let c=Wp(i,t,e,n,Aa,Ra,Ca,Vu);if(c){let u=new L;fs.getBarycoord(Vu,Aa,Ra,Ca,u),s&&(c.uv=fs.getInterpolatedAttribute(s,o,h,l,u,new ot)),r&&(c.uv1=fs.getInterpolatedAttribute(r,o,h,l,u,new ot)),a&&(c.normal=fs.getInterpolatedAttribute(a,o,h,l,u,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:h,c:l,normal:new L,materialIndex:0};fs.getNormal(Aa,Ra,Ca,f.normal),c.face=f,c.barycoord=u}return c}var _s=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],u=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2));function _(x,g,d,A,m,M,U,E,b,T,y){let v=M/b,C=U/T,N=M/2,B=U/2,G=E/2,Y=b+1,W=T+1,tt=0,X=0,at=new L;for(let mt=0;mt<W;mt++){let yt=mt*C-B;for(let kt=0;kt<Y;kt++){let ne=kt*v-N;at[x]=ne*A,at[g]=yt*m,at[d]=G,l.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[d]=E>0?1:-1,c.push(at.x,at.y,at.z),u.push(kt/b),u.push(1-mt/T),tt+=1}}for(let mt=0;mt<T;mt++)for(let yt=0;yt<b;yt++){let kt=f+yt+Y*mt,ne=f+yt+Y*(mt+1),Z=f+(yt+1)+Y*(mt+1),et=f+(yt+1)+Y*mt;h.push(kt,ne,et),h.push(ne,Z,et),X+=6}o.addGroup(p,X,y),p+=X,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Xp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var qi={clone:cr,merge:nn},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},no=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new L,Gu=new ot,Wu=new ot,rn=class extends no{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Gu,Wu),e.subVectors(Wu,Gu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,$s=1,Fc=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Zs,$s,t,e);s.layers=this.layers,this.add(s);let r=new rn(Zs,$s,t,e);r.layers=this.layers,this.add(r);let a=new rn(Zs,$s,t,e);a.layers=this.layers,this.add(a);let o=new rn(Zs,$s,t,e);o.layers=this.layers,this.add(o);let h=new rn(Zs,$s,t,e);h.layers=this.layers,this.add(h);let l=new rn(Zs,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},io=class extends fn{constructor(t,e,n,s,r,a,o,h,l,c){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,n,s,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oc=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ei});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=jn),new Fc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=new L,Zp=new L,$p=new zt,gi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fl.subVectors(n,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new Xi,Ua=new L,Yr=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],h=s[3],l=s[4],c=s[5],u=s[6],f=s[7],p=s[8],_=s[9],x=s[10],g=s[11],d=s[12],A=s[13],m=s[14],M=s[15];if(n[0].setComponents(h-r,f-l,g-p,M-d).normalize(),n[1].setComponents(h+r,f+l,g+p,M+d).normalize(),n[2].setComponents(h+a,f+c,g+_,M+A).normalize(),n[3].setComponents(h-a,f-c,g-_,M-A).normalize(),n[4].setComponents(h-o,f-u,g-x,M-m).normalize(),e===_i)n[5].setComponents(h+o,f+u,g+x,M+m).normalize();else if(e===Za)n[5].setComponents(o,u,x,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(o,h){let l=o.array,c=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,c),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,l){let c=h.array,u=h.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<u.length;p++){let _=u[f],x=u[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let x=u[p];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var ii=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),l=o+1,c=h+1,u=t/o,f=e/h,p=[],_=[],x=[],g=[];for(let d=0;d<c;d++){let A=d*f-a;for(let m=0;m<l;m++){let M=m*u-r;_.push(M,-A,0),x.push(0,0,1),g.push(m/o),g.push(1-d/h)}}for(let d=0;d<h;d++)for(let A=0;A<o;A++){let m=A+l*d,M=A+l*(d+1),U=A+1+l*(d+1),E=A+1+l*d;p.push(m,M,E),p.push(M,U,E)}this.setIndex(p),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,$0=`struct PhysicalMaterial {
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Sg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Kp,alphahash_pars_fragment:Qp,alphamap_fragment:jp,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:_0,color_pars_vertex:x0,color_vertex:v0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:b0,displacementmap_pars_vertex:S0,displacementmap_vertex:E0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:I0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:U0,fog_vertex:D0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:z0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:H0,lights_pars_begin:V0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:$0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:Q0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:fm,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:_m,normal_vertex:xm,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Sm,opaque_fragment:Em,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Rm,dithering_pars_fragment:Cm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Um,shadowmap_vertex:Dm,shadowmask_pars_fragment:Nm,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:zm,specularmap_fragment:km,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Gm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:$m,background_vert:Jm,background_frag:Km,backgroundCube_vert:Qm,backgroundCube_frag:jm,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:fg,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:_g,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:bg,meshtoon_frag:Sg,points_vert:Eg,points_frag:wg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},lt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Qn={basic:{uniforms:nn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:nn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:nn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:nn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:nn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:nn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:nn([lt.points,lt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:nn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:nn([lt.common,lt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:nn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:nn([lt.sprite,lt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:nn([lt.common,lt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:nn([lt.lights,lt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Qn.physical={uniforms:nn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Da={r:0,b:0,g:0},ls=new Qe,Ig=new te;function Pg(i,t,e,n,s,r,a){let o=new gt(0),h=r===!0?0:1,l,c,u=null,f=0,p=null;function _(A){let m=A.isScene===!0?A.background:null;return m&&m.isTexture&&(m=(A.backgroundBlurriness>0?e:t).get(m)),m}function x(A){let m=!1,M=_(A);M===null?d(o,h):M&&M.isColor&&(d(M,1),m=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,m){let M=_(m);M&&(M.isCubeTexture||M.mapping===So)?(c===void 0&&(c=new ae(new _s(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:cr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ls.copy(m.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(ls)),c.material.toneMapped=Xt.getTransfer(M.colorSpace)!==re,(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ae(new ii(2,2),new be({name:"BackgroundMaterial",uniforms:cr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(M.colorSpace)!==re,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function d(A,m){A.getRGB(Da,zf(i)),n.buffers.color.setClear(Da.r,Da.g,Da.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(A,m=1){o.set(A),h=m,d(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,d(o,h)},render:x,addToRenderList:g}}function Lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(v,C,N,B,G){let Y=!1,W=u(B,N,C);r!==W&&(r=W,l(r.object)),Y=p(v,B,N,G),Y&&_(v,B,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(v,C,N,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function h(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function u(v,C,N){let B=N.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let Y=G[C.id];Y===void 0&&(Y={},G[C.id]=Y);let W=Y[B];return W===void 0&&(W=f(h()),Y[B]=W),W}function f(v){let C=[],N=[],B=[];for(let G=0;G<e;G++)C[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,C,N,B){let G=r.attributes,Y=C.attributes,W=0,tt=N.getAttributes();for(let X in tt)if(tt[X].location>=0){let mt=G[X],yt=Y[X];if(yt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),mt===void 0||mt.attribute!==yt||yt&&mt.data!==yt.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function _(v,C,N,B){let G={},Y=C.attributes,W=0,tt=N.getAttributes();for(let X in tt)if(tt[X].location>=0){let mt=Y[X];mt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor));let yt={};yt.attribute=mt,mt&&mt.data&&(yt.data=mt.data),G[X]=yt,W++}r.attributes=G,r.attributesNum=W,r.index=B}function x(){let v=r.newAttributes;for(let C=0,N=v.length;C<N;C++)v[C]=0}function g(v){d(v,0)}function d(v,C){let N=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;N[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),G[v]!==C&&(i.vertexAttribDivisor(v,C),G[v]=C)}function A(){let v=r.newAttributes,C=r.enabledAttributes;for(let N=0,B=C.length;N<B;N++)C[N]!==v[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function m(v,C,N,B,G,Y,W){W===!0?i.vertexAttribIPointer(v,C,N,G,Y):i.vertexAttribPointer(v,C,N,B,G,Y)}function M(v,C,N,B){x();let G=B.attributes,Y=N.getAttributes(),W=C.defaultAttributeValues;for(let tt in Y){let X=Y[tt];if(X.location>=0){let at=G[tt];if(at===void 0&&(tt==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),tt==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){let mt=at.normalized,yt=at.itemSize,kt=t.get(at);if(kt===void 0)continue;let ne=kt.buffer,Z=kt.type,et=kt.bytesPerElement,Et=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===Th;if(at.isInterleavedBufferAttribute){let ht=at.data,Ut=ht.stride,Ft=at.offset;if(ht.isInstancedInterleavedBuffer){for(let Gt=0;Gt<X.locationSize;Gt++)d(X.location+Gt,ht.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)g(X.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Gt=0;Gt<X.locationSize;Gt++)m(X.location+Gt,yt/X.locationSize,Z,mt,Ut*et,(Ft+yt/X.locationSize*Gt)*et,Et)}else{if(at.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)d(X.location+ht,at.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ht=0;ht<X.locationSize;ht++)g(X.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht,yt/X.locationSize,Z,mt,yt*et,yt/X.locationSize*ht*et,Et)}}else if(W!==void 0){let mt=W[tt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(X.location,mt);break;case 3:i.vertexAttrib3fv(X.location,mt);break;case 4:i.vertexAttrib4fv(X.location,mt);break;default:i.vertexAttrib1fv(X.location,mt)}}}}A()}function U(){T();for(let v in n){let C=n[v];for(let N in C){let B=C[N];for(let G in B)c(B[G].object),delete B[G];delete C[N]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let N in C){let B=C[N];for(let G in B)c(B[G].object),delete B[G];delete C[N]}delete n[v.id]}function b(v){for(let C in n){let N=n[C];if(N[v.id]===void 0)continue;let B=N[v.id];for(let G in B)c(B[G].object),delete B[G];delete N[v.id]}}function T(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function Ug(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let _=0;_<u;_++)p+=c[_];e.update(p,n,1)}function h(l,c,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)a(l[_],c[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,u);let _=0;for(let x=0;x<u;x++)_+=c[x]*f[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==qn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==vi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ti&&!T)}function h(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:A,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:U,maxSamples:E}}function Ng(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gi,o=new zt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,p){let _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?c(null):l();else{let A=r?0:n,m=A*4,M=d.clippingState||null;h.value=M,M=c(_,f,m,p);for(let U=0;U!==m;++U)M[U]=e[U];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,p,_){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=h.value,_!==!0||g===null){let d=p+x*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<d)&&(g=new Float32Array(d));for(let m=0,M=p;m!==x;++m,M+=4)a.copy(u[m]).applyMatrix4(A,o),a.normal.toArray(g,M),g[M+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Fg(i){let t=new WeakMap;function e(a,o){return o===nc?a.mapping=sr:o===ic&&(a.mapping=rr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===nc||o===ic)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let l=new Oc(h.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hr=class extends no{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qs=4,Xu=[.125,.215,.35,.446,.526,.582],ds=20,Ol=new hr,qu=new gt,Bl=null,zl=0,kl=0,Hl=!1,hs=(1+Math.sqrt(5))/2,Js=1/hs,Yu=[new L(-hs,Js,0),new L(hs,Js,0),new L(-Js,0,hs),new L(Js,0,hs),new L(0,hs,-Js),new L(0,hs,Js),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bl,zl,kl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:bn,format:qn,colorSpace:pr,depthBuffer:!1},s=Zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ol)}_sceneToCubeUV(t,e,n,s){let o=new rn(90,1,e,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(qu),c.toneMapping=Vi,c.autoClear=!1;let p=new ni({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),_=new ae(new _s,p),x=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(qu),x=!0);for(let d=0;d<6;d++){let A=d%3;A===0?(o.up.set(0,h[d],0),o.lookAt(l[d],0,0)):A===1?(o.up.set(0,0,h[d]),o.lookAt(0,l[d],0)):(o.up.set(0,h[d],0),o.lookAt(0,0,l[d]));let m=this._cubeSize;Na(s,A*m,d>2?m:0,m,m),c.setRenderTarget(s),x&&c.render(_,o),c.render(t,o)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let h=this._cubeSize;Na(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(a,Ol)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yu[(s-r-1)%Yu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new ae(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ds-1),x=r/_,g=isFinite(r)?1+Math.floor(c*x):ds;g>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);let d=[],A=0;for(let b=0;b<ds;++b){let T=b/x,y=Math.exp(-T*T/2);d.push(y),b===0?A+=y:b<g&&(A+=2*y)}for(let b=0;b<d.length;b++)d[b]=d[b]/A;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:m}=this;f.dTheta.value=_,f.mipInt.value=m-n;let M=this._sizeLods[s],U=3*M*(s>m-Qs?s-m+Qs:0),E=4*(this._cubeSize-M);Na(e,U,E,3*M,2*M),h.setRenderTarget(e),h.render(u,Ol)}};function Og(i){let t=[],e=[],n=[],s=i,r=i-Qs+1+Xu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let h=1/o;a>i-Qs?h=Xu[a-i+Qs-1]:a===0&&(h=0),n.push(h);let l=1/(o-2),c=-l,u=1+l,f=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,_=6,x=3,g=2,d=1,A=new Float32Array(x*_*p),m=new Float32Array(g*_*p),M=new Float32Array(d*_*p);for(let E=0;E<p;E++){let b=E%3*2/3-1,T=E>2?0:-1,y=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];A.set(y,x*_*E),m.set(f,g*_*E);let v=[E,E,E,E,E,E];M.set(v,d*_*E)}let U=new Ie;U.setAttribute("position",new he(A,x)),U.setAttribute("uv",new he(m,g)),U.setAttribute("faceIndex",new he(M,d)),t.push(U),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zu(i,t,e){let n=new qe(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bg(i,t,e){let n=new Float32Array(ds),s=new L(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function $u(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ju(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function zg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let h=o.mapping,l=h===nc||h===ic,c=h===sr||h===rr;if(l||c){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ur(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||c&&p&&s(p)?(e===null&&(e=new ur(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function r(o){let h=o.target;h.removeEventListener("dispose",r);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function kg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hg(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let x=f.morphAttributes[_];for(let g=0,d=x.length;g<d;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function h(u){let f=u.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let _ in p){let x=p[_];for(let g=0,d=x.length;g<d;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,_=u.attributes.position,x=0;if(p!==null){let A=p.array;x=p.version;for(let m=0,M=A.length;m<M;m+=3){let U=A[m+0],E=A[m+1],b=A[m+2];f.push(U,E,E,b,b,U)}}else if(_!==void 0){let A=_.array;x=_.version;for(let m=0,M=A.length/3-1;m<M;m+=3){let U=m+0,E=m+1,b=m+2;f.push(U,E,E,b,b,U)}}else return;let g=new(Of(f)?eo:to)(f,1);g.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function c(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:h,getWireframeAttribute:c}}function Vg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function h(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*a,_),e.update(p,n,_))}function c(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let g=0;for(let d=0;d<_;d++)g+=p[d];e.update(g,n,1)}function u(f,p,_,x){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,_);let d=0;for(let A=0;A<_;A++)d+=p[A]*x[A];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wg(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==u){let y=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],m=0;p===!0&&(m=1),_===!0&&(m=2),x===!0&&(m=3);let M=o.attributes.position.count*m,U=1;M>t.maxTextureSize&&(U=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*U*4*u),b=new Ka(E,M,U,u);b.type=ti,b.needsUpdate=!0;let T=m*4;for(let v=0;v<u;v++){let C=g[v],N=d[v],B=A[v],G=M*U*4*v;for(let Y=0;Y<C.count;Y++){let W=Y*T;p===!0&&(s.fromBufferAttribute(C,Y),E[G+W+0]=s.x,E[G+W+1]=s.y,E[G+W+2]=s.z,E[G+W+3]=0),_===!0&&(s.fromBufferAttribute(N,Y),E[G+W+4]=s.x,E[G+W+5]=s.y,E[G+W+6]=s.z,E[G+W+7]=0),x===!0&&(s.fromBufferAttribute(B,Y),E[G+W+8]=s.x,E[G+W+9]=s.y,E[G+W+10]=s.z,E[G+W+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new ot(M,U)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let _=o.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xg(i,t,e,n){let s=new WeakMap;function r(h){let l=n.render.frame,c=h.geometry,u=t.get(h,c);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var so=class extends fn{constructor(t,e,n,s,r,a,o,h,l,c=js){if(c!==js&&c!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===js&&(n=gs),n===void 0&&c===lr&&(n=or),super(null,s,r,a,o,h,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:yn,this.minFilter=h!==void 0?h:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hf=new fn,Ku=new so(1,1),Vf=new Ka,Gf=new Nc,Wf=new io,Qu=[],ju=[],tf=new Float32Array(16),ef=new Float32Array(9),nf=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;nf.set(n),i.uniformMatrix2fv(this.addr,!1,nf),ke(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),ke(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;tf.set(n),i.uniformMatrix4fv(this.addr,!1,tf),ke(e,n)}}function jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function i1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ku.compareFunction=Ff,r=Ku):r=Hf,e.setTexture2D(t||r,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wf,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function u1(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return $g;case 35674:return Jg;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(i,t){i.uniform1fv(this.addr,t)}function d1(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function p1(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function m1(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function g1(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _1(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v1(i,t){i.uniform1iv(this.addr,t)}function y1(i,t){i.uniform2iv(this.addr,t)}function M1(i,t){i.uniform3iv(this.addr,t)}function b1(i,t){i.uniform4iv(this.addr,t)}function S1(i,t){i.uniform1uiv(this.addr,t)}function E1(i,t){i.uniform2uiv(this.addr,t)}function w1(i,t){i.uniform3uiv(this.addr,t)}function T1(i,t){i.uniform4uiv(this.addr,t)}function A1(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Hf,r[a])}function R1(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function C1(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wf,r[a])}function I1(i,t,e){let n=this.cache,s=t.length,r=wo(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function P1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return x1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return E1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return I1}}var Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}},zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P1(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function sf(i,t){i.seq.push(t),i.map[t.id]=t}function L1(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){sf(e,l===void 0?new Bc(o,i,t):new zc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new kc(o),sf(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);L1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U1=37297,D1=0;function N1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var af=new zt;function F1(i){Xt._getMatrix(af,Xt.workingColorSpace,i);let t=`mat3( ${af.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N1(i.getShaderSource(t),a)}else return s}function O1(i,t){let e=F1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B1(i,t){let e;switch(t){case Mh:e="Linear";break;case bh:e="Reinhard";break;case Sh:e="Cineon";break;case jr:e="ACESFilmic";break;case Eh:e="AgX";break;case wh:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fa=new L;function z1(){Xt.getLuminanceCoefficients(Fa);let i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function H1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Vr(i){return i!==""}function lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(G1,X1)}var W1=new Map;function X1(i,t){let e=Vt[t];if(e===void 0){let n=W1.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(i){return i.replace(q1,Y1)}function Y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Z1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function $1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function K1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yh:t="ENVMAP_BLENDING_MULTIPLY";break;case pp:t="ENVMAP_BLENDING_MIX";break;case mp:t="ENVMAP_BLENDING_ADD";break}return t}function Q1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=Z1(e),l=$1(e),c=J1(e),u=K1(e),f=Q1(e),p=k1(e),_=H1(r),x=s.createProgram(),g,d,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Vr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Vr).join(`
`),d.length>0&&(d+=`
`)):(g=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),d=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,O1("linearToOutputTexel",e.outputColorSpace),z1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Hc(a),a=lf(a,e),a=cf(a,e),o=Hc(o),o=lf(o,e),o=cf(o,e),a=hf(a),o=hf(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let m=A+g+a,M=A+d+o,U=rf(s,s.VERTEX_SHADER,m),E=rf(s,s.FRAGMENT_SHADER,M);s.attachShader(x,U),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(U).trim(),G=s.getShaderInfoLog(E).trim(),Y=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,E);else{let tt=of(s,U,"vertex"),X=of(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+tt+`
`+X)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||G==="")&&(W=!1);W&&(C.diagnostics={runnable:Y,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:G,prefix:d}})}s.deleteShader(U),s.deleteShader(E),T=new er(s,x),y=V1(s,x)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,U1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=E,this}var t_=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gc(t),e.set(t,n)),n}},Gc=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(i,t,e,n,s,r,a){let o=new ja,h=new Vc,l=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,v,C,N,B){let G=N.fog,Y=B.geometry,W=y.isMeshStandardMaterial?N.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),X=tt&&tt.mapping===So?tt.image.height:null,at=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=mt!==void 0?mt.length:0,kt=0;Y.morphAttributes.position!==void 0&&(kt=1),Y.morphAttributes.normal!==void 0&&(kt=2),Y.morphAttributes.color!==void 0&&(kt=3);let ne,Z,et,Et;if(at){let oe=Qn[at];ne=oe.vertexShader,Z=oe.fragmentShader}else ne=y.vertexShader,Z=y.fragmentShader,h.update(y),et=h.getVertexShaderID(y),Et=h.getFragmentShaderID(y);let ht=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Ft=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,Ee=!!y.map,Kt=!!y.matcap,Ce=!!tt,z=!!y.aoMap,An=!!y.lightMap,qt=!!y.bumpMap,Yt=!!y.normalMap,Pt=!!y.displacementMap,ge=!!y.emissiveMap,It=!!y.metalnessMap,P=!!y.roughnessMap,S=y.anisotropy>0,k=y.clearcoat>0,J=y.dispersion>0,j=y.iridescence>0,$=y.sheen>0,wt=y.transmission>0,ut=S&&!!y.anisotropyMap,_t=k&&!!y.clearcoatMap,Qt=k&&!!y.clearcoatNormalMap,nt=k&&!!y.clearcoatRoughnessMap,xt=j&&!!y.iridescenceMap,Lt=j&&!!y.iridescenceThicknessMap,Dt=$&&!!y.sheenColorMap,vt=$&&!!y.sheenRoughnessMap,Zt=!!y.specularMap,Ht=!!y.specularColorMap,pe=!!y.specularIntensityMap,D=wt&&!!y.transmissionMap,ct=wt&&!!y.thicknessMap,q=!!y.gradientMap,K=!!y.alphaMap,pt=y.alphaTest>0,ft=!!y.alphaHash,Ot=!!y.extensions,Ae=Vi;y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let Ze={shaderID:at,shaderType:y.type,shaderName:y.name,vertexShader:ne,fragmentShader:Z,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:Et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&B.instanceColor!==null,instancingMorph:Ft&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:pr,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:Kt,envMap:Ce,envMapMode:Ce&&tt.mapping,envMapCubeUVHeight:X,aoMap:z,lightMap:An,bumpMap:qt,normalMap:Yt,displacementMap:f&&Pt,emissiveMap:ge,normalMapObjectSpace:Yt&&y.normalMapType===yp,normalMapTangentSpace:Yt&&y.normalMapType===Uh,metalnessMap:It,roughnessMap:P,anisotropy:S,anisotropyMap:ut,clearcoat:k,clearcoatMap:_t,clearcoatNormalMap:Qt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:j,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:$,sheenColorMap:Dt,sheenRoughnessMap:vt,specularMap:Zt,specularColorMap:Ht,specularIntensityMap:pe,transmission:wt,transmissionMap:D,thicknessMap:ct,gradientMap:q,opaque:y.transparent===!1&&y.blending===Hi&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:pt,alphaHash:ft,combine:y.combine,mapUv:Ee&&x(y.map.channel),aoMapUv:z&&x(y.aoMap.channel),lightMapUv:An&&x(y.lightMap.channel),bumpMapUv:qt&&x(y.bumpMap.channel),normalMapUv:Yt&&x(y.normalMap.channel),displacementMapUv:Pt&&x(y.displacementMap.channel),emissiveMapUv:ge&&x(y.emissiveMap.channel),metalnessMapUv:It&&x(y.metalnessMap.channel),roughnessMapUv:P&&x(y.roughnessMap.channel),anisotropyMapUv:ut&&x(y.anisotropyMap.channel),clearcoatMapUv:_t&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(y.sheenRoughnessMap.channel),specularMapUv:Zt&&x(y.specularMap.channel),specularColorMapUv:Ht&&x(y.specularColorMap.channel),specularIntensityMapUv:pe&&x(y.specularIntensityMap.channel),transmissionMapUv:D&&x(y.transmissionMap.channel),thicknessMapUv:ct&&x(y.thicknessMap.channel),alphaMapUv:K&&x(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Yt||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(Ee||K),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:kt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&Xt.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:ge&&y.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xn,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ot&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&y.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function d(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(A(v,y),m(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function A(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function m(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){let v=_[y.type],C;if(v){let N=Qn[v];C=qi.clone(N.uniforms)}else C=y.uniforms;return C}function U(y,v){let C;for(let N=0,B=c.length;N<B;N++){let G=c[N];if(G.cacheKey===v){C=G,++C.usedTimes;break}}return C===void 0&&(C=new j1(i,v,y,r),c.push(C)),C}function E(y){if(--y.usedTimes===0){let v=c.indexOf(y);c[v]=c[c.length-1],c.pop(),y.destroy()}}function b(y){h.remove(y)}function T(){h.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:U,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:T}}function n_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function i_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,_,x,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=x,d.group=g),t++,d}function o(u,f,p,_,x,g){let d=a(u,f,p,_,x,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function h(u,f,p,_,x,g){let d=a(u,f,p,_,x,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||i_),n.length>1&&n.sort(f||ff),s.length>1&&s.sort(f||ff)}function c(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:c,sort:l}}function s_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new df,i.set(n,[a])):s>=r.length?(a=new df,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new gt};break;case"SpotLight":e={position:new L,direction:new L,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function a_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o_=0;function l_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c_(i){let t=new r_,e=a_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new te,a=new te;function o(l){let c=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,x=0,g=0,d=0,A=0,m=0,M=0,U=0,E=0,b=0;l.sort(l_);for(let y=0,v=l.length;y<v;y++){let C=l[y],N=C.color,B=C.intensity,G=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=N.r*B,u+=N.g*B,f+=N.b*B;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],B);b++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,X=e.get(C);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=C.shadow.matrix,A++}n.directional[p]=W,p++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=G,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[x]=W;let tt=C.shadow;if(C.map&&(n.spotLightMap[U]=C.map,U++,tt.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=tt.matrix,C.castShadow){let X=e.get(C);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=Y,M++}x++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=W,g++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let tt=C.shadow,X=e.get(C);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=Y,n.pointShadowMatrix[_]=C.shadow.matrix,m++}n.point[_]=W,_++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(B),W.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[d]=W,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==p||T.pointLength!==_||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==d||T.numDirectionalShadows!==A||T.numPointShadows!==m||T.numSpotShadows!==M||T.numSpotMaps!==U||T.numLightProbes!==b)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=M+U-E,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,T.directionalLength=p,T.pointLength=_,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=d,T.numDirectionalShadows=A,T.numPointShadows=m,T.numSpotShadows=M,T.numSpotMaps=U,T.numLightProbes=b,n.version=o_++)}function h(l,c){let u=0,f=0,p=0,_=0,x=0,g=c.matrixWorldInverse;for(let d=0,A=l.length;d<A;d++){let m=l[d];if(m.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(m.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(m.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(m.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(m.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(m.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(m.width*.5,0,0),M.halfHeight.set(0,m.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(m.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(m.matrixWorld),M.position.applyMatrix4(g),f++}else if(m.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(m.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:h,state:n}}function pf(i){let t=new c_(i),e=[],n=[];function s(c){l.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function h_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pf(i),t.set(s,[o])):r>=a.length?(o=new pf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wc=class extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`;function d_(i,t,e){let n=new Yr,s=new ot,r=new ot,a=new Re,o=new Wc({depthPacking:vp}),h=new Xc,l={},c=e.maxTextureSize,u={[Gi]:Ke,[Ke]:Gi,[Xn]:Xn},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:u_,fragmentShader:f_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ie;_.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wf;let d=this.type;this.render=function(E,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ei),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=d!==mi&&this.type===mi,G=d===mi&&this.type!==mi;for(let Y=0,W=E.length;Y<W;Y++){let tt=E[Y],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();if(s.multiply(at),r.copy(X.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/at.y),s.y=r.y*at.y,X.mapSize.y=r.y)),X.map===null||B===!0||G===!0){let yt=this.type!==mi?{minFilter:yn,magFilter:yn}:{};X.map!==null&&X.map.dispose(),X.map=new qe(s.x,s.y,yt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let mt=X.getViewportCount();for(let yt=0;yt<mt;yt++){let kt=X.getViewport(yt);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),N.viewport(a),X.updateMatrices(tt,yt),n=X.getFrustum(),M(b,T,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===mi&&A(X,T),X.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(y,v,C)};function A(E,b){let T=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qe(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,T,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,T,p,x,null)}function m(E,b,T,y){let v=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)v=C;else if(v=T.isPointLight===!0?h:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let N=v.uuid,B=b.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let Y=G[B];Y===void 0&&(Y=v.clone(),G[B]=Y,b.addEventListener("dispose",U)),v=Y}if(v.visible=b.visible,v.wireframe=b.wireframe,y===mi?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:u[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=T}return v}function M(E,b,T,y,v){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===mi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let B=t.update(E),G=E.material;if(Array.isArray(G)){let Y=B.groups;for(let W=0,tt=Y.length;W<tt;W++){let X=Y[W],at=G[X.materialIndex];if(at&&at.visible){let mt=m(E,at,y,v);E.onBeforeShadow(i,E,b,T,B,mt,X),i.renderBufferDirect(T,null,B,mt,E,X),E.onAfterShadow(i,E,b,T,B,mt,X)}}}else if(G.visible){let Y=m(E,G,y,v);E.onBeforeShadow(i,E,b,T,B,Y,null),i.renderBufferDirect(T,null,B,Y,E,null),E.onAfterShadow(i,E,b,T,B,Y,null)}}let N=E.children;for(let B=0,G=N.length;B<G;B++)M(N[B],b,T,y,v)}function U(E){E.target.removeEventListener("dispose",U);for(let T in l){let y=l[T],v=E.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var p_={[$l]:Jl,[Kl]:tc,[Ql]:ec,[ir]:jl,[Jl]:$l,[tc]:Kl,[ec]:Ql,[jl]:ir};function m_(i,t){function e(){let D=!1,ct=new Re,q=null,K=new Re(0,0,0,0);return{setMask:function(pt){q!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),q=pt)},setLocked:function(pt){D=pt},setClear:function(pt,ft,Ot,Ae,Ze){Ze===!0&&(pt*=Ae,ft*=Ae,Ot*=Ae),ct.set(pt,ft,Ot,Ae),K.equals(ct)===!1&&(i.clearColor(pt,ft,Ot,Ae),K.copy(ct))},reset:function(){D=!1,q=null,K.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,q=null,K=null,pt=null;return{setReversed:function(ft){if(ct!==ft){let Ot=t.get("EXT_clip_control");ct?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let Ae=pt;pt=null,this.setClear(Ae)}ct=ft},getReversed:function(){return ct},setTest:function(ft){ft?ht(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ft){q!==ft&&!D&&(i.depthMask(ft),q=ft)},setFunc:function(ft){if(ct&&(ft=p_[ft]),K!==ft){switch(ft){case $l:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Ql:i.depthFunc(i.EQUAL);break;case jl:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=ft}},setLocked:function(ft){D=ft},setClear:function(ft){pt!==ft&&(ct&&(ft=1-ft),i.clearDepth(ft),pt=ft)},reset:function(){D=!1,q=null,K=null,pt=null,ct=!1}}}function s(){let D=!1,ct=null,q=null,K=null,pt=null,ft=null,Ot=null,Ae=null,Ze=null;return{setTest:function(oe){D||(oe?ht(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(oe){ct!==oe&&!D&&(i.stencilMask(oe),ct=oe)},setFunc:function(oe,kn,li){(q!==oe||K!==kn||pt!==li)&&(i.stencilFunc(oe,kn,li),q=oe,K=kn,pt=li)},setOp:function(oe,kn,li){(ft!==oe||Ot!==kn||Ae!==li)&&(i.stencilOp(oe,kn,li),ft=oe,Ot=kn,Ae=li)},setLocked:function(oe){D=oe},setClear:function(oe){Ze!==oe&&(i.clearStencil(oe),Ze=oe)},reset:function(){D=!1,ct=null,q=null,K=null,pt=null,ft=null,Ot=null,Ae=null,Ze=null}}}let r=new e,a=new n,o=new s,h=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,p=[],_=null,x=!1,g=null,d=null,A=null,m=null,M=null,U=null,E=null,b=new gt(0,0,0),T=0,y=!1,v=null,C=null,N=null,B=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=tt>=2);let at=null,mt={},yt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),ne=new Re().fromArray(yt),Z=new Re().fromArray(kt);function et(D,ct,q,K){let pt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(D,ft),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<q;Ot++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ct+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ft}let Et={};Et[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(ir),qt(!1),Yt(gu),ht(i.CULL_FACE),z(ei);function ht(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function Ut(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function Ft(D,ct){return u[D]!==ct?(i.bindFramebuffer(D,ct),u[D]=ct,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Gt(D,ct){let q=p,K=!1;if(D){q=f.get(ct),q===void 0&&(q=[],f.set(ct,q));let pt=D.textures;if(q.length!==pt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ot=pt.length;ft<Ot;ft++)q[ft]=i.COLOR_ATTACHMENT0+ft;q.length=pt.length,K=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,K=!0);K&&i.drawBuffers(q)}function Ee(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Kt={[us]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};Kt[jd]=i.MIN,Kt[tp]=i.MAX;let Ce={[ep]:i.ZERO,[np]:i.ONE,[ip]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function z(D,ct,q,K,pt,ft,Ot,Ae,Ze,oe){if(D===ei){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),D!==Jd){if(D!==g||oe!==y){if((d!==us||M!==us)&&(i.blendEquation(i.FUNC_ADD),d=us,M=us),oe)switch(D){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFunc(i.ONE,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,m=null,U=null,E=null,b.set(0,0,0),T=0,g=D,y=oe}return}pt=pt||ct,ft=ft||q,Ot=Ot||K,(ct!==d||pt!==M)&&(i.blendEquationSeparate(Kt[ct],Kt[pt]),d=ct,M=pt),(q!==A||K!==m||ft!==U||Ot!==E)&&(i.blendFuncSeparate(Ce[q],Ce[K],Ce[ft],Ce[Ot]),A=q,m=K,U=ft,E=Ot),(Ae.equals(b)===!1||Ze!==T)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Ze),b.copy(Ae),T=Ze),g=D,y=!1}function An(D,ct){D.side===Xn?Ut(i.CULL_FACE):ht(i.CULL_FACE);let q=D.side===Ke;ct&&(q=!q),qt(q),D.blending===Hi&&D.transparent===!1?z(ei):z(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ge(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(D){v!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),v=D)}function Yt(D){D!==Zd?(ht(i.CULL_FACE),D!==C&&(D===gu?i.cullFace(i.BACK):D===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),C=D}function Pt(D){D!==N&&(W&&i.lineWidth(D),N=D)}function ge(D,ct,q){D?(ht(i.POLYGON_OFFSET_FILL),(B!==ct||G!==q)&&(i.polygonOffset(ct,q),B=ct,G=q)):Ut(i.POLYGON_OFFSET_FILL)}function It(D){D?ht(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function P(D){D===void 0&&(D=i.TEXTURE0+Y-1),at!==D&&(i.activeTexture(D),at=D)}function S(D,ct,q){q===void 0&&(at===null?q=i.TEXTURE0+Y-1:q=at);let K=mt[q];K===void 0&&(K={type:void 0,texture:void 0},mt[q]=K),(K.type!==D||K.texture!==ct)&&(at!==q&&(i.activeTexture(q),at=q),i.bindTexture(D,ct||Et[D]),K.type=D,K.texture=ct)}function k(){let D=mt[at];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(D){ne.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ne.copy(D))}function vt(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Zt(D,ct){let q=l.get(ct);q===void 0&&(q=new WeakMap,l.set(ct,q));let K=q.get(D);K===void 0&&(K=i.getUniformBlockIndex(ct,D.name),q.set(D,K))}function Ht(D,ct){let K=l.get(ct).get(D);h.get(ct)!==K&&(i.uniformBlockBinding(ct,K,D.__bindingPointIndex),h.set(ct,K))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},at=null,mt={},u={},f=new WeakMap,p=[],_=null,x=!1,g=null,d=null,A=null,m=null,M=null,U=null,E=null,b=new gt(0,0,0),T=0,y=!1,v=null,C=null,N=null,B=null,G=null,ne.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Ut,bindFramebuffer:Ft,drawBuffers:Gt,useProgram:Ee,setBlending:z,setMaterial:An,setFlipSided:qt,setCullFace:Yt,setLineWidth:Pt,setPolygonOffset:ge,setScissorTest:It,activeTexture:P,bindTexture:S,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:xt,texImage3D:Lt,updateUBOMapping:Zt,uniformBlockBinding:Ht,texStorage2D:Qt,texStorage3D:nt,texSubImage2D:$,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Dt,viewport:vt,reset:pe}}function mf(i,t,e,n){let s=g_(n);switch(e){case If:return i*t;case Lf:return i*t;case Uf:return i*t*2;case Ch:return i*t/s.components*s.byteLength;case Ih:return i*t/s.components*s.byteLength;case Df:return i*t*2/s.components*s.byteLength;case Ph:return i*t*2/s.components*s.byteLength;case Pf:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Lh:return i*t*4/s.components*s.byteLength;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case lc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qa:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nf:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g_(i){switch(i){case vi:case Af:return{byteLength:1,components:1};case qr:case Rf:case bn:return{byteLength:2,components:1};case Ah:case Rh:return{byteLength:2,components:4};case gs:case Th:case ti:return{byteLength:4,components:1};case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function __(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,c=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,S){return p?new OffscreenCanvas(P,S):$a("canvas")}function x(P,S,k){let J=1,j=It(P);if((j.width>k||j.height>k)&&(J=k/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(J*j.width),wt=Math.floor(J*j.height);u===void 0&&(u=_($,wt));let ut=S?_($,wt):u;return ut.width=$,ut.height=wt,ut.getContext("2d").drawImage(P,0,0,$,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+wt+")."),ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function g(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(P,S,k,J,j=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=S;if(S===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),S===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),S===i.RGBA){let wt=j?Eo:Xt.getTransfer(J);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=wt===re?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(P,S){let k;return P?S===null||S===gs||S===or?k=i.DEPTH24_STENCIL8:S===ti?k=i.DEPTH32F_STENCIL8:S===qr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gs||S===or?k=i.DEPTH_COMPONENT24:S===ti?k=i.DEPTH_COMPONENT32F:S===qr&&(k=i.DEPTH_COMPONENT16),k}function U(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==jn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){let S=P.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&c.delete(S)}function b(P){let S=P.target;S.removeEventListener("dispose",b),v(S)}function T(P){let S=n.get(P);if(S.__webglInit===void 0)return;let k=P.source,J=f.get(k);if(J){let j=J[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&y(P),Object.keys(J).length===0&&f.delete(k)}n.remove(P)}function y(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let k=P.source,J=f.get(k);delete J[S.__cacheKey],a.memory.textures--}function v(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let j=0;j<S.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[J][j]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=P.textures;for(let J=0,j=k.length;J<j;J++){let $=n.get(k[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(P)}let C=0;function N(){C=0}function B(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function G(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Y(P,S){let k=n.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,P,S);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function W(P,S){let k=n.get(P);if(P.version>0&&k.__version!==P.version){Z(k,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function tt(P,S){let k=n.get(P);if(P.version>0&&k.__version!==P.version){Z(k,P,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function X(P,S){let k=n.get(P);if(P.version>0&&k.__version!==P.version){et(k,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let at={[ar]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},mt={[yn]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},yt={[Mp]:i.NEVER,[Ap]:i.ALWAYS,[bp]:i.LESS,[Ff]:i.LEQUAL,[Sp]:i.EQUAL,[Tp]:i.GEQUAL,[Ep]:i.GREATER,[wp]:i.NOTEQUAL};function kt(P,S){if(S.type===ti&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===jn||S.magFilter===dl||S.magFilter===ga||S.magFilter===ms||S.minFilter===jn||S.minFilter===dl||S.minFilter===ga||S.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,at[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,at[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,at[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,mt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==ga&&S.minFilter!==ms||S.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ne(P,S){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));let J=S.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let $=G(S);if($!==P.__cacheKey){j[$]===void 0&&(j[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[$].usedTimes++;let wt=j[P.__cacheKey];wt!==void 0&&(j[P.__cacheKey].usedTimes--,wt.usedTimes===0&&y(S)),P.__cacheKey=$,P.__webglTexture=j[$].texture}return k}function Z(P,S,k){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let j=ne(P,S),$=S.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+k);let wt=n.get($);if($.version!==wt.__version||j===!0){e.activeTexture(i.TEXTURE0+k);let ut=Xt.getPrimaries(Xt.workingColorSpace),_t=S.colorSpace===ki?null:Xt.getPrimaries(S.colorSpace),Qt=S.colorSpace===ki||ut===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let nt=x(S.image,!1,s.maxTextureSize);nt=ge(S,nt);let xt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),Dt=m(S.internalFormat,xt,Lt,S.colorSpace,S.isVideoTexture);kt(J,S);let vt,Zt=S.mipmaps,Ht=S.isVideoTexture!==!0,pe=wt.__version===void 0||j===!0,D=$.dataReady,ct=U(S,nt);if(S.isDepthTexture)Dt=M(S.format===lr,S.type),pe&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,Lt,null));else if(S.isDataTexture)if(Zt.length>0){Ht&&pe&&e.texStorage2D(i.TEXTURE_2D,ct,Dt,Zt[0].width,Zt[0].height);for(let q=0,K=Zt.length;q<K;q++)vt=Zt[q],Ht?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt.width,vt.height,xt,Lt,vt.data):e.texImage2D(i.TEXTURE_2D,q,Dt,vt.width,vt.height,0,xt,Lt,vt.data);S.generateMipmaps=!1}else Ht?(pe&&e.texStorage2D(i.TEXTURE_2D,ct,Dt,nt.width,nt.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,Lt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,xt,Lt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Dt,Zt[0].width,Zt[0].height,nt.depth);for(let q=0,K=Zt.length;q<K;q++)if(vt=Zt[q],S.format!==qn)if(xt!==null)if(Ht){if(D)if(S.layerUpdates.size>0){let pt=mf(vt.width,vt.height,S.format,S.type);for(let ft of S.layerUpdates){let Ot=vt.data.subarray(ft*pt/vt.data.BYTES_PER_ELEMENT,(ft+1)*pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ft,vt.width,vt.height,1,xt,Ot)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,nt.depth,xt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Dt,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,nt.depth,xt,Lt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Dt,vt.width,vt.height,nt.depth,0,xt,Lt,vt.data)}else{Ht&&pe&&e.texStorage2D(i.TEXTURE_2D,ct,Dt,Zt[0].width,Zt[0].height);for(let q=0,K=Zt.length;q<K;q++)vt=Zt[q],S.format!==qn?xt!==null?Ht?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Dt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt.width,vt.height,xt,Lt,vt.data):e.texImage2D(i.TEXTURE_2D,q,Dt,vt.width,vt.height,0,xt,Lt,vt.data)}else if(S.isDataArrayTexture)if(Ht){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Dt,nt.width,nt.height,nt.depth),D)if(S.layerUpdates.size>0){let q=mf(nt.width,nt.height,S.format,S.type);for(let K of S.layerUpdates){let pt=nt.data.subarray(K*q/nt.data.BYTES_PER_ELEMENT,(K+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,xt,Lt,pt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,xt,Lt,nt.data);else if(S.isData3DTexture)Ht?(pe&&e.texStorage3D(i.TEXTURE_3D,ct,Dt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,xt,Lt,nt.data);else if(S.isFramebufferTexture){if(pe)if(Ht)e.texStorage2D(i.TEXTURE_2D,ct,Dt,nt.width,nt.height);else{let q=nt.width,K=nt.height;for(let pt=0;pt<ct;pt++)e.texImage2D(i.TEXTURE_2D,pt,Dt,q,K,0,xt,Lt,null),q>>=1,K>>=1}}else if(Zt.length>0){if(Ht&&pe){let q=It(Zt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Dt,q.width,q.height)}for(let q=0,K=Zt.length;q<K;q++)vt=Zt[q],Ht?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,xt,Lt,vt):e.texImage2D(i.TEXTURE_2D,q,Dt,xt,Lt,vt);S.generateMipmaps=!1}else if(Ht){if(pe){let q=It(nt);e.texStorage2D(i.TEXTURE_2D,ct,Dt,q.width,q.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,xt,Lt,nt);g(S)&&d(J),wt.__version=$.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function et(P,S,k){if(S.image.length!==6)return;let J=ne(P,S),j=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let $=n.get(j);if(j.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+k);let wt=Xt.getPrimaries(Xt.workingColorSpace),ut=S.colorSpace===ki?null:Xt.getPrimaries(S.colorSpace),_t=S.colorSpace===ki||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!Qt&&!nt?xt[K]=x(S.image[K],!0,s.maxCubemapSize):xt[K]=nt?S.image[K].image:S.image[K],xt[K]=ge(S,xt[K]);let Lt=xt[0],Dt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Zt=m(S.internalFormat,Dt,vt,S.colorSpace),Ht=S.isVideoTexture!==!0,pe=$.__version===void 0||J===!0,D=j.dataReady,ct=U(S,Lt);kt(i.TEXTURE_CUBE_MAP,S);let q;if(Qt){Ht&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Zt,Lt.width,Lt.height);for(let K=0;K<6;K++){q=xt[K].mipmaps;for(let pt=0;pt<q.length;pt++){let ft=q[pt];S.format!==qn?Dt!==null?Ht?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,Zt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,0,0,ft.width,ft.height,Dt,vt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt,Zt,ft.width,ft.height,0,Dt,vt,ft.data)}}}else{if(q=S.mipmaps,Ht&&pe){q.length>0&&ct++;let K=It(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Zt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,Dt,vt,xt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Zt,xt[K].width,xt[K].height,0,Dt,vt,xt[K].data);for(let pt=0;pt<q.length;pt++){let Ot=q[pt].image[K].image;Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Ot.width,Ot.height,Dt,vt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,Zt,Ot.width,Ot.height,0,Dt,vt,Ot.data)}}else{Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,vt,xt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Zt,Dt,vt,xt[K]);for(let pt=0;pt<q.length;pt++){let ft=q[pt];Ht?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,0,0,Dt,vt,ft.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,pt+1,Zt,Dt,vt,ft.image[K])}}}g(S)&&d(i.TEXTURE_CUBE_MAP),$.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Et(P,S,k,J,j,$){let wt=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),_t=m(k.internalFormat,wt,ut,k.colorSpace),Qt=n.get(S),nt=n.get(k);if(nt.__renderTarget=S,!Qt.__hasExternalTextures){let xt=Math.max(1,S.width>>$),Lt=Math.max(1,S.height>>$);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,$,_t,xt,Lt,S.depth,0,wt,ut,null):e.texImage2D(j,$,_t,xt,Lt,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,nt.__webglTexture,0,qt(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,nt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(P,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let J=S.depthTexture,j=J&&J.isDepthTexture?J.type:null,$=M(S.stencilBuffer,j),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=qt(S);Yt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,$,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{let J=S.textures;for(let j=0;j<J.length;j++){let $=J[j],wt=r.convert($.format,$.colorSpace),ut=r.convert($.type),_t=m($.internalFormat,wt,ut,$.colorSpace),Qt=qt(S);k&&Yt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,_t,S.width,S.height):Yt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,_t,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_t,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);let j=J.__webglTexture,$=qt(S);if(S.depthTexture.format===js)Yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===lr)Yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ft(P){let S=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=J}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,P)}else if(k){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),ht(S.__webglDepthbuffer[J],P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ht(S.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(P,S,k){let J=n.get(P);S!==void 0&&Et(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ft(P)}function Ee(P){let S=P.texture,k=n.get(P),J=n.get(S);P.addEventListener("dispose",b);let j=P.textures,$=P.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,a.memory.textures++),$){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let _t=0;_t<S.mipmaps.length;_t++)k.__webglFramebuffer[ut][_t]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,_t=j.length;ut<_t;ut++){let Qt=n.get(j[ut]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Yt(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<j.length;ut++){let _t=j[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let Qt=r.convert(_t.format,_t.colorSpace),nt=r.convert(_t.type),xt=m(_t.internalFormat,Qt,nt,_t.colorSpace,P.isXRRenderTarget===!0),Lt=qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,xt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),kt(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)Et(k.__webglFramebuffer[ut][_t],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else Et(k.__webglFramebuffer[ut],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,_t=j.length;ut<_t;ut++){let Qt=j[ut],nt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),kt(i.TEXTURE_2D,Qt),Et(k.__webglFramebuffer,P,Qt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),g(Qt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),kt(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)Et(k.__webglFramebuffer[_t],P,S,i.COLOR_ATTACHMENT0,ut,_t);else Et(k.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ut,0);g(S)&&d(ut),e.unbindTexture()}P.depthBuffer&&Ft(P)}function Kt(P){let S=P.textures;for(let k=0,J=S.length;k<J;k++){let j=S[k];if(g(j)){let $=A(P),wt=n.get(j).__webglTexture;e.bindTexture($,wt),d($),e.unbindTexture()}}}let Ce=[],z=[];function An(P){if(P.samples>0){if(Yt(P)===!1){let S=P.textures,k=P.width,J=P.height,j=i.COLOR_BUFFER_BIT,$=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),ut=S.length>1;if(ut)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let Qt=n.get(S[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,j,i.NEAREST),h===!0&&(Ce.length=0,z.length=0,Ce.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ce.push($),z.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let Qt=n.get(S[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function qt(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(P){let S=a.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function ge(P,S){let k=P.colorSpace,J=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==pr&&k!==ki&&(Xt.getTransfer(k)===re?(J!==qn||j!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function It(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=Gt,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Yt}function x_(i,t){function e(n,s=ki){let r,a=Xt.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===Ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Af)return i.BYTE;if(n===Rf)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Pf)return i.RGB;if(n===qn)return i.RGBA;if(n===Lf)return i.LUMINANCE;if(n===Uf)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===Ch)return i.RED;if(n===Ih)return i.RED_INTEGER;if(n===Df)return i.RG;if(n===Ph)return i.RG_INTEGER;if(n===Lh)return i.RGBA_INTEGER;if(n===Va||n===Ga||n===Wa||n===Xa)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===oc||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===Ec||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nf||n===Rc||n===Cc||n===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ue=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,u=null,f=null,p=null,_=null,x=new Yc,g=e.getContextAttributes(),d=null,A=null,m=[],M=[],U=new ot,E=null,b=new rn;b.viewport=new Re;let T=new rn;T.viewport=new Re;let y=[b,T],v=new qc,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=m[Z];return et===void 0&&(et=new Gr,m[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=m[Z];return et===void 0&&(et=new Gr,m[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=m[Z];return et===void 0&&(et=new Gr,m[Z]=et),et.getHandSpace()};function B(Z){let et=M.indexOf(Z.inputSource);if(et===-1)return;let Et=m[et];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,l||a),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<m.length;Z++){let et=M[Z];et!==null&&(M[Z]=null,m[Z].disconnect(et))}C=null,N=null,x.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,A=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new qe(p.framebufferWidth,p.framebufferHeight,{format:qn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,Et=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?lr:js,Et=g.stencil?or:gs);let Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new qe(f.textureWidth,f.textureHeight,{format:qn,type:vi,depthTexture:new so(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(Z){for(let et=0;et<Z.removed.length;et++){let Et=Z.removed[et],ht=M.indexOf(Et);ht>=0&&(M[ht]=null,m[ht].disconnect(Et))}for(let et=0;et<Z.added.length;et++){let Et=Z.added[et],ht=M.indexOf(Et);if(ht===-1){for(let Ft=0;Ft<m.length;Ft++)if(Ft>=M.length){M.push(Et),ht=Ft;break}else if(M[Ft]===null){M[Ft]=Et,ht=Ft;break}if(ht===-1)break}let Ut=m[ht];Ut&&Ut.connect(Et)}}let W=new L,tt=new L;function X(Z,et,Et){W.setFromMatrixPosition(et.matrixWorld),tt.setFromMatrixPosition(Et.matrixWorld);let ht=W.distanceTo(tt),Ut=et.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,Gt=Ut[14]/(Ut[10]-1),Ee=Ut[14]/(Ut[10]+1),Kt=(Ut[9]+1)/Ut[5],Ce=(Ut[9]-1)/Ut[5],z=(Ut[8]-1)/Ut[0],An=(Ft[8]+1)/Ft[0],qt=Gt*z,Yt=Gt*An,Pt=ht/(-z+An),ge=Pt*-z;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ge),Z.translateZ(Pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ut[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let It=Gt+Pt,P=Ee+Pt,S=qt-ge,k=Yt+(ht-ge),J=Kt*Ee/P*It,j=Ce*Ee/P*It;Z.projectionMatrix.makePerspective(S,k,J,j,It,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,Et=Z.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),v.near=T.near=b.near=et,v.far=T.far=b.far=Et,(C!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,N=v.far),b.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,v.layers.mask=b.layers.mask|T.layers.mask;let ht=Z.parent,Ut=v.cameras;at(v,ht);for(let Ft=0;Ft<Ut.length;Ft++)at(Ut[Ft],ht);Ut.length===2?X(v,b,T):v.projectionMatrix.copy(b.projectionMatrix),mt(Z,v,ht)};function mt(Z,et,Et){Et===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Lc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return h},this.setFoveation=function(Z){h=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let yt=null;function kt(Z,et){if(c=et.getViewerPose(l||a),_=et,c!==null){let Et=c.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let ht=!1;Et.length!==v.cameras.length&&(v.cameras.length=0,ht=!0);for(let Ft=0;Ft<Et.length;Ft++){let Gt=Et[Ft],Ee=null;if(p!==null)Ee=p.getViewport(Gt);else{let Ce=u.getViewSubImage(f,Gt);Ee=Ce.viewport,Ft===0&&(t.setRenderTargetTextures(A,Ce.colorTexture,f.ignoreDepthValues?void 0:Ce.depthStencilTexture),t.setRenderTarget(A))}let Kt=y[Ft];Kt===void 0&&(Kt=new rn,Kt.layers.enable(Ft),Kt.viewport=new Re,y[Ft]=Kt),Kt.matrix.fromArray(Gt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Gt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ft===0&&(v.matrix.copy(Kt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ht===!0&&v.cameras.push(Kt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Ft=u.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,s.renderState)}}for(let Et=0;Et<m.length;Et++){let ht=M[Et],Ut=m[Et];ht!==null&&Ut!==void 0&&Ut.update(ht,et,l||a)}yt&&yt(Z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),_=null}let ne=new kf;ne.setAnimationLoop(kt),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},cs=new Qe,b_=new te;function S_(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,zf(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,A,m,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),c(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(r(g,d),_(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?h(g,d,A,m):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ke&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ke&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let A=t.get(d),m=A.envMap,M=A.envMapRotation;m&&(g.envMap.value=m,cs.copy(M),cs.x*=-1,cs.y*=-1,cs.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),g.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(cs)),g.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function h(g,d,A,m){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*A,g.scale.value=m*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,A){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let A=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(A,m){let M=m.program;n.uniformBlockBinding(A,M)}function l(A,m){let M=s[A.id];M===void 0&&(_(A),M=c(A),s[A.id]=M,A.addEventListener("dispose",g));let U=m.program;n.updateUBOMapping(A,U);let E=t.render.frame;r[A.id]!==E&&(f(A),r[A.id]=E)}function c(A){let m=u();A.__bindingPointIndex=m;let M=i.createBuffer(),U=A.__size,E=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,M),M}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let m=s[A.id],M=A.uniforms,U=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let E=0,b=M.length;E<b;E++){let T=Array.isArray(M[E])?M[E]:[M[E]];for(let y=0,v=T.length;y<v;y++){let C=T[y];if(p(C,E,y,U)===!0){let N=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],G=0;for(let Y=0;Y<B.length;Y++){let W=B[Y],tt=x(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+G,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,G),G+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,m,M,U){let E=A.value,b=m+"_"+M;if(U[b]===void 0)return typeof E=="number"||typeof E=="boolean"?U[b]=E:U[b]=E.clone(),!0;{let T=U[b];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return U[b]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function _(A){let m=A.uniforms,M=0,U=16;for(let b=0,T=m.length;b<T;b++){let y=Array.isArray(m[b])?m[b]:[m[b]];for(let v=0,C=y.length;v<C;v++){let N=y[v],B=Array.isArray(N.value)?N.value:[N.value];for(let G=0,Y=B.length;G<Y;G++){let W=B[G],tt=x(W),X=M%U,at=X%tt.boundary,mt=X+at;M+=at,mt!==0&&U-mt<tt.storage&&(M+=U-mt),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=tt.storage}}}let E=M%U;return E>0&&(M+=U-E),A.__size=M,A.__cache={},this}function x(A){let m={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(m.boundary=4,m.storage=4):A.isVector2?(m.boundary=8,m.storage=8):A.isVector3||A.isColor?(m.boundary=16,m.storage=12):A.isVector4?(m.boundary=16,m.storage=16):A.isMatrix3?(m.boundary=48,m.storage=48):A.isMatrix4?(m.boundary=64,m.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),m}function g(A){let m=A.target;m.removeEventListener("dispose",g);let M=a.indexOf(m.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[m.id]),delete s[m.id],delete r[m.id]}function d(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:h,update:l,dispose:d}}var ro=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,A=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Vi,this.toneMappingExposure=1;let M=this,U=!1,E=0,b=0,T=null,y=-1,v=null,C=new Re,N=new Re,B=null,G=new gt(0),Y=0,W=e.width,tt=e.height,X=1,at=null,mt=null,yt=new Re(0,0,W,tt),kt=new Re(0,0,W,tt),ne=!1,Z=new Yr,et=!1,Et=!1,ht=new te,Ut=new te,Ft=new L,Gt=new Re,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Ce(){return T===null?X:1}let z=n;function An(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),z===null){let F="webgl2";if(z=An(F,w),z===null)throw An(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,Yt,Pt,ge,It,P,S,k,J,j,$,wt,ut,_t,Qt,nt,xt,Lt,Dt,vt,Zt,Ht,pe,D;function ct(){qt=new kg(z),qt.init(),Ht=new x_(z,qt),Yt=new Dg(z,qt,t,Ht),Pt=new m_(z,qt),Yt.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),ge=new Gg(z),It=new n_,P=new __(z,qt,Pt,It,Yt,Ht,ge),S=new Fg(M),k=new zg(M),J=new Jp(z),pe=new Lg(z,J),j=new Hg(z,J,ge,pe),$=new Xg(z,j,J,ge),Dt=new Wg(z,Yt,P),nt=new Ng(It),wt=new e_(M,S,k,qt,Yt,pe,nt),ut=new S_(M,It),_t=new s_,Qt=new h_(qt),Lt=new Pg(M,S,k,Pt,$,p,h),xt=new d_(M,$,Yt),D=new E_(z,ge,Yt,Pt),vt=new Ug(z,qt,ge),Zt=new Vg(z,qt,ge),ge.programs=wt.programs,M.capabilities=Yt,M.extensions=qt,M.properties=It,M.renderLists=_t,M.shadowMap=xt,M.state=Pt,M.info=ge}ct();let q=new Zc(M,z);this.xr=q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(W,tt,!1))},this.getSize=function(w){return w.set(W,tt)},this.setSize=function(w,F,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,tt=F,e.width=Math.floor(w*X),e.height=Math.floor(F*X),H===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(W*X,tt*X).floor()},this.setDrawingBufferSize=function(w,F,H){W=w,tt=F,X=H,e.width=Math.floor(w*H),e.height=Math.floor(F*H),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,F,H,V){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,F,H,V),Pt.viewport(C.copy(yt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(kt)},this.setScissor=function(w,F,H,V){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,F,H,V),Pt.scissor(N.copy(kt).multiplyScalar(X).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(w){Pt.setScissorTest(ne=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(w=!0,F=!0,H=!0){let V=0;if(w){let O=!1;if(T!==null){let rt=T.texture.format;O=rt===Lh||rt===Ph||rt===Ih}if(O){let rt=T.texture.type,dt=rt===vi||rt===gs||rt===qr||rt===or||rt===Ah||rt===Rh,Mt=Lt.getClearColor(),bt=Lt.getClearAlpha(),Nt=Mt.r,Bt=Mt.g,St=Mt.b;dt?(_[0]=Nt,_[1]=Bt,_[2]=St,_[3]=bt,z.clearBufferuiv(z.COLOR,0,_)):(x[0]=Nt,x[1]=Bt,x[2]=St,x[3]=bt,z.clearBufferiv(z.COLOR,0,x))}else V|=z.COLOR_BUFFER_BIT}F&&(V|=z.DEPTH_BUFFER_BIT),H&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),Qt.dispose(),It.dispose(),S.dispose(),k.dispose(),$.dispose(),pe.dispose(),D.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",lu),q.removeEventListener("sessionend",cu),is.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let w=ge.autoReset,F=xt.enabled,H=xt.autoUpdate,V=xt.needsUpdate,O=xt.type;ct(),ge.autoReset=w,xt.enabled=F,xt.autoUpdate=H,xt.needsUpdate=V,xt.type=O}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ot(w){let F=w.target;F.removeEventListener("dispose",Ot),Ae(F)}function Ae(w){Ze(w),It.remove(w)}function Ze(w){let F=It.get(w).programs;F!==void 0&&(F.forEach(function(H){wt.releaseProgram(H)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,H,V,O,rt){F===null&&(F=Ee);let dt=O.isMesh&&O.matrixWorld.determinant()<0,Mt=Xd(w,F,H,V,O);Pt.setMaterial(V,dt);let bt=H.index,Nt=1;if(V.wireframe===!0){if(bt=j.getWireframeAttribute(H),bt===void 0)return;Nt=2}let Bt=H.drawRange,St=H.attributes.position,jt=Bt.start*Nt,me=(Bt.start+Bt.count)*Nt;rt!==null&&(jt=Math.max(jt,rt.start*Nt),me=Math.min(me,(rt.start+rt.count)*Nt)),bt!==null?(jt=Math.max(jt,0),me=Math.min(me,bt.count)):St!=null&&(jt=Math.max(jt,0),me=Math.min(me,St.count));let _e=me-jt;if(_e<0||_e===1/0)return;pe.setup(O,V,Mt,H,bt);let hn,ie=vt;if(bt!==null&&(hn=J.get(bt),ie=Zt,ie.setIndex(hn)),O.isMesh)V.wireframe===!0?(Pt.setLineWidth(V.wireframeLinewidth*Ce()),ie.setMode(z.LINES)):ie.setMode(z.TRIANGLES);else if(O.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),Pt.setLineWidth(Tt*Ce()),O.isLineSegments?ie.setMode(z.LINES):O.isLineLoop?ie.setMode(z.LINE_LOOP):ie.setMode(z.LINE_STRIP)}else O.isPoints?ie.setMode(z.POINTS):O.isSprite&&ie.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ie.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))ie.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Tt=O._multiDrawStarts,ci=O._multiDrawCounts,se=O._multiDrawCount,Hn=bt?J.get(bt).bytesPerElement:1,Fs=It.get(V).currentProgram.getUniforms();for(let _n=0;_n<se;_n++)Fs.setValue(z,"_gl_DrawID",_n),ie.render(Tt[_n]/Hn,ci[_n])}else if(O.isInstancedMesh)ie.renderInstances(jt,_e,O.count);else if(H.isInstancedBufferGeometry){let Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ci=Math.min(H.instanceCount,Tt);ie.renderInstances(jt,_e,ci)}else ie.render(jt,_e)};function oe(w,F,H){w.transparent===!0&&w.side===Xn&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,ma(w,F,H),w.side=Gi,w.needsUpdate=!0,ma(w,F,H),w.side=Xn):ma(w,F,H)}this.compile=function(w,F,H=null){H===null&&(H=w),d=Qt.get(H),d.init(F),m.push(d),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),w!==H&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let V=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let dt=0;dt<rt.length;dt++){let Mt=rt[dt];oe(Mt,H,O),V.add(Mt)}else oe(rt,H,O),V.add(rt)}),m.pop(),d=null,V},this.compileAsync=function(w,F,H=null){let V=this.compile(w,F,H);return new Promise(O=>{function rt(){if(V.forEach(function(dt){It.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){O(w);return}setTimeout(rt,10)}qt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let kn=null;function li(w){kn&&kn(w)}function lu(){is.stop()}function cu(){is.start()}let is=new kf;is.setAnimationLoop(li),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(w){kn=w,q.setAnimationLoop(w),w===null?is.stop():is.start()},q.addEventListener("sessionstart",lu),q.addEventListener("sessionend",cu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,F,T),d=Qt.get(w,m.length),d.init(F),m.push(d),Ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(Ut),Et=this.localClippingEnabled,et=nt.init(this.clippingPlanes,Et),g=_t.get(w,A.length),g.init(),A.push(g),q.enabled===!0&&q.isPresenting===!0){let rt=M.xr.getDepthSensingMesh();rt!==null&&fl(rt,F,-1/0,M.sortObjects)}fl(w,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(at,mt),Kt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Kt&&Lt.addToRenderList(g,w),this.info.render.frame++,et===!0&&nt.beginShadows();let H=d.state.shadowsArray;xt.render(H,w,F),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,O=g.transmissive;if(d.setupLights(),F.isArrayCamera){let rt=F.cameras;if(O.length>0)for(let dt=0,Mt=rt.length;dt<Mt;dt++){let bt=rt[dt];uu(V,O,w,bt)}Kt&&Lt.render(w);for(let dt=0,Mt=rt.length;dt<Mt;dt++){let bt=rt[dt];hu(g,w,bt,bt.viewport)}}else O.length>0&&uu(V,O,w,F),Kt&&Lt.render(w),hu(g,w,F);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(M,w,F),pe.resetDefaultState(),y=-1,v=null,m.pop(),m.length>0?(d=m[m.length-1],et===!0&&nt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function fl(w,F,H,V){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){V&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ut);let dt=$.update(w),Mt=w.material;Mt.visible&&g.push(w,dt,Mt,H,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let dt=$.update(w),Mt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Gt.copy(dt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Ut)),Array.isArray(Mt)){let bt=dt.groups;for(let Nt=0,Bt=bt.length;Nt<Bt;Nt++){let St=bt[Nt],jt=Mt[St.materialIndex];jt&&jt.visible&&g.push(w,dt,jt,H,Gt.z,St)}}else Mt.visible&&g.push(w,dt,Mt,H,Gt.z,null)}}let rt=w.children;for(let dt=0,Mt=rt.length;dt<Mt;dt++)fl(rt[dt],F,H,V)}function hu(w,F,H,V){let O=w.opaque,rt=w.transmissive,dt=w.transparent;d.setupLightsView(H),et===!0&&nt.setGlobalState(M.clippingPlanes,H),V&&Pt.viewport(C.copy(V)),O.length>0&&pa(O,F,H),rt.length>0&&pa(rt,F,H),dt.length>0&&pa(dt,F,H),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function uu(w,F,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new qe(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?bn:vi,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let rt=d.state.transmissionRenderTarget[V.id],dt=V.viewport||C;rt.setSize(dt.z,dt.w);let Mt=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(G),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),Kt&&Lt.render(H);let bt=M.toneMapping;M.toneMapping=Vi;let Nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),et===!0&&nt.setGlobalState(M.clippingPlanes,V),pa(w,H,V),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let St=0,jt=F.length;St<jt;St++){let me=F[St],_e=me.object,hn=me.geometry,ie=me.material,Tt=me.group;if(ie.side===Xn&&_e.layers.test(V.layers)){let ci=ie.side;ie.side=Ke,ie.needsUpdate=!0,fu(_e,H,V,hn,ie,Tt),ie.side=ci,ie.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}M.setRenderTarget(Mt),M.setClearColor(G,Y),Nt!==void 0&&(V.viewport=Nt),M.toneMapping=bt}function pa(w,F,H){let V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,rt=w.length;O<rt;O++){let dt=w[O],Mt=dt.object,bt=dt.geometry,Nt=V===null?dt.material:V,Bt=dt.group;Mt.layers.test(H.layers)&&fu(Mt,F,H,bt,Nt,Bt)}}function fu(w,F,H,V,O,rt){w.onBeforeRender(M,F,H,V,O,rt),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(M,F,H,V,w,rt),O.transparent===!0&&O.side===Xn&&O.forceSinglePass===!1?(O.side=Ke,O.needsUpdate=!0,M.renderBufferDirect(H,F,V,O,w,rt),O.side=Gi,O.needsUpdate=!0,M.renderBufferDirect(H,F,V,O,w,rt),O.side=Xn):M.renderBufferDirect(H,F,V,O,w,rt),w.onAfterRender(M,F,H,V,O,rt)}function ma(w,F,H){F.isScene!==!0&&(F=Ee);let V=It.get(w),O=d.state.lights,rt=d.state.shadowsArray,dt=O.state.version,Mt=wt.getParameters(w,O.state,rt,F,H),bt=wt.getProgramCacheKey(Mt),Nt=V.programs;V.environment=w.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(w.isMeshStandardMaterial?k:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Ot),Nt=new Map,V.programs=Nt);let Bt=Nt.get(bt);if(Bt!==void 0){if(V.currentProgram===Bt&&V.lightsStateVersion===dt)return pu(w,Mt),Bt}else Mt.uniforms=wt.getUniforms(w),w.onBeforeCompile(Mt,M),Bt=wt.acquireProgram(Mt,bt),Nt.set(bt,Bt),V.uniforms=Mt.uniforms;let St=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=nt.uniform),pu(w,Mt),V.needsLights=Yd(w),V.lightsStateVersion=dt,V.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.lightProbe.value=O.state.probe,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.directionalShadowMap.value=O.state.directionalShadowMap,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotShadowMap.value=O.state.spotShadowMap,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMap.value=O.state.pointShadowMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Bt,V.uniformsList=null,Bt}function du(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=er.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function pu(w,F){let H=It.get(w);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Xd(w,F,H,V,O){F.isScene!==!0&&(F=Ee),P.resetTextureUnits();let rt=F.fog,dt=V.isMeshStandardMaterial?F.environment:null,Mt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:pr,bt=(V.isMeshStandardMaterial?k:S).get(V.envMap||dt),Nt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),St=!!H.morphAttributes.position,jt=!!H.morphAttributes.normal,me=!!H.morphAttributes.color,_e=Vi;V.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_e=M.toneMapping);let hn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=hn!==void 0?hn.length:0,Tt=It.get(V),ci=d.state.lights;if(et===!0&&(Et===!0||w!==v)){let Rn=w===v&&V.id===y;nt.setState(V,w,Rn)}let se=!1;V.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ci.state.version||Tt.outputColorSpace!==Mt||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==bt||V.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Nt||Tt.vertexTangents!==Bt||Tt.morphTargets!==St||Tt.morphNormals!==jt||Tt.morphColors!==me||Tt.toneMapping!==_e||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=V.version);let Hn=Tt.currentProgram;se===!0&&(Hn=ma(V,F,O));let Fs=!1,_n=!1,Lr=!1,xe=Hn.getUniforms(),Kn=Tt.uniforms;if(Pt.useProgram(Hn.program)&&(Fs=!0,_n=!0,Lr=!0),V.id!==y&&(y=V.id,_n=!0),Fs||v!==w){Pt.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),Pp(ht),Lp(ht),xe.setValue(z,"projectionMatrix",ht)):xe.setValue(z,"projectionMatrix",w.projectionMatrix),xe.setValue(z,"viewMatrix",w.matrixWorldInverse);let Li=xe.map.cameraPosition;Li!==void 0&&Li.setValue(z,Ft.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,_n=!0,Lr=!0)}if(O.isSkinnedMesh){xe.setOptional(z,O,"bindMatrix"),xe.setOptional(z,O,"bindMatrixInverse");let Rn=O.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),xe.setValue(z,"boneTexture",Rn.boneTexture,P))}O.isBatchedMesh&&(xe.setOptional(z,O,"batchingTexture"),xe.setValue(z,"batchingTexture",O._matricesTexture,P),xe.setOptional(z,O,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",O._indirectTexture,P),xe.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",O._colorsTexture,P));let Ur=H.morphAttributes;if((Ur.position!==void 0||Ur.normal!==void 0||Ur.color!==void 0)&&Dt.update(O,H,Hn),(_n||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,xe.setValue(z,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Kn.envMap.value=bt,Kn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(Kn.envMapIntensity.value=F.environmentIntensity),_n&&(xe.setValue(z,"toneMappingExposure",M.toneMappingExposure),Tt.needsLights&&qd(Kn,Lr),rt&&V.fog===!0&&ut.refreshFogUniforms(Kn,rt),ut.refreshMaterialUniforms(Kn,V,X,tt,d.state.transmissionRenderTarget[w.id]),er.upload(z,du(Tt),Kn,P)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(er.upload(z,du(Tt),Kn,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(z,"center",O.center),xe.setValue(z,"modelViewMatrix",O.modelViewMatrix),xe.setValue(z,"normalMatrix",O.normalMatrix),xe.setValue(z,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Rn=V.uniformsGroups;for(let Li=0,Ui=Rn.length;Li<Ui;Li++){let mu=Rn[Li];D.update(mu,Hn),D.bind(mu,Hn)}}return Hn}function qd(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Yd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,F,H){It.get(w.texture).__webglTexture=F,It.get(w.depthTexture).__webglTexture=H;let V=It.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let H=It.get(w);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,H=0){T=w,E=F,b=H;let V=!0,O=null,rt=!1,dt=!1;if(w){let bt=It.get(w);if(bt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(z.FRAMEBUFFER,null),V=!1;else if(bt.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(bt.__hasExternalTextures)P.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let St=w.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&It.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let Nt=w.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);let Bt=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?O=Bt[F][H]:O=Bt[F],rt=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?O=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[H]:O=Bt,C.copy(w.viewport),N.copy(w.scissor),B=w.scissorTest}else C.copy(yt).multiplyScalar(X).floor(),N.copy(kt).multiplyScalar(X).floor(),B=ne;if(Pt.bindFramebuffer(z.FRAMEBUFFER,O)&&V&&Pt.drawBuffers(w,O),Pt.viewport(C),Pt.scissor(N),Pt.setScissorTest(B),rt){let bt=It.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,H)}else if(dt){let bt=It.get(w.texture),Nt=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.__webglTexture,H||0,Nt)}y=-1},this.readRenderTargetPixels=function(w,F,H,V,O,rt,dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){Pt.bindFramebuffer(z.FRAMEBUFFER,Mt);try{let bt=w.texture,Nt=bt.format,Bt=bt.type;if(!Yt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-V&&H>=0&&H<=w.height-O&&z.readPixels(F,H,V,O,Ht.convert(Nt),Ht.convert(Bt),rt)}finally{let bt=T!==null?It.get(T).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,F,H,V,O,rt,dt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(Mt=Mt[dt]),Mt){let bt=w.texture,Nt=bt.format,Bt=bt.type;if(!Yt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-V&&H>=0&&H<=w.height-O){Pt.bindFramebuffer(z.FRAMEBUFFER,Mt);let St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,rt.byteLength,z.STREAM_READ),z.readPixels(F,H,V,O,Ht.convert(Nt),Ht.convert(Bt),0);let jt=T!==null?It.get(T).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,jt);let me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ip(z,me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,rt),z.deleteBuffer(St),z.deleteSync(me),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,H=0){w.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),O=Math.floor(w.image.width*V),rt=Math.floor(w.image.height*V),dt=F!==null?F.x:0,Mt=F!==null?F.y:0;P.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,H,0,0,dt,Mt,O,rt),Pt.unbindTexture()},this.copyTextureToTexture=function(w,F,H=null,V=null,O=0){w.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,H=null);let rt,dt,Mt,bt,Nt,Bt,St,jt,me,_e=w.isCompressedTexture?w.mipmaps[O]:w.image;H!==null?(rt=H.max.x-H.min.x,dt=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,bt=H.min.x,Nt=H.min.y,Bt=H.isBox3?H.min.z:0):(rt=_e.width,dt=_e.height,Mt=_e.depth||1,bt=0,Nt=0,Bt=0),V!==null?(St=V.x,jt=V.y,me=V.z):(St=0,jt=0,me=0);let hn=Ht.convert(F.format),ie=Ht.convert(F.type),Tt;F.isData3DTexture?(P.setTexture3D(F,0),Tt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Tt=z.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Tt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let ci=z.getParameter(z.UNPACK_ROW_LENGTH),se=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Hn=z.getParameter(z.UNPACK_SKIP_PIXELS),Fs=z.getParameter(z.UNPACK_SKIP_ROWS),_n=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Nt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Bt);let Lr=w.isDataArrayTexture||w.isData3DTexture,xe=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Kn=It.get(w),Ur=It.get(F),Rn=It.get(Kn.__renderTarget),Li=It.get(Ur.__renderTarget);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Ui=0;Ui<Mt;Ui++)Lr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(w).__webglTexture,O,Bt+Ui),w.isDepthTexture?(xe&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(F).__webglTexture,O,me+Ui),z.blitFramebuffer(bt,Nt,rt,dt,St,jt,rt,dt,z.DEPTH_BUFFER_BIT,z.NEAREST)):xe?z.copyTexSubImage3D(Tt,O,St,jt,me+Ui,bt,Nt,rt,dt):z.copyTexSubImage2D(Tt,O,St,jt,me+Ui,bt,Nt,rt,dt);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else xe?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Tt,O,St,jt,me,rt,dt,Mt,hn,ie,_e.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Tt,O,St,jt,me,rt,dt,Mt,hn,_e.data):z.texSubImage3D(Tt,O,St,jt,me,rt,dt,Mt,hn,ie,_e):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,St,jt,rt,dt,hn,ie,_e.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,St,jt,_e.width,_e.height,hn,_e.data):z.texSubImage2D(z.TEXTURE_2D,O,St,jt,rt,dt,hn,ie,_e);z.pixelStorei(z.UNPACK_ROW_LENGTH,ci),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Hn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Fs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,_n),O===0&&F.generateMipmaps&&z.generateMipmap(Tt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,H=null,V=null,O=0){return w.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,H,V,O)},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){E=0,b=0,T=null,Pt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var ao=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zr=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $c=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,h,l=yn,c=yn,u,f){super(null,a,o,h,l,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new te,gf=new te,Oa=[],_f=new yi,w_=new te,zr=new ae,kr=new Xi,xs=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),_f.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),kr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),gf.multiplyMatrices(n,Ks),zr.matrixWorld=gf,zr.raycast(t,Oa);for(let a=0,o=Oa.length;a<o;a++){let h=Oa[a];h.instanceId=r,h.object=this,e.push(h)}Oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $c(new Float32Array(s*this.count),s,this.count,Ch,ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*t;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Jc=class extends Mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xf=new te,Kc=new Qa,Ba=new Xi,za=new L,oo=class extends Be{constructor(t=new Ie,e=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;xf.copy(s).invert(),Kc.copy(t.ray).applyMatrix4(xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=f,x=p;_<x;_++){let g=l.getX(_);za.fromBufferAttribute(u,g),vf(za,g,h,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,x=p;_<x;_++)za.fromBufferAttribute(u,_),vf(za,_,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vf(i,t,e,n,s,r,a){let o=Kc.distanceSqToPoint(i);if(o<e){let h=new L;Kc.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends fn{constructor(t,e,n,s,r,a,o,h,l){super(t,e,n,s,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,h=r-1,l;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,p=(a-c)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=e||(a.isVector2?new ot:new L);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,h=new te;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Xe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Xe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(h.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Kr=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,p=l-this.aY;h=f*c-p*u+this.aX,l=f*u+p*c+this.aY}return n.set(h,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends Kr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,a,o,h){i=r,t=o,e=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){s(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,c,u){let f=(a-r)/l-(o-r)/(l+c)+(o-a)/c,p=(o-a)/c-(h-a)/(c+u)+(h-o)/u;f*=c,p*=c,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ka=new L,Gl=new Nh,Wl=new Nh,Xl=new Nh,jc=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),l=ka);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(c),p);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),Gl.initNonuniformCatmullRom(l.x,u.x,f.x,c.x,_,x,g),Wl.initNonuniformCatmullRom(l.y,u.y,f.y,c.y,_,x,g),Xl.initNonuniformCatmullRom(l.z,u.z,f.z,c.z,_,x,g)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,u.x,f.x,c.x,this.tension),Wl.initCatmullRom(l.y,u.y,f.y,c.y,this.tension),Xl.initCatmullRom(l.z,u.z,f.z,c.z,this.tension));return n.set(Gl.calc(h),Wl.calc(h),Xl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,h=i*o;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*o+r*i+e}function T_(i,t){let e=1-i;return e*e*t}function A_(i,t){return 2*(1-i)*i*t}function R_(i,t){return i*i*t}function Wr(i,t,e,n){return T_(i,t)+A_(i,e)+R_(i,n)}function C_(i,t){let e=1-i;return e*e*e*t}function I_(i,t){let e=1-i;return 3*e*e*i*t}function P_(i,t){return 3*(1-i)*i*i*t}function L_(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return C_(i,t)+I_(i,e)+P_(i,n)+L_(i,s)}var lo=class extends Pn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},th=class extends Pn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Pn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends Pn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Pn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends Pn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(yf(o,h.x,l.x,c.x,u.x),yf(o,h.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Mf=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:jc,CubicBezierCurve:lo,CubicBezierCurve3:th,EllipseCurve:Kr,LineCurve:co,LineCurve3:eh,QuadraticBezierCurve:ho,QuadraticBezierCurve3:nh,SplineCurve:uo}),ih=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),l=h===0?0:1-a/h;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let l=0;l<h.length;l++){let c=h[l];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Mf[s.type]().fromJSON(s))}return this}},sh=class extends ih{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new co(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ho(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new lo(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,h){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,s,r,a,o,h),this}absellipse(t,e,n,s,r,a,o,h){let l=new Kr(t,e,n,s,r,a,o,h);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rh=class i extends Ie{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],h=[],l=[],c=1/e,u=new L,f=new ot,p=new L,_=new L,x=new L,g=0,d=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:g=t[A+1].x-t[A].x,d=t[A+1].y-t[A].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(x.x,x.y,x.z);break;default:g=t[A+1].x-t[A].x,d=t[A+1].y-t[A].y,p.x=d*1,p.y=-g,p.z=d*0,_.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),h.push(p.x,p.y,p.z),x.copy(_)}for(let A=0;A<=e;A++){let m=n+A*c*s,M=Math.sin(m),U=Math.cos(m);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*U,a.push(u.x,u.y,u.z),f.x=A/e,f.y=E/(t.length-1),o.push(f.x,f.y);let b=h[3*E+0]*M,T=h[3*E+1],y=h[3*E+0]*U;l.push(b,T,y)}}for(let A=0;A<e;A++)for(let m=0;m<t.length-1;m++){let M=m+A*t.length,U=M,E=M+t.length,b=M+t.length+1,T=M+1;r.push(U,E,T),r.push(b,T,E)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},fo=class i extends rh{constructor(t=1,e=1,n=4,s=8){let r=new sh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Qr=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],h=[],l=new L,c=new ot;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,h.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],p=[],_=0,x=[],g=n/2,d=0;A(),a===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(c),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(p,2));function A(){let M=new L,U=new L,E=0,b=(e-t)/n;for(let T=0;T<=r;T++){let y=[],v=T/r,C=v*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,G=B*h+o,Y=Math.sin(G),W=Math.cos(G);U.x=C*Y,U.y=-v*n+g,U.z=C*W,u.push(U.x,U.y,U.z),M.set(Y,b,W).normalize(),f.push(M.x,M.y,M.z),p.push(B,1-v),y.push(_++)}x.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let v=x[y][T],C=x[y+1][T],N=x[y+1][T+1],B=x[y][T+1];(t>0||y!==0)&&(c.push(v,C,B),E+=3),(e>0||y!==r-1)&&(c.push(C,N,B),E+=3)}l.addGroup(d,E,0),d+=E}function m(M){let U=_,E=new ot,b=new L,T=0,y=M===!0?t:e,v=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*v,0),f.push(0,v,0),p.push(.5,.5),_++;let C=_;for(let N=0;N<=s;N++){let G=N/s*h+o,Y=Math.cos(G),W=Math.sin(G);b.x=y*W,b.y=g*v,b.z=y*Y,u.push(b.x,b.y,b.z),f.push(0,v,0),E.x=Y*.5+.5,E.y=W*.5*v+.5,p.push(E.x,E.y),_++}for(let N=0;N<s;N++){let B=U+N,G=C+N;M===!0?c.push(G,G+1,B):c.push(G+1,G,B),T+=3}l.addGroup(d,T,M===!0?1:2),d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class i extends Mn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ah=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let m=new L,M=new L,U=new L;for(let E=0;E<e.length;E+=3)p(e[E+0],m),p(e[E+1],M),p(e[E+2],U),h(m,M,U,A)}function h(A,m,M,U){let E=U+1,b=[];for(let T=0;T<=E;T++){b[T]=[];let y=A.clone().lerp(M,T/E),v=m.clone().lerp(M,T/E),C=E-T;for(let N=0;N<=C;N++)N===0&&T===E?b[T][N]=y:b[T][N]=y.clone().lerp(v,N/C)}for(let T=0;T<E;T++)for(let y=0;y<2*(E-T)-1;y++){let v=Math.floor(y/2);y%2===0?(f(b[T][v+1]),f(b[T+1][v]),f(b[T][v])):(f(b[T][v+1]),f(b[T+1][v+1]),f(b[T+1][v]))}}function l(A){let m=new L;for(let M=0;M<r.length;M+=3)m.x=r[M+0],m.y=r[M+1],m.z=r[M+2],m.normalize().multiplyScalar(A),r[M+0]=m.x,r[M+1]=m.y,r[M+2]=m.z}function c(){let A=new L;for(let m=0;m<r.length;m+=3){A.x=r[m+0],A.y=r[m+1],A.z=r[m+2];let M=g(A)/2/Math.PI+.5,U=d(A)/Math.PI+.5;a.push(M,1-U)}_(),u()}function u(){for(let A=0;A<a.length;A+=6){let m=a[A+0],M=a[A+2],U=a[A+4],E=Math.max(m,M,U),b=Math.min(m,M,U);E>.9&&b<.1&&(m<.2&&(a[A+0]+=1),M<.2&&(a[A+2]+=1),U<.2&&(a[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function p(A,m){let M=A*3;m.x=t[M+0],m.y=t[M+1],m.z=t[M+2]}function _(){let A=new L,m=new L,M=new L,U=new L,E=new ot,b=new ot,T=new ot;for(let y=0,v=0;y<r.length;y+=9,v+=6){A.set(r[y+0],r[y+1],r[y+2]),m.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),E.set(a[v+0],a[v+1]),b.set(a[v+2],a[v+3]),T.set(a[v+4],a[v+5]),U.copy(A).add(m).add(M).divideScalar(3);let C=g(U);x(E,v+0,A,C),x(b,v+2,m,C),x(T,v+4,M,C)}}function x(A,m,M,U){U<0&&A.x===1&&(a[m]=A.x-1),M.x===0&&M.z===0&&(a[m]=U/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function d(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fr=class i extends ah{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var po=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],h=[],l=[],c=[],u=t,f=(e-t)/s,p=new L,_=new ot;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let d=r+g/n*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),h.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,c.push(_.x,_.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let d=0;d<n;d++){let A=d+g,m=A,M=A+n+1,U=A+n+2,E=A+1;o.push(m,M,E),o.push(M,U,E)}}this.setIndex(o),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ln=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),l=0,c=[],u=new L,f=new L,p=[],_=[],x=[],g=[];for(let d=0;d<=n;d++){let A=[],m=d/n,M=0;d===0&&a===0?M=.5/e:d===n&&h===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){let E=U/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+m*o),u.y=t*Math.cos(a+m*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+m*o),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+M,1-m),A.push(l++)}c.push(A)}for(let d=0;d<n;d++)for(let A=0;A<e;A++){let m=c[d][A+1],M=c[d][A],U=c[d+1][A],E=c[d+1][A+1];(d!==0||a>0)&&p.push(m,M,E),(d!==n-1||h<Math.PI)&&p.push(M,U,E)}this.setIndex(p),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ys=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],h=[],l=[],c=new L,u=new L,f=new L;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let x=_/s*r,g=p/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),f.subVectors(u,c).normalize(),h.push(f.x,f.y,f.z),l.push(_/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let x=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,A=(s+1)*p+_;a.push(x,g,A),a.push(g,d,A)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mo=class extends be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},go=class extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _o=class extends Mi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ha(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function U_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=t,o=2*e-n;break;case Mu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case yu:a=t,h=2*n-e;break;case Mu:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),x=_*_,g=x*_,d=-f*g+2*f*x-f*_,A=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*_+1,m=(-1-p)*g+(1.5+p)*x+.5*_,M=p*g-p*x;for(let U=0;U!==o;++U)r[U]=d*a[c+U]+A*a[l+U]+m*a[h+U]+M*a[u+U];return r}},lh=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[h+f]*c;return r}},ch=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case Pc:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Pc;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&U_(s))for(let o=0,h=s.length;o!==h;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(s)h=!0;else{let u=o*n,f=u-n,p=u+n;for(let _=0;_!==n;++_){let x=e[u+_];if(x!==e[f+_]||x!==e[p+_]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,l=0;l!==n;++l)e[h+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Pc;var Ms=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ya;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends Yn{};hh.prototype.ValueTypeName="color";var uh=class extends Yn{};uh.prototype.ValueTypeName="number";var fh=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),l=t*o;for(let c=l+o;l!==c;l+=4)In.slerpFlat(r,0,a,l-o,a,l,h);return r}},xo=class extends Yn{InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Yn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ya;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends Yn{};dh.prototype.ValueTypeName="vector";var ph=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return _}return null}}},D_=new ph,mh=class{constructor(t){this.manager=t!==void 0?t:D_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yo=class extends vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ql=new te,bf=new L,Sf=new L,gh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _h=class extends gh{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ef(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ef();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ef(){return performance.now()}var Fh="\\[\\]\\.:\\/",N_=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",F_="[^"+Fh.replace("\\.","")+"]",O_=/((?:WC+[\/:])*)/.source.replace("WC",Oh),B_=/(WCOD+)?/.source.replace("WCOD",F_),z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),k_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),H_=new RegExp("^"+O_+B_+z_+k_+"$"),V_=["material","materials","bones","map"],xh=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N_,"")}static parseTrackName(t){let e=H_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=xh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var To={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},G_=new hr(-1,1,1,-1,0,1),Bh=class extends Ie{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},W_=new Bh,Yi=class{constructor(t){this._mesh=new ae(W_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,G_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ao=class extends Sn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qi.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Yi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ea=class extends Sn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ro=class extends Sn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Co=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ao(To),this.copyPass.material.blending=ei,this.clock=new bo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),h.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ea!==void 0&&(a instanceof ea?n=!0:a instanceof Ro&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Io=class extends Sn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Xf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends Sn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,a,{type:bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new qe(r,a,{type:bn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new qe(r,a,{type:bn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Xf;this.highPassUniforms=qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(h[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=To;this.copyUniforms=qi.clone(c.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:nr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new ni,this.fsQuad=new Yi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this.fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[h].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[h]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[h]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[h];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};gr.BlurDirectionX=new ot(1,0);gr.BlurDirectionY=new ot(0,1);var qf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Po=class extends Sn{constructor(){super();let t=qf;this.uniforms=qi.clone(t.uniforms),this.material=new mo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Yi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Xt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Zf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,h=new Ie,l=0;for(let c=0;c<i.length;++c){let u=i[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,p,c),l+=p}}if(e){let c=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let _=0;_<p.count;++_)u.push(p.getX(_)+c);c+=i[f].attributes.position.count}h.setIndex(u)}for(let c in r){let u=Yf(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<a[c].length;++x)p.push(a[c][x][f]);let _=Yf(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(_)}}return h}function Yf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new he(a,e,n),h=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=h/e;for(let f=0,p=c.count;f<p;f++)for(let _=0;_<e;_++){let x=c.getComponent(f,_);o.setComponent(f+u,_,x)}}else a.set(c.array,h);h+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var na=new L;function Un(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),h=Math.PI/4;na.copy(t),na[n]=0,na.normalize();let l=.5*a/(a+o),c=1-na.angleTo(i)/h;return Math.sign(na[e])===1?c*l:o/(a+o)+l+l*(1-c)}var Lo=class extends _s{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,h=new L,l=new L(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=c.length/6,_=new L,x=.5/s;for(let g=0,d=0;g<c.length;g+=3,d+=2)switch(o.fromArray(c,g),h.copy(o),h.x-=Math.sign(h.x)*x,h.y-=Math.sign(h.y)*x,h.z-=Math.sign(h.z)*x,h.normalize(),c[g+0]=l.x*Math.sign(o.x)+h.x*r,c[g+1]=l.y*Math.sign(o.y)+h.y*r,c[g+2]=l.z*Math.sign(o.z)+h.z*r,u[g+0]=h.x,u[g+1]=h.y,u[g+2]=h.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[d+0]=Un(_,h,"z","y",r,n),f[d+1]=1-Un(_,h,"y","z",r,e);break;case 1:_.set(-1,0,0),f[d+0]=1-Un(_,h,"z","y",r,n),f[d+1]=1-Un(_,h,"y","z",r,e);break;case 2:_.set(0,1,0),f[d+0]=1-Un(_,h,"x","z",r,t),f[d+1]=Un(_,h,"z","x",r,n);break;case 3:_.set(0,-1,0),f[d+0]=1-Un(_,h,"x","z",r,t),f[d+1]=1-Un(_,h,"z","x",r,n);break;case 4:_.set(0,0,1),f[d+0]=1-Un(_,h,"x","y",r,t),f[d+1]=1-Un(_,h,"y","x",r,e);break;case 5:_.set(0,0,-1),f[d+0]=Un(_,h,"x","y",r,t),f[d+1]=1-Un(_,h,"y","x",r,e);break}}};var Uo=new gt,ee=(i,t)=>{let e=new gt(i);return t>=0?e.lerp(new gt("#fff"),t):e.lerp(new gt("#000"),-t)};function an(i,t,e=0,n=0,s=0,r=1,a=1,o=1,h=0,l=0,c=0,u=1){let f=i.index?i.toNonIndexed():i;f.deleteAttribute("uv");let p=new te().compose(new L(e,n,s),new In().setFromEuler(new Qe(h,l,c)),new L(r,a,o));f.applyMatrix4(p),Uo.set(t).multiplyScalar(u);let _=f.attributes.position.count,x=new Float32Array(_*3);for(let g=0;g<_;g++)x[g*3]=Uo.r,x[g*3+1]=Uo.g,x[g*3+2]=Uo.b;return f.setAttribute("color",new he(x,3)),f}var Hh=1,Pe=i=>{Hh=i},Zi=(i,t=5)=>Math.max(t,Math.round(i*Hh)),I=(i,t,e,n,s,r,a,o,h,l,c)=>an(new Ln(t,Zi(t>.5?34:t>.2?16:10),Zi(t>.5?24:t>.2?11:7,4)),i,e,n,s,r,a,o,h,l,c),st=(i,t,e,n,s,r,a,o,h,l,c=16)=>an(new Mn(t,e,n,Zi(c)),i,s,r,a,1,1,1,o,h,l),At=(i,t,e,n,s,r,a,o,h,l=14)=>an(new vs(t,e,l<8?l:Zi(l)),i,n,s,r,1,1,1,a,o,h),Ct=(i,t,e,n,s,r,a,o,h)=>an(new fo(t,e,Zi(4,2),Zi(12)),i,n,s,r,1,1,1,a,o,h),it=(i,t,e,n,s,r,a,o=.12,h,l,c)=>an(new Lo(t,e,n,Hh<.6?1:2,o),i,s,r,a,1,1,1,h,l,c),Wt=(i,t,e,n,s,r,a,o,h)=>an(new ys(t,e,Zi(8,4),Zi(22,10)),i,n,s,r,1,1,1,a,o,h),ue=i=>{let t=Zf(i);return i.forEach(e=>e.dispose()),t},kh="#ffffff",Ts="#14141c";function je(i,t,e,n=.24,s=Ts){let r=[];for(let a of[-1,1])r.push(I(kh,n,i,t,e*a,.7),I(s,n*.62,i+n*.42,t,e*a*.94,.6),I(kh,n*.2,i+n*.76,t+n*.28,e*a*.86,.6));return r}var Es=(i,t,e=.22)=>{let n=new ys(e,.045,8,14,Math.PI);return an(n,"#5b1f2a",i,t,0,1,.7,1,Math.PI,Math.PI/2,0)},ws=(i,t,e,n="#ff8fa3")=>[I(n,.15,i,t,e,.35,.75,1),I(n,.15,i,t,-e,.35,.75,1)],Dn=(i,t,e=.95,n=.45,s=.24)=>[-1,1].map(r=>({at:[0,e,n*r],ph:r>0?0:Math.PI,g:[Ct(i,s,e*.45,0,-e*.4,0),I(t,s*1.35,.14,-e+s*.75,0,1.35,.62,1)]})),ia=(i,t,e=1.15,n=.45,s=.2,r=-.95,a=.75)=>[[r,-1,0],[r,1,Math.PI],[a,-1,Math.PI],[a,1,0]].map(([o,h,l])=>({at:[o,e,n*h],ph:l,g:[Ct(i,s,e*.55,0,-e*.42,0),I(t,s*1.2,.05,-e+s*.7,0,1.2,.7,1)]})),bi=(i,t,e=1.95,n=.85,s=.15,r=.16)=>[-1,1].map(a=>({at:[s,e,n*a],ph:a>0?Math.PI:0,g:[Ct(i,r,.5,.05,-.32,.06*a,0,0,.15),I(t,r*1.25,.12,-.68,.1*a)]})),X_={dino(i){let t=ee(i,.6),e=ee(i,-.25),n="#ffb02e",s={};s.body=[I(i,.95,-.1,1.55,0,1.05,1.05,.88),I(t,.8,.22,1.45,0,.92,1,.78)];for(let r=0;r<4;r++)s.body.push(At(n,.2,.42,-.62-r*.12,2.35-r*.36,0,0,0,.9+r*.25,4));return s.head={at:[.3,2.55,0],g:[I(i,.68,.05,.3,0,1,.92,.95),I(i,.5,.58,.12,0,1.15,.78,1),I(t,.44,.62,-.04,0,1.08,.6,.95),I(e,.06,1.1,.26,.16),I(e,.06,1.1,.26,-.16),...je(.42,.52,.36,.25),...ws(.6,.12,.44),At(n,.18,.4,-.3,.88,0,0,0,.45,4),At(n,.17,.36,-.55,.55,0,0,0,.95,4)]},s.tail={at:[-.8,1.35,0],g:[At(i,.55,1.7,-.7,.02,0,0,0,Math.PI/2+.12),At(n,.14,.32,-.45,.45,0,0,0,.4,4),At(n,.12,.28,-.9,.32,0,0,0,.4,4)]},s.legs=Dn(i,e,.95,.48,.28),s.arms=bi(i,t,1.95,.7,.55,.13),s},robot(i){let t="#aeb8c6",e="#3b4252",n={};return n.body=[it(i,1.35,1.35,1.5,0,1.6,0,.28),it("#e8edf5",.2,.75,.95,.64,1.6,0,.09),st(e,.3,.3,.25,0,2.38,0),st(t,.18,.18,1.75,0,1.95,0,Math.PI/2),it(e,.45,.9,.95,-.75,1.65,0,.12)],n.head={at:[0,2.5,0],g:[it(i,1.35,1,1.5,0,.48,0,.3),it(Ts,.22,.6,1.2,.62,.5,0,.1),st(t,.05,.05,.4,0,1.12,0),st(t,.2,.2,1.75,0,.5,0,Math.PI/2)],glow:[I("#59f3ff",.16,.73,.55,.3,.4,1.2,1),I("#59f3ff",.16,.73,.55,-.3,.4,1.2,1),I("#ff4d6d",.15,0,1.36,0)]},n.glow=[I("#7dff9b",.1,.76,1.78,.22),I("#ffd23f",.1,.76,1.78,-.22),I("#4de1ff",.17,-1,1.38,.24,.5),I("#4de1ff",.17,-1,1.38,-.24,.5)],n.legs=Dn(t,e,.95,.42,.2),n.arms=bi(t,i,2,.98,0,.16),n},penguin(i){let t="#ff9f1c",e={};return e.body=[I(i,1,-.05,1.5,0,.98,1.3,1),I("#fbfdff",.88,.2,1.4,0,.92,1.22,.86)],e.head={at:[0,2.5,0],g:[I(i,.8,0,.35,0),I("#fbfdff",.42,.44,.3,.28,.9,1.1,.9),I("#fbfdff",.42,.44,.3,-.28,.9,1.1,.9),...je(.72,.42,.3,.19),At(t,.2,.5,.98,.18,0,0,0,-Math.PI/2),...ws(.74,.1,.44),Wt("#ff4d6d",.62,.17,0,-.28,0,Math.PI/2),it("#ff4d6d",.16,.7,.3,.55,-.65,.4,.07)]},e.legs=Dn(t,t,.45,.42,.18),e.arms=[-1,1].map(n=>({at:[0,2.05,.92*n],ph:n>0?Math.PI:0,g:[I(i,.55,0,-.48,.1*n,.6,1.15,.26,.2*n)]})),e},cat(i){let t=ee(i,.65),e=ee(i,-.3),n="#ff9db5",s={};return s.body=[I(i,.82,-.2,1.5,0,1.45,.92,.88),I(t,.6,.55,1.35,0,.9,.95,.85),Wt(e,.7,.07,-.3,1.52,0,0,Math.PI/2),Wt(e,.65,.07,-.75,1.5,0,0,Math.PI/2)],s.head={at:[.85,2.2,0],g:[I(i,.78,0,.3,0,.92,.92,1.08),I(t,.36,.52,.08,0,.9,.7,1.15),I(n,.1,.84,.2,0,1,.8,1.2),...je(.55,.42,.34,.23,"#1c5a3a"),At(i,.32,.62,-.05,1.05,.46,.25,0,0),At(i,.32,.62,-.05,1.05,-.46,-.25,0,0),At(n,.19,.4,.09,1,.46,.25,0,0),At(n,.19,.4,.09,1,-.46,-.25,0,0),...[-1,1].flatMap(r=>[0,1].map(a=>st("#fff",.015,.015,.7,.62,.1-a*.1,.62*r,Math.PI/2+.15*r*(a?1:-1))))]},s.tail={at:[-1.25,1.75,0],g:[Ct(i,.15,1.1,-.22,.6,0,0,0,.35),I(e,.2,-.46,1.28,0)]},s.legs=ia(i,t),s},frog(i){let t=ee(i,.65),e={};return e.body=[I(i,1.05,-.05,1.4,0,1.05,.95,1.05),I(t,.88,.25,1.22,0,.98,.88,.96)],e.head={at:[.15,2,0],g:[I(i,.92,0,.28,0,1,.72,1.12),I(t,.72,.28,.06,0,1,.55,1.14),I(i,.38,.22,.9,.52),I(i,.38,.22,.9,-.52),...je(.42,.95,.52,.29),Es(.93,.3,.4),...ws(.82,.26,.62)]},e.legs=Dn(i,ee(i,-.15),.8,.68,.27),e.arms=bi(i,t,1.7,1,.2,.14),e},princess(i){let t="#ffd9b8",e="#ffcf4a",n={},s=ee(i,.45);return n.body=[an(new Mn(.42,1.15,1.45,24),i,0,1.12,0),Wt(s,1.12,.12,0,.42,0,Math.PI/2),I(i,.5,0,1.92,0,.9,.8,1),Wt(zh,.45,.06,0,1.75,0,Math.PI/2),I(s,.26,0,2.05,.5),I(s,.26,0,2.05,-.5)],n.head={at:[0,2.3,0],g:[I(t,.64,.05,.4,0),I(e,.72,-.14,.48,0,.95,1,1.05),I(e,.5,-.45,-.1,0,.8,1.5,1.15),I(e,.32,.4,.82,.2,.8,.5,1.2),I(e,.3,.38,.84,-.22,.8,.5,1),...je(.56,.42,.25,.19,"#2c55b8"),Es(.66,.2,.13),...ws(.56,.24,.36),st(zh,.38,.33,.2,-.02,1.14,0,0,0,0,20),...[0,1,2,3,4].map(r=>At(zh,.1,.3,-.02+.32*Math.cos(r*1.257),1.34,.32*Math.sin(r*1.257))),I("#ff3b6b",.09,.36,1.16,0)]},n.legs=Dn(t,ee(i,-.2),.55,.3,.15),n.arms=bi(t,t,2.05,.6,.05,.11),n},unicorn(i){let t=ee(i,.72),e={},n=["#ff6bb5","#ffb84d","#6be0ff","#a78bff"];return e.body=[I(t,.85,-.2,1.75,0,1.4,.92,.88),Ct(t,.42,.7,.75,2.2,0,0,0,-.5)],e.head={at:[.95,2.65,0],g:[I(t,.6,.1,.3,0,1,.95,.92),I(ee(i,.35),.38,.62,.1,0,1,.82,.92),...je(.42,.45,.32,.21,"#5a2a8a"),At(t,.15,.42,-.1,.95,.3),At(t,.15,.42,-.1,.95,-.3),...n.map((s,r)=>I(s,.3-r*.02,-.32-r*.14,.75-r*.42,0,.9,1.1,.75))],glow:[At("#ffd76a",.13,.9,.38,1.12,0,0,0,-.35)]},e.tail={at:[-1.35,1.95,0],g:n.map((s,r)=>Ct(s,.13,.8,-.28-r*.04,-.35,(r-1.5)*.13,0,0,-.5))},e.legs=ia(t,i,1.25),e},ninja(i){let t="#ffd9b8",e="#ff3350",n=ee(i,-.35),s={};return s.body=[I(i,.82,0,1.55,0,.95,1.1,1),Wt(e,.76,.11,0,1.35,0,Math.PI/2),it(e,.12,.45,.2,.75,1.1,.15,.05),st("#c9d3e0",.05,.05,1.7,-.85,1.95,0,.7),st(n,.08,.08,.55,-.85,2.75,.68,.7)],s.head={at:[0,2.35,0],g:[I(i,.78,0,.45,0),I(t,.62,.22,.5,0,.98,.42,1.08),...je(.7,.52,.27,.17),Wt(e,.72,.09,0,.8,0,Math.PI/2+.05),it(e,.85,.07,.17,-1.05,.78,.14,.03,0,.25,.2),it(e,.75,.07,.17,-1,.68,-.12,.03,0,-.2,-.05)]},s.legs=Dn(i,n,.95,.38,.22),s.arms=bi(i,t,2,.82,0,.15),s},tabodi(i){let t="#fff3cf",e=ee(i,-.35),n={};return n.body=[I(i,1.2,0,1.75,0,.95,1.08,.98),I(t,.92,.36,1.5,0,.88,1,.9),...[.9,1.6,2.3].map(s=>Wt(e,Math.sqrt(Math.max(.1,1.44-((s-1.75)/1.08)**2))*.93,.09,-.06,s,0,Math.PI/2))],n.head={at:[.1,2.3,0],g:[...je(.82,.1,.38,.34),Es(1.06,-.42,.24),it(kh,.1,.24,.22,1.1,-.52,0,.04),st(i,.05,.07,.6,-.1,.95,.35,.3),st(i,.05,.07,.6,-.1,.95,-.35,-.3)],glow:[I("#ffd23f",.17,-.1,1.28,.45),I("#ffd23f",.17,-.1,1.28,-.45)]},n.legs=Dn(i,e,.7,.5,.24),n.arms=bi(i,t,1.75,1.12,.1,.14),n},redpanda(i){let t="#d0632a",e="#fff0d8",n="#3a221a",s={};return s.body=[I(t,.98,0,1.5,0,.98,1.12,1),I(n,.72,.34,1.35,0,.92,1.05,.9),Wt(i,.62,.2,.05,2.25,0,Math.PI/2),it(i,.2,.85,.34,.75,1.8,.35,.08,.1,0,.12)],s.head={at:[.05,2.4,0],g:[I(t,.82,0,.42,0,.95,.9,1.1),I(e,.36,.55,.22,0,1,.75,1.1),I(Ts,.11,.9,.34,0,1,.8,1.2),I(e,.24,.52,.3,.52,.7,1,.9),I(e,.24,.52,.3,-.52,.7,1,.9),I(e,.13,.62,.84,.3),I(e,.13,.62,.84,-.3),...je(.7,.52,.29,.17),I(t,.3,-.05,1.08,.6,.6),I(t,.3,-.05,1.08,-.6,.6),I(e,.19,.08,1.08,.6,.6),I(e,.19,.08,1.08,-.6,.6)]},s.tail={at:[-.85,1.1,0],g:[0,1,2,3,4].map(r=>I(r%2?e:t,.36-r*.02,-.3-r*.3,.12+r*r*.06,0))},s.legs=Dn(n,n,.8,.46,.27),s.arms=bi(n,n,1.95,.9,.1,.19),s},polar(i){let t="#f4f8ff",e="#d9e5f2",n={};return n.body=[I(t,1.12,0,1.55,0,.98,1.1,1),I(e,.82,.4,1.4,0,.88,1,.9)],n.head={at:[.05,2.5,0],g:[I(t,.8,0,.4,0),I(t,.42,.62,.2,0,1,.75,1),I(Ts,.14,1.02,.32,0,.8,.8,1.3),I(t,.26,-.05,1.06,.52),I(t,.26,-.05,1.06,-.52),I(e,.15,.1,1.06,.52),I(e,.15,.1,1.06,-.52),it(i,.16,.42,.58,.72,.6,.34,.07),it(i,.16,.42,.58,.72,.6,-.34,.07),it(i,.1,.1,.3,.76,.66,0,.04),it("#10131c",.1,.28,.44,.79,.6,.34,.04),it("#10131c",.1,.28,.44,.79,.6,-.34,.04),it(i,.8,.09,.07,.32,.66,.74,.03),it(i,.8,.09,.07,.32,.66,-.74,.03)]},n.legs=Dn(t,e,.75,.52,.32),n.arms=bi(t,e,2,1,.05,.23),n},moose(i){let t="#e2b071",e=ee(i,-.55),n={};return n.body=[I(i,.88,-.25,1.75,0,1.4,.95,.9),I(i,.6,.65,2.1,0,.95,1.15,.9)],n.head={at:[.95,2.5,0],g:[I(i,.58,0,.32,0),I(e,.48,.58,.08,0,1.05,.8,.95),I(Ts,.07,1,.24,.18),I(Ts,.07,1,.24,-.18),...je(.34,.52,.32,.2),...[-1,1].flatMap(s=>[Ct(t,.1,.5,-.1,.98,.55*s,.95*s),I(t,.42,-.1,1.24,1*s,.25,.75,1),At(t,.1,.42,-.1,1.68,.8*s),At(t,.1,.42,-.1,1.62,1.2*s,.35*s),I(i,.22,-.15,.62,.62*s,.5,.6,1.2)])]},n.tail={at:[-1.4,1.95,0],g:[I(ee(i,.5),.2,-.1,0,0)]},n.legs=ia(i,e,1.2,.45,.2),n},owl(i){let t="#fff0cf",e="#ff9f1c",n={},s=ee(i,-.25);return n.body=[I(i,1.05,0,1.6,0,.95,1.18,1),I(t,.85,.3,1.4,0,.9,1.05,.88),...[0,1,2].map(r=>I(s,.1,1.04-r*.02,1.5-r*.28,r%2?.2:-.2,.4,.8,1.2))],n.head={at:[0,2.45,0],g:[I(i,.9,0,.3,0,.95,.85,1.12),I(t,.44,.5,.34,.38,.7),I(t,.44,.5,.34,-.38,.7),...je(.76,.36,.37,.3,"#5a3200"),At(e,.15,.4,.95,.12,0,0,0,-2.1),At(i,.24,.65,0,1.05,.6,.45),At(i,.24,.65,0,1.05,-.6,-.45)]},n.wings=[-1,1].map(r=>({at:[-.05,2.1,.92*r],s:r,g:[I(s,.62,-.1,-.5,.12*r,.75,1.2,.28)]})),n.legs=Dn(e,e,.5,.4,.15),n},fox(i){let t="#fff8ee",e="#3a2430",n={};return n.body=[I(i,.78,-.2,1.55,0,1.45,.9,.86),I(t,.56,.62,1.45,0,.85,1,.82)],n.head={at:[.85,2.15,0],g:[I(i,.7,0,.32,0,.95,.92,1.1),At(t,.36,.85,.72,.12,0,0,0,-Math.PI/2-.1),I(Ts,.12,1.14,.1,0),I(t,.3,.3,.1,.45),I(t,.3,.3,.1,-.45),...je(.5,.45,.32,.2),At(i,.3,.78,-.08,1.1,.45,.22),At(i,.3,.78,-.08,1.1,-.45,-.22),At(e,.17,.45,.06,1.12,.45,.22),At(e,.17,.45,.06,1.12,-.45,-.22)]},n.tail={at:[-1.25,1.6,0],g:[I(i,.48,-.6,.25,0,1.5,.95,.95,0,0,-.35),I(t,.34,-1.2,.48,0,1.2,.95,.95,0,0,-.35)]},n.legs=ia(i,e),n},bee(i){let t="#231c1c",e={};return e.body=[I(i,.95,-.1,1.75,0,1.25,1,1),Wt(t,.88,.17,.12,1.75,0,0,Math.PI/2),Wt(t,.8,.17,-.58,1.75,0,0,Math.PI/2),At(t,.2,.5,-1.4,1.75,0,0,0,Math.PI/2)],e.head={at:[.85,2,0],g:[I(ee(i,.35),.72,.15,.1,0),...je(.7,.24,.32,.25),Es(.86,-.1,.18),...ws(.74,-.02,.45),st(t,.035,.035,.6,.2,.95,.28,.35),st(t,.035,.035,.6,.2,.95,-.28,-.35),I(t,.12,.2,1.25,.39),I(t,.12,.2,1.25,-.39)]},e.wings=[-1,1].map(n=>({at:[-.15,2.55,.25*n],s:n,fast:!0,g:[I("#eafcff",.62,-.1,.5,.35*n,.75,1.1,.12,.6*n)]})),e.legs=Dn(t,t,.75,.35,.12),e},octo(i){let t=ee(i,.5),e={};return e.body=[I(i,1.08,0,2.2,0,.98,1.15,1.02),I(t,.14,-.4,3.1,.5),I(t,.18,-.15,3.25,-.4),I(t,.11,-.7,2.9,-.2)],e.head={at:[.1,2.2,0],g:[...je(.82,.1,.4,.33),Es(1,-.38,.22),...ws(.86,-.3,.6)]},e.legs=[0,1,2,3,4,5].map(n=>{let s=n/6*Math.PI*2+.5;return{at:[Math.cos(s)*.62,1.35,Math.sin(s)*.68],ph:n*1.05,g:[Ct(i,.23,.65,Math.cos(s)*.12,-.5,Math.sin(s)*.12,Math.sin(s)*-.2,0,Math.cos(s)*.2),I(t,.25,Math.cos(s)*.28,-1.08,Math.sin(s)*.28,1.1,.8,1.1)]}}),e},yeti(i){let t="#f7fbff",e="#8fc4ec",n={};return n.body=[I(t,1.15,0,1.75,0,.92,1.12,1.05),it(i,.5,.75,1.1,.78,1.55,0,.2),...[0,1,2,3,4,5].map(s=>At(t,.26,.5,-.1+Math.cos(s)*.7,.72,Math.sin(s*1.05)*.8,Math.PI))],n.head={at:[.1,2.55,0],g:[I(t,.82,0,.35,0,.95,.95,1.05),I(e,.56,.38,.28,0,.8,.85,1.05),...je(.76,.4,.26,.18),Es(.84,.1,.18),At("#c9b8ff",.15,.55,-.05,1.1,.5,.45),At("#c9b8ff",.15,.55,-.05,1.1,-.5,-.45),At(t,.18,.4,0,1.2,0)]},n.legs=Dn(t,e,.8,.5,.33),n.arms=bi(t,e,2.15,1.08,.05,.27),n},ladybug(i){let t="#1d1a22",e={};return e.body=[I(i,1.08,-.15,1.55,0,1.12,1.02,1.08),I(t,.98,0,1.35,0,1.12,.95,1),it(t,1.9,.08,.08,-.2,2.62,0,.03),...[[-.6,2.35,.45],[-.6,2.35,-.45],[.2,2.45,.45],[.2,2.45,-.45],[-.95,1.85,.65],[-.95,1.85,-.65],[-.25,1.95,1],[-.25,1.95,-1]].map(n=>I(t,.21,...n))],e.head={at:[.85,2,0],g:[I(t,.72,.1,.12,0),...je(.64,.24,.33,.28),Es(.8,-.12,.2),...ws(.7,-.05,.48),st(t,.035,.035,.55,.15,.95,.25,.35),st(t,.035,.035,.55,.15,.95,-.25,-.35),I(i,.13,.15,1.22,.35),I(i,.13,.15,1.22,-.35)]},e.legs=ia(t,t,.8,.62,.13,-.7,.5),e}},zh="#ffc62e",av=Object.keys(X_);function $f(){let i=new be({side:Ke,depthWrite:!1,fog:!1,uniforms:{top:{value:new gt},mid:{value:new gt},low:{value:new gt},sd:{value:new L(0,1,0)},sc:{value:new gt},stars:{value:0},aur:{value:0},t:{value:0}},vertexShader:"varying vec3 v; void main(){ v=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 v; uniform vec3 top,mid,low,sd,sc; uniform float stars,aur,t;
      float h(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){ vec3 d=normalize(v); float y=d.y; vec3 c=mix(low,mid,smoothstep(-.04,.2,y)); c=mix(c,top,smoothstep(.12,.72,y));
        float s=max(dot(d,normalize(sd)),0.); c+=sc*(pow(s,6.)*.18+pow(s,60.)*.35); c=mix(c,sc*1.7,smoothstep(.9975,.9986,s));
        if(stars>0.){ vec3 q=floor(d*170.); float r=h(q); vec3 f=fract(d*170.)-.5; float tw=.6+.4*sin(t*2.+r*90.); c+=stars*step(.9955,r)*smoothstep(.4,.05,length(f))*tw*smoothstep(.02,.3,y)*1.5; }
        if(aur>0.){ float a=atan(d.z,d.x); float w=sin(a*5.+t*.25)*.5+sin(a*11.-t*.4)*.25; float b=smoothstep(0.,.05,y-.2-w*.07)*smoothstep(.55,.2,y-w*.07); float ray=.65+.35*sin(a*60.+sin(a*9.+t)*4.); c+=aur*b*ray*mix(vec3(.1,1.,.55),vec3(.55,.25,1.),smoothstep(.22,.5,y))*.55; }
        gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace("gl_FragColor=vec4(c,1.); #include",`gl_FragColor=vec4(c,1.);
#include`)}),t=new ae(new Ln(200,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function Jf(i){return new be({uniforms:{a:{value:new gt},b:{value:new gt},k:{value:0},t:{value:0},sx:{value:0},fc:{value:new gt},fn:{value:30},ff:{value:120}},vertexShader:`varying vec2 q; varying float dz; uniform float sx; void main(){ vec4 w=modelMatrix*vec4(position,1.); q=vec2(w.x+sx,w.z); vec4 m=viewMatrix*w; dz=-m.z; m.y-=${i}*m.z*m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec2 q; varying float dz; uniform vec3 a,b,fc; uniform float k,t,fn,ff;
      float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 p=q*.42; float w=n(p+vec2(t*.25,t*.1)+n(p*1.7-t*.2)*1.6); float r=1.-abs(w*2.-1.); r=pow(r,6.); vec3 c=mix(a*(.55+.45*w),b,r); c*=1.+k*(.35+r); c=mix(c,fc,smoothstep(fn,ff,dz)); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})}var Kf="#ffffff",Si="#15131a",Wh=Math.PI;function le(i,t,e,n,s,r=40){let a=new Ln(1,r,Math.round(r*.7)).toNonIndexed(),o=a.attributes.position,h=new Float32Array(o.count*3),l=new L;a.deleteAttribute("uv");let c=new Float32Array(o.count*3),u=new L,f=new L,p=new L,_=new L,x=.02,g=(d,A)=>{d.normalize();let m=n(d.x,d.y,d.z);return A.set(d.x*m*i,d.y*m*t,d.z*m*e)};for(let d=0;d<o.count;d++){l.fromBufferAttribute(o,d).normalize();let A=s(l.x,l.y,l.z);h.set([A.r,A.g,A.b],d*3),p.set(Math.abs(l.y)>.9?1:0,Math.abs(l.y)>.9?0:1,0).cross(l).normalize(),_.copy(l).cross(p);let m=g(l.clone(),new L);g(l.clone().addScaledVector(p,x),u).sub(m),g(l.clone().addScaledVector(_,x),f).sub(m),u.cross(f).normalize(),u.dot(m)<0&&u.negate(),c.set([u.x,u.y,u.z],d*3),o.setXYZ(d,m.x,m.y,m.z)}return a.setAttribute("normal",new he(c,3)),a.setAttribute("color",new he(h,3)),a}var Rt=i=>new gt(i),fe=(i,t,e,n)=>i.translate(t,e,n);var dn=(i,t,e,n,s=Si,r=null,a=.45)=>[-1,1].flatMap(o=>[I(Kf,n,i,t,e*o,.6),I(s,n*.55,i+n*.42,t-n*.05,e*o*.9,.5),I(Kf,n*.17,i+n*.68,t+n*.22,e*o*.82,.5),...r?[it(r,n*.4,n*.38,n*2.1,i+n*.45,t+n*.95,e*o,.03,-o*a)]:[]]),si=(i,t,e,n,s=5)=>[I("#4a0f18",1,i,t,0,.12,n,e),...Array.from({length:s},(r,a)=>{let o=(a-(s-1)/2)/s*1.55;return At("#fff8e2",e*.16,n*.75,i+.09,t+n*.55*Math.sqrt(1-o*o*.8),o*e,Wh,0,0,6)})],Vh=(i,t="#3f9a35",e=5,n=.55)=>Array.from({length:e},(s,r)=>{let a=r/e*6.283;return I(r%2?t:ee(t,.2),n*.55,Math.cos(a)*n*.6,i,Math.sin(a)*n*.6,1,.22,.5,0,-a,0)}),Qf={tomato:()=>[fe(le(1,.86,1,(i,t,e)=>1+.05*Math.cos(Math.atan2(e,i)*6)*(1-t*t)-(t>.8?(t-.8)*.7:0),(i,t)=>Rt("#e5261c").lerp(Rt("#ff7a3d"),Math.max(0,t)*.35)),0,1.05,0),...Vh(1.8),st("#4c8a2e",.07,.09,.35,0,1.95,0,0,0,.25),...dn(.82,1.25,.36,.25,Si,"#5a0c0c"),...si(.95,.72,.4,.17)],onion:()=>[fe(le(1,1,1,(i,t)=>t>.55?1+(t-.55)*1:1,(i,t,e)=>Rt("#a44a86").lerp(Rt("#f0c9e6"),.5+.5*Math.sin(Math.atan2(e,i)*13)).lerp(Rt("#d9a766"),t>.8?.8:0)),0,1.1,0),...[0,1,2].map(i=>At("#6bb04a",.08,.7,(i-1)*.12,2.65,i%2*.1,0,0,(1-i)*.3)),...dn(.82,1.3,.36,.27,"#4a1750","#5a1c4c"),...si(.96,.78,.34,.14,4),I("#8fe3ff",.1,1.02,1,.45,.6,1.5,1),I("#8fe3ff",.1,1.02,1,-.45,.6,1.5,1)],carrot:()=>[fe(le(.62,1.45,.62,(i,t)=>.62+t*.42+.02*Math.sin(t*28),(i,t)=>Rt("#ff7a14").lerp(Rt("#d95a08"),.5+.5*Math.sin(t*26))),0,1.5,0),...[0,1,2,3,4].map(i=>At(i%2?"#4fae37":"#3a8f2c",.14,1.1,Math.cos(i*1.26)*.18,3.2,Math.sin(i*1.26)*.18,Math.sin(i*1.26)*.45,0,-Math.cos(i*1.26)*.45)),...dn(.5,2.1,.24,.2,Si,"#8a3404"),...si(.52,1.6,.24,.13,4)],eggplant:()=>[fe(le(1.15,1.6,1.15,(i,t)=>1-Math.max(0,t)*.32,()=>Rt("#4b1c6e")),0,1.65,0),...Vh(3.05,"#4d8a3a",6,.95),st("#4d8a3a",.12,.16,.6,0,3.35,0,0,0,.3),...dn(.98,2,.38,.28,"#a01020","#220a36"),...si(1.12,1.25,.5,.2,6)],chili:()=>[Ct("#d9141a",.42,.9,0,1.2,0),fe(le(.42,.42,.42,()=>1,()=>Rt("#d9141a"),16),0,1.75,0),At("#d9141a",.4,1.1,-.2,.4,0,0,0,Wh-.35),st("#4c8a2e",.44,.36,.28,0,2.15,0),st("#4c8a2e",.07,.09,.5,-.08,2.5,0,0,0,.4),...dn(.34,1.7,.2,.19,Si,"#5a0808"),I("#3a0508",.17,.42,1.2,0,.5,1,1.1)],garlic:()=>[fe(le(.95,.9,.95,(i,t,e)=>(t>.6?1+(t-.6)*.9:1)+.08*Math.abs(Math.cos(Math.atan2(e,i)*3.5))*(1-t*t),(i,t,e)=>Rt("#fbf5ea").lerp(Rt("#c9a3c9"),.4*Math.abs(Math.sin(Math.atan2(e,i)*7)))),0,1,0),st("#e6dcc3",.12,.2,.5,0,2.05,0),...dn(.85,1.15,.32,.22,"#3a5a1c","#8a6a8a"),...si(.97,.7,.32,.13,4)],clove:()=>[fe(le(.42,.62,.42,(i,t)=>1-Math.max(0,t)*.35,()=>Rt("#fbf5ea"),18),0,.62,0),...dn(.34,.75,.16,.14,Si,"#8a6a8a")],broccoli:()=>[st("#8cc463",.5,.62,1.3,0,.8,0),...[[0,2.25,0,.8],[.45,1.95,.5,.62],[.45,1.95,-.5,.62],[-.5,1.95,.45,.62],[-.5,1.95,-.45,.62],[.1,1.8,.85,.5],[.1,1.8,-.85,.5]].map(([i,t,e,n],s)=>fe(le(n,n*.9,n,(r,a,o)=>1+.09*Math.sin(r*13+s)*Math.sin(a*13)*Math.sin(o*13+s),(r,a,o)=>Rt("#2f7d2a").lerp(Rt("#6cc04a"),.5+.5*Math.sin(r*13+s)*Math.sin(o*13+s)),22),i,t,e)),...dn(.55,1.15,.26,.2,Si,"#2f5a1c"),...si(.62,.68,.26,.11,4)],corn:()=>[Ct("#f7c52b",.55,1.3,0,1.55,0),...Array.from({length:48},(i,t)=>{let e=t*2.399,n=.8+t/48*1.65;return I(t%3?"#ffd84a":"#f2b21c",.13,Math.cos(e)*.55,n,Math.sin(e)*.55)}),...[-1,1].map(i=>I("#6fb243",.55,-.05,.85,.5*i,.9,1.8,.25,.25*i)),I("#5a9c35",.5,-.5,.9,0,.3,1.8,1),...dn(.6,1.9,.26,.21,Si,"#8a5a08"),I("#4a2008",.18,.68,1.35,0,.5,1,1)],cucumber:()=>[fe(le(.6,1.3,.6,(i,t,e)=>1+.05*Math.sin(t*17)*Math.sin(Math.atan2(e,i)*5),(i,t,e)=>Rt("#3f8f35").lerp(Rt("#9ad46a"),.5+.5*Math.sin(Math.atan2(e,i)*9)).lerp(Rt("#2f7a2a"),Math.abs(t)>.85?.7:0)),0,1.35,0),I("#ffd84a",.2,0,2.7,0,1,.6,1),...dn(.5,1.75,.27,.24,Si,"#23521c"),...si(.6,1.2,.28,.13,4)],pea:()=>[fe(le(.55,1.2,.8,(i,t)=>1-t*t*.25,()=>Rt("#5fae3a")),-.1,1.25,0),...[.55,1.2,1.85].map((i,t)=>I(t===1?"#a6e85a":"#93d94c",.46,.18,i,0)),At("#4d8a2c",.13,.6,-.1,2.6,0,0,0,.3),...dn(.5,1.95,.2,.2,Si,"#2f5a1c"),I("#23410f",.16,.62,1.2,0,.5,1,1)],cabbage:()=>[fe(le(1.1,1,1.1,(i,t,e)=>1+.05*Math.sin(Math.atan2(e,i)*7+t*5),(i,t,e)=>Rt("#8fce5a").lerp(Rt("#e2f7b8"),.5+.5*Math.sin(Math.atan2(e,i)*14+t*6))),0,1.15,0),...[0,1,2,3,4,5].map(i=>{let t=i*1.047+.5;return I(i%2?"#6fb243":"#82c452",.75,Math.cos(t)*.85,.75,Math.sin(t)*.95,.35,1.05,1,0,-t,.25)}),...dn(1.05,1.5,.4,.27,"#7a1c10","#2f5a1c"),...si(1.14,.95,.5,.22,6)],beet:()=>[fe(le(1.1,1.05,1.1,(i,t,e)=>1+.03*Math.sin(t*16)-(t<-.6?(-.6-t)*-.6:0),(i,t)=>Rt("#8a1648").lerp(Rt("#c2306e"),.5+.5*Math.sin(t*13))),0,1.35,0),...[0,1,2,3,4].map(i=>I(i%2?"#4fae37":"#3a8f2c",.5,Math.cos(i*1.26)*.45,2.8,Math.sin(i*1.26)*.45,.35,1.5,.9,Math.sin(i*1.26)*.5,0,-Math.cos(i*1.26)*.5)),...dn(.98,1.65,.38,.27,"#ffd23f","#3a0620"),...si(1.1,1.05,.48,.2,6)],pumpkin:()=>[fe(le(1.25,1,1.25,(i,t,e)=>1+.09*Math.abs(Math.cos(Math.atan2(e,i)*5))*(1-t*t)-(t>.8?(t-.8)*.8:0),(i,t,e)=>Rt("#f27a12").lerp(Rt("#c4500a"),.7*(1-Math.abs(Math.cos(Math.atan2(e,i)*5))))),0,1.15,0),st("#5c7a2c",.14,.22,.6,0,2.2,0,0,0,.3),...Vh(2.05,"#4d8a3a",4,.5),...dn(1.1,1.5,.42,.28,"#ffd23f","#5a2404"),...si(1.24,.85,.62,.26,7)]},q_=(i,t)=>[st("#ffc62e",t,t*.9,.28,0,i,0,0,0,0,20),...[0,1,2,3,4,5].map(e=>At("#ffc62e",.14,.42,Math.cos(e*1.047)*t*.88,i+.33,Math.sin(e*1.047)*t*.88)),I("#ff2d55",.1,t,i,0),I("#4de1ff",.1,t*.5,i,t*.85),I("#4de1ff",.1,t*.5,i,-t*.85)],fv=Object.keys(Qf),Do={};function jf(i,t){let e=i+(t?"B":"");if(!Do[e]){Pe(t?1:.7);try{let n=Qf[i]();t&&n.push(...q_({broccoli:3,cabbage:2.2,beet:2.45,pumpkin:2.15}[i],.6)),Do[e]=ue(n),Do[e].rotateY(Wh)}finally{Pe(1)}}return Do[e]}var Gh,td=()=>(Gh||(Pe(.6),Gh=ue([Ct("#3a2a22",.09,.3,0,-.15,0),I("#2b2020",.2,-.1,-.36,0,1.4,.7,1)]),Pe(1)),Gh),Nn={tomato:["#e5261c",1,2],onion:["#d98ac0",1,2.3],carrot:["#ff7a14",.65,3],eggplant:["#6b2f96",1.2,3.3],chili:["#e0181c",.6,2.4],garlic:["#f4ead8",.95,2],clove:["#f4ead8",.45,1.2],broccoli:["#4fa03a",1.05,2.9],corn:["#ffd84a",.7,2.6],pumpkin:["#f27a12",1.3,2.2],cucumber:["#7cc452",.65,2.7],pea:["#a6e85a",.75,2.4],cabbage:["#b5e080",1.2,2.2],beet:["#b02a68",1.2,2.5]};var $i=Math.PI,As=i=>{Pe(.55);try{return i()}finally{Pe(1)}},nd=new gt,No={k:1},ed=(i,t,e,n,s=26)=>le(i,t,i,(r,a,o)=>{let h=Math.hypot(r,o);return 1+.02*Math.sin(Math.atan2(o,r)*5)+(h<.85?(1-Math.abs(a))*0:.03)},(r,a,o)=>{let h=Math.hypot(r,o);return nd.copy(Rt(e)).lerp(Rt(n),h>.8?.85:.18*(.5+.5*Math.sin(r*14)*Math.cos(o*13)))},Math.round(s*No.k)),De={pancake:{name:"\u05E4\u05E0\u05E7\u05D9\u05D9\u05E7",icon:"\u{1F95E}",tip:"\u05E2\u05D5\u05D1\u05E8 \u05D3\u05E8\u05DA \u05DB\u05DE\u05D4 \u05D9\u05E8\u05E7\u05D5\u05EA",rate:5.2,dmg:1,speed:66,pierce:3,top:"#b85c12",geo:i=>i?ed(.62,.15,"#c9782a","#f4d08a",22):As(()=>ue([ed(.6,.15,"#c9782a","#f4d08a",20),I("#a8500f",.3,.02,.12,0,1.1,.2,1),it("#ffe88a",.18,.1,.18,0,.19,0,.03)]))},toast:{name:"\u05E4\u05E8\u05E0\u05E5\u05F3 \u05D8\u05D5\u05E1\u05D8",icon:"\u{1F35E}",tip:"\u05D7\u05D6\u05E7 \u05D5\u05DE\u05E2\u05D9\u05E3 \u05D0\u05D7\u05D5\u05E8\u05D4",rate:2.9,dmg:2.6,speed:54,push:9,top:"#fff3d0",geo:()=>As(()=>ue([it("#a8622a",.95,.24,.85,0,0,0,.09),st("#a8622a",.3,.3,.24,.4,0,.22),st("#a8622a",.3,.3,.24,.4,0,-.22),it("#f0b95a",.8,.28,.7,0,0,0,.08),I("#ffffff",.17,.05,.17,0,1.3,.5,1),I("#e23048",.13,.08,.28,.02),I("#e23048",.1,-.2,.2,.18)]))},ice:{name:"\u05D2\u05DC\u05D9\u05D3\u05D4",icon:"\u{1F366}",tip:"\u05DE\u05E7\u05E4\u05D9\u05D0\u05D4 \u05D0\u05EA \u05DE\u05D9 \u05E9\u05DE\u05E1\u05D1\u05D9\u05D1",rate:3.4,dmg:1,speed:50,freeze:2.6,area:3.4,top:"#ffb3d1",geo:()=>As(()=>ue([At("#d99a4a",.3,.85,0,-.42,0,$i),Wt("#c07f35",.27,.05,0,-.04,0,$i/2),I("#ff9cc4",.36,0,.18,0),I("#fff6e2",.29,.05,.52,0),I("#8a4a22",.22,0,.75,0),I("#e2203a",.09,0,.98,0)]))},waffle:{name:"\u05D5\u05D5\u05E4\u05DC \u05D1\u05DC\u05D2\u05D9",icon:"\u{1F9C7}",tip:"\u05D7\u05D5\u05D6\u05E8 \u05DB\u05DE\u05D5 \u05D1\u05D5\u05DE\u05E8\u05E0\u05D2",rate:3.4,dmg:2.2,speed:58,pierce:99,back:!0,top:"#5a2c14",geo:()=>As(()=>ue([it("#c9822c",.98,.12,.98,0,0,0,.05),...[-.4,-.13,.13,.4].flatMap(i=>[it("#f0b04a",1,.26,.11,0,0,i,.03),it("#f0b04a",.11,.26,1,i,0,0,.03)]),I("#ffffff",.2,0,.22,0,1,.8,1),I("#5a2c14",.13,.04,.36,.02)]))},crepe:{name:"\u05E7\u05E8\u05E4",icon:"\u{1F32F}",tip:"\u05E2\u05D5\u05D8\u05E3 \u05D9\u05E8\u05E7 \u05D5\u05DE\u05E9\u05EA\u05E7 \u05D0\u05D5\u05EA\u05D5",rate:2.8,dmg:1.2,speed:56,wrap:4,top:"#f3d08c",geo:()=>As(()=>ue([At("#f0cc86",.4,1.1,0,0,0,0,0,$i/2),At("#d9a650",.41,.35,.36,0,0,0,0,$i/2),I("#5a2c14",.27,-.55,0,0,.6,1,1),I("#e23048",.13,-.66,.1,.1),I("#fff2b0",.13,-.66,.02,-.14),I("#ffffff",.11,-.66,-.14,.05)]))}},id=i=>As(()=>ue([I(i,.4,0,0,0,.35,.8,1),I(i,.13,.02,-.36,.16,.6,1.9,1),I(i,.11,.02,-.32,-.18,.6,1.5,1),I(i,.13,0,.18,.32,.5,1,1),I(ee(i,.5),.09,-.12,.13,.05,.4,.8,1.4),...[0,1,2,3].map(t=>Ct(["#ff4d8a","#4dc3ff","#ffe14d","#7dff9b"][t],.03,.08,-.14,Math.sin(t*1.7)*.18,Math.cos(t*1.7)*.22,t,0,0))])),sd=()=>ue([At("#f0cc86",1.1,1.8,0,.75,0,$i),Wt("#d9a650",.98,.13,0,1.6,0,$i/2),I("#d9a650",.17,.5,.9,.3),I("#d9a650",.14,-.5,1.1,.35),I("#d9a650",.15,-.2,.7,-.5)]),rd=()=>ue([le(3.2,3.2,.85,(i,t,e)=>1+.02*Math.sin(i*9)*Math.sin(t*8),(i,t,e)=>{let n=Math.hypot(i,t);return nd.copy(Rt("#c9782a")).lerp(Rt("#f6d592"),n>.86?.9:.2*(.5+.5*Math.sin(i*11)*Math.cos(t*12)))},56),...[-1,1].flatMap(i=>[I("#a8500f",1.6,0,0,.78*i,1.05,1,.12),...[0,1,2,3,4].map(t=>I("#a8500f",.5,Math.cos(t*1.257)*1.7,Math.sin(t*1.257)*1.7,.74*i,1,1,.22)),it("#ffe88a",.95,.95,.3,0,0,.95*i,.1,0,0,.4)])]),Xh={syrup:()=>ue([st("#a8500f",.42,.5,1,0,.55,0,0,0,0,22),I("#a8500f",.42,0,1.05,0,1,.6,1),st("#ffffff",.17,.2,.35,0,1.4,0),At("#e23b4e",.18,.35,0,1.7,0),it("#fff4dc",.08,.5,.6,-.46,.55,0,.03),it("#fff4dc",.08,.5,.6,.46,.55,0,.03),Wt("#a8500f",.2,.06,0,.75,.58,0,$i/2)]),choc:()=>ue([it("#5a2c14",.3,1.5,1.05,0,.85,0,.06),...[0,1,2].flatMap(i=>[-1,1].flatMap(t=>[it("#7a4224",.42,.4,.42,0,.38+i*.47,t*.25,.05)])),it("#e23b6a",.38,.62,1.13,0,.3,0,.05)]),cream:()=>ue([I("#ffffff",.62,0,.5,0,1,.6,1),I("#fff6f0",.47,0,.88,0,1,.7,1),I("#ffffff",.3,0,1.2,0),At("#ffffff",.17,.35,.03,1.48,0,0,0,-.25),I("#e2203a",.15,.1,1.35,.16),...[0,1,2,3,4,5].map(i=>Ct(["#ff4d8a","#4dc3ff","#ffe14d"][i%3],.045,.12,Math.cos(i*1.05)*.5,.72,Math.sin(i*1.05)*.5,i,0,i))]),heart:()=>ue([I("#ff3355",.45,0,1.15,.32,.7),I("#ff3355",.45,0,1.15,-.32,.7),At("#ff3355",.72,.95,0,.55,0,$i)])},ad=()=>As(()=>ue([le(.4,.48,.4,(i,t)=>1-Math.max(0,-t)*.28,(i,t,e)=>Rt(Math.sin(i*15)*Math.sin(t*13)*Math.sin(e*15)>.3?"#ffe08a":"#ee2440"),18),...[0,1,2,3,4].map(i=>I("#4fae37",.17,Math.cos(i*1.257)*.17,.42,Math.sin(i*1.257)*.17,1.2,.3,.6,0,-i*1.257,0))]));var ve=Math.PI,qh=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},En=[{id:"lior",name:"\u05DC\u05D9\u05D0\u05D5\u05E8",perk:"\u05D6\u05D5\u05E8\u05E7 \u05DE\u05D4\u05E8 \u05D9\u05D5\u05EA\u05E8",easy:"\u05DC\u05D9\u05D0\u05D5\u05E8 \u05D6\u05D5\u05E8\u05E7 \u05D5\u05E7\u05D5\u05E4\u05E5 \u05DC\u05D1\u05D3",rate:1.15,dmg:1,jump:1.05,power:1,syrup:"#a8500f",tie:"#e23b6a",line:.27,skin:"#efb48c",hair:"#5a3824",hair2:"#8a5c3c",eye:"#4a2c1a",jacket:"#3f6ea8",jacket2:"#2c4f80",stitch:"#a9c6e6",shirt:"#2d3658",pants:"#c9ad8a",shoe:"#f6f4ec",knot:!0},{id:"orian",name:"\u05D0\u05D5\u05E8\u05D9\u05D0\u05DF",perk:"\u05D4\u05E9\u05D3\u05E8\u05D5\u05D2\u05D9\u05DD \u05E9\u05DC\u05D4 \u05DE\u05D7\u05D6\u05D9\u05E7\u05D9\u05DD \u05DB\u05E4\u05D5\u05DC",easy:"\u05D0\u05D5\u05E8\u05D9\u05D0\u05DF \u05D6\u05D5\u05E8\u05E7\u05EA \u05D5\u05E7\u05D5\u05E4\u05E6\u05EA \u05DC\u05D1\u05D3",rate:1,dmg:1,jump:1.1,power:2,syrup:"#e2305a",line:.12,skin:"#f0bd98",hair:"#33211a",hair2:"#6b4632",eye:"#3f2415",jacket:"#7fa3cc",jacket2:"#5d82ae",stitch:"#d9a45c",shirt:"#7fa3cc",pants:"#23222a",shoe:"#f3b6cf",sock:"#ff3d8f",coat:["#ddb3a0","#b07f6a"],skirt:["#dda0dc","#cf8fd8","#ebb6e6"],curls:!0},{id:"orad",name:"\u05D0\u05D5\u05E8\u05E2\u05D3",perk:"\u05D0\u05DC\u05D5\u05E3 \u05D2\u05F3\u05D5\u05D3\u05D5: \u05DB\u05DC \u05D6\u05E8\u05D9\u05E7\u05D4 \u05D7\u05D6\u05E7\u05D4 \u05D9\u05D5\u05EA\u05E8",easy:"\u05D0\u05D5\u05E8\u05E2\u05D3 \u05D6\u05D5\u05E8\u05E7 \u05D5\u05E7\u05D5\u05E4\u05E5 \u05DC\u05D1\u05D3",rate:1,dmg:1.35,jump:1.05,power:1,syrup:"#a8500f",line:.2,tall:.96,skin:"#efb78f",hair:"#4d2a16",hair2:"#8a5530",eye:"#46301c",jacket:"#2c46a6",jacket2:"#233a8c",stitch:"#2f63c4",shirt:"#f7f7fb",pants:"#2450a8",shoe:"#efb78f",gi:"#2f63c4",belt:"#ffc21c"}],od=(i,t,e,n,s)=>{let r=Math.atan2(n,t)*5.2,a=e*6.4,o=Math.floor(a),h=r+o%2*.5,l=h-Math.floor(h)-.5,c=a-o-.5,u=Math.hypot(l*1.1,c)+.05*Math.sin(r*7+a*5);return s.set(u<.36&&u>.15?i.coat[1]:i.coat[0])},Fo=class{constructor(t,e){this.k=t,this.root=new Ue,this.inner=new Ue,this.root.add(this.inner),this.geos=[],this.t=0,this.thr=0,this.sq=0,this.sv=0,this.lean=0,this.yaw=0,this.kx=0,this.kv=0,this.blink=2,this.mood=0,this.root.scale.setScalar(t.tall||.88);let n=(b,T,y=e.toy)=>{let v=Array.isArray(b)?ue(b):b;this.geos.push(v);let C=new ae(v,y);return C.castShadow=C.receiveShadow=!0,T.add(C),C},s=(b,T,y,v)=>{let C=new Ue;return C.position.set(T,y,v),b.add(C),C},r=t.skin,a=Rt(t.jacket),o=Rt(t.jacket2),h=Rt(t.stitch),l=Rt(t.shirt),c=new gt;this.body=s(this.inner,0,1.22,0);let u=(b,T)=>{let y=Math.sqrt(Math.max(0,1-b*b-T*T)),v=(1-Math.max(0,b-.55)*.35)*1.03;return[y*v*.7,b*v*.82+.72,T*v*.82]},f=()=>{let b=[];for(let T of[1,-1])for(let y=0;y<24;y++){let v=y/23,C=.93-v*(T>0?1.5:1.25),N=T*(.36-v*(T>0?.62:.5)),B=u(C,N);b.push(I(t.gi,.1,B[0]+(T>0?.03:0),B[1],B[2],.55,.9,1.05))}b.push(Wt(t.gi,.34,.09,-.03,1.44,0,ve/2-.12));for(let T of[-1,1])for(let y of[-.07,.07])b.push(Ct("#ffffff",.022,.34,y,1.37,.5*T,ve/2+.42*T));return b.push(st(t.jacket,.73,.84,.5,0,.04,0,0,0,0,36),Wt(t.belt,.75,.075,0,.3,0,ve/2),Wt(t.belt,.755,.06,0,.22,0,ve/2),it(t.belt,.18,.2,.26,.77,.26,0,.06),st("#ffffff",.17,.17,.05,.6,1,.42,0,0,ve/2+.1,24),st("#e0912e",.12,.12,.07,.61,1,.42,0,0,ve/2+.1,20)),b},p=[];if(!t.gi)for(let b=0;b<26;b++)for(let T of[-1,1]){let y=-.56+b/25*1.44,v=T*(.115+Math.max(0,y)*.34),C=Math.sqrt(Math.max(0,1-y*y-v*v)),N=(1-Math.max(0,y-.55)*.35)*1.005;p.push(Ct(t.stitch,.036,.05,C*N*.7,y*N*.82+.72,v*N*.82))}n([...p,fe(le(.7,.82,.82,(b,T)=>1+.1*(T<-.55?1:0)-Math.max(0,T-.55)*.35,(b,T,y)=>{let v=.1+Math.max(0,T)*.34,C=Math.abs(y);return t.gi?b>.2&&T>.2&&C<(T-.2)*.62?l:c.copy(a).lerp(o,.5+.5*Math.sin(T*60)*Math.sin(Math.atan2(y,b)*34)):b>.3&&C<v?l:b>.3&&C<v+.05?h:T<-.55?Math.abs(T+.58)<.025?h:o:b<0&&Math.abs(T-.42)<.022||b<0&&T<.42&&Math.abs(C-.42)<.02?h:c.copy(a).lerp(o,.35*(.5+.5*Math.sin(b*23+y*31)*Math.sin(T*27))).lerp(h,.08+.1*Math.max(0,T))},130),0,.72,0),...t.gi?f():[it(t.jacket2,.1,.36,.34,.6,.92,.43,.05,0,-.55,.08),it(t.jacket2,.1,.36,.34,.6,.92,-.43,.05,0,.55,.08),it(t.stitch,.11,.05,.36,.605,1.08,.43,.02,0,-.55,.08),it(t.stitch,.11,.05,.36,.605,1.08,-.43,.02,0,.55,.08),...[1.12,.86,.6,.34].flatMap((b,T)=>[I("#dfe5ee",.055,.67-(T===0?.08:0),b,.22+(b-.3)*.2,.5)]),it(t.jacket,.42,.12,.3,.3,1.45,.34,.05,.5,-.5,-.35),it(t.jacket,.42,.12,.3,.3,1.45,-.34,.05,-.5,.5,-.35),it(t.coat?t.coat[0]:t.jacket,.14,.24,.85,-.36,1.47,0,.06,0,0,.35)],Wt(t.shirt,.3,.09,.03,1.46,0,ve/2-.15),st(r,.24,.27,.35,0,1.55,0)],this.body),this.pack=s(this.body,-.82,.62,0);let _=[];for(let b=0;b<4;b++)_.push(fe(De.pancake.geo(!0).scale(.92,1,.92),0,-.3+b*.22,0));if(_.push(I(t.syrup,.4,0,.52,0,1.05,.14,1),I(t.syrup,.12,-.42,.35,.16,.6,1.9,1),I(t.syrup,.1,-.4,.4,-.2,.6,1.4,1),it("#ffe27a",.24,.13,.24,0,.6,0,.04,0,.5)),n(_,this.pack),n([-1,1].flatMap(b=>[Ct("#e2574a",.055,.75,.2,1.42,.42*b,0,0,ve/2-.25),Ct("#e2574a",.055,.62,.56,1.02,.52*b,0,0,.12)]),this.body),t.coat){n([fe(le(.8,.95,.96,(y,v,C)=>{let N=qh(-.02,.1,y-.5+Math.max(0,Math.abs(C)-.45)*1.2);return(1+.035*Math.abs(Math.sin(v*7)))*(1-.35*N)-Math.max(0,v-.6)*.4},(y,v,C)=>od(t,y,v,C,c),120),0,.62,0),...[-1,1].flatMap(y=>[Ct(t.coat[0],.12,.85,.4,.66,.68*y,0,0,.1),Ct("#f7e6da",.022,.9,.51,.66,.63*y,0,0,.1)])],this.body),this.skirt=s(this.inner,0,1.38,0);let b=(y,v,C,N)=>{let B=new Mn(v*.72,v,C,72,5,!0).toNonIndexed(),G=B.attributes.position,Y=G.count,W=new Float32Array(Y*3),tt=Rt(N),X=Rt("#ffffff");B.deleteAttribute("uv");for(let at=0;at<Y;at++){let mt=G.getX(at),yt=G.getY(at),kt=G.getZ(at),ne=.5-yt/C,Z=Math.atan2(kt,mt),et=1+.07*ne*Math.sin(Z*13+y*9);G.setXYZ(at,mt*et,yt+y+.03*ne*Math.sin(Z*13),kt*et),c.copy(tt).lerp(X,.12*ne+(Math.sin(Z*31+yt*40)*Math.sin(Z*17-yt*53)>.86?.6:0)),W.set([c.r,c.g,c.b],at*3)}return B.setAttribute("color",new he(W,3)),B.computeVertexNormals(),B},T=e.toy.clone();T.onBeforeCompile=e.toy.onBeforeCompile,T.customProgramCacheKey=e.toy.customProgramCacheKey,T.side=Xn,this.extra=T,n([b(-.08,.86,.34,t.skirt[2]),b(-.27,.97,.34,t.skirt[0]),b(-.46,1.08,.36,t.skirt[1])],this.skirt,T)}t.gi&&(this.belt=s(this.body,.84,.22,0),n([-1,1].map(b=>it(t.belt,.06,.56,.15,.03,-.27,.12*b,.025,.28*b)),this.belt)),this.head=s(this.body,.03,2.38,0);let x=Rt(t.hair),g=Rt(t.hair2),d=Rt(r),A=Rt("#f59a8a"),m=le(.84,.84,.83,(b,T,y)=>1+Math.exp(-((T+.32)**2+(Math.abs(y)-.5)**2+(b-.72)**2)*7)*.075-(T<-.5?(-.5-T)*.16:0),(b,T,y)=>c.copy(d).lerp(A,.55*Math.exp(-((T+.27)**2+(Math.abs(y)-.6)**2)*22)*(b>0?1:0)),48),M=(b,T,y)=>T-b*.72+t.line-Math.abs(y)*.12+.05*Math.sin(y*9+1),U=le(.9,.93,.9,(b,T,y)=>.7+.32*qh(-.06,.08,M(b,T,y))+.012*Math.sin(Math.atan2(y,b-.25)*26),(b,T,y)=>c.copy(x).lerp(g,(.5+.5*Math.sin(Math.atan2(y,b-.25)*26))*.6*qh(-.3,.8,T)),96);n([m,U,I(r,.17,.02,-.08,.86,.7,1.1,.55),I(r,.17,.02,-.08,-.86,.7,1.1,.55),I(ee(r,-.12),.09,.05,-.08,.92,.6,1.1,.4),I(ee(r,-.12),.09,.05,-.08,-.92,.6,1.1,.4),I(ee(r,.08),.115,.87,-.13,0,.8,.85,1.05),Ct(t.hair,.045,.2,.3,.02,.8,.1,0,.12),Ct(t.hair,.045,.2,.3,.02,-.8,-.1,0,.12)],this.head),this.eyes=[-1,1].map(b=>{let T=s(this.head,.75,.08,.31*b);return T.rotation.y=-.36*b,n([I("#ffffff",.185,0,0,0,.45,1.1,.95),I(t.eye,.13,.055,0,-.02*b,.35,1.05,1),I("#0f0a08",.075,.09,0,-.02*b,.35,1.05,1),I("#ffffff",.042,.115,.06,.035,.4),I("#ffffff",.022,.115,-.05,-.05,.4)],T),T}),this.lids=[-1,1].map(b=>{let T=s(this.head,.79,.07,.31*b);return n([Ct("#3a2418",.022,.2,0,0,0,ve/2)],T),T.visible=!1,T}),this.brows=[-1,1].map(b=>{let T=s(this.head,.79,.35,.32*b);return n([Ct(t.hair2,.026,.17,0,0,0,ve/2)],T),T.s=b,T}),this.mouth=s(this.head,.79,-.37,0),n([fe(le(.085,.2,.29,(b,T)=>T>.12?.12/T:1,()=>Rt("#7a1f28"),26),0,.04,0),I("#f2788a",.14,.04,-.06,0,.4,.55,1.05),it("#ffffff",.07,.07,.36,.05,.035,0,.025)],this.mouth),this.smile=s(this.head,.83,-.33,0);let E=new ys(.17,.028,8,18,ve);if(n([fe(Y_(E,"#8a3038"),0,0,0)],this.smile),t.knot&&(this.knot=s(this.head,.12,.9,0),n([Wt(t.tie,.12,.05,0,.03,0,ve/2),At(t.hair,.17,.3,0,-.02,0,ve,0,0),...[0,1,2,3,4,5].map(b=>Ct(b%2?t.hair:t.hair2,.075,.2,Math.cos(b*1.047)*.09,.2,Math.sin(b*1.047)*.09,Math.sin(b*1.047)*.55,0,-Math.cos(b*1.047)*.55)),I(t.hair,.13,0,.18,0)],this.knot)),t.curls){this.curls=s(this.head,-.3,.1,0);let b=[fe(le(.62,.95,.98,(y,v,C)=>{let N=Math.atan2(C,y);return 1+.045*Math.sin(N*13+Math.sin(v*9)*1.6)+.035*Math.sin(v*15+N*4)-Math.max(0,y)*.25},(y,v,C)=>{let N=Math.atan2(C,y);return c.copy(x).lerp(g,.75*(.5+.5*Math.sin(N*13+Math.sin(v*9)*1.6))*(.6+.4*Math.sin(v*15+N*4)))},84),-.16,-.32,0)],T=(y,v,C,N,B,G)=>{for(let Y=0;Y<N;Y++){let W=Y*1.1+G;b.push(I(Y%4?t.hair:t.hair2,B*(1-Y/N*.35),y+Math.cos(W)*B*.45,v-Y*B*.62,C+Math.sin(W)*B*.45,1,.9,1))}};for(let y=0;y<9;y++){let v=ve+(y-4)*.42;T(-.16+Math.cos(v)*.5,-.7,Math.sin(v)*.82,10,.12,y)}for(let y of[-1,1])T(.3,.05,.9*y,14,.1,y),T(.12,.1,.97*y,16,.12,y*2);n(b,this.curls)}t.gi&&n(fe(le(.52,.25,.6,(b,T,y)=>1+.05*Math.sin(y*17+b*5)+Math.max(0,b)*.12,(b,T,y)=>c.copy(x).lerp(g,.7*(.5+.5*Math.sin(y*17+b*5))),56).rotateZ(-.38),.3,.78,0),this.head),this.arms=[-1,1].map(b=>{let T=s(this.body,0,1.28,.74*b),y=(C,N,B,G,Y)=>fe(le(C,N,C,(W,tt)=>1+.06*Math.abs(Math.sin(tt*5)),(W,tt,X)=>od(t,W,tt*.6,X,c),36),B,G,Y);n(t.gi?[I(t.jacket,.29,0,0,0),Ct(t.jacket,.25,.28,0,-.24,.04*b),Ct("#ffffff",.022,.24,0,-.1,.27*b+0,.1*b)]:t.coat?[y(.33,.46,0,-.16,.03*b)]:[I(t.jacket,.27,0,0,0),Ct(t.jacket,.21,.28,0,-.26,.05*b)],T);let v=s(T,0,-.52,.06*b);return n([...t.gi?[st(t.jacket,.23,.31,.44,0,-.14,0,0,0,0,22),Wt(t.jacket2,.3,.03,0,-.36,0,ve/2),st(r,.13,.14,.3,0,-.38,0)]:t.coat?[y(.29,.36,0,-.1,0),st(t.coat[1],.2,.2,.12,0,-.4,0)]:[Ct(t.jacket,.19,.2,0,-.14,0),st(t.stitch,.235,.235,.17,0,-.33,0),st(t.jacket2,.225,.225,.19,0,-.33,0)],I(r,.19,0,-.52,0),Ct(r,.06,.1,.13,-.48,-.08*b,0,0,.8),...[-.08,0,.08].map(C=>Ct(r,.055,.1,.05,-.66,C,0,0,.25))],v),T.f=v,T.s=b,T}),this.hand=s(this.arms[1].f,.12,-.72,0),this.held={};for(let b in De){let T=n(De[b].geo(!1),this.hand);T.visible=!1,T.scale.setScalar(.85),this.held[b]=T}this.legs=[-1,1].map(b=>{let T=s(this.inner,0,1.2,.34*b);n(t.coat?[Ct(t.pants,.22,.34,0,-.24,0)]:[Ct(t.pants,.3,.24,0,-.2,0),it(ee(t.pants,-.12),.34,.3,.1,0,-.3,.27*b,.04)],T);let y=s(T,0,-.52,0);return n(t.gi?[st(t.pants,.29,.33,.5,0,-.14,0,0,0,0,24),Wt(t.jacket2,.32,.025,0,-.38,0,ve/2),st(r,.13,.15,.25,0,-.45,0),I(r,.23,.12,-.58,0,1.45,.5,.85),...[-.12,-.06,0,.06,.12].map((v,C)=>I(r,.06-Math.abs(C-2)*.004,.43-Math.abs(v)*.4,-.61,v))]:t.coat?[Ct(t.pants,.2,.26,0,-.12,0),st(t.sock,.17,.18,.12,0,-.4,0),I(t.shoe,.26,.1,-.53,0,1.4,.55,.92),I(t.sock,.2,.14,-.45,0,1.1,.5,.85),Ct("#e9e6f2",.035,.3,.16,-.36,0,ve/2),I(ee(t.shoe,.45),.13,.36,-.49,0,1,.55,1.2),it("#c98aa8",.74,.07,.42,.1,-.65,0,.03)]:[Ct(t.pants,.26,.16,0,-.12,0),Wt(ee(t.pants,-.12),.2,.07,0,-.33,0,ve/2),st("#2d3658",.16,.16,.12,0,-.41,0),I(t.shoe,.27,.08,-.5,0,1.4,.72,.95),I("#ffffff",.2,.32,-.54,0,1,.7,1.05),it("#dcd8c8",.86,.11,.5,.1,-.64,0,.05),...[0,1,2].map(v=>it("#ffffff",.05,.04,.26,.14+v*.09,-.31-v*.045,0,.015,0,0,-.5)),it("#8fb0d9",.24,.07,.03,.02,-.5,.255*b,.01,0,0,.35)],y),T.f=y,T.s=b,T})}fire(){this.thr=1}bump(t){this.sv+=t}face(t,e=.7){this.mood=t,this.moodT=e}update(t,e){this.t+=t*(e.run?11+(e.speed||0)*.22:3);let n=this.t,s=1-Math.exp(-t*14),r=e.run&&!e.air;this.sv+=(-this.sq*240-this.sv*14)*t,this.sq=Math.max(-.3,Math.min(.3,this.sq+this.sv*t)),this.thr=Math.max(0,this.thr-t*6.5),this.moodT=(this.moodT||0)-t;let a=this.moodT>0?this.mood:e.cheer?"yay":e.aim?"brave":"happy";for(let x of this.legs){let g=n+(x.s>0?0:ve),d=Math.sin(g);x.rotation.z=e.air?x.s>0?1:-.5:r?d*1:(e.cheer,0),x.f.rotation.z=e.air?x.s>0?-1.3:-.9:r?-.25-Math.max(0,-Math.cos(g+.5))*-0-Math.max(0,Math.cos(g))*1.25:0}let o=e.cheer?Math.abs(Math.sin(n*2))*1:r?Math.abs(Math.sin(n+.4))*.22:Math.sin(n)*.02;this.inner.position.y=o,this.lean+=((e.steer||0)-this.lean)*s,this.inner.rotation.set(this.lean*.3,-this.lean*.3,r?-.13:0),this.yaw+=((e.aimY||0)-this.yaw)*s,this.body.rotation.y=this.yaw*.5+(r?Math.sin(n)*.12:0)+(e.aim?Math.sin(this.thr*ve)*.45:0),this.body.rotation.z=Math.sin(n*2)*.02,this.head.rotation.set(-this.lean*.2+(e.cheer?Math.sin(n*2.2)*.16:0),this.yaw*.4-this.body.rotation.y*.6+(e.eat||r||e.cheer?0:Math.sin(n*.3)*.25),Math.sin(n*2+.7)*(r?.05:.015)+(r?.1:0));let[h,l]=this.arms;h.rotation.set(-.16,0,e.cheer?2.7+Math.sin(n*5)*.3:r?-Math.sin(n+ve)*.9:Math.sin(n)*.05),h.f.rotation.z=e.cheer?.3:r?1.25:.25;let c=this.thr,u,f;if(e.cheer)u=2.8+Math.sin(n*5+1)*.3,f=.2;else if(e.eat)u=1+Math.sin(n*2)*.06,f=1.9+Math.sin(n*2)*.12;else if(e.aim||c>0){let x=c>0?Math.sin((1-c)*ve*.5):1;u=.9+x*1.9,f=c>0?.1+x*1.1:1.2}else u=r?Math.sin(n+ve)*-.9*-1:-.05,f=r?1.25:.25;l.rotation.z+=(u-l.rotation.z)*(c>0?.8:s),l.rotation.x=e.eat?-.25:.2,l.rotation.y=e.eat?.75:0,l.f.rotation.z+=(f-l.f.rotation.z)*(c>0?.8:s);for(let x in this.held)this.held[x].visible=x===e.food&&c<.35;this.hand.rotation.z=e.eat?-1.6:-.6,this.blink-=t,this.blink<-.12&&(this.blink=1.6+Math.random()*3);let p=this.blink<0||a==="ouch"||a==="yay"&&Math.sin(n)>.1;this.eyes.forEach(x=>{x.visible=!p,x.scale.set(1,a==="brave"?.86:1,1)}),this.lids.forEach((x,g)=>{x.visible=p,x.rotation.x=a==="yay"?0:g?-.25:.25}),this.brows.forEach(x=>{x.rotation.x+=((a==="brave"?-.4:a==="ouch"?.5:.1)*x.s-x.rotation.x)*s,x.position.y=.35+(a==="yay"?.07:a==="brave"?-.035:0)});let _=a==="yay"?1.35+Math.sin(n*6)*.2:a==="ouch"?.8:a==="brave"?.75+c*.5:e.eat?.9+.25*Math.sin(n*4):.95;if(this.mouth.scale.set(1,_,a==="ouch"?.65:1),this.smile.visible=!1,this.curls&&(this.kv+=(-this.kx*120-this.kv*6+(r?Math.cos(n*2)*34:0)-this.sv*7)*t,this.kx=Math.max(-.5,Math.min(.5,this.kx+this.kv*t)),this.curls.rotation.set(-this.lean*.35,0,-(r?.2:0)+this.kx*.5)),this.belt&&this.belt.rotation.set(Math.sin(n)*.2-this.lean*.3,0,r?.25+Math.abs(Math.sin(n))*.35:.1+Math.sin(n)*.04),this.skirt){this.skirt.rotation.set(-this.lean*.2+(r?Math.sin(n)*.07:0),Math.sin(n)*.12,r?.05:0);let x=1+(e.air?.16:0)+Math.abs(this.sq)*.4;this.skirt.scale.set(x,1/x,x)}this.knot&&(this.kv+=(-this.kx*180-this.kv*7+(r?Math.cos(n*2)*60:0)-this.sv*9)*t,this.kx=Math.max(-.7,Math.min(.7,this.kx+this.kv*t)),this.knot.rotation.set(-this.lean*.6,0,this.kx+(r?.25:0)),this.knot.scale.y=1+this.kx*.25),this.pack.rotation.z=Math.sin(n*2)*(r?.07:.01),this.inner.scale.set(1-this.sq*.5,1+this.sq,1-this.sq*.5)}dispose(){this.extra&&this.extra.dispose(),this.geos.forEach(t=>t.dispose()),this.root.removeFromParent()}};function Y_(i,t){let e=i.toNonIndexed();e.deleteAttribute("uv");let n=Rt(t),s=e.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r.set([n.r,n.g,n.b],a*3);return e.setAttribute("color",new he(r,3)),e.rotateY(ve/2),e.rotateX(ve),e}var de=Math.PI,we=132,Ei=6.4,Zh=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Oo=(i,t)=>Rt(i).multiplyScalar(t),ye=(i,t)=>Array.from({length:i},(e,n)=>t(n)),cd=[{id:"park",name:"\u05D2\u05DF \u05D4\u05E9\u05E2\u05E9\u05D5\u05E2\u05D9\u05DD",top:"#1f7fe6",mid:"#86cdfb",low:"#fff1d0",sun:[-.4,.7,.55],sunCol:"#fff0cf",sunI:3.2,hemi:["#d8eeff","#8fae5a",1],env:.5,fog:["#cfe9f8",48,122],rim:"#cfe8ff",bloom:.18,side:"#74bf45",amb:"leaf",boss:"cabbage",bossName:"\u05D4\u05DE\u05DC\u05DA \u05DB\u05E8\u05D5\u05D1"},{id:"table",name:"\u05E9\u05D5\u05DC\u05D7\u05DF \u05D0\u05E8\u05D5\u05D7\u05EA \u05D4\u05D1\u05D5\u05E7\u05E8",top:"#ffd9a0",mid:"#ffc98a",low:"#fff0d6",sun:[-.4,.6,-.6],sunCol:"#ffe9c4",sunI:3,hemi:["#fff0dc","#b07a5a",.95],env:.45,fog:["#ffdcae",48,122],rim:"#ffe2b8",bloom:.2,side:"#f3ead9",amb:"steam",boss:"beet",bossName:"\u05E1\u05DC\u05E7 \u05D4\u05D6\u05D5\u05E2\u05DD"},{id:"ice",name:"\u05D0\u05E8\u05E5 \u05D4\u05D2\u05DC\u05D9\u05D3\u05D4",top:"#6a7bea",mid:"#ffb3dc",low:"#fff0dc",sun:[-.5,.65,.5],sunCol:"#fff0ee",sunI:2.6,hemi:["#ffe2f4","#8fa6e0",.95],env:.45,fog:["#ffc9e4",42,116],rim:"#ffd9f2",bloom:.3,side:"#ffd3e6",amb:"sprinkle",boss:"broccoli",bossName:"\u05D1\u05E8\u05D5\u05E7\u05D5\u05DC\u05D9 \u05E2\u05E0\u05E7",liquid:["#ff8fbf","#fff0f8",.15]},{id:"choc",name:"\u05D4\u05E8 \u05D4\u05E9\u05D5\u05E7\u05D5\u05DC\u05D3",top:"#1c1040",mid:"#7a2f7a",low:"#ff9f5a",sun:[-.5,.55,-.6],sunCol:"#ffd0a4",sunI:3.4,hemi:["#e8b8ff","#a8644a",1.7],env:.6,fog:["#a04a6a",40,114],rim:"#ffb07a",bloom:.42,side:"#7a4426",amb:"firefly",boss:"pumpkin",bossName:"\u05D4\u05D3\u05DC\u05E2\u05EA \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4",liquid:["#4a200c","#b0683a",.1],stars:.8}];function Z_(i,t,e=!0){let n=document.createElement("canvas");n.width=n.height=i,t(n.getContext("2d"),Zh(9),(r=>(a,o,h,l,c)=>{r.fillStyle=a,r.fillRect(o,h,l,c)})(n.getContext("2d")));let s=new Jr(n);return e&&(s.wrapS=s.wrapT=ar),s.colorSpace=sn,s.anisotropy=8,s}var $_=i=>Z_(512,(t,e,n)=>{if(i==="park"){n("#8a6a5e",0,0,512,512);for(let s=0;s<8;s++)for(let r=0;r<16;r++){let a=.82+e()*.28;t.fillStyle=`rgb(${186*a},${142*a},${124*a})`;for(let o of[0,-512])t.beginPath(),t.roundRect(s*64+r%2*32+o+2,r*32+2,60,28,4),t.fill();t.fillStyle="rgba(255,240,220,.12)",t.fillRect(s*64+r%2*32+5,r*32+4,50,4)}}else if(i==="table"){n("#fffaf0",0,0,512,512);for(let s=0;s<8;s++)for(let r=0;r<8;r++)s%2&&r%2?n("#e2584e",s*64,r*64,64,64):(s%2||r%2)&&n("#f3a79c",s*64,r*64,64,64);t.globalAlpha=.1;for(let s=0;s<512;s+=4)n("#7a3a2a",s,0,1,512),n("#ffffff",0,s,512,1);t.globalAlpha=1}else if(i==="ice"){n("#e9b36a",0,0,512,512);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let a=t.createLinearGradient(s*64,r*64,s*64+64,r*64+64);a.addColorStop(0,"#b8742c"),a.addColorStop(1,"#d99a4c"),t.fillStyle=a,t.beginPath(),t.roundRect(s*64+9,r*64+9,46,46,7),t.fill(),n("rgba(255,236,190,.55)",s*64+9,r*64+55,46,3)}}else{n("#6b3a1f",0,0,512,512);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*128,o=r*128;n("#542b14",a,o,128,128),t.fillStyle="#8a5230",t.beginPath(),t.roundRect(a+7,o+7,114,114,12),t.fill(),t.fillStyle="#754325",t.beginPath(),t.roundRect(a+20,o+20,88,88,9),t.fill(),n("rgba(255,214,170,.35)",a+14,o+10,100,4)}}}),J_=(i,t,e,n=.09)=>ye(i,s=>{let r=s*2.4,a=t*Math.sqrt((s+.5)/i);return Ct(["#ff4d8a","#4dc3ff","#ffe14d","#7dff9b","#b98aff"][s%5],n,n*2.4,Math.cos(r)*a,e(a),Math.sin(r)*a,de/2,0,s)}),Yh=(i,t,e)=>[At("#d99a4a",1.25,3.4,0,1.7,0,de),Wt("#c07f35",1.2,.14,0,3.4,0,de/2),I(i,1.45,0,4.2,0),I(t,1.2,.2,5.7,0),...e?[I(e,.95,0,6.9,.1),I("#e2203a",.3,0,7.95,.1)]:[I("#e2203a",.32,.2,7,0)],I(ee(i,.1),.35,1,3.3,.6,1,1.4,1),I(ee(i,.1),.32,-.9,3.25,.7,1,1.5,1)],ld=i=>[st("#ffffff",2.6,1.8,.3,0,.15,0,0,0,0,32),Wt("#4d9dba",2.45,.07,0,.32,0,de/2),...ye(i,t=>fe(De.pancake.geo(!0).scale(3.1,2.6,3.1),Math.sin(t*2.1)*.12,.65+t*.62,Math.cos(t*1.7)*.12)),I("#a8500f",1.25,0,.62+i*.62-.25,0,1.1,.14,1),I("#a8500f",.33,1.75,i*.5,.4,.6,2.3,1),I("#a8500f",.3,-1.7,i*.5,.5,.6,2,1),I("#a8500f",.3,.3,i*.52,-1.8,1,2.2,.6),it("#ffe88a",.75,.4,.75,0,.75+i*.62-.2,0,.1,0,.4)];function K_(i){let t=[],e=(n,s,r,a,o,h,l)=>t.push({solid:o&&ue(o),glow:h&&ue(h),n,near:s,far:r,s:a,face:l});if(i==="park"){let n=(s,r)=>[st("#8a5a34",.32,.5,2.8,0,1.4,0),I(s,1.9,0,4.1,0),I(r,1.4,1,3.4,.7),I(s,1.35,-1,3.5,-.6),I(r,1.2,.1,5.3,.2)];e(12,9,34,[.9,1.6],n("#4a9c3a","#74c24c")),e(5,9,30,[.8,1.3],n("#ff9ecb","#ffc9e2")),e(3,6,9,[1.2,1.4],[...[-1.3,1.3].flatMap(s=>[-1.2,1.2].map(r=>st("#f2b21c",.14,.14,5.6,r,2.8,s))),it("#7a4fd0",2.9,.22,3,0,3,0,.06),an(new vs(2.5,1.7,4),"#e2453e",0,6.3,0,1,1,1,0,de/4,0),it("#2f9bff",4.6,.2,1.5,-3,1.55,0,.08,0,0,.62),it("#1f7fdc",4.6,.55,.16,-3,1.75,.8,.06,0,0,.62),it("#1f7fdc",4.6,.55,.16,-3,1.75,-.8,.06,0,0,.62),...ye(5,s=>st("#ffffff",.09,.09,1.7,1.6+s*.16,2.7-s*.55,0,de/2)),st("#f2b21c",.09,.09,3.3,1.9,1.5,.85,0,0,.28),st("#f2b21c",.09,.09,3.3,1.9,1.5,-.85,0,0,.28)],null,!0),e(3,6,9,[1.1,1.3],[...[-2.4,2.4].flatMap(s=>[-.9,.9].map(r=>st("#e2453e",.12,.12,4.8,r*.5,2.3,s,0,0,r*.4))),st("#e2453e",.13,.13,5.2,0,4.55,0,de/2),...[-1.1,1.1].flatMap(s=>[st("#555a66",.035,.035,3,0,3.05,s-.4),st("#555a66",.035,.035,3,0,3.05,s+.4),it("#ffd23f",.5,.12,1,0,1.5,s,.04)])],null,!0),e(3,4,6,[1,1.2],[...ye(2,s=>At(s?"#ffd23f":"#2f9bff",.01,.01,0,0,0)),st("#ff7a3d",1.4,1.5,.5,0,.25,0,0,0,0,28),st("#fff",1.42,1.42,.1,0,.55,0,0,0,0,28),...ye(4,s=>Ct("#7a4fd0",.09,.9,Math.cos(s*1.571)*.9,1,Math.sin(s*1.571)*.9)),st("#ffd23f",.6,.6,.14,0,1.45,0)]),e(4,2,3,[1.1,1.2],[it("#b77a42",.5,.12,3,-.2,.95,0,.04),it("#b77a42",.5,.12,3,.35,.95,0,.04),it("#b77a42",.12,.35,3,.7,1.45,0,.04),it("#b77a42",.12,.35,3,.75,1.9,0,.04),...[-1.2,1.2].map(s=>it("#3a4a5a",1.1,.95,.14,.2,.48,s,.04))],null,!0);for(let s of["#ff5d8a","#ffd23f","#ffffff"])e(26,1.2,14,[.9,1.6],[st("#4fae37",.035,.035,.6,0,.3,0),...ye(5,r=>I(s,.13,Math.cos(r*1.257)*.15,.62,Math.sin(r*1.257)*.15)),I("#ffb52e",.1,0,.66,0)])}else if(i==="table"){e(5,5,8.5,[1.2,1.7],ld(6)),e(4,5,8,[1,1.4],ld(4)),e(5,3,8.5,[1.2,1.5],[st("#a8500f",.95,1.1,2.6,0,1.35,0,0,0,0,28),I("#a8500f",.96,0,2.7,0,1,.75,1),st("#a8500f",.36,.42,.7,0,3.5,0),st("#e23b4e",.44,.44,.45,0,4,0),it("#fff4dc",.12,1.4,1.5,-1.02,1.4,0,.05),I("#e23b4e",.36,-1.08,1.45,0,.25),Wt("#a8500f",.42,.13,0,2.5,1.1,0,de/2)],null,!0);for(let[n,s]of[["#ffb02e","#ffe08a"],["#ff6a8a","#ffc4d0"]])e(4,3,8,[1.2,1.5],[st(n,.9,.72,2.7,0,1.4,0,0,0,0,28),Wt("#ffffff",.93,.05,0,3,0,de/2),st("#eaf6ff",.93,.89,.35,0,2.85,0,0,0,0,28),st("#ffffff",.08,.08,3.6,.2,2.7,0,0,0,-.2),Wt(s,.45,.13,.75,3.1,.3,0,.5)]);e(5,3,7,[1.2,1.5],[st("#ffffff",2,1.4,.24,0,.12,0,0,0,0,30),...ye(5,n=>fe(le(.55,.62,.55,(s,r)=>1-Math.max(0,-r)*.3,(s,r,a)=>Rt(Math.sin(s*15)*Math.sin(r*13)*Math.sin(a*15)>.3?"#ffe08a":"#ee2440"),12),Math.cos(n*1.257)*.85,.75,Math.sin(n*1.257)*.85)),I("#3a55c4",.35,0,.6,0),I("#3a55c4",.32,.35,.55,.3)]),e(5,2.4,6,[1.2,1.5],[st("#6fc2b0",1.05,.9,1.9,0,.95,0,0,0,0,28),Wt("#6fc2b0",.55,.17,0,1,1.25,0,de/2),st("#7a4426",.94,.94,.1,0,1.86,0),I("#ffffff",.4,.2,1.95,.1,1,.5,1),I("#ffffff",.35,-.25,1.95,-.2,1,.5,1)]),e(5,1.6,4,[1.1,1.4],[Ct("#d9e0ea",.12,3.4,0,.12,0,de/2),...ye(4,n=>Ct("#d9e0ea",.06,.9,(n-1.5)*.2,.14,2.4,de/2)),it("#d9e0ea",.85,.12,.5,0,.14,1.85,.05)])}else if(i==="ice")e(5,4.5,11,[1.1,1.8],Yh("#ff9cc4","#fff4dc","#8a4a22")),e(5,4.5,11,[1,1.6],Yh("#9fe6c8","#ffb3d6")),e(4,4.5,11,[1,1.5],Yh("#ffe08a","#c9a6ff","#ff9cc4")),e(10,2.4,4.5,[1,1.6],[st("#ffffff",.17,.17,3.2,0,1.6,0),Wt("#ffffff",.5,.17,0,3.2,.5,0,de/2),...ye(8,n=>Wt("#ff3d6e",.15,.07,0,.3+n*.4,0,de/2+.35)),I("#ff3d6e",.24,0,3,1)]),e(5,5,10,[1.1,1.5],[st("#fff",.2,.2,3.2,0,1.6,0),I("#ff6fa8",1.35,0,4.2,0,.35,1,1),...ye(3,n=>Wt(n%2?"#ffffff":"#ffd23f",.35+n*.35,.09,-.44+n*.03,4.2,0,0,de/2))],null,!0),e(8,3,9,[1,1.8],[I("#fff4fa",1.4,0,0,0,1.3,.8,1),I("#ffc4de",.95,.9,0,.6,1.2,.8,1),...J_(12,1.2,n=>1.05-n*n*.28)]),e(22,1.2,4,[.8,1.4],[I("#ff8fbf",.33,0,.25,0),I("#9fe6c8",.28,.45,.2,.2),I("#ffe08a",.24,.1,.18,.5)]);else{e(4,6,11,[1.2,1.8],[st("#5a2c14",2.6,3.2,1.4,0,.7,0,0,0,0,28),st("#6b3a1f",1.8,2.3,1.4,0,2.1,0,0,0,0,28),st("#7a4426",1,1.4,1.4,0,3.5,0,0,0,0,24),...ye(9,n=>Ct("#8a4e2a",.2,1,Math.cos(n*.698)*2.35,1.7,Math.sin(n*.698)*2.35)),...ye(7,n=>Ct("#8a4e2a",.18,.9,Math.cos(n*.9)*1.45,3.1,Math.sin(n*.9)*1.45)),I("#8a4e2a",.8,0,4.4,0)]);for(let[n,s]of[["#ff7fb0","#fff0f6"],["#8fd9ff","#ffffff"],["#c9a6ff","#fff4c4"]])e(5,3,9,[1.1,1.7],[an(new Mn(1.25,.9,1.4,16),"#ffffff",0,.7,0),...ye(12,r=>it(n,.12,1.35,.3,Math.cos(r*.5236)*1.1,.7,Math.sin(r*.5236)*1.1,.03,0,-r*.5236,-.24)),I(n,1.35,0,1.75,0,1,.6,1),I(s,1,0,2.35,0,1,.65,1),I(n,.62,0,2.95,0,1,.75,1),I("#e2203a",.28,0,3.5,0)],[At(Oo("#ffcf5a",2.2),.12,.4,.45,3.35,.3)]);e(7,2,8,[1.1,1.8],[Wt("#c98a4a",1,.55,0,1.4,0),Wt("#ff8fbf",1,.5,0,1.45,.14),...ye(14,n=>Ct(["#ffffff","#4dc3ff","#ffe14d","#7dff9b"][n%4],.06,.18,Math.cos(n*.449)*(.85+n%3*.14),1.45+Math.sin(n*.449)*(.85+n%3*.14),.62,0,0,n))],null,!0),e(9,1.6,7,[1,1.7],[it("#5a2c14",.45,3.4,2.1,0,1.6,0,.08,0,0,.12),...ye(4,n=>[-1,1].map(s=>it("#7a4426",.62,.68,.85,0-(n-1.5)*.1,.45+n*.8,s*.5,.07,0,0,.12))).flat()],null,!0),e(12,1.3,7,[.8,1.4],[At("#f2e2c4",.75,1.3,0,.65,0),I("#fff6e2",.35,0,.25,.5)]),e(14,1.2,9,[.8,1.5],null,[I(Oo("#ffb84d",1.3),.3,0,.3,0),I(Oo("#ff6fa8",1.2),.22,.45,.22,.2)])}return t}function Q_(i){return i==="park"?[[...[-9.4,9.4].map(e=>st("#7a4fd0",.4,.45,10,0,5,e)),...ye(17,e=>{let n=e/16*de;return I(["#ff4d6d","#ffd23f","#4dc3ff","#7dff9b","#ff8fbf"][e%5],.95,0,9.4+Math.sin(n)*3.4,Math.cos(n)*9.4)})],null]:i==="table"?[[Ct("#d9e0ea",.4,9.6,0,5,9.4),Ct("#d9e0ea",.4,9.6,0,5,-9.4),I("#d9e0ea",1.4,0,10.8,9.4,.4,1.4,1),...ye(4,e=>Ct("#d9e0ea",.15,1.8,0,11.2,-9.4+(e-1.5)*.55)),st("#f3e2c4",.07,.07,9.4*2,0,9.6,0,de/2),...ye(7,e=>fe(De.waffle.geo().rotateZ(de/2).scale(1.5,1.5,1.5),0,8.7,(e-3)*2.5))],null]:i==="ice"?[[...[-1,1].flatMap(e=>[...ye(12,n=>st(n%2?"#ff3d6e":"#ffffff",.5,.5,.8,0,.4+n*.8,9.4*e,0,0,0,18))]),...ye(18,e=>{let n=e/17*de;return an(new Mn(.5,.5,1.75,16),e%2?"#ff3d6e":"#ffffff",0,9.6+Math.sin(n)*2.8,Math.cos(n)*9.4,1,1,1,de/2+Math.atan2(Math.cos(n)*2.8,Math.sin(n)*9.4)*-1*-1)})],null]:[[...[-9.4,9.4].map(e=>st("#5a2c14",.55,.8,11,0,5.5,e,0,0,0,20)),it("#6b3a1f",1,1.1,9.4*2+2,0,11,0,.2),...ye(12,e=>Ct("#8a4e2a",.26,.5+e*7%5*.28,0,10.3-e*7%5*.14,(e-5.5)*1.55))],ye(9,e=>I(Oo(["#ffd23f","#ff8fbf","#7dffd0"][e%3],1.7),.28,-.7,10.9,(e-4)*2.1))]}function j_(i){Pe(.8);let t,e=[an(new Mn(1.1,.8,2.2,24),"#ffd23f",0,1.1,0),st("#e2a81c",1.16,1.16,.2,0,2.2,0,0,0,0,24),I("#ecd08a",1,0,2.25,0,1,.8,1),st("#e2453e",.13,.13,1.8,.3,3.3,0,0,0,-.3),I("#e2453e",.4,.62,4.2,0,.5,1,1)];i==="park"?t={low:[[...[-2.7,0,2.7].map(s=>st("#7a4fd0",.2,.24,1.3,0,.6,s)),st("#ffd23f",.22,.22,6.2,0,1.05,0,de/2),st("#ff7a3d",.16,.16,6.2,0,.5,0,de/2)],3.1,.4,1.25],tall:[e,1.1,1,4]}:i==="table"?t={low:[[fe(le(.62,.62,2.9,(s,r,a)=>1+.035*Math.sin(a*26),(s,r,a)=>Rt("#c9782a").lerp(Rt("#f0bd6a"),.5+.5*Math.sin(a*26+r*3)),34),0,.6,0)],2.8,.6,1.2],tall:[[st("#fff4dc",.9,1,2.6,0,1.3,0,0,0,0,26),st("#d9e0ea",.95,.95,.6,0,2.9,0,0,0,0,26),I("#d9e0ea",.95,0,3.2,0,1,.6,1),it("#e2584e",.1,.9,1,-.98,1.4,0,.04)],1,.95,3.7]}:i==="ice"?t={low:[[...[-1.9,0,1.9].map((s,r)=>I(["#ff9cc4","#fff4dc","#9fe6c8"][r],1,0,.35,s,.75,.85,1.05)),it("#d99a4a",1.2,.25,6,0,.12,0,.08)],2.8,.7,1.2],tall:[[st("#d9a05c",.28,.28,1.6,0,.7,0),it("#5fd0e8",.8,3.2,1.9,0,2.7,0,.36),it("#ff8fbf",.84,1.3,1.94,0,3.7,0,.36),it("#8fe3f2",.9,1.9,.25,0,2.6,.4,.1),it("#8fe3f2",.9,1.9,.25,0,2.6,-.4,.1)],1,.7,4.4]}:t={low:[[it("#f6e0b4",1.3,.3,5.6,0,.18,0,.1),it("#5a2c14",1.2,.45,5.4,0,.5,0,.1),it("#f6e0b4",1.3,.3,5.6,0,.9,0,.1),...ye(8,s=>I("#c99a5a",.09,0,1.06,(s-3.5)*.65))],2.8,.65,1.2],tall:[[st("#ffffff",.85,1.05,.3,0,.15,0),At("#d99a4a",1,2.8,0,1.6,0),I("#fff",.55,0,3,0),I("#ff8fbf",.7,0,.45,0,1.5,.5,1.5),I("#e2203a",.25,0,3.6,0)],1,.95,3.8]},Pe(1);let n={};for(let s of["low","tall"])n[s]={geo:ue(t[s][0]),w:t[s][1],d:t[s][2],h:t[s][3]};return n}function hd(i,t,e){let n=i.id,s=new Ue,r=[],a=Zh(n.length*91+3),o=[new Ue,new Ue];s.add(...o);let h=(E,b,T,y,v=0)=>{let C=new ii(E,b,66,1);C.rotateX(-de/2),r.push(C,T),o.forEach(N=>{let B=new ae(C,T);B.position.set(0,y,v),B.receiveShadow=!0,N.add(B)})},l=$_(n),c=n==="park"?10:13.6;if(l.repeat.set(we/c,14.4/c),r.push(l),h(we,Ei*2+1.6,t.make({map:l,bumpMap:l,bumpScale:n==="table"?.2:1.4,roughness:n==="choc"?.32:.75}),.01),h(we,i.liquid?Ei*2+9:100,t.make({color:i.side,roughness:n==="choc"?.4:.8}),-.06),i.liquid){let E=Jf(".0008"),b=E.uniforms,T=new ii(320,110,90,24);T.rotateX(-de/2),b.a.value.set(i.liquid[0]),b.b.value.set(i.liquid[1]),b.k.value=i.liquid[2],b.fc.value.set(i.fog[0]),b.fn.value=i.fog[1],b.ff.value=i.fog[2];let y=new ae(T,E);y.position.y=-.35,s.add(y),s.liq=E,r.push(T,E)}if(n==="park"){let E=[];Pe(.5);for(let T=0;T<22;T++)E.push(it(T%2?"#8a4fc4":"#7a3fb4",1.35,3.6,.22,-we/12+(T+.5)*we/6/22*1,1.8,0,.05));E.push(it("#5f2f96",we/6,.25,.4,0,3.6,0,.05),it("#5f2f96",we/6,.25,.4,0,.6,0,.05)),Pe(1);let b=ue(E);r.push(b),o.forEach(T=>{for(let y=0;y<6;y++)for(let v of[-1,1]){let C=new ae(b,t.prop);C.position.set(-we/2+(y+.5)*we/6,0,v*(Ei+13.5)),C.castShadow=!0,C.receiveShadow=!0,T.add(C)}})}let u=(E,b,T,y)=>{let v={};T.forEach(C=>{let N=Math.min(3,Math.floor((C.elements[12]+we/2)/(we/4)));(v[N]=v[N]||[]).push(C)});for(let C of Object.values(v))o.forEach(N=>{let B=new xs(E,b,C.length);C.forEach((G,Y)=>B.setMatrixAt(Y,G)),B.castShadow=y,B.receiveShadow=b!==t.glow,B.computeBoundingSphere(),B.boundingSphere.radius+=9,N.add(B),r.push(B)})};Pe(.42),No.k=.6;let f=K_(n);Pe(.6);let p=Q_(n);Pe(1),No.k=1;let _=new Be,x=[];for(let E of f){let b=Math.max(1,Math.round(E.n*(E.n>15?e:1))),T=[];for(let y=0;y<b;y++){let v,C,N,B=0,G=E.near>2?2.8:1.1;do v=(a()-.5)*we,N=E.s[0]+a()*(E.s[1]-E.s[0]),C=(a()<.5?-1:1)*(Ei+.6+E.near+a()*(E.far-E.near));while(B++<60&&(n==="park"&&Math.abs(Math.abs(C)-Ei-13.5)<3||b<20&&x.some(Y=>Math.hypot(Y[0]-v,Y[1]-C)<(Y[2]+G)*1.05)));b<20&&x.push([v,C,G]),_.position.set(v,i.liquid&&Math.abs(C)>Ei+4.5?-.3:-.03,C),_.rotation.set(0,E.face?(C>0?-de/2:de/2)+(a()-.5)*.4:a()*6.28,0),_.scale.setScalar(N),_.updateMatrix(),T.push(_.matrix.clone())}E.solid&&(r.push(E.solid),u(E.solid,t.prop,T,E.near<9)),E.glow&&(r.push(E.glow),u(E.glow,t.glow,T,!1))}p.forEach((E,b)=>{if(!E)return;let T=ue(E);r.push(T),o.forEach(y=>[-33,33].forEach(v=>{let C=new ae(T,b?t.glow:t.prop);C.position.x=v,C.castShadow=!b,y.add(C)}))}),Pe(.5);let g=ue({park:[it("#e9e2d4",3.1,.35,.5,0,.12,0,.1)],table:[it("#ffffff",3.3,.06,.7,0,.05,0,.02),...ye(6,E=>I("#ffffff",.3,-1.4+E*.55,.04,.35,1,.12,1))],ice:ye(5,E=>I(E%2?"#fff6fb":"#ffc4de",.42,-1.35+E*.67,.1,0,1,.8,1)),choc:[it("#4a2410",3.1,.5,.6,0,.16,0,.14),I("#ffffff",.17,0,.45,0)]}[n]);Pe(1),r.push(g);let d=[];for(let E=0;E<40;E++)for(let b of[-1,1])_.position.set((E+.5)/40*we-we/2,0,b*(Ei+.75)),_.rotation.set(0,b>0?0:de,0),_.scale.setScalar(1),_.updateMatrix(),d.push(_.matrix.clone());u(g,t.prop,d,!1),Pe(.55);let A=[],m=Zh(5),M=Rt(i.fog[0]);for(let E=0;E<34;E++){let b=E/34*6.283+.09,T=116+m()*26,y=Math.cos(b)*T,v=Math.sin(b)*T,C=Math.abs(Math.sin(b))>.25;if(n==="park")A.push(I(Rt("#6fae5a").lerp(M,.5+m()*.2),22+m()*12,y,-17,v,1.5,.95,1.5));else if(n==="table")A.push(E%3?st(Rt(["#f0b06a","#e98a6a","#9ac9c0"][E%3]).lerp(M,.5),7,8,C?30+m()*14:14,y,2,v,0,0,0,20):I(Rt("#fff4dc").lerp(M,.4),15,y,-4,v));else if(n==="ice"){let N=C?1:.6,B=["#ff9cc4","#9fe6c8","#fff4dc","#c9a6ff"][E%4];A.push(I(Rt(B).lerp(M,.4),19*N+m()*6,y,-4,v,1,1.15,1),I(Rt(["#fff4dc","#ffb3d6"][E%2]).lerp(M,.35),11*N+3,y,15*N+2,v))}else{let N=(C?34:18)+m()*16;A.push(At(Rt("#5a2c14").lerp(M,.42),17+m()*7,N,y,N/2-12,v,0,m()*6,0,9),At(Rt("#fff0e0").lerp(M,.25),6.6,N*.34,y,N-11.6-N*.17,v,0,m()*6,0,9))}}for(let E=0;E<16;E++){let b=m()*6.283,T=92+m()*40,y=32+m()*26,v={park:"#ffffff",table:"#fff6e6",ice:["#ffd9ee","#d9f6ff","#fff"][E%3],choc:"#8a4a7a"}[n];for(let C=0;C<5;C++)A.push(an(new Ln(1,10,7),v,Math.cos(b)*T-Math.sin(b)*(C-2)*4,y+C%2*1.5,Math.sin(b)*T+Math.cos(b)*(C-2)*4,5,3.2,5))}Pe(1);let U=ue(A);return r.push(U),s.far=new ae(U,t.far),s.add(s.far),{root:s,chunks:o,obs:j_(n),dispose(){s.removeFromParent(),r.forEach(E=>E.dispose()),this.obs.low.geo.dispose(),this.obs.tall.geo.dispose()}}}var Jt=null,wi,On,_r=!1,dd={},pd=null;var Fn=0,ud=0,sa=0;try{_r=localStorage.getItem("pancake-mute")==="1"}catch{}var $h=()=>_r;function md(i){_r=i,wi&&(wi.gain.value=i?0:.9);try{localStorage.setItem("pancake-mute",i?"1":"0")}catch{}}function xr(){try{if(!Jt){Jt=new(window.AudioContext||window.webkitAudioContext),wi=Jt.createGain(),wi.gain.value=_r?0:.9;let i=Jt.createDynamicsCompressor();wi.connect(i),i.connect(Jt.destination),On=Jt.createGain(),On.gain.value=.32,On.connect(wi);let t=async e=>{let n=await fetch(e);if(!n.ok)throw 0;return Jt.decodeAudioData(await n.arrayBuffer())};t("my-shout.mp3").then(e=>{pd=e}).catch(()=>{});for(let e of["lior","orian","orad"])t("shout-"+e+".mp3").then(n=>{dd[e]=n}).catch(()=>{})}Jt.state==="suspended"&&!document.hidden&&Jt.resume()}catch{}}function ko(i){Jt&&(i?Jt.suspend():Jt.resume())}function Ne(i,t,{t:e="square",v:n=.15,to:s=0,at:r=0,out:a=wi,a:o=.004}={}){if(!Jt)return;let h=Math.max(Jt.currentTime,r||Jt.currentTime),l=Jt.createOscillator(),c=Jt.createGain();l.type=e,l.frequency.setValueAtTime(i,h),s&&l.frequency.exponentialRampToValueAtTime(s,h+t),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(n,h+o),c.gain.exponentialRampToValueAtTime(1e-4,h+t),l.connect(c),c.connect(a),l.start(h),l.stop(h+t+.03)}var Bo=null;function Zn(i,{v:t=.2,f:e=900,q:n=.8,to:s=0,at:r=0,out:a=wi,type:o="lowpass"}={}){if(!Jt)return;if(!Bo){Bo=Jt.createBuffer(1,Jt.sampleRate,Jt.sampleRate);let f=Bo.getChannelData(0);for(let p=0;p<f.length;p++)f[p]=Math.random()*2-1}let h=Math.max(Jt.currentTime,r||0),l=Jt.createBufferSource(),c=Jt.createGain(),u=Jt.createBiquadFilter();l.buffer=Bo,u.type=o,u.Q.value=n,u.frequency.setValueAtTime(e,h),s&&u.frequency.exponentialRampToValueAtTime(s,h+i),c.gain.setValueAtTime(t,h),c.gain.exponentialRampToValueAtTime(1e-4,h+i),l.connect(u),u.connect(c),c.connect(a),l.start(h,Math.random()*.5,i+.05)}var fd={};function He(i){if(!Jt||_r)return;let t=Jt.currentTime;if(t-(fd[i]||-1)<.045)return;fd[i]=t;let e=.92+Math.random()*.16;switch(i){case"shot":Zn(.16,{v:.2,f:500,to:2400,q:2,type:"bandpass"}),Ne(330*e,.09,{t:"sine",v:.14,to:620});break;case"berry":Ne(988*e,.09,{t:"sine",v:.16}),Ne(1480*e,.12,{t:"sine",v:.12,at:t+.05});break;case"hit":Zn(.07,{v:.16,f:700});break;case"splat":Zn(.2,{v:.38,f:1500*e,to:180,q:3}),Ne(150*e,.14,{t:"sine",v:.25,to:55});break;case"jump":Ne(260,.2,{t:"triangle",v:.2,to:620});break;case"land":Zn(.1,{v:.2,f:320});break;case"hurt":Ne(240,.3,{t:"sawtooth",v:.2,to:80}),Zn(.25,{v:.35,f:700});break;case"pick":[523,659,784,1047].forEach((n,s)=>Ne(n,.13,{t:"triangle",v:.16,at:t+s*.06}));break;case"warn":[0,.16,.32].forEach(n=>Ne(196,.13,{t:"sawtooth",v:.13,at:t+n}));break;case"enemy":Ne(420*e,.14,{t:"square",v:.06,to:190});break;case"mega":Ne(55,1.3,{t:"sawtooth",v:.3,to:130}),Zn(1.4,{v:.5,f:180,to:700});break;case"boss":Ne(70,.9,{t:"sawtooth",v:.28,to:42}),Ne(74,.9,{t:"square",v:.14,to:40}),Zn(.8,{v:.25,f:400});break;case"boom":Zn(1,{v:.6,f:1200,to:60}),Ne(100,.8,{t:"sine",v:.45,to:28});break;case"click":Ne(880,.05,{t:"sine",v:.1});break;case"over":[330,311,294,220].forEach((n,s)=>Ne(n,.28,{t:"sawtooth",v:.12,at:t+s*.22}));break}}function Jh(i){if(!Jt)return;let t=Jt.currentTime,e=pd||dd[i];if(On.gain.setTargetAtTime(.07,t,.05),On.gain.setTargetAtTime(.32,t+1.9,.4),e){let n=Jt.createBufferSource(),s=Jt.createGain();n.buffer=e,s.gain.value=1.35,n.connect(s),s.connect(wi),n.start()}else if(!_r&&window.speechSynthesis){let n=speechSynthesis.getVoices(),s=n.find(o=>/^(he|iw)/i.test(o.lang)),r=n.find(o=>/^ru/i.test(o.lang)),a=new SpeechSynthesisUtterance(s?"\u05E4\u05B7\u05BC\u05E0\u05B0\u05E7\u05B5\u05D9\u05D9\u05E7\u05B4\u05D9\u05DD!":r?"\u043F\u0430\u043D\u043A\u0435\u0439\u043A\u0438\u043C!":"Pancakim!");(s||r)&&(a.voice=s||r),a.pitch=1.7,a.rate=.85,speechSynthesis.speak(a)}[392,523,659,784,1047].forEach((n,s)=>Ne(n,.3,{t:"triangle",v:.1,at:t+.75+s*.07}))}var tx=[67,0,64,67,72,0,71,69,67,0,64,0,60,62,64,0,65,0,69,72,77,0,76,74,72,0,69,0,67,0,0,0,67,0,64,67,72,0,74,76,77,76,74,72,69,0,72,0,71,0,74,71,67,69,71,74,72,0,67,0,72,0,0,0],ex=[36,36,41,36,36,41,43,36],zo=i=>440*2**((i-69)/12);function vr(i){sa=i}setInterval(()=>{if(!Jt||Jt.state!=="running"||!sa){Fn=0;return}let i=Jt.currentTime;Fn<i&&(Fn=i+.05);let t=sa>1?.125:.158;for(;Fn<i+.35;){let e=ud%64,n=ex[Math.floor(e/8)]+(sa>1,0),s=tx[e];if(s&&(Ne(zo(s+12),t*1.5,{t:"sawtooth",v:.09,at:Fn,out:On,a:.015}),Ne(zo(s),t*1.2,{t:"square",v:.07,at:Fn,out:On})),e%4===0&&(Ne(zo(e%8?n-5:n),t*2.2,{t:"triangle",v:.5,at:Fn,out:On}),Zn(.05,{v:.35,f:160,at:Fn,out:On})),e%4===2){for(let r of[24,28,31])Ne(zo(n+r),t*.8,{t:"square",v:.035,at:Fn,out:On});Zn(.07,{v:.18,f:3500,type:"highpass",at:Fn,out:On})}sa>1&&e%2&&Zn(.03,{v:.09,f:6e3,type:"highpass",at:Fn,out:On}),Fn+=t,ud++}},100);var Se=i=>document.getElementById(i),Q=(i,t)=>i+(t-i)*Math.random(),pn=(i,t,e)=>Math.max(t,Math.min(e,i)),Jn=i=>i[Math.floor(Math.random()*i.length)],Pi=(i,t)=>{try{if(t===void 0)return localStorage.getItem("pancake-"+i);localStorage.setItem("pancake-"+i,t)}catch{return null}},Ad=Se("c"),ln=new ro({canvas:Ad,antialias:!0,powerPreference:"high-performance"});ln.toneMapping=jr;ln.toneMappingExposure=1.05;ln.shadowMap.type=vh;var Te=new Zr,$n=new rn(58,1,.3,420),Rd=".0008";Te.fog=new ao("#fff",30,100);var Cd={value:new gt};function Ti(i,t){return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mvPosition.y -= ${Rd} * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;`),t==="rim"&&(e.uniforms.rim=Cd,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rim;`).replace("#include <opaque_fragment>",`outgoingLight += rim * pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.) * .26;
#include <opaque_fragment>`)),t==="glow"&&(e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * .55;"))},i.customProgramCacheKey=()=>"k"+(t||""),i}var Ai=i=>new go(i),cn={toy:Ti(Ai({vertexColors:!0,roughness:.4}),"rim"),prop:Ti(Ai({vertexColors:!0,roughness:.6})),glow:Ti(Ai({vertexColors:!0,roughness:.2}),"glow"),flash:Ti(Ai({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:.9})),far:(()=>{let i=new _o({vertexColors:!0,fog:!1});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= .5;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * .5;")},i.customProgramCacheKey=()=>"far",i})(),make:i=>Ti(Ai(i))},Sr=$f();Te.add(Sr);var mn=new Mo("#fff",3);mn.shadow.mapSize.set(1536,1536);mn.shadow.bias=-4e-4;mn.shadow.normalBias=.05;Object.assign(mn.shadow.camera,{left:-26,right:26,top:22,bottom:-20,near:1,far:90});Te.add(mn,mn.target);var jo=new yo;Te.add(jo);var ix=new ur(ln),gd=new Zr,Ho=null,nl=class{constructor(t,e){Object.assign(this,{n:t,i:0,p:new Float32Array(t*3),c:new Float32Array(t*4),s:new Float32Array(t),v:new Float32Array(t*3),l:new Float32Array(t),m:new Float32Array(t).fill(1),g:new Float32Array(t),z:new Float32Array(t),a:new Float32Array(t)});let n=new Ie;n.setAttribute("position",new he(this.p,3)),n.setAttribute("col",new he(this.c,4)),n.setAttribute("size",new he(this.s,1)),this.mat=new be({transparent:!0,depthWrite:!1,blending:e?nr:Hi,uniforms:{h:{value:800}},vertexShader:`attribute vec4 col; attribute float size; varying vec4 vc; uniform float h; void main(){ vc=col; vec4 m=modelViewMatrix*vec4(position,1.); m.y-=${Rd}*m.z*m.z; gl_PointSize=min(size*h/max(.1,-m.z),h*.06); gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec4 vc; void main(){ float r=length(gl_PointCoord-.5); float a=smoothstep(.5,${e?"0.":".25"},r)*vc.a; if(a<.01) discard; gl_FragColor=vec4(vc.rgb,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.o=new oo(n,this.mat),this.o.frustumCulled=!1,this.o.renderOrder=5,Te.add(this.o)}add(t,e,n,s,r,a,o,h,l,c=0,u=1){let f=this.i;this.i=(f+1)%this.n,this.p.set([t,e,n],f*3),this.v.set([s,r,a],f*3),this.c.set([o.r,o.g,o.b,0],f*4),this.z[f]=h,this.l[f]=this.m[f]=l,this.g[f]=c,this.a[f]=u}update(t,e){for(let n=0;n<this.n;n++){if(this.l[n]<=0){this.s[n]=0;continue}this.l[n]-=t;let s=Math.max(0,this.l[n]/this.m[n]),r=n*3;this.v[r+1]-=this.g[n]*t,this.p[r]+=this.v[r]*t-e,this.p[r+1]+=this.v[r+1]*t,this.p[r+2]+=this.v[r+2]*t,this.c[n*4+3]=this.a[n]*Math.min(1,s*3),this.s[n]=this.z[n]*(.5+.5*s)}for(let n of["position","col","size"])this.o.geometry.attributes[n].needsUpdate=!0}},Ye=new nl(360,!1),ai=new nl(360,!0),_d={},ce=(i,t=1)=>_d[i+t]||(_d[i+t]=new gt(i).multiplyScalar(t)),ri=new te,Vo=new In,yr=new Qe,Go=new L,Wo=new L(1,1,1),Ps=new te().makeScale(0,0,0),ns=(i,t,e,n)=>{let s=new xs(i,t,e);s.frustumCulled=!1,s.castShadow=n;for(let r=0;r<e;r++)s.setMatrixAt(r,Ps),s.setColorAt(r,ce("#ffffff"));return Te.add(s),s},sx=Ti(Ai({roughness:.35}),"rim2"),rx=Ti(Ai({roughness:.12,transparent:!0,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-2})),aa=ns(new fr(1,1),sx,150,!0),Id=Array.from({length:150},()=>({l:0})),Kh=0,tl=new Qr(1,30);{let i=tl.attributes.position;for(let t=1;t<i.count;t++){let e=Math.atan2(i.getY(t),i.getX(t)),n=.72+.28*Math.sin(e*5)*Math.cos(e*3+1);i.setXY(t,Math.cos(e)*n,Math.sin(e)*n)}tl.rotateX(-Math.PI/2),tl.computeVertexNormals()}var oa=ns(tl,rx,60,!1),ru=Array.from({length:60},()=>({l:0})),Xo=0,Tr=Object.keys(De),Pd={},ji=[];for(let i of Tr)Pd[i]=ns(De[i].geo(!1),cn.toy,34,!0);var qo=ns(ad(),cn.toy,40,!0),Ii=[],Ld={};for(let i of Tr)Ld[i]=id(De[i].top);var ax=sd(),ox=new fr(1,1),lx=Ti(Ai({color:"#bfeaff",transparent:!0,opacity:.55,roughness:.08,flatShading:!0})),ra=ns(new Ln(1,14,10),Ti(Ai({roughness:.3,emissive:"#ffffff",emissiveIntensity:0})),60,!0),wn=[],Rs=ns(new po(.72,1,30).rotateX(-Math.PI/2),new ni({transparent:!0,opacity:.75,depthWrite:!1}),14,!1),Yo=ns(new ii(1,1).rotateX(-Math.PI/2),new ni({color:"#ff2a2a",transparent:!0,opacity:.42,depthWrite:!1}),8,!1),Qh=ns(new Qr(1,18).rotateX(-Math.PI/2),new ni({color:"#000",transparent:!0,opacity:.2,depthWrite:!1}),40,!1);function Er(i,t,e,n,s,r=1){for(let a=0;a<s;a++){let o=Id[Kh=(Kh+1)%150];Object.assign(o,{x:i,y:t,z:e,vx:Q(-5,9)*r,vy:Q(3,12)*r,vz:Q(-8,8)*r,s:Q(.1,.3)*(.7+r*.4),r:Q(0,6),l:Q(.8,1.5)}),aa.setColorAt(Kh,ce(n).clone().lerp(ce("#ffffff"),Math.random()*.25))}aa.instanceColor.needsUpdate=!0;for(let a=0;a<s;a++)Ye.add(i,t,e,Q(-5,6)*r,Q(0,8)*r,Q(-6,6)*r,ce(n),Q(.2,.6),Q(.3,.7),14,.9)}function br(i,t,e,n){let s=ru[Xo=(Xo+1)%60];Object.assign(s,{x:i,z:t,s:n,l:9,g:0,r:Q(0,6),y:.035+Xo%20*.002}),oa.setColorAt(Xo,ce(e)),oa.instanceColor.needsUpdate=!0}var Bn=null,wr=null,ha=2,oi=1,zn=1,Ud=1;function au(i){ha=i,Ud=i?1:.4,ln.shadowMap.enabled=mn.castShadow=i>0,Bn&&Bn.dispose(),Bn=wr=null,i&&(Bn=new Co(ln,new qe(4,4,{type:bn,samples:i>1?4:2})),Bn.addPass(new Io(Te,$n)),wr=new gr(new ot(256,256),en?en.bloom:.2,.6,.88),Bn.addPass(wr),Bn.addPass(new Po)),Te.traverse(t=>{t.material&&(t.material.needsUpdate=!0)}),Dd()}function Dd(){oi=innerWidth,zn=innerHeight;let i=Math.min(devicePixelRatio||1,[1,1.35,2][ha]);ln.setPixelRatio(i),ln.setSize(oi,zn,!1),Bn&&(Bn.setPixelRatio(i),Bn.setSize(oi,zn),wr.setSize(oi*i/2,zn*i/2)),Ye.mat.uniforms.h.value=ai.mat.uniforms.h.value=zn*i}addEventListener("resize",Dd);var en=null,Tn=null,xd=-1;function Nd(i){if(i===xd&&Tn)return;xd=i,en=cd[i];let t=en;Tn&&Tn.dispose(),Tn=hd(t,cn,Ud),Te.add(Tn.root),Od(),Ye.l.fill(0),ai.l.fill(0),ru.forEach(n=>{n.l=0});let e=Sr.material.uniforms;e.top.value.set(t.top),e.mid.value.set(t.mid),e.low.value.set(t.low),e.sd.value.set(...t.sun).normalize(),e.sc.value.set(t.sunCol),e.stars.value=t.stars||0,mn.color.set(t.sunCol),mn.intensity=t.sunI,jo.color.set(t.hemi[0]),jo.groundColor.set(t.hemi[1]),jo.intensity=t.hemi[2],Cd.value.set(t.rim),Te.fog.color.set(t.fog[0]),Te.fog.near=t.fog[1],Te.fog.far=t.fog[2],Te.environmentIntensity=t.env,wr&&(wr.strength=t.bloom),gd.add(Sr),Ho&&Ho.dispose(),Ho=ix.fromScene(gd,.03),Te.environment=Ho.texture,Te.add(Sr)}var Ir=[{w:0,k:["tomato","cucumber"]},{w:0,k:["tomato","onion","cucumber","pea"],boss:80},{w:1,k:["garlic","pea","carrot"]},{w:1,k:["corn","carrot","cucumber","broccoli"],boss:115},{w:2,k:["tomato","chili","corn","garlic"]},{w:2,k:["chili","pea","onion","eggplant"],boss:150},{w:3,k:["cucumber","eggplant","chili","carrot"]},{w:3,k:["tomato","onion","carrot","corn","pea","broccoli","eggplant"],boss:200}],cx={tomato:[2,19,10],garlic:[3,15,15],clove:[1,19,5],onion:[4,17,20,23],carrot:[2,46,20],corn:[4,17,25,27],broccoli:[7,14,30],chili:[3,18,25,25],eggplant:[12,12,50],cucumber:[3,20,15],pea:[3,17,22,25]},R={state:"MENU",lv:0,hero:0,score:0,hp:5,max:5,mega:0,dist:0,z:0,tz:0,y:0,vy:0,air:!1,inv:0,combo:0,comboT:0,best:0,kills:0,hits:0,pow:{syrup:0,choc:0,cream:0},t:0,fireT:0,spT:0,obT:0,boss:null,seen:0,paused:!1};R.hero=pn(+Pi("hero")||0,0,En.length-1);R.food="pancake";R.easy=Pi("easy")==="1";var Fd=()=>R.easy?.8:1,Ri=pn(+Pi("open")||0,0,7),Ar=+Pi("best")||0,Fe=[],on=[],ts=[],Ki=[],We=null,eu=0,Ve=null,Oe=null,nu=14,Ls=0,tn=0,ua=1,fa={fire:!1,jump:!1},Pr=i=>{R.state=i,tn=0,document.body.dataset.s=i},Qi=i=>{i.g.removeFromParent()},Od=()=>{on.splice(0).forEach(Qi)};function Bd(){Fe.splice(0).forEach(Qi),Od(),ts.splice(0).forEach(Qi),ji.length=wn.length=Ki.length=Ii.length=0,Ve&&(Ve.removeFromParent(),Ve=null),R.boss=null}function ou(i){R.hero=i,Pi("hero",i),We&&We.dispose(),We=new Fo(En[i],cn),Te.add(We.root)}var es=(i,t)=>{let e=new ae(i,t);return e.castShadow=!0,e.receiveShadow=!0,e};function Ci(i,t=78,e=Q(-5,5),n={}){if(Fe.length>16&&!n.boss)return null;let s=cx[i]||[1,10,500],r=new Ue,a=es(jf(i,n.boss),cn.toy);r.add(a);let o=i==="carrot"||n.boss==="x"?[]:[-1,1].map(l=>{let c=es(td(),cn.toy);return c.position.set(0,.48,l*Nn[i][1]*.42),r.add(c),c}),h={kind:i,g:r,b:a,ft:o,x:t,y:0,z:e,vy:0,vz:0,hp:s[0]*(1+R.lv*.04),sp:s[1],pts:s[2],stay:s[3],t:Q(0,6),age:0,fl:0,sq:0,shot:Q(.8,1.6),n:0,r:Nn[i][1],h:Nn[i][2],sc:1,frz:0,wrp:0,tops:0,...n};return n.boss&&(h.sc=2.7,h.r*=2.5,h.h*=2.7),r.scale.setScalar(h.sc),Te.add(r),Fe.push(h),h}function hx(){let i=Jn(Ir[R.lv].k),t=1+Math.floor(Q(0,1.6+R.lv*.28)),e=Q(-4,4);if(i==="carrot"){for(let n=0;n<Math.min(3,t);n++){let s=n?pn(Q(-5.4,5.4),-5.4,5.4):R.z;Ki.push({z:s,t:-n*.35})}He("warn")}else if(i==="tomato"||i==="garlic"||i==="cucumber"){let n=Math.min(5,t+2);for(let s=0;s<n;s++)Ci(i,78+Math.abs(s-(n-1)/2)*3,pn((s-(n-1)/2)*2.4+e*.3,-5.6,5.6))}else if(i==="eggplant"||i==="broccoli")Ci(i,78,e),t>1&&Ci(Jn(["tomato","cucumber"]),83,-e);else for(let n=0;n<Math.min(3,t);n++)Ci(i,78+n*4,pn(e+(n-1)*3.4,-5.4,5.4))}function ux(){let i=Math.random()<.45,t=Tn.obs[i?"tall":"low"],e=i?Q(-4.8,4.8):Q(-2.4,2.4),n=es(t.geo,cn.prop);if(Te.add(n),on.push({g:n,T:t,x:92,z:e,tall:i}),i){let s=e>0?e-4:e+4;for(let r=-2;r<=2;r++)Ii.push({x:92+r*2,z:s,y:1})}else for(let s=-2;s<=2;s++)Ii.push({x:92+s*1.7,z:e,y:1+(4-s*s)*.75});Math.random()<.3&&!i&&ll(Jn(["syrup","choc","cream"]),92,e,3)}var il={};function ll(i,t,e,n=.4){let s=new Ue;s.add(es(il[i]||(il[i]=Xh[i]()),cn.toy)),Te.add(s),ts.push({k:i,g:s,x:t,z:e,y:n})}function Zo(){if(!(R.inv>0||R.state!=="PLAY")){if(R.pow.cream>0){R.pow.cream=Math.max(0,R.pow.cream-3),R.inv=.5,He("hit"),gn=.4,Er(1,1.5,R.z,"#ffffff",14);return}R.easy||R.hp--,R.hits++,We.face("ouch",.8),R.inv=1.4,R.combo=0,gn=1,He("hurt"),We.bump(-7),Se("flash").animate([{opacity:.7},{opacity:0}],450),navigator.vibrate&&navigator.vibrate(60),R.hp<=0&&(Pr("OVER"),He("over"),vr(0),Er(0,1.5,R.z,"#ffe9a8",40,1.2),br(.5,R.z,"#ffe9a8",3),R.score>Ar&&Pi("best",Ar=R.score),setTimeout(()=>R.state==="OVER"&&Ns("over"),900))}}function la(i,t){let e=Fe.indexOf(i);if(e<0)return;Fe.splice(e,1),Qi(i);let n=Nn[i.kind][0],s=i.boss?3:1;if(Er(i.x,i.y+i.h*.5,i.z,n,i.boss?90:14,i.boss?1.9:1),i.y<2&&br(i.x,i.z,n,i.r*Q(1.5,2.2)),He(i.boss?"boom":"splat"),i.x>0&&i.x<14&&!i.boss&&px(n),!t){R.kills++,R.combo++,R.comboT=2.6,R.score+=Math.round(i.pts*(1+Math.floor(R.combo/5)*.5)),Ve||(R.mega=Math.min(100,R.mega+5)),gn=Math.max(gn,i.boss?1.2:.16);for(let r=0;r<(i.boss?60:8);r++)Ye.add(i.x,i.y+i.h*.6,i.z,Q(-5,5),Q(4,11),Q(-6,6),ce(Jn(zd)),Q(.14,.26),Q(.6,1.1),18);if(R.combo%10===0&&(We.face("yay",.9),Rr(Jn(["\u05DE\u05EA\u05D5\u05E7!","\u05D9\u05D0\u05DE\u05D9!","\u05D0\u05D9\u05D6\u05D4 \u05D9\u05D5\u05E4\u05D9!","\u05E1\u05D5\u05E4\u05E8 "+En[R.hero].name+"!"]))),i.kind==="garlic")for(let r of[-1,0,1]){let a=Ci("clove",i.x+1,pn(i.z+r*1.3,-5.6,5.6));a&&(a.vy=8)}else!i.boss&&Math.random()<.07&&ll(R.hp<R.max&&Math.random()<.5?"heart":Jn(["syrup","choc","cream"]),i.x,i.z);i.boss&&(R.boss=null,ua=.25,Fe.slice().forEach(r=>la(r,!0)),wn.length=0,kd())}}var zd=["#ff4d8a","#4dc3ff","#ffe14d","#7dff9b","#b98aff","#ffffff"];function vd(i,t){if(i.tops>=(i.boss?14:4))return;i.tops++;let e=new ae(Ld[t],cn.toy),n=Q(-1,1),s=Nn[i.kind][1],r=Nn[i.kind][2];e.position.set(-Math.cos(n)*s*.94,r*Q(.35,.8),Math.sin(n)*s*.94),e.rotation.y=n,e.scale.setScalar(Q(.7,1.05)*Math.min(1,s+.1)*(i.boss?.62:1)),i.b.add(e)}function jh(i,t){(i.frz>0||i.wrp>0)&&(t*=1.5),i.hp-=t,i.fl=.07,i.sq=.22,i.boss&&(R.mega=Math.min(100,R.mega+(Ve?0:.35)),R.score+=2),He("hit"),i.hp<=0&&la(i)}function kd(){R.state==="PLAY"&&(Pr("WIN"),vr(0),Ki.length=0,R.inv=9,Ri=Math.max(Ri,Math.min(7,R.lv+1)),Pi("open",Ri),R.score+=200+R.hp*50,R.score>Ar&&Pi("best",Ar=R.score))}function $o(i,t,e,n=0,s=0){if(wn.length>55)return;let r=i.y+i.h*.55,a=i.x,o=a/e,h=R.z+n;wn.push({x:i.x-i.r,y:r,z:i.z,vx:-e,vy:s?s*o*.5+(1.2-r)/o:(1.3-r)/o,vz:(h-i.z)/o,g:s,kind:t,s:{tear:.42,corn:.26,fire:.45,seed:.55}[t],l:4}),He("enemy"),i.sq=-.2}var sl={tear:"#58c8ff",corn:"#ffd23f",fire:"#ff6a1f",seed:"#8bdc4a"};function fx(){let i=En[R.hero],t=De[R.food],e=R.pow.syrup>0,n=.9,s=R.y+3.2,r=R.z+.7;R.fireT=1/(t.rate*i.rate*(e?1.6:1));let a=1,o=-.03,h=0;if(Oe){let l=Math.max(.01,(Oe.x-n)/t.speed),c=Oe.x-(Oe.vx||0)*l,u=Oe.y+Oe.h*.5,f=Math.hypot(c-n,u-s,Oe.z-r)||1;a=(c-n)/f,o=(u-s)/f,h=(Oe.z-r)/f}for(let l of e?[-.08,.08]:[0])ji.filter(c=>c.f===R.food).length<33&&ji.push({f:R.food,x:n,y:s,z:r,vx:a*t.speed,vy:o*t.speed,vz:h*t.speed+l*t.speed,l:t.back?2:1.3,age:0,d:i.dmg*t.dmg*(e?.8:1),choc:R.pow.choc>0,p:t.pierce||1,hit:new Set,r:Q(0,6)});We.fire(),He("shot");for(let l=0;l<2;l++)Ye.add(n,s,r,Q(2,6),Q(.5,2),Q(-1,1),ce(t.top),Q(.15,.3),.35,10)}function cl(){R.mega<100||R.state!=="PLAY"||Ve||(R.mega=0,Ve=es(yd||(yd=rd()),cn.toy),Ve.position.set(-14,3,R.z*.5),Te.add(Ve),He("mega"),Rr("\u05E4\u05E0\u05E7\u05D9\u05D9\u05E7 \u05E2\u05E0\u05E7!"),We.face("yay",1.2),gn=.8)}var yd=null;function hl(){R.state==="PLAY"&&!R.air&&(R.air=!0,R.vy=14.5*Math.sqrt(En[R.hero].jump*(En[R.hero].jump>1?1.12:1)),We.bump(5),He("jump"))}function iu(i){Bd(),R.lv=i;let t=En[R.hero];Nd(Ir[i].w),R.max=5,Object.assign(R,{hp:R.max,dist:0,z:0,tz:0,y:0,vy:0,air:!1,inv:1.5,combo:0,best:0,kills:0,hits:0,spT:1.2,obT:4,len:560+i*45,bossIn:!1,bossHp:0,pow:{syrup:0,choc:0,cream:0}}),nu=(14+i*.5)*Fd(),ua=1,Pr("INTRO"),Ns(""),Rr(""),vr(1),ca=!0}function dx(i){let t=R.state==="PLAY",e=En[R.hero];tn+=i,Ls+=i;let n=t||R.state==="INTRO"||R.state==="MENU",s=n&&R.state!=="MENU"?nu:0;eu+=s*i;let r=s*i;if(R.state==="INTRO"&&tn>2.6&&Pr("PLAY"),R.state==="WIN"){if(ua=Math.min(1,ua+i*1.2),!R.shouted&&tn>.75){R.shouted=!0,Jh(e.id),Se("shout").className="on";for(let l=0;l<160;l++)Ye.add(Q(-3,3),Q(5,9),R.z+Q(-5,5),Q(-2,2),Q(0,5),Q(-2,2),ce(Jn(["#ffd23f","#ff4d6d","#4de1ff","#7dff9b","#ffffff"])),Q(.16,.32),Q(2,3.4),4);gn=.7}R.shouted&&tn>3.1&&!R.carded&&(R.carded=!0,Se("shout").className="",Ns(R.lv===7?"end":"win"))}else R.shouted=R.carded=!1;let a=R.z;if(t){let l=(Ds.r?1:0)-(Ds.l?1:0);R.tz=pn(R.tz+l*13*i,-5.6,5.6),R.z+=(R.tz-R.z)*(1-Math.exp(-i*15))}if(R.air&&(R.vy-=34*i,R.y+=R.vy*i,R.y<=0)){R.y=0,R.air=!1,R.vy=0,We.bump(-5),He("land");for(let l=0;l<10;l++)Ye.add(0,.2,R.z,Q(-3,3),Q(.4,1.6),Q(-3,3),ce(en.side),Q(.4,.8),.45,0,.5)}R.inv=Math.max(0,R.inv-i),R.comboT-=i,R.comboT<0&&(R.combo=0),R.best=Math.max(R.best,R.combo);for(let l in R.pow)R.pow[l]=Math.max(0,R.pow[l]-i);Oe=null;let o=1e9;for(let l of Fe){let c=Math.abs(l.z-R.z);if(l.x<2.5||l.x>58||c>2.6+l.x*.34)continue;let u=c*2+l.x*.45-(l.boss?0:3);u<o&&(o=u,Oe=l)}if(R.fireT-=i,t&&R.easy&&(R.mega>=100&&Fe.length&&cl(),!R.air&&on.some(l=>!l.tall&&l.x>0&&l.x<3.6&&Math.abs(l.z-R.z)<l.T.w+.6)&&hl()),t&&(fa.fire||Ds.f||R.easy&&Oe)&&R.fireT<=0&&fx(),t){R.dist+=r,R.spT-=i,R.obT-=i;let l=Ir[R.lv],c=R.dist>R.len;if(!c)R.spT<=0&&(hx(),R.spT=(Q(1.6,2.7)-R.lv*.08)/(R.easy?.7:1));else if(l.boss&&!R.bossIn){if(Fe.length<3){R.bossIn=!0;let u=Ci(en.boss,80,0,{boss:!0,hp:l.boss,sp:22,pts:500,stay:24});R.boss=u,R.bossHp=l.boss,Rr(en.bossName+"!"),He("boss"),vr(2),gn=.8}}else!l.boss&&!Fe.length&&!Ki.length&&kd();R.obT<=0&&!c&&(ux(),R.obT=Q(2.6,4.6)-R.lv*.1),R.boss&&R.spT<=0&&(Ci(Jn(["tomato","cucumber"]),70,Q(-5,5)),Math.random()<.3&&ll(R.hp<3?"heart":Jn(["syrup","choc","cream"]),70,Q(-4,4)),R.spT=Q(2.2,3.4))}for(let l=Ki.length;l--;){let c=Ki[l];c.t+=i,c.t>.95&&(Ci("carrot",75,c.z),Ki.splice(l,1))}for(let l of Fe.slice()){l.t+=i*9,l.age+=i,l.fl-=i,l.sq*=Math.exp(-i*9);let c=l.sp*Fd(),u=R.state==="OVER";l.frz-=i,l.wrp-=i;let f=l.frz>0||l.wrp>0;if(l.push=(l.push||0)*Math.exp(-i*5),l.x+=l.push*i,f&&(l.t-=i*9),f&&l.boss&&(l.shot+=i*.55),u)c=0;else if(f&&!l.boss)c=nu*.8;else if(l.boss){if(c=l.x>l.stay?l.sp:0,l.x+=Math.sin(l.age*.9)*i*2,l.z+=(Math.sin(l.age*.75)*3.6-l.z)*i*1.6,l.x<40&&(l.shot-=i,l.shot<=0)){l.n++;let p=l.n%4;if(p===0){for(let _=-2;_<=2;_++)$o(l,"seed",24,_*2.6);l.shot=1.7}else p===3?(l.vy=15,l.shot=1.9,l.slam=!0):($o(l,{cabbage:"seed",beet:"fire",pumpkin:"fire",broccoli:"tear"}[l.kind],27,0,16),l.shot=.55)}}else if(l.stay&&l.x<l.stay&&l.n<3+(R.lv>4)){if(c=0,l.z+=Math.sin(l.age*1.7+l.t*.01)*i*2.6,l.shot-=i,l.shot<=0){if(l.n++,l.kind==="corn"||l.kind==="pea")for(let p of[-1.4,0,1.4])$o(l,l.kind==="pea"?"seed":"corn",30,p);else $o(l,l.kind==="onion"?"tear":"fire",l.kind==="onion"?21:32,0,l.kind==="onion"?20:0);l.shot=1.3}}else["tomato","clove","garlic","eggplant","cucumber"].includes(l.kind)&&l.x<45&&(l.z+=pn(R.z-l.z,-1,1)*i*(l.kind==="clove"?3.4:1.7));if(l.vx=c,l.x-=c*i,l.z=pn(l.z,-5.8,5.8),l.vy||l.y>0?(l.vy-=32*i,l.y+=l.vy*i,l.y<=0&&(l.y=0,l.vy=0,l.slam&&(l.slam=!1,gn=.7,He("boom"),wn.push({wave:!0,x:l.x-2,y:.3,z:0,vx:-20,vy:0,vz:0,g:0,s:1,l:4})))):!l.boss&&!u&&["tomato","garlic","broccoli","clove"].includes(l.kind)&&l.x<60&&Math.random()<i*1.1&&(l.vy=9),l.x<-9){Fe.splice(Fe.indexOf(l),1),Qi(l);continue}t&&!l.boss&&l.x<.9+l.r&&l.x>-1.2&&Math.abs(l.z-R.z)<l.r+.75&&Math.abs(R.y-l.y)<l.h&&(R.air&&R.vy<0&&R.y>l.y+l.h*.45?(la(l),R.vy=12,We.bump(5),R.score+=15):(Zo(),la(l,!0)))}for(let l=ji.length;l--;){let c=ji[l],u=De[c.f];c.l-=i,c.age+=i;let f=c.x;u.back&&(c.vx-=72*i,c.vx<0&&(c.ret||(c.ret=!0,c.hit.clear()),c.vz+=pn((R.z-c.z)*9-c.vz,-60,60)*i*4,c.vy+=((R.y+2-c.y)*6-c.vy)*i*5)),c.x+=c.vx*i,c.y+=c.vy*i,c.z+=c.vz*i;let p=c.l<=0||c.y<0||c.ret&&c.x<.5;for(let _ of Fe.slice())if(!c.hit.has(_)&&Math.max(c.x,f)+.6>_.x-_.r&&Math.min(f,c.x)<_.x+_.r&&Math.abs(c.z-_.z)<_.r+.55&&c.y>_.y-.3&&c.y<_.y+_.h+.45){c.hit.add(_);for(let x=0;x<5;x++)Ye.add(c.x,c.y,c.z,Q(-8,1),Q(0,6),Q(-5,5),ce(c.choc?"#6b3a1f":u.top),Q(.18,.42),.4,14);if(vd(_,c.choc?"waffle":c.f),u.push&&!_.boss&&(_.push=u.push*2.4,_.y||(_.vy=6)),u.freeze){for(let x of Fe)Math.hypot(x.x-c.x,x.z-c.z)<u.area&&(x.frz=u.freeze);br(c.x,c.z,"#ffd3e6",1.7)}if(u.wrap&&(_.wrp=u.wrap),c.choc){br(c.x,c.z,"#5a2c14",1.9);for(let x of Fe.slice())x!==_&&Math.hypot(x.x-c.x,x.z-c.z)<4&&(vd(x,"waffle"),jh(x,1))}if(jh(_,c.d),--c.p<=0){p=!0;break}}p&&(!c.ret&&c.y<.3&&br(c.x,c.z,u.top,.7),ji.splice(l,1))}for(let l=Ii.length;l--;){let c=Ii[l];if(c.x-=r,t&&Math.abs(c.x)<1.2&&Math.abs(c.z-R.z)<1.4&&Math.abs(c.y-R.y-1.4)<1.9){R.score+=5,R.mega=Math.min(100,R.mega+(Ve?0:1.5)),R.ber=(R.ber||0)+1,He("berry");for(let u=0;u<6;u++)ai.add(c.x,c.y,c.z,Q(-3,3),Q(0,4),Q(-3,3),ce("#ff9ab0",1.4),.25,.4,8);c.x=-99}c.x<-10&&Ii.splice(l,1)}for(let l=wn.length;l--;){let c=wn[l];c.l-=i,c.vy-=c.g*i,c.x+=c.vx*i,c.y+=c.vy*i,c.z+=c.vz*i;let u=c.l<=0||c.x<-8||!c.wave&&c.y<.1;!c.wave&&c.y<.1&&c.x>0&&br(c.x,c.z,sl[c.kind],.9),!u&&t&&(c.wave?Math.abs(c.x)<.6&&R.y<.9&&(Zo(),u=!0):Math.abs(c.x)<.9&&Math.abs(c.z-R.z)<.95+c.s*.5&&c.y>R.y&&c.y<R.y+3&&(Zo(),Er(c.x,c.y,c.z,sl[c.kind],5,.6),u=!0)),u&&wn.splice(l,1)}for(let l=on.length;l--;){let c=on[l];c.x-=r,t&&Math.abs(c.x)<c.T.d+.55&&Math.abs(c.z-R.z)<c.T.w+.55&&R.y<c.T.h-.2&&Zo(),c.x<-14?(Qi(c),on.splice(l,1)):(c.g.position.set(c.x,0,c.z),en.id==="kitchen"&&!c.tall&&(c.g.rotation.z=0))}for(let l=ts.length;l--;){let c=ts[l];if(c.x-=r,c.g.position.set(c.x,c.y+.35+Math.sin(Ls*4)*.2,c.z),c.g.rotation.y=Ls*2.4,c.g.scale.setScalar(1.15),t&&Math.abs(c.x)<1.6&&Math.abs(c.z-R.z)<1.8&&Math.abs(c.y-R.y)<2.8){let u=8*e.power;c.k==="heart"?R.hp=Math.min(R.max,R.hp+1):R.pow[c.k]=c.k==="cream"?9*e.power:u,Rr({syrup:"\u05E1\u05D9\u05E8\u05D5\u05E4! \u05D6\u05E8\u05D9\u05E7\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4",choc:"\u05E9\u05D5\u05E7\u05D5\u05DC\u05D3! \u05E4\u05D9\u05E6\u05D5\u05E5 \u05DE\u05EA\u05D5\u05E7",cream:"\u05DE\u05D2\u05DF \u05E7\u05E6\u05E4\u05EA!",heart:"\u05E2\u05D5\u05D3 \u05DC\u05D1!"}[c.k]),He("pick"),c.x=-99;for(let f=0;f<18;f++)ai.add(0,1.5+R.y,R.z,Q(-4,4),Q(0,7),Q(-4,4),ce("#ffd23f",1.6),.35,.6,9)}c.x<-10&&(Qi(c),ts.splice(l,1))}if(Ve){Ve.position.x+=42*i,Ve.rotation.z-=13*i,gn=Math.max(gn,.35);let l=Ve.position.x,c=Ve.position.z;Ye.add(l-2,.3,c+Q(-2,2),-4,Q(1,4),Q(-2,2),ce(en.side),1.4,.7,0,.6);for(let u of Fe.slice())Math.abs(u.x-l)<3.4+u.r&&Math.abs(u.z-c)<5&&(u.boss?Ve.hit||(Ve.hit=!0,jh(u,32),Er(u.x,4,u.z,"#f4d08a",40,1.5),He("boom")):la(u));for(let u=wn.length;u--;)Math.abs(wn[u].x-l)<4&&wn.splice(u,1);for(let u=on.length;u--;)Math.abs(on[u].x-l)<3&&Math.abs(on[u].z-c)<5&&(Er(on[u].x,1,on[u].z,en.side,12),Qi(on[u]),on.splice(u,1));l>95&&(Ve.removeFromParent(),Ve=null)}let h=R.state==="MENU"&&Math.sin(Ls*.9)>-.2||R.state==="INTRO"&&tn<1.5;return We.update(i,{run:n&&R.state!=="MENU",air:R.air,speed:s,steer:pn((R.z-a)/Math.max(i,.001)/12,-1,1),cheer:R.state==="WIN"&&tn>.6,eat:h,aim:t,food:R.state==="WIN"?"":R.food,aimY:t&&Oe?-Math.atan2(Oe.z-R.z-.7,Math.max(3,Oe.x)):0}),n&&s&&!R.air&&Math.random()<i*14&&Ye.add(-.7,.15,R.z+Q(-.4,.4),-2,Q(.4,1),0,ce(en.side),Q(.3,.6),.5,0,.45),r}var gn=0,ca=!0,Md=0,Jo=0,bd=0,Sd=0,Ko=new L,Ed=new L,Cs=new L,Is=new L,Mr=new Ue;Te.add(Mr);var tu=[];function Us(i,t,e){let n=R.state==="WIN"||R.state==="MENU"||R.state==="OVER"?105:26,r=-((eu%we+we)%we);for(;r-we/2>-n;)r-=we;for(;r+we/2<=-n;)r+=we;Tn.chunks[0].position.x=r,Tn.chunks[1].position.x=r+we,We.root.position.set(0,R.y,R.z),We.root.visible=R.state!=="OVER"&&!(R.inv>0&&R.state==="PLAY"&&R.hits&&Math.floor(e*14)%2);let a=0,o=(m,M,U,E)=>{a<40&&Qh.setMatrixAt(a++,ri.makeScale(E/(1+M*.15),1,E/(1+M*.15)).setPosition(m,.05,U))};We.root.visible&&o(0,R.y,R.z,1.3);for(let m of Fe){let M=m.kind==="tomato"&&!m.boss,U=Math.abs(Math.sin(m.t*.5))*.22,E=m.sq;m.g.position.set(m.x,m.y+(m.kind==="carrot"?1.2:U*m.sc),m.z),m.kind==="carrot"?(m.g.rotation.set(0,0,Math.PI/2-.05),m.b.rotation.y=m.t*1.5):(m.g.rotation.x=Math.sin(m.t*.5)*.12,m.g.rotation.z=m.vx?.12:-.05),m.b.scale.set(1+E*.6,1-E,1+E*.6),m.b.material=m.fl>0?cn.flash:cn.toy,m.b.position.y=m.kind==="carrot"?-1.5:.35,m.ft.forEach((b,T)=>{b.rotation.z=Math.sin(m.t+T*Math.PI)*.8}),o(m.x,m.y,m.z,m.r*1.1),(m.kind==="chili"||m.boss&&m.kind!=="onion")&&Math.random()<.3&&ai.add(m.x,m.y+m.h,m.z,Q(-1,1),4,Q(-1,1),ce("#ff7a2a",2),.5,.4),m.kind==="carrot"&&ai.add(m.x+2,1.2,m.z,4,Q(-1,1),Q(-1,1),ce("#ffb03a",2),.8,.25)}on.forEach(m=>o(m.x,0,m.z,m.tall?1.5:.01)),ts.forEach(m=>o(m.x,m.y,m.z,.9));for(let m=a;m<40;m++)Qh.setMatrixAt(m,Ps);Qh.instanceMatrix.needsUpdate=!0;for(let m of Tr){let M=0,U=Pd[m];for(let E of ji){if(E.f!==m||M>=34)continue;E.r+=i*(m==="waffle"?24:15);let b=E.choc?1.5:1.25;U.setMatrixAt(M,ri.compose(Go.set(E.x,E.y,E.z),Vo.setFromEuler(m==="pancake"||m==="waffle"?yr.set(.25,E.r,.1):m==="crepe"?yr.set(E.r,0,Math.atan2(E.vy,E.vx)):yr.set(E.r*.5,0,-E.r)),Wo.set(b,b,b))),U.setColorAt(M++,ce(E.choc?"#8a5a40":"#ffffff")),Math.random()<.5&&Ye.add(E.x,E.y,E.z,0,-1,0,ce(De[m].top),.2,.3,6,.8)}U.count=M,U.instanceMatrix.needsUpdate=U.instanceColor.needsUpdate=!0}qo.count=Math.min(40,Ii.length);for(let m=0;m<qo.count;m++){let M=Ii[m];qo.setMatrixAt(m,ri.compose(Go.set(M.x,M.y+.12*Math.sin(e*5+M.x),M.z),Vo.setFromEuler(yr.set(0,e*3+m,.2)),Wo.set(1.15,1.15,1.15)))}qo.instanceMatrix.needsUpdate=!0;for(let m of Fe){let M=m.wrp>0,U=m.frz>0;if(M&&!m.wm&&(m.wm=es(ax,cn.toy),m.g.add(m.wm)),m.wm){m.wm.visible=M;let E=Nn[m.kind][1]*1.15;m.wm.scale.set(E,Nn[m.kind][2]*.42,E)}if(U&&!m.im&&!m.boss&&(m.im=new ae(ox,lx),m.g.add(m.im)),m.im){m.im.visible=U;let E=Nn[m.kind][1]*1.3;m.im.scale.set(E,Nn[m.kind][2]*.62,E),m.im.position.y=Nn[m.kind][2]*.5}}let h=0,l=0;for(let m of wn){if(m.wave){for(let M=0;M<3;M++)ai.add(m.x,.4,Q(-6,6),2,Q(1,4),0,ce("#ff7a3a",2),.9,.3);l<8&&Yo.setMatrixAt(l++,ri.makeScale(.9,1,Ei*2).setPosition(m.x,.07,0));continue}h<60&&(ra.setMatrixAt(h,ri.makeScale(m.s*1.25,m.s,m.s).setPosition(m.x,m.y,m.z)),ra.setColorAt(h++,ce(sl[m.kind],1.5))),ai.add(m.x,m.y,m.z,3,0,0,ce(sl[m.kind],1),m.s*2,.16)}for(let m=h;m<60;m++)ra.setMatrixAt(m,Ps);ra.instanceMatrix.needsUpdate=ra.instanceColor.needsUpdate=!0;for(let m of Ki)m.t>0&&l<8&&Math.floor(m.t*9)%2===0&&Yo.setMatrixAt(l++,ri.makeScale(75,1,1.3).setPosition(37,.07,m.z));for(let m=l;m<8;m++)Yo.setMatrixAt(m,Ps);Yo.instanceMatrix.needsUpdate=!0;let c=0;Oe&&R.state==="PLAY"&&(Rs.setMatrixAt(c,ri.makeScale(Oe.r*1.5+.2*Math.sin(e*9),1,Oe.r*1.5+.2*Math.sin(e*9)).setPosition(Oe.x,.09,Oe.z)),Rs.setColorAt(c++,ce("#ff2f4a",1.2)));for(let m of ts)c<14&&(Rs.setMatrixAt(c,ri.makeScale(1.3,1,1.3).setPosition(m.x,.08,m.z)),Rs.setColorAt(c++,ce("#ffd23f",1.3)));for(let m=c;m<14;m++)Rs.setMatrixAt(m,Ps);if(Rs.instanceMatrix.needsUpdate=Rs.instanceColor.needsUpdate=!0,Id.forEach((m,M)=>{if(m.l<=0){aa.setMatrixAt(M,Ps);return}m.l-=i,m.vy-=30*i,m.x+=m.vx*i-t,m.y+=m.vy*i,m.z+=m.vz*i,m.r+=i*9,m.y<m.s*.5&&(m.y=m.s*.5,m.vy*=-.4,m.vx*=.7,m.vz*=.7);let U=m.s*Math.min(1,m.l*3);aa.setMatrixAt(M,ri.compose(Go.set(m.x,m.y,m.z),Vo.setFromEuler(yr.set(m.r,m.r*.6,0)),Wo.set(U*1.3,U*.7,U)))}),aa.instanceMatrix.needsUpdate=!0,ru.forEach((m,M)=>{if(m.l<=0||m.x<-25){m.l=0,oa.setMatrixAt(M,Ps);return}m.l-=i,m.x-=t,m.g=Math.min(1,m.g+i*9);let U=m.s*m.g*Math.min(1,m.l);oa.setMatrixAt(M,ri.compose(Go.set(m.x,m.y,m.z),Vo.setFromEuler(yr.set(0,m.r,0)),Wo.set(U,1,U)))}),oa.instanceMatrix.needsUpdate=!0,!Mr.children.length)for(let m=0;m<4;m++){let M=es(il.cream||(il.cream=Xh.cream()),cn.toy);Mr.add(M)}if(Mr.visible=R.pow.cream>0&&R.state==="PLAY",Mr.position.set(0,R.y+.6,R.z),Mr.children.forEach((m,M)=>{let U=e*3.4+M*1.571;m.position.set(Math.cos(U)*2.1,Math.sin(e*4+M)*.2,Math.sin(U)*2.1),m.rotation.y=-U,m.scale.setScalar(.72)}),!tu.length)for(let m=0;m<9;m++){let M=es(De[Tr[m%5]].geo(!1).scale(1.35,1.35,1.35),cn.toy);Te.add(M),tu.push(M)}if(tu.forEach((m,M)=>{m.visible=R.state==="WIN"&&tn>.75;let U=M%2?1:-1,E=Math.floor(M/2)+1,b=Math.abs(Math.sin(e*6+M*1.3));m.position.set(-1.2+M%3*.9,.5+b*1.3,R.z+U*(1.2+E*.95)),m.rotation.y=Math.sin(e*5+M),m.visible&&m.scale.setScalar(pn((tn-.75)*4-M*.2,.001,1))}),Math.random()<i*(ha?26:10)){let m=Q(-4,40),M=Q(-14,14);({steam:()=>Ye.add(m,Q(1,5),M,-1,1,0,ce("#fff6e6"),Q(.08,.2),4,0,.6),leaf:()=>Ye.add(m,Q(4,9),M,-2,-1,Q(-1,1),ce(Jn(["#ffd23f","#8fce4a","#ff9f6a"])),.18,5),sprinkle:()=>Ye.add(m,Q(5,10),M,-1,-2,Q(-.5,.5),ce(Jn(zd)),.17,4.5),firefly:()=>ai.add(m,Q(.5,6),M,Q(-1,1),.3,Q(-1,1),ce("#ffd86a",1.8),.24,4),snow:()=>Ye.add(m,Q(5,11),M,-1,-1.8,0,ce("#ffffff"),Q(.1,.2),5)})[en.amb]()}Ye.update(i,t),ai.update(i,t);let u=oi/zn<.9,f=R.state,p=Math.max(0,.6-oi/zn)*4,_=u?60:50,x=.13,g=0;if(f==="INTRO"&&tn<1.45){let m=tn/1.45,M=-.55+m*.35;Cs.set(Math.cos(M)*9,3+m,Math.sin(M)*9),Is.set(0,2.3,0),_=46,x=0,tn<.1&&(ca=!0)}else if(f==="INTRO"&&tn<2.25){let m=(tn-1.45)/.8,M=m*m*(3-2*m),U=-.2-M*(Math.PI-.35),E=9+M*1.6;Cs.set(Math.cos(U)*E,4+M*2.9,Math.sin(U)*E*.55),Is.set(M**4*9,2.3-M**4,0),g=14}else if(f==="WIN"||f==="MENU"){let m=f==="MENU"?-.5+Math.sin(e*.3)*.3:-.25+Math.sin(e*.8)*.2,M=f==="MENU"?u?12.4:10:u?13.5:11;if(Cs.set(Math.cos(m)*M,f==="MENU"?3:2.4,R.z+Math.sin(m)*M),Is.set(0,f==="MENU"&&u?2.9:2.3,R.z),f==="WIN"&&tn<.8){let U=tn/.8,E=U*U*(3-2*U),b=-Math.PI+E*(Math.PI-.25),T=10.4+E*(M-10.4);Cs.set(Math.cos(b)*T,6.6-E*4.2,R.z*(1-E*.5)+Math.sin(b)*T*(.5+.5*E*E)),Is.set((1-E)**4*9,2.3,R.z),g=14}_=44,x=Se("ui").offsetHeight/zn*(u?1:0),f==="WIN"&&(x=Math.min(x,.5))}else Cs.set(-10.2-p,6.9+R.y*.3,R.z*.88+(u?1.75:2.6)),Is.set(15,1.1+R.y*.2,R.z*.62+(u?.7:1.3)),R.boss&&(Cs.x-=1.5,Is.y+=1);let d=ca?1:1-Math.exp(-i*(g||(f==="WIN"?4:f==="INTRO"?4.5:9)));ca=!1,Ko.lerp(Cs,d),Ed.lerp(Is,d),gn=Math.max(0,gn-i*2.6);let A=gn*gn*.4;$n.position.set(Ko.x+Q(-A,A),Ko.y+Q(-A,A),Ko.z+Q(-A,A)),$n.lookAt(Ed),$n.fov+=(_-$n.fov)*d,Us.cv=(Us.cv||0)+(x-(Us.cv||0))*Math.min(1,d*1.5),$n.aspect=oi/zn,$n.setViewOffset(oi,zn,0,zn*Us.cv*.5,oi,zn),$n.updateProjectionMatrix(),Sr.position.copy($n.position),Tn.root.far&&Tn.root.far.position.set($n.position.x,0,0),Sr.material.uniforms.t.value=e,Tn.root.liq&&(Tn.root.liq.uniforms.t.value=e,Tn.root.liq.uniforms.sx.value=eu),mn.target.position.set(f==="WIN"||f==="MENU"?0:13,0,0),mn.position.set(...en.sun).normalize().multiplyScalar(42).add(mn.target.position),mn.position.y<20&&(mn.position.y=20),Bn?Bn.render(i):ln.render(Te,$n)}var su={},Ji=(i,t)=>{su[i]!==t&&(su[i]=t,Se(i).innerHTML=t)},rl=0;function Rr(i){su.toast=null,Ji("toast",i?`<b>${i}</b>`:""),rl=1.5}function px(i){let t=document.createElement("i");t.style.cssText=`background:${i};left:${Q(0,85)}%;top:${Q(5,65)}%;width:${Q(30,80)}px;height:${Q(30,80)}px;border-radius:${Q(35,65)}% ${Q(35,65)}% ${Q(35,65)}% ${Q(35,65)}%`,Se("blots").append(t),setTimeout(()=>t.remove(),1500),Se("blots").children.length>7&&Se("blots").firstChild.remove()}function mx(i){let t=R.state,e=t==="PLAY"||t==="INTRO";rl>0&&(rl-=i)<=0&&Ji("toast",""),e&&(Ji("hearts","\u{1F95E}".repeat(Math.max(0,R.hp))+"<s>"+"\u{1F95E}".repeat(Math.max(0,R.max-R.hp))+"</s>"),Ji("score",String(R.score)),Ji("combo",R.combo>4?`\xD7${1+Math.floor(R.combo/5)*.5} <small>\u05E8\u05E6\u05E3 ${R.combo}</small>`:""),Se("fill").style.width=(R.boss?100*Math.max(0,R.boss.hp)/R.bossHp:Math.min(100,100*R.dist/R.len))+"%",Se("bar").className=R.boss?"boss":"",Ji("barname",R.boss?en.bossName:`\u05E9\u05DC\u05D1 ${R.lv+1}`),Se("mega").style.setProperty("--p",R.mega+"%"),Se("mega").classList.toggle("ready",R.mega>=100),Ji("pows",["syrup","choc","cream"].filter(n=>R.pow[n]>0).map(n=>`<span>${{syrup:"\u{1F36F} \u05E1\u05D9\u05E8\u05D5\u05E4",choc:"\u{1F36B} \u05E9\u05D5\u05E7\u05D5\u05DC\u05D3",cream:"\u{1F6E1}\uFE0F \u05E7\u05E6\u05E4\u05EA"}[n]} ${Math.ceil(R.pow[n])}</span>`).join(""))),document.querySelectorAll("#foods button").forEach(n=>n.classList.toggle("sel",n.dataset.f===R.food)),Ji("intro",t==="INTRO"?`<em>\u05E9\u05DC\u05D1 ${R.lv+1}</em><b>${en.name}</b>${Ir[R.lv].boss?`<i>\u05D1\u05E1\u05D5\u05E3 \u05DE\u05D7\u05DB\u05D4 ${en.bossName}</i>`:""}`:"")}function Ns(i){let t=Se("panel");if(Se("shout").className="",!i){t.innerHTML="";return}let e=En[R.hero];if(i==="menu")t.innerHTML=`${En.length>1?`<div class="heroes">${En.map((n,s)=>`<button data-h="${s}" class="${s===R.hero?"sel":""}">${n.name}</button>`).join("")}</div><p class="perk">${e.perk}</p>`:""}<button class="go" data-go="${Ri}">${Ri?`\u05D4\u05DE\u05E9\u05DA \u05DE\u05E9\u05DC\u05D1 ${Ri+1}`:"\u05D9\u05D0\u05DC\u05DC\u05D4, \u05D6\u05D5\u05E8\u05E7\u05D9\u05DD!"}</button><button class="alt" data-easy aria-pressed="${R.easy}">\u05DE\u05E6\u05D1 \u05E7\u05DC \u05DC\u05E7\u05D8\u05E0\u05D9\u05DD: ${R.easy?"\u05E4\u05D5\u05E2\u05DC \u2713":"\u05DB\u05D1\u05D5\u05D9"}</button>${Ri?`<div class="lv">${Ir.map((n,s)=>`<button data-go="${s}" ${s>Ri?"disabled":""} aria-label="\u05E9\u05DC\u05D1 ${s+1}">${s+1}</button>`).join("")}</div>`:""}<p class="how">${R.easy?"\u05E8\u05E7 \u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05D0\u05E6\u05D1\u05E2 \u05DC\u05E6\u05D3\u05D3\u05D9\u05DD. ${H0.easy}, \u05D5\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E4\u05E1\u05D9\u05D3.":"\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05D0\u05E6\u05D1\u05E2 \u05DC\u05E6\u05D3\u05D3\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D6\u05D5\u05D6, \u05D2\u05DD \u05DE\u05E2\u05DC \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05D6\u05E8\u05D9\u05E7\u05D4. \u05DE\u05D7\u05DC\u05D9\u05E4\u05D9\u05DD \u05DE\u05EA\u05D5\u05E7 \u05D1\u05E9\u05D5\u05E8\u05D4 \u05E9\u05DC\u05DE\u05D8\u05D4."}</p>${Ar?`<p class="how">\u05E9\u05D9\u05D0: ${Ar}</p>`:""}`;else if(i==="win"||i==="end"){let n=R.hits===0?3:R.hits<3?2:1;t.innerHTML=`<h2>${i==="end"?"\u05E0\u05D9\u05E6\u05D7\u05D5\u05DF \u05E2\u05DC \u05DB\u05DC \u05D4\u05D9\u05E8\u05E7\u05D5\u05EA!":"\u05D4\u05E9\u05DC\u05D1 \u05D4\u05D5\u05E9\u05DC\u05DD"}</h2><div class="stars">${"\u2B50".repeat(n)}</div><p class="sum">${R.kills} \u05D9\u05E8\u05E7\u05D5\u05EA \u05D4\u05D5\u05DE\u05EA\u05E7\u05D5 \xB7 \u05E8\u05E6\u05E3 ${R.best} \xB7 ${R.score} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA</p><button class="go" ${i==="end"?"data-menu":`data-go="${R.lv+1}"`}>${i==="end"?"\u05DC\u05EA\u05E4\u05E8\u05D9\u05D8":"\u05DC\u05E9\u05DC\u05D1 \u05D4\u05D1\u05D0"}</button><button class="alt" data-shout>\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD \u05E4\u05E0\u05E7\u05D9\u05D9\u05E7\u05D9\u05DD!</button>`}else t.innerHTML=`<h2>\u05D0\u05D5\u05D9, \u05E0\u05D2\u05DE\u05E8\u05D5 \u05D4\u05E4\u05E0\u05E7\u05D9\u05D9\u05E7\u05D9\u05DD</h2><p class="sum">\u05E9\u05DC\u05D1 ${R.lv+1} \xB7 ${R.score} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA</p><button class="go" data-retry>\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1</button><button class="alt" data-menu>\u05DC\u05EA\u05E4\u05E8\u05D9\u05D8</button>`}function ul(){Bd(),R.score=0,Nd(Ir[Ri].w),Object.assign(R,{z:0,tz:0,y:0,air:!1}),Pr("MENU"),Ns("menu"),vr(1),ca=!0}var wd=0;Se("panel").addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.disabled)return;xr(),He("click");let e=t.dataset;if(e.h!==void 0){ou(+e.h),We.bump(6),Ns("menu");for(let n=0;n<20;n++)Ye.add(0,2,0,Q(-4,4),Q(0,6),Q(-4,4),ce("#ffe9a8"),.4,.6,9)}else e.go!==void 0?(R.state==="MENU"&&(R.score=0),wd=R.score,iu(+e.go)):"retry"in e?(R.score=wd,iu(R.lv)):"menu"in e?ul():"easy"in e?(R.easy=!R.easy,Pi("easy",R.easy?"1":"0"),Ns("menu")):"shout"in e&&(Jh(En[R.hero].id),We.bump(8),Se("shout").className="on",setTimeout(()=>{Se("shout").className=""},1500))});var Ds={},Cr=new Map,al=new Set,gx=i=>{if(i.target.closest("#panel,.top button"))return;xr(),i.preventDefault();let t=i.target.closest("[data-a],[data-f]"),e=t?t.dataset.a||"food":"";Cr.set(i.pointerId,i.clientX);try{i.target.releasePointerCapture(i.pointerId)}catch{}(e==="fire"||!e&&i.pointerType==="mouse")&&(al.add(i.pointerId),fa.fire=!0),e==="jump"&&hl(),e==="mega"&&cl(),t&&t.dataset.f&&(R.food=t.dataset.f,He("click"),Rr(De[R.food].name+": "+De[R.food].tip),rl=1.1),t&&t.classList.add("on")},Hd=i=>{Cr.delete(i.pointerId),al.delete(i.pointerId),fa.fire=al.size>0,Cr.size||document.querySelectorAll(".on[data-a]").forEach(t=>t.classList.remove("on"))};addEventListener("pointerdown",gx,{passive:!1});addEventListener("pointermove",i=>{let t=Cr.get(i.pointerId);t!==void 0&&(Cr.set(i.pointerId,i.clientX),R.state==="PLAY"&&(R.tz=pn(R.tz+(i.clientX-t)*13/Math.min(oi,520),-5.6,5.6)))});addEventListener("pointerup",Hd,!0);addEventListener("pointercancel",Hd,!0);var ol={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",KeyF:"f",ControlLeft:"f",Enter:"f"};addEventListener("keydown",i=>{xr(),ol[i.code]&&(Ds[ol[i.code]]=!0),!i.repeat&&(["Space","ArrowUp","KeyW"].includes(i.code)&&(i.preventDefault(),hl()),i.code==="KeyE"&&cl(),/^Digit[1-5]$/.test(i.code)&&(R.food=Tr[i.code[5]-1]),(i.code==="Escape"||i.code==="KeyP")&&da(!R.paused))});addEventListener("keyup",i=>{ol[i.code]&&(Ds[ol[i.code]]=!1)});var Vd=()=>{Cr.clear(),al.clear(),fa.fire=!1;for(let i in Ds)Ds[i]=!1};addEventListener("blur",Vd);document.addEventListener("contextmenu",i=>i.preventDefault());function da(i){i&&!["PLAY","INTRO"].includes(R.state)||(R.paused=i,document.body.classList.toggle("paused",i),ko(i),Vd())}document.addEventListener("visibilitychange",()=>{document.hidden?(da(!0),ko(!0)):R.paused||ko(!1)});Se("pause").onclick=()=>da(!0);Se("resume").onclick=()=>{xr(),da(!1)};Se("quit").onclick=()=>{da(!1),ul()};var Gd=()=>{Se("mute").textContent=$h()?"\u{1F507}":"\u{1F50A}"};Se("mute").onclick=()=>{xr(),md(!$h()),Gd()};Gd();var Qo=null,_x=async()=>{try{navigator.wakeLock&&!Qo&&(Qo=await navigator.wakeLock.request("screen"),Qo.addEventListener("release",()=>{Qo=null}))}catch{}};addEventListener("pointerup",_x);function el(i,t){let e=0,n=Math.min(.1,i)*ua;R.paused&&(n=0);let s=Math.ceil(n/.02);for(let r=0;r<s;r++)e+=dx(n/s);return mx(n),[n,e,t]}function Wd(i){if(requestAnimationFrame(Wd),window.PAUSE)return;let t=i/1e3,e=pn(t-Md,.001,.25);if(Md=t,!R.paused){try{Us(...el(e,t))}catch(n){console.error(n)}++Sd>60&&document.hasFocus()&&(Jo=Jo*.97+(e>.027?.03:0),Jo>.6&&ha>0&&t>bd&&(bd=t+4,Jo=0,Sd=0,au(ha-1)))}}Ad.addEventListener("webglcontextlost",i=>{i.preventDefault(),setTimeout(()=>location.reload(),600)});Se("foods").innerHTML=Tr.map(i=>`<button data-f="${i}" aria-label="${De[i].name}"><span>${De[i].icon}</span>${De[i].name}</button>`).join("");var Td=/[?&]q=([012])/.exec(location.search);ou(R.hero);ul();au(Td?+Td[1]:2);window.KART={berries:Ii,get buls(){return ji},G:R,input:fa,enemies:Fe,obs:on,shots:wn,picks:ts,start:iu,menu:ul,jump:hl,launchMega:cl,setHero:ou,spawn:Ci,addPick:ll,setState:Pr,setQuality:au,card:Ns,sim:(i,t=.02)=>{for(let e=0;e<i;e++)el(t,Ls)},draw:()=>Us(...el(.02,Ls)),get target(){return Oe},info:()=>(ln.info.autoReset=!1,ln.info.reset(),Us(...el(.02,Ls)),ln.info.autoReset=!0,[ln.info.render.calls,ln.info.render.triangles,ln.info.memory.geometries])};requestAnimationFrame(Wd);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

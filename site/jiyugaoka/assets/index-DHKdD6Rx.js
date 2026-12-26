import{i as e,n as t,r as n,t as r}from"./three-renderer-D_YN5V6J.js";import{A as i,Bn as a,C as o,Cn as s,Dn as c,En as l,F as u,Hn as d,Ht as f,In as p,It as m,J as h,L as g,M as _,Nt as v,Ot as y,P as b,Pn as x,R as S,Rn as C,S as w,St as T,Tt as E,U as D,Un as O,V as ee,W as te,X as k,Xn as ne,Y as A,Yn as re,a as j,at as M,b as ie,bn as ae,cr as N,ct as oe,dn as se,dr as ce,dt as le,er as ue,f as de,g as fe,gt as pe,h as me,ht as P,i as he,in as ge,j as _e,jt as ve,k as ye,kt as be,l as xe,lr as Se,mn as Ce,mt as we,o as Te,ot as Ee,pt as De,s as Oe,sr as ke,u as Ae,w as je,y as Me,z as Ne,zn as Pe,zt as Fe}from"./three-core-DakpBChK.js";import{$n as F,$r as Ie,A as Le,Ar as Re,At as ze,Ci as I,Cn as Be,Ft as Ve,Gr as He,In as Ue,It as We,J as Ge,Jr as Ke,Jt as qe,Lr as Je,Mt as L,N as Ye,Nr as Xe,Nt as Ze,O as Qe,Ot as $e,Qr as et,Rr as tt,Si as R,Sr as nt,T as rt,Un as it,Vr as at,Yt as ot,Z as st,_ as ct,_i as lt,_r as ut,_t as dt,at as ft,bi as pt,br as mt,bt as ht,ct as gt,ei as z,f as _t,fi as vt,fn as yt,fr as bt,gi as xt,gr as St,gt as Ct,ii as wt,ir as Tt,it as Et,jt as Dt,ki as Ot,kr as kt,li as B,mr as At,nn as jt,nr as Mt,nt as Nt,o as Pt,oi as Ft,ot as It,pn as Lt,pr as Rt,q as zt,rn as Bt,rr as V,u as Vt,ui as Ht,ur as Ut,ut as Wt,vi as Gt,vr as Kt,vt as qt,wi as Jt,wn as Yt,wr as Xt,wt as Zt,xi as Qt,xr as $t,y as en,yi as tn,yr as nn,yt as rn,z as H,zn as an,zr as on}from"./three-tsl-Bn-U-jjm.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var sn=16.06,cn=5.815,ln=[{track:4,centres:[-30,-10,10],facing:-1,seed:51202,name:`TY07:stationary-5050`},{track:3,centres:[80,60],facing:1,seed:73261,name:`TY07:stationary-5050-3`}],un=(e,t=0)=>e>=ln[1].centres[1]-10-t&&e<=ln[1].centres[0]+10+t,dn=[-106.9,106.9],fn=2.5,pn=[-7.29,-2.43,2.43,7.29],mn=1.34,hn=e=>e>8.03?sn:0,gn=e=>Math.max(0,Math.abs(e)-101.25)*.315,_n=[[-33,14.4],[-43,8.5,56]],vn=_n.flatMap((e,t)=>e.flatMap(e=>{let n=t*sn,r=t?-1:1;return[{x0:n-1.65,x1:n+1.65,z0:e-.02,z1:e+8.1,y0:-3.82,y1:1.05,entry:e,part:`well`},{x0:n+Math.min(r*1.49,r*7.73),x1:n+Math.max(r*1.49,r*7.73),z0:e+5.82,z1:e+8.1,y0:-3.82,y1:-1.76,entry:e,part:`passage`}]})),yn=[[-20,34],[-22,33]],bn=(e,t,n=0)=>_n[e].some(e=>t>=e-n&&t<e+8+n),xn=e=>e>0?-1:1,Sn=(e,t)=>yn[e].some(e=>{let n=(t-e)*xn(e);return n>=-1.75&&n<3.41}),Cn=(e,t)=>bn(e,t,.46)||Sn(e,t),wn={wreck3Front:[-3.27,93.022,.651,-.235],wreck3Side:[-2.09,68.03,2.615,-.144],wreck3Door:[-3.28,72.49,1.82,-.35],stairLanding:[-.923121,14.051312,-2.996251,-.518628],backLane:[-3.433,16.237707,1.393748,-.236273],oimachi:[-3.42,12.55,2.31,-.183],oimachiRoof:[-3.4,22.9,2.05,-.33],lift:[1.56,30.48,2.71,.012],stairs:[.56,13.67,2.986,-.695],gateButton:[-2.56,36.96,1.14,-.532],trainFloor:[-3.21,-62.49,1.57,-.43],forestNorth:[.32,105.14,Math.PI,-.19],forestSouth:[-.48,-105.23,.02,-.194],"01":[2.42,12.85,-.139,-.033],"02":[.32,105.14,Math.PI,-.19],"03":[-.48,-105.23,.02,-.194],"04":[-2.65,33,1.78,.03],"05":[2.83,-4.7,-1.24,-.036],11:[-.74,13.56,-3.027,-.747],13:[-1.39,-103.65,2.48,-.071],14:[2.42,-104.35,-2.76,-.071],15:[2.56,-.44,-1.43,-.083],16:[2.11,3.22,-1.328,-.23],17:[.04,-106.8,Math.PI,-.05],19:[-3.424,12.55,1.88,-.245],20:[2.41,6.29,1.23,.214],platform3:[-2.15,15.55,.5,-.055],extinguisher:[2.53,2.8,-.139,-.033],exhibit:[2.16,12.11,Math.PI/2,-.166],garden:[1.46,10.51,1.31,-.647],product:[1.39,4.55,Math.PI/2,-.37],abandonedFront:[3.31,-42.84,-2.461,-.153],abandonedSide:[3.25,-18.17,-2.31,-.145],abandonedInterior:[3.42,10.71,-1.18,-.23],seats:[3.42,-10.62,-1.97,-.19],abandonedTree:[2.84,6.21,-2.495,.36],remnant:[2.59,24.47,-.586,-.217],home:[2.25,-9.45,-Math.PI,0],nose:[-3.37,16.14,.66,-.102],car:[-2.98,5.24,.62,-.055],interior:[-3.4,2.51,1.595,-.036],drinks:[2.47,5.64,1.16,-.246],sign:[2.29,6.17,1.339,.428],roof:[2.58,2.6,-.79,.451],bench:[2.47,-2.22,1.04,-.355],track:[3.32,6.15,-1.016,-.446],vista:[2.7,12.85,-.298,-.011],machine:[2.53,4.55,Math.PI/2,-.245]},Tn=new N;function En(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Tn.copy(t),Tn[r]=0,Tn.normalize();let l=.5*o/(o+s),u=1-Tn.angleTo(e)/c;return Math.sign(Tn[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Dn=class e extends j{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new N,c=new N,l=new N(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new N,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=En(m,c,`z`,`y`,i,n),f[a+1]=1-En(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-En(m,c,`z`,`y`,i,n),f[a+1]=1-En(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-En(m,c,`x`,`z`,i,e),f[a+1]=En(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-En(m,c,`x`,`z`,i,e),f[a+1]=1-En(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-En(m,c,`x`,`y`,i,e),f[a+1]=1-En(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=En(m,c,`x`,`y`,i,e),f[a+1]=1-En(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},On=new j,kn=new O(1,12,8),An=new Map,jn=new Map,Mn=new N(0,1,0),Nn=new N,Pn={polygonOffset:!0,polygonOffsetUnits:-4};function U(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new P(On,t);return d.position.set(n,r,i),d.scale.set(a,o,s),d.rotation.set(c,l,u),e.add(d),d}function W(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0){let f=[a,o,s,c].join(`/`);An.has(f)||An.set(f,new Dn(a,o,s,1,c));let p=new P(An.get(f),t);return p.position.set(n,r,i),p.rotation.set(l,u,d),e.add(p),p}function G(e,t,n,r,i,a,o,s,c,l=8){let u=`r`+l;An.has(u)||An.set(u,new Me(1,1,1,l));let d=new P(An.get(u),t);return Nn.set(a-n,o-r,s-i),d.position.set((n+a)/2,(r+o)/2,(i+s)/2),d.scale.set(c,Nn.length(),c),d.quaternion.setFromUnitVectors(Mn,Nn.normalize()),e.add(d),d}function Fn(e,t,n,r,i,a,o,s){let c=new P(kn,t);return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function K(e,t=.65,n=.1,r=0){let i=[new de(e).getHex(),t,n,r].join(`/`);return jn.has(i)||jn.set(i,new T({color:e,roughness:t,metalness:n,emissive:e,emissiveIntensity:r})),jn.get(i)}function q(e,t,n,r=0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new xe(i);return a.colorSpace=x,a.anisotropy=8,new T({map:a,emissiveMap:r?a:null,emissive:0xffffff,emissiveIntensity:r,roughness:.53})}var In=[];function Ln(e,t,n=!1){for(let r of In.slice(e))r.x+=t,r.future=n}function Rn(e,t,n,r){In.push({x:e,z:t,w:n/2,d:r/2})}function J(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var zn=new Map;async function Bn(e){let t=[`asphalt_02`,`concrete_floor`,`concrete_floor_worn_001`,`corrugated_iron`,`ballast`],n=[...t,...t.map(e=>e+`-normal`),`concrete_moss`,`forest_floor`,`rusty_metal_04`];await Promise.all(n.map(async t=>zn.set(t,await e(t))))}function Vn(e){let t=zn.get(e);if(!t)throw Error(`未読込のテクスチャ `+e);return t}function Hn(e,t,n,r,i=``){let a=new T({color:t,roughness:n,map:Vn(e),roughnessMap:Vn(e),normalMap:Vn(e+`-normal`),normalScale:new ke(r,r)});return a.userData.finish=i,a}function Un(e,t,n,r,i,a,o,s=0){let c=new v(i,a),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,(n+(l.getX(e)-.5)*i)/o,(-r+(l.getY(e)-.5)*a)/o);let u=new P(c,t);return u.rotation.x=-Math.PI/2,u.position.set(n,s,r),e.add(u),u}var Wn;function Gn(e){Wn=e}function Kn(){if(Wn)return Wn;let e=document.createElement(`canvas`),t=e.width=e.height=2048,n=e.getContext(`2d`),r=J(912);n.fillStyle=`white`,n.fillRect(0,0,t,t);for(let e=0;e<760;e++){let e=r()*t,i=r()*t,a=r()*6.28,o=r()*350+18;n.beginPath(),n.arc(e,i,o,a,a+r()*.47),n.strokeStyle=`rgba(20,15,5,`+(.04+r()*.17)+`)`,n.lineWidth=.4+r()*3,n.stroke()}for(let e=0;e<100;e++){n.save(),n.translate(r()*t,r()*t),n.rotate(r()*.8-.4),n.fillStyle=`rgba(40,25,10,`+(.015+r()*.05)+`)`;for(let e=0;e<11;e++)n.fillRect(-7,e*4,(e>6?13:17)*(.8+r()*.2),r()*3);n.restore()}for(let e=0;e<3700;e++)n.fillStyle=`rgba(20,15,0,`+r()*.6+`)`,n.fillRect(t*r(),t*r(),.5+r()**4*4,.8+r()**3*4);let i=new xe(e);return i.wrapS=i.wrapT=c,i.anisotropy=8,Wn=i,Wn}var qn=K(7829099,.63,.42),Jn=K(9212304,.37,.69),Yn=K(0xb1b1a8,.53,.21),Xn=K(0xc9c9b9,.6,.24),Zn=K(0xa9aaa0,.68,.29),Qn=K(6836287,.89,.24),$n=K(2631463,.66,.09),er=K(0xe0e3dd,.53,.02),tr=K(0xf2fff9,.29,.07,10.8),nr=K(9523242,.81,.18),rr=2.97;function ir(e,t,n,r){Rn(0,t,.71,.72),W(e,Zn,0,.047,t,.668,.117,.66,.022),U(e,Qn,0,.132,t,.536,.054,.54),W(e,Xn,0,1.92,t,.38,3.61,.38,.017).name=`check:post`;for(let n of[.53,2.92]){U(e,qn,0,n,t,.403,.012,.405);for(let r of[-1,1])for(let i of[-1,1])G(e,Jn,r*.149,n+.047,t+i*.19,r*.149,n+.047,t+i*.208,.014,6)}U(e,qn,0,.29,t,.399,.27,.397);for(let n of[-1,1]){U(e,qn,n*.208,.27,t,.026,.234,.384),U(e,qn,n*.222,.187,t,.074,.058,.29);for(let r of[-1,1]){let i=.226*n,a=.227*r;G(e,qn,i,.149,t+a,i,.197,t+a,.026,6),G(e,Jn,i,.188,t+a,i,.209,t+a,.014,8)}}U(e,n,0,2.565,t,.389,.177,.39),U(e,r,0,2.229,t,.14,.184,.392),U(e,Zn,0,3.385,t,.44,.163,.464),U(e,qn,0,3.383,t,.56,.044,.56);for(let n=0;n<2;n++){let r=-.123+.06*n;G(e,n?qn:Xn,r,.05,t-.222,r,3.37,t-.222,n?.017:.024,10);for(let n of[.46,1.32,2.78])U(e,Jn,r,n,t-.219,.066,.025,.07),G(e,qn,r,n,t-.254,r,n,t-.263,.009,6)}t%16==0&&(W(e,Zn,0,.83,t-.274,.309,.422,.148,.021),U(e,$n,0,.83,t-.349,.298,.411,.006),W(e,Xn,0,.83,t-.359,.297,.408,.022,.01),U(e,qn,-.111,.82,t-.383,.023,.125,.026),U(e,Jn,0,.926,t-.373,.075,.029,.007))}function ar(e,t,n,r){for(let r of[-1,1])G(e,qn,t,3.325,n+r*1.045,t,4.04,n+r*1.045,.013),U(e,Zn,t,3.292,n+r*1.045,.19,.1,.033);U(e,qn,t,3.291,n,.131,.098,2.717),U(e,er,t,3.237,n,.206,.032,2.73);for(let i of[-1,1]){U(e,Xn,t+i*.102,3.213,n,.014,.064,2.734,0,0,.32*i);for(let a of[-1,1]){let o=t+a*.045;G(e,r&&a<0?er:tr,o,3.198,n+i*.043,o,3.198,n+i*1.313,.021,10);for(let t of[.029,1.327])U(e,Xn,o,3.201,n+i*t,.058,.071,.038)}}}function or(e,t,n,r){for(let i of[-1,1]){if(n&&!Cn(r,t))for(let n of[-1,1]){let r=t+n*.146;G(e,Xn,i*.192,2.865,r,i*1.94,3.565,r,.048,6);let a=U(e,qn,i*.236,2.868,r,.11,.209,.042);a.rotation.z=i*.13;for(let t of[2.81,2.912])G(e,Jn,i*.234,t,r,i*.234,t,r+.032*n,.018,6)}let a=.051*i,o=i*2.064;U(e,Zn,o,3.735,t,4.15,.38,.039,0,0,a).name=`check:beam`;for(let n of[3.56,3.91])U(e,Xn,o,n,t,4.162,.037,.177,0,0,a);for(let n=0;n<6;n++){let r=.25+.668*n;U(e,Zn,r*i,3.632+r*.051,t,.027,.328,.158,0,0,a)}if(n){for(let n of[-1,1]){let a=t+n*.112;U(e,qn,i*.248,3.633,t+.044*n,.438,.298,.021);for(let r=0;r<3;r++)for(let a of[3.533,3.722])G(e,Jn,i*(.109+r*.124),a,t+.05*n,i*(.109+r*.124),a,t+.083*n,.021,6);Cn(r,t)||(U(e,Zn,i*.689,3.23,a,1.35,.084,.027,0,0,i*.44),U(e,Xn,i*.697,3.206,a,1.36,.016,.084,0,0,i*.44))}U(e,Yn,4.058*i,3.842,t,.18,.275,.2),U(e,qn,4.148*i,3.844,t,.035,.319,.27);for(let n of[3.768,3.887])G(e,Qn,4.149*i,n,t,4.189*i,n,t,.023,6)}}}function sr(e){let t=J(46863);for(let n of[-1,1]){let r=n*1.307;for(let t of[-1,1])U(e,qn,r+.181*t,3.321,0,.022,.112,195.98);for(let t=0;t<5;t++)G(e,t===3?Qn:$n,r+.064*(t-2),3.315,-98,r+.064*(t-2),3.315,98,.029);for(let t=-271;t<=271;t++)U(e,Zn,r,3.277,t*.36,.385,.022,.036);G(e,Xn,n*.741,3.331,-98,n*.741,3.331,98,.051,12),G(e,qn,n*.603,3.337,-98,n*.603,3.337,98,.032),G(e,$n,n*3.133,3.416,-98,n*3.133,3.416,98,.015,7),G(e,qn,n*rr,3.391,-98,n*rr,3.391,98,.027);for(let t=-96;t<=96;t+=2){U(e,Jn,n*.998,3.249,t,1.225,.033,.045);for(let r of[.47,1.565])G(e,qn,n*r,3.235,t,n*r,3.966,t,.011);G(e,qn,n*.741,3.331,t-.044,n*.741,3.331,t+.046,.065)}for(let i=-24;i<24;i++){let a=i*4;if(ar(e,n*rr,a+2,i===5||i===-5),i%2!=0)continue;let o=.32+t()*.13;for(let t=0;t<2;t++){let i=new Ae([new N(r,3.341,a+.45),new N(r+n*.366,3.45,a+.52),new N(n*2.41,3.69-o,a+.71+t*.09),new N(n*3.139,3.446,a+.7)]);e.add(new P(new ne(i,11,.01+t*.004,5,!1),t?$n:Qn))}}}}function cr(e,t){let n=q(512,256,e=>{e.fillStyle=`#e0e3dc`,e.fillRect(0,0,512,256),e.fillStyle=`#c3c1b8`,e.transform(1,0,-.84,1,0,0);for(let t=0;t<740;t+=155)e.fillRect(t,0,73,256)}),r=Hn(`corrugated_iron`,9606537,1,.72);r.metalness=.24;let i=q(128,168,e=>{e.fillStyle=`#ad1935`,e.fillRect(0,0,128,168),e.fillStyle=`#fff`,e.font=`bold 31px sans-serif`,e.fillText(`TY`,41,43),e.font=`bold 72px sans-serif`,e.fillText(`07`,23,130)});for(let r=-96;r<=96;r+=8)if(or(e,r,!0,t),!Cn(t,r))ir(e,r,n,i);else for(let t of[-1,1]){let n=t*1.735;U(e,Xn,n,1.815,r,.18,3.63,.25).name=`check:post`,U(e,qn,n,3.616,r,.32,.091,.32),W(e,Zn,n,.079,r,.224,.158,.31,.009),Rn(n,r,.224,.31)}U(e,qn,0,4.019,0,.46,.151,196);for(let t of[-1,1]){for(let n of[.28,1.21,2.24,3.27,4.078]){let r=3.907+n*.054;U(e,qn,n*t,r,0,.064,.144,196),U(e,Zn,n*t,r-.08,0,.138,.024,196)}for(let n=-49;n<49;n++){let i=(n+24)%8==0,a=n*2+1,o=U(e,r,t*2.084,4.131,a,4.199,.053,i?.913:1.995,0,0,.051*t);i&&(o.position.z+=.54),U(e,Zn,t*2.08,4.054,a+1,4.212,.131,.053,0,0,.051*t),i&&U(e,qn,t*2.08,4.054,a+.08,4.212,.131,.054,0,0,.051*t),U(e,Qn,t*4.124,4.087,a,.156,.055,.054)}U(e,Yn,t*4.153,4.061,0,.096,.39,196),U(e,Xn,t*4.163,3.878,0,.14,.05,196),U(e,nr,t*4.111,3.906,0,.018,.012,196);for(let n=-96;n<96;n+=8)for(let r of[-1,1])G(e,qn,t*(r===1?.38:3.95),3.876,n,t*(r===1?3.95:.38),3.892,n+8,.017)}for(let n of[-88,-72,-56,-40,-24,-8,8,24,40,56,72,88])if(!Cn(t,n)){for(let t of[-1,1])G(e,Xn,.11,3.53,n+.243,t*4.05,3.83,n+.243,.043,10),G(e,Xn,t*4.05,3.83,n+.243,t*4.05,4.05,n+.243,.052,10);G(e,Jn,.11,.047,n+.243,.11,3.58,n+.243,.056,14);for(let t of[.23,1.31,2.73,3.38])U(e,qn,.11,t,n+.195,.143,.063,.094),G(e,qn,.11,t-.02,n+.243,.11,t+.02,n+.243,.063,14)}sr(e)}var lr=`#121820`,Y=`#fafbf3`,ur=`"Yu Mincho", "Hiragino Mincho ProN", "MS Mincho", serif`;function X(e,t,n,r,i,a,o=0){e.fillStyle=t,o===0?e.fillRect(n,r,i,a):(e.beginPath(),e.roundRect(n,r,i,a,o),e.fill())}function Z(e,t,n,r,i,a=lr,o=700,s=`Arial, "BIZ UDGothic", Meiryo, sans-serif`){e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=o+` `+i+`px `+s,e.fillText(t,n,r)}function Q(e,t,n,r,i=0){let a=new D;return a.position.set(t,n,r),a.rotation.y=i,e.add(a),a}function dr(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=new P(new v(a,o),t);return u.position.set(n,r,i),u.rotation.set(c,s,l,`YXZ`),e.add(u),u}var fr=K(0xacd6cb,.085,.64),pr=K(5325612,.94,.02),mr=K(4405029,.91,0),hr=K(5400368,.94,0),gr=N,{sin:_r,cos:vr,PI:yr}=Math;function br(e,t,n){let r=J(n),i=[],a=[],o=[],s=[],c=new T({vertexColors:!0,side:2,roughness:t?.39:.48});c.userData={organic:!0,finish:t?`epiphyte`:`liriope`};let l=(t?[5862188,8362809,3826990,0xb2c858]:[4813383,7837506,0x9aaf64,6330191]).map(e=>new de(e));function u(c,u,d,f,p,m){for(let h=0;h<p;h++){let p=m===void 0?h*2.39996+n:m+2.43*(r()-.5),g=(t?.011:.009)*(.57+r()*.77),_=f*(.19+r()*.85),v=f*(.56+r()*.73),y=t?.35+r()*.5:.51+r()*.67,b=r()*.97-.49,x=r()<.046?new de(0xab843e):l[Math.floor(r()*4)],S=i.length/3;for(let n=0;n<=9;n++){let l=n/9,f=p+b*l,m=.009+_*l**1.64,h=new gr(c+m*vr(f),u+v*(l*1.58-y*l*l),d+m*_r(f)),C=g*(t?_r(l**1.29*yr)**.57:(1-l**3)**.58)+15e-5;for(let e of[-1,0,1]){let t=e*C;i.push(h.x-t*_r(f),h.y-Math.abs(t)*.4,h.z+t*vr(f));let n=(.51+.59*l)*(e===0?1.23:e<0?.91:1);a.push(x.r*n,x.g*n,x.b*n),o.push(.5+.5*e,l)}if(n===7&&r()<.22&&Fn(e,fr,h.x,h.y+.0025,h.z,.003,.0043,.0038),n)for(let e of[0,1]){let t=S+(n-1)*3+e;s.push(t,t+1,t+3,t+1,t+4,t+3)}}}}function d(){let t=new Oe;t.setAttribute(`position`,new g(i,3)),t.setAttribute(`color`,new g(a,3)),t.setAttribute(`uv`,new g(o,2)),t.setIndex(s),t.computeVertexNormals(),e.add(new P(t,c))}return{tuft:u,end:d}}function xr(e){let t=Q(e,0,0,10.11),n=Q(t,0,0,0);n.name=`check:trough`,Rn(0,10.11,.73,1.76);let r=K(5334878,.53,.33),i=K(0xb16c48,.77,.05);for(let e of[-1,1])U(n,r,0,.063,.68*e,.63,.126,.087),U(n,r,.341*e,.413,0,.044,.038,1.747),U(n,r,0,.413,.856*e,.687,.038,.04);W(n,i,0,.245,0,.674,.335,1.692,.032),U(n,mr,0,.412,0,.635,.015,1.658);for(let e=-15;e<=15;e++)for(let t of[-1,1])U(n,i,.336*t,.25,e*.053,.011,.282,.019);let a=br(t,!1,59);for(let e of[-1,1])for(let t=-2;t<=2;t++)a.tuft(.128*e,.419,.3*t+.055*e,.31+.058*vr(t+e),38);for(let e=-3;e<=3;e++)a.tuft(0,.419,.22*e,.21+.078*vr(e*5),25);a.end(),dr(t,q(640,196,e=>{e.fillStyle=`#f2ebcf`,e.fillRect(0,0,640,196),e.fillStyle=`#234734`,e.font=`bold 62px serif`,e.fillText(`ヤブラン`,26,82),e.font=`italic 36px serif`,e.fillText(`Liriope muscari`,32,157),e.font=`26px sans-serif`,e.fillText(`日々の庭   03`,431,52),e.fillRect(412,29,2,130)}),.356,.273,0,.352,.108,yr/2)}function Sr(e){let t=br(e,!0,341),n=br(e,!1,284),r=J(101);for(let i of[-8,0,8,24]){for(let n=0;n<12;n++){let a=2.4*n,o=.1+2.7*r(),s=.237*vr(a),c=i+.237*_r(a);Fn(e,hr,s,o,c,.064,.104,.066),t.tuft(s,o,c,.109+.123*r(),6,a)}for(let t=0;t<11;t++){let a=t/11,o=.18+.89*a,s=i+.37*_r(a*3.3);Fn(e,t%4?mr:hr,o,.015,s,.225,.087-.045*a,.183),t%2==1&&n.tuft(o,.072,s,.21+r()*.23,24),t%3==1&&W(e,K(8420465,.89),o,.034,s-.21,.269,.058,.268,.008,-.16,.059,-.18+.062*r())}G(e,pr,.2,.136,i+.12,1.28,.019,i+.21,.041)}for(let t=0;t<14;t++){let i=9.05+.293*t,a=.28+.16*r();Fn(e,hr,a,.02,i,.217,.095,.307),n.tuft(a,.058,i,.15+.36*r(),20)}Fn(e,mr,.296,.027,-4.53,.185,.121,.23),n.tuft(.296,.089,-4.53,.74,44),t.tuft(.54,.1,-4.55,.23,16,0);for(let n of[4.13,4.28,4.94])Fn(e,mr,.661,.914,n,.059,.038,.174),t.tuft(.66,.932,n,.255,9,0);t.end(),n.end()}function Cr(e){let t=J(1297),n=q(192,256,e=>{let t=e.createLinearGradient(0,0,154,256);t.addColorStop(0,`#638741`),t.addColorStop(.52,`#346430`),t.addColorStop(1,`#8f9c41`),e.fillStyle=t,e.fillRect(0,0,192,256),e.strokeStyle=`#dce7998c`;for(let t of[1,-1])for(let n=0;n<26;n++)e.beginPath(),e.lineWidth=n%5?.7:1.68,e.moveTo(96,8*n),e.quadraticCurveTo(96+t*47,12+8*n,96+t*94,8*n+57),e.stroke();e.fillStyle=`#e5eab58c`,e.fillRect(95,0,2,256)});n.side=2,n.roughness=.38,n.userData={organic:!0,finish:`epiphyte`};let r=new Oe;r.setAttribute(`position`,new g([0,0,.09,-.52,.14,0,-.51,-.26,.05,-.19,-.47,.04,0,-1,.27,.19,-.47,.04,.51,-.26,.05,.52,.14,0,0,-.36,.18],3)),r.setAttribute(`uv`,new g([.5,1,0,.96,0,.69,.2,.4,.5,0,.8,.4,1,.69,1,.96,.5,.62],2)),r.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]),r.computeVertexNormals();for(let i=0;i<6;i++){let a=new gr(-.924,-.704,.118),o=[34,29,19,15,26,31][i];for(let s=1;s<=o;s++){let c=s/o,l=new gr(-.926+i%3*.43*c*c+.055*_r(s*.69+i),-.704+s/34*2.21,.136+.022*_r(s*.52));G(e,pr,a.x,a.y,a.z,l.x,l.y,l.z,.008-.005*c,5);let u=new P(r,n),d=s%2?1:-1,f=.041+t()*.078;u.position.copy(l).add(new gr(d*f*.31,.014,.031)),G(e,pr,l.x,l.y,l.z,u.position.x,u.position.y,u.position.z,.002,4),u.rotation.set(t()*.34,t()*.6-.3,d*(.6+t()*.69)),u.scale.set(f*(.77+t()*.53),f*(1.29-c*.41),f),e.add(u),t()<.2&&Fn(e,fr,l.x,l.y,l.z+.042,.003,.004,.003),a=l}}}var wr=K(0x999997,.3,.78),Tr=K(0xdddacb),Er=K(2369320),Dr=K(5129788,.84,.21);K(0xe9b229,.61,.08);var Or=Math.PI*2;function kr(e,t){let n=J(121),r=[0xe0ab26,0xd19a1b,0xdaa418,0xe6af25,0xeab334].map(e=>K(e,.5,.08)),i=new Me(.0105,.013,.0055,10),a=K(0xf7be36,.41,.12),o=()=>new k(i,a,1e3),s=o(),c=0,l=()=>{s.count=c,s.userData.studs=!0,e.add(s),s=o(),c=0},u=new we,d=(t,i)=>{c===s.instanceMatrix.count&&l(),U(e,r[Math.floor(n()*5)],t,.002,i,.298,.01,.298);for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)s.setMatrixAt(c++,u.makeTranslation(t+e*.054,.0097,i+n*.054))};for(let n of[-1,1]){for(let t=0;t<674;t++){let i=-100.95+t*.3;d(3.18*n,i),U(e,r[t%4],2.997*n,.002,i,.062,.01,.298),U(e,r[t%4],2.992*n,.009,i,.028,.005,.278)}for(let i of _n[t]){for(let t=0;t<7;t++){let a=n*(1.047+.295*t);U(e,r[0],a,.002,i-.75,.293,.01,.298);for(let t=-2;t<2;t++)U(e,r[4],a,.009,i-.72+t*.069,.271,.005,.034)}for(let e of[i-.75,i-.45])for(let t of[.15,.45,.75])d(n*t,e)}l()}}function Ar(e){let t=J(3978);function n(e){return q(768,224,n=>{n.fillStyle=`#ddd8be`,n.fillRect(0,0,768,224),n.fillStyle=`#be2745`,n.fillRect(7,7,754,210),n.fillStyle=`#f1e7d5`,n.textAlign=`center`,n.font=`900 87px "Yu Gothic", sans-serif`,n.fillText(e,384,111),n.font=`bold 54px Arial`,n.fillText(`Boarding Point`,384,183),n.globalCompositeOperation=`destination-out`;for(let e=0;e<12500;e++)n.fillRect(t()*768,t()*224,t()**4*5,t()*3);for(let e=0;e<140;e++)n.fillRect(t()*768,t()*224,t()*47,t()*2)})}let r=q(128,128,e=>{e.fillStyle=`#fff5da`,e.beginPath(),e.moveTo(64,6),e.lineTo(125,67),e.lineTo(91,67),e.lineTo(91,120),e.lineTo(37,120),e.lineTo(37,67),e.lineTo(3,67),e.closePath(),e.fill(),e.globalCompositeOperation=`destination-out`;for(let n=0;n<2400;n++)e.fillRect(t()*128,t()*128,t()*3,t()*2)}),i=n(`乗 車 口`);for(let e of[i,r])e.transparent=!0,e.depthWrite=!1,e.opacity=.8,e.roughness=.82;for(let t of[-1,1])for(let n=-97.5;n<=97.5;n+=5){for(let[a,o,s,c]of[[i,0,.62,.18],[r,-.54,.17,.17],[r,.54,.17,.17]]){let r=new P(new v(s,c),a);r.position.set(t*2.766,.002,n+o),r.rotation.set(-Math.PI/2,0,-t*Math.PI/2),e.add(r)}for(let r of[-.74,.74])U(e,Tr,t*2.49,.001,n+r,.72,.001,.035),U(e,Tr,t*2.05,.001,n+r,.078,.001,.035)}}function jr(e){let t=q(512,256,e=>{e.fillStyle=`#e8e6d9`,e.fillRect(0,0,512,256),e.fillStyle=`#b42e17`,e.fillRect(6,6,500,156),e.fillStyle=`white`,e.font=`bold 100px "Yu Gothic",sans-serif`,e.fillText(`立入禁止`,52,124),e.fillStyle=`#252525`,e.font=`bold 49px Arial`,e.fillText(`NO ENTRY`,123,225)});for(let n of[-1,1]){let r=n*107.2;for(let t=-2;t<=2;t++)G(e,wr,t,0,r,t,1.25,r,.043,12),U(e,Dr,t,.04,r,.21,.08,.19);for(let t=0;t<=3;t++)G(e,wr,-2,.163+t*.36,r,2,.163+t*.36,r,.036,12);for(let t=-16;t<=16;t++)G(e,wr,t*.125,.14,r,t*.125,1.22,r,.012,6);for(let n of[0])U(e,t,n,.858,r,.68,.34,.12)}}function Mr(e,t){let n=J(7530),r=[9724726,0xad7e35,7166002,9929800].map(e=>K(e,.78,0)),i=new C;i.moveTo(-.03,0),i.lineTo(-.011,.012),i.lineTo(.014,.01),i.lineTo(.045,-.001),i.lineTo(0,-.013),i.closePath();let a=new Pe(i);for(let i=0;i<285;i++){let o=(n()<.5?-1:1)*(n()<.75?3.47+n()*.16:.32+n()*2.5),s=new P(a,r[i%4]);s.rotation.set(-1.54,0,n()*Or),s.position.set(o,.003,n()*105-52),s.scale.setScalar(.32+n()*.95),(Math.abs(o)>1.68||!bn(t,s.position.z,.06))&&e.add(s)}}function Nr(e,t){let n=Hn(`concrete_floor`,7633796,.92,.8),r=Hn(`concrete_floor`,0xbcd8ff,.68,.6,`floor`),i=Hn(`concrete_floor_worn_001`,0xffffff,1.18,.74,`edge`);i.color.multiplyScalar(2.35);let a=-101.25;function o(t,i,a=0){let o=(t+i)/2,s=i-t;for(let t of[-1,1])U(e,n,t*(4.25+a)/2,-.892,o,4.25-a,1.754,s),Un(e,r,t*(2.97+a)/2,o,2.97-a,s,3.54)}for(let e of _n[t])o(a,e),o(e,e+8,1.58),a=e+8,Rn(0,e+4,3.23,8.1);o(a,101.25);for(let a of[-1,1]){Un(e,i,a*3.61,0,1.28,202.5,2.32);for(let t=0;t<16;t++){let i=a*(101.25+(t+.5)*.375),o=4.25-gn(i);U(e,n,0,-.892,i,o*2,1.754,.375),Un(e,r,0,i,o*2,.375,3.54)}for(let t of[-1,1]){for(let n of[.18,.65,1.21])G(e,wr,t*3.9,n,a*101.2,t*2.08,n,a*107.23,.033,10);for(let n=0;n<=36;n++)G(e,wr,t*(3.9-1.82*n/36),.03,a*(101.2+n/6),t*(3.9-1.82*n/36),1.23,a*(101.2+n/6),n%9?.012:.04)}for(let n of[-41.25,-28,-11.97,3.8,18.01,38.4,49]){let r=bn(t,n,.007)?1.62:1.055,i=2.965;U(e,Dr,a*(i+r)/2,8e-4,n,i-r,.001,.013)}U(e,Er,a*3.58,.001,0,.052,.002,202.5),U(e,K(9735035),a*4.127,.003,0,.077,.005,202.5),U(e,wr,a*4.22,.002,0,.047,.005,202.5);for(let t=-101;t<101;t++){for(let n of[-.017,.017])U(e,wr,a*3.58+n,.003,t+.5,.009,.007,.998);for(let n=0;n<16;n++)U(e,Dr,a*3.58,.004,t+n/16,.046,.006,.01)}}kr(e,t),Ar(e),jr(e),Mr(e,t)}function Pr(e,t,n,r,i,a=!1){let o=i.map(e=>new N(...e)),s=o.length,c=[];for(let e=0;e<s;e++){let t=o[e],n=t.clone().sub(o[(e+s-1)%s]),r=o[(e+1)%s].clone().sub(t);if(!a&&(e===0||e===s-1)){c.push({p:t,t:(e===0?r:n).normalize()});continue}let i=n.angleTo(r),l=Math.tan(i/2),u=Math.min(.09*l,.45*n.length(),.45*r.length()),d=n.normalize().clone().cross(r.normalize()).normalize(),f=n.clone().cross(d).multiplyScalar(u/l),p=t.clone().addScaledVector(n,-u).sub(f),m=Math.ceil(i/(Math.PI/12));for(let e=0;e<=m;e++){let t=i*e/m;c.push({p:f.clone().applyAxisAngle(d,t).add(p),t:n.clone().applyAxisAngle(d,t)})}}let l=[],u=[],d=[],f=Math.abs(c[0].t.x)<.9?new N(1,0,0):new N(0,1,0);for(let[e,{p:t,t:n}]of c.entries()){let i=n.clone().cross(f).normalize();f.crossVectors(i,n);for(let n=0;n<12;n++){let o=n*2*Math.PI/12,s=f.clone().multiplyScalar(Math.cos(o)).addScaledVector(i,Math.sin(o));if(l.push(...s.clone().multiplyScalar(r).add(t).toArray()),u.push(...s.toArray()),!a&&e===c.length-1)continue;let p=(n+1)%12,m=e*12,h=(e+1)%c.length*12;d.push(m+n,m+p,h+n,m+p,h+p,h+n)}}if(!a)for(let e of[0,c.length-1]){let{p:t,t:n}=c[e],r=l.length/3;l.push(...t.toArray()),u.push(...n.clone().multiplyScalar(e?1:-1).toArray());for(let t=0;t<12;t++){let n=e*12+t,i=e*12+(t+1)%12;d.push(r,e?n:i,e?i:n)}}let p=new Oe;p.setAttribute(`position`,new g(l,3)),p.setAttribute(`normal`,new g(u,3)),p.setIndex(d);let m=new P(p,t);m.name=`rail:`+n,e.add(m)}var Fr=K(0x9eaaa9,.25,.79),Ir=K(8091763),Lr=K(0xdddcd2),Rr=K(2500134),zr=K(0xe7ae23),Br=K(0xf5fff5,.3,0,6);function Vr(e,t){let n=q(512,768,e=>{X(e,`#757571`,0,0,512,768);for(let t=0;t<8;t++)for(let n=0;n<16;n++)X(e,n===7?`#af552f`:`#dcd9cd`,64*t,48*n,62,46)},.15),r=q(1024,240,e=>{X(e,`#ffd141`,0,0,1024,240),Z(e,`↓ 出口`,221,94,126),Z(e,`Exit`,235,188,47),Z(e,`大井町線`,735,88,92),Z(e,`Ōimachi Line`,735,178,48)},.42);for(let i of _n[t]){let a=Q(e,0,0,i),o=U(a,Ir,0,-1.9,4,3.14,3.76,7.98);o.visible=!1,o.name=`check:well`;let s=t?-1:1,c=Q(a,0,0,0);c.name=`landing`;for(let e=0;e<21;e++){let t=-.17*(e+1),n=(e+.5)*.28;U(a,Ir,0,t-.095,n,3,.19,.282);for(let[e,r]of[[-.116,Fr],[-.078,zr],[-.04,Rr]])U(a,r,0,t+.003,n+e,3,.007,.032);U(a,Rr,0,t-.024,n+.141,3,.014,.006)}U(c,Ir,0,-3.67,6.905,3,.2,2.05),U(c,n,0,-1.8,8,3.24,3.6,.14);for(let e=0;e<11;e++)U(c,zr,s*(e*.27-1.35),-3.564,6.81,.257,.014,.28);for(let e=0;e<11;e++)U(c,Rr,e*.281-1.41,-3.569,6.19,.26,.004,.01);U(c,Lr,1.56*s,-.886,6.93,.12,1.772,2),U(c,Ir,s*4.59,-3.67,6.905,6.18,.2,2.05),U(c,Lr,s*4.59,-1.8,6.93,6.18,.056,2),U(c,Lr,s*7.62,-2.699,6.93,.12,1.742,2);for(let e of[1.87,3.6,5.8])U(c,Fr,s*e,-1.851,6.93,.24,.05,1.6).name=`stair:fixture`,U(c,Br,s*e,-1.89,6.93,.195,.034,1.53).name=`stair:lamp`;for(let e of[-1,1]){let t=e===s,r=t?5.93:7.93;U(a,n,1.56*e,-1.8,r/2,.12,3.6,r),U(a,Lr,1.56*e,.5,3.94,.12,1,7.88);for(let t=0;t<12;t++)U(a,Fr,1.625*e,.5,(t+.5)*.666,.011,.95,.023);let i=t?5.93:7.93,o=i+(t?.17:-.17);U(c,n,s*4.65,-2.699,i+(t?-.05:.05),6.06,1.742,.1),Pr(a,Fr,`wall`+e,.037,[[e*1.524,.893,.061],[e*1.39,.893,.061],[e*1.39,-2.64,5.88],[e*1.39,-2.64,o],[s*7.58,-2.64,o]]);for(let t=0;t<7;t++){let n=.37+.867*t,r=.93-n*3.57/5.88;G(a,Fr,e*1.39,r,n,e*1.52,r-.16,n,.02)}t||G(c,Fr,e*1.39,-2.64,6.84,e*1.52,-2.8,6.84,.02);for(let e=t?1.9:-1.04;e<7.5;e+=1.31)G(c,Fr,e*s,-2.64,o,e*s,-2.745,i+(t?-.018:.018),.018);G(a,Fr,e*.72,2.84,-.31,e*.72,4,-.31,.022)}U(a,Lr,0,.5,7.94,3.24,1,.12),Pr(a,Fr,`cap`,.045,[[-1.56,1,.012],[-1.56,1,7.94],[1.56,1,7.94],[1.56,1,.012]]),Pr(a,Fr,`centre`,.034,[[0,.93,-.24],[0,.93,0],[0,-2.64,5.88],[0,-2.64,6.09],[0,-2.88,6.09],[0,-2.88,5.88],[0,.69,0],[0,.69,-.24]],!0);for(let e=0;e<=20;e+=4){let t=(e+.5)*.28,n=-.17*(e+1);G(a,Fr,0,n+.013,t,0,n+1.015,t,.028,12),G(a,Fr,0,n-.002,t,0,n+.026,t,.071,12)}U(a,Rr,0,2.66,-.31,2.17,.54,.144),dr(a,r,0,2.66,-.385,2.08,.48,Math.PI),dr(a,r,0,2.66,-.235,2.08,.48);let l=q(768,160,e=>{X(e,`#202327`,0,0,768,160),Z(e,s>0?`←　のりかえ`:`のりかえ　→`,384,80,97,`#ffcf23`)},.63);U(c,Rr,0,-1.7,7.918,2.1,.44,.028),dr(c,l,0,-1.7,7.902,2.08,.42,Math.PI),U(c,Fr,0,-.55,7.895,2.23,.12,.076).name=`stair:fixture`,U(c,Br,0,-.55,7.811,2.17,.08,.1).name=`stair:lamp`}for(let r of yn[t]){Rn(0,r,2.32,2.49);let t=Q(e,0,0,r,xn(r)<0?Math.PI:0);t.name=`check:lift`,U(t,n,0,1.46,0,2.23,2.92,2.4),U(t,Fr,0,2.95,0,2.31,.13,2.48),U(t,Rr,0,1.14,1.211,1.59,2.28,.051);for(let e of[-1,1])U(t,Fr,.376*e,1.085,1.24,.74,2.17,.026);U(t,Fr,.92,1.21,1.215,.128,.61,.047),G(t,Br,.92,1.15,1.23,.92,1.15,1.254,.039,14),dr(t,q(768,144,e=>{X(e,`#272626`,0,0,768,144),Z(e,`↕　エレベーター　 Lift`,384,76,62,`#fff`)}),0,2.59,1.212,1.94,.36)}for(let n of t?[-80,-56,0,48,88]:[-88,-48,0,48,80]){let r=n+.61;Rn(0,r,.58,.6);let i=Q(e,0,0,r,Math.PI/2);i.name=`check:extinguisher`,W(i,Lr,0,.72,0,.46,1.44,.47,.026);for(let e of[-1,1]){U(i,Fr,.234*e,1.06,0,.027,.55,.42);for(let t=0;t<5;t++)U(i,Rr,.25*e,.875+t*.041,0,.009,.012,.28)}W(i,K(0xb52e24),0,.45,.243,.34,.65,.041,.012),dr(i,q(256,96,e=>{X(e,`#c3322b`,0,0,256,96),Z(e,`消火器`,128,48,58,`#fff`)}),0,.62,.269,.31,.12).name=`extinguisher-face`;let a=Q(e,0,0,n+.54),o=t?-2:2;G(a,Fr,o,3.02,0,o,3.86,0,.036),U(a,Lr,o,3.02,0,.19,.18,.42,-.25),G(a,Rr,o,3.07,.19,o,3.09,.24,.071,12),G(a,Lr,-o,3.35,0,-o,3.73,0,.122,14),G(a,Rr,-o,3.34,0,-o,3.355,0,.103,14)}}var Hr=K(0xa9aeab,.41,.65),Ur=K(4803918,.49,.46),Wr=K(1646110,.47),Gr=K(0xe0ddd2,.44,.28),Kr=`#c71a38`;function qr(e,t,n,r,i){X(e,Kr,n-i/2,r-i/2,i,i,.21*i),e.strokeStyle=Y,e.lineWidth=i*.022,e.beginPath(),e.roundRect(n-i*.47,r-i*.47,i*.94,i*.94,i*.18),e.stroke(),Z(e,`TY`,n,r-.194*i,i*.309,Y),Z(e,t,n,r+.191*i,i*.428,Y)}function Jr(e,t){let n=q(1920,608,n=>{let r=n.createLinearGradient(0,0,0,608);r.addColorStop(0,`#191c20`),r.addColorStop(.42,`#302f30`),r.addColorStop(1,`#202326`),n.fillStyle=r,n.fillRect(0,0,1920,608),Z(n,`自由が丘`,960,135,162,Y),Z(n,`Jiyūgaoka`,816,264,66,Y,500),Z(n,`自由丘   지유가오카`,1139,270,40,Y,500),X(n,Y,0,320,1920,4),X(n,Kr,0,327,1920,65),qr(n,`07`,960,363,158),Z(n,`じゆうがおか`,960,525,79,Y);for(let r of[!1,!0]){let i=r===e,a=i?222:1698;if(Z(n,r?`田園調布`:`都立大学`,a,481,65,Y),Z(n,r?`Den-en-chōfu`:`Toritsu-daigaku`,a,557,39,Y,500),r===t)continue;qr(n,r?`08`:`06`,a,362,135);let o=i?501:1419;n.save(),n.translate(o,515),n.scale(i?-1:1,1),n.fillStyle=Y,n.beginPath(),n.moveTo(-55,-9),n.lineTo(15,-9),n.lineTo(15,-29),n.lineTo(60,0),n.lineTo(15,29),n.lineTo(15,9),n.lineTo(-55,9),n.fill(),n.restore()}for(let e=0;e<14;e++)X(n,`#05060809`,e,e,1920-e*2,1)},.56);return n.userData.finish=`enamel`,n}function Yr(e){return q(1536,430,t=>{X(t,`#25272a`,0,0,1536,430),X(t,Kr,0,382,1536,48),X(t,`#bcbab5`,325,42,3,294),Z(t,String(e),164,209,322,Y),Z(t,`東横線   Tōyoko Line`,807,72,58,Y),Z(t,e<5?`横浜・元町・中華街方面`:`渋谷・池袋方面`,925,197,101,Y),Z(t,e<5?`for Yokohama, Motomachi-Chūkagai`:`for Shibuya, Ikebukuro`,928,316,49,Y,500)},.68)}function Xr(e,t,n,r,i,a,o=a,{casing:s=Ur,y:c=2.42,yaw:l=0,roof:u=4.03}={}){let d=Q(e,t,c+i/2,n,l),f=e=>u+.051*Math.abs(t+e*Math.cos(l))-d.position.y;W(d,s,0,0,0,r,i,.17,.015).name=`check:sign`;for(let e of[-1,1]){let t=e*r*.35,n=f(t);G(d,Hr,t,i/2,0,t,n,0,.017),G(d,Ur,t,i/2,0,t,i/2+.074,0,.03),U(d,s,t,n-.046,0,.17,.096,.21),U(d,Wr,0,0,e*.087,r-.043,i-.044,.008);let c=e===1?a:o;c.setValues(Pn),dr(d,c,0,0,e*.092,r-.063,i-.062,e===1?0:Math.PI);for(let t of[-1,1])for(let n of[-1,1]){let a=t*(r/2-.016),o=n*(i/2-.016);G(d,Hr,a,o,e*.082,a,o,e*.089,.005)}for(let t=0;t<5;t++)U(d,Wr,e*(r/2+.001),t*.021-i*.33,0,.003,.008,.103)}let p=f(r*.35);G(d,Wr,r*.35-.032,i/2,0,r*.35-.032,p,0,.008)}function Zr(e,t,n){let r=Q(e,0,2.78,t);r.name=`check:clock`,G(r,Hr,0,.24,0,0,1.21,0,.023),G(r,Ur,0,0,-.104,0,0,.104,.284,48);for(let e of[-1,1]){G(r,Gr,0,0,e*.092,0,0,e*.123,.27,48);let t=Q(r,0,0,e*.124,e>0?0:Math.PI);dr(t,n,0,0,0,.52,.52);for(let[e,n,r]of[[2.4/12,.152,.011],[.4,.218,.008],[46/60,.23,.003]])G(t,r<.005?K(0xee512a):Wr,0,0,.008,n*Math.sin(e*2*Math.PI),n*Math.cos(e*2*Math.PI),.008,r);G(t,Wr,0,0,.003,0,0,.024,.018)}}function Qr(e,t){let n=q(192,1024,e=>{X(e,Y,0,0,192,1024),X(e,Kr,0,0,192,84),qr(e,`07`,96,189,153),[...`じゆうがおか`].forEach((t,n)=>Z(e,t,96,334+99*n,94)),X(e,`#343536`,0,901,192,123),Z(e,`自由が丘`,96,941,47,Y),Z(e,`Jiyūgaoka`,96,992,35,Y)},.08),r=q(400,257,e=>{X(e,Y,0,0,400,257),X(e,`#d4060b`,8,8,384,156),Z(e,`ＳＴＯＰ`,200,86,85,Y),Z(e,`非常停止ボタン`,200,197,45),Z(e,`EMERGENCY STOP BUTTON`,200,237,23)});for(let i=-12;i<=12;i++)if(!Cn(t,i*8))for(let t of[-1,1]){let a=Q(e,.201*t,0,i*8,Math.PI*.5*t);i%3!=0||t<0?(U(a,Ur,0,1.745,0,.218,1.141,.032),dr(a,n,0,1.745,.017,.211,1.127)):(U(a,Hr,0,2.12,.025,.027,1.94,.039),W(a,K(0xd35013),0,1.29,.09,.247,.377,.21,.015),U(a,Wr,0,1.29,.192,.202,.285,.014),G(a,K(0xf1ba22),0,1.31,.195,0,1.31,.219,.084,24),G(a,K(0xdb1917,.25,.13,.27),0,1.31,.219,0,1.31,.253,.054,20),U(a,Hr,0,1.66,.042,.368,.248,.023),dr(a,r,0,1.66,.055,.36,.231))}}function $r(e,t){let n=q(512,512,e=>{e.beginPath(),e.arc(256,256,255,0,Math.PI*2),e.fillStyle=`#efeede`,e.fill(),e.translate(256,256);for(let t=0;t<60;t++)X(e,lr,-3,-250,t%5==0?11:5,t%5==0?35:10),e.rotate(Math.PI/30);for(let t=1;t<=12;t++)Z(e,String(t),175*Math.sin(t*Math.PI/6),-175*Math.cos(t*Math.PI/6),54);Z(e,`TOKYO`,0,-100,20)},.47);n.alphaTest=.5;let r=Jr(!1,!!t),i=Jr(!0,!!t);for(let n of t?[-90,-61,-26,-5,21,46,74,91]:[-93,-70,-45,-5.9,5.7,29,51,76,91])Xr(e,0,n,2.16,.714,r,i,{y:2.36,yaw:Math.PI/2,roof:3.96});for(let n of[-1,1]){let r=Yr((n>0?4:3)+2*t),i=K(1053720,.41,.23);for(let i of t?[-77,-46,-14,27,53,85]:[-86,-53,-36,1.16,25,45.7,69,88])Xr(e,n*1.84,i,1.97,.585,r);for(let r of ei[t])Xr(e,n*1.66,r,2.34,.7,i)}for(let r of ei[t])Zr(e,r,n);Qr(e,t)}var ei=[[-61,-9.3,11.37,58],[-57,-10,36,68]];function ti(e){let t=J(207),n=e.createLinearGradient(0,40,792,0);for(let e=0;e<=31;e++)n.addColorStop(e/31,e%7==0?`#ffffff1b`:`#2818050c`);e.fillStyle=n,e.fillRect(0,0,800,1100);for(let n=0;n<7e3;n++)X(e,n%3==0?`#ffffff35`:`#301a1018`,t()*790,t()*1100,t()*2+1,1)}function ni(e,t,n,r,i,a){Array.from(t).forEach((t,o)=>Z(e,t,n,r+o*i*1.12,i,a,700,ur))}function ri(){return q(800,1100,e=>{X(e,Y,0,0,800,1100),X(e,lr,0,0,800,136),Z(e,`東横線   ・   大井町線`,400,54,54,Y),Z(e,`TOYOKO LINE    /    OIMACHI LINE`,400,108,25,Y);let t=`#ce2242`;X(e,t,311,175,21,847),X(e,`#f09326`,75,541,660,20);for(let[t,n]of[`渋谷`,`中目黒`,`学芸大学`,`都立大学`,`自由が丘`,`田園調布`,`多摩川`,`武蔵小杉`,`横浜`,`元町・中華街`].entries()){let r=195+89*t;X(e,lr,304,r-17,35,35,16),X(e,Y,308,r-13,27,27,13),t===4?(X(e,lr,211,r-31,221,64,6),Z(e,n,322,r,38,Y)):Z(e,n,495,r,32)}Z(e,`大井町`,139,502,29),Z(e,`二子玉川`,645,502,29),Z(e,`現在地  TY 07`,311,607,23,t),Z(e,`主要駅のみ表示`,653,1054,22),ti(e)},.09)}function ii(e,t,n,r,i){e.beginPath(),e.fillStyle=i,e.arc(t,n,r,0,Math.PI*2),e.fill()}function ai(e,t,n,...r){e.beginPath(),e.strokeStyle=t,e.lineWidth=n,e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()}function oi(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(r),e.scale(i,i);let o=J(603),s=e=>174*e*e;for(let t=0;t<32;t++){let n=t/32,r=-642*n,i=s(n);if(ai(e,a,6-4*n,i,r,s((t+1)/32),r-21),!(t<3))for(let t of[-1,1]){e.save(),e.translate(i,r),e.rotate(Math.atan(.54*n)),e.scale(t,1);let s=139*(1-n)**.65*(.89+.2*o());e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.31*s,-23,s*.43,-27,s,-s*.7-15),e.bezierCurveTo(s*.61,-s*.13-5,s*.58,-12,0,0),e.fill();for(let t=1;t<s/7;t++){let n=t*6.3;ai(e,a,2.3,n,-n*.58,n+5,-n*.58-10)}e.restore()}}e.restore()}function si(e){let t=`#144b40`,n=`#f1efdc`;X(e,n,0,0,800,1100),ii(e,517,451,207,`#e5c066`),oi(e,372,949,-.64,.88,`#7e975a`),oi(e,360,991,.18,1.18,t),oi(e,421,926,.81,.78,`#406954`),X(e,n,0,905,800,195),ni(e,`日々の庭`,107,100,81,t),Z(e,`自由が丘植物展`,533,90,49,t,500,ur),Z(e,`A   G A R D E N   I N   T H E   C I T Y`,525,155,21,t,500),ii(e,109,461,23,`#dd532f`),X(e,t,48,929,704,3),Z(e,`6.06 — 6.28`,226,1002,61,t,500,`Georgia`),Z(e,`自由が丘　温室ギャラリー`,591,994,26,t),Z(e,`2026     /     11:00 – 18:00`,583,1039,22,t)}function ci(e){let t=`#f8ead3`,n=`#532919`,r=`#b95638`;X(e,t,0,0,800,1100),X(e,r,53,49,694,800,340),e.strokeStyle=t,e.lineWidth=33,e.beginPath(),e.arc(582,471,86,-1.89,1.45),e.stroke(),ii(e,373,432,190,t),X(e,r,175,207,412,211),X(e,t,183,405,380,44,13),X(e,n,283,641,189,15,7),X(e,t,122,664,544,12,6);for(let n=0;n<3;n++){let r=333+49*n;e.beginPath(),e.moveTo(r,365),e.bezierCurveTo(r+74,301,r-47,268,r+17,199),e.strokeStyle=t,e.lineWidth=7,e.stroke()}Z(e,`雨　音　珈　琲`,400,944,74,n,500,ur),Z(e,`A M A O T O      /      J I Y U G A O K A`,400,1034,25,n)}function li(e){X(e,`#132743`,0,0,800,1100);let t=[`#a8c8d0`,`#74a0b5`,`#366484`,`#163959`];X(e,t[0],62,84,676,700);let n=J(40);e.save(),e.beginPath(),e.rect(62,84,676,700),e.clip();for(let r=1;r<4;r++)for(let i=28;i<758;){let a=42+n()*87,o=232+r*116-126*n();X(e,t[r],i,o,a,800);for(let s=0;s<4;s++)for(let c=0;c<6;c++)n()<.34&&X(e,t[r-1],i+a*s/5+5,o+c*35+18,a/9,18);i+=a}for(let t=0;t<7;t++)ai(e,`#183052`,t<3?4:2,28,75+t*51,742,554+t*15);for(let t=0;t<540;t++)ii(e,n()*800,n()*790,1+n()**5*8,`#f5f9ff44`);e.restore(),Z(e,`窓 の あ と`,340,893,90,Y,500,ur),Z(e,`写真展    /    雨の記憶と街の輪郭`,318,1005,32,Y),Z(e,`06`,655,904,104,`#8daabc`,400,`Georgia`)}function ui(e){let t=`#a4472d`;X(e,`#ece4d1`,0,0,800,1100),Z(e,`器　と　布`,400,160,112,t,400,ur);for(let[n,r,i,a,o]of[[190,704,189,241,t],[406,638,225,410,`#284e50`],[614,715,134,180,`#bb9540`]]){X(e,o,n-i/2,r-a/2,i,a,i*.41),X(e,o,n-i*.25,r-a*.75,i*.5,a*.42,9);for(let t=1;t<8;t++)X(e,`#faf4dd8a`,n-i*.431,r-52+14*t,i*.862,3)}Z(e,`生活道具店　　ひ と え`,402,949,45,lr,500,ur),Z(e,`H I T O E    01     /     TABLEWARE  &  LINEN`,400,1029,23,t)}function di(e){let t=`#17222b`,n=`#da5b2e`;X(e,`#e9e8e4`,0,0,800,1100);for(let r=0;r<8;r++)e.strokeStyle=r===3?n:t,e.lineWidth=5,e.strokeRect(57+r*39,84+r*28,410,390);X(e,n,65,738,70,70,35),Z(e,`路地と余白`,440,787,86,t),Z(e,`小さな建築のデザイン展`,397,906,45,t,500),Z(e,`J I Y U G A O K A    /    OPEN  STUDIOS    2026`,394,1031,23,t)}function fi(e){X(e,`#f7ecd6`,0,0,800,1100);for(let t=-1;t<6;t++)for(let n=0;n<4;n++){let r=t*155+79+n%2*56,i=96+n*151;ii(e,r,i,66,[`#236a67`,`#db673e`,`#e3ac43`][(t+n+3)%3]),X(e,`#f7ecd6`,r-7,i-4,14,67),X(e,`#f7ecd6`,r-31,i-4,62,9)}Z(e,`緑 道 の 市`,402,731,106,`#20504a`,600,ur),Z(e,`花と古本と、焼きたてのパン。`,398,858,39,lr,500),Z(e,`6 / 21   SUN     10:00 — 16:00`,397,976,48,`#c4563b`),Z(e,`自由が丘南口　商店街`,401,1049,27,lr)}var pi=[si,ci,li,ui,di,fi];async function mi(){return[...pi.map(e=>q(800,1100,t=>{e(t),ti(t)},.085)),ri()]}function hi(){return q(680,816,e=>{e.scale(.85,816/1100),ci(e)},.078)}function gi(){return q(400,410,e=>{X(e,`#f3f5e9`,0,0,400,410),X(e,`#226854`,10,10,380,390),Z(e,`リサイクル`,200,72,58,Y);for(let t=0;t<3;t++){e.save(),e.translate(200,205),e.rotate(2.094395*t),e.translate(0,-57),e.fillStyle=Y,e.beginPath();for(let[t,n]of[[-62,-14],[25,-14],[25,-34],[64,0],[25,34],[25,14],[-80,14]])e.lineTo(t,n);e.fill(),e.restore()}Z(e,`飲料容器専用`,200,349,48,Y)},.058)}var _i=K(0xe6e1ce,.37,.25),vi=K(0xb2b8b7,.28,.7),yi=K(5593432,.45,.56),bi=K(2040868,.4,.18),xi=K(2315333,.32,.28),Si=K(0xff9816,.28,.12,.34),Ci=K(0xfff9e7,.5,.08,1.21),wi=new T({color:0x9dc3c7,transparent:!0,depthWrite:!1,opacity:.079,roughness:.081,metalness:.26}),Ti=[[`汀`,`MIGIWA  /  WATER`,`#d9efe9`,`#146469`,0xc3e2de],[`雨緑`,`AME  /  TEA`,`#456e51`,`#f0efc8`,0x9eae57],[`青庭`,`SENCHA`,`#b1c789`,`#233c31`,9212483],[`雫`,`SHIZUKU  SODA`,`#476497`,`#ecf4eb`,0xe0f2f5],[`雨音`,`A M A O T O`,`#342728`,`#ebdbba`,3615783],[`白雨`,`MILK  TEA`,`#f3e9d8`,`#705149`,0xbe9067],[`杏`,`APRICOT`,`#e27248`,`#fff3d7`,0xfda65e],[`柚子`,`YUZU`,`#eacb5f`,`#294b39`,0xe4c534],[`深煎`,`DARK  ROAST`,`#914933`,`#f6d2b6`,5776920],[`木苺`,`BERRY`,`#ad3d58`,`#ffeae6`,9445687],[`凪`,`NAGI  /  SALT`,`#ede9dd`,`#265887`,0xb0d5e8],[`花露`,`JASMINE`,`#889490`,`#fbf2eb`,0xdeb056]];function Ei(e,t){let[n,r,i,a]=Ti[t];X(e,i,0,0,512,512),e.save(),e.globalAlpha=.73;for(let n of[71,441]){if(e.save(),e.translate(n,249),e.scale(n<100?1:-1,1),e.strokeStyle=a,e.fillStyle=a,e.lineWidth=6,[0,3,10].includes(t))for(let t=0;t<9;t++)e.beginPath(),e.moveTo(-80,135-t*29),e.bezierCurveTo(-12,95-t*29,63,180-t*29,116,135-t*29),e.stroke();else if([4,5,8].includes(t))for(let t=0;t<9;t++)X(e,a,-20+t*12,-159,3,259+Math.cos(t*.41)*68);else for(let n=-2;n<=2;n++)e.beginPath(),e.ellipse(47+17*Math.sin(n),n*63,39,t===9||t===6?37:16,-.49,0,Math.PI*2),e.fill();e.restore()}e.restore(),X(e,a,0,17,512,4),Z(e,r,256,71,31,a,600),Array.from(n).forEach((t,r)=>Z(e,t,256,248+117*(r-(n.length-1)/2),n.length===1?165:121,a,700,ur)),Z(e,(t===4||t===8?`185 g`:`500 ml`)+`   /   `+String(t+1).padStart(2,`0`),256,442,26,a),X(e,a,0,480,512,7);for(let t=0;t<20;t++)X(e,a,17+t*3,357,t%2+1,67)}function Di(){let e=q(2048,1536,e=>{for(let t=0;t<Ti.length;t++)e.save(),e.translate(t%4*512,Math.floor(t/4)*512),e.beginPath(),e.rect(0,0,512,512),e.clip(),Ei(e,t),e.restore()},.24);return e.roughness=.28,Ti.map(([,,,,t],n)=>{let r=new Me(.032,.032,.11,12,1,!0,-Math.PI),i=r.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setXY(e,(n%4+.004+i.getX(e)*.992)/4,(2-Math.floor(n/4)+.004+i.getY(e)*.992)/3);return{bottle:r,print:e,liquid:K(t,.145,.21,.45),can:n===4||n===8}})}function Oi(){return{prices:[!1,!0].map(e=>q(1550,51,t=>{X(t,e?`#bd1e16`:`#1177ce`,0,0,1550,51);for(let n=0;n<12;n++){let r=(n+.5)*1550/12;X(t,Y,r-53,15,106,34,5),Z(t,e?`あったか～い`:`つめた～い`,r,8,13,Y),Z(t,[`¥ 140`,`¥ 160`,`¥ 150`,`¥ 130`][n%4],r,33,30,lr,900)}},.48)),ic:q(288,381,e=>{X(e,lr,0,0,288,381),X(e,`#93dfcd`,18,21,252,89,6),Z(e,`ご利用できます`,144,52,29),Z(e,`¥ 0`,222,86,28),X(e,`#27a4d2`,26,133,236,159,30),Z(e,`IC`,144,196,92,Y),Z(e,`タッチしてください`,144,264,21,Y),Z(e,`交通系電子マネー`,144,335,23,Y)},.64),logo:q(731,105,e=>{X(e,`#f3efe2`,0,0,731,105);for(let t=0;t<3;t++)e.fillStyle=[`#2e604d`,`#589a83`,`#d09338`][t],e.beginPath(),e.ellipse(37+26*t,54,14,32,.59,0,Math.PI*2),e.fill();Z(e,`丘の飲料店`,311,55,61,`#173f38`,600,ur),Z(e,`OKA   /   03`,599,56,35,`#317162`)},.44),advert:q(850,300,e=>{X(e,`#173f38`,0,0,850,300);for(let t=0;t<9;t++)e.strokeStyle=`#81b9a5`,e.lineWidth=4,e.beginPath(),e.moveTo(-20,166+t*18),e.bezierCurveTo(263,111+t*17,483,333+t*7,885,61+t*20),e.stroke();e.beginPath(),e.arc(695,98,46,0,Math.PI*2),e.fillStyle=`#e3b65f`,e.fill(),Z(e,`汀`,108,90,106,Y,500,ur),Z(e,`水辺のひと息。`,388,81,52,Y,500,ur),Z(e,`M I G I W A    /    STILL WATER`,383,136,20,Y)}),info:q(412,400,e=>{X(e,Y,0,0,412,400),X(e,`#156287`,0,0,412,61),Z(e,`自動販売機  管理番号`,207,32,35,Y),Z(e,`J Y – 0 0 7 3`,206,113,53),Z(e,`商品が出ない場合・おつりの不足`,206,181,23),Z(e,`金額と商品名をお知らせください`,206,221,23),X(e,`#fbe53a`,16,260,380,66),Z(e,`駅係員にお申し出ください`,206,296,28),Z(e,`飲料サービスセンター`,206,362,31)}),stock:Di()}}function ki(e,t,n){U(e,Ci,0,1.36,.241,1.113,.88,.03),U(e,Ci,0,1.737,.345,1.105,.015,.155);for(let r=0;r<3;r++){let i=.953+r*.268,a=r===0&&n,o=a?K(0xff400e,.27,.12,1.75):K(3717375,.25,.1,1.8);U(e,_i,0,i-.026,.349,1.109,.065,.193),dr(e,t.prices[+a],0,i-.012,.447,1.1,.036),U(e,yi,0,i-.047,.445,1.102,.025,.012);for(let s=0;s<12;s++){let c=(s-5.5)*1.1/12,l=a?[4,8,5][s%3]:(s+r*3+ +!!n)%12,{bottle:u,print:d,liquid:f,can:p}=t.stock[l],m=new P(u,d);m.position.set(c,i+.079,.367),m.rotation.y=.085*Math.sin(31*s+r),e.add(m),G(e,p?vi:f,c,i+.006,.367,c,i+.025,.367,.031,12),G(e,p?vi:f,c,i+.133,.367,c,i+(p?.14:.168),.367,.031,12),p||(G(e,f,c,i+.167,.367,c,i+.18,.367,.023),G(e,l===1?xi:_i,c,i+.18,.367,c,i+.201,.367,.015)),G(e,vi,c,i-.047,.449,c,i-.047,.463,.011,10).scale.x*=2.42,G(e,o,c,i-.047,.463,c,i-.047,.466,.008,10).scale.x*=2.41}}U(e,wi,0,1.319,.433,1.105,.847,.002);for(let t of[-1,1])U(e,_i,.585*t,1.374,.359,.061,.973,.187),U(e,vi,.553*t,1.374,.445,.009,.964,.01)}function Ai(e,t,n,r,i){Rn(.28*r,n,.928,1.237);let a=Q(e,.28*r,0,n,r*Math.PI*.5);a.name=`check:drinks`;let o=i?_i:xi;W(a,o,0,.973,-.05,1.224,1.804,.643,.031),W(a,o,0,.481,.336,1.225,.819,.219,.019),U(a,yi,0,.892,.35,1.198,.009,.194),W(a,_i,0,1.793,.356,1.224,.139,.207,.013),dr(a,t.logo,0,1.794,.46,.895,.124);for(let e of[-1,1]){U(a,yi,0,.057,e*.284,1.225,.077,.136),U(a,bi,e*.606,.975,.255,.009,1.762,.024),G(a,vi,.505*e,.027,.36,.505*e,.127,.36,.021),U(a,bi,.49*e,.014,.1,.105,.027,.72),dr(a,t.logo,.613*e,1.498,-.049,.58,.092,e*Math.PI*.5),dr(a,t.info,.614*e,.609,.088,.18,.173,e*Math.PI*.5);for(let t=0;t<9;t++)U(a,yi,e*.6125,.153+t*.019,-.068,.002,.008,.357);for(let t=0;t<2;t++)U(a,vi,.614*e,.353+t*.994,.255,.017,.115,.037)}for(let e of[-1,1])W(a,xi,e*.589,1.308,.433,.042,.906,.051,.011),U(a,vi,e*.563,1.308,.447,.009,.902,.019);for(let e=0;e<7;e++)U(a,K(8412993,.53,.21),-.544+e*.09,.193,.465,.06,.09,.016);ki(a,t,i),W(a,vi,.352,.68,.455,.415,.356,.031,.013),W(a,bi,.266,.69,.495,.182,.261,.076,.019),dr(a,t.ic,.266,.692,.534,.155,.211),G(a,vi,.464,.762,.461,.464,.762,.502,.06,16),U(a,bi,.464,.761,.505,.009,.067,.007),G(a,Si,.465,.619,.479,.465,.619,.509,.029,12),W(a,Si,.487,.617,.516,.084,.021,.025,.007,0,0,-.34),U(a,bi,.339,.45,.459,.222,.061,.039),U(a,Si,.339,.451,.482,.175,.006,.008),W(a,vi,.353,.303,.455,.197,.129,.028,.009),U(a,bi,.353,.302,.474,.175,.106,.009),U(a,vi,.353,.325,.481,.163,.052,.009,-.18),G(a,yi,.553,.424,.438,.553,.424,.462,.016),U(a,bi,.553,.424,.463,.004,.019,.006),W(a,vi,-.223,.392,.461,.689,.223,.043,.016),W(a,bi,-.223,.392,.482,.641,.192,.026,.009),U(a,yi,-.223,.421,.497,.612,.121,.014,-.11),U(a,vi,-.223,.337,.495,.619,.014,.036),U(a,Ci,-.223,.472,.507,.556,.006,.006),dr(a,t.advert,-.219,.687,.447,.653,.227);for(let e=0;e<6;e++)U(a,yi,-.079,.128+e*.019,.447,.918,.006,.004);for(let e=0;e<12;e++)U(a,o,-.546+e*.083,.167,.45,.008,.122,.005);U(a,yi,0,.94,-.376,1.135,1.652,.014),U(a,o,0,.94,-.384,1.106,1.634,.016);for(let e=0;e<10;e++)U(a,yi,0,.233+e*.02,-.394,.68,.009,.005);G(a,bi,-.5,.049,-.411,-.5,.45,-.39,.019),G(a,bi,-.5,.049,-.411,.59,.033,-.415,.019)}function ji(e,t,n){Rn(.258*n,t,.577,.655);let r=Q(e,.258*n,0,t,n*Math.PI/2);r.name=`check:bin`,W(r,xi,0,.552,0,.65,1.043,.554,.028),W(r,bi,0,.58,.275,.605,.968,.023,.011),U(r,yi,0,.376,.298,.567,.512,.018),U(r,bi,0,.041,0,.629,.082,.486),U(r,vi,0,.651,.313,.58,.015,.012);let i=q(620,107,e=>{X(e,Y,0,0,620,107),X(e,`#294142`,0,0,310,34),X(e,`#427862`,310,0,310,34),Z(e,`CANS / BOTTLES`,156,18,25,Y),Z(e,`PET BOTTLES`,465,18,25,Y),Z(e,`あきカン・びん`,156,75,34),Z(e,`ペットボトル`,465,75,34)});for(let e=0;e<9;e++)U(r,K(0xa48762,.59,.06),-.237+e*.059,.376,.313,.047,.46,.01);dr(r,i,0,.744,.288,.57,.098),dr(r,gi(),-.326,.711,.03,.241,.248,-Math.PI*.5);for(let e of[-.326,.326]){U(r,bi,e,.153,0,.004,.006,.496),U(r,bi,e,.99,0,.004,.007,.496);for(let t=-1;t<=1;t++)U(r,bi,e,.231+t*.022,0,.004,.007,.28)}for(let e of[-1,1])G(r,vi,.141*e,.909,.285,.141*e,.909,.306,.099,24),G(r,K(461066),.141*e,.909,.305,.141*e,.909,.312,.081,24),G(r,vi,.256*e,.598,.307,.256*e,.598,.316,.011)}function Mi(e,t){let n=Oi();for(let r of t?[-70,-18.3,19.1,77]:[-58.4,66.54]){let t=r>0?1:-1;Ai(e,n,r,t,r<0),ji(e,r+1.1,t)}t||(Ai(e,n,4.55,1,!1),dr(e,hi(),.24,1.43,5.166,.568,.681),ji(e,3.49,1),Ai(e,n,-14.62,-1,!0),ji(e,-13.56,-1))}var Ni=new WeakSet;function Pi(){return new Promise(e=>setTimeout(e,0))}async function Fi(e,t){let n=new Set;t.traverse(e=>{if(!(e instanceof P))return;let t=e.material.map;(t instanceof xe||t instanceof me)&&n.add(t)});let r=0;for(let t of n){if(Ni.has(t))continue;Ni.add(t),e.initTexture(t);let n=t.image,i=n?.width??t.mipmaps?.[0]?.width??0,a=n?.height??t.mipmaps?.[0]?.height??0;r+=i*a,r>=4194304&&(r=0,await Pi())}await Ii(e)}async function Ii(e){let t=e.backend;t.device?.queue&&await t.device.queue.onSubmittedWorkDone()}var Li=K(0x989c9a,.34,.72),Ri=K(5725017,.55,.53),zi=K(0xb8b6a9,.52,.31),Bi=K(2631976,.6,.12),Vi=K(4482133,.34,.055),Hi=K(7898996,.35,.05),Ui=K(0xbfa877,.4,.055);function Wi(e,t,n,r){e.position.x===0&&Rn(0,t,.55,1.997);let i=Q(e,0,0,t,Math.PI/2);i.name=`check:display`,U(i,Ri,0,1.434,0,1.978,1.462,.125),W(i,Li,0,2.167,0,2.023,.063,.192,.011),U(i,Ri,0,.688,0,1.976,.039,.156);for(let e of[-1,1]){let t=.941*e;U(i,Li,t,1.076,0,.069,2.152,.16),U(i,Ri,t,.023,0,.139,.045,.505),U(i,Li,t,.108,0,.084,.143,.197);for(let e of[-1,1])G(i,Li,t,.045,.19*e,t,.063,.19*e,.019,6);let a=Q(i,0,1.436,.067*e,e===1?0:Math.PI);U(a,Bi,0,0,0,1.814,1.395,.024),U(a,zi,0,0,.012,1.793,1.366,.018),U(a,Li,0,0,.032,.024,1.371,.023),U(a,Li,0,-.661,.027,1.82,.033,.031),U(a,Li,0,.661,.027,1.82,.033,.031);for(let t of[-1,1]){let i=(r+(e>0?0:2)+(t<0?0:1))%n.length,o=t*.449;dr(a,n[i],o,.006,.024,.856,1.205,0,0,.003*e*t);for(let e of[-1,1])G(a,Li,o+e*.375,.578,.024,o+e*.375,.578,.03,.009,6);U(a,Ri,o,.636,.043,.121,.018,.011)}}}function Gi(){let e=[[.337,.537],[.37,.552],[.427,.547],[.447,.514],[.451,.447],[.422,.244],[.43,.171],[.469,.13],[.525,.128],[.613,.105],[.729,.068],[.783,.052],[.799,.031],[.793,.008],[.77,.002],[.686,.024],[.568,.065],[.46,.082],[.411,.106],[.384,.179],[.39,.373],[.407,.478],[.387,.504],[.328,.508]],t=[-1,-.962,-.82,-.5,0,.5,.82,.962,1],n=[],r=[],i=[];for(let a=0;a<e.length;a++){let[o,s]=e[a],c=Math.min(1,Math.max(0,(o-.43)/.13));for(let l=0;l<t.length;l++){let u=t[l],d=u**2,f=(c*.057+(1-c)*.029)*d,p=Math.abs(u)===1?-.012:0,m=.239-.022*c-.015*(Math.max(.75,o)-.75)/.05;if(n.push(m*u,o+(f+p)*(1-c)-.028*d**4*c,s+(f+p)*c-.019*d**3*(1-c)),r.push(u*.5+.5,a/e.length),l===0)continue;let h=a*t.length+l-1,g=(a+1)%e.length*t.length+l-1;i.push(h,h+1,g,g,h+1,g+1)}}for(let o of[0,t.length-1]){let s=n.length/3,c=[];for(let i=0;i<e.length;i++){let e=(i*t.length+o)*3;n.push(n[e],n[e+1],n[e+2]),r.push(n[e+2],n[e+1]),c.push(new ke(n[e+1],n[e+2]))}for(let[e,t,n]of a.triangulateShape(c,[]))o===0?i.push(s+e,s+n,s+t):i.push(s+e,s+t,s+n)}let o=new Oe;return o.setAttribute(`position`,new g(n,3)),o.setAttribute(`uv`,new g(r,2)),o.setIndex(i),o.computeVertexNormals(),o}function Ki(e,t,n,r,i){let a=n*.53;e.position.x===0&&Rn(0,t,1.28,a+.11);let o=Q(e,0,0,t,Math.PI/2);o.name=`check:bench`;for(let e of[a*.382,-a*.382]){W(o,Ri,e,.052,0,.104,.098,.955,.024);for(let t of[-1,1])U(o,Bi,e,.016,t*.425,.126,.031,.169),G(o,Li,e,.086,t*.421,e,.112,t*.421,.015,6),U(o,Ri,e,.211,t*.232,.069,.322,.126,-.225*t);U(o,Ri,e,.302,0,.067,.072,.988)}for(let e of[-1,1]){let t=Q(o,0,0,e*.041,e<0?Math.PI:0);U(t,Ri,0,.34,.266,a+.047,.079,.193),U(t,Li,0,.342,.373,a+.038,.019,.025);for(let a=0;a<n;a++){let o=(a-(n-1)*.5)*.53,s=new P(r,a===0||a===n-1?i:(a+e)%2?Vi:Hi);s.position.set(o,0,0),t.add(s),W(t,Li,o,.4,.503,.362,.019,.019,.006),U(t,Ri,o,.386,.245,.285,.044,.199);for(let e of[-1,1])G(t,Li,o+.135*e,.68,.056,o+.135*e,.68,.108,.009)}for(let e=0;e<=n;e++){if(e!==0&&e!==n&&e%2==1)continue;let r=(e-n*.5)*.53;U(t,Ri,r,.403,.271,.039,.124,.138),G(t,Li,r,.401,.24,r,.608,.129,.019),G(t,Li,r,.421,.309,r,.614,.405,.019),W(t,Bi,r,.618,.266,.05,.045,.355,.02)}}}function qi(e,t){let n=Q(e,.378,.472,-4.558,Math.PI/2-.32);n.name=`garden-programme`,n.rotation.z=.065,U(n,K(0xe4ddbe,.89,0),0,0,0,.135,.006,.193),dr(n,t,0,.0034,0,.134,.19,0,-Math.PI/2),U(n,K(0xd59343),-.058,.0041,0,.003,.001,.19)}async function Ji(e,t){let n=await mi();await Pi();let r=Gi();for(let[i,a]of[e,t].entries()){let e=In.length,t=Q(a,0,0,0);t.name=i?`TY07-west`:`TY07-equipment`,Vr(a,i),$r(t,i),await Pi(),Mi(t,i);let o=i?[-84,-66,-51,-29,-12,4,26,44,69,84]:[-91,-76,-52,-44,-10.75,-4,27,44,60,76,92];for(let e of o)Ki(t,e,e%3?5:4,r,e<0?Ui:Hi);i||qi(t,n[0]),(i?[-77,-60,-46,-26,-3,22,37,52,74,90]:[-83,-68,-49.54,-37,-6.56,2.02,12.11,38,53,70,85]).forEach((e,r)=>Wi(t,e,n,[2,4,0,4,0,6,0,5,3,1,2][r])),Ln(e,a.position.x)}}function Yi(e,t,n,r,i,a=`#202528`){e.font=`bold `+n+`px Arial, "Yu Gothic", Meiryo, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a,e.fillText(t,r,i)}function Xi(e,t,n,r){let i=J(r),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,`rgba(48,34,16,0.38)`),a.addColorStop(.04,`rgba(70,57,19,.04)`),a.addColorStop(.64,`rgba(70,57,19,0)`),a.addColorStop(.94,`rgba(50,36,19,.12)`),a.addColorStop(1,`rgba(36,27,21,.45)`),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<280;r++){let r=i()*t,a=.5+i()**3*12,o=e.createLinearGradient(0,0,0,n*(.06+i()**2));o.addColorStop(0,`rgba(76,46,21,`+(.02+i()**2*.17)+`)`),o.addColorStop(1,`rgba(120,65,28,0)`),e.fillStyle=o,e.fillRect(r,0,a,n)}for(let r=0;r<8e3;r++)e.fillStyle=r%4?`#26170e22`:`#dad5bd24`,e.fillRect(i()*t,n*(1-i()**2),i()*1.8,i()*2);for(let r=0;r<80;r++){let a=i()*t,o=n*(1-i()**3);e.strokeStyle=r%3?`#150e0c29`:`#faf4da65`,e.lineWidth=i()*2,e.beginPath(),e.moveTo(a,o),e.lineTo(a+(i()-.5)*150,o+(i()-.5)*30),e.stroke()}}function Zi(){let e=q(768,576,e=>{e.fillStyle=`rgba(97,159,152,.105)`,e.fillRect(0,0,768,576),e.fillStyle=`#b7c7c6ce`;for(let t of[102,115,128])for(let n=0;n<768;n+=16)e.beginPath(),e.arc(n+8,t,t===115?3:1.5,0,2*Math.PI),e.fill();Yi(e,`TEMPERED   JIS   R3206    ●    12`,8,104,556,`#9daba9cf`),Xi(e,768,576,56)});e.transparent=!0,e.depthWrite=!1,e.side=2,e.forceSinglePass=!0,e.roughness=.17,e.metalness=.24;let t=q(2048,1920,e=>{for(let t=0;t<40;t++){let n=t%4*512,r=Math.floor(t/4)*192;e.save(),e.translate(n,r),e.fillStyle=`#332e29`,e.fillRect(0,0,512,192),e.fillStyle=`#f6f5ed`,e.fillRect(4,4,504,184),e.fillStyle=`#c9163b`,e.fillRect(4,4,504,12),Yi(e,String(1+Math.floor(t/4)),132,78,92),Yi(e,`号車`,46,191,103),Yi(e,String(t%4+1),124,329,96),Yi(e,`番ドア`,39,432,106),Yi(e,`Car No.`,24,184,153),Yi(e,`Door`,24,420,153),e.fillStyle=`#585955`,e.fillRect(255,29,2,142),e.restore()}}),n=q(768,200,e=>{e.fillStyle=`#eee9db`,e.fillRect(0,0,768,200),e.fillStyle=`#fac500`,e.fillRect(3,3,762,72),e.fillStyle=`#1f2426`,e.beginPath(),e.moveTo(94,14),e.lineTo(177,159),e.lineTo(11,159),e.fill(),Yi(e,`!`,100,94,112,`#ffce24`),Yi(e,`ホームドアにご注意ください`,41,470,41),Yi(e,`ドアから離れてお待ちください`,34,469,113),Yi(e,`Please stand clear of the platform doors.`,24,466,166),Xi(e,768,200,82)}),r=q(384,432,e=>{e.fillStyle=`#c22518`,e.fillRect(0,0,384,432),e.fillStyle=`#fffefa`,e.fillRect(7,7,370,321),e.fillStyle=`#1c1c1a`,e.fillRect(82,104,33,149),e.fillRect(116,143,42,77),e.fillRect(153,147,116,24);for(let t=0;t<4;t++)e.fillRect(118+t*20,170,15,49-t*3);e.strokeStyle=`#d12317`,e.lineWidth=24,e.beginPath(),e.arc(192,168,132,0,Math.PI*2),e.moveTo(92,75),e.lineTo(280,264),e.stroke(),Yi(e,`さわらないで`,49,192,367,`#fffcf5`),Yi(e,`Keep hands clear`,24,192,409,`#fffcf5`)}),i=[24,573,4612].map(e=>{let t=q(320,640,t=>{t.fillStyle=`#dbdcd5`,t.fillRect(0,0,320,640),t.fillStyle=`#c71741`,t.fillRect(0,62,320,52),t.fillStyle=`#9b1435`,t.fillRect(0,119,320,9),t.fillStyle=`#232426`,t.fillRect(19,510,65,31),Yi(t,`製造番号`,8,52,518,`#bdbdb1`),Yi(t,`FD-21-`+(7e3+e),8,52,530,`#bdbdb1`);for(let e=0;e<10;e++)t.fillStyle=`#a3a29a`,t.fillRect(168,481+e*9,120,5),t.fillStyle=`#35342e`,t.fillRect(170,482+e*9,116,2);Xi(t,320,640,e)});return t.roughness=.5,t.metalness=.18,t}),a=q(320,304,e=>{e.fillStyle=`#b61a12`,e.fillRect(0,0,320,304),Yi(e,`非 常 開 放`,40,160,43,`#fffaec`),Yi(e,`EMERGENCY`,24,160,272,`#fffaec`)}),o=q(768,384,e=>{let t=J(48792);e.fillStyle=`#c5c8c4`,e.fillRect(0,0,768,384);for(let n=0;n<5400;n++)e.fillStyle=n%3?`#eae5d831`:`#3830292a`,e.fillRect(t()*900-132,t()*384,15+t()*117,.65);Xi(e,768,384,17);for(let t of[33,735])for(let n of[35,349])e.fillStyle=`#3d3c37`,e.beginPath(),e.arc(t,n,10,0,Math.PI*2),e.fill(),e.fillStyle=`#bab9b2`,e.beginPath(),e.arc(t,n,8.4,0,Math.PI*2),e.fill(),e.fillStyle=`#342e27`,e.fillRect(t-6,n-1.5,12,3),e.fillRect(t-1.5,n-6,3,12)});return o.metalness=.73,o.roughness=.35,o.bumpMap=o.map,o.bumpScale=35e-5,{glass:e,boards:t,notice:n,red:r,panels:i,stop:a,brushed:o}}function Qi(e,t,n,r,i,a,o,s,c=4,l=10){let u=new v(a,o);if(s!==void 0){let e=u.attributes.uv;for(let t=0;t<e.count;t++){let n=(s%c+.003+e.getX(t)*.994)/c,r=(l-1-Math.floor(s/c)+.006+e.getY(t)*.988)/l;e.setXY(t,n,r)}}let d=new P(u,t);return d.position.set(n,r,i),e.add(d),d}var $i=K(0xc6cbc6,.32,.69),ea=K(0xd9dcd6,.21,.77),ta=K(9013633,.56,.56),na=K(2106146,.75),ra=K(3422262,.81),ia=K(0xc5123c,.48),aa=K(0xfab620,.47),oa=K(0xe6e6df,.47,.18),sa=K(0xa1fdb6,.18,.15,1.4);function ca(e,t,n){let r=t*.55;Qi(e,n.glass,r,.614,0,1.048,.815);for(let[t,n]of[[.171,.104],[1.05,.126]])W(e,$i,r,t,0,1.089,n,.069,.008),U(e,na,r,t>.5?.984:.226,.003,1.08,.014,.043),U(e,ea,r,t+n/2-.006,.035,1.076,.008,.004);U(e,ra,t*.009,.618,0,.017,.966,.054),U(e,na,t*.065,.604,0,.017,.762,.037),U(e,$i,t*.041,.611,0,.049,.819,.061),U(e,aa,t*.04,.611,.031,.036,.81,.003),U(e,na,t*1.079,.601,0,.025,.8,.069),U(e,ia,r,1.038,.0356,1.054,.049,.003),U(e,ia,r,.154,.035,1.048,.011,.003);for(let n of[0,1])for(let r of[-1,1])U(e,oa,t*(.124+n*.033),1.038+r*.01,.038,.01,.03,.002,0,0,t*r*.78);t===1&&Qi(e,n.red,.906,.775,.004,.106,.12)}function la(e,t,n,r){let i=t*1.39;U(e,ra,i,.026,0,.61,.05,.348),U(e,ta,i,.089,0,.555,.095,.29),W(e,oa,i,.646,0,.58,1.111,.307,.02),U(e,na,i,.654,.151,.534,1.064,.012),Qi(e,r.panels[(n+t+3)%3],i,.654,.159,.527,1.056),W(e,ta,i,1.209,0,.574,.038,.307,.009),W(e,$i,i,1.229,0,.582,.033,.315,.013),Qi(e,r.brushed,i,1.246,0,.555,.287).rotation.x=-Math.PI/2,t>0&&n%4!=0?Qi(e,r.notice,i,1.247,.008,.312,.081).rotation.x=-Math.PI/2:(U(e,na,i,1.248,.044,.202,.004,.049),U(e,ra,i,1.251,.044,.177,.003,.029),U(e,sa,i,1.253,.044,.118,.002,.013)),U(e,ra,t*1.096,.657,0,.017,1.067,.217),U(e,na,t*1.112,1.061,.073,.034,.244,.085),U(e,aa,t*1.12,.615,.146,.012,1.013,.016);for(let t of[-1,1]){for(let n of[.166,1.142]){let r=i+.229*t;G(e,ta,r,n,.159,r,n,.164,.009,6),U(e,na,r,n,.1645,.009,.0026,.001,0,0,t*.69)}G(e,$i,i+t*.172,.046,.156,i+t*.172,.062,.156,.018,6)}if(G(e,ta,i,.866,.159,i,.866,.174,.021,10),U(e,na,i,.866,.175,.006,.022,.002),U(e,na,i,1.196,.155,.243,.026,.012),U(e,sa,i,1.196,.162,.149,.012,.005),t===1){if(Qi(e,r.boards,i,1.047,.162,.313,.118,n),n%4==0){Qi(e,r.stop,i,.656,.162,.192,.184),G(e,na,i,.656,.163,i,.656,.164,.049,18),G(e,da,i,.656,.164,i,.656,.165,.035,20),Qi(e,ua,i,.656,.168,.128,.112);for(let t of[-1,1])U(e,ta,i+.066*t,.656,.165,.006,.122,.009),U(e,$i,i,.656+.059*t,.165,.134,.006,.009),G(e,ra,i+.055*t,.704,.168,i+.055*t,.704,.17,.004,6)}else Qi(e,r.notice,i,.693,.161,.359,.094)}else Qi(e,r.red,i,1.046,.161,.091,.102)}var ua=K(0xb7d8de,.23,.18).clone();ua.transparent=!0,ua.opacity=.29,ua.depthWrite=!1;var da=K(0xa3312c,.59);function fa(e,t,n){U(e,na,2.5,1.186,0,1.646,.045,.242),W(e,$i,2.5,1.213,0,1.636,.05,.258,.012),W(e,oa,2.5,1.061,0,1.637,.242,.217,.014),U(e,ia,2.5,1.037,.109,1.63,.086,.004),U(e,ia,2.5,.972,.109,1.63,.015,.004),U(e,ta,2.5,.925,0,1.64,.037,.151),U(e,ta,2.5,.105,0,1.64,.133,.182),U(e,oa,2.5,.195,0,1.64,.083,.2),U(e,ra,2.5,.57,0,1.637,.69,.168);for(let t of[-1,1]){let n=2.5+t*.408;W(e,oa,n,.57,.025,.81,.676,.16,.009),U(e,oa,n,.57,-.098,.81,.676,.024);for(let r of[.325,.803])G(e,$i,n+t*.382,r-.04,.11,n+t*.382,r+.04,.11,.011);U(e,na,n-t*.32,.62,.107,.043,.095,.009),U(e,$i,n-t*.32,.62,.115,.024,.064,.012)}U(e,ia,2.5,1.037,-.11,1.63,.086,.005),t%4==3&&Qi(e,n.notice,2.5,1.06,.117,.434,.113)}function pa(e){let t=Zi();for(let n of[1,-1])for(let r=0;r<40;r++){let i=new D;i.name=`gate:`+((n<0?3:4)+(e.position.x?2:0)),i.rotation.y=-n*Math.PI/2,i.position.set(n*3.9,0,(r-19.5)*5*n),e.add(i);for(let e of[-1,1]){let a=i.children.length;ca(i,e,t);for(let t of i.children.slice(a))t.userData.slide=e;la(i,e,n<0?r:39-r,t)}r<39?fa(i,r,t):ma(i,1),r===0&&ma(i,-1)}}function ma(e,t){for(let n=0;n<12;n++){let r=t*(1.77+n*.164);G(e,ta,r,.159,0,r,1.121,0,.013)}for(let n of[2.68,3.65])U(e,ta,t*n,.566,0,.077,1.132,.077),U(e,na,t*n,.022,0,.161,.044,.193);for(let n of[.159,1.121])G(e,$i,t*1.68,n,0,t*3.72,n,0,.034)}var ha=[3,4,5,6],ga=e=>e===3||e===6,_a=e=>e<5?-1:1,va=e=>e%2?-1:1,ya=e=>e<5?0:sn;function ba(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function xa(e){let t=Math.max(0,Math.abs(e)-128);return(e<0?-.22:.11)*(t<145?t*t/290:t-72.5)}function Sa(e){return-Math.max(0,Math.abs(e)-118)*(e<0?.011:.007)}function Ca(e,t){return(e<5?cn:sn-cn)+(ga(e)?_a(e)*2*cn*(1-ba((Math.abs(t)-106)/104)):0)+xa(t)}var wa=106,Ta=.5;function Ea(e,t){let n=new Float64Array(2049);n[0]=wa;for(let r=1;r<n.length;r++){let i=t*(wa+r*Ta),a=i-t*Ta;n[r]=n[r-1]+Math.hypot(Ta,Ca(e,i)-Ca(e,a),Sa(i)-Sa(a))}return n}var Da=ha.map(e=>[Ea(e,-1),Ea(e,1)]);function Oa(e,t){let n=Math.abs(t);if(n<=wa)return t;let r=Da[e-3][+(t>0)],i=0,a=r.length-1;for(;a-i>1;){let e=i+a>>1;r[e]<n?i=e:a=e}return Math.sign(t)*(wa+Ta*(i+(n-r[i])/(r[a]-r[i])))}var ka=K(6314834,.92,.015),Aa=K(7226155,.83,.31),ja=K(3155233,.75,.25),Ma=K(0xc8c5b8,.22,.86),Na=K(6510409,.49,.53),Pa=K(2170653,.83,.05),Fa=K(8486769,.73,.32),Ia=K(0xc89235,.61,.17);function La(){let e=Vn(`ballast`);return new T({map:e,normalMap:Vn(`ballast-normal`),normalScale:new ke(1.23,1.23),roughness:.92,aoMap:e,aoMapIntensity:.82})}function Ra(e,t,n,r,i,a,o,s){let c=J(s),l=new v(i,a,9,Math.ceil(a*1.6)),{position:u,uv:d}=l.attributes;for(let e=0;e<d.count;e++){let t=u.getX(e),a=u.getY(e),o=Math.min(0,i/2-.68-Math.abs(t));u.setZ(e,o*.3+(c()-.5)*.04),d.setXY(e,(n+t)/3,(a-r)/3)}l.computeVertexNormals();let f=new P(l,t);f.rotation.x=-Math.PI/2,f.position.set(n,o,r),e.add(f)}function za(e,t){for(let n of[-1,1]){let r=t+n*.5675;U(e,Na,r,-1.109,0,.069,.018,212),U(e,Ma,r,-1.099,0,.063,.004,212),U(e,Aa,r,-1.131,0,.064,.026,212),U(e,Aa,r,-1.194,0,.018,.104,212),U(e,ja,r,-1.247,0,.095,.019,212),U(e,Aa,r,-1.258,0,.144,.016,212);for(let t=-5;t<=5;t++){let n=12.5*t+4.5;U(e,Na,r,-1.194,n,.047,.079,.67);for(let t=-2;t<=2;t++)G(e,ja,r-.036,-1.19,n+t*.128,r+.036,-1.19,n+t*.128,.019,6)}}}function Ba(e,t){let n=[ka,K(7169623,.91,.04),K(5525575,.95,.02)],r=J(43299);for(let i=-170;i<170;i++){let a=(i+.5)*.625;if(U(e,n[Math.floor(r()*3)],t,-1.365,a,2.08,.16,.246,0,(r()-.5)*.019),!(Math.abs(a)>105))for(let n of[-1,1]){let r=t+n*.5675;U(e,ja,r,-1.274,a,.325,.024,.187);for(let t of[-1,1]){let n=r+t*.112;U(e,Na,n-.025*t,-1.236,a,.093,.023,.097,0,0,-.29*t),G(e,Aa,n,-1.244,a,n,-1.207,a,.024,6)}}}}function Va(e,t){let n=J(52642),r=[7103062,4801090,8946042],i=new be,a=i.attributes.position;for(let o of r){let r=i.clone(),s=[],c=[];for(let e=0;e<1820;e++){let e=t+(n()-.5)*2.86,r=(n()-.5)*207;if(Math.abs(r-Math.round(r/.625)*.625)>.21&&Math.abs(e-t)<1.06)continue;let i=n()*6.283,o=.017+n()*.037,l=.02+n()*.042,u=.014+n()*.035,d=(n()-.5)*.025,f=-1.372+n()*.022;for(let t=0;t<a.count;t++){let n=o*a.getX(t)+d*a.getY(t),p=l*a.getZ(t);s.push(e+n*Math.cos(i)-p*Math.sin(i),f+u*a.getY(t),r+p*Math.cos(i)+n*Math.sin(i)),c.push(n,p)}}r.setAttribute(`position`,new g(s,3)),r.setAttribute(`uv`,new g(c,2)),r.deleteAttribute(`normal`),r.computeVertexNormals(),e.add(new P(r,K(o,.91,.025)))}}function Ha(e,t){let n=7.58*t;U(e,ka,n,-1.382,0,.391,.32,212),U(e,Fa,n,-1.202,0,.397,.042,212);for(let t of[-.13,-.04,.037])G(e,Pa,n+t,-1.142,-106,n+t,-1.142,106,.04,7);for(let r=-25;r<=25;r++){let i=r*2.5;if(U(e,Na,n,-1.092,i,.354,.016,.038),U(e,ja,n,-1.179,i+.05,.391,.009,.018),r%3==0){let r=7.166*t;U(e,ka,r,-1.267,i,.314,.216,.516),U(e,Fa,r,-1.11,i,.274,.164,.429),U(e,Na,r,-1.028,i,.309,.031,.459),U(e,Ia,r,-1.009,i,.144,.009,.257);for(let t of[-1,1])G(e,Pa,r,-1.113,i+t*.191,n,-1.133,i+t*.854,.022)}}for(let n=-3;n<=3;n++){let r=cn*t,i=n*15+2;U(e,ja,r,-1.242,i,.51,.082,.451),U(e,Ia,r,-1.189,i,.483,.049,.414),U(e,Fa,r,-1.161,i,.202,.012,.158);for(let t of[-1,1])G(e,Pa,r+.123*t,-1.24,i,r+.267*t,-1.296,i+.416,.018)}}function Ua(e){let t=La();for(let n of[-1,1]){let r=cn*n,i=e.position.x+6.125*n,a=(t,r,i=.81)=>U(e,ka,6.125*n,-1.419-i/2,(t+r)/2,3.81,i,r-t),o=-106;for(let e of vn)e.part===`passage`&&i>e.x0&&i<e.x1&&(a(o,e.z0-.02),a(e.z0-.02,e.z1+.02,.33),o=e.z1+.02);a(o,106),Ra(e,t,6.125*n,0,3.81,212,-1.351,n+142),za(e,r),Ba(e,r),Va(e,r),Ha(e,n)}}function Wa(e){let t=La();for(let n of[-1,1])for(let r=106;r<468;){let i=r<210?2:r<302?4:10,a=n*(r+i/2),o=Sa(a),s=8.03+xa(a),c=(Ca(6,a)-Ca(3,a))/2+2.36,l=new D;e.add(l),l.position.set(s,o,a),l.rotation.set(-Math.atan((Sa(a+1)-Sa(a-1))/2),Math.atan((xa(a+1)-xa(a-1))/2),0,`YXZ`);let u=i/Math.cos(l.rotation.y);U(l,ka,0,-2.01,0,c*2+.44,1.08,u+.04),Ra(l,t,0,0,c*2+.3,u+.03,-1.357,r);for(let e of[-1,1]){let t=c*e;U(l,ka,t,-1.02,0,.28,1.02,u+.02),U(l,Fa,t-e*.46,-1.19,0,.58,.32,u+.025);for(let e of[.07,.52])G(l,Na,t,e,-u/2,t,e,u/2,.028);G(l,Na,t,-.55,0,t,.53,0,.035),r%12==0&&U(l,ka,e*(c-1.3),-5,0,1.8,6,1.65)}for(let e of[-1,1]){let t=Ca(4,a)-Ca(3,a);if(t<5.8)continue;let n=e*(2.215+t*.5),i=Math.atan((Ca(e<0?3:6,a+1)-Ca(e<0?3:6,a-1))*.25)-l.rotation.y*.5;for(let e of[-1,1]){let t=n+e*.79;U(l,Fa,t,-1.268,0,.38,.21,u+.01,0,i);for(let e=0;e<3;e++)G(l,Pa,t-.108+e*.1-i,-1.135,-1,t-.108+e*.1+i,-1.135,1,.041,7);U(l,Na,t,-1.086,0,.407,.031,.082)}for(let e of[-.5,.5])U(l,ka,n+e*i,-1.24,e,1.139,.271,.991,0,i);if((r===112||r===130)&&t>7){let t=n+e*1.58;U(l,ka,t,-1.22,0,1.276,.44,.917),U(l,Fa,t,-.462,0,1.098,1.11,.651),U(l,Ma,t,.106,0,1.167,.072,.731);for(let e of[-1,1]){U(l,ja,t,-.42,e*.329,.016,1.014,.016);for(let n=0;n<7;n++)U(l,Na,t+.23,-.39+n*.045,e*.333,.323,.022,.025);G(l,ja,t-.032,-.67,e*.389,t-.032,-.492,e*.389,.021)}}}for(let t of ha){if(ga(t)&&r>=210)continue;let s=new D;e.add(s);let c=Math.atan((Ca(t,a+i/2)-Ca(t,a-i/2))/i);s.position.set(Ca(t,a),o,a),s.rotation.set(l.rotation.x,c,0,`YXZ`);let u=i/Math.cos(c)+.007,d=Math.abs(Ca(3,a)-Ca(4,a));if(!ga(t)||d>2.2)for(let e=0;e<i*1.5;e++)U(s,ka,!ga(t)&&d<2.2?Math.sign(t-4.5)*d/2:0,-1.365,(e+.5)*u/(i*1.5)-u/2,2.09+(d<2.2?d:0),.16,.23);for(let e of[-1,1]){let n=e*.5675,i=ga(t)&&d<.25;U(s,Aa,n,-1.19,0,i?.018:.049,.151,u),U(s,Ma,n,i?-1.106:-1.108,0,i?.028:.068,.022,u),r<196&&r>182&&U(s,Na,n-e*.129,-1.139,0,.043,.101,u)}if(!ga(t)&&r===198&&(U(s,ja,0,-1.205,0,3.23,.08,.21),U(s,Fa,1.39,-1.098,0,.52,.33,.99)),r%2==0){let a=Ca(t,n*r),s=Ca(t,n*(r+i));for(let t of[4,5])G(e,Pa,a,Sa(n*r)+t,n*r,s,Sa(n*(r+i))+t,n*(r+i),.014,6);r%6==0&&G(e,Na,a,4+o,n*r,a,5+o,n*r,.01,5)}}if((r-106)%24==0||r>=302&&(r-302)%30==0){for(let e of[-1,1]){let t=e*c;G(l,Fa,t,-1.4,0,t,6.5,0,.139,12)}for(let e of[5.63,6.08])U(l,Na,0,e,0,c*2,.116,.23);for(let e=-Math.floor(c);e<c;e++)U(l,Fa,e+.43,5.85,0,.06,1.09,.09,0,0,e%2?1.12:-1.12);for(let e of ha){if(ga(e)&&r>=210)continue;let t=Ca(e,a)-s;G(l,Fa,t,4,0,t,5.56,0,.018);for(let e=0;e<6;e++)G(l,Ma,t,5.15+e*.068,0,t,5.18+e*.068,0,.084,10)}}r+=i}}var Ga=K(9013889,.65,.36),Ka=K(5854541,.72,.44),qa=K(8750718,.42,.64),Ja=K(8749431,.84,.05),Ya=K(3156003,.46,.53),Xa=K(2237473,.82,.14),Za=K(0xcac8ae,.29,.04),Qa=K(8078640,.88,.25),$a=K(2039839,.72,.29);function eo(e,t,n){for(let r of[5.62,6.21])if(U(e,Ka,0,r,t,16.12,.106,.292),n)for(let n of[-1,1])U(e,Ga,0,r,t+n*.132,16.12,.135,.034);for(let n=0;n<26;n++){let r=(n-12.5)*.61;U(e,qa,r,5.916,t,.058,.847,.22,0,0,n%2?.802:-.802),n%2==0&&U(e,Ga,r-.305,5.916,t,.069,.602,.252)}for(let r of[-1,1]){let i=8.03*r;G(e,Ja,i,-1.55,t,i,6.82,t,.147,12),U(e,Ja,i,-1.17,t,.438,.613,.484),U(e,Ka,i,5.924,t,.408,.723,.459),G(e,Ka,i,4.32,t,6.87*r,5.62,t,.054);for(let n of[5.15,6.52])G(e,qa,i,n,t,i,n+.062,t,.17,12);U(e,Ga,7.341*r,6.562,t,1.624,.108,.098),G(e,qa,i,5.914,t,6.651*r,6.562,t,.021);for(let i of[6.723,7.58]){let a=i*r;if(G(e,Za,a,6.6,t,a,6.843,t,.046),n)for(let n of[6.664,6.75,6.8])G(e,Za,a,n,t,a,n+.033,t,.089,9)}if(n){U(e,Qa,i,-.845,t,.342,.07,.344);for(let n of[-.62,1.82,3.45,4.31])G(e,Ka,i,n,t,i,n+.052,t,.166,12);G(e,$a,i-r*.164,-.86,t,i-r*.164,4.312,t,.026);for(let n=0;n<15;n++){let r=.853+n*.303,a=i+(n%2?.284:-.284);G(e,Ka,i,r,t,a,r,t,.014),G(e,Ka,a,r-.026,t,a,r+.031,t,.022)}U(e,$a,i-r*.151,.198,t,.067,.831,.319),U(e,Ga,i-r*.206,.205,t,.094,.807,.284),U(e,qa,i-r*.228,.607,t,.183,.034,.376)}}}function to(e,t,n,r,i){let a=8.03*n;if(G(e,qa,t,5.028,r,t,5.631,r,.028),G(e,Za,t,5.152,r,t,5.484,r,.054),i)for(let n=0;n<5;n++){let i=5.172+n*.065;G(e,Za,t,i,r,t,i+.026,r,.105,10)}if(G(e,qa,a,4.42,r,t+n*.385,4.13,r,.038),G(e,qa,a,3.3,r,t+n*.785,4.2,r,.027),G(e,Ka,t+n*.422,4.139,r,t,4,r,.023),U(e,Ka,t,4.021,r,.074,.049,.116),i)for(let t=0;t<4;t++){let i=.244+t*.073;G(e,Za,a-n*i,4.42-i*.171,r,a-n*(i+.04),4.42-(i+.04)*.171,r,.089)}}function no(e,t,n,r,i){G(e,Ya,t,4,i,n,4,i+30,.012,6);let a=e=>4*e*(1-e);for(let o=0;o<6;o++){let s=o/6,c=(o+1)/6,l=t+(n-t)*s,u=t+(n-t)*c,d=5.04-.53*a(s),f=5.04-.53*a(c),p=i+o*5,m=p+5;G(e,Ya,l,d,p,u,f,m,.018,6),o&&G(e,Ya,l,4,p,l,d,p,.008,4);for(let t of[6.723,7.58])G(e,Xa,r*t,6.85-.417*a(s),p,r*t,6.85-.417*a(c),m,.023,6);let h=8.178*r;G(e,Xa,h,3.473-.369*a(s),p,h,3.473-.369*a(c),m,.019,6)}}var ro=[[-3.55,-111,1,0,3],[3.55,-111,1,2,4],[12.51,111,-1,2,5],[19.61,111,-1,0,6]];function io(e,t,n){let[r,i,a,o]=ro[n],s=new D;e.add(s),s.position.set(r,0,i),s.rotation.y=a>0?0:Math.PI;let c=[K(0xff2411,.2,.08,10),K(0xffac17,.2,.08,8),K(3142307,.2,.08,6)],l=K(1383453,.17,.36);U(s,Ja,0,-1.147,0,.528,.672,.537),G(s,Ga,0,-.992,0,0,2.702,0,.084,12),G(s,$a,-.09,-1.24,0,-.09,2.417,0,.025);for(let e of[-.62,.521,1.42,2.491])G(s,Ka,0,e,0,0,e+.065,0,.143);for(let e of[-1,1]){U(s,qa,.204*e,.751,-.297,.052,3.339,.053);for(let t of[.362,1.937])G(s,Ka,0,t,0,.204*e,t,-.297,.026)}for(let e=0;e<12;e++){let t=-.756+e*.279;G(s,Ka,-.204,t,-.297,.204,t,-.297,.017)}W(s,$a,0,2.235,.239,.566,1.256,.361,.18);for(let e=0;e<3;e++){let t=1.878+e*.356;G(s,Ga,0,t,.405,0,t,.452,.161,20),G(s,$a,0,t,.446,0,t,.478,.146,20),G(s,e===o?c[e]:l,0,t,.469,0,t,.487,.109,20);for(let e=-3;e<=3;e++){let n=e*.368;U(s,$a,Math.sin(n)*.161,t+Math.cos(n)*.156,.569,.064,.013,.28,0,0,-n)}}U(s,$a,0,1.416,.101,.309,.251,.053),Qi(s,t,0,1.416,.129,.303,.247,n,ro.length,1)}function ao(e,t){for(let n of[e,t]){pa(n),Ua(n);for(let e=-3;e<=3;e++){let t=e*30;eo(n,t,!0);for(let r of[-1,1]){let i=e%2?.152:-.152,a=cn*r+i;to(n,a,r,t,!0),e<3&&no(n,a,a-2*i,r,t);for(let i of[-1,1])if(e===3*i)for(let e of[4,5])G(n,Ya,a,e,t,cn*r,e,106*i,.014)}}}Wa(e);let n=q(192*ro.length,156,e=>{e.fillStyle=`#21231f`,e.fillRect(0,0,192*ro.length,156),e.fillStyle=`#e5e3d3`,e.font=`bold 112px Arial`,e.textAlign=`center`,ro.forEach((t,n)=>e.fillText(String(t[4]),96+192*n,120))});ro.forEach((t,r)=>io(e,n,r))}var oo=Math.atan(.94),so=e=>9-e*Math.tan(oo),co=Math.cos(oo),lo=Math.sin(oo),uo=e=>-.00112*Math.max(0,-e-105)**2;function fo(e,t=0){let n=t+uo(e);return{x:co*e+lo*n,z:9-lo*e+co*n}}function po(e,t){return(t-9)*co+e*lo-uo(e*co-(t-9)*lo)}function mo(){let e=[];for(let[t,n,r,i,a,o,s,c]of[[-31.5,-11.1,12.4,8,4,5,`retail`],[-45,-29,13,9,4,0,`office`],[-60,-28.5,13,10,3,4,`flats`],[-77,-29.5,14,10,5,5,`retail`],[-51,-11,5.2,11,4,2,`flats`],[-58,-10.8,5.6,13,4,1,`office`],[-65.5,-10.4,6,13.3,4,0,`retail`],[-74.5,-10.6,8.1,15.4,5,5,`retail`],[-81.8,-10.3,4.6,15.5,5,6,`office`],[-87.6,-10.1,4.4,15.6,4,0,`retail`],[-95.2,-10.4,7.4,16,5,2,`flats`],[-74,11.3,14,8,3,5,`flats`],[-92,12,15,11,4,6,`office`],[-154,-11,70,24,4,3,`retail`,`フレル・ウィズ自由が丘`],[-119,14.3,10.4,10,3,2,`retail`],[-141,12,20.7,14,3,7,`flats`]]){let{x:l,z:u}=fo(t,n);e.push([l,u,r,i,a,o,s,c,oo-Math.atan(.00224*Math.max(0,-t-105))+(n>0?Math.PI:0)-Math.PI/2])}for(let t=0;t<13;t++){let n=-162-t*11.9,r=(t%2?1:-1)*(8.7+t%4*.71);if(r<0&&n>-203)continue;let{x:i,z:a}=fo(n,r);e.push([i,a,12+t%5,8,2+t%3,t%7,`flats`,void 0,oo-Math.atan(.00224*(-n-105))+(r>0?Math.PI:0)-Math.PI/2])}return e}function ho(e){let t=Math.max(0,Math.abs(e)-91);return-7.5+Math.min(t,154)*(e<0?.024:.027)-Math.max(0,t-154)*.007}var go=[[-19,-153,22,15,4,1,`office`],[-19,-125,26,18,6,3,`school`,`魚菜学園`],[-20,-101,16,12,4,4,`office`],[-18,-83,12,13,3,5,`flats`],[-21,-70,10,9,3,0,`retail`],[-20,-53,17,11,5,1,`flats`],[-19,-38,10,10,4,2,`retail`],[-20,-22,17,14,3,5,`retail`,`南口商店街`],[-18,-6,12,9,5,4,`retail`],[-19,5.5,9,11,3,6,`office`],[-18,53,14,9,5,3,`retail`,`駅前アトリエ`,-.18],[-20,67,11,12,5,1,`office`],[-19,80,12,11,3,7,`retail`],[-23,98,17,13,4,2,`flats`],[-20,115,11,10,3,4,`flats`],[-19,132,14,9,3,0,`flats`],[-21,148,13,10,2,5,`flats`],[35,-144,18,13,4,2,`flats`],[37,-125,15,12,5,1,`office`],[36,-107,11,9,4,4,`retail`],[35,-94,11,8,3,2,`retail`],[35,-76,15,12,5,5,`flats`],[34,-59,14,10,5,3,`retail`],[67,4,38,25,15,3,`site`,`JIYUGAOKA MUSE SQUARE`,-.07],[35,29,24,19,4,5,`retail`,`自由が丘デパート`],[36,49,11,10,3,2,`retail`,`北口`],[34,61,10,12,4,0,`retail`],[36,76,13,9,5,6,`office`],[35,90,12,11,3,4,`retail`],[37,111,19,14,6,5,`flats`],[34,130,12,10,4,2,`flats`],[35,149,14,13,3,7,`flats`],...mo()];function _o(e,t,n,r,i,a,o){let{x:s,z:c}=fo(e,t);return[s,c,n,r,i,a,o,void 0,oo+(t>0?Math.PI:0)-Math.PI/2]}var vo=[_o(-31.8,-22.65,9.8,8.2,3,2,`flats`),_o(-43.2,-11.8,8.1,11.4,3,7,`office`),[-37.9,88.6,9.2,7.1,3,0,`flats`],[-38.4,109.8,9.4,7.4,2,3,`office`],[-62.7,119.7,10.1,10.2,5,7,`flats`],_o(-74.2,21.6,7,7.1,3,5,`office`),[-36.6,-91.3,10.8,8.7,3,6,`office`],[-34.4,-74,8.65,9.8,2,1,`flats`],[-35.8,-63,8.2,7.9,3,0,`office`],[-33.8,-44,11.72,10,2,5,`flats`],[-36.3,-31,8.9,8.3,4,7,`office`],[-36.7,-12,10.9,8.2,2,2,`flats`],[-33.6,-.6,7.42,9.3,3,1,`office`],[-37.35,-104.5,9.2,7.6,4,5,`flats`],[-64,7.6,13.3,11.6,5,6,`office`]],yo={"0/-252":[0,-4],"0/47":[-2,0,10],"1/70":[-7,-7],"2/93":[-4,-7,10],"2/162":[0,3],"4/139":[-4,-7]},bo=[`#c6b9a8`,`#b0afa7`,`#927965`,`#d6d1c7`,`#814f42`,`#bdbdb2`,`#8c9592`,`#d2bf9f`];function xo(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function So(e,t=!0){let n=new xe(e.canvas);return t&&(n.colorSpace=x),n.anisotropy=4,n}function Co(e,t,n,r,i,a){e.fillStyle=t,e.fillRect(n,r,i,a)}function wo(e,t,n){let r=[13,32,9,64,9,16,32,8][n],i=[6,24,6,64,6,16,32,7][n];Co(e,bo[n],0,0,256,256);for(let a=0;a<256;a+=i){Co(e,`#2422224b`,0,a,256,1),Co(e,`#ffffff35`,0,a+1,256,1);for(let o=n===4&&a%12?-r/2:0;o<256;o+=r)Co(e,`#21191b3f`,o,a,1,i),e.globalAlpha=t()*.052,Co(e,t()<.52?`black`:`white`,o+1,a,r-1,i),e.globalAlpha=1}let a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,`#140f0c8f`),a.addColorStop(.19,`#120f0c09`),a.addColorStop(.76,`#180d0b00`),a.addColorStop(1,`#25130031`),Co(e,a,0,0,256,256);for(let n=0;n<45;n++){let n=t()*256,r=t()**3*102,i=e.createLinearGradient(n,0,n,r);i.addColorStop(0,`#27201542`),i.addColorStop(1,`#261b1300`),Co(e,i,n,0,t()*12+1,r)}}function To(e,t,n,r,i,a){if(a===7)return;let o=a===6,s=i===1||i===3||i===6,c=o?84:s?1:39,l=o?60:s?37:42,u=256-2*c,d=o?62:s?145:i===4?132:184,f=i===2||i===4?`#705646`:`#969996`,p=o||!s?2:3,m=(u-6)/p,h=!o&&r()<(s?.105:.065),g=Math.floor(r()*7),_=e.createLinearGradient(0,l,0,l+d);_.addColorStop(0,`#39474e`),_.addColorStop(.42,h?s?`#9fa9a9`:`#af8966`:`#6a7b7e`),_.addColorStop(.46,h?`#907651`:`#5a6769`),_.addColorStop(1,h?`#66513b`:`#232b2f`),Co(e,`#33251c36`,c-1,l+d+2,u+2,10),Co(e,`#322820`,c-1,l-1,u+2,d+4),Co(e,f,c+1,l+1,u-2,d),Co(e,`#161919`,c+2,l+2,u-4,d-4);for(let i=0;i<p;i++){let a=c+5+m*i,u=m-4;if(Co(e,_,a,l+4,u,d-9),Co(t,`#ff3474`,a,l+4,u,d-9),h&&Co(n,s?`#545b5e`:`#815026`,a,l+4,u,d-9),g<4&&!o){let t=(g===0?r()*.75:.9)*(d-9);if(Co(e,h?`#ebd9b67d`:`#b7b3ac78`,a,l+4,u,t),s)for(let n=0;n<t;n+=3)Co(e,`#181b184d`,a,l+4+n,u,.85);else for(let n=0;n<u;n+=5)Co(e,r()<.42?`#151c1942`:`#eee8e22e`,a+n,l+4,r()*4,t)}for(let t=0;t<u;t+=14){let n=(.14+r()*.28)*(d-9);Co(e,`#16212444`,a+t,l+d-5-n,Math.min(14,u-t),n)}h&&s&&Co(n,`#fff5de`,a+4,l+17,u-8,3),Co(e,f,a-4,l+3,3,d-6),Co(e,`#d4d2c6`,a-3,l+3,1,d-6),Co(e,`#1118176c`,a,l+3,2,d-7)}if(!o&&i!==3){let t=l+d*(s?.22:.63);Co(e,`#1b1c1d`,c,t,u,4),Co(e,f,c,t,u,2.7)}if(a===5&&!s){Co(e,`#665f58`,c+3,l+3,u-6,d-6);for(let t=4;t<d-3;t+=5)Co(e,`#c3b9a8`,c+3,l+t,u-6,3);Co(t,`#ffae32`,c+3,l+3,u-6,d-6),Co(n,`#000000`,c+3,l+3,u-6,d-6)}Co(e,`#1016166e`,c+3,l+2,u-6,6),Co(e,`#cecfc7`,c-2,l+d-1,u+4,2);for(let t of[c,c+u-4]){let n=e.createLinearGradient(0,l+d+3,0,256);n.addColorStop(0,`#291f1588`),n.addColorStop(1,`#291f1500`),Co(e,n,t,l+d+3,4,256-l-d)}}function Eo(e,t){return Array.from({length:e*t},(n,r)=>{let i=new v,a=i.attributes.uv;for(let n=0;n<4;n++)a.setXY(n,(r%e+.006+.988*a.getX(n))/e,1-(Math.floor(r/e)+.006+.988*(1-a.getY(n)))/t);return i})}function Do(e,t,n){let r=Eo(t,n);return(t,n,i,a,o,s,c,l=0)=>{let u=new P(r[n],e);u.scale.set(s,c,1),u.position.set(i,a,o),u.rotation.y=l,t.add(u)}}function Oo(e){let t=xo(2048,2048),n=xo(1024,1024),r=xo(1024,1024);Co(n,`#ffdf08`,0,0,1024,1024),Co(r,`#000000`,0,0,1024,1024),n.scale(.5,.5),r.scale(.5,.5);for(let i=0;i<bo.length;i++)for(let a=0;a<8;a++){for(let e of[t,n,r])e.save(),e.translate(a*256,i*256),e.beginPath(),e.rect(0,0,256,256),e.clip();wo(t,e,i),To(t,n,r,e,i,a);for(let e of[t,n,r])e.restore()}let i=So(n,!1);return Do(new T({map:So(t),roughnessMap:i,metalnessMap:i,metalness:1,emissive:0xffffff,emissiveMap:So(r),emissiveIntensity:.86}),8,8)}var ko=[[`白 庭 舎`,`暮らしの設計室`,`二階`,`#345658`,`#f7ecd4`],[`芽吹書房`,`本と小さな出版`,`書店`,`#c0caa6`,`#203e37`],[`花葉薬房`,`調剤と日用品`,`南口`,`#f7f0d9`,`#545f40`],[`木立歯科`,`小児歯科・予防`,`三階`,`#ebf1ec`,`#2d5167`],[`雨粒写真`,`現像とプリント`,`写真室`,`#823d29`,`#fff3cc`],[`雨音珈琲`,`A M A O T O`,`自家焙煎`,`#603c2c`,`#fae9ce`],[`輪の眼鏡`,`眼鏡と修理`,`二階`,`#f3eee0`,`#264441`],[`器 と 布`,`U T S U W A`,`生活道具`,`#b54f35`,`#fff6da`],[`花 と 葉`,`枝ものと季節の花`,`花店`,`#efe6c5`,`#364634`],[`丘の菓子`,`焼菓子と紅茶`,`菓子店`,`#46465f`,`#fff4d7`],[`路地と余白`,`G A L L E R Y`,`展示室`,`#ebca7b`,`#30332d`],[`なつの庭`,`園芸の道具と種`,`園芸店`,`#f1ede0`,`#405d45`]];function Ao(){let e=xo(2048,1536);ko.forEach(([t,n,r,i,a],o)=>{if(e.save(),e.translate(o%2*1024,Math.floor(o/2)*256),Co(e,i,0,0,1024,256),e.textAlign=`center`,[2,3,6].includes(o)){if(o===6){e.strokeStyle=a,e.lineWidth=20;for(let t of[112,180])e.beginPath(),e.arc(t,125,61,0,2*Math.PI),e.stroke()}else Co(e,a,102,32,71,189),Co(e,a,42,91,191,71);e.fillStyle=a,e.font=`900 144px "Yu Gothic", Meiryo, sans-serif`,e.fillText(t,635,154,676),e.font=`bold 44px "Yu Gothic", Meiryo, sans-serif`,e.fillText(n+`    `+r,635,219,670)}else[5,7,8,10].includes(o)?(e.strokeStyle=a,e.lineWidth=3,e.strokeRect(17,15,990,226),e.fillStyle=a,e.font=`bold 137px "Yu Mincho", serif`,e.fillText(t,512,156,880),e.font=`38px "Yu Mincho", serif`,e.fillText(n+`    /    `+r,512,217,840)):(Co(e,a,741,36,251,165),e.fillStyle=a,e.font=`900 157px "Yu Gothic", Meiryo, sans-serif`,e.fillText(t,378,158,675),e.font=`bold 43px "Yu Gothic", Meiryo, sans-serif`,e.fillText(n,378,225,640),e.fillStyle=i,e.font=`bold 62px "Yu Gothic", Meiryo, sans-serif`,e.fillText(r,866,139,233));for(let t=0;t<1024;t+=256)Co(e,`#18121630`,t,0,2,256),Co(e,`#ffffff42`,t+2,0,2,256);let s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,`#25100045`),s.addColorStop(.09,`#25100000`),s.addColorStop(.84,`#25100000`),s.addColorStop(1,`#2510001a`),Co(e,s,0,0,1024,256),e.restore()});let t=So(e);return Do(new T({...Pn,map:t,roughness:.62,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.19}),2,6)}function jo(){let e=xo(1536,512);ko.forEach(([t,,n,r,i],a)=>{e.save(),e.translate(a*128,0),Co(e,r,0,0,128,512),Co(e,i,5,5,118,70),e.textAlign=`center`,e.fillStyle=r,e.font=`bold 30px "Yu Gothic", Meiryo, sans-serif`,e.fillText(n,64,51,109),e.fillStyle=i;let o=Array.from(t.replace(` `,``)),s=413/o.length;e.font=`bold ${Math.min(98,s)}px "Yu Gothic", Meiryo, sans-serif`,o.forEach((t,n)=>e.fillText(t,64,77+(n+.86)*s)),e.restore()});let t=So(e);return Do(new T({...Pn,map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.42}),12,1)}function Mo(e){return{facade:Oo(e),sign:Ao(),projectingSign:jo()}}var No=K(7435380,.54,.54),Po=K(0xc8c6ba,.77),Fo=K(2962740),Io=K(7966612,.2,.29).clone();Io.transparent=!0,Io.depthWrite=!1,Io.opacity=.47;function Lo(e,t,n,r,i,a,o,s){let c=Q(e,t,n,0),l=K(bo[a],.86),u=r*(o?.89:.69),d=i*(o?.57:.64),f=s%7==1,p=s%5!=0,m=f?K(0xbc9967,.83,0,.44):K(o?7503229:5855056);for(let e of[-1,1])U(c,l,0,e*(d+i)/4,-.088,r,(i-d)/2,.176),U(c,l,e*(u+r)/4,0,-.088,(r-u)/2,d,.176),U(c,No,e*u/2,0,.006,.064,d,.084),U(c,Fo,e*u/2,0,-.76,.064,d,1.39),U(c,m,0,e*d/2,-.76,u,.064,1.41);if(U(c,m,0,0,-1.44,u+.03,d,.087),p){U(c,K(5588280),0,-d*.274,-.91,u*.84,.07,.63);for(let e=0;e<5;e++)U(c,e%2?Fo:Po,-u*.31+.119*e,-d*.17,-.89,.103,.33,.21);o&&U(c,Fo,u*.19,-.16,-.78,.55,.34,.055),(f||s%3==1)&&U(c,K(o?0xeff7ff:0xffdc9b,.6,0,1.65),0,d*.42,-.57,o?u*.66:.32,.08,.18)}if(o&&s%4==0)for(let e=0;e<13;e++)U(c,Po,0,d*.45-e*.097,-.11,u,.063,.063,.18);if(!o)for(let e=0;e<5+s%4;e++)U(c,s%2?Po:K(6319985),-u*.46+e*.092,0,-.14,.118,d,.05,0,e%2?.56:-.56);U(c,No,0,0,.008,.047,d,.066),U(c,Io,0,0,-.036,u,d,.012)}var Ro=[`rack`,`fire`,`duct`,`dry`,`hood`,`dry`,`meter`,`duct`,`fire`,`rack`,`louvre`,`hood`,`meter`,`dry`,`rack`,`dry`,`tank`];function zo(e,t,n,r,i,a,o,s){let c=n<9?`meter`:Ro[t]||[`dry`,`fire`,`meter`,`duct`,`rack`][t%5],l=J(702+t),u=t%2==0?-1:1,d=Q(e,u*n/2,0,-r*.5,u*Math.PI/2);n<9&&(d.scale.z=.53);let f=K([7763822,5656131,0xe6dfcb,5465706][t%4]);for(let e of[0,1,2]){let t=r*.37-.147*e;G(d,e===0?No:Po,t,0,.15,t,i-.4*e,.15,e?.039:.077);for(let e=0;e<o;e++)U(d,No,t,.5+a*e,.1,.121,.049,.224)}U(d,f,-.22*r,1.18,.063,.93,2.36,.111),U(d,No,-.22*r+.33,1.12,.159,.036,.305,.1);let p=[`duct`,`hood`,`louvre`].includes(c);for(let t=1;t<o;t++){let i=a*t,o=r*.21;if(U(d,No,0,i-.15,.047,r,.043,.09),c===`fire`){let e=t%2?-1:1;U(d,f,2.04*e,i,.811,1.43,.131,1.43),U(d,No,2*e,i+1,.033,.89,2,.068);for(let t=0;t<16;t++){let n=(t+.5)/16;U(d,No,e*(n-.5)*4.1,i-a+a*n,.73,.264,.064,1.03)}for(let t of[1,-1])G(d,f,-e*2.05,i-a+1,.75+t*.53,e*2.05,i+1,.75+t*.53,.048);for(let t=0;t<6;t++)U(d,f,e*(t*.8-2),i-.5*a+.5+t*a/5,1.29,.041,1.04,.041)}else{if(p){U(d,No,-.16*r,i+.93,.271,.62,2.27,.42);for(let e=0;e<9;e++)U(d,Fo,-.16*r,i+.33+e*.149,.5,.52,.062,.1,-.33)}U(d,No,o,i+.21,.367,1.27,.091,.721),U(d,Po,o,i+.581,.326,.97,.643,.54),U(d,s,o,i+.58,.603,.956,.621,.02);for(let e of[-1,1])G(d,f,o+e*.413,i-.31,.04,o+e*.413,i+.21,.657,.039);if(G(d,Po,o+.477,i+.42,.364,r*.36,i+.67,.148,.054),U(d,f,o-.82,i+.81,.183,.412,.53,.31),G(d,No,o-.79,i+.66,.19,o-.79,i-.11,.176,.03),c===`dry`){let t=Q(e,0,i,1.02);G(t,No,-n*.35,1.89,0,n*.36,1.89,0,.022);for(let e of[-.35,.36])G(t,No,n*e,1.89,0,n*e,a-.056,0,.023);if(l()>.38)for(let e=0;e<4;e++)U(t,e%3?Po:f,.43*e-.81,1.56,0,.39,.67,.027,.04*l())}}}for(let e=0;e<3;e++)U(d,e===0?No:Po,-.29*r+.441*e,.83,.15,.37,.451,.21),G(d,No,-.29*r+.441*e,.61,.13,-.29*r+.441*e,.04,.13,.036);if(p){let e=-r*.32;U(d,No,e,i*.54,.34,.56,i*1.07,.56);for(let t=0;t<i;t+=1.15)U(d,f,e,t,.34,.586,.047,.597);U(d,Fo,e,i*1.075+.14,.34,.71,.1,.71)}if(c===`meter`||c===`tank`){let t=Q(e,n*.26,i,-r*.4);for(let e of[-1,1])for(let n of[-1,1])U(t,No,e,.71,n,.125,1.32,.125);G(t,Po,0,1.36,0,0,3.32,0,1.28,16);for(let e of[1.38,2.23,3.31])G(t,No,0,e,0,0,e+.064,0,1.302,16)}if(c!==`dry`){for(let t=0;t<=12;t++)U(e,No,(t/12-.5)*n,i+.86,-r+.119,.046,1.45,.052);for(let t of[.71,1.58])U(e,No,0,i+t,-r+.119,n,.049,.052)}}var Bo=K(9214362,.49,.55),Vo=K(5790551,.6,.38),Ho=K(2369318),Uo=K(0xa49f92,.85),Wo=K(0xe6e2d6),Go=K(8866091,.78),Ko=K(0xf6ac18),qo=K(0xba2639),Jo=K(7430491,.48,.7);function Yo(e,t){let n=Q(e,t,0,uo(t));U(n,K(5592408),0,.15,0,5.12,.37,21);for(let e of[-1,1]){let t=Q(n,e*2.5,.28,e*4.92,e===1?0:Math.PI);U(t,Ho,0,1.75,0,.13,3.5,.14);for(let e=0;e<8;e++)U(t,Ko,0,.2+e*.43,0,.142,.22,.15);for(let e of[-1,1])U(t,Ko,0,3.28,.09,1.27,.14,.067,0,0,e*.76),U(t,Ho,.29*e,2.65,0,.45,.43,.22),G(t,K(7739410),.29*e,2.65,.09,.29*e,2.65,.17,.156,10);U(t,Ko,.14,.5,-.36,.4,.97,.4);for(let e=0;e<12;e++)U(t,e%2?Ko:Ho,-.215*e,.88+e*.338,-.36,.055,.41,.061,0,0,.568);for(let t=0;t<5;t++)U(n,Wo,t*.96-1.92,.34,6.01*e,.83,.015,.23)}}function Xo(e){let t=Q(e,-68,0,0);U(t,Vo,0,5.97,0,3.26,.36,14.73);for(let e of[-1,1]){U(t,Wo,e*1.57,6.65,0,.131,1.15,14.73),U(t,Vo,e*1.58,7.2,0,.19,.12,14.73);for(let n=-6;n<=6;n++)U(t,Bo,e*1.57,7.66,n*1.17,.083,1.09,.075);U(t,K(7501942,.75,.33),e*.9,8.27,0,1.89,.09,15.07,0,0,-e*.155);for(let n=-16;n<=16;n++)U(t,Vo,e*.9,8.322,n*.46,1.91,.039,.044,0,0,-e*.155);for(let n of[-1.46,1.46])U(t,Vo,n,3.65,7.12*e,.196,4.77,.22);for(let n=0;n<27;n++)U(t,Uo,1.72+.28*n,6.01-.173*n,5.81*e,.284,.256,1.96);for(let n of[-1,1]){let r=5.81*e+n*.99;U(t,Wo,5.35,4.18,r,8.92,1.29,.116,0,0,-.553),G(t,Vo,1.52,7.21,r,9.31,2.39,r,.052);for(let e=0;e<5;e++)U(t,Vo,2+e*1.68,6.41-e*1.036,r,.092,2.79,.074)}U(t,K(6777965,.84,.27),5.36,5.88,5.81*e,9.17,.127,2.41,0,0,-.553)}}function Zo(e,t){let n=Math.cos(oo),r=Math.sin(oo),i=fo(e,t*5.56),a=2.06,o=2.2;return vn.some(e=>{let t=(e.x1+e.x0)/2-i.x,s=(e.z1+e.z0)/2-i.z,c=(e.x1-e.x0)/2,l=(e.z1-e.z0)/2;return Math.abs(t)<c+a*n+o*r&&Math.abs(s)<l+a*r+o*n&&Math.abs(t*n-s*r)<a+n*c+r*l&&Math.abs(t*r+s*n)<o+r*c+n*l})}function Qo(e,t){let n=J(126+t),r=[0,1,2,3].map(e=>{let r=q(768,768,r=>{r.fillStyle=[`#888985`,`#777c7b`,`#95968e`,`#8b8d85`][e],r.fillRect(0,0,768,768);for(let e=0;e<16;e++){let i=48*e;for(let[e,t]of[[0,`#30353270`],[5,`#e9ebce3b`],[11,`#413d3452`]])r.fillStyle=t,r.fillRect(i+e,0,6,768);for(let e=0;e<13;e++){let a=n()*47+i,o=t<0?0:768,s=r.createLinearGradient(a,o,a,o-t*(84+n()*658));s.addColorStop(0,e%5==0?`#67442499`:`#2e32283b`),s.addColorStop(1,`#23252000`),r.fillStyle=s,r.fillRect(a,0,n()*5+1,768)}}for(let e=0;e<8500;e++)r.fillStyle=e%3?`#1f251622`:`#eed7bc30`,r.fillRect(n()*768,n()*768,2,2)});return r.roughness=.74,r.metalness=.23,r}),i=q(640,160,e=>{X(e,`#eeefeb`,0,0,640,160),X(e,`#ef851c`,0,117,640,20),Z(e,`自由が丘`,320,51,67),Z(e,`Jiyūgaoka     OM 10`,320,98,26)});U(e,Uo,-32,.763,t*5.55,140,1.32,3.91);for(let n=0;n<140;n++)U(e,Ko,n-101.5,1.43,t*4.23,.995,.024,.288);for(let n=0;n<28;n++){let r=-99.5+n*5;U(e,Wo,r,1.99,3.79*t,2.77,1.13,.22),U(e,qo,r,2.31,3.79*t,2.79,.112,.237),U(e,Vo,r,2.59,3.79*t,2.83,.075,.25);for(let n of[1.63,2.38])U(e,Bo,r+2.5,n,3.79*t,2.23,.11,.076);U(e,Ho,r+2.5,2,3.79*t,.061,.83,.074)}for(let n of[-101.92,37.92]){for(let r=0;r<=14;r++)U(e,Vo,n,2.04,t*(3.65+r*.26),.044,1.28,.048);U(e,Bo,n,2.68,5.53*t,.065,.068,3.93)}let a=Q(e,0,4.91,t*5.56);a.rotation.x=.067*t;for(let o=0;o<31;o++){let s=36-o*4;if(s===-68||s===-64||s===-60)continue;let c=r[Math.floor(n()*4)],l=Array.from({length:5},()=>[.4+n()*2,Math.floor(n()*15)*.25,n()*.064+.013]);if(Zo(s,t)){for(let n of[-1,1])if(!Zo(s+n*4,t)){let r=s+n*2,i=r+n*.32;U(a,Bo,r,.016,0,.081,.17,4.16),U(a,Vo,i,-.32,0,.131,.229,3.99),U(e,Wo,i,2.92,t*6.74,.164,3.08,.19),G(e,Vo,i,3.7,t*6.74,i,4.55,t*4.68,.052);let o=i+n*.14;G(e,Bo,o,4.79,t*7.6,o,4.48,t*6.74,.056),G(e,Bo,o,4.48,t*6.74,o,1.42,t*6.74,.056)}}else{U(a,c,s,0,0,3.995,.096,4.05);for(let e=-8;e<8;e+=4){let t=s+.25*e;if(U(a,Vo,t,.058,0,.048,.025,4.045),e%2==0&&s<0)for(let e of[-1,1])U(a,Vo,t,.083,e*1.72,.075,.022,.074)}U(a,Vo,s,.032,t*2.04,4,.169,.139),U(a,Bo,s,-.084,-t*2,4,.228,.104);for(let e of[-1,1])U(a,Vo,s,-.164,1.41*e,4,.211,.086);if(U(a,Vo,s,-.32,0,.131,.229,3.98),U(e,Wo,s,2.916,t*6.74,.175,3.08,.194),G(e,Vo,s,3.72,t*6.74,s,4.55,t*4.68,.055),o%3==0){let n=6.74*t;G(e,Bo,s+.16,4.79,7.61*t,s+.16,4.48,n,.061),G(e,Bo,s+.16,4.48,n,s+.16,1.37,n,.061),U(a,Vo,s,.15,t*1.51,4,.055,.063),U(a,Bo,s,.196,t*1.32,1.45,.125,.24)}for(let[e,[n,r,i]]of l.entries())U(a,e===0&&o%4==0?Go:K(7829354,.91),s-1.95+r,.051,t*(1.98-n*.5),i,.005,n);if(o%8==4&&U(a,Bo,s+.44,.103,.19,1.02,.025,2.23),o%6==4){let n=Q(e,s,3.09,6.59*t,t===1?Math.PI:0);U(n,Vo,0,0,0,2.25,.62,.091),dr(n,i,0,0,.052,2.19,.55)}if(o%9==1){G(e,Vo,s,5,7.19*t,s,6.56,7.19*t,.024);for(let n=0;n<4;n++)G(e,Bo,s-.32,6.28,7.19*t+n*.081,s+.32,6.28,7.19*t+n*.081,.014)}}}}function $o(e){let t=Q(e,0,-7.5,so(0),oo);t.name=`OM10-ground`;let n=J(803),r=Hn(`concrete_floor_worn_001`,6381145,.98,.47);for(let e of[-1,1])Qo(t,e);Xo(t);for(let e of[-108,44])Yo(t,e);let i=e=>ho(fo(e).z)+7.5;for(let e=-320;e<192;e+=4){let a=e+2,o=(uo(e)+uo(e+4))/2,s=Q(t,a,(i(e)+i(e+4))*.5,o,-Math.atan((uo(e+4)-uo(e))/4)),c=Math.hypot(4,uo(e+4)-uo(e));s.rotation.order=`YXZ`,s.rotation.z=Math.atan((i(e+4)-i(e))/c);let l=a>-102&&a<38,u=Math.abs(a+108)<4||Math.abs(a-44)<4;U(s,r,0,-.054,0,c+.04,.461,7.28);for(let r of[-1,1]){for(let e=0;e<6;e++)U(s,Vo,((e+.5)/6-.5)*c,.218,1.98*r,.207,.104,2.47);for(let e of[-1,1])U(s,Jo,0,.31,1.98*r+.5335*e,c+.046,.122,.094),a>-148&&a<55&&U(s,Bo,0,.379,1.98*r+.5335*e,c+.046,.023,.073);for(let e of[4.78,5.34])G(s,Ho,-c/2,e,1.98*r,c/2,e,1.98*r,.022,5);if(G(s,Vo,0,4.78,r*1.98,0,5.34,r*1.98,.014,4),u)continue;let d=(l?7.67:4.21)*r;U(s,Uo,0,.21,d,c+.041,.69,.192),U(s,Vo,0,1.03,d,.084,1.52,.079);for(let e of[.85,1.71])U(s,Vo,0,e,d,c+.01,.04,.05);if(!l){for(let e=0;e<7;e++)U(s,K(e%2?7501879:6779958),n()*3.8-1.9,.19,d*.89,.063,.15+.36*n(),.042,.49*n(),0,n()-.5);e%24==0&&(U(s,Wo,1,.805,d*.88,.847,1.21,.52),U(s,Bo,1,1.441,d*.88,.912,.071,.58))}if(e%20==0&&Math.abs(a+68)>7&&Math.abs(a)>21&&(G(s,Vo,0,0,d,0,6.08,d,.102),U(s,Vo,0,5.85,d*.5,.13,.14,Math.abs(d)+.2),G(s,Vo,0,5.81,r*1.98,0,5.36,r*1.98,.045,6),!l)){G(s,Uo,0,0,r*5.94,0,8.99,r*5.94,.132);for(let e of[7,8.22,8.53])G(t,Ho,a,i(a)+e,o+r*5.94,a+20,i(a+20)+e,uo(a+20)+r*5.94,.022,4)}}}for(let e of[-117,52]){let n=e<0?3.56:-3.56;G(t,Bo,e,0,n,e,4.1,n,.087),U(t,Ho,e,3.92,n,.29,1.18,.47);for(let r of[3.61,3.92,4.23])G(t,r===3.61?qo:Vo,e-.21,r,n,e+.21,r,n,.119,9)}}function es(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=[`#72833a`,`#51672d`,`#44572a`,`#687e38`,`#8e9241`,`#39472b`];function i(t,a,o,s,c){let l=t+Math.sin(s)*o,u=a-Math.cos(s)*o;if(n.beginPath(),n.strokeStyle=`#423927`,n.lineWidth=c*1.3,n.moveTo(t,a),n.lineTo(l,u),n.stroke(),c>1)for(let t of[-1,0,1])i(l,u,o*.64,s+(t+e()-.5)*.7,c-1);else for(let t=0;t<83;t++){let t=Math.sqrt(e())*62,i=e()*Math.PI*2;n.fillStyle=r[Math.floor(e()*r.length)],n.beginPath(),n.ellipse(l+t*Math.sin(i),u+t*Math.cos(i),1+e()*4,4+e()*8,e()*Math.PI,0,Math.PI*2),n.fill()}}for(let e of[-1,0,1])i(256,443,118,e*.55,4);let a=So(n),o=new T({map:a,alphaTest:.48,roughness:.82,side:2});return o.userData={organic:!0,finish:`crown`},o}function ts(e,t){let n=K(4536106,.82),r=es(t),i=new v;return(a,o,s,c)=>{G(e,n,a,o,s,a,o+.81*c,s,.18,7);for(let l=0;l<12;l++){let u=2.4*l,d=(1-l/15)*c*(.175+.107*t()),f=a+d*Math.cos(u),p=s+d*Math.sin(u),m=o+c*(.5+.032*l);G(e,n,a,m-.17*c,s,f,m,p,.069,5);for(let n=0;n<5;n++){let a=new P(i,r),o=(.19+t()*.23)*c;a.position.set(f,m+.074*c,p),a.rotation.set(t()*1.6-.8,n*.79+u,t()*2-1),a.scale.set(o,o,1),e.add(a)}}}}function ns(e,t,n){let r=K(9801601,.89),i=K(0xc1c2af,.4),a=K(7763829,.45,.45),o=K(2237477,.55),s=K(8685704,.56,.5),c=[.1,-.1],l=[[-1.24,.19,.014],[.12,.19,.013],[1.24,.19,.014],[-.82,-2.49,.035],[-.54,-2.5,.019],[.92,-2.53,.025],[.52,-3.58,.029],[.32,-4.18,.031],[.48,-4.46,.017]],u;for(let d=-108;d<130;d+=22+n()*6){let f=5.4+n()*1.7;if(Math.abs(po(t,d))<9)continue;let p=Math.abs(d)<82;G(e,r,t,-7.5,d,t,f+.4,d,.148,9),U(e,a,t,f,d+.16,2.84,.12,.09),U(e,a,t,f-2.69,d+.17,2.17,.1,.1),U(e,a,t+.29,f-4.18,d+.19,1.15,.1,.09);for(let r of[-1,1]){if(G(e,a,t,f-1,d+.16,t+r*1.16,f,d+.16,.035,5),!p||n()<.27)continue;let c=t+r*.63;G(e,s,c,f-2.61,d,c,f-1.54,d,.36,10),G(e,a,c,f-1.55,d,c,f-1.45,d,.39,10);for(let t of[-1,1]){let n=t*.16;G(e,i,c+n,f-1.5,d,c+n,f-1.27,d,.061,6),G(e,o,c+n,f-1.27,d,c+n*2,f,d+.16,.017,5)}}if(p){U(e,s,t,f-3.48,d+.27,.57,.53,.29);for(let n=0;n<13;n++)U(e,a,t+c[n%2]*2,f-5.2+.36*n,d,.29,.033,.034);for(let n=0;n<8;n++)G(e,a,t,f-n*.76,d,t,f-n*.76+.07,d,.17)}for(let[r,a,s]of l){let c=t+r;if(a>-3&&G(e,i,c,f+a-.23,d+.16,c,f+a,d+.16,.062),!u)continue;let l=.28+s*11+n()*.18,m=p?7:4,h=e=>u.h+(f-u.h)*e+a-l*4*e*(1-e),g=d-u.z;for(let t=0;t<m;t++){let n=t/m,r=(t+1)/m;G(e,o,c,h(n),u.z+n*g+.16,c,h(r),u.z+r*g+.16,s,4)}}u={z:d,h:f}}}function rs(e,t){let n=Hn(`concrete_floor_worn_001`,0xa6a3a0,.84,.4),r=K(6513502,.55,.32),i=K(4670269,.88),a=K(0xaca9a1,.82),o=q(256,128,e=>{e.fillStyle=`#d7d4c0`,e.fillRect(0,0,256,128),e.fillStyle=`#292624`,e.font=`800 101px sans-serif`,e.fillText(`1 5`,81,96),e.fillRect(14,22,17,81),e.fillRect(41,22,11,81)}),s=Math.sign(t),c=t-s*.18;U(e,n,t-s*.28,-1.965,0,.39,.57,212);for(let l=-103.5;l<105;l+=3){let u=Math.abs(l-so(t))<10,d=u?-.87:0;if(U(e,n,t,-1.13+d*.5,l,.3,2.24+d,2.983),U(e,a,t,d,l,.346,.099,2.985),u){for(let n of[.01,-.42])G(e,r,t,n,l-1.5,t,n,l+1.5,.034);for(let n of[-1,0,1])G(e,r,t,-.88,l+n,t,.08,l+n,.029)}if(!(Math.abs(l)>84)){for(let t of[-.8,-.98])G(e,i,c,t,l-1.5,c,t,l+1.5,.04);U(e,r,t-s*.22,-.88,l,.09,.42,.088),(l-1.5)%24==0&&(U(e,r,t-s*.2,-.49,l,.09,.38,.55),U(e,o,t-s*.252,-.49,l,.51,.31,.01,0,-s*Math.PI/2))}}}function is(e,t){let n=Hn(`asphalt_02`,9144452,.86,.4),r=K(0xb7b4ae,.81),i=K(0xd8d5c3,.8),a=K(0x9c9e9d,.45,.52),o=K(0xffecd5,.47,0,1.21);$o(e);let s=ts(e,t);for(let[e,t,n]of[[-32,9.3,6.8],[-45,-9,7.3],[-53,9,7.6],[-74,8.7,5.6],[-100,-9,8],[-128,7.3,9.3],[-157,-7,8.7]]){let{x:r,z:i}=fo(e,t);s(r,ho(i),i,n)}for(let e of[-24,-29,-39,-42,-47,-53,-65,-72,-78,-87,-96,-115,-119,-133,-151,-156,-178,-189]){let{x:n,z:r}=fo(e,-9.1);s(n,ho(r),r,4.1+t()*3.1)}for(let e of[-30,-24,-18,-12,29,36,42,48])s(e,-7.44,-49+t()*3,9+t()*2.8);Un(e,n,0,0,516,182,5,-7.5);for(let t of[-1,1]){for(let r=91;r<471;r+=2)U(e,n,0,ho(t*(r+1))-.52,t*(r+1),516,1,2.01);for(let n=-99;n<=100;n+=12){let i=+(t===1);if(!(Math.abs(n-so(t*8+8))<20||_n[i].some(e=>n>e-1.4&&n<e+9.4))){for(let i of[-6,0,6])U(e,r,8+t*8+i,-4.66,n,1.24,5.56,1.84);U(e,r,8+t*8,-2.37,n,15.8,.79,2.38)}}}U(e,r,50,-7.39,4,8,.22,11);for(let e of[1,4,7])s(50,-7.29,e,6.8);for(let t=0;t<33;t++){let n=t*2*Math.PI/33;U(e,i,50+8*Math.sin(n),-7.47,4+9*Math.cos(n),1.13,.017,.112,0,n)}for(let t=0;t<8;t++)U(e,i,36+1.05*t,-7.45,6,.57,.034,4.51);for(let n of[1,-1]){let c=n===1?24.42:-8.36,l=c+n*4.8;rs(e,c),ns(e,c+n*2,t);for(let t of[-1,1])U(e,r,l+t*3.44,-7.443,0,1.44,.14,278),U(e,i,l+t*2.58,-7.485,0,.132,.02,278);for(let t of[-46,18,42])for(let n=-3;n<=3;n++)U(e,i,l+n*.7,-7.463,t,.37,.019,2.94);for(let r=-85;r<96;r+=16.5){let i=l+n*3.53;Math.abs(r+2.7-so(i))<16||(G(e,a,i,-7.5,r,i,-.41,r,.081),G(e,a,i,-.53,r,i-n*1.46,-.04,r,.055),U(e,a,i-n*1.49,-.08,r,.74,.16,.37),U(e,o,i-n*1.49,-.17,r,.625,.068,.33),s(i,-7.36,r+5.4,6.61+t()*3.14))}}let c=K(4014400,.7,.34),l=K(8947579),u=K(8801592),d=Hn(`asphalt_02`,5789785,.94,.4);for(let[t,[n,i,o]]of[[-91,-34.6,3.1],[-76,-32.25,1.76],[-63.25,-33.4,2.95],[-43.75,-32,1.27],[-31.74,-34.5,2.03],[-12.75,-34.4,1.33],[12.12,-28.25,2.91],[60.73,-29,1.4],[73.25,-32,1.26],[87.74,-35.9,3.1],[108,-36.65,2.68]].entries()){let f=ho(n),p=o/2,m=-18-i,h=t%2?-1:1,g=(ho(n+p)-ho(n-p))/o;U(e,d,i+m/2,f-.019,n,m,.114,o,-Math.atan(g));for(let t of[-1,1]){let a=t*(p-.065),o=f+a*g;U(e,r,i+m/2,o+.059,n+a,m,.087,.129),U(e,c,i+m/2,o+.04,n+a-t*.151,m,.009,.075)}let _=h*(p-.094),v=f+_*g;U(e,l,i+2.4,v+.51,n+_,4.8,.94,.171),U(e,r,i+2.4,v+.994,n+_,4.87,.092,.21);for(let t=0;t<=4;t++)U(e,a,i+1.2*t,v+1.38,n+_,.041,.72,.045);for(let t of[1.22,1.73])U(e,a,i+2.4,v+t,n+_,4.85,.043,.05);if(o<2)continue;let y=n-h*(p-.43);U(e,u,i+1.55,f+.22+g*(y-n),y,2.21,.4,.66),s(i+1.55,f+.38,y,2.63+t%3*.47),U(e,l,i+5.84,v+.673,n+_-h*.25,1.08,1.24,.44),U(e,a,i+5.84,v+1.31,n+_-h*.25,1.16,.046,.53);for(let t=0;t<4;t++)U(e,c,i+6.386,v+.32+t*.068,n+_-h*.25,.021,.034,.28)}}var as=Math.PI*.5;function os(e,t){let n=document.createElement(`canvas`);n.width=768,n.height=1024;let r=n.getContext(`2d`);r.fillStyle=bo[t],r.fillRect(0,0,n.width,n.height);let i=t===6?12:6,a=n.width/i,o=t===4?22:t===6?2:12;for(let n=0;n<12;n++){let s=Math.floor(n*1024/12);for(let t=0;t<i;t++){let n=t*a,i=44+e()*78;r.fillStyle=e()<.06?`#ce9e62`:`rgb(${i},${i+12},${i+17})`,r.fillRect(n+o,s+8,a-2*o,59),r.fillStyle=`#121f239b`,r.fillRect(n+o,s+8,a-2*o,6),r.fillStyle=`#ccccbe`,r.fillRect(n+a/2-2,s+8,3,59)}r.fillStyle=`#0b0d1055`,r.fillRect(0,s,768,t===4?20:5),r.fillStyle=`#f0efdb`,r.fillRect(0,s-5,768,4)}return new T({map:So(r),roughness:.48,metalness:.24})}function ss(){return q(240,164,e=>{e.fillStyle=`#bcbaaf`,e.fillRect(0,0,240,164),e.fillStyle=`#464742`,e.beginPath(),e.arc(86,82,76,0,Math.PI*2),e.fill(),e.strokeStyle=`#adaea3`,e.lineWidth=2;for(let t=8;t<80;t+=6)e.beginPath(),e.arc(86,82,t,0,2*Math.PI),e.stroke();e.fillStyle=`#727573`,e.fillRect(174,0,2,164),e.fillStyle=`#467793`,e.fillRect(190,20,40,8),e.fillStyle=`#efe6cf`,e.fillRect(190,34,40,22)})}async function cs(e){let t=J(240614),n=(e,n)=>e+(n-e)*t(),r=e=>Math.floor(t()*e),{facade:i,sign:a,projectingSign:o}=Mo(J(322)),s=K(6908262,.48,.6),c=K(0xd2cfc0,.7,.21),l=K(4670013,.82),u=K(0xb8b8b0,.35,.67),d=K(9212304,.73,.15),f=K(4280411,.3,.42),p=K(5592920,.47,.47),m=bo.map(e=>K(e,.85,.04)),h=K(0xe9e6d9),g=ss(),_=new j,v=[1,4,5,6].map(e=>os(t,e));function y(e,t,n,r){let i=Math.min(6.1,t*.78),o=i*.25;for(let t of[-.43,0,.43]){let r=t*i;U(e,s,r,n+o*.5+.42,-.6,.095,o+.92,.11),G(e,s,r,n+o+.68,-.6,r,n,-2.4,.048,4),G(e,p,r,n+o+.79,-.56,r,n+o+1.14,.12,.032,5),U(e,l,r,n+o+1.07,.16,.44,.1,.18,-.35)}U(e,s,0,n+o*.5+.78,-.46,i+.09,o+.09,.2),a(e,r,0,n+o*.5+.78,-.349,i,o)}function b(e,r,i,a,o){let f=(t()<.5?1:-1)*r*.24;if(t()<.72){let l=n(1.85,2.65);if(U(e,m[o],f,a+l/2,-.62*i,r*.32,l,3.25),U(e,d,f,a+l,-.62*i,r*.32+.22,.12,3.46),U(e,s,f,a+.93,-.62*i+1.67,.88,1.86,.09),t()<.44){let t=a+l,n=-.62*i,r=.2;for(let i of[.25,1.05,1.85])G(e,c,f,t+r,n,f,t+i,n,.93,12),r=i+.08,G(e,u,f,t+i,n,f,t+r,n,.97,12);G(e,c,f,t+r,n,f,t+2,n,.93,12)}}if(t()<.65){G(e,s,-f,a,-i*.53,-f,a+2.8,-i*.53,.04);for(let t of[a+1.9,a+2.5]){let n=-.53*i;G(e,s,-f-.81,t,n,-f+.59,t,n,.026,4);for(let r=0;r<6;r++)G(e,s,-f-.75+r*.24,t,n-.43,-f-.75+r*.24,t,n+.43,.014,4)}}for(let t=0;t<3;t++)U(e,d,-f,a+.44,-1.6-1.15*t,1.5,.9,.88),U(e,l,-f,a+.9,-1.6-1.15*t,1.32,.06,.71)}function x(e,i,a,o,s,l){let d=1.155;U(e,m[l],0,o+.05,d/2,i,.21,d),U(e,l===0||l===2?f:m[l],0,o+.68,1.105,i,.84,.115),U(e,u,0,o+1.24,1.1,i+.06,.06,.07);for(let d=0;d<=a;d++){let h=(d/a-.5)*i;if(U(e,p,h,o+.72,1.165,.06,1.09,.059),d===0||d===a?U(e,m[l],h,o+s/2,.54,.15,s,1.14):U(e,c,h,o+s*.4,.56,.04,s*.77,.95),!(d===a||t()>.26)){U(e,u,h+1.2,o+1.79,.74,1.82,.05,.05);for(let t=0;t<3;t++)U(e,[c,f,m[7]][r(3)],h+.67+.53*t,o+1.44,.77,.45,.74,.055,n(-.15,.15))}}}let S=0;function C([l,f,p,_,v,C,w,T,E=0],O,ee=-1){let te=Math.sign(l-8),k=new D;e.add(k),k.name=`block:`+(T||w),k.position.set(l,ho(f),f),ee>=0&&(k.userData.infill=!0),k.rotation.y=-te*as+E;let ne=w!==`flats`,A=w===`site`,re=T===`フレル・ウィズ自由が丘`?22:0,j=re?re/v:ne?n(3.2,3.48):n(2.84,3.14),M=v*j,ie=Math.max(2,Math.round(p/n(2.45,3.46))),ae=Math.round(_/3.43),N=!ne,oe=w===`retail`&&!T,se=O&&l<0&&l>-126&&p<40,ce=ee>=0?go.length+ee:se?go.findIndex(e=>e[0]===l&&e[1]===f):-1;if(i(k,C*8+7,0,M/2,-_,p,M,Math.PI),ee>=0&&Math.abs(f)+p/2>91&&U(k,d,0,-.23,-_/2,p,.46,_),U(k,d,0,M+.045,-.5*_,p+.45,.21,_+.38),O){if(U(k,m[C],0,M+.33,.02,p+.1,.54,.17),U(k,s,0,M+.59,.02,p+.17,.079,.22),t()<.91&&b(k,p,_,M,C),G(k,s,-.48*p,.14,.11,-.48*p,M+.37,.11,.078),G(k,u,.478*p,.14,.1,.478*p,M+.4,.1,.05),ne)for(let e=0;e<=ie;e++){let t=p*(e/ie-.5);U(k,C===6?u:m[C],t,M/2,.094,.153,M+.12,.32)}}else U(k,d,.21*p,M+.98,-.61*_,.37*p,1.96,4);for(let e=0;e<v;e++){let n=j*e,a=n+j/2;for(let o=0;o<ie;o++){let s=p*((o+.5)/ie-.5),l=!ne&&t()<.12?5:r(5);if(se&&e>0&&e<5&&Math.abs(s)<p*.46&&((o+ce)%3==1||e===2&&o===0)?Lo(k,s,a,p/ie,j,C,ne,ce*7+o*2+e):i(k,C*8+l,s,a,0,p/ie,j),se&&!N&&e>0&&o===ie-1&&C%2==0){let e=s+p/ie*.2;U(k,c,e,n+.39,.21,.83,.58,.41),U(k,g,e,n+.39,.421,.78,.54,.02),G(k,c,e+.4,n+.36,.22,e+.62,n+1.55,.08,.047)}}for(let e of[-1,1])for(let t=0;t<ae;t++){let n=ne||t===0?r(5):t%2==0?6:7;i(k,C*8+n,e*p/2,a,-_*(t+.5)/ae,_/ae,j,e*as)}O&&(N&&e>0?x(k,p,ie,n,j,C):(U(k,C===4?m[4]:d,0,n+.17,.12,p+.2,.25,.31),U(k,u,0,n+j-.38,.11,p+.12,.08,.28)))}if(se&&zo(k,ce,p,_,M,j,v,g),O){for(let e=0;e<ie;e++){let t=p*((e+.5)/ie-.5);for(let n=1;n<Math.min(v,6);n++){let r=(n+.5)*j;for(let e of[-1,1])U(k,u,t+e*p/ie*.37,r,.06,.052,j*.62,.14);if(U(k,s,t,r-j*.31,.093,p/ie*.76,.092,.239),ne&&e%3==1)for(let e=0;e<6;e++)U(k,c,t,r+.77-.09*e,.075,p/ie*.71,.042,.073,.26)}}if(w===`school`||A||C===4)for(let e=0;e<v-1;e++){let t=e%2?-1:1,n=p*.41;U(k,d,n,e*j,1.41,2.05,.15,2.89);for(let r=0;r<14;r++)U(k,s,n+r*-.18,(e+(r+1)/14)*j,1.39+.52*t,.26,.086,1.01);G(k,s,n,1+e*j,1.39+1.04*t,n-2.52,1+(e+1)*j,1.39+1.04*t,.042),U(k,s,n+.67,(e+.5)*j,2.36,.112,j,.114)}if(A){for(let e=0;e<5;e++)U(k,m[0],0,j*(e+.12),1.15,p+.8,.83,2.41);for(let e=0;e<14;e++)U(k,c,p*(e/14-.46),1.48,2.71,p/14-.04,2.96,.13);for(let e=0;e<32;e++)U(k,s,p*(e/32-.48),M/2,.315,.116,M,.21)}if(T){let e=q(1536,224,e=>{X(e,w===`school`?`#faf8ed`:A?`#393735`:`#872431`,0,0,1536,224),Z(e,T,768,118,A?94:Math.min(145,Math.floor(1450/T.length)),w===`school`?`#a51e30`:`#f4eddb`)}),t=A?j*3.45:M-.83,n=Math.min(p*.82,A?17:11),r=A?2.39:.52;if(U(k,s,0,t,r,n+.19,n*.154,.25),dr(k,e,0,t,r+.138,n,n*.146),w===`school`)for(let[e,t]of[...T].entries())U(k,h,0,M-3-e*1.32,.37,1.38,1.33,.4),dr(k,q(192,192,e=>{X(e,`white`,0,0,192,192),Z(e,t,96,99,145,`#ac1731`)}),0,M-3-e*1.32,.582,1.25,1.25)}}if(O&&oe){let e=S++%12,n=K([7046247,9000258,0xe9deba,3692891][e%4],.77),r=p*.78;U(k,n,0,2.82,.77,r,.074,1.31,.29),U(k,n,0,2.55,1.39,r,.21,.038);for(let e of[-.47,.47])G(k,u,e*r,2.18,.06,e*r,2.61,1.36,.027);if(M<13&&t()<.27&&!(te>0&&f<-8&&f>-45)||te>0&&f>-20&&f<-12)y(k,p,M,e);else{let t=Math.min(p-.86,4.8),n=Math.min((3+e%2)*j,M-1.04);U(k,s,0,n,.46,t+.1,t*.25+.1,.28),a(k,e,0,n,.612,t,t*.25)}let i=(t()<.5?1:-1)*(p*.5-.23),c=Math.min(M-2.32,8.5+e%4*.41);for(let e of[-1.7,1.7])U(k,s,i,c+e,.23,.11,.1,.56);U(k,s,i,c,.82,.28,4.67,1.14);for(let t of[1,-1])o(k,e,i+t*.149,c,.82,1.08,4.52,t*as)}}for(let e of go)C(e,e[0]>-126);for(let t of[-1,1]){await Pi();for(let e=-240;e<240;e+=18){let i=Math.abs(e)>162,a=xa(e)+(t===1?i?32:59:i?-16:-48);t===1&&e>-30&&e<44||Math.abs(po(a,e))<30||t===-1&&e>=10&&e<30||C([a,t<0&&e===-168?e-3:e,n(9,16),11,i?2+r(3):3+r(4),r(8),`flats`],!1)}for(let i=0;i<5;i++)for(let a=-390;a<400;a+=23){let o=8+xa(a)+t*((Math.abs(a)<170?95:Math.abs(a)>250?26:56)+i*28+n(0,5));if(Math.abs(po(o,a))<23)continue;let s=Math.abs(a)<128?n(11,29):n(7,15),c=new P(_,v[r(4)]),[l,u,f]=t<0?yo[i+`/`+a]??[0,0]:[0,0],p=n(13,22),m=n(12,19),h=ho(a+u);c.position.set(o+l,h+s/2-.5,a+u),c.scale.set(f??p,s+1,f??m),c.name=`skyline`,e.add(c),U(e,d,o+l+(f?1:2),h+s+.83,a+u+1,6,1.7,7)}}await Pi(),is(e,J(2966));for(let[e,t]of vo.entries())C(t,!0,e)}var ls=4,us=4160;function ds(e){us=Math.max(1024,Math.min(4160,e))}var fs=new WeakMap,ps=1;function ms(e){let t=[...e].sort((e,t)=>t.w*t.h-e.w*e.h||Math.max(t.w,t.h)-Math.max(e.w,e.h)),n=[],r=(e,t)=>{let n=[];for(let r of e)t.x>=r.x+r.w||t.x+t.w<=r.x||t.y>=r.y+r.h||t.y+t.h<=r.y?n.push(r):(t.x>r.x&&n.push({x:r.x,y:r.y,w:t.x-r.x,h:r.h}),t.x+t.w<r.x+r.w&&n.push({x:t.x+t.w,y:r.y,w:r.x+r.w-(t.x+t.w),h:r.h}),t.y>r.y&&n.push({x:r.x,y:r.y,w:r.w,h:t.y-r.y}),t.y+t.h<r.y+r.h&&n.push({x:r.x,y:t.y+t.h,w:r.w,h:r.y+r.h-(t.y+t.h)}));let r=[];for(let e=0;e<n.length;e++){let t=n[e],i=!1;for(let r=0;r<n.length;r++){if(e===r)continue;let a=n[r];if(t.x>=a.x&&t.y>=a.y&&t.x+t.w<=a.x+a.w&&t.y+t.h<=a.y+a.h){i=!0;break}}i||r.push(t)}return r};for(let e of t){let t=e.w+8,i=e.h+8,a=null,o=null,s=1/0,c=1/0;for(let e of n)for(let n of e.free)if(t<=n.w&&i<=n.h){let t=n.y+i;(t<s||t===s&&n.x<c)&&(s=t,c=n.x,a=e,o=n)}a||(a={free:[{x:0,y:0,w:us,h:us}],placements:[],maxX:0,maxY:0},n.push(a),o=a.free[0]);let l={x:o.x,y:o.y,w:t,h:i};a.placements.push({tex:e.tex,x:l.x+ls,y:l.y+ls,w:e.w,h:e.h}),l.x+t>a.maxX&&(a.maxX=l.x+t),l.y+i>a.maxY&&(a.maxY=l.y+i),a.free=r(a.free,l)}return n.map(e=>({placements:e.placements,width:Math.min(us,Math.max(16,Math.ceil(e.maxX/16)*16)),height:Math.min(us,Math.max(16,Math.ceil(e.maxY/16)*16))}))}function hs(e){let t=e.filter(e=>!fs.has(e));if(!t.length)return;let n=ms(t.map(e=>{let t=e.image;return{tex:e,w:t.width,h:t.height}}));for(let e of n){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`),r=new xe(t);r.colorSpace=x,r.anisotropy=8;let i=ps++;for(let{tex:t,x:a,y:o,w:s,h:c}of e.placements){let l=t.image,u=ls;n.drawImage(l,0,0,s,c,a,o,s,c),n.drawImage(l,0,0,s,1,a,o-u,s,u),n.drawImage(l,0,c-1,s,1,a,o+c,s,u),n.drawImage(l,0,0,1,c,a-u,o,u,c),n.drawImage(l,s-1,0,1,c,a+s,o,u,c),n.drawImage(l,0,0,1,1,a-u,o-u,u,u),n.drawImage(l,s-1,0,1,1,a+s,o-u,u,u),n.drawImage(l,0,c-1,1,1,a-u,o+c,u,u),n.drawImage(l,s-1,c-1,1,1,a+s,o+c,u,u),fs.set(t,{atlas:r,id:i,x:a,y:o,w:s,h:c,aw:e.width,ah:e.height})}}}function gs(e){if(!(e instanceof T))return!1;let t=e.map;if(!(t instanceof xe)||t.colorSpace!==`srgb`||!t.flipY)return!1;let n=t.image;return!(!n||n.width+8>us||n.height+8>us||e.normalMap||e.roughnessMap||e.aoMap||e.alphaMap||e.metalnessMap||e.transparent||e.alphaTest||e.vertexColors||e.userData.organic||e.emissiveMap&&(e.emissiveMap!==t||e.emissive.getHex()!==0xffffff)||!e.emissiveMap&&e.emissiveIntensity>0&&e.emissive.getHex()!==0)}function _s(e){let t=e.attributes.uv;if(!t)return!1;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);if(n<-.001||n>1.001||r<-.001||r>1.001)return!1}return!0}async function vs(e){let{meshes:t,material:n,tint:r,atlasSlots:i,emissiveAttr:a}=e,o=0,s=0;for(let{geometry:e}of t)o+=e.attributes.position.count,s+=e.index?.count??e.attributes.position.count;let c=new Float32Array(o*3),l=new Int16Array(o*3),u=r?new Uint8Array(o*2):new Float32Array(o*2),d=r?new Uint16Array(o*3):n.vertexColors?new Float32Array(o*3):null,f=a?new Float32Array(o):null,p=o>65535?new Uint32Array(s):new Uint16Array(s),m=new N,h=new De,g=0,_=0,v=1e5;for(let{geometry:e,matrixWorld:n,material:o}of t){g>=v&&(await Pi(),v=g+1e5),e.attributes.normal||e.computeVertexNormals();let{position:t,normal:s,uv:y,color:b}=e.attributes,x=o,{color:S,roughness:C,metalness:w}=x,T=i?.get(x.map),E=Math.round(C*10),D=Math.round(w*10);h.getNormalMatrix(n);for(let e=0;e<t.count;e++){let i=(g+e)*3;if(m.fromBufferAttribute(t,e).applyMatrix4(n).toArray(c,i),m.fromBufferAttribute(s,e).applyNormalMatrix(h),l[i]=Math.round(m.x*32767),l[i+1]=Math.round(m.y*32767),l[i+2]=Math.round(m.z*32767),r)a?(u[(g+e)*2]=Math.round(C*255),u[(g+e)*2+1]=Math.round(w*255)):(u[(g+e)*2]=Math.round(E*25.5),u[(g+e)*2+1]=Math.round(D*25.5));else if(y&&T){let t=Math.max(0,Math.min(1,y.getX(e))),n=Math.max(0,Math.min(1,y.getY(e)));u[(g+e)*2]=(T.x+t*T.w)/T.aw,u[(g+e)*2+1]=(T.ah-T.y-T.h+n*T.h)/T.ah}else y&&(u[(g+e)*2]=y.getX(e),u[(g+e)*2+1]=y.getY(e));f&&(f[g+e]=x.emissiveIntensity),d&&(r?(d[i]=Math.round(S.r*65535),d[i+1]=Math.round(S.g*65535),d[i+2]=Math.round(S.b*65535)):b?m.fromBufferAttribute(b,e).toArray(d,i):d.fill(1,i,i+3))}let O=e.index?.count??t.count,ee=n.determinant()<0;for(let t=0;t<O;t+=3){p[_++]=g+(e.index?.getX(t)??t);let n=g+(e.index?.getX(t+1)??t+1),r=g+(e.index?.getX(t+2)??t+2);p[_++]=ee?r:n,p[_++]=ee?n:r}g+=t.count}let y=new Oe;return y.setIndex(new Te(p,1)),y.setAttribute(`position`,new Te(c,3)),y.setAttribute(`normal`,new Te(l,3,!0)),y.setAttribute(`uv`,new Te(u,2,r)),d&&y.setAttribute(`color`,new Te(d,3,r)),f&&y.setAttribute(`emissiveGain`,new Te(f,1)),new P(y,n)}async function ys(e){let t=new Map,n=new D,r=[],i=new Set,a=new Set;e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof P))return;let t=e.material;if(e instanceof k||Array.isArray(t)){let t=e.clone(!1);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,n.add(t)}else if(r.push(e),gs(t)){let n=t.map;_s(e.geometry)?i.add(n):a.add(n)}});for(let e of a)i.delete(e);hs([...i]);for(let e of r){let n=e.material,r=n instanceof T&&!n.map&&!n.emissiveIntensity&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic,a=gs(n)&&i.has(n.map)?fs.get(n.map):void 0;if(a){let r=n,i=!!(r.emissiveMap&&r.emissiveIntensity>0),o=[`atlas`,a.id,r.userData.finish||``,r.side,r.polygonOffset,r.polygonOffsetUnits,r.roughness,r.metalness,r.color.getHex(),+!!i].join(`/`);if(!t.has(o)){let e=new T({map:a.atlas,color:r.color.clone(),roughness:r.roughness,metalness:r.metalness,side:r.side,polygonOffset:r.polygonOffset,polygonOffsetFactor:r.polygonOffsetFactor,polygonOffsetUnits:r.polygonOffsetUnits,emissiveMap:i?a.atlas:null,emissive:i?0xffffff:0,emissiveIntensity:+!!i});e.userData={...r.userData,atlasEmissive:i},t.set(o,{meshes:[],material:e,tint:!1,atlasSlots:new Map,emissiveAttr:i})}let s=t.get(o);s.atlasSlots.set(r.map,a),s.meshes.push(e);continue}if(n instanceof T&&!n.map&&n.emissiveIntensity>0&&n.emissive.getHex()===n.color.getHex()&&!n.emissiveMap&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic){let r=`paintEm/`+n.side;if(!t.has(r)){let e=new T({side:n.side,vertexColors:!0,emissive:0xffffff,emissiveIntensity:1});e.userData={finish:`paint`,paintEmissive:!0},t.set(r,{meshes:[],material:e,tint:!0,emissiveAttr:!0})}t.get(r).meshes.push(e);continue}let o=r?`paint/`+n.side:n.uuid;if(!t.has(o)){let e=r?new T({side:n.side,vertexColors:!0}):n;r&&(e.userData.finish=`paint`),t.set(o,{meshes:[],material:e,tint:r})}t.get(o).meshes.push(e)}await Pi();let o=performance.now();for(let e of t.values())n.add(await vs(e)),performance.now()-o>16&&(await Pi(),o=performance.now());return n.traverse(e=>{e instanceof P&&(e.castShadow=!e.material.transparent,e.receiveShadow=!0,e.matrixAutoUpdate=!1)}),n}function bs(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=J(2618),r=(e,n,r,i,a,o)=>{t.lineWidth=a,t.strokeStyle=o,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(.62*e+.38*r,.38*n+.62*i,r,i),t.stroke()};function i(e){t.fillStyle=`#ebedc8`,t.beginPath(),t.moveTo(256,457);for(let n of[-1,1])t.moveTo(256,457),e?(t.bezierCurveTo(256+n*57,493,256+n*137,439,256+n*232,430),t.quadraticCurveTo(256+n*205,356,256+n*155,289),t.quadraticCurveTo(256+n*150,254,256+n*221,241),t.quadraticCurveTo(256+n*150,193,256+n*95,191),t.quadraticCurveTo(256+n*53,180,256,9)):t.bezierCurveTo(256+n*295,392,256+n*241,176,256,9),t.closePath();t.fill(),t.save(),t.clip();for(let n of[1,-1]){let i=t.createLinearGradient(256,0,256+n*226,0);i.addColorStop(0,`#232d2188`),i.addColorStop(.31,n===1?`#66755561`:`#52603c27`),i.addColorStop(1,`#78835112`),t.fillStyle=i,t.fillRect(256,0,n*247,512);for(let e=0;e<19;e++){let t=454-e*22,i=256+n*(50+Math.sin(e*.19)*192);r(256,t,i,t-114,1.77,`#f6edbb6e`);for(let e=1;e<7;e++){let a=256+(i-256)*e/7;r(a,t-114*e/7,a+n*41,t-114*e/7-14,.88,`#f4e9a957`)}}if(e)for(let[e,t]of[[219,429],[218,239],[145,282]])r(256,453,256+n*e,t,5,`#fafadfbb`)}for(let e=0;e<22e3;e++)t.fillStyle=n()<.56?`#1d311025`:`#fdfcb930`,t.fillRect(n()*512,n()*512,1+n()**5*8,2+n()**5*6);t.restore(),r(256,510,256,20,5,`#fffecc`),r(259,450,259,21,2,`#4a582964`)}i(!0),t.save(),t.translate(512,0),i(!1),t.restore(),t.save(),t.translate(0,512);for(let e=0;e<27;e++){let i=443-e*15.6,a=(.46+.54*Math.sin((e+1)/28*Math.PI))*(1-e/33)*234;for(let o of[-1,1]){t.save(),t.translate(256,i+n()*6),t.scale(o,1),t.rotate(-.32-e*.02);let s=a*(.84+n()*.22);for(let e=0;e<19;e++){let t=s*e/20,i=(1-e/23)*(.7+n()*.5);r(t,0,t+s*.09,-13*i,7*i,`#c9d5a3`),r(t,0,t+s*.09,12*i,6*i,`#acb483`)}r(0,0,s,0,2,`#e6e8ae`),t.restore()}}r(256,510,256,8,5,`#b4ab6d`),t.restore(),t.translate(512,512);for(let e=0;e<66;e++){let e=130+n()*252,r=17+n()**1.23*300,i=(e-256)*.64+n()*154-77,a=2+n()*6,o=t.createLinearGradient(0,r,0,510);o.addColorStop(0,n()<.22?`#fffac0`:`#e8f2cf`),o.addColorStop(.51,`#bec691`),o.addColorStop(1,`#393924`),t.fillStyle=o,t.beginPath(),t.moveTo(e,510),t.quadraticCurveTo(e+i*.18,r+44,e+i,r),t.quadraticCurveTo(e+i*.18+a,r+48,e+a,510),t.fill()}let a=new xe(e);a.colorSpace=x,a.anisotropy=4;let o=new T({map:a,roughness:.8,vertexColors:!0,alphaTest:.34,side:2});return o.userData={organic:!0,sway:!0,finish:`groundcover`},o}var xs=[[1,-93,-84],[-1,-82,-64],[1,-72,-59],[-1,-55,-49],[1,51,62],[-1,57,70],[1,69,78],[-1,82,94],[1,88,96],[1,-44,-32],[1,-25,-15],[1,-10.3,-4.7],[1,-1.4,2.52],[1,4.21,13.48],[1,19,24],[1,29,45],[-1,-39,-33],[-1,-30,-21],[-1,-6.1,2.19],[-1,7.66,11.64],[-1,14.7,17.1],[-1,23,36],[-1,42,50]];function Ss(e){return e?xs.map(([e,t,n])=>[-e,-n,-t]):xs}function Cs(e){let t=Number(!!e.position.x),n=J(823+t),r=Ss(t),i=(e,t)=>r.some(([n,r,i])=>n*e>0&&t>r&&t<i),a=K(5850163,.81,.41),o=K(2565152,.82,.07),s=K(9520678,.8,.32);for(let t of[...e.children]){if(!(t instanceof P))continue;let{x:r,y:a,z:o}=t.position;if(a<3.12||a>4.36||Math.abs(r)>4.24)continue;let s=t.scale;a>4.1&&t.geometry.type===`BoxGeometry`&&s.x>4.19&&s.y<.06&&(i(r,o)||n()<.19?t.visible=!1:n()<.31&&(t.rotation.x=(n()-.5)*.36,t.position.y+=.045));let c=Math.sign(r);if((Math.abs(r)>4.1||Math.abs(Math.abs(r)-2.24)<.001)&&s.z>90&&t.geometry.type===`BoxGeometry`){t.visible=!1;for(let n=-97;n<98;n+=2)i(r,n)||U(e,t.material,r,a,n,s.x,s.y,1.998)}if(Math.abs(r)>2.77&&Math.abs(r)<3.15&&a<3.76&&s.z<5&&s.y<3){let e=Math.floor(o/4)*4+2;(i(r,e)||Math.sin(e*19+c*63)>.35)&&(t.visible=!1)}a>3.94&&s.x>4&&s.z<.06&&i(r,o)&&n()<.89&&(t.visible=!1)}for(let[t,i,c]of r){let r=t*3.27,l=c-i;for(let r=0;r<5;r++){let o=i+.15+n()*.8,c=t*(.7+r*.72),l=.24+n()*.89,u=.36+n()*.89,d=l/Math.sin(u),f=o+d*Math.cos(u);U(e,r===3?s:a,c,4.01-l/2,(o+f)/2,.45+n()*.23,.031,d,u,0,t*.053);for(let t=-2;t<=2;t++)G(e,a,c+t*.102,4.032,o,c+t*.102,4.032-l,f,.016,5)}let u=i+l*.56,d=t*(.16+n()*.3),f=new D;f.position.set(t*2.96,3.03,u),f.rotation.x=d,f.rotation.y=t*.22,e.add(f),U(f,a,0,0,0,.19,.085,2.51),G(f,K(0xaeab95,.72),-.055,-.065,-1.206,-.055,-.065,1.206,.022);for(let t of[-1,1]){let n=new N(0,.025,t*1.12).applyEuler(f.rotation).add(f.position);G(e,o,n.x,n.y,n.z,r,4.067,n.z+.18,.014),U(f,s,0,-.051,1.218*t,.19,.089,.046)}for(let r=0;r<4;r++){let a=1.53+n()*(l*.63),s=i+.35+n()*(l-a-.4),c=(r<2?4.078:1.3)*t,u=.46+n()*(r<2?2.09:.72),d=Array.from({length:8},(e,t)=>{let n=t/7;return new N(c+.35*Math.sin(n*3.1+r)*4*n*(1-n),(r<2?4.06:3.31)-u*n*(1-n)*4,s+a*n)});e.add(new P(new ne(new Ae(d),14,.009+.009*n(),5),o))}}}function ws(e){let t=Number(!!e.position.x),n=J(87008+e.position.x),r=(e,t)=>e+n()*(t-e),i=[5657418,8747885,5789513,9602677].map(e=>K(e,.96,.01)),a=K(6110502,.94,.43),o=Array.from({length:9},()=>{let e=new _e(1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.84+.27*Math.sin((n+r*29+i*53)*12);t.setXYZ(e,n*a,r*a,i*a)}return e.computeVertexNormals(),e});for(let s=0;s<175;s++){let c=(n()>.5?1:-1)*(s%3?r(3.22,4.02):r(.22,.74)),l=s%3?r(-99,99):Math.round(r(-12,12))*8+r(-.75,.75);if(Math.abs(c)<1.6&&bn(t,l))continue;let u=Math.abs(c)>3||Math.abs(c)<.62,d=u?r(.074,.198):r(.034,.12);for(let a=0;a<13;a++){let s=d*r(.12,1)*(1-a/16),u=n()*6.283,f=a*.055,p=new P(o[Math.floor(n()*o.length)],i[Math.floor(n()*4)]);p.rotation.set(r(-.41,.41),u,r(-.6,.6)),p.position.set(c+Math.cos(u)*f,.003+s*.17,l+Math.sin(u)*f),p.scale.set(s,s*r(.28,.73),s*r(.46,1.54)),!e.position.x&&un(p.position.z,.5)&&(p.position.x=Math.max(p.position.x,-4.24+1.6*s)),(Math.abs(p.position.x)>1.62+1.75*s||!bn(t,p.position.z,1.75*s))&&e.add(p)}if(u&&n()<.117){let n=r(.48,1.57),i=r(-.7,.7);for(let o=0;o<4;o++){let s=r(-.056,.086);(Math.abs(c)>2.5||!bn(t,l,n/2+.04))&&U(e,a,c+o*.058,.053+o*.005,l,.061,.017,n,s,i,o%2?.43:-.43)}}}for(let t of[-32,-15,13.48,29,45]){let n=t%2?1:-1;U(e,a,n*3.06,.12,t,.11,.14,2.45,.036,.28),G(e,a,n*3.29,.03,t-1.05,n*2.53,.24,t+.83,.018);for(let r=0;r<4;r++)U(e,i[1],n*3.03,.106,t+.216*r,.773,.024,.213,0,.45,.22)}}var Ts=-1.245,Es=.008,Ds=new N(.66,.28,.19),Os=lt(-1e3).setGroup(Xe),ks=lt(!0),As=384,js=8192,{sin:Ms,cos:Ns,abs:Ps,max:Fs,min:Is}=Math,Ls=new Map;function Rs(e,t,n,r,i){let a=n/r;for(let o=Math.floor(t-r-.7/a);o<=t+r+.7/a;o++)Ls.has(o)||Ls.set(o,[]),Ls.get(o).push([e,t,n,a,i])}for(let e of[-1,1])for(let t=-16;t<=16;t++){let n=t*4.41+e*2.5,r=t*6.32+Ms(n)*.87+(e<0?1.14:0),i=e*(2.13+.54*Ms(n*1.62));t!==1&&t!==0&&(Rs(i,r,.75+.26*Ns(n*1.41),1.63+.48*Ms(n),.2*Ns(n)),Rs(i-.67*e,r+.82,.34,.83,-.31),Rs(i+.44*e,r-2.41,.34,.44,.17))}Rs(2.88,8.02,.77,1.44,.19),Rs(2.29,6.15,.85,2.09,-.18),Rs(1.26,6.76,.49,.83,.09),Rs(2.59,9.66,.81,1.28,.07),Rs(1.78,.1,.72,1.17,.23),Rs(2.64,-.43,.33,.58,.09),Rs(-2.17,6.44,1.02,1.72,.32),Rs(-2.76,8.34,.57,.47,.02),Rs(-1.45,3.55,.38,.51,0),Rs(-2.53,.15,.91,1.92,-.25),Rs(.87,-4.98,.47,.91,.036),Rs(.69,8.01,.56,.85,-.11);var zs=[[2.84,9.74,.35,1.07,.12],[2.51,9.29,.27,.69,-.11],[2.77,5.8,.43,1.24,.17],[2.05,6.89,.21,.35,.05],[.6,8.17,.26,.52,.12],[.58,.03,.22,.43,-.08],[-2.91,14.19,.34,.86,-.11],[-2.72,6.24,.39,1.33,-.1],[-2.34,5.72,.21,.45,.03],[-2.89,-3.45,.34,.82,.26],[2.59,-6.1,.31,.64,.17],[2.9,-1.23,.28,.59,-.1]];for(let e of[-1,1])for(let t=-5;t<=5;t++){if(!t)continue;let n=18*t+Math.sin(7*t+e)*3;zs.push([e*(2.43+.4*Math.sin(t)),n,.35+.14*Ns(t),1.03+.43*Ms(t),.19*e])}function Bs(e,t){e>8.03&&(e=16.06-e,t=-t);let n=-.63;for(let[r,i,a,o,s]of zs){let c=t-i;if(Ps(c)>o+.61)continue;let l=e-r-c*s,u=c*a/o;n=Fs(n,a-Math.sqrt(l*l+u*u))}return n+.046*Ms(t*7.13+e*10.8)+.021*Ns(e*23.8-t*17.21)+.016*Ns(e*58.3+t*27.9)}var Vs=[];function Hs(e,t){e>8.03&&(e=16.06-e,t=-t);let n=-.66;for(let[r,i,a,o,s]of Ls.get(Math.floor(t))??Vs){let c=e-r-(t-i)*s,l=(t-i)*o;n=Fs(n,a-Math.sqrt(c*c+l*l))}return Ps(n)<.56&&(n+=.123*Ms(t*4.34+e*3.2)+.081*Ns(e*11.53-t*6.48)+.046*Ms(t*13.7+Ms(e*17.9)*2.6)+.033*Ns(e*29.4+t*24.6)),Is(n,3.98-Ps(e),101.1-Ps(t))}async function Us(e=!1){let t=new Uint8Array(As*js);for(let n=0;n<js;n++){n%512==0&&await Pi();let r=((n+.5)/js-.5)*216;for(let i=0;i<As;i++){let a=((i+.5)/As-.5)*8.5;t[i+As*n]=le.clamp(127.5+(e?Bs(a,r):Hs(a,r))*205,0,255)}}let n=new w(t,As,js,s);return n.magFilter=n.minFilter=M,n.needsUpdate=!0,n}function Ws(e,t){let n=He(t.x.greaterThan(8.03),R(16.06,0).sub(t),t),r=H(n.x).greaterThan(4.25).or(H(n.y).greaterThan(108)),i=n.div(R(8.5,216)).add(.5);return He(r,L(-.62),B(e,i).r.sub(.5).mul(1.244))}var Gs=Array.from({length:6},()=>new N(0,0,-10)),Ks=0;function qs(e,t,n){Gs[Ks].set(e,t,n),Ks=(Ks+1)%Gs.length}var Js=N,Ys=2*Math.PI,{sin:Xs,cos:Zs}=Math;function Qs(e,t,n=!1){let r=[],i=[],a=[],o=[],s=[7903534,2909234,6721339,0xacc759,5211454,6589991,3304264,0xbdb745,3503412].map(e=>new de(e)),c=new Js,l=new Js,u=new de;function d(e,d,f,p,m,h,g,_,v=0,y=!1){let b=r.length/3;l.set(Zs(f)*Zs(h),Xs(h),Xs(f)*Zs(h)),c.set(-Xs(f),0,Zs(f)).applyAxisAngle(l,v),y?u.setHex(0xe8c784):u.copy(s[Math.floor(_*s.length)%s.length]),u.multiplyScalar(.59+t()*.72);let x=d===3?1:d===2?4:2;for(let t=0;t<=x;t++){let s=t/x,f=p*g*s*s;for(let t of[-1,1]){let o=t*m*.5,h=e.z+l.z*p*s+c.z*o,g=e.x+l.x*p*s+c.x*o;n&&un(h,.65)&&(g=e.x<-5.815?Math.min(g,-cn-1.5):Math.max(g,1.5-cn)),r.push(g,e.y+l.y*p*s+c.y*o-f,h);let _=.69+s*.45;i.push(u.r*_,u.g*_,u.b*_),a.push((d%2+.5+.49*t)*.5,1-(Math.floor(d/2)+.994-s*.988)*.5)}if(t){let e=b+(t-1)*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}}return{blade:d,finish(){let t=new Oe;t.setIndex(o),t.setAttribute(`position`,new g(r,3)),t.setAttribute(`color`,new g(i,3)),t.setAttribute(`uv`,new g(a,2)),t.computeVertexNormals(),e.add(new P(t,bs()))}}}async function $s(e){let t=Number(!!e.position.x),n=Ss(t),r=J(126073+t*2026),i=(e,t)=>e+(t-e)*r(),{blade:a,finish:o}=Qs(e,r,t===0),s=new T({color:4800805,roughness:.95});s.userData.organic=!0;let c=(e,t,n,r)=>{let o=t*i(.72,1.38);a(e,0,n,o,o*i(.79,1.04),i(-1.1,.12),.27,r,i(-.86,.86))};function l(n,a,o,l,u=.124,d=.07){let f=Math.ceil(l/.066),p=new Js(n,a,o),m=r()*Ys,h=i(-.19,.19),g=r();for(let i=1;i<=f;i++){let _=i/f,v=new Js(n+h*l*_+d*Xs(_*8+m),a-l*_,o+d*Zs(_*9+m));if(t===0&&un(v.z,.65)&&(v.x=Math.max(-4.31,v.x)),(i%3==0||i===f)&&(G(e,s,p.x,p.y,p.z,v.x,v.y,v.z,.0045*(1.18-_*.81),4),p=v),r()<.08)continue;let y=m+i*2.32,b=u*(1.25-_*.63);c(v,b,y,g+.28*r()),r()<.43&&c(v,b*.86,y+2.7,g+.33*r())}}function u(e,t,n,r,a,o){for(let s=0;s<o;s++)l(e+i(-.12,.12),t+i(-.04,.06),n+i(-r,r),a*i(.22,1.14),i(.088,.18))}function d(e,n){if(Math.abs(e)<1.64){for(let e of _n[t])if(n>e-.08&&n<e+8.08)return n<e+4?e-.08:e+8.08}return n}function f(e,t,n,o,s=!1){let c=r(),l=s?10:13,u=new Js(e,t,t===0?d(e,n):n);for(let e=0;e<l;e++){let t=e*2.399+n,d=o*i(.77,1.45);a(u,s?2:1,t,d,d*(s?.47:.34),.59+.94*e/l,i(.18,.38),c+r()*.19,i(-.65,.65))}}function p(e,t,n,o){let s=r()*Ys,c=r(),l=r()<.042;for(let r=0;r<3;r++){let u=new Js(e+i(-.06,.06),t-.034,n+i(-.06,.06));t===0&&(u.z=d(u.x,u.z)),a(u,3,s+r*2.08,o*i(.7,1.31),Math.min(.56,o)*i(.74,1.24),i(.94,1.54),.02,c+r*.04,0,l)}}let m=(e,t)=>n.some(([n,r,i])=>n===e&&t>r&&t<i);for(let a of[-1,1]){for(let[e,t,r]of n)if(e===a)for(let e of[t,r])u(a*4.045,4.066,e,.77,i(.96,2.85),10),u(a*2.79,3.92,e,.28,i(.47,1.43),6),u(a*1.32,3.35,e,.44,i(.46,1.14),5);for(let t of e.children.filter(e=>e instanceof D&&e.position.x===3.9*a))t.traverseVisible(t=>{if(!(t instanceof P)||t.position.y!==1.246||r()<.2)return;let n=e.worldToLocal(t.getWorldPosition(new Js));if(!(n.y<.6)){u(n.x-.09*a,n.y,n.z,.24,i(.45,1.18),5);for(let e=0;e<5;e++)f(n.x,n.y-.03,n.z+i(-.22,.22),i(.12,.38))}});await Pi();for(let t=0;t<2230;t++){let n=i(-100,100),r=a*i(3.51,4.21),o=Hs(r+e.position.x,n);if(o>.23)continue;let s=Math.abs(n)>94||m(a,n),c=Math.max(.084,.3+.21*Xs(n*1.37)+.17*Xs(n*3.6)+.1*Xs(n*5.8))*(s?.86:o>-.1?.51:.29);p(r,0,n,c*i(.55,1.4)),t%4==0&&f(r,0,n,c*i(.6,1.45),t%12==0)}for(let e=0;e<1120;e++){let t=i(-108,108),n=a*i(7.57,8.31);if(Xs(t*.81)+.5*Zs(t*2.5)<-.48)continue;let r=i(.13,.85)+Math.max(0,Xs(t*.91))*.48;p(n,Ts-.1,t,r+.12),e%6==0&&f(n,Ts-.082,t,Math.min(.91,r*.94))}await Pi();for(let n=0;n<170;n++){let o=i(-102,102),s=a*(r()<.5?i(.22,.94):i(2.64,3.63));if(Hs(s+e.position.x,o)>.06||!m(a,o)&&Math.abs(o%8)>1.5||Math.abs(s)<1.65&&bn(t,o))continue;let c=i(.08,.65);for(let e=0;e<7;e++)p(s+i(-.2,.2),0,o+i(-.56,.56),c*i(.31,1.13));n%2==0&&f(s,0,o,c*i(.51,1.22),n%4==0)}for(let t=0;t<66;t++){let t=a*i(1.01,2.8),n=i(-100,100);if(!(Hs(t+e.position.x,n)>0))for(let e=0;e<6;e++)p(t+.07*e,0,n+i(-.031,.031),i(.06,.21))}}await Pi();for(let e of[-88,-56,-24,-8,0,8,24,40,64,88])if(!Cn(t,e)){u(.25,3.19,e,.24,2.64,6);for(let t=0;t<11;t++)f(i(.19,.66),0,e+i(-.4,.38),i(.14,.53),t%3==0);for(let t=0;t<12;t++)f(i(7.35,8.29),Ts-.01,e+i(-.85,.85),i(.25,.83))}for(let n=0;n<5400;n++){let r=i(-4.2,4.2),a=i(-101,101),o=Hs(r+e.position.x,a);if(o>.028||o<-.39||Math.abs(r)<1.58&&bn(t,a))continue;let s=i(.088,.226)*(.84+.33*Xs(a*4.52));p(r,0,a,s),n%5==0&&f(r,0,a,s*1.12,n%4==0)}await Pi();for(let n=-96;n<=96;n+=8)if(!Cn(t,n))for(let t=0;t<(n===8?8:n===0?4:3);t++){let a=r()*Ys,o=new Js(0,0,n);for(let l=0;l<50;l++){let u=l/50,d=a+u*5.2+.3*Xs(10*u+t),f=.242+.074*Xs(u*17+t)**2,p=new Js(f*Zs(d),u*3.55,n+f*Xs(d));G(e,s,o.x,o.y,o.z,p.x,p.y,p.z,.012*(1.7-u),5),r()<.87&&c(p,i(.07,.186),d+i(-1.25,1.25),t*.2+.35*r()),o=p}let l=a,u=i(.48,1.92);o.set(.21*Zs(l),.082,n+.21*Xs(l));for(let t=1;t<=15;t++){let a=t/15,c=l+.12*Xs(t*.85),f=new Js((.21+u*a)*Zs(c),.012+.06*(1-a)**4,n+(.21+u*a)*Xs(c));f.z=d(f.x,f.z),G(e,s,o.x,o.y,o.z,f.x,f.y,f.z,.036*(1-a)+.005,6),r()<.58&&p(f.x,0,f.z,i(.12,.32)),o=f}f(i(-.36,.36),0,n+i(-.52,.52),i(.32,.91),t%2==0)}let h=t?19.1:4.55;u(.744,1.86,h+.42,.15,1.62,6),f(.665,.887,h-.37,.265,!0);let g=t?4:-4;for(let e=0;e<19;e++)p(.34+i(-.1,.1),.024,g-.53+i(-.13,.13),i(.52,.94));u(-.49,1.85,t?-18.3:-14.62,.69,1.7,8),u(.05,3.09,t?21:6.53,.26,1.1,6);for(let n of _n[t]){for(let e of[-1,1]){for(let t=0;t<13;t++)l(e*1.44,1.05,n+i(.11,7.91),i(1.3,3.8));for(let t=0;t<19;t++){let t=i(.4,7.82),r=-.17*Math.min(21,Math.ceil(t/.28));f(e*i(1.07,1.47),r,n+t,i(.19,.61),!0)}}for(let e=0;e<32;e++)p(i(-1.31,1.31),-3.57,n+i(6.05,7.78),i(.21,.84));U(e,K(4741462,.12,.55),.16,-3.56,n+6.8,1.45,.021,1.04).name=`landing:puddle`;for(let t=0;t<45;t++){let a=i(-1.4,1.4),o=i(6,7.7),s=Math.abs(a-.16)<.725&&Math.abs(o-6.8)<.52?-3.545:Math.abs(o-6.81)<.14?-3.552:-3.565;U(e,K(t%2?7688226:5850156),a,s,n+o,.056,.012,.114,.08,r()*6).name=`landing:leaf`}}for(let e of t?[-85,-53,59,93]:[-79,-48,62,94])f((e%2?1:-1)*3.05,0,e,.72,!0);await Pi(),o(),await Pi(),ws(e)}var ec=[{track:3,cars:8,arrival:24,dwell:45,kind:`各停`,en:`Local`,destination:`元町・中華街`,english:`Motomachi-Chukagai`,run:`07K`},{track:4,cars:10,arrival:60,dwell:45,kind:`特急`,en:`Ltd. Exp.`,destination:`元町・中華街`,english:`Motomachi-Chukagai`,run:`51K`},{track:5,cars:10,arrival:127,dwell:45,kind:`急行`,en:`Express`,destination:`池袋`,english:`Ikebukuro`,run:`56K`},{track:6,cars:8,arrival:91,dwell:45,kind:`各停`,en:`Local`,destination:`渋谷`,english:`Shibuya`,run:`12K`}];function tc(e,t){return{end:t===0||t===e.cars-1,pantos:e.cars===8?t===2||t===6?2:0:t===5?1:t===2||t===8?2:0,number:(e.cars===8?5151+t*100:4101+(t===9?-100:t*100))+ +(e.track>4),reverse:t===e.cars-1,front:t===(_a(e.track)>0?0:e.cars-1)}}var nc=e=>e===3?2:+(e===6),rc=(e,t)=>90-20*(nc(e)+t),ic=(e,t)=>t>=nc(e)&&t<nc(e)+(ga(e)?8:10),ac=(e,t,n)=>-va(e)*(t===n-1?-1:1),oc=2,sc=20,cc=18,lc=cc/18;function uc(e){return e<=0?0:e>=sc?(e-sc/2)*cc:e>18?cc*(e-sc/2)+dc(sc-e):e<oc?dc(e):lc*(e*e/2-e*oc/2+4/6)}function dc(e){return e*e*e*lc/12}function fc(e){return e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)}function pc(e,t){let n=((t-e.arrival+56)%232+232)%232-56,r=n-e.dwell,i=Math.max(-n,r,0),a=uc(i)*(n<0?-1:1),o=(uc(i+.01)-uc(Math.max(0,i-.01)))*50,s=n<-48?`Waiting`:n<-20?`Approaching`:n<-3?`Braking`:n<.85?`Stopping`:n<2.55?`DoorOpening`:r<-4?`Dwelling`:r<0?`DoorClosing`:r<sc?`Departing`:r<48?`Leaving`:`Recycling`,c=fc((n-.85)/1.7)*(1-fc((r+4)/1.85)),l=a*_a(e.track),u=l+rc(e.track,0)-(e.cars-1)*10;return{r:e,t:n,exit:r,phase:s,doors:c,speed:o,centre:Oa(e.track,u),minZ:Oa(e.track,u-e.cars*10),maxZ:Oa(e.track,u+e.cars*10),dz:l,warning:r>=-6.6&&r<-4,active:i<48}}var mc=ec.map(e=>pc(e,0)),hc={Waiting:-52,Approaching:-26,Braking:-10,Stopping:0,DoorOpening:1.68,Dwelling:9,DoorClosing:-3,Departing:6,Leaving:23,Recycling:49};function gc(e){let t=ec.find(t=>t.track===Number(e.get(`track`)??e.get(`platform`)))??ec[0],n=e.get(`state`),r=Object.entries(hc).find(([e])=>e.toLowerCase()===n?.toLowerCase());if(r)return t.arrival+r[1]+([`DoorClosing`,`Departing`,`Leaving`,`Recycling`].includes(r[0])?t.dwell:0);let i=Number(e.get(`time`));return Number.isFinite(i)?i:0}var _c=K(0xc1c5c7,.36,.58),vc=K(0xe0e1e2,.28,.68),yc=K(9672858,.46,.53),bc=K(1382683,.52,.12),xc=K(0xe9e7e2,.32,.19),Sc=K(1712425,.245,.37),Cc=K(0xc52d43,.38,.16),wc=K(0xe992a9,.39,.17),Tc=K(3749944,.54,.52),Ec=K(0xfff7e8,.42,.05,2.95),Dc=new T({color:7644072,roughness:.068,metalness:.32,transparent:!0,opacity:.265,depthWrite:!1,side:2});Dc.userData.finish=`laminate`;var Oc=Dc.clone();Oc.color.setHex(3426646),Oc.opacity=.495;function kc(e,t){let n=tc(e,t);function r(e,t,n,r=`#0d1219`){return q(e,144,i=>{X(i,r,0,0,e,144),Z(i,t,e/2,53,85,`#fff5d8`),Z(i,n,e/2,116,30,`#fff3ce`);for(let t=0;t<e;t+=5)X(i,`#0007`,t,0,1,144);for(let t=0;t<144;t+=5)X(i,`#0007`,0,t,e,1)},1.4)}let i=q(320,180,e=>{X(e,`#fffaf3`,0,0,320,180),X(e,`#274f73`,0,0,320,65),Z(e,`優先席`,160,35,49,`#fffaf3`),Z(e,`Priority Seats`,160,90,28);for(let t=0;t<4;t++)X(e,`#245470`,25+t*69,109,61,60,9),Z(e,[`♿`,`♥`,`✚`,`＋`][t],56+t*69,140,36,`white`)}),a=q(960,160,t=>{X(t,`#101318`,0,0,960,160),X(t,e.cars===8?`#274587`:`#bc4024`,10,10,251,140),Z(t,e.kind,136,61,84,`white`),Z(t,e.en,136,125,42,`white`),Z(t,e.destination,610,58,97,`#fff5df`),Z(t,e.english,610,127,44,`#fff9e8`);for(let e=0;e<160;e+=4)X(t,`#0006`,0,e,960,1);for(let e=0;e<960;e+=4)X(t,`#0005`,e,0,1,160)},1.25),o=e=>q(384,112,t=>{X(t,e?`#20272e`:`#bfc1c2`,0,0,384,112),X(t,`#d84361`,18,16,80,80,9),Z(t,`T`,58,59,65,`white`,900),Z(t,String(n.number),238,62,95,e?`#faf7ed`:`#212324`)}),s=q(384,124,t=>{X(t,`#1e252e`,0,0,384,124),X(t,`#ed88ad`,9,7,366,110,54),X(t,`white`,14,10,162,104,52),Z(t,String(e.cars),92,67,87),Z(t,`CARS`,266,68,55,`#fff4f7`)}),c=q(144,144,e=>{X(e,`#243244`,0,0,144,144),Z(e,String(t+1),72,77,97,`#fff`)}),l=q(640,156,t=>{X(t,`#f5f7f9`,0,0,640,156),Z(t,`自由が丘`,310,54,72),X(t,`#ce2c48`,0,93,640,8),Z(t,e.track<5?`TY 07    Jiyugaoka     →    田園調布   TY 08`:`TY 07    Jiyugaoka     →    都立大学   TY 06`,320,130,26)},.78);return{destination:r(612,e.destination,e.english),service:r(236,e.kind,e.en,e.cars===8?`#20366a`:`#b43220`),run:r(230,e.run,``),side:a,notice:i,number:o(!0),sideNumber:o(!1),plate:c,consist:s,info:l}}var Ac;function jc(){return Ac||(Ac=q(512,3072,e=>{let t=J(366),n=e.createImageData(512,3072);for(let e=0;e<3072;e++){let r=(.5-e/3072)*19.51,i=Math.min(...pn.map(e=>Math.abs(r-e))),a=Math.max(0,Math.min(1,(.88-i)*5));for(let r=0;r<512;r++){let i=Math.abs(r/256-1),o=(e*512+r)*4,s=(t()-.5)*13+(t()<.017?t()*46:0)+1.3*Math.cos(e*.09+r*.049),c=(1-a)*Math.max(0,i-.4)*51+i**9*14,l=66+s-c+a*i*i*12;n.data.set([l,l+5,l+9,255],o)}}e.putImageData(n,0,0);for(let n of pn)for(let r of[-1,1])for(let i=0;i<120;i++)e.fillStyle=i%2?`#0c182415`:`#d3d9d326`,e.fillRect(256+r*(142+t()*106),(.5-n/19.51)*3072+(t()-.5)*196,2+t()*18,.72)}),Ac.userData.finish=`coachVinyl`,Ac.roughness=.854,Ac.metalness=0,Ac)}function Mc(e,t){U(e,Tc,0,-.125,0,2.68,.266,19.54),U(e,jc(),0,.023,0,2.73,.032,19.51);for(let t of[-1,1])for(let n of[-4.86,0,4.86])U(e,bc,t*1.283,.081,n,.063,.085,3.45);for(let t of[-6.67,6.67]){U(e,Tc,0,-.51,t,1.55,.298,2.52);for(let n of[-1,1]){let r=t+n*1.05;G(e,Tc,-1,-.68,r,1,-.68,r,.092,12);for(let i of[-1,1])G(e,yc,i*.464,-.68,r,i*.61,-.68,r,.417,24),G(e,Tc,i*.616,-.68,r,i*.627,-.68,r,.36,20),G(e,yc,i*.76,-.68,r,i*.998,-.68,r,.147,12),G(e,bc,i*.817,-.49,t+n*.64,i*.817,-.31,t+n*.64,.164,12)}for(let n of[-1,1])W(e,Tc,n*.874,-.568,t,.198,.213,2.36,.04),G(e,yc,n*.983,-.522,t-.78,n*.983,-.337,t+.34,.033)}for(let t=0;t<7;t++){let n=(t-3)*1.24;W(e,t%3==0?yc:Tc,0,-.497,n,2.03,.46,1.16,.039);for(let t of[-1,1]){for(let r=0;r<5;r++)U(e,bc,1.02*t,-.39-r*.045,n,.017,.018,.81);for(let r of[-1,1])U(e,_c,1.03*t,-.451,n+r*.491,.037,.244,.048)}}let n=new C;n.moveTo(-1.41,2.362),n.quadraticCurveTo(-1.403,2.587,-1.143,2.608),n.quadraticCurveTo(0,2.735,1.143,2.608),n.quadraticCurveTo(1.403,2.587,1.41,2.362),n.lineTo(1.32,2.27),n.lineTo(-1.32,2.27),n.closePath();let r=t===`tree`?[[-9.74,-1.63],[1.69,9.66]]:t===`vent`?[[-9.74,-1.03],[.96,9.66]]:[[-9.74,9.66]];for(let[t,i]of r){let r=new P(new u(n,{curveSegments:8,depth:i-t,bevelEnabled:!1}),_c);r.position.z=t,e.add(r),U(e,xc,0,2.243,(t+i)/2,2.634,.093,i-t-.01);for(let n of[-1,1]){G(e,vc,1.157*n,2.606,t,1.157*n,2.606,i,.015);for(let r of[-6.67,-.45,5.76]){let a=Math.max(t,r-2.935),o=Math.min(i,r+2.935);if(!(o-a<.3)){W(e,yc,.66*n,2.172,(a+o)/2,.238,.069,o-a,.02);for(let t of[-1,1])G(e,Ec,n*.66+t*.049,2.122,a+.095,n*.66+t*.049,2.122,o-.095,.027)}}}}if(!t){W(e,yc,0,2.768,0,1.84,.226,5.18,.078),W(e,_c,0,2.89,0,1.786,.09,5.04,.038);for(let t of[-1,1]){for(let n=0;n<16;n++)U(e,Tc,0,2.939,t*(.64+n*.108),1.55,.014,.048);for(let n of[-1,1])for(let r=0;r<19;r++)U(e,bc,.921*t,2.766,n*(.73+r*.087),.009,.103,.042);W(e,_c,0,2.75,8.56*t,.28,.189,.42,.052)}}}function Nc(e,t,n,r,i,a=0,o=!1){for(let o of[-1,1])U(e,bc,t+o*r/2,n,a,.056,i+.043,.064),U(e,bc,t,n+o*i/2,a,r,.054,.064),U(e,vc,t+o*(r/2+.017),n,a+.032,.017,i+.036,.023),U(e,vc,t,n+o*(i/2+.017),a+.032,r+.032,.018,.023);o&&(U(e,yc,t,n,a,.041,i,.052),U(e,_c,t,n-i*.327,a,r,.025,.041),G(e,vc,t-r/2,n+.269,a-.072,t+r/2,n+.269,a-.072,.012));let s=dr(e,Dc,t,n,a+.005,r-.026,i-.022);s.name=`glazing`}function Pc(e,t,n){for(let n of[-1,1]){let r=t+mn*.25*n;U(e,bc,t+n*.679,1.031,-.012,.033,2.06,.073);let i=e.children.length;U(e,yc,r,.412,-.012,.661,.825,.062),U(e,yc,r,1.935,-.012,.661,.234,.062);for(let t of[-1,1])U(e,yc,r+t*.274,1.321,-.012,.113,.997,.062),U(e,vc,r+t*.31,1.046,.022,.015,1.971,.014);Nc(e,r,1.322,.441,.995,-.012),U(e,vc,r,.078,.023,.639,.059,.012),U(e,_c,r,.953,.016,.388,.065,.012),U(e,wc,r,.96,.024,.383,.022,.007),U(e,yc,r,1.132,-.053,.05,.206,.021),U(e,bc,t+n*.006,1.034,-.009,.012,2.046,.066).name=`door:joint`;for(let r of e.children.slice(i))r.userData.bay=t,r.userData.slide=-n*Math.sign(e.position.x),r.userData.side=Math.sign(e.position.x)}U(e,_c,t,.036,.035,1.399,.055,.092),U(e,yc,t,.035,-.064,1.37,.027,.114);for(let n of[-.098,-.069,-.04])U(e,Tc,t,.049,n,1.344,.003,.006);U(e,bc,t,2.053,-.014,1.382,.039,.107),U(e,xc,t,2.098,-.164,1.452,.247,.138);for(let r of[-1,1])U(e,Sc,t+r*.331,2.098,-.24,.595,.193,.031),dr(e,n.info,t+r*.331,2.098,-.258,.551,.152,Math.PI)}function Fc(e,t,n,r=!1){let i=n*.458,a=K(r?3430802:0xb83a5c,.91,0);U(e,xc,t,.304,-.345,i,.213,.435);for(let i=0;i<n;i++){let o=t+(i-(n-1)/2)*.458;W(e,a,o,.444,-.365,.454,.124,.457,.048).name=`cushion`,W(e,a,o,.687,-.211,.454,.448,.117,.046,.095),U(e,K(r?6326453:0xdd6f86),o,.82,-.262,.43,.022,.013),(i===1||i===4)&&G(e,vc,o+.229,.399,-.58,o+.229,1.81,-.58,.018)}for(let n of[-1,1]){let r=t+n*(i/2+.042);W(e,K(0xb0c9d3,.36,.19),r,.703,-.38,.074,.907,.58,.033),G(e,vc,r,.346,-.67,r,1.84,-.67,.019),G(e,vc,r,1.836,-.677,r,1.836,-.086,.021)}for(let n=0;n<7;n++)G(e,vc,t-i/2,1.847,-.142-.087*n,t+i/2,1.847,-.142-.087*n,.01,6);G(e,vc,t-i/2,1.95,-.781,t+i/2,1.95,-.781,.02);for(let n of[-1,1])G(e,vc,t+n*i*.466,1.95,-.781,t+n*i*.466,2.213,-.781,.016);let o=r?K(0xec962d,.52,0):xc;for(let r=0;r<n+1;r++){let i=t+(r-n/2)*.409,a=e.children.length;U(e,o,i,1.84,-.782,.034,.242,.017);for(let t of[-1,1])G(e,o,i,1.735,-.782,i+t*.067,1.63,-.782,.012);G(e,o,i-.067,1.63,-.782,i+.067,1.63,-.782,.012);for(let t of e.children.slice(a+1))t.userData.loop=i}}function Ic(e,t,n,r){let i=Q(e,t*1.369,0,0,t*Math.PI/2);function a(e,n,r,a){if(n<=e)return;let o=-t*(e+n)/2;U(i,_c,o,r,0,n-e,a,.079),U(i,xc,o,r,-.052,n-e,a,.027)}function o(e,n){a(e,n,1.31,1.49),a(e,n,.278,.574),U(i,Cc,-t*(e+n)/2,.669,.043,n-e,.372,.009),U(i,vc,-t*(e+n)/2,.082,.044,n-e,.038,.014),U(i,yc,-t*(e+n)/2,.875,.04,n-e,.018,.009)}function s(e,n,r=1,o=1.383){let s=e-n/2,c=e+n/2;a(s,c,(o-r/2-.009)/2,o-r/2+.009),a(s,c,(o+r/2+2.055)/2,2.055-o-r/2),U(i,Cc,-t*e,.669,.043,n,.372,.009),U(i,vc,-t*e,.082,.044,n,.038,.014),U(i,yc,-t*e,.875,.04,n,.018,.009),Nc(i,-t*e,o,n,r,.004,n>1.5)}a(-9.74,9.674,2.211,.312),U(i,wc,.033*t,2.199,.044,19.414,.161,.01),G(i,vc,9.735*t,2.343,.045,-9.666*t,2.343,.045,.017);let c=-9.74;for(let e=0;e<pn.length;e++){let r=pn[e],a=e?r-2.43:-9.05,l=e?1.958:.714;o(c,a-l/2),s(a,l),o(a+l/2,r-.68),Fc(i,-t*a,e?7:3,!e),Pc(i,-t*r,n),c=r+.68}if(dr(i,n.notice,9.05*t,1.234,.035,.381,.219),U(i,bc,0,2.173,.06,1.309,.238,.037),dr(i,n.side,0,2.173,.082,1.246,.206),!r)o(c,8.68),s(9,.64),o(9.32,9.676),Fc(i,-t*8.83,3,!0);else{o(c,8.463),s(8.781,.636,.841,1.538),o(9.099,9.676);for(let e of[-1,1])U(i,bc,-t*8.781+e*.399,1.109,.052,.019,1.991,.02);for(let e of[.119,2.099])U(i,yc,-t*8.781,e,.063,.801,.036,.031);U(i,yc,-t*8.781,.604,.055,.771,.961,.013),G(i,vc,-t*8.491,.68,.098,-t*8.491,1.037,.098,.016),U(i,Sc,-t*8.528,1.016,.091,.044,.15,.012),U(i,_c,-t*8.781,-.065,.022,.693,.071,.156)}}function Lc(e,t,n){let r=Q(e,0,0,9.65);U(r,xc,0,1.145,-1.426,2.67,2.211,.092),U(r,yc,-.388,1.082,-1.373,.772,2.078,.034),W(r,Sc,-.388,1.365,-1.341,.547,.89,.048,.021),U(r,Sc,.699,.799,-.154,1.153,.643,.59),W(r,Tc,.701,1.072,-.139,1.138,.157,.568,.051,-.151);for(let e=0;e<3;e++)W(r,bc,.374+e*.335,1.122,-.132,.302,.168,.188,.04,-.35);W(r,Sc,.708,.515,-.84,.53,.18,.51,.069),W(r,Sc,.708,.778,-1.098,.548,.623,.122,.047);for(let e of[.353,.679,.989])U(r,yc,e,1.246,-.057,.305,.018,.167),U(r,bc,e,1.175,.025,.249,.126,.045);for(let e of[.138,1.171])G(r,bc,e,1.037,-.201,e,1.314,-.168,.015);W(r,Tc,.414,1.104,-1.072,.17,.177,.142,.051),W(r,xc,0,.292,.066,2.819,.682,.514,.121),W(r,_c,0,-.108,.003,2.809,.255,.441,.075);for(let e of[-1,1])W(r,xc,e*1.338,1.468,.028,.149,1.94,.403,.067),W(r,Sc,e*1.25,1.531,.239,.092,1.808,.102,.044),G(r,xc,e*1.343,2.351,.014,e*1.17,2.539,.014,.084,12);W(r,xc,0,2.49,.019,2.49,.321,.397,.144),W(r,Sc,0,2.191,.203,2.573,.692,.211,.103);let i=new Ae([[-1.31,2.296],[-1.202,2.467],[-.848,2.55],[0,2.597],[.848,2.55],[1.202,2.467],[1.31,2.296]].map(([e,t])=>new N(e,t,.288-.034*e*e)));r.add(new P(new ne(i,36,.056,8,!1),xc));for(let e of[-1,1])G(r,vc,1.31*e,.624,.243,1.31*e,2.315,.243,.014),G(r,bc,1.284*e,.624,.271,1.284*e,2.329,.271,.019);W(r,Sc,0,.794,.253,2.581,.413,.155,.073),W(r,Cc,0,.567,.314,2.573,.084,.041,.018);for(let[e,t,n,i]of[[-1.036,.342,.843,1.413],[-.42,.604,1.132,1.561],[.612,1.188,.856,1.417]]){dr(r,Oc,e,i,.301,t,n).name=`windscreen`;for(let a of[-1,1])U(r,Sc,e+a*t/2,i,.284,.058,n+.07,.077),U(r,Sc,e,i+a*n/2,.285,t,.048,.076),U(r,bc,e+a*(t/2-.02),i,.317,.019,n,.012)}for(let e of[-.814,-.027])U(r,bc,e,1.216,.341,.018,2.372,.017);for(let e of[-.326,.862])G(r,Sc,e,.854,.364,e-.338,1.508,.365,.012),G(r,Sc,e-.149,1.058,.378,e-.478,1.694,.377,.016),G(r,yc,e,.829,.348,e,.829,.391,.026);for(let[e,n,i]of[[-.637,.343,t.run],[-.261,.347,t.service],[.456,.823,t.destination]])W(r,bc,e,2.33,.313,n+.027,.253,.041,.018),dr(r,i,e,2.33,.337,n,.206).name=`destination`;dr(r,t.number,.97,.849,.335,.456,.133),dr(r,t.consist,.684,2.049,.318,.553,.177);for(let e of[-1,1]){G(r,Sc,1.061*e,2.267,.288,1.061*e,2.267,.33,.105,20),G(r,vc,1.061*e,2.267,.331,1.061*e,2.267,.346,.075,20),G(r,K(0xffe9bf,.22,.21,n?4.2:0),1.061*e,2.267,.346,1.061*e,2.267,.352,.056,20),W(r,Sc,e*1.096,.157,.321,.461,.122,.048,.023,0,0,e*.065),W(r,K(0xd61723,.21,.16,n?0:4),e*1.096,.167,.348,.375,.047,.024,.011,0,0,e*.065),U(r,n?Ec:Sc,e*1.102,.131,.35,.344,.017,.019,0,0,e*.065),W(r,yc,e*.942,-.525,.039,.668,.478,.189,.068,.201,e*.162),U(r,Tc,e*.842,-.38,.145,.446,.165,.043);for(let t of[-1,1])G(r,vc,.842*e+t*.127,-.387,.17,.842*e+t*.127,-.387,.216,.027)}W(r,yc,0,-.746,.118,2.211,.129,.16,.032),W(r,Tc,0,-.317,.061,.58,.48,.368,.083),U(r,bc,0,-.362,.29,.419,.363,.28),U(r,yc,0,-.367,.453,.479,.291,.056),U(r,Tc,0,-.365,.484,.298,.192,.014)}function Rc(e,t){U(e,_c,0,1.193,t*9.698,2.798,2.419,.059);for(let n=0;n<4;n++)U(e,Tc,0,1.072,t*(9.752+n*.071),1.221,2.206,.054);U(e,Sc,0,1.112,t*9.788,1.03,2.146,.119),U(e,Tc,0,-.38,t*9.769,.44,.25,.207)}function zc(e,t){let n=Q(e,0,2.71,t*6,t<0?Math.PI:0);for(let e of[-1,1]){for(let t of[-.6,.6])for(let r=0;r<4;r++)G(n,xc,e*.45,r*.052,t,e*.45,r*.052+.036,t,.092,10);G(n,Tc,e*.45,.21,-.8,e*.45,.21,.8,.044),G(n,yc,e*.41,.23,-.6,e*.18,.74,.86,.045),G(n,Tc,e*.18,.74,.86,e*.26,1.19,-.51,.029),G(n,yc,e*.55,1.25,-.51,e*.86,1.09,-.51,.023),G(n,Tc,-.59,1.266,-.51+e*.09,.59,1.266,-.51+e*.09,.023)}G(n,bc,.49,.071,-1.9,.49,.071,.81,.025)}function Bc(e,t,n=!1){let r=new D,i=tc(e,t),a=kc(e,t);Mc(r,n);for(let e of[-1,1])Ic(r,e,a,i.end),dr(Q(r,e*1.27,1.972,4.85,-e*Math.PI/2),q(600,146,e=>{X(e,`#204845`,0,0,600,146),Z(e,`小さな植物展   /   六月`,300,72,48,`#fff3d6`)}),0,0,0,.96,.214);return Rc(r,-1),i.end?Lc(r,a,i.front):n!==`tree`&&Rc(r,1),{body:r,art:a}}async function Vc(e,t){let{body:n,art:r}=Bc(e,t),i=Array.from({length:4},()=>new D);n.updateMatrixWorld(!0);for(let e of[...n.children])for(let t of[...e.children])t.userData.slide&&i[(t.userData.side===1?2:0)+ +(t.userData.slide===1)].attach(t);let a=await Promise.all(i.map(e=>ys(e)));return{body:await ys(n),parts:a,art:r}}function Hc(e,t){let n=new k(new j,bc,2*(t-1));n.frustumCulled=!1,n.instanceMatrix.setUsage(_),e.add(n);let r=new N,i=new N,a=new m,o=new N,s=new N,c=new we;return(e,l,u)=>{a.copy(l.quaternion).slerp(u.quaternion,.5);for(let t=0;t<2;t++){let d=t?-.38:1.112;r.set(0,d,9.8).applyQuaternion(l.quaternion).add(l.position),i.set(0,d,-9.8).applyQuaternion(u.quaternion).add(u.position),o.set(t?.29:1.01,0,0).applyQuaternion(a),s.set(0,t?.191:2.112,0).applyQuaternion(a),c.makeBasis(o,s,i.sub(r)),c.setPosition(r.addScaledVector(i,.5)),n.setMatrixAt(2*(e-1)+t,c)}e===t-1&&(n.instanceMatrix.needsUpdate=!0)}}async function Uc(){let e=new D,t=[],n=[];for(let e of[0,1,2]){let t=new D;e&&zc(t,-1),e>1&&zc(t,1),n.push(await ys(t))}for(let r of ec){let i=new D;i.name=`TY `+r.track,e.add(i);let a=[],o=await Vc(r,1);for(let e=0;e<r.cars;e++){let t=tc(r,e),s=t.end?await Vc(r,e):o,c=Q(i,0,0,0);c.name=`東急 `+t.number;let l=Q(c,0,0,0,t.reverse?Math.PI:0);l.add(s.body.clone(),n[t.pantos].clone());let u=[],d=ac(r.track,e,r.cars);for(let[e,t]of s.parts.entries()){let n=t.clone();l.add(n),(e<2?-1:1)===d&&u.push(n)}let f=new D,p=t.end?s.art:kc(r,e);for(let e of[-1,1]){let t=Q(f,e*1.369,0,0,e*Math.PI/2);dr(t,p.sideNumber,8.329*e,1.747,.044,.488,.138),dr(t,p.plate,8.333*e,1.445,.044,.146,.146)}l.add(await ys(f)),a.push({unit:c,moving:u,side:d})}t.push({r,consist:i,cars:a,join:Hc(i,r.cars)})}return e.traverse(e=>{e.castShadow=!1,e instanceof P&&e.material.userData.finish===`coachVinyl`&&(e.receiveShadow=!1)}),{root:e,formations:t}}var Wc=N,Gc=K(5322280,.91,.19),Kc=K(8865835,.86,.22),qc=K(4806952,.96,0),Jc=K(3418398,.94,0),Yc=K(2172193,.82,.12),Xc=K(8550768,.87,.21),Zc=K(0x9a8058,.94,0),Qc=K(3221539,.91),$c=K(7440770,.39,.15).clone();$c.side=2,$c.transparent=!0,$c.depthWrite=!1,$c.opacity=.53;function el(e,t=!1,n=!1){let r=J(e),i=q(512,384,e=>{e.fillStyle=t?n?`#965854`:`#8c4441`:n?`#9fa498`:`#a5a599`,e.fillRect(0,0,512,384);for(let n=0;n<176;n++){let i=r()*512,a=n%5==0?384:0,o=(.04+.92*r()**2)*(a?-.6:1)*384,s=e.createLinearGradient(i,a,i+3,a+o);if(s.addColorStop(0,[`#342a1edc`,`#965231cb`,`#4347398a`,`#452f2299`][n%4]),s.addColorStop(1,`#52361a00`),e.fillStyle=s,e.fillRect(i,a,1+r()**3*18,o),!(n%4))for(let n=0;n<45;n++){let s=r();e.fillStyle=t?`#b4a99487`:n%2?`#733a1886`:`#4b512aa0`,e.fillRect(i+r()*39-19,a+s*o*.26,r()*10,1+r()*9)}}if(n)for(let t=0;t<79;t++){let n=r()*512,i=52+r()*310,a=e.createLinearGradient(n,0,n+5,i);a.addColorStop(0,t%4?`#343b1ec9`:`#662a1799`),a.addColorStop(.54,`#5b603f47`),a.addColorStop(1,`#505b2700`),e.fillStyle=a,e.fillRect(n,0,1+r()**3*28,i)}for(let t=0;t<8500;t++)e.fillStyle=t%3?`#21230c32`:`#efdec254`,e.fillRect(r()*512,r()*384,1+r()*2,1+r()*3)});return i.roughness=.76,i.metalness=t?.05:.36,i}function tl(e,t,n){if(e.material=$c,t===0)return;let{width:r,height:i}=e.geometry.parameters;if(t===1){let t=Q(e,0,0,.002);for(let e=0;e<6;e++){let n=e*1.047,a=r*(.08+.11*Math.cos(n)),o=i*(.07+.13*Math.sin(n));G(t,Xc,.08*r,.07*i,0,a,o,0,.0024,4),G(t,Xc,a,o,0,a+.21*r*Math.cos(n+.25),o+.22*i*Math.sin(n+.25),0,.002,4)}return}if(t>=4){e.visible=!1;return}let a=new C;a.moveTo(-r/2,i/2),a.lineTo(-r/2,-i*.37);for(let e=0;e<=13;e++){let t=e/13;a.lineTo(r*(t-.5),i*(.43-n()*.24-.63*(1-t)**7))}a.lineTo(r/2,i/2),e.geometry=new Pe(a),t===3&&(e.rotation.z=Math.PI)}function nl(e,t,n,r,i,a){let o=J(i+t),s=a?[[1,.21,.94,.04],[.37,1,.05,.86]][t]:[[.02,.48,0,.86],[.46,1,.18,0],[1,.1,.5,1]][t];e.traverse(i=>{if(!(i instanceof P))return;let{x:c,y:l,z:u}=i.position,d=i.material,f=d.color.getHex(),p=Math.abs(i.parent.position.x)>1.36;if(i.userData.slide){let e=pn.findIndex(e=>Math.abs(e+i.userData.side*i.userData.bay)<.01),t=s[e];i.position.x-=i.userData.slide*i.userData.side*.675*t,i.position.z-=.093*t}if(i.name===`glazing`||d.transparent){let e=p&&!i.userData.slide&&Math.abs(c-(a?4.86:0))<.1;tl(i,a&&i.name===`windscreen`?c>0?2:c<-.8?1:3:e?5:Math.floor(o()*6),o)}else if(a&&i.name===`destination`){let e=d.clone();e.color.setHex(6183752),e.emissiveIntensity=0,e.emissiveMap=null,e.roughness=.94,i.material=e}else if(d.emissiveIntensity>0)i.material=Yc,i.parent===e&&l>2&&o()<.53&&(i.visible=!1);else if(d.map)i.material=d.clone(),i.material.color.setHex(9339748),i.material.roughness=.87;else if(f===0xc52d43||f===0xe992a9)i.material=r;else if(i.name===`cushion`&&o()<.22){i.visible=!1;let e=i.parent;for(let t=0;t<4;t++)U(e,Gc,c,.409,u-.18+t*.118,.442,.034,.027);U(e,Zc,c-.061,.459,u,.24,.063,.365,.06,.12,.09)}else f===0xb83a5c||f===3430802||f===0xdd6f86||f===6326453?i.material=K(f===3430802?5792103:8412752,.96,0):l<0||f===3749944?i.material=o()<.7?Gc:Kc:f===0xc1c5c7||f===0xe9e7e2||f===9672858?i.material=n[Math.floor(o()*n.length)]:d.metalness>.48?i.material=o()<.44?Kc:Xc:(f===0xffe9bf||f===0xd61723)&&(i.material=Yc);i.userData.loop!==void 0&&Math.sin(i.userData.loop*10+t)>.24&&(i.visible=!1)})}function rl(e,t){for(let t of[-1,1]){U(e,Gc,t*1.28,2.405,.03,.14,.12,3.42);for(let n=0;n<10;n++){let r=.18+.44*Math.sin(n*4.72+t)**2;U(e,n%3?Xc:Kc,n*.267-1.2,2.45,t*(1.66-r*.34),.264,.039,r,t*(.38+n%4*.27)),U(e,Gc,n*.267-1.2,2.25,t*1.63,.035,.037,.41,t*.44)}for(let n=0;n<5;n++){let r=1.08-n*.541;G(e,Gc,t*1.29,2.46,r,t*(.91+n*.046),2.57-r*.14,r,.044,6)}U(e,Qc,0,2.25,t*1.69,2.43,.07,.08),U(e,Xc,t*.81,1.99,t*1.53,.27,.025,.69,-t*.76)}e.updateWorldMatrix(!0,!1);let n=(t,n,r)=>new Wc(t,n,r).applyMatrix4(e.matrixWorld),r=[n(0,.05,0),n(-.18,.36,.03),n(-.24,1,.06),n(.09,2.03,-.14),n(-.08,2.71,-.24),n(-.21,3.98,.02),n(.07,5.63,.48),n(-.46,7.22,.6),n(.31,9.4,-.1)];t.limb(r,.395,.042,14);for(let e=0;e<10;e++){let i=e*2.4;t.limb([r[1],n(.44*Math.sin(i),.089,.88*Math.cos(i)),n(.84*Math.sin(i),.055,1.73*Math.cos(i))],.117,.014,7)}for(let n=0;n<11;n++){let i=r[5+n%4],a=2.4*n,o=1.82+n%3*.68,s=i.clone().add(new Wc(Math.cos(a)*o,1.28,Math.sin(a)*o).applyQuaternion(e.quaternion)),c=i.clone().lerp(s,.49);n%4==0&&(c.y+=.73),t.limb([i,c,s],.147,.021,8),t.cluster(s,1.84,!0,9),t.cluster(c,1.26,!0,5)}t.limb([r[2],n(-.79,1.23,.38),n(-1.47,1.33,.44),n(-1.57,1.77,.78)],.073,.012,7),t.cluster(n(-1.54,1.75,.78),.43,!0,7)}function il(e){let t=el(921);for(let n of[-1,1]){U(e,t,n*.971,1.19,9.7,.852,2.422,.073),U(e,Gc,n*.567,1.111,9.756,.064,2.21,.084);for(let t=0;t<8;t++){let r=9.813+t*.047,i=n*(.564+.009*Math.sin(t)),a=n<0?2.131-.054*t:2.13-t*.016;W(e,t%2?Yc:Qc,i,2.18-a/2,r,.137,a,.046,.013,-.009*t,.012,.018*n*t),W(e,t%2?Yc:Qc,0,2.194-.006*t,r,1.25,.094,.052,.012,0,0,-.008*t)}for(let t=0;t<7;t++)G(e,Gc,n*.703,.142+.327*t,9.736,n*.703,.142+.327*t,9.764,.025,6);for(let t of[.23,1.86])U(e,Gc,n*1.058,t,9.786,.061,.039,.105);G(e,Xc,n*1.058,.23,9.832,n*1.058,1.86,9.832,.022),G(e,Gc,n*.68,-.155,9.73,n*.68,-.155,10.04,.065),G(e,Qc,n*.68,-.155,10.04,n*.67,-.64,10.22,.043),G(e,Qc,n*.67,-.64,10.22,n*.5,-.75,10.15,.043),G(e,Kc,n*.5,-.75,10.15,n*.434,-.712,10.126,.061),U(e,Kc,.373*n,-.077,9.99,.72,.052,.56,.235,-.07*n,.056*n)}U(e,t,0,2.305,9.7,1.108,.196,.073),U(e,Gc,0,-.419,9.996,.221,.182,.872),W(e,Kc,0,-.417,10.425,.474,.301,.24,.045),U(e,Yc,0,-.444,10.546,.28,.176,.013),W(e,Gc,-.156,-.399,10.59,.139,.25,.126,.029);for(let t of[-1,1])G(e,Xc,.179*t,-.324,10.52,.179*t,-.324,10.557,.03,6)}function al(e,t,n){let r=J((n?9185:1505)+t*450),{blade:i,finish:a}=Qs(e,r);function o(e,t,n,a,o=2){for(let s=0;s<11;s++){let c=a*(.66+r()*.67);i(new Wc(e,t,n),o,2.4*s+n,c,c*(o===2?.43:.32),.65+.08*s,.28+r()*.14,r()*.8,r()-.5)}}function s(t,n,a,o){let s=new Wc(t,n,a);for(let c=1;c<=20;c++){let l=new Wc(t+.029*Math.sin(c*.47),n-o*c/20,a+.073*Math.sin(c*.53)+c*.006);c%2==0&&(G(e,qc,s.x,s.y,s.z,l.x,l.y,l.z,.007,4),s=l);let u=.07+.096*r();i(l,0,2.39*c,u,u*.91,-r()*.68,.21,r()*.7,r()-.5)}}for(let i of[-1,1]){for(let t of[-6.67,6.67]){for(let e=0;e<18;e++)o(i*(1.02+.35*r()),-1.23,t+r()*2.6-1.3,.42+r()*.56,e%3?1:2);for(let n of[-1,1])U(e,Gc,i*.88,-.51,t+n*.46,.46,.073,.53,.08,.2,.18)}for(let a of[-4.86,0,4.86]){for(let t=0;t<10;t++){let n=i*(.79+.24*r()),s=a+.99*(r()-.5);Fn(e,qc,n,.497,s,.093,.012,.11),t<4&&o(n,.503,s,.16+r()*.34,t%2?2:1),U(e,t%2?Jc:Zc,i*(.77+.28*r()),1.866,s,.071,.009,.052,.14,t*1.33)}t===1&&!n&&(U(e,Gc,i*.86,.616,a+.281,.056,.278,.049,.45),dr(e,q(256,112,e=>{e.fillStyle=`#8c8064`,e.fillRect(0,0,256,112),e.fillStyle=`#544e3b`,e.font=`bold 30px serif`,e.fillText(`六月の庭`,20,49),e.fillRect(9,74,126,6)}),i*1.178,.955,a+.54,.49,.233,-i*Math.PI/2,-.1,.18))}for(let a=0;a<21;a++){let c=r()*19-9.5;t===2&&Math.abs(c)<1.76||n&&t===1&&Math.abs(c)<1.1||(Fn(e,qc,1.213*i,2.581,c,.113,.038,.135+r()*.36),a%2&&o(1.23*i,2.576,c,.085+r()*.21,1),a%4==0&&G(e,Gc,i*1.19,2.58,c,i*1.458,2.39,c,.017),s(i*1.437,2.39,c,.24+1.92*r()**2))}for(let t=0;t<46;t++){let n=r()*19-9.5,a=t%2?2.063:.855;if(pn.some(e=>Math.abs(e-n)<.69))continue;let o=.07+r()**3*.47;U(e,t%3?Kc:Xc,i*1.419,a-o*.5,n,.006,o,.006+r()*.022)}}for(let t=0;t<46;t++){let n=r()*18.95-9.5,i=(r()-.5)*1.84;if(Fn(e,t%4==0?qc:Jc,i,.043,n,.22+r()*.215,.018+r()*.045,.31+r()*.28),t%2==0&&o(i,.074,n,.19+r()*.36),t%9==0){G(e,qc,i,.06,n,i+.03,.48,n+.045,.006,4);for(let t=0;t<5;t++)Fn(e,K(0xffe6af),i+.03+.022*Math.sin(t*1.26),.484,n+.045+.022*Math.cos(t*1.26),.018,.006,.017)}}for(let t of pn){for(let e of[-1,1])o(e*1.273,.065,t+e*.48,.23,1);Fn(e,K(2636087,.087,.42),0,.054,t+.128,.47,.009,.42)}if(n){for(let n of pn){let a=t?1:-1,s=a*(.24+r()*.31);for(let t=0;t<9;t++){let i=2.4*t,a=.14+r()*.46,c=s+a*Math.sin(i),l=n+Math.cos(i)*a;Fn(e,t%3?Jc:qc,c,.072,l,.17,.056,.22),o(c,.114,l,.22+.62*r(),t%3?2:1)}for(let e=0;e<120;e++){let t=r()*6.28,a=.067+r()*.122;i(new Wc(r()*2.33-1.16,.049+r()*.018,n+(r()-.5)*1.68),e%2,t,a,a*.57,.085+r()*.11,.14,.1,.19*r()-.095,!0)}let c=Q(e,-a*.46,.073,n+.49,r()-.5);U(c,Gc,0,0,0,.278,.024,.44);for(let e=0;e<6;e++)U(c,Xc,0,.021,e*.061-.15,.248,.023,.022,.42)}for(let n of[-1,1]){for(let i of[-8.63,-5.32,-4.19,-1.39,.72,3.96,5.26,7.97]){let a=.35+r()*1.94,c=i+(r()-.5)*.49;for(let i=-2;i<=2;i++){let l=c+i*.094;if(t===1&&Math.abs(l)<1.11)continue;Fn(e,i%2?qc:Jc,1.12*n,2.604,l,.21,.085,.158),o(1.16*n,2.637,l,.15+r()*.46,i%2?1:2);let u=2.43-.043*Math.abs(i);G(e,qc,1.16*n,2.636,l,1.427*n,u,l+.04,.014,5),s(1.44*n,u,l+.04,a*(.36+.6*r()))}}for(let t of[-4.86,0,4.86]){let a=r()>.5?1:-1;for(let o=0;o<14;o++){let c=t+a*(.96-o*.117);Fn(e,qc,n*1.419,.878+r()*.037,c,.044,.052+r()*.052,.114);for(let e=0;e<3;e++)i(new Wc(n*1.444,.896,c),0,n>0?e-1:Math.PI+e-1,.07+r()*.159,.111,r()*2-.93,.28,r(),r()-.5);o%5==1&&s(n*1.441,.883,c,.18+r()*.66)}}for(let i=0;i<8;i++){let a=(i-4)*2+.1;if(Math.abs(a)<1.45||!t&&Math.abs(a)<2.8)continue;let s=n*(.74+r()*.22);Fn(e,Jc,s,2.64,a,.39,.125,.7);for(let e=0;e<6;e++)o(s,2.737,a+r()-.5,.37+r()*.5,e%2?1:2)}}if(!t){for(let t of[-1,1]){for(let n=0;n<5;n++){let i=t*(1.175-n*.084);G(e,qc,i,2.536,9.91,i,2.48,10.03,.014),s(i,2.48,10.03,.25+r()**2*1.35)}for(let e=0;e<8;e++)o(t*(.72+.064*e),-1.28,10.35+r()*.52,.64+r()*.39,e%2?1:2);G(e,Kc,t*.24,-.29,9.88,t*.24,-.34,10.17,.065),G(e,Gc,t*.24,-.34,10.17,t*.173,-.43,10.31,.074)}W(e,Kc,.02,-.408,10.263,.433,.22,.29,.048),U(e,Yc,.07,-.413,10.414,.192,.134,.024)}}else for(let t=0;t<184;t++)U(e,t%3?Zc:Kc,r()*2.42-1.21,.057,r()*19-9.5,.047,.011,.103,.082,t*2.39);if(!t)for(let t of[-1,1]){for(let e=0;e<9;e++)s(1.16*t+r()*.245-t*.139,2.47,10+.027*r(),.47+r()*1.71);for(let e=0;e<9;e++)o(t*r()*1.22,.62,9.987,.086+r()*.18,1);G(e,Gc,t*.88,2.62,9.74,t*.98,2.41,10.03,.027)}if(t===1){for(let t of[-1,1]){W(e,Xc,1.169*t,2.426,0,.438,.168,2.14,.048),U(e,Gc,.947*t,2.474,0,.065,.139,2.19);for(let n=0;n<8;n++){let i=.11+.29*r();U(e,n%3?Xc:Kc,(n-3.5)*.243,2.463,t*(.99-i*.27),.241,.036,i,t*(.32+r()*.71))}G(e,Kc,.83*t,2.46,-1.16,.72*t,2.681,.29,.029),G(e,Yc,-.91,2.384,.89*t,.92,2.391,.89*t,.036)}for(let t of[-.76,-.52,-.08,.43,.53,.89,-3.78,-4.17])Fn(e,Jc,1.018,.507,t,.098,.026,.167),o(.991,.517,t,.48+r()*.53,2),o(.918,.508,t+.073,.24+r()*.29,1);for(let t of[-2.08,-2.21,-2.69,-1.13])Fn(e,Jc,.57,.091,t,.24,.063,.197),o(.52,.136,t,.3+r()*.32,2);for(let t of[-1,1]){let n=t*1.39;U(e,Xc,.48,2.132,n,.41,.031,.78,.62*t,0,.15),G(e,Qc,.34,2.27,n+.37*t,.422,1.83,n-.279*t,.013)}for(let t of[-1,1]){for(let n of[-1,1])G(e,Xc,.56*t,2.676,6+n,.56*t,2.94,6+n,.092);G(e,Gc,.56*t,2.9,5,.51*t,3.19,7.08,.047),G(e,Kc,.51*t,3.19,7.08,.29*t,2.97,4.69,.039),G(e,Gc,-.95,3.02,4.61+.16*t,.96,2.87,4.61+.16*t,.031)}for(let e=0;e<7;e++)s(-1.36,1.847,.39+.1*e,.53+r()*.93)}if(t===2){for(let e=0;e<14;e++)s(-1.22+.186*e,2.28,-1.64,.15+.92*r());il(e);for(let e of[-1,1]){for(let t=0;t<7;t++)s(e*(1.01+r()*.29),2.423,9.84,.37+r()*1.57);for(let e=0;e<9;e++)o((e-4)*.111,.075,9.48,.12+r()*.46)}for(let e=0;e<18;e++)o(.51,.061,.04+e*.14,.57,1)}a()}function ol(e,t,n){let r=ln.find(e=>e.track===n),i=ec.find(e=>e.track===n),a=n===3,o=Q(e,Ca(n,r.centres[0]),0,0);o.name=r.name;let s=(a?[733,859,187]:[29,311,618]).map(e=>el(e,!1,a)),c=el(a?819:655,!0,a);for(let[e,n]of r.centres.entries()){let l=a?e:i.cars-1-e,{body:u,art:d}=Bc(i,l,e===2?`tree`:e===1&&`vent`);u.name=`car:`+tc(i,l).number,u.position.z=n;let f=e===0?r.facing:-r.facing;if(u.rotation.y=f<0?Math.PI:0,o.add(u),a)for(let e of[-1,1]){let t=Q(u,e*1.369,0,0,e*Math.PI/2);dr(t,d.sideNumber,8.329*e,1.747,.044,.488,.138),dr(t,d.plate,8.333*e,1.445,.044,.146,.146)}nl(u,e,s,c,r.seed,a),al(u,e,a),e===2&&rl(u,t),e&&U(o,Qc,0,1.14,(n+r.centres[e-1])/2,1.12,2.075,.478)}}var sl=Math.PI*2;function cl(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t.getContext(`2d`)}function ll(){let e=cl(512),t=J(4432);e.fillStyle=`#534538`,e.fillRect(0,0,512,512);for(let n=0;n<440;n++){let n=t()*512,r=t()*sl,i=1+22*t()**3,a=12+t()*145,o=t()*512,s=t()<.48?`#231d13`:`#9e9071`;e.globalAlpha=.14+t()*.39;for(let c=0;c<a;c+=2){let l=(o+c)%512,u=n+Math.sin(l*sl/128+r)*4+7*Math.sin(l*sl/512),d=i*Math.sin(c*Math.PI/a)*.5+t()*2;e.fillStyle=s,e.fillRect(u-d,l,2*d,3),e.fillStyle=`#271e13`,e.fillRect(u-d,l,1.1,2.2)}}for(let n=0;n<570;n++){let n=t()*512,r=t()*512;e.globalAlpha=t()*.43+.1,e.fillStyle=t()<.66?`#838554`:`#bbbd9b`;for(let i=0;i<16;i++)e.fillRect(n+t()*10,r+t()*13,1+t()*3,2)}let n=new xe(e.canvas);n.colorSpace=x,n.wrapS=n.wrapT=c,n.anisotropy=4;let r=new T({map:n,roughness:.91});return r.userData.organic=!0,r}function ul(e,t,n){let r=[85,77,97,81][n];function i(n,i,a,o){let s=o*(.135+.24*t()),c=t()*.67-.33,l=22+21*t()+7*(1-i/768),u=r+t()*19-8;e.save(),e.translate(n,i),e.rotate(a),e.strokeStyle=`#524a21`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,0),e.lineTo(s*c,-.24*o),e.stroke(),e.translate(s*c,-.21*o);for(let n of[-1,1])e.fillStyle=`hsl(${u+n*3},${42+t()*23}%,${l+n*4}%)`,e.beginPath(),e.moveTo(-n*.65,0),e.bezierCurveTo(n*s,-.13*o,n*s+c*s,-.55*o,c*s,-o),e.quadraticCurveTo(s*c*.18-n,-.6*o,-n*.65,0),e.fill();e.restore()}function a(n,r,o,s,c){e.strokeStyle=c>1?`#443620`:`#66552b`,e.lineWidth=1.2+c*c*.64;let l=Math.sin(o)*s,u=-Math.cos(o)*s,d=(t()-.5)*.17;if(e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(n+.5*l+d*u,r+.5*u-d*l,n+l,r+u),e.stroke(),c===0){for(let e=0;e<7;e++){let a=.14+.134*e,s=2*(1-a)*a*d;i(n+l*a+s*u,r+u*a-s*l,o+(e%2?-1:1)*(.48+t()*.98),19+t()*23)}i(n+l,r+u,o,25+t()*23);return}let f=c===1?5:3;for(let e=0;e<f;e++){let i=(e+1.7)/(f+.7),p=e===f-1?t()*.47-.235:(e%2?-1:1)*(.46+t()*.68),m=2*(1-i)*i*d;a(n+l*i+m*u,r+u*i-m*l,o*.87+p,s*(.55+t()*.21),c-1)}}e.lineCap=`round`;for(let e of[-1,1,0])a(384,760,e*(.61+t()*.26)+(n-1.5)*.084,e===0?239:192,3)}function dl(){let e=cl(1536),t=J(21621);for(let n=0;n<4;n++)e.save(),e.translate(n%2*768,(n>>1)*768),e.beginPath(),e.rect(5,5,758,758),e.clip(),ul(e,t,n),e.restore();let n=new xe(e.canvas);n.colorSpace=x,n.anisotropy=4;let r=new T({map:n,vertexColors:!0,side:2,alphaTest:.31,roughness:.83});return r.userData={organic:!0,sway:!0,finish:`crown`},r}function fl(e,t,n,r=3){e.setAttribute(t,new g(n,r))}function pl(e,t){let n=new Oe,r=[],i=[],a=[],o=[],s=t?2:1;for(let n=0;n<=s;n++)for(let c=0;c<=s;c++){let l=c/s,u=n/s,d=l-.5;r.push(d,u,t?d*d*.44-u*u*.21:0),i.push((l+e%2)/2,(u+1-(e>>1))/2);let f=.37+.63*u;a.push(f,f,f);let p=n*(s+1)+c;c&&n&&o.push(p-s-2,p-s-1,p,p-s-2,p,p-1)}return fl(n,`position`,r),fl(n,`uv`,i,2),fl(n,`color`,a),n.setIndex(o),n.computeVertexNormals(),n}function ml(e,t,n,r){let i=new Oe,a=[],o=[],s=[],c=0,l=new N,u=new N,d=new N,f=new N(1,0,0);Math.abs(e[1].clone().sub(e[0]).normalize().x)>.85&&f.set(0,0,1);for(let i=0;i<e.length;i++){let p=i/(e.length-1),m=n+(t-n)*(1-p)**1.3;i>0&&(c+=e[i].distanceTo(e[i-1])),l.subVectors(e[Math.min(i+1,e.length-1)],e[Math.max(i-1,0)]).normalize(),d.crossVectors(l,f).normalize(),f.crossVectors(d,l).normalize();for(let n=0;n<=r;n++){let l=sl*n/r,h=m*(1+.105*Math.cos(5*l+p*1.86)+.087*Math.sin(3*l+p));if(u.copy(e[i]).addScaledVector(f,h*Math.cos(l)).addScaledVector(d,h*Math.sin(l)),a.push(u.x,u.y,u.z),o.push(n/r,c/(t*4+.75)),n&&i){let e=i*(r+1)+n;s.push(e-r-2,e-r-1,e,e-r-2,e,e-1)}}}return fl(i,`position`,a),fl(i,`uv`,o,2),i.setIndex(s),i.computeVertexNormals(),i}function hl(e){let t=J(62631),n=ll(),r=dl(),i=Array.from({length:8},(e,t)=>pl(t%4,t>=4)),a=new N(0,1,0),o=new N,s=new N,c=new he,l=(e,n)=>e+t()*(n-e);function u(t,r,i,a){e.add(new P(ml(t,r,i,a),n))}function d(e){let t=un(e.position.z,2*e.scale.y)&&Math.abs(e.position.x+5.815)<1.55+2*e.scale.y;if(!t&&(Math.abs(e.position.z)>108||Math.abs(e.position.x)>4.3+1.6*e.scale.y))return!1;if(e.updateMatrix(),t){e.geometry.boundingBox||e.geometry.computeBoundingBox(),c.copy(e.geometry.boundingBox).applyMatrix4(e.matrix);let{min:t,max:n}=c;if(n.x>-5.815-1.52&&t.x<-4.295&&t.y<3.16&&(un(t.z,.45)||un(n.z,.45)))return!0}let n=e.geometry.attributes.position;for(let t=0;t<n.count;t++)if(s.fromBufferAttribute(n,t).applyMatrix4(e.matrix),Math.abs(s.x)<4.3&&s.y<4.34)return!0;return!1}function f(n,s,c,u,f=0){let p=t()*sl;for(let m=0;m<u;m++){let u=p+m*2.4,h=l(.14,1.65)+f,g=l(.69,1.2)*s,_=i[(c?4:0)+Math.floor(t()*4)],v=new P(_,r);o.set(Math.sin(h)*Math.cos(u),Math.cos(h),Math.sin(h)*Math.sin(u)),v.quaternion.setFromUnitVectors(a,o),v.rotateY(l(-1.6,1.6)),v.position.copy(n),v.scale.set(g*l(.73,1.31),g,g),d(v)||e.add(v)}}function p(e,n){for(let r=0;r<9;r++){let i=r*sl/9+t()*.24,o=[e.clone().addScaledVector(a,.82*n)];for(let r=1;r<=4;r++){let a=r*.51*n,s=i+t()*.29;o.push(new N(e.x+a*Math.cos(s),e.y+(.76/r-r*.069)*n,e.z+a*Math.sin(s)))}u(o,.185*n,.01,7)}}function m(e,n,r){let i=e.map(e=>new N(...e));u(i,n,.025,8),f(i[i.length-1],r,!0,7);for(let e=0;e<8;e++){let a=e*2.4+t()*.48,o=i[1+e%(i.length-1)],s=l(.35,.96)*r,c=o.clone().add(new N(.51*s*Math.sin(a),s*l(-.19,.25),.51*s*Math.cos(a))),d=o.clone().add(new N(s*Math.sin(a),s*l(.19,.78),s*Math.cos(a)));u([o,c,d],n*.285,.008,5),t()<.94&&f(d,r*l(.53,.9),!0,4)}}function h(e,t,n,r){let i=(i,a,o)=>[e+i*n,-1.52+a*n,t+o*n*r],o=[i(0,-.12,0),i(.05,.19,.05),i(.16,.78,.06),i(-.03,1.49,-.16),i(-.49,2.6,-.81),i(-.61,3.44,-1.24),i(-.43,4.22,-1.53),i(-.27,4.94,-1.57),i(-.34,5.52,-1.14),i(-.78,6.44,-.81),i(-.66,7.44,-.67),i(-.16,8.21,-.93),i(-.47,9.03,-.55)],s=o.map(e=>new N(...e));u(s,.485*n,.07,15),p(s[0],n),m([o[5],i(-1.32,4.15,-1.1),i(-2.02,4.55,-.71),i(-2.28,4.73,-.15),i(-2.39,5.21,.32)],.206*n,1.15*n),m([o[6],i(.19,4.52,-2.27),i(.64,4.75,-3.37),i(.75,5.53,-4.24)],.17*n,1.7*n),m([o[7],i(.46,5.2,-1.93),i(1.29,5.09,-2.66),i(2.29,5.81,-3.27)],.149*n,1.42*n),m([o[7],i(-1.14,5.45,-2.36),i(-1.88,5.61,-3.47),i(-2.42,6.45,-3.82)],.163*n,1.68*n),m([o[8],i(-1.05,5.73,-.04),i(-1.84,5.32,.72),i(-2.06,5.52,1.63)],.143*n,1.35*n);for(let e=0;e<6;e++){let t=2.4*e,r=s[8+e%4],i=new N(Math.cos(t)*n,l(.18,.54)*n,Math.sin(t)*n),o=r.clone().addScaledVector(i,1.39),c=r.clone().addScaledVector(i,2.69).addScaledVector(a,n);m([r.toArray(),o.toArray(),c.toArray()],.14*n,1.85*n)}f(s[12],1.91*n,!0,11);for(let e=1;e<5;e++)f(s[e],.56*n,!0,5)}function g(e,n,r,i,a=!1){let o=[],s=l(-.133,.133),c=t()*sl,d=i*l(.017,.041);for(let t=0;t<=6;t++){let a=t/6;o.push(new N(e+i*a*(s+.053*Math.sin(c+t*1.45)),n+i*a*.86,r+a*i*.079*Math.cos(c+t)))}u(o,d,d*.115,a?5:8);let p=a?7:13,m=l(.18,.33)*i;for(let t=0;t<p;t++){let n=t/p,r=o[2+Math.floor(n*4)],s=c+t*2.4,h=m*l(.71,1.21)*(1-n*.56),g=r.clone().add(new N(h*Math.cos(s),i*l(.115,.235),h*Math.sin(s)));e<-7.5&&un(g.z,4)&&Math.min(r.y,g.y)<3.7&&(g.x=Math.min(g.x,-7.63));let _=r.clone().lerp(g,.55);_.y-=.065*i,u([r,_,g],d*(.51-n*.23),d*.053,a?4:5),f(g,i*l(.19,.29),!1,a?5:7),!a&&t%2==0&&f(_,i*.19,!1,4)}f(o[6],i*.257,!1,7)}function _(e){u(e,.051,.018,5)}return{tree:g,trackTree:h,cluster:f,vine:_,limb:u,branch:m}}var gl=K(7433054,.91,.06),_l=K(4928550,.76,.52),vl=K(2697249,.93,.03);function yl(e,t,n){let r=e.scale.x,i=e.scale.y,a=new D;a.position.copy(e.position),a.quaternion.copy(e.quaternion),e.parent.add(a),e.visible=!1,U(a,vl,0,0,-1.61,r,i,.17),U(a,gl,0,-i/2+.11,-.78,r,.22,1.72);for(let e of[-1,1])U(a,vl,e*(r*.5-.09),0,-.88,.16,i,1.48),(!n||t()<.58)&&U(a,gl,e*(r*.5-.09),0,-.09,.18,i,.26);let o=n?.12:.38,s=[],c=[];for(let e=0;e<=10;e++){let n=(e/10-.5)*r,a=i*(-.42+t()*o+.064*Math.abs(e-5));s.push(n,-.49*i,0,n,a,-.08*t()),e&&c.push(e*2-2,e*2,e*2+1,e*2-2,e*2+1,e*2-1)}let l=new Oe;l.setAttribute(`position`,new g(s,3)),l.setIndex(c),l.computeVertexNormals(),a.add(new P(l,gl)),n||(U(a,_l,0,i*.31,-.05,r,.094,.11),U(a,_l,t()-.5,.12,-.06,.08,i*.68,.08,-.19,0,t()*.27));for(let e=0;e<3;e++){let e=(t()-.5)*r;G(a,_l,e,-.38*i,-.072,e+t()*.37,-.51+t()*1.16,.33*t(),.019,4)}}function bl(e,t,n,r,i,a,o,s){let c=t*.5,l=(c-a)*i,d=new C().moveTo(-c*i,0).lineTo(l,0);for(let t=1;t<=12;t++){let n=t/12,c=l+i*(a*n+(s()-.5)*.51),u=o*(.53*Math.sqrt(n)+.47*n)+s()*.37;d.lineTo(c,u),t%2==1&&G(e,_l,c,r,-u-.42,c+.04,r+s()*.5-.3,-u+.54,.022,4)}d.lineTo(c*i,o+.41).lineTo(c*i,n).lineTo(-c*i,n).closePath();let f=new P(new u(d,{depth:.24,bevelEnabled:!1}),gl);f.rotation.x=-Math.PI/2,f.position.y=r-.13,e.add(f),U(e,gl,l,r-1.38,-.066,.22,2.79,.28),U(e,gl,c*i,r-1.35,-o,.29,2.84,.33);for(let t=0;t<4;t++){let t=l+s()*.15;G(e,_l,t,r-.05,-.04,t+s()*.28,r+.32+s()*.75,-.16,.02,4)}}function xl(e,t,n){let r=e.children[0];if(!(r instanceof P)||!r.material.metalnessMap||Math.abs(r.rotation.y-Math.PI)>.01)return;let i=r.scale.x,a=r.scale.y,o=-r.position.z,s=!!e.userData.infill||Math.abs(e.position.x)<38,c=[...e.children].filter(e=>e instanceof P),l=c.find(e=>e.material===r.material&&Math.abs(e.position.z)<.001&&e!==r);if(!l||o<7)return;let u=l.scale.y,d=n()<.5?-1:1,f=l.scale.x*(i>9&&n()<.4?2:1),p=o/Math.round(o/3.43),m=n()<.46,h=e.position.z,g=e.position.x>0&&h>-55&&h<-9,_=n()<.76;for(let e of c){let{x:t,y:o,z:c}=e.position;if(e===r)continue;let l=d*t>i/2-f-.04&&c>-p-.02;if(e.material===r.material)m&&l&&o>a-u?yl(e,n,!0):s&&o>4&&Math.abs(t)<=i/2&&n()<.13&&yl(e,n,!1);else if(m&&(o>=a||o>a-u&&l))e.visible=!1;else if(_&&e.material instanceof T&&e.material.polygonOffset&&e.material.map&&e.geometry.type===`PlaneGeometry`&&(e.visible=!1),m&&o+e.scale.y/2>=a&&l&&e.scale.y>u+.2){let t=Math.min(u,e.scale.y-.13);e.scale.y-=t,e.position.y-=t*.5}}m&&bl(e,i,o,a,d,f,p,n);let v=a+e.position.y,y=(t,n,r)=>new N(t,n,r).applyQuaternion(e.quaternion).add(e.position);if(n()<(s?.73:.42)){let e=y(-d*i*.27,a+.07,-o*.39),r=g?1.1+n()*1.2:2.2+n()*4.35;t.tree(e.x,e.y,e.z,r,!0)}if(s)for(let r=0;r<8;r++){let o=(n()-.5)*(i-.36),s=m&&d*o>i/2-f?a-u+.15:a+.34,c=.72+n()*1.29,l=y(o,s,-.17);if(t.cluster(l,c,!1,6),r%2==0)continue;let p=Math.floor(3+6*n()),h=y(o,s,.35),g=[l,h.clone()];for(let r=0;r<p;r++)h.x-=Math.sign(e.position.x)*.071,h.y=Math.min(v+.33,h.y)-.52,h.z+=n()*.37-.185,g.push(h.clone()),t.cluster(h,c*(1-.69*r/p),!1,4,1.72);t.vine(g)}}function Sl(e,t){for(let n of[1,-1]){let r=n>0?24.43:-8.36;for(let i=0;i<2;i++)for(let a=-129;a<130;a+=4.3+t()*6.7){let o=1.57+i*3.95+t()*1.93,s=Math.abs(po(r+n*o,a))<8.5;if(s)continue;let c=s?9.82+t()*2.93:11.75+t()*7.53;e.tree(r+n*o,-7.5,a,c,i>0||Math.abs(a)>56)}for(let i=-102;i<103;i+=1.43+t()*3.89){let a=t()<.21&&!(n>0&&i>-7&&i<9),o=new N(r,.04,i);a&&e.tree(o.x,o.y,o.z,1.86+t()*2.89,!0);for(let n=0;n<3;n++)e.cluster(o,.56+t()*1.1,!0,6),o.z+=.33+t()*.49;(a||t()<.37)&&(o.x-=.21*n,e.cluster(o,1.27,!0,5,1.65))}}}function Cl(e){let t=new D,n=hl(t),r=J(205814);n.trackTree(7.65,-56.62,1.04,1),n.trackTree(7.86,56.82,.88,-1);for(let t of e.children)t instanceof D&&t.name.startsWith(`block:`)&&!t.userData.infill&&xl(t,n,r);Sl(n,r);for(let[e,t,r]of[[7.5,-47.25,8.56],[8.31,-29.08,4.8],[7.89,24.63,8.92],[7.14,41.45,6.45],[-7.48,10.2,8.32],[-7.11,34.05,8.04],[6.1,-72.4,12],[-6.92,44.6,9.34],[10.7,-53,9.8],[22.4,27,14.5],[22.9,-69,12.6],[9.7,74,10.1],[22,-98,11],[6.32,93,8.2],[-6.74,-95,13.3],[11.34,-93,10.3],[21.8,94,12.8],[11.04,-19,10.8]])n.tree(e,-1.47,t,r);for(let e of[0,16.06])for(let t of e?[-91,-65,71,90]:[-90,-68,68,89]){let i=e+(t%2?1:-1)*.93;n.tree(i,0,t,6.2+r()*3.4,!0),Rn(i,t,.84,.84),In[In.length-1].future=!0}for(let e of[-1,1])for(let t of[3,6])for(let i=0;i<24;i++){let a=e*(108+4.7*i+r()*2.3),o=t===3?-1:1,s=Ca(t,a)+o*(1.23+r()*.62),c=Sa(a)-1.39;i%4==1&&n.tree(s,c,a,3.1+6.8*r(),!0);for(let e=0;e<4;e++)n.cluster(new N(s-r()*o,c,a+e*.7),.67+r()*1.38,!0,4);i<11&&n.cluster(new N(s-3.45*o,c,a+r()),1.1,!0,5)}ol(e,n,4),wl(n,t);let i=J(7102);for(let t of e.children)t instanceof D&&t.userData.infill&&xl(t,n,i);for(let[t,r]of[[-29,-90.7],[-25,-63.4],[-26.7,12.45],[-30.4,87.9],[-34,107.6]]){let a=ho(r)+.035;n.tree(t,a,r,4.45+i()*3.25,!0);for(let e=0;e<5;e++)n.cluster(new N(t+e*.87,a,r),.48+i(),!0,5);for(let n=0;n<8;n++)U(e,vl,t+n*.61,a+.004,r+.14*Math.sin(n),.71,.008,.037,0,(i()-.5)*.6)}e.add(t),ol(e,n,3)}function wl(e,t){let n=J(43117),{blade:r,finish:i}=Qs(t,n),a=N;for(let t of[-1,1]){for(let i=108;i<224;i+=.49+n()*.77){let o=i*t,s=Sa(o)-1.344,c=Ca(4,o)+2.17,l=2.4*Math.sin(.093*i+t);for(let t=0;t<4;t++){let u=t===0?c+l:Ca(3+Math.floor(n()*4),o)+n()*1.53-.76,d=.17+n()**2*.67+Math.max(0,i-119)*.006,f=new a(u,s,o+n()*.5),p=i<149?9:5;for(let e=0;e<p;e++)r(f,t%3==0?2:1,2.4*e+o,d*(.62+n()*.66),d*.22,.72+.76*e/p,.26,n()*.68,n()-.5);t===0&&i>117&&e.cluster(f,d+.62,!1,5)}}for(let r=109;r<215;r+=1.46+n()*2.16){let i=r*t,o=Sa(i)-1.32;for(let s of[3,4,5,6]){if(Math.sin(r*.178+s*4+t)<-.32)continue;let c=Ca(s,i)+(n()-.5)*1.34,l=(.54+n()*.86)*Math.min(2.7,.69+(r-108)*.041);e.cluster(new a(c,o+l*.29,i),l,!0,7);for(let t=0;t<4;t++)e.cluster(new a(c+.6*Math.sin(t*2.4),o+.15,i+.52*t),l*.56,!1,4)}if(r>140&&r<195){let t=Ca(n()<.5?3:4,i)+.6;e.tree(t,o,i,1.4+n()*(r<161?1.9:6.4),!0)}}for(let i of[-1,1])for(let o=109.8;o<151;o+=.86+n()*1.51){let s=o*t,c=Sa(s)-1.11,l=(Ca(i<0?3:6,s)+Ca(i<0?4:5,s))/2+i*.49*Math.cos(o*.53),u=.35+.9*n()+Math.max(0,o-123)*.039;e.cluster(new a(l,c+u*.18,s),u,!0,7),o>129&&n()<.37&&e.tree(l,c,s,1.3+n()*2.9,!0);for(let e=0;e<12;e++)r(new a(l,c,s),2,2.4*e,u*(.46+n()*.31),.213*u,.78+.057*e,.25,n()*.91)}for(let r=123;r<462;r+=2.34+n()*4.9){let i=r*t,o=Sa(i)-1.34,s=Ca(n()<.5?4:5,i)+n()*2.3-1.15,c=r<154?1.46*n()+.75:r<246?3.18+n()*6.23:6.31+n()*8.3;if((r<260||n()<.37)&&e.tree(s,o,i,c,!0),r>201)for(let t of[-1,1]){let s=Ca(t===-1?4:5,i)+t*1.64,c=(r>315?5.6:3.86)+n()*2.4,l=new a(s,o+c*.93,i);e.limb([new a(s,o,i),l],.16,.043,5),e.cluster(l,c,!1,r>310?6:9),e.cluster(new a(s,o+c*.38,i),c*.76,!1,5)}if(r<233&&n()<.3){let t=new a(s,o,i),n=new a(s-1.96,o+.32,i+3.32);e.limb([t,t.clone().lerp(n,.63),n],.148,.062,6),e.limb([n,new a(n.x-.9,o+1.8,n.z+.18)],.063,.01,5),e.vine([n,new a(n.x+.25,o+.19,n.z+.82),new a(n.x-.37,o+.05,n.z+1)])}}}i()}var Tl=K(2039838,.89,.09),El=K(8601893,.87,.24),Dl=K(6705989,.69,.49),Ol=K(0xaeab96,.73,.24),kl=K(9531471,.66,.43),Al=K(2697512,.68,.38),jl=K(7374980,.27,.46),Ml=[Tl,El,kl,Al,K(2638144,.81,.14)];function Nl(e,t,n,...r){let i=new Ae(r.map(e=>new N(...e)));e.add(new P(new ne(i,r.length*3,n,5),t))}function Pl(e,t,n,r,i=.016){if(!(e.geometry instanceof v))return;let{width:a,height:o}=e.geometry.parameters,s=Math.max(8,Math.round(33*a)),c=[],l=[],u=[],d=r()*6;for(let e=0;e<=s;e++){let f=e/s,p=(f-.5)*a,m=le.lerp(t,n,f),h=(.43*Math.sin(d+f*11)+r()-.52)*Math.min(.14,m*.65),g=Math.min(1,Math.max(.006,m+h));for(let t=0;t<3;t++){let n=g*t*.5,a=i*(.22+.35*Math.cos(f*17+d)+r()*.44);if(c.push(p,(.5-n)*o,Math.max(0,a)*(t*.5)**3),l.push(f,1-n),!e||!t)continue;let s=e*3+t;u.push(s-4,s-3,s-1,s-3,s,s-1)}}let f=new Oe;f.setAttribute(`position`,new g(c,3)),f.setAttribute(`uv`,new g(l,2)),f.setIndex(u),f.computeVertexNormals(),e.geometry=f}function Fl(e,t,n,r,i){let a=new C(n.map(([e,t])=>new ke(e,t))),o=new u(a,{depth:i,bevelEnabled:!1}),s=new P(o,t);return s.position.z=r,e.add(s),s}function Il(e,t){for(let n of[-1,1]){let r=.554*n;for(let i=0;i<7;i++){if(t()<.32)continue;let a=.887+i*.118;Fl(e,jl,[[r,a],[r,a+.117],[r-n*.017,a+.104],[r-n*(.026+t()*.083),a+.026+t()*.081],[r-n*.017,a+.023]],.429,.004)}}for(let n=0;n<28;n++){let r=.009+t()**2*.061,i=Fl(e,n%3==0?Dl:jl,[[0,0],[r,r*.21],[r*.76,r*.47],[-r*.4,r*.83]],0,.003);i.position.set((t()-.5)*1.28,.004+t()*.004,.491+t()**3*.43),i.rotation.set(-Math.PI/2,.03*t(),t()*6)}}function Ll(e,t,n,r){let i=t.filter(e=>e.position.y>.895&&e.position.y<1.75&&e.position.z>.305);for(let e of i)e instanceof P&&e.material.transparent&&(e.visible=!1);for(let t=0;t<3;t++){let a=.953+.268*t,o=Q(e,-.548,a,.349),s=n&&t===1?-.19:-.028*r(),c=Array.from({length:12},()=>r()<(n?t===2?.54:.78:.44));for(let e of i){let i=e.position;i.y<a-.066||i.y>a+.202||Math.abs(i.x)>.548||!e.visible||(Math.abs(i.z-.367)<.001?(c[Math.round(i.x/1.1*12+5.5)]||s<-.1)&&(e.visible=!1):i.z>.45&&r()<.62?e.visible=!1:e instanceof P&&e.geometry instanceof v&&(n&&t!==2?e.visible=!1:t===1&&Pl(e,1,.1,r,.005)),i.sub(o.position),o.add(e))}o.rotation.set(s*1.46,0,s);for(let e=0;e<5;e++){let e=.017+r()*.032;U(o,Dl,r()*1.03+.026,.011,.037,e,.008,.06,0,r()*.41)}}U(e,Al,0,1.322,.276,1.112,.856,.009);for(let t=-5;t<=5;t++){let n=t*.102;U(e,Dl,n,1.307,.288,.009,.788,.018);for(let t of[1.07,1.36,1.612])U(e,Tl,n+.021,t,.282,.014,.057,.004)}for(let t=0;t<(n?6:2);t++){let n=r()*.931-.47,i=1.63-r()*.59;Nl(e,Ml[t%5],.004+r()*.004,[n,1.738,.386],[n+.013,1.662,.379],[n+.042,i+.01,.449],[n+.008,i-.065,.469],[n-.029,i-.043,.489]),G(e,kl,n-.029,i-.043,.489,n-.041,i-.04,.493,.003)}Il(e,r)}function Rl(e,t){U(e,Tl,0,.496,.278,1.192,.807,.011);for(let t of[-1,1]){U(e,Dl,.596*t,.478,.349,.028,.805,.185),U(e,El,.579*t,.478,.437,.048,.819,.021);for(let n=0;n<6;n++)U(e,Tl,.58*t,.146+n*.126,.448,.018,.048,.006)}U(e,Dl,0,.105,.351,1.18,.037,.152),U(e,Dl,0,.858,.408,1.164,.042,.038);for(let t=0;t<17;t++)U(e,Al,-.504+t*.026,.536,.307,.017,.477,.04);for(let t=0;t<10;t++){let n=.339+t*.044;G(e,Dl,-.521,n,.342,-.075,n,.342,.012);let r=t%2?.448:0;t!==9&&Nl(e,kl,.009,[r-.521,n,.342],[r-.541+t%2*.04,n+.023,.342],[r-.521,n+.044,.342])}let n=Q(e,.257,.554,.309);G(n,Al,0,0,-.015,0,0,.007,.214,32);for(let e=0;e<7;e++){if(e===5)continue;let t=Q(n,0,0,.022);t.rotation.z=e*Math.PI*2/7,U(t,Dl,.098,.014,0,.167,.055,.012,.41,0,.17)}G(n,El,0,0,0,0,0,.061,.051,14);for(let e=1;e<=6;e++){let t=new P(new re(e*.035,.0036,5,28,e===6?Math.PI*1.63:Math.PI*2),Dl);t.position.z=.064+e*.001,n.add(t)}for(let e=0;e<5;e++){let t=e*2*Math.PI/5;G(n,Dl,0,0,.071,.21*Math.cos(t),.21*Math.sin(t),.071,.005)}U(e,Al,.048,.216,.31,.846,.128,.048);for(let n=0;n<5;n++){let r=.453-n*.037;U(e,kl,r,.217,.347,.013,.041,.026),Nl(e,Ml[n],.007,[r,.22,.348],[r,.186,.39],[r-.044,.125,.414],[r-.108,.137,.391],[r-.112,.211+t()*.12,.369])}for(let n=0;n<7;n++){let r=.539-n*.013;Nl(e,Ml[n%5],.005,[r,.84,.329],[r-.033,.795,.389],[r-.19,.789-t()*.07,.445],[r-.41,.45+t()*.24,.499],[r-.467,.434+t()*.19,.475])}}function zl(e,t,n){let r=Q(e,-.602,.087,.45,-.103);r.rotation.z=-.064,Fl(r,t,[[0,0],[1.181,0],[1.175,.064],[.9,.079],[.885,.055],[.821,.116],[.786,.082],[.69,.093],[.603,.1],[.52,.119],[.434,.226],[.423,.163],[.336,.275],[.343,.231],[.243,.352],[.24,.498],[.201,.524],[.214,.598],[.174,.611],[.15,.78],[0,.78]],0,.021);for(let e of[.14,.684])G(r,El,0,e-.052,.015,0,e+.05,.015,.016),U(r,El,.038,e,.027,.071,.041,.01),G(r,Al,.055,e,.029,.055,e,.04,.008);for(let e=0;e<9;e++)U(r,Tl,.132+e*.083,.046,.023,.062,.009,.003);for(let e=0;e<10;e++){let e=.2+n()*.37,t=.005+n()*.017;U(r,El,.053+n()*.112,e,.022,t,.011,.006,0,0,n()*1.6)}let i=Q(e,.231,.099,.543);i.rotation.set(-.51,-.13,-.105);for(let e=-3;e<=3;e++)U(i,Dl,0,e*.018,0,.578,.006,.012,0,n()*.04);for(let e=-2;e<=2;e++)U(i,El,e*.131,0,.004,.013,.134,.018)}function Bl(e,t){let n=e.position.z===4.55,r=e.children.slice(),i=Ol;for(let e of r){if(!(e instanceof P))continue;let{x:r,y:a,z:o}=e.position;e.geometry instanceof v&&Math.abs(r)>.6&&(a<1||n?e.visible=!1:Pl(e,.32,.85,t,.004)),a===.481&&(i=e.material),a>.112&&a<.89&&o>.3&&((n||e.geometry instanceof v&&a>.665)&&(e.visible=!1),!n&&a===.421&&(e.rotation.x=.89),!n&&Math.abs(a-.619)<.008&&(e.visible=!1)),a===1.794&&(n?(e.position.z=.483,Pl(e,.96,.47,t,.007)):Pl(e,.92,.39,t,.005))}if(Ll(e,r,n,t),n){Rl(e,t),zl(e,i,t),U(e,Dl,0,1.793,.462,1.165,.101,.012),U(e,Tl,0,1.793,.471,.924,.059,.008);for(let n=0;n<22;n++)U(e,El,n*.039-.417,1.793,.476,.006,.062,.007,0,0,t()-.5)}else{U(e,Al,.266,.692,.534,.155,.209,.005);for(let n=0;n<3;n++)Nl(e,Ml[n],.005,[.437,.626,.501],[.438,.564,.551],[.45-n*.024,.425,.559],[.442-n*.029,.36+t()*.12,.512]);U(e,Dl,-.214,.709,.447,.645,.208,.011);for(let t=0;t<7;t++)U(e,Al,-.212,.631+t*.024,.454,.505,.009,.007)}}function Vl(e,t){let n=e.position.z>0,r=Q(e,-.309,.127,.302,n?-.145:-.074);for(let i of e.children.slice()){if(!(i instanceof P))continue;let{x:e,y:a,z:o}=i.position;i.geometry instanceof v?Pl(i,n?.78:.24,.12,t,.009):a===.376||a===.598?(i.position.sub(r.position),r.add(i)):a===.909&&e>0||a===.552?i.visible=!1:a===.58&&(i.scale.y=.43,i.position.y=.852),a===.651&&(i.rotation.z=.098),Math.abs(e)>.324&&a<.69&&n&&e<0&&(i.visible=!1)}if(U(e,Al,0,1.042,0,.64,.058,.553),U(e,Al,0,.533,-.266,.64,1.005,.028),U(e,Al,.307,.527,0,.031,.994,.542),U(e,Dl,-.307,.83,0,.034,.39,.552),U(e,El,-.311,.526,.25,.022,.986,.039),U(e,Dl,-.31,.52,-.239,.026,.958,.068),U(e,Al,0,.542,.014,.53,.197,.477),G(e,Tl,.141,.908,.284,.141,.908,.289,.084,24),Nl(e,El,.012,[.219,.956,.299],[.125,.999,.319],[.052,.904,.336],[.102,.836,.345],[.181,.842,.358]),!n)U(e,Dl,-.307,.361,0,.032,.557,.547);else{let t=Q(e,-.318,.077,-.217,-.15);Fl(t,Dl,[[0,0],[.436,0],[.436,.067],[.32,.144],[.296,.112],[.166,.23],[.128,.216],[.04,.329],[0,.293]],0,.008).rotation.y=-Math.PI/2}for(let n=0;n<10;n++){let r=t()*.335-.216,i=t()*.265-.149,a=Q(e,r,.132+Math.floor(n/4)*.071,i,t()*2);G(a,n%2?El:Dl,-.052,0,0,.047,0,0,.034,10),G(a,Ol,-.057,0,0,-.052,0,0,.032,10),G(a,Tl,-.059,.014,0,-.057,.014,0,.009,8)}r.rotation.z=-.1,r.rotation.x=.06}var Hl=K(2435625,.57,.22),Ul=K(1448215,.78,.04),Wl=K(0xc6b9a1,.58,.19);function Gl(e,t,n){t.visible=!1;let r=Q(e,0,0,t.position.z,t.rotation.y);for(let e=0;e<8;e++){let t=(e-3.5)*.279;for(let e of[-.143,.086])if(n()<.17){for(let n of[-1,1]){U(r,Dl,t+n*.116,e,.006,.012,.182,.009);for(let i=0;i<3;i++)U(r,El,t+n*.071,e-.062+i*.053,.004,.017,.028,.008)}Nl(r,Tl,.006,[t-.087,e+.086,.01],[t-.08,e-.12,.062],[t+.068,e-.154,.105],[t+.09,e+.05,.009])}else{U(r,n()<.31?Ul:Hl,t,e,.006,.269,.216,.012);for(let n=-3;n<=3;n++)U(r,Tl,t,e+n*.029,.013,.261,.003,.003)}U(r,Dl,t,.265,.005,.273,.028,.011)}}function Kl(e,t,n,r){let{width:i,height:a}=t.geometry.parameters,o=i*.5,s=a*.5,c=Q(e,0,0,t.position.z,t.rotation.y),l=t.position.z>0?1:-1,u=l*(o-.135),d=-s+.092;for(let[e,t]of[[l*o,d-.046],[u-l*.2,-s],[u-.26*l,d+.27]]){let r=u,i=d;for(let a=1;a<=7;a++){let o=u+(e-u)*a/7+(n()-.5)*.017,s=d+(t-d)*a/7+(n()-.5)*.017;G(c,Tl,r,i,.003,o,s,.003,.003,4),a%3==0&&G(c,Dl,o,s,.003,o-.053*l,s+.011,.003,.002,4),r=o,i=s}}for(let e=0;e<12;e++){let t=.008+.03*n();U(c,e%4?Dl:Wl,u+(n()-.5)*.085,d+(n()-.5)*.048,.003,t,.009,.008,0,0,n()*2)}!r&&n()<.4&&Pl(t,1,.34+n()*.34,n,.004)}function ql(e,t,n){let r=e.children.slice(),i=r.find(e=>e instanceof P&&e.geometry instanceof v);if(!(i instanceof P))return;let a=i.geometry.parameters.width+.063,o=i.geometry.parameters.height+.062,s=!n&&e.position.z===5.7,c=Math.abs(e.position.x)===1.66,l=a*.35,u=s?.18:.016+t()*(n?.101:.13),d=Q(e,0,0,0),f=0;for(let e of r)e instanceof P&&(e.position.y>o/2+.095?e.geometry.type===`BoxGeometry`?e.position.x>0&&(f=e.position.y):e.position.x>0&&(e.visible=!1):(d.add(e),e.geometry instanceof v&&(c?Gl(d,e,t):Kl(d,e,t,s))));d.rotation.set(s?.042:t()*.053,s?-.48:(t()-.5)*.183,-u,`YXZ`);let p=new N(-l,o/2+.036,0);d.position.copy(p).sub(p.clone().applyQuaternion(d.quaternion)),d.updateMatrix();let m=new N(l,o/2+.051,0).applyMatrix4(d.matrix),h=f-.195;G(e,El,l,f,0,l+.041,h,.024,.02),G(e,Dl,l+.041,h,.024,l+.051,h-.073,.036,.012),Nl(e,Tl,.014,[l-.032,f,0],[l-.025,h-.026,.076],[m.x+.019,m.y+.289,m.z*.91],m.toArray());let g=m.clone().add(new N(-.036,-.076,.057));if(Nl(e,El,.007,[l,h,.032],[l-.12,h-.24,.099],[m.x-.158,m.y+.191,m.z+.014],g.toArray()),U(d,El,l,o/2+.019,0,.202,.033,.128,0,0,.062),s){Nl(e,Tl,.005,[l+.048,h,.029],[l+.108,h-.192,.022],[l+.118,h-.304,.006],[l+.067,h-.354,.02]);for(let t of[-.012,.01])G(e,Dl,l+.067,h-.354,.02,l+.056+t,h-.398,.04+.5*t,.002);U(d,El,l-.023,-o/2-.033,.104,.645,.014,.02,0,0,-.107);for(let e=0;e<3;e++){let t=.531+.138*e;G(d,Dl,t,-o/2-.012,.08,t,-o/2-.033,.109,.009)}}}function Jl(e,t){let n=e.children.find(e=>e.position.y>.36);if(!(n instanceof P))return;let r=Q(e,0,0,0);for(let i of e.children.slice())if(i!==r&&i!==n&&(r.add(i),i instanceof D)){for(let e of i.children)if(e.position.z===.008){if(e.scale.x<.005)e.visible=!1;else{let n=t()<.5?.11:-.19,r=e.scale.y;e.position.set(Math.sin(n)*r/2,-Math.cos(n)*r/2,.009),e.rotation.set(0,0,n)}}Nl(Q(i,0,0,.012),Tl,.003,[.007,.256,0],[.046,.199,.001],[.051,.132,0],[.092,.103,0],[.083,.079,0])}r.rotation.z=.135+t()*.22,r.position.x=.25*Math.sin(r.rotation.z),r.position.y=.25*(1-Math.cos(r.rotation.z))}function Yl(e,t){for(let n of e.children){if(!(n instanceof D))continue;let r=n.children.filter(e=>e instanceof P),i=r.filter(e=>e.geometry.type===`BufferGeometry`&&e.position.y===0);for(let a of i){let i=a.position.x,o=r.filter(e=>e.position.y===.68&&Math.abs(e.position.x-i)<.16),s=e.position.z===-4&&Math.abs(i-.53)<.01?0:t();if(s<.34){a.visible=!1;for(let e of o)e.visible=!1;for(let e of[-1,1])U(n,Dl,i+e*.133,.412,.243,.031,.017,.196,t()*.33,0,0),G(n,El,i+e*.079,.404,.22,i+e*.079,.441,.22,.012,6);if(t()<.52){let e=a.clone();e.visible=!0,e.rotation.set(.031,t()*.5,0),e.scale.set(.79,.11,.56),e.position.set(i,-.018,.086),n.add(e)}}else if(s<.81){let e=a.geometry.clone(),n=e.attributes.position,r=t()*7;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=.508+.037*Math.sin(51*t+r)+t*.181;i>o&&n.setXYZ(e,t,o+.067*(i-o),.084+.024*Math.cos(15*t+r)+.08*a)}e.computeVertexNormals(),a.geometry=e;for(let e of o)e.visible=!1;a.rotation.y=(t()-.5)*.193}}for(let e of r)if(e.position.y===.618&&t()<.55){e.visible=!1;let n=e.position.x;for(let e of r)e.position.x!==n||e.position.y<.49||e.position.y>.56||(e.material=El,t()<.4&&(e.visible=!1))}}}function Xl(e,t,n){let r=Q(e,0,.684,0),i=!n&&(e.position.z===12.11||e.position.z===-6.56),a=!i&&t()<(n?.43:.18);for(let n of e.children.slice())if(n!==r&&!(n instanceof P&&(Math.abs(n.position.x)>.915||n.position.y<.64))){if(n.position.y-=.684,r.add(n),a)n.visible=!1;else if(n instanceof D){for(let e of n.children.slice())if(e instanceof P){if(e.geometry instanceof v){let r=i?.56:t()<.38?.24:.047;Pl(e,r+t()*.39,r+t()*.21,t,.033);let a=e.position.x;for(let e=0;e<6;e++){let r=.01+t()*.047;U(n,e%2?El:Dl,a+(t()-.5)*.73,.43-t()*.923,.023,r,.1*t()+.017,.003,0,0,t()*.21)}}else e.position.z===.012&&(e.material=t()<.5?Dl:K(9011819,.82,.21))}}}if(a){U(e,Dl,0,.717,0,1.893,.053,.094);let n=t()<.5?-.923:.923;U(e,El,n*.51,1.927,0,.995,.054,.101,0,0,.458*Math.sign(n)),Nl(e,Dl,.009,[n,1.91,.036],[n*.88,1.55,.063],[n*.77,.991,.013],[n*.87,.741,.02])}else r.rotation.set((t()-.5)*.172,0,-.014-t()*.079),r.position.y-=.014,i&&Cr(r)}function Zl(e,t){let n=J(t?5793:5109);for(let r of e.children.slice()){let{x:e,y:i,z:a}=r.position;r instanceof D?i>2.3?i===2.78?Jl(r,n):ql(r,n,t):Math.abs(e)===.28?Bl(r,n):Math.abs(e)===.258?Vl(r,n):r.name===`garden-programme`?r.visible=!1:e===0&&i===0&&r.rotation.y===Math.PI/2&&(r.children.some(e=>e instanceof D&&e.position.y===1.436)?Xl(r,n,t):Yl(r,n)):!t&&r instanceof P&&a===5.166&&Pl(r,.083,.51,n,.012)}}function Ql(e){let t=e.getObjectByName(`TY07-equipment`);t instanceof D&&Zl(t,!1);for(let t of e.children)t instanceof D&&t.name===`TY07-inbound`&&Zl(t.getObjectByName(`TY07-west`),!0)}var $l=K(3483680,.84,.21),eu=K(8931622,.84,.21),tu=K(2502705,.63,.36);function nu(e,t,n){let r=Math.abs(e.position.z)>=97,i=t(),a=!r&&i<.22,o=a?n?.24:1.14+t()*.38:t()**2*.14,s=e.children.slice();for(let r of[-1,1]){let i=t(),c=a?i<.61:i<.27,l=Q(e,r*1.087,.124,0),u=Q(e,r*1.385,.041,0),d=!a&&i<.64,f=c&&t()<.36,p=c||d||t()<.74;for(let t of s){let n=r*t.position.x;if(t.parent!==e||n<=0||n>1.69||!(t instanceof P))continue;let i=n<1.091;t.material.emissiveIntensity>0&&(t.material=tu),i&&p&&(t.material.transparent||t.geometry.type===`PlaneGeometry`)&&(t.visible=!1),!i&&f&&t.position.y>.092&&(t.visible=!1);let a=i?l:u;t.position.sub(a.position),a.add(t)}u.rotation.x=-o;let m=.142*Math.sin(o);if(u.position.y+=m,l.visible=!c,c){U(e,eu,r*1.062,.159,0,.155,.087,.063);for(let n=0;n<3;n++){let n=r*(1.09-.63*t());G(e,eu,r*1.1,.171,0,n,.046+.173*t(),-.157*t(),.013,5)}}else{let e=d?t()*(n?.22:1.32):0;l.position.y+=m-.083*(1-Math.cos(o)),l.position.z-=Math.sin(o)*.083,l.rotation.set(-o-e,-r*(d?.12*t():0),r*(.007+(d?.093:.008)*t()),`YXZ`)}if(f)for(let n=0;n<5;n++){let n=r*(1.158+t()*.45);G(e,eu,n,.066,.054,n+.081*t(),.14+.25*t(),-.095,.017,6)}else if(c||d){let n=new N(r*1.12,.041+m+.478*Math.cos(o),-.478*Math.sin(o)),i=new N(r*(1.1-.23*t()),.16,-.113),a=new N(r*(1-.74*t()),.035,-.23);G(e,$l,n.x,n.y,n.z,i.x,i.y,i.z,.012),G(e,$l,i.x,i.y,i.z,a.x,a.y,a.z,.012)}}if(r)return;let c=Q(e,2.5,.085,0);for(let n of s)n.position.x<=1.69||n.parent!==e||(n.position.sub(c.position),c.add(n),n.scale.y===.69&&n.scale.x<.05&&t()<.32&&(n.visible=t()>.52,n.rotation.z=(t()-.5)*.58));c.rotation.x=-Math.min(1.5,o+t()**3*(n?.094:.56)),a&&(c.position.y+=.06),i>.91&&(c.visible=!1)}function ru(e,t,n){let r=!e.position.x&&t>0&&n>=-60&&n<=0,i=n%60?.152:-.152,a=cn*t;function o(e,o){let s=4*e*(1-e),c=r&&n===0?1.13:Math.sin(n*.41+t)*.51,l=o?5.04-(r?1.42:2.24)*s:4-(r?.73:2.06)*s;return new N(a+i*(1-2*e)+c*s,l,n+e*30)}function s(t,n,r){G(e,$l,t.x,t.y,t.z,n.x,n.y,n.z,r,6)}for(let t=0;t<24;t++){let n=t/24,i=n+1/24;if(s(o(n,!0),o(i,!0),.022),t%4==0&&t>0){let i=o(n,!1);t===12&&!r&&(i.y+=.46),s(o(n,!0),i,.011),U(e,eu,i.x,i.y,i.z,.055,.066,.095)}(r||t<8||t>=16)&&s(o(n,!1),o(i,!1),.017)}if(!r)for(let e of[-1,1]){let t=o(.5-e/6,!1);for(let n=0;n<2;n++){let r=t,i=e===1?3.26:2.29;for(let a=1;a<=14;a++){let o=a/14,c=new N(t.x+Math.sin(o*(n?8:4))*o*.214,t.y-i*o**1.49+n*o*.39,t.z+e*(1-Math.exp(-4*o))*(1.42-n*.31));s(r,c,n?.009:.017),r=c}}}}function iu(e){let t=J(49166),n=new Set;for(let r of e.children){let{x:i,y:a,z:o}=r.position;if(r instanceof D&&Math.abs(i)===3.9&&a===0&&Math.abs(o%5)===2.5&&Math.abs(r.rotation.y)===Math.PI/2){let n=!e.position.x&&i<0&&un(o,3);if(nu(r,t,n||!e.position.x&&i>0&&o>=-40&&o<20),(i>0?[-45,-40,-35,-30,-20,-15,-10,-5,0,5,10,15,25,30,35]:[-35,-15,0,5,10,25,30,45]).includes(o+2.5)||n&&[60,65,75,80,90,95].includes(o+2.5)){r.visible=!1;for(let t of[-1,1])U(e,eu,i,.027,o+t*1.39,.224,.053,.281),G(e,tu,i,.05,o+t*1.39,i,.102,o+t*1.39,.021)}}if(!(r instanceof P)||!(r.geometry instanceof Me)||Math.abs(Math.abs(i)-5.815)>.16||a<4||a>5.04||![.008,.012,.018].includes(r.scale.x))continue;let s=Math.sign(i),c=30*Math.floor(o/30);c<-60||c>30||s<0&&c===30||(r.visible=!1,n.add(s+`/`+c))}for(let t of n){let[n,r]=t.split(`/`).map(Number);ru(e,n,r)}}async function au(){let e=new D,t=new D;t.name=`TY07-inbound`,t.position.x=sn,e.add(t);for(let[n,r]of[e,t].entries()){let e=In.length;Nr(r,n),cr(r,n),Ln(e,n*sn),await Pi()}return await Pi(),e.children.length,t.children.length,ao(e,t),await Pi(),await cs(e),await Ji(e,t),xr(e),e}async function ou(e){Cs(e);let t=e.getObjectByName(`TY07-inbound`);t instanceof D&&Cs(t),Ql(e),Sr(e),await Pi(),iu(e),t instanceof D&&iu(t),await Pi(),Cl(e),await Pi();for(let n of[e,t]){if(!(n instanceof D))continue;let e=In.length;await $s(n),Ln(e,n.position.x,!0)}await Pi();let n=new Map;return e.traverse(e=>{if(!(e instanceof P)||!(e.material instanceof T))return;let t=e.material;if(!n.has(t)){let e=t.clone();e.userData.organic||(t.emissiveIntensity>1.8&&t.emissiveMap&&e.color.multiplyScalar(.038),t.emissiveIntensity>1&&!t.map&&e.color.setHex(9341817),e.emissiveIntensity=0,e.emissiveMap=null),n.set(t,e)}e.material=n.get(t)}),ys(e)}var su=new URLSearchParams(location.search),cu=su.get(`mobile`)===`1`||typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent),lu=su.get(`nobc`)===`1`,uu=new ee,du=new we,fu=new we;function pu(e){let t=e.geometry,n=e.material,r=t.index,i=t.attributes.position.array,a=r.count/3,o=r.array,s=new Uint32Array(1920),c=new Uint16Array(a);for(let e=0;e<a;e++){let t=o[e*3]*3,r=o[e*3+1]*3,l=o[e*3+2]*3,u=(i[t]+i[r]+i[l])/3,d=Math.min(i[t+2],i[r+2],i[l+2]),f=Math.max(i[t+2],i[r+2],i[l+2]),p=Math.max(0,Math.min(127,64-Math.floor((d+f)/8))),m=Math.max(i[t+1],i[r+1],i[l+1])<Ts-.02,h=0;a>=5e4&&(h=u<-8.4?1:u<-4.25?2:u<0?3:u<4.25?4:u<8.4?5:u<11.81?6:u<16.06?10:u<20.31?11:u<24.4?12:13,m&&n.userData.finish===`paint`&&(h=u<0?7:8),f-d>9&&(h=9)),c[e]=h*128+p,s[c[e]]+=3}let l=o instanceof Uint16Array?new Uint16Array(o.length):new Uint32Array(o.length),u=new Uint32Array(s.length+1);for(let e=0;e<s.length;e++)u[e+1]=u[e]+s[e];let f=u.slice();for(let e=0;e<a;e++){let t=c[e],n=f[t];l[n]=o[3*e],l[n+1]=o[3*e+1],l[n+2]=o[3*e+2],f[t]+=3}let p=new Te(l,1),m=[],h=new N;for(let r=0;r<15;r++){let a=r*128;if(u[a]===u[a+128])continue;let o=new Oe;o.attributes=t.attributes,o.setIndex(p);let c=[],f=new he;for(let e=a;e<a+128;e++){if(!s[e])continue;let t=new he,r=u[e],a=u[e+1];for(let e=r;e<a;e++)t.expandByPoint(h.fromArray(i,3*l[e]));n.userData.organic&&t.expandByScalar(.07),f.union(t),c.push({box:t,start:r,end:a})}o.boundingBox=f,o.boundingSphere=f.getBoundingSphere(new d),o.setDrawRange(u[a],u[a+128]-u[a]);let g=new P(o,n);g.castShadow=e.castShadow,g.receiveShadow=e.receiveShadow,g.matrixAutoUpdate=!1,m.push({mesh:g,box:f,spans:c})}return m}function mu(e){return e.max.y>=Os.value&&uu.intersectsBox(e)}async function hu(e){let t=[],n=[],r=[10,6,4].map(e=>{let t=new Me(.0105,.013,.0055,e);return t.setDrawRange(0,t.groups[2].start),t});for(let r of[...e.children]){if(!(r instanceof P))continue;if(r instanceof k){r.userData.studs&&(r.computeBoundingBox(),r.boundingBox.applyMatrix4(r.matrix),n.push(r));continue}let i=r.geometry;if(i.index&&i.index.count>24e3&&!r.material.transparent){e.remove(r);for(let n of pu(r))e.add(n.mesh),t.push(n);i.index.count>18e4&&await Pi()}else{i.computeBoundingBox();let e=i.boundingBox.clone();r.material.userData.organic&&e.expandByScalar(.07),t.push({mesh:r,box:e,spans:[]})}}e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1,e.traverse(e=>{e instanceof P&&(e.matrixWorldAutoUpdate=!1)});for(let{mesh:e,box:n}of t){let t=e.material;e.frustumCulled=!1,e.static=!0,t.transparent||(n.min.x>8.3||n.max.x<-8.3?e.renderOrder=3:t.userData.finish===`floor`||t.userData.finish===`edge`?e.renderOrder=-3:t.userData.finish===`paint`?e.renderOrder=n.max.y<-.5?1:-2:t.userData.organic&&(e.renderOrder=2))}return(e,i)=>{if(du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i?.scissorTest){let{x:e,y:t,z:n,w:r}=i.scissor,{width:a,height:o}=i;fu.set(a/n,0,0,(a-2*e-n)/n,0,o/r,0,(2*t+r-o)/r,0,0,1,0,0,0,0,1),du.premultiply(fu)}uu.setFromProjectionMatrix(du,ce,e.reversedDepth);let a=e.projectionMatrix.elements[5]*Math.max(1,(i?.height??1080)/1080),o=Os.value<-500;for(let t of n){let n=t.boundingBox;if(t.visible=o&&mu(n),!t.visible)continue;let i=a/n.distanceToPoint(e.position);t.geometry=r[i>.23?0:i>.077?1:2]}for(let{mesh:e,box:n,spans:r}of t){if(e.visible=mu(n),!e.visible||!r.length)continue;let t=0,i=r.length-1;for(;t<=i&&!mu(r[t].box);)t++;if(t>i)e.visible=!1;else{for(;i>t&&!mu(r[i].box);)i--;e.geometry.setDrawRange(r[t].start,r[i].end-r[t].start)}}}}async function gu(){let e=J(51512),t=new Float32Array(147456),n=new Float32Array(147456),r=new Float32Array(147456),i=new Uint8Array(589824),a=(e,t)=>(e+384)%384+(t+384)%384*384;for(let r=0;r<26;r++){r%4==0&&await Pi();let i=e()*6.283,a=2+e()**1.55*21,o=Math.round(Math.cos(i)*a),s=Math.round(Math.sin(i)*a),c=e()*6.283,l=.33/(1+a*.025);for(let e=0;e<384;e++)for(let r=0;r<384;r++){let i=l*Math.sin((o*r+s*e)*2*Math.PI/384+c);t[e*384+r]+=i*o/a,n[e*384+r]+=i*s/a}}for(let e=0;e<384;e++)for(let o=0;o<384;o++){let s=e*384+o,c=o-t[s]*6.4,l=e-n[s]*6.4,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d;r[a(u,d)]+=(1-f)*(1-p),r[a(u+1,d)]+=f*(1-p),r[a(u,d+1)]+=(1-f)*p,r[a(u+1,d+1)]+=f*p,i[s*4]=le.clamp(128+t[s]*66,0,255),i[s*4+1]=le.clamp(128+n[s]*66,0,255),i[s*4+3]=255}for(let e=0;e<384;e++)for(let t=0;t<384;t++){let n=e*384+t,o=r[n]*4+r[a(t-1,e)]+r[a(t+1,e)]+r[a(t,e+1)]+r[a(t,e-1)];i[n*4+2]=Math.min(255,o*5.6)}let o=new w(i,384,384);return o.wrapS=o.wrapT=c,o.minFilter=Ee,o.magFilter=M,o.generateMipmaps=!0,o.needsUpdate=!0,o}function _u(e){return Ve(Ve(ze(e,R(.06711056,.00583715))).mul(52.9829189))}function vu(e,t,n){let r=Gt(t,`vec3`),i=L(0);function a(e,t,n){let r=Bt(e),i=r.sub(t.mul(n)),a=Dt(H(i).mul(-11)).add(Dt(H(i.add(.19)).mul(-6)).mul(.44)),o=Ct(i.mul(59)).mul(a).mul(z(0,.09,t)).mul(z(.17,1.68,t).oneMinus());return e.mul(o).div(F(r,.014))}function o(t,o){let s=He(o,L(1),L(.33)),c=R(.028,-.052).mul(n),l=B(e,t.mul(R(.33,.51)).add(c)).level(i).rg.sub(.5),u=B(e,t.yx.mul(R(.61,.38)).sub(c.mul(.77))).level(i).gr.sub(.5),d=B(e,t.mul(R(1.64,2.1)).add(c.mul(1.62))).level(i).rg.sub(.5),f=l.mul(.047).add(u.mul(.031)).add(d.mul(.015)).mul(s).toVar(),p=Ze(t.mul(.48)),m=_u(p),h=Tt(n.add(m.mul(24)),4.8),g=p.add(.3).add(R(m,_u(p.add(16))).mul(.4)).div(.48);return f.addAssign(a(t.sub(g),h,.47).mul(.023)),en(o.not(),()=>{rt(6,({i:e})=>{let i=r.element(e),o=n.sub(i.z);en(o.lessThan(1.68),()=>{f.addAssign(a(t.sub(i.xy),o,.9).mul(.13))})})}),f}function s(t){let r=R(.019,-.031).mul(n),a=t.mul(.446),o=B(e,a.add(r)).level(i).b,s=B(e,a.yx.mul(1.38).sub(r.mul(.81))).level(i).b;return o.mul(s).mul(1.8).add(o.add(s).mul(.54))}return{waterSlope:o,caustic:s}}async function yu(){let e=1024,t=J(101027),n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);function i(e,n,a,o,s){for(let c=0;c<o;c++){a+=(t()-.5)*1.18;let l=e+Math.cos(a)*(3+15*t()),u=n+Math.sin(a)*(3+15*t());r.lineWidth=s*(1-c/o)+.36,r.beginPath(),r.moveTo(e,n),r.lineTo(l,u),r.stroke(),s>1.12&&t()<.17&&i(l,u,a+(t()<.5?-1:1),12+t()*8,s*.52),e=l,n=u}}for(let n=0;n<22;n++)i(e*t(),e*t(),t()*6.28,17+33*t(),.97+3*t());let a=r.getImageData(0,0,e,e).data,o=new Uint8Array(a.length),s=le.lerp,l=new Float32Array(e*e);for(let n=0;n<8;n++){n%2==0&&await Pi();let r=4<<n,i=e/r,a=Float32Array.from({length:r*r},()=>t()-.5),o=158*.694**n;for(let t=0;t<e;t++){let n=Math.floor(t/i),c=(n+1)%r,u=le.smoothstep(t/i-n,0,1);for(let d=0;d<e;d++){let f=Math.floor(d/i),p=(f+1)%r,m=le.smoothstep(d/i-f,0,1);l[t*e+d]+=o*s(s(a[n*r+f],a[n*r+p],m),s(a[c*r+f],a[c*r+p],m),u)}}}for(let e=0;e<l.length;e++)o[4*e]=le.clamp(128+l[e],0,255),o[4*e+1]=a[4*e+3],o[4*e+2]=t()*255,o[4*e+3]=255;let u=new w(o,e,e);return u.minFilter=Ee,u.magFilter=M,u.wrapS=u.wrapT=c,u.generateMipmaps=!0,u.needsUpdate=!0,u}var bu=lt(0).setGroup(Xe);async function xu(e){let[t,n,r,i]=await Promise.all([yu(),Us(),gu(),Us(!0),e]);return{erosion:t,bank:n,waves:r,rain:i,breeze:bu,oxide:Vn(`rusty_metal_04`),moss:Vn(`concrete_moss`),litter:Vn(`forest_floor`)}}function Su(e,t,n,r,i,a,o,s){let c=H(Rt).toVar(),l=He(c.x.greaterThan(.7),R(e.z,e.y.negate()),R(e.x,e.y.negate())),u=He(c.y.greaterThan(.68),e.xz,l).toVar(),d=B(i.erosion,u.mul(.143)).r.toVar(),f=B(i.erosion,u.mul(.851)).rgb.toVar(),p=B(i.erosion,u.mul(R(2.64,.149))).r.toVar(),m=B(a,u.mul(.7)).r.toVar(),h=B(i.moss,u.mul(.39)).rgb.mul(I(1.08,1.77,.94)),g=I(.098,.233,.019).mul(L(.26).add(f.r.mul(.85)).add(m.mul(2.24))),_=V(h,g,.43).toVar(),v=d.mul(.58).add(f.r.mul(.35)).add(p.mul(.26)).add(f.b.mul(.076)).add(.052).add(m.mul(.63)).toVar(),y=B(i.erosion,u.mul(.151)).g.toVar(),b=t.toVar(),x=z(.08,.52,r).toVar(),S=z(.77,1.08,v.add(x.mul(.078))).toVar();if(o){let a=H(e.x),o=z(.21,1.23,Mt(a,H(a.sub(3.86)))).oneMinus(),s=Ws(i.bank,u).toVar(),c=z(.015,.35,H(s)).oneMinus(),l=d.mul(.57).add(f.r.mul(.46)).add(m.mul(.69)).add(o.mul(.29)).add(c.mul(.31)),p=z(.623,.851,l),h=B(i.litter,u.mul(.364)).rgb,g=V(_,h,z(.7,.95,d).mul(.47)),v=z(-.022,.091,s),x=V(b.mul(1.27).mul(L(.57).add(f.r)),g,p.mul(L(1).sub(v.mul(.81)))).mul(L(1).sub(y.mul(.81))).toVar(),C=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002)).add(p.mul(.006)).add(ze(x,I(.3,.62,.08)).mul(.006)).sub(y.mul(.009)).mul(L(1).sub(v.mul(.7)));return r.mulAssign(L(.24).mul(S.oneMinus())),n.assign(.9),t.assign(x),C}let C=H(e.y),w=Ft(.68,c.y),T=z(.05,.89,C).oneMinus(),E=B(i.oxide,u.mul(R(.445,.42))).rgb.toVar(),D=z(.47,.99,v),O=V(b,I(ze(b,I(.26,.6,.14))),.43),ee=nt(F(O,I(.001)),I(.84)).mul(I(.89,.93,.887)).toVar(),te=Wt(L(.07).add(x.mul(.84)).add(Ft(2.8,e.y).mul(.26)),0,.89).toVar();s&&(S.mulAssign(.47),te.assign(.3),ee.mulAssign(1.14));let k=V(I(.115,.124,.103).mul(m.mul(4).add(.5)),E,te),ne=V(ee,k,S.mul(.94)).mul(Wt(L(.89).add(m.mul(.22)).add(f.r.mul(.26)).sub(D.mul(.35)).sub(y.mul(.25)),.14,1.05)),A=z(.92,1.21,v.add(T.mul(.348)).add(w.mul(.141))),re=V(ne,_,A.mul(.94)).toVar(),j=Mt(H(e.x),H(e.x.sub(16.06))),M=Mt(j.sub(4.25),L(8.35).sub(j)),ie=z(.002,.03,M);en(ie.greaterThan(0).and(e.y.lessThan(-1.07)),()=>{let t=H(j.sub(cn)),n=H(t.sub(.5675)).lessThan(.083).and(e.y.greaterThan(-1.27)),r=I(0).toVar();en(n,()=>{let e=V(I(.17,.062,.019),I(.51,.24,.078),f.r.mul(.66).add(f.b.mul(.24)));r.assign(V(e,E,.48).mul(L(.74).add(m).add(d.mul(.24))))}).Else(()=>{let n=z(.54,.87,f.r.mul(.66).add(d.mul(.41)).add(m.mul(.22))),i=Ft(H(Ve(e.z.div(.625)).sub(.5)),.199).mul(Ft(t,1.045)),a=b.mul(I(1.47,1.34,1.14)),o=V(b.mul(I(1.37,1.01,.76)),E,.18).mul(L(.58).add(p.mul(.66)).add(f.b.mul(.16)));r.assign(V(V(a,o,i),_.mul(I(.84,1.17,.71)),n.mul(.72)))}),re.assign(V(re,r,ie))});let ae=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002));return r.mulAssign(L(.24).mul(S.oneMinus())),n.assign(Wt(L(.66).add(f.r.mul(.27)).sub(x.mul(.14)),.47,1)),t.assign(re),ae}function Cu(e,t){let n=rn(nn),r=ht(nn),i=dt(r,e),a=dt(e,n),o=ze(n,i),s=et(o).mul(i.mul(rn(t)).add(a.mul(ht(t))));return At(e.sub(s.div(F(H(o),1e-6))))}function wu(){let e=Ve(tn().y.mul(2)),t=Ie(Kt.x.mul(2.48).add(Kt.z.mul(1.76)).add(bu.mul(2.3))),n=Ie(Kt.z.mul(4.61).sub(bu.mul(4.1)));return Kt.add(I(e.mul(t.mul(.014).add(n.mul(.008))),e.mul(t.mul(.006)),e.mul(.012).mul(Ct(Kt.x.add(Kt.z).add(bu.mul(2))))))}var Tu=class extends Error{reason;detail;constructor(e,t=``,n){super(e+` `+t,{cause:n}),this.reason=e,this.detail=t}},Eu={ja:{webgpu:`WebGPU 対応ブラウザとハードウェアアクセラレーションが必要です。`,probes:`照明データを読み込めませんでした。ページを再読み込みしてください。`,hdr:`HDR 描画対応の GPU が必要です。`,lost:`GPU との接続が切れました。ページを再読み込みしてください。`,compression:`圧縮テクスチャの表示に必要な機能がありません。`,load:`駅を読み込めませんでした。ページを再読み込みしてください。`},en:{webgpu:`Enable hardware acceleration in a WebGPU-capable browser.`,hdr:`An HDR compatible GPU is required.`,lost:`Graphics connection lost. Reload the page.`,compression:`Missing compressed texture support.`,probes:`Could not load the lighting data. Please reload the page.`,load:`The station could not be loaded. Reload the page.`}},Du=e=>document.getElementById(e),[Ou,ku]=Array.from(document.querySelectorAll(`nav div button`),e=>Number(e.textContent));function Au(){let e=document.getElementById(`year`),t=ku-Ou,n=matchMedia(`(prefers-reduced-motion: reduce)`),r=-1,i=0;return(a,o)=>{if(r===a){i&&o>=i&&(e.classList.remove(`visible`),i=0);return}let s=a===0||a===1,c=Ou+(s?t*a:le.clamp(Math.round(a*t),1,t-1));e.textContent!==String(c)&&(e.textContent=String(c)),r!==-1&&(e.classList.toggle(`visible`,s||!n.matches),i=s?o+2100:0),r=a}}var ju=[[100,``],[98,`最初の景色を描いています`],[90,`年代の切り替えを準備しています`],[88,`景色の描画を準備しています`],[86,`光と空気の表現を整えています`],[72,`百年後の光を計算しています`],[58,`ホームの光を計算しています`],[56,`駅の質感を整えています`],[55,`水辺の草木を準備しています`],[48,`百年後の駅を組み立てています`],[45,`電車を準備しています`],[39,`駅とホームを組み立てています`],[2,`駅の素材と光を読み込んでいます`],[0,`描画環境を確認しています`]];function Mu(e){let t=/^ja\b/i.test(navigator.language)?`ja`:`en`;cu&&document.body.classList.add(`mobile`);let n=document.querySelector(`.line`),r=document.querySelectorAll(`[data-year]`),i=Du(`audio`),a=Du(`hud`),o=Du(`status`),s=!1,c=-1;function l(e){r.forEach((t,n)=>{let r=!!n===e;t.classList.toggle(`active`,r),t.setAttribute(`aria-pressed`,String(r))})}return l(e),{ready(){s||document.body.classList.add(`ready`)},display:Au(),selectYear:l,years:r,sound:i,toggleUI(){a.inert=document.body.classList.toggle(`hide`)},progress(e){if(s||document.body.classList.contains(`ready`))return;let t=Math.max(0,Math.min(100,Math.round(e)));if(t<=c)return;c=t;let r=ju.find(([e])=>t>=e)[1];n.style.setProperty(`--progress`,String(t/100)),n.setAttribute(`aria-valuenow`,String(t)),o.textContent!==r&&(o.textContent=r)},fail(e){s||(s=!0,document.dispatchEvent(new Event(`garden-failed`)),Du(`loading`).classList.add(`failed`),o.textContent=e instanceof Tu?[Eu[t][e.reason],e.detail].filter(Boolean).join(` `):Eu[t].load)}}}var Nu=`kloppenheim_03_puresky_2k.hdr`,Pu=1229.5/2048,Fu=(.5-178.5/1024)*Math.PI,Iu=2.84,Lu=new N(Math.cos(Fu)*Math.cos(Iu),Math.sin(Fu),Math.cos(Fu)*Math.sin(Iu)),Ru=new de(8.85,8.16,7.08),zu=new URLSearchParams(globalThis.location?.search).get(`light`)!==`day`,Bu=`qwantani_sunrise_puresky.hdr`,Vu=zu?new N(.55,.245,.8).normalize():Lu,Hu=zu?new de(15.8,9.18,4.77):Ru,Uu=new N(64,12,432),Wu=new N(-7.75,-.75,-107.75),Gu=.5;lt(fn+10.1).setGroup(Xe);function Ku(e,t,n,r){let i=zt(Wt(n.y,-1,1)),a=Ge(n.z,n.x).sub(Math.atan2(t.z,t.x));if(r){let n=Math.asin(t.y),r=L(n-.0399).mul(z(n,1.55,i).oneMinus()),o=R(a.mul(.15915494).add(Pu),L(.5).sub(i.sub(r).mul(.31830989)));return B(e,o).level(L(0)).rgb}let o=R(a.mul(.15915494).add(Pu),L(.5).sub(i.mul(.31830989)));return B(e,o).level(L(0)).rgb.mul(I(.95,1.05,1.19))}var{smoothstep:qu}=le,Ju=2.05,Yu=12.25,Xu={running:!1,triggered:!1,seconds:-1,impactZ:0,future:!1,manual:!1,age:lt(0),travel(){this.future=!this.future,this.triggered=!0,this.manual=!0},field:lt(new Se(-1,0,0,0)).setGroup(Xe),restart(){this.future=!1,this.manual=!1,this.age.value=0,this.triggered=!1,this.seconds=-1,this.running=!0},advance(e){this.seconds>=0&&(!this.manual&&this.seconds<12.15&&this.seconds+e>=12.15&&(this.future=!0),this.seconds+=e,this.seconds>14.65&&(this.seconds=-1)),this.age.value=le.clamp(this.age.value+(this.future?1:-1)*e/3.35,0,1),this.age.value===1&&(this.seconds=-1);let t=this.seconds,n=qu(t,.47,1.3)*(1-qu(t,12.17,12.99)),r=qu(t,Ju,2.9499999999999997)*(1-qu(t,10.94,Yu)),i=Math.max(0,t-Ju-.89);this.field.value.set(t,n,r*(1+.12*Math.sin(i*4.6)*Math.exp(-i*1.57)),this.impactZ)}};function Zu(e,t){let n=Ke(e,t);return n.setupRenderTarget=(e,t)=>{let n=new ye(e.mapSize.width,e.mapSize.height);n.name=`ShadowDepthTexture`,n.compareFunction=t.renderer.reversedDepthBuffer?518:515;let r=t.createRenderTarget(e.mapSize.width,e.mapSize.height,{count:0});return r.depthTexture=n,{shadowMap:r,depthTexture:n}},n}function Qu(e,t){let n=zu&&!t,r=t?Lu:Vu,i=lt(r),a=pt(ut,`vSkyDir`),o=new Qe;o.side=1,o.depthWrite=!1,o.fog=!1,o.vertexNode=ct(()=>{let e=Lt(It).mul(ut),t=ft.mul(Jt(e,1));return Jt(t.xy,0,t.w)})(),o.fragmentNode=ct(()=>{let t=At(a),o=$e(t,i),s=F(Ku(e,r,t,n),I(0));if(n){let e=V(I(.19,.4,.78),s.mul(I(.38,.46,.65)),.71),n=V(I(.89,.485,.232),I(.27,.51,.85),z(.015,.52,t.y)),r=V(n,e,z(.23,.57,t.y)),i=z(.007,.009,o).oneMinus().mul(38),a=I(1,.465,.091).mul(L(.047).div(o.mul(o).add(.014)).add(i)),c=I(1,.53,.19).mul(Mt(I(.53),s.mul(.049))).mul(Dt(o.mul(-2.9)));return Jt(r.add(a).add(c),1)}let c=z(-.02,.15,t.y),l=V(I(.57,.69,.78),s,c),u=I(1,.952,.84).mul(L(.0035).div(o.mul(o).add(.002)));return Jt(Mt(l.add(u),I(39)),1)})();let s=new P(new O(1,48,24),o);return s.frustumCulled=!1,s.renderOrder=1e3,s}function $u(){let e=new Vt(256,{type:te,minFilter:Ee,colorSpace:oe,depthBuffer:!1,generateMipmaps:!1});e.texture.isPMREMTexture=!0,e.texture.mipmapsAutoUpdate=!1;let t=[];for(let n=e.width;n>=8;n>>=1)t.push({width:n,height:n});return e.texture.mipmaps=t,e}async function ed(e,t,n,r,a,o,s=!1){let c=zu&&!s,l=s?Lu:Vu,u=c?new de(.65,.556,.46):new de(.44,.57,.68),d=new de(.037,.082,.106),f=e.fog=new Ne(u,.0076),p=!1,m,h=null;e.onAfterRender=(e,t,n)=>{p&&n===g.shadow.camera&&m&&r(m,h)},e.onBeforeRender=(e,n,i)=>{p&&(i!==g.shadow.camera&&(m=i,h=t.getRenderTarget()),r(i,i===g.shadow.camera?null:h));let a=s?0:Xu.field.value.y;f.color.lerpColors(u,d,a),f.density=(c?.0076:.0065)+.003*a};let g=new i(s?Ru:Hu,1);g.position.copy(l).multiplyScalar(128),g.castShadow=!0;let{shadow:_}=g,v=t.backend.device?.limits.maxTextureDimension2D??8192,y=Math.min(cu?4096:8192,v);_.mapSize.set(y,y/2),Object.assign(_.camera,{left:-46,right:46,bottom:-22,top:24,near:2,far:223}),s&&Object.assign(_.camera,{left:-54,right:54,bottom:-38,top:38}),c?_.camera.up.set(0,1,0):_.camera.up.set(1,0,0),_.camera.updateProjectionMatrix();let b=new N().crossVectors(_.camera.up,l).normalize(),x=new N().crossVectors(l,b),S=(_.camera.right-_.camera.left)/y,C=(_.camera.top-_.camera.bottom)*2/y,w=0;function T(e){w=e;let t=new N(8.03,1,e);t.addScaledVector(b,Math.round(t.dot(b)/S)*S-t.dot(b)),t.addScaledVector(x,Math.round(t.dot(x)/C)*C-t.dot(x)),g.target.position.copy(t),g.position.copy(t).addScaledVector(l,128),g.updateMatrixWorld(!0),g.target.updateMatrixWorld(!0),_.updateMatrices(g),_.needsUpdate=!0}T(0),g.userData.follow=e=>{Math.abs(e-w)>17&&T(Math.round(e/24)*24)},_.normalBias=.008,_.bias=-13e-6,_.radius=1.58,_.autoUpdate=!1,_.needsUpdate=!0,_.shadowNode=Zu(g,_),t.shadowMap.enabled=!0,t.shadowMap.type=1,e.add(g,g.target,Qu(n,s));let E=new Vt(384,{type:te}),D=new fe(.05,385,E);D.position.set(2,1.57,8.4);let O=$u();t.initRenderTarget(O),e.environment=O.texture,e.environmentIntensity=0,t.setRenderTarget(E),o(0),await a.compileCubemapShader();let ee=t.compileAsync(e,D.children[0]);if(t.setRenderTarget(null),await Promise.all([ee,Fi(t,e)]),o(1),D.update(t,e),p=!0,await Ii(t),o(2),a.fromCubemap(E.texture,O),!s&&!cu){let n=[];for(let r of[-81,81]){T(r),D.position.set(r<0?2.67:13.39,1.61,r),D.update(t,e),await Ii(t);let i=$u();t.initRenderTarget(i),a.fromCubemap(E.texture,i),n.push(i.texture)}e.userData.approaches=n,T(0)}return e.environmentIntensity=.88,await Ii(t),E.dispose(),g}var td=class extends o{constructor(e){super(e),this.type=te}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=je.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=je.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=je.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=je.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case S:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=S;break;case te:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=te;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:oe,minFilter:M,magFilter:M,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},nd,rd,id,ad={env:{emscripten_notify_memory_growth:function(e){id=new Uint8Array(rd.exports.memory.buffer)}}},od=class{init(){return nd||(nd=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+sd).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,ad)).then(this._init):WebAssembly.instantiate(Buffer.from(sd,`base64`),ad).then(this._init),nd)}_init(e){rd=e.instance,ad.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!rd)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=rd.exports.malloc(n);id.set(e,r),t||=Number(rd.exports.ZSTD_findDecompressedSize(r,n));let i=rd.exports.malloc(t),a=rd.exports.ZSTD_decompress(i,t,r,n),o=id.slice(i,i+a);return rd.exports.free(r),rd.exports.free(i),o}},sd=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`;function cd(){return{vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null}}var ld=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var ud=[171,75,84,88,32,50,48,187,13,10,26,10];function dd(e){return new TextDecoder().decode(e)}function fd(e){let t=new Uint8Array(e.buffer,e.byteOffset,ud.length);if(t[0]!==ud[0]||t[1]!==ud[1]||t[2]!==ud[2]||t[3]!==ud[3]||t[4]!==ud[4]||t[5]!==ud[5]||t[6]!==ud[6]||t[7]!==ud[7]||t[8]!==ud[8]||t[9]!==ud[9]||t[10]!==ud[10]||t[11]!==ud[11])throw Error(`Missing KTX 2.0 identifier.`);let n=cd(),r=17*Uint32Array.BYTES_PER_ELEMENT,i=new ld(e,ud.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=Math.max(n.levelCount,1)*3*8,f=new ld(e,ud.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new ld(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};t.channelType&64?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new ld(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=dd(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=dd(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}let i=e%4?4-e%4:0;b._skip(i)}if(u<=0)return n;let x=new ld(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let ee=l+x._offset,te=ee+w,k=te+T,ne=k+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+ee,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+te,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+k,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+ne,D)},n}var pd={COPY_DST:8,UNIFORM:64,STORAGE:128},md={COPY_SRC:1,COPY_DST:2,TEXTURE_BINDING:4,STORAGE_BINDING:8},hd=`
struct Params { width: u32, height: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> p: Params;

fn decodeBC4Channel(w0: u32, w1: u32, idx: u32) -> f32 {
  let e0 = f32(w0 & 0xffu);
  let e1 = f32((w0 >> 8u) & 0xffu);
  let bitPos = 16u + idx * 3u;
  var code: u32;
  if (bitPos + 3u <= 32u) {
    code = (w0 >> bitPos) & 7u;
  } else if (bitPos >= 32u) {
    code = (w1 >> (bitPos - 32u)) & 7u;
  } else {
    let lo = w0 >> bitPos;
    let hi = w1 << (32u - bitPos);
    code = (lo | hi) & 7u;
  }
  var val = 0.0;
  if (code == 0u) {
    val = e0;
  } else if (code == 1u) {
    val = e1;
  } else if (e0 > e1) {
    let k = f32(code - 1u);
    val = ((7.0 - k) * e0 + k * e1) / 7.0;
  } else if (code < 6u) {
    let k = f32(code - 1u);
    val = ((5.0 - k) * e0 + k * e1) / 5.0;
  } else if (code == 6u) {
    val = 0.0;
  } else {
    val = 255.0;
  }
  return val / 255.0;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.width || gid.y >= p.height) { return; }
  let bx = gid.x >> 2u;
  let by = gid.y >> 2u;
  let b = blocks[by * p.blocksX + bx];
  let idx = ((gid.y & 3u) << 2u) | (gid.x & 3u);
  let r = decodeBC4Channel(b.x, b.y, idx);
  let g = decodeBC4Channel(b.z, b.w, idx);
  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(r, g, 0.0, 1.0));
}
`,gd=`
struct Params { width: u32, height: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> p: Params;

// 2-subset partition table (64 entries, 16 bits each: 1 bit per texel)
const PART2 = array<u32, 64>(
  0xccccu, 0x8888u, 0xeeeeu, 0xecc8u, 0xc880u, 0xfeecu, 0xfec8u, 0xec80u,
  0xc800u, 0xffecu, 0xfe80u, 0xe800u, 0xffe8u, 0xff00u, 0xfff0u, 0xf000u,
  0xf710u, 0x008eu, 0x7100u, 0x08ceu, 0x008cu, 0x7310u, 0x3100u, 0x8cceu,
  0x088cu, 0x3110u, 0x6666u, 0x366cu, 0x17e8u, 0x0ff0u, 0x718eu, 0x399cu,
  0xaaaau, 0xf0f0u, 0x5a5au, 0x33ccu, 0x3c3cu, 0x55aau, 0x9696u, 0xa55au,
  0x73ceu, 0x13c8u, 0x324cu, 0x3bdcu, 0x6996u, 0xc33cu, 0x9966u, 0x0660u,
  0x0272u, 0x04e4u, 0x4e40u, 0x2720u, 0xc936u, 0x936cu, 0x39c6u, 0x639cu,
  0x9336u, 0x9cc6u, 0x817eu, 0xe718u, 0xccf0u, 0x0fccu, 0x7744u, 0xee22u
);

// 3-subset partition table (64 entries, 32 bits each: 2 bits per texel)
const PART3 = array<u32, 64>(
  0xaa685050u, 0x6a5a5040u, 0x5a5a4200u, 0x5450a0a8u, 0xa5a50000u, 0xa0a05050u, 0x5555a0a0u, 0x5a5a5050u,
  0xaa550000u, 0xaa555500u, 0xaaaa5500u, 0x90909090u, 0x94949494u, 0xa4a4a4a4u, 0xa9a59450u, 0x2a0a4250u,
  0xa5945040u, 0x0a425054u, 0xa5a5a500u, 0x55a0a0a0u, 0xa8a85454u, 0x6a6a4040u, 0xa4a45000u, 0x1a1a0500u,
  0x0050a4a4u, 0xaaa59090u, 0x14696914u, 0x69691400u, 0xa08585a0u, 0xaa821414u, 0x50a4a450u, 0x6a5a0200u,
  0xa9a58000u, 0x5090a0a8u, 0xa8a09050u, 0x24242424u, 0x00aa5500u, 0x24924924u, 0x24499224u, 0x50a50a50u,
  0x500aa550u, 0xaaaa4444u, 0x66660000u, 0xa5a0a5a0u, 0x50a050a0u, 0x69286928u, 0x44aaaa44u, 0x66666600u,
  0xaa444444u, 0x54a854a8u, 0x95809580u, 0x96969600u, 0xa85454a8u, 0x80959580u, 0xaa141414u, 0x96960000u,
  0xaaaa1414u, 0xa05050a0u, 0xa0a5a5a0u, 0x96000000u, 0x40804080u, 0xa9a8a9a8u, 0xaaaaaa44u, 0x2a4a5254u
);

const ANCHOR2 = array<u32, 64>(
  15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,
  15u, 2u, 8u, 2u, 2u, 8u, 8u,15u, 2u, 8u, 2u, 2u, 8u, 8u, 2u, 2u,
  15u,15u, 6u, 8u, 2u, 8u,15u,15u, 2u, 8u, 2u, 2u, 2u,15u,15u, 6u,
   6u, 2u, 6u, 8u,15u,15u, 2u, 2u,15u,15u,15u,15u,15u, 2u, 2u,15u
);

const ANCHOR3A = array<u32, 64>(
   3u, 3u,15u,15u, 8u, 3u,15u,15u, 8u, 8u, 6u, 6u, 6u, 5u, 3u, 3u,
   3u, 3u, 8u,15u, 3u, 3u, 6u,10u, 5u, 8u, 8u, 6u, 8u, 5u,15u,15u,
   8u,15u, 3u, 5u, 6u,10u, 8u,15u,15u, 3u,15u, 5u,15u,15u,15u,15u,
   3u,15u, 5u, 5u, 5u, 8u, 5u,10u, 5u,10u, 8u,13u,15u,12u, 3u, 3u
);

const ANCHOR3B = array<u32, 64>(
  15u, 8u, 8u, 3u,15u,15u, 3u, 8u,15u,15u,15u,15u,15u,15u,15u, 8u,
  15u, 8u,15u, 3u,15u, 8u,15u, 8u, 3u,15u, 6u,10u,15u,15u,10u, 8u,
  15u, 3u,15u,10u,10u, 8u, 9u,10u, 6u,15u, 8u,15u, 3u, 6u, 6u, 8u,
  15u, 3u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u, 3u,15u,15u, 8u
);

const W2 = array<u32, 4>(0u, 21u, 43u, 64u);
const W3 = array<u32, 8>(0u, 9u, 18u, 27u, 37u, 46u, 55u, 64u);
const W4 = array<u32, 16>(0u, 4u, 9u, 13u, 17u, 21u, 26u, 30u, 34u, 38u, 43u, 47u, 51u, 55u, 60u, 64u);

fn readBits(b: vec4<u32>, pos: u32, count: u32) -> u32 {
  if (count == 0u) { return 0u; }
  let wIdx = pos >> 5u;
  let bit = pos & 31u;
  let mask = (1u << count) - 1u;
  let lo = select(select(b.x, b.y, wIdx == 1u), select(b.z, b.w, wIdx == 3u), wIdx >= 2u);
  if (bit + count <= 32u) {
    return (lo >> bit) & mask;
  }
  let hiIdx = wIdx + 1u;
  let hi = select(select(b.x, b.y, hiIdx == 1u), select(b.z, b.w, hiIdx == 3u), hiIdx >= 2u);
  return ((lo >> bit) | (hi << (32u - bit))) & mask;
}

fn unquant(v: u32, bits: u32) -> u32 {
  let s = v << (8u - bits);
  return s | (s >> bits);
}

fn interp(e0: u32, e1: u32, w: u32) -> u32 {
  return ((64u - w) * e0 + w * e1 + 32u) >> 6u;
}

fn weightFor(idx: u32, bits: u32) -> u32 {
  if (bits == 2u) { return W2[idx]; }
  if (bits == 3u) { return W3[idx]; }
  return W4[idx];
}

fn indexBitOffset(texel: u32, bits: u32, a1: u32, a2: u32) -> u32 {
  var o = texel * bits;
  if (texel > 0u) { o -= 1u; }
  if (a1 < 16u && texel > a1) { o -= 1u; }
  if (a2 < 16u && texel > a2) { o -= 1u; }
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.width || gid.y >= p.height) { return; }
  let bx = gid.x >> 2u;
  let by = gid.y >> 2u;
  let b = blocks[by * p.blocksX + bx];
  let texel = ((gid.y & 3u) << 2u) | (gid.x & 3u);

  let modeByte = b.x & 0xffu;
  if (modeByte == 0u) {
    textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(0.0));
    return;
  }
  let mode = countTrailingZeros(modeByte);
  var pos = mode + 1u;

  var ns = 1u; var pb = 0u; var rb = 0u; var isb = 0u;
  var cb = 0u; var ab = 0u; var epb = 0u; var spb = 0u;
  var ib = 0u; var ib2 = 0u;
  if (mode == 0u) { ns = 3u; pb = 4u; cb = 4u; epb = 1u; ib = 3u; }
  else if (mode == 1u) { ns = 2u; pb = 6u; cb = 6u; spb = 1u; ib = 3u; }
  else if (mode == 2u) { ns = 3u; pb = 6u; cb = 5u; ib = 2u; }
  else if (mode == 3u) { ns = 2u; pb = 6u; cb = 7u; epb = 1u; ib = 2u; }
  else if (mode == 4u) { ns = 1u; rb = 2u; isb = 1u; cb = 5u; ab = 6u; ib = 2u; ib2 = 3u; }
  else if (mode == 5u) { ns = 1u; rb = 2u; cb = 7u; ab = 8u; ib = 2u; ib2 = 2u; }
  else if (mode == 6u) { ns = 1u; cb = 7u; ab = 7u; epb = 1u; ib = 4u; }
  else { ns = 2u; pb = 6u; cb = 5u; ab = 5u; epb = 1u; ib = 2u; }

  let part = readBits(b, pos, pb); pos += pb;
  let rot = readBits(b, pos, rb); pos += rb;
  let idxSel = readBits(b, pos, isb); pos += isb;

  var subset = 0u;
  var a1 = 16u;
  var a2 = 16u;
  if (ns == 2u) {
    subset = (PART2[part] >> texel) & 1u;
    a1 = ANCHOR2[part];
  } else if (ns == 3u) {
    subset = (PART3[part] >> (texel * 2u)) & 3u;
    a1 = ANCHOR3A[part];
    a2 = ANCHOR3B[part];
  }

  let nEp = ns * 2u;
  let rBase = pos;
  let gBase = rBase + nEp * cb;
  let bBase = gBase + nEp * cb;
  let aBase = bBase + nEp * cb;
  let pBase = aBase + nEp * ab;
  let pCount = epb * nEp + spb * ns;
  let idxBase = pBase + pCount;

  let e0i = subset * 2u;
  let e1i = e0i + 1u;

  var r0 = readBits(b, rBase + e0i * cb, cb);
  var r1 = readBits(b, rBase + e1i * cb, cb);
  var g0 = readBits(b, gBase + e0i * cb, cb);
  var g1 = readBits(b, gBase + e1i * cb, cb);
  var b0 = readBits(b, bBase + e0i * cb, cb);
  var b1 = readBits(b, bBase + e1i * cb, cb);
  var a0 = 255u;
  var a1v = 255u;
  if (ab > 0u) {
    a0 = readBits(b, aBase + e0i * ab, ab);
    a1v = readBits(b, aBase + e1i * ab, ab);
  }

  let cbEff = cb + epb + spb;
  let abEff = ab + epb;
  if (epb == 1u) {
    let p0 = readBits(b, pBase + e0i, 1u);
    let p1 = readBits(b, pBase + e1i, 1u);
    r0 = (r0 << 1u) | p0; r1 = (r1 << 1u) | p1;
    g0 = (g0 << 1u) | p0; g1 = (g1 << 1u) | p1;
    b0 = (b0 << 1u) | p0; b1 = (b1 << 1u) | p1;
    if (ab > 0u) { a0 = (a0 << 1u) | p0; a1v = (a1v << 1u) | p1; }
  } else if (spb == 1u) {
    let ps = readBits(b, pBase + subset, 1u);
    r0 = (r0 << 1u) | ps; r1 = (r1 << 1u) | ps;
    g0 = (g0 << 1u) | ps; g1 = (g1 << 1u) | ps;
    b0 = (b0 << 1u) | ps; b1 = (b1 << 1u) | ps;
  }

  r0 = unquant(r0, cbEff); r1 = unquant(r1, cbEff);
  g0 = unquant(g0, cbEff); g1 = unquant(g1, cbEff);
  b0 = unquant(b0, cbEff); b1 = unquant(b1, cbEff);
  if (ab > 0u) {
    a0 = unquant(a0, abEff); a1v = unquant(a1v, abEff);
  }

  let isAnchor = (texel == 0u) || (texel == a1) || (texel == a2);
  let i1Bits = select(ib, ib - 1u, isAnchor);
  let i1Pos = idxBase + indexBitOffset(texel, ib, a1, a2);
  let idx1 = readBits(b, i1Pos, i1Bits);
  let w1 = weightFor(idx1, ib);

  var wC = w1;
  var wA = w1;
  if (ib2 > 0u) {
    let idx2Base = idxBase + 16u * ib - 1u;
    let i2Bits = select(ib2, ib2 - 1u, texel == 0u);
    let i2Pos = idx2Base + select(texel * ib2 - 1u, 0u, texel == 0u);
    let idx2 = readBits(b, i2Pos, i2Bits);
    let w2 = weightFor(idx2, ib2);
    if (idxSel == 1u) {
      wC = w2;
      wA = w1;
    } else {
      wC = w1;
      wA = w2;
    }
  }

  var R = interp(r0, r1, wC);
  var G = interp(g0, g1, wC);
  var B = interp(b0, b1, wC);
  var A = select(255u, interp(a0, a1v, wA), ab > 0u);

  if (rot == 1u) { let tmp = A; A = R; R = tmp; }
  else if (rot == 2u) { let tmp = A; A = G; G = tmp; }
  else if (rot == 3u) { let tmp = A; A = B; B = tmp; }

  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(f32(R), f32(G), f32(B), f32(A)) / 255.0);
}
`,_d=`
struct Params { outWidth: u32, outHeight: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> p: Params;

const PART2 = array<u32, 32>(
  0xccccu, 0x8888u, 0xeeeeu, 0xecc8u, 0xc880u, 0xfeecu, 0xfec8u, 0xec80u,
  0xc800u, 0xffecu, 0xfe80u, 0xe800u, 0xffe8u, 0xff00u, 0xfff0u, 0xf000u,
  0xf710u, 0x008eu, 0x7100u, 0x08ceu, 0x008cu, 0x7310u, 0x3100u, 0x8cceu,
  0x088cu, 0x3110u, 0x6666u, 0x366cu, 0x17e8u, 0x0ff0u, 0x718eu, 0x399cu
);

const ANCHOR2 = array<u32, 32>(
  15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,
  15u, 2u, 8u, 2u, 2u, 8u, 8u,15u, 2u, 8u, 2u, 2u, 8u, 8u, 2u, 2u
);

const W3 = array<u32, 8>(0u, 9u, 18u, 27u, 37u, 46u, 55u, 64u);
const W4 = array<u32, 16>(0u, 4u, 9u, 13u, 17u, 21u, 26u, 30u, 34u, 38u, 43u, 47u, 51u, 55u, 60u, 64u);

fn rb(b: vec4<u32>, pos: u32, count: u32) -> u32 {
  if (count == 0u) { return 0u; }
  let wIdx = pos >> 5u;
  let bit = pos & 31u;
  let mask = (1u << count) - 1u;
  let lo = select(select(b.x, b.y, wIdx == 1u), select(b.z, b.w, wIdx == 3u), wIdx >= 2u);
  if (bit + count <= 32u) { return (lo >> bit) & mask; }
  let hiIdx = wIdx + 1u;
  let hi = select(select(b.x, b.y, hiIdx == 1u), select(b.z, b.w, hiIdx == 3u), hiIdx >= 2u);
  return ((lo >> bit) | (hi << (32u - bit))) & mask;
}

fn rbit(b: vec4<u32>, pos: u32) -> u32 { return rb(b, pos, 1u); }

fn revBits(v: u32, n: u32) -> u32 {
  var r = 0u;
  for (var i = 0u; i < n; i++) {
    r = (r << 1u) | ((v >> i) & 1u);
  }
  return r;
}

fn signExt(v: u32, bits: u32) -> i32 {
  let sh = 32u - bits;
  return bitcast<i32>(v << sh) >> sh;
}

fn unquantU(v: u32, prec: u32) -> u32 {
  if (prec >= 15u) { return v; }
  if (v == 0u) { return 0u; }
  if (v == ((1u << prec) - 1u)) { return 0xffffu; }
  return ((v << 16u) + 0x8000u) >> prec;
}

fn f16ToF32(h: u32) -> f32 {
  let v = unpack2x16float(h & 0xffffu);
  return v.x;
}

fn finishU(v: u32) -> f32 {
  let h = (v * 31u) >> 6u;
  return f16ToF32(min(h, 0x7bffu));
}

fn decodeBC6H(b: vec4<u32>, texels: vec4<u32>) -> vec3<f32> {
  let m2 = b.x & 3u;
  let m5 = b.x & 31u;
  var twoSub = true;
  var prec = 10u;
  var dBits = vec3<u32>(5u);
  var transformed = true;
  var rw = array<u32, 4>(0u, 0u, 0u, 0u);
  var gw = array<u32, 4>(0u, 0u, 0u, 0u);
  var bw = array<u32, 4>(0u, 0u, 0u, 0u);
  var part = 0u;

  if (m2 == 0u) {
    // Mode 1: 10.5.5.5
    prec = 10u; dBits = vec3<u32>(5u, 5u, 5u);
    rw[0] = rb(b, 5u, 10u);
    gw[0] = rb(b, 15u, 10u);
    bw[0] = rb(b, 25u, 10u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 2u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 3u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 4u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m2 == 1u) {
    // Mode 2: 7.6.6.6
    prec = 7u; dBits = vec3<u32>(6u, 6u, 6u);
    rw[0] = rb(b, 5u, 7u);
    gw[0] = rb(b, 15u, 7u);
    bw[0] = rb(b, 25u, 7u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 2u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 22u) << 5u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 3u) << 4u) | (rbit(b, 4u) << 5u);
    bw[3] = rbit(b, 12u) | (rbit(b, 13u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 32u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 2u) {
    // Mode 3: 11.5.4.4
    prec = 11u; dBits = vec3<u32>(5u, 4u, 4u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 40u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 49u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 59u) << 10u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 4u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u);
    bw[2] = rb(b, 61u, 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 6u) {
    // Mode 4: 11.4.5.4
    prec = 11u; dBits = vec3<u32>(4u, 5u, 4u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 39u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 50u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 59u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 4u);
    rw[2] = rb(b, 65u, 4u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 75u) << 4u);
    bw[2] = rb(b, 61u, 4u);
    rw[3] = rb(b, 71u, 4u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 69u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 10u) {
    // Mode 5: 11.4.4.5
    prec = 11u; dBits = vec3<u32>(4u, 4u, 5u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 39u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 49u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 60u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 4u);
    gw[2] = rb(b, 41u, 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 40u) << 4u);
    rw[3] = rb(b, 71u, 4u);
    gw[3] = rb(b, 51u, 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 69u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 75u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 14u) {
    // Mode 6: 9.5.5.5
    prec = 9u; dBits = vec3<u32>(5u, 5u, 5u);
    rw[0] = rb(b, 5u, 9u);
    gw[0] = rb(b, 15u, 9u);
    bw[0] = rb(b, 25u, 9u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 18u) {
    // Mode 7: 8.6.5.5
    prec = 8u; dBits = vec3<u32>(6u, 5u, 5u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 13u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 33u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 22u) {
    // Mode 8: 8.5.6.5
    prec = 8u; dBits = vec3<u32>(5u, 6u, 5u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 23u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u) | (rbit(b, 33u) << 5u);
    bw[3] = rbit(b, 13u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 26u) {
    // Mode 9: 8.5.5.6
    prec = 8u; dBits = vec3<u32>(5u, 5u, 6u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 23u) << 5u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 13u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 30u) {
    // Mode 10: 6.6.6.6 (untransformed!)
    prec = 6u; transformed = false;
    rw[0] = rb(b, 5u, 6u);
    gw[0] = rb(b, 15u, 6u);
    bw[0] = rb(b, 25u, 6u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 21u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 22u) << 5u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 11u) << 4u) | (rbit(b, 31u) << 5u);
    bw[3] = rbit(b, 12u) | (rbit(b, 13u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 32u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 3u) {
    // Mode 11: 10.10 (1 subset, untransformed)
    twoSub = false; transformed = false; prec = 10u;
    rw[0] = rb(b, 5u, 10u);
    gw[0] = rb(b, 15u, 10u);
    bw[0] = rb(b, 25u, 10u);
    rw[1] = rb(b, 35u, 10u);
    gw[1] = rb(b, 45u, 10u);
    bw[1] = rb(b, 55u, 10u);
  } else if (m5 == 7u) {
    // Mode 12: 11.9 (1 subset)
    twoSub = false; prec = 11u; dBits = vec3<u32>(9u, 9u, 9u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 44u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 54u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 64u) << 10u);
    rw[1] = rb(b, 35u, 9u);
    gw[1] = rb(b, 45u, 9u);
    bw[1] = rb(b, 55u, 9u);
  } else if (m5 == 11u) {
    // Mode 13: 12.8 (1 subset)
    twoSub = false; prec = 12u; dBits = vec3<u32>(8u, 8u, 8u);
    rw[0] = rb(b, 5u, 10u) | (revBits(rb(b, 43u, 2u), 2u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (revBits(rb(b, 53u, 2u), 2u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (revBits(rb(b, 63u, 2u), 2u) << 10u);
    rw[1] = rb(b, 35u, 8u);
    gw[1] = rb(b, 45u, 8u);
    bw[1] = rb(b, 55u, 8u);
  } else if (m5 == 15u) {
    // Mode 14: 16.4 (1 subset)
    twoSub = false; prec = 16u; dBits = vec3<u32>(4u, 4u, 4u);
    rw[0] = rb(b, 5u, 10u) | (revBits(rb(b, 39u, 6u), 6u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (revBits(rb(b, 49u, 6u), 6u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (revBits(rb(b, 59u, 6u), 6u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 4u);
  } else {
    return vec3<f32>(0.0);
  }

  let pMask = (1u << prec) - 1u;
  if (transformed) {
    let nEp = select(2u, 4u, twoSub);
    for (var i = 1u; i < nEp; i++) {
      rw[i] = u32(i32(rw[0]) + signExt(rw[i], dBits.x)) & pMask;
      gw[i] = u32(i32(gw[0]) + signExt(gw[i], dBits.y)) & pMask;
      bw[i] = u32(i32(bw[0]) + signExt(bw[i], dBits.z)) & pMask;
    }
  }
  let nEp = select(2u, 4u, twoSub);
  for (var i = 0u; i < nEp; i++) {
    rw[i] = unquantU(rw[i], prec);
    gw[i] = unquantU(gw[i], prec);
    bw[i] = unquantU(bw[i], prec);
  }

  let anchor = select(16u, ANCHOR2[part], twoSub);
  let idxBase = select(65u, 82u, twoSub);
  let idxBits = select(4u, 3u, twoSub);
  var sum = vec3<f32>(0.0);
  for (var k = 0u; k < 4u; k++) {
    let t = texels[k];
    let sub = select(0u, (PART2[part] >> t) & 1u, twoSub);
    let isAnc = (t == 0u) || (t == anchor);
    var off = t * idxBits;
    if (t > 0u) { off -= 1u; }
    if (twoSub && t > anchor) { off -= 1u; }
    let idx = rb(b, idxBase + off, select(idxBits, idxBits - 1u, isAnc));
    let w = select(W4[idx], W3[idx], twoSub);
    let e0 = sub * 2u;
    let e1 = e0 + 1u;
    let r = ((64u - w) * rw[e0] + w * rw[e1] + 32u) >> 6u;
    let g = ((64u - w) * gw[e0] + w * gw[e1] + 32u) >> 6u;
    let bl = ((64u - w) * bw[e0] + w * bw[e1] + 32u) >> 6u;
    sum += vec3<f32>(finishU(r), finishU(g), finishU(bl));
  }
  return sum * 0.25;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.outWidth || gid.y >= p.outHeight) { return; }
  // Each output pixel averages a 2x2 quad inside a single 4x4 BC6H block!
  let bx = gid.x >> 1u;
  let by = gid.y >> 1u;
  let b = blocks[by * p.blocksX + bx];
  let qx = (gid.x & 1u) << 1u;
  let qy = (gid.y & 1u) << 1u;
  let t0 = (qy << 2u) | qx;
  let texels = vec4<u32>(t0, t0 + 1u, t0 + 4u, t0 + 5u);
  let rgb = decodeBC6H(b, texels);
  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(rgb, 1.0));
}
`,vd=new WeakMap;function yd(e,t){let n=vd.get(e);if(n||(n={},vd.set(e,n)),!n[t]){let r=t===`bc5`?hd:t===`bc7`?gd:_d,i=e.createShaderModule({label:`bc-decode-${t}`,code:r});n[t]=e.createComputePipelineAsync({label:`bc-decode-${t}-pipe`,layout:`auto`,compute:{module:i,entryPoint:`main`}})}return n[t]}async function bd(e,t,n,r){let i=await yd(e,t),a=i.getBindGroupLayout(0);if(t===`bc6h`){let t=n[0],r=Math.max(1,t.width>>1),o=Math.max(1,t.height>>1),s=Math.ceil(t.width/4),c=e.createTexture({label:`bc6h-decoded-${r}x${o}`,size:[r,o,1],mipLevelCount:1,format:`rgba16float`,usage:md.TEXTURE_BINDING|md.STORAGE_BINDING}),l=e.createBuffer({size:t.data.byteLength,usage:pd.STORAGE|pd.COPY_DST});e.queue.writeBuffer(l,0,t.data);let u=e.createBuffer({size:16,usage:pd.UNIFORM|pd.COPY_DST});e.queue.writeBuffer(u,0,new Uint32Array([r,o,s,0]));let d=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:c.createView()},{binding:2,resource:{buffer:u}}]}),f=e.createCommandEncoder({label:`bc6h-decode`}),p=f.beginComputePass();return p.setPipeline(i),p.setBindGroup(0,d),p.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(o/8),1),p.end(),e.queue.submit([f.finish()]),l.destroy(),u.destroy(),{gpuTexture:c,width:r,height:o,format:`rgba16float`,mipLevelCount:1}}let o=r&&n.length>1?1:0,s=n.slice(o),c=s[0].width,l=s[0].height,u=t===`bc7`,d=e.createTexture({label:`${t}-decoded-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm`,usage:md.TEXTURE_BINDING|md.STORAGE_BINDING|(u?md.COPY_SRC:0)}),f=[],p=e.createCommandEncoder({label:`${t}-decode-chain`}),m=p.beginComputePass();m.setPipeline(i);for(let t=0;t<s.length;t++){let n=s[t],r=Math.ceil(n.width/4),i=e.createBuffer({size:n.data.byteLength,usage:pd.STORAGE|pd.COPY_DST});e.queue.writeBuffer(i,0,n.data);let o=e.createBuffer({size:16,usage:pd.UNIFORM|pd.COPY_DST});e.queue.writeBuffer(o,0,new Uint32Array([n.width,n.height,r,0])),f.push(i,o);let c=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:d.createView({baseMipLevel:t,mipLevelCount:1})},{binding:2,resource:{buffer:o}}]});m.setBindGroup(0,c),m.dispatchWorkgroups(Math.ceil(n.width/8),Math.ceil(n.height/8),1)}m.end();let h=d,g=`rgba8unorm`;if(u){let t=e.createTexture({label:`bc7-srgb-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm-srgb`,usage:md.TEXTURE_BINDING|md.COPY_DST});for(let e=0;e<s.length;e++){let n=s[e];p.copyTextureToTexture({texture:d,mipLevel:e},{texture:t,mipLevel:e},[n.width,n.height,1])}h=t,g=`rgba8unorm-srgb`}e.queue.submit([p.finish()]),h!==d&&d.destroy();for(let e of f)e.destroy();return{gpuTexture:h,width:c,height:l,format:g,mipLevelCount:s.length}}var xd=new od,Sd=new Map([[141,Fe],[143,Ce],[146,ge]]),Cd=!0,wd=null;function Td(e){Cd=!lu&&e.hasFeature(`texture-compression-bc`),wd=e.backend.device??null}async function Ed(e){let t=`./textures/`+e+`.ktx2`,[n]=await Promise.all([fetch(t).then(e=>{if(!e.ok)throw Error(`読込エラー `+t);return e.arrayBuffer()}),xd.init()]),r=fd(new Uint8Array(n)),{pixelWidth:i,pixelHeight:a,vkFormat:o}=r,s=Sd.get(o);if(!s||r.supercompressionScheme!==2)throw Error(`未対応のKTX2形式 `+e);let l=o===143,u=r.levels.map(({levelData:t,uncompressedByteLength:n},r)=>{let o=Math.max(1,i>>r),s=Math.max(1,a>>r),c=16*Math.ceil(o/4)*Math.ceil(s/4);if(n!==c)throw Error(`KTX2ブロック数エラー `+e);let l=xd.decode(t,c);if(l.length!==c)throw Error(`KTX2展開エラー `+e);return{data:l,width:o,height:s}});if(!Cd&&wd){let t=await bd(wd,o===141?`bc5`:l?`bc6h`:`bc7`,u,cu||!Cd),n=new b(t.gpuTexture);n.image={width:t.width,height:t.height},n.name=e,n.colorSpace=l?oe:o===146?x:``,n.wrapS=c,n.generateMipmaps=!1,n.flipY=!1,l?(n.minFilter=M,n.magFilter=M):(n.wrapT=c,n.minFilter=t.mipLevelCount>1?Ee:M,n.magFilter=M,n.anisotropy=cu?4:8);let r=n.dispose.bind(n);return n.dispose=()=>{t.gpuTexture.destroy(),r()},n}let d=new me(u,i,a,s);return d.name=e,d.colorSpace=l?oe:o===146?x:``,d.wrapS=c,l?d.minFilter=M:(d.wrapT=c,d.anisotropy=8),d.needsUpdate=!0,d}var $={BC1:`BC1`,BC1_SRGB:`BC1_SRGB`,BC4:`BC4`,BC5:`BC5`,BC7:`BC7`,BC7_SRGB:`BC7_SRGB`,ASTC_4x4:`ASTC_4x4`,ASTC_4x4_SRGB:`ASTC_4x4_SRGB`,ETC2_RGB8:`ETC2_RGB8`,ETC2_RGB8_SRGB:`ETC2_RGB8_SRGB`,EAC_R11:`EAC_R11`},Dd={BC:`texture-compression-bc`,ASTC:`texture-compression-astc`,ETC2:`texture-compression-etc2`},Od={[Dd.BC]:[$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB],[Dd.ASTC]:[$.ASTC_4x4,$.ASTC_4x4_SRGB],[Dd.ETC2]:[$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11]};function kd(e){if(!e||!e.features||typeof e.features.has!=`function`)throw TypeError(`detectCapabilities: adapter.features (Set-like) is required`);let t=t=>e.features.has(t),n=t(Dd.BC),r=t(Dd.ASTC),i=t(Dd.ETC2),a=[];return n&&a.push(...Od[Dd.BC]),r&&a.push(...Od[Dd.ASTC]),i&&a.push(...Od[Dd.ETC2]),{bc:n,astc:r,etc2:i,supportedFormats:a}}function Ad(e,t,n,r,i,a){if(n instanceof ImageData&&!a){if(t.format===`rg8unorm`){let a=n.data,o=new Uint8Array(r*i*2);for(let e=0;e<r*i;e++)o[e*2]=a[e*4],o[e*2+1]=a[e*4+1];e.queue.writeTexture({texture:t},o,{bytesPerRow:r*2},[r,i,1]);return}if(t.format===`r8unorm`){let a=n.data,o=new Uint8Array(r*i);for(let e=0;e<r*i;e++)o[e]=a[e*4];e.queue.writeTexture({texture:t},o,{bytesPerRow:r},[r,i,1]);return}e.queue.writeTexture({texture:t},n.data,{bytesPerRow:r*4},[r,i,1])}else e.queue.copyExternalImageToTexture({source:n,flipY:a},{texture:t},[r,i,1])}var jd=256,Md=32,Nd=/@binding\(3\)\s+var\s+\w+\s*:\s*sampler\s*;/,Pd=256,Fd=8,Id=2<<20;function Ld(e,t,n){let r=Math.min(Fd,Math.max(1,Math.round(t/Id))),i=Math.ceil(e/r/n)*n,a=[];for(let t=0;t<e;t+=i)a.push({y0:t,rows:Math.min(i,e-t)});return a}function Rd(e){let t=new Uint8Array(e);for(let n=0;n<e;n+=4096)t[n]=0;return t}var zd=class{static requiredFeature=null;static async create(){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU not available in this browser`);let e=await navigator.gpu.requestAdapter();if(!e)throw Error(`No WebGPU adapter`);let t=[];this.requiredFeature&&e.features.has(this.requiredFeature)&&t.push(this.requiredFeature),e.features.has(`shader-f16`)&&t.push(`shader-f16`),e.features.has(`timestamp-query`)&&t.push(`timestamp-query`);let n=await e.requestDevice({requiredFeatures:t});return new this({device:n,adapter:e,ownsDevice:!0})}device;adapter;ownsDevice;disableF16;_pipelineReady;_prepPipelineReady=null;_opaquePipelineReady=null;_opaqueUsesSampler=!1;_cachedSrcTex=null;_cachedSrcW=0;_cachedSrcH=0;_cachedSrcSource=null;_cachedSrcFlipY=!1;_cachedDst=null;_cachedStagings=[];_cachedParams=null;_lastParamsKey=null;_cachedBindGroups=[];_cachedBindGroupsPipeline=null;_cachedPrepPlanes=null;_cachedPrepBindGroup=null;_resourcesBusy=!1;_usesSampler=!1;_sampler=null;_chainSig=null;_chainTextures=[];_chainPrepPlanes=[];_chainPrepBindGroups=[];_chainParams=null;_chainBindGroups=[];_chainBandBindGroups=[];_chainDst=null;_chainStagings=[];_chainBusy=!1;constructor({device:e,adapter:t,ownsDevice:n=!1,disableF16:r=!1}){this.device=e,this.adapter=t,this.ownsDevice=n,this.disableF16=r,this._buildPipeline()}_buildPipeline(){let e=this.device,t=this._useF16,n=t?this.wgslSourceFastF16():this.wgslSource();this._usesSampler=Nd.test(n);let r=e.createShaderModule({label:`${this.label}-encoder${t?`-f16`:``}`,code:n});this._pipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-pipeline${t?`-f16`:``}`,layout:`auto`,compute:{module:r,entryPoint:`encode`}});let i=this.wgslPrepSource();if(i){let t=e.createShaderModule({label:`${this.label}-prep`,code:i});this._prepPipelineReady=e.createComputePipelineAsync({label:`${this.label}-prep-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._prepPipelineReady.catch(()=>{})}let a=t?this.wgslSourceOpaqueF16():null;if(a){this._opaqueUsesSampler=Nd.test(a);let t=e.createShaderModule({label:`${this.label}-encoder-opaque-f16`,code:a});this._opaquePipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-opaque-pipeline-f16`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._opaquePipelineReady.catch(()=>{})}this._pipelineReady.catch(()=>{})}async _pipelineFor(e){return e&&this._opaquePipelineReady?{pipeline:await this._opaquePipelineReady,usesSampler:this._opaqueUsesSampler,isOpaque:!0}:{pipeline:await this._pipelineReady,usesSampler:this._usesSampler,isOpaque:!1}}async ready(){await this._pipelineReady,this._prepPipelineReady&&await this._prepPipelineReady,this._opaquePipelineReady&&await this._opaquePipelineReady}destroy(){if(this._cachedSrcTex?.destroy(),this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=null,this._cachedPrepBindGroup=null,this._cachedDst?.destroy();for(let e of this._cachedStagings)e.destroy();this._cachedParams?.destroy(),this._cachedSrcTex=null,this._cachedSrcSource=null,this._cachedDst=null,this._cachedStagings=[],this._cachedParams=null,this._cachedBindGroups=[];for(let e of this._chainTextures)e.destroy();this._chainTextures=[];for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainPrepPlanes=[],this._chainPrepBindGroups=[],this._chainParams?.destroy(),this._chainDst?.destroy();for(let e of this._chainStagings)e.destroy();this._chainParams=null,this._chainDst=null,this._chainStagings=[],this._chainBindGroups=[],this._chainBandBindGroups=[],this._chainSig=null,this.ownsDevice&&this.device.destroy()}get workgroupSize(){return[8,8,1]}get supportsSrgb(){return!0}get srcTextureFormat(){return`rgba8unorm`}wgslSourceFastF16(){return null}wgslSourceOpaqueF16(){return null}get _useF16(){return!this.disableF16&&this.wgslSourceFastF16()!==null&&this.device.features.has(`shader-f16`)}wgslPrepSource(){return null}prepPlanes(e,t){return[]}prepDispatch(e,t){return[e,t]}_createPrepPlanes(e,t){return this.prepPlanes(e,t).map((e,t)=>this.device.createTexture({label:`${this.label}-prep-${t}`,size:[e.width,e.height,1],format:e.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}))}_createPrepBindGroup(e,t,n,r,i=0){return this.device.createBindGroup({label:`${this.label}-prep-bg`,layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:n[0].createView()},{binding:2,resource:{buffer:r,offset:i,size:Md}},{binding:3,resource:n[1].createView()}]})}get supportsSampling(){let e=this.constructor.requiredFeature;return!e||this.device.features.has(e)}async encodeToBytes(e,{flipY:t=!1,withGpuTime:n=!1,opaque:r=!1}={}){let i=this.device,a=e.width,o=e.height;if(!a||!o)throw Error(`${this.label}Encoder: source has no dimensions`);let s=a+3&-4,c=o+3&-4,l=s>>2,u=c>>2,d=l*u*this.bytesPerBlock,{pipeline:f,usesSampler:p}=await this._pipelineFor(r),m=this._prepPipelineReady?await this._prepPipelineReady:null,h=!this._resourcesBusy;h&&(this._resourcesBusy=!0);let g,_,v,y=[],b=[],x=null;try{let r=!0;h&&this._cachedSrcTex&&this._cachedSrcW===s&&this._cachedSrcH===c?(g=this._cachedSrcTex,r=!1):(g=i.createTexture({label:`${this.label}-src`,size:[s,c,1],format:this.srcTextureFormat,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),h&&(this._cachedSrcTex?.destroy(),this._cachedSrcTex=g,this._cachedSrcW=s,this._cachedSrcH=c));let S=null,C=!1;if(m){if(h&&!r&&this._cachedPrepPlanes)S=this._cachedPrepPlanes;else if(S=this._createPrepPlanes(s,c),C=!0,h){if(this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=S,this._cachedPrepBindGroup=null}else x=S}!r&&e instanceof ImageBitmap&&this._cachedSrcSource===e&&this._cachedSrcFlipY===t||Ad(i,g,e,a,o,t),h&&(this._cachedSrcSource=e instanceof ImageBitmap?e:null,this._cachedSrcFlipY=t);let w=!0;h&&this._cachedDst&&this._cachedDst.size>=d?(_=this._cachedDst,w=!1):(_=i.createBuffer({label:`${this.label}-dst`,size:d,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),h&&(this._cachedDst?.destroy(),this._cachedDst=_));let[T,E]=this.workgroupSize,D=Ld(u,d,E),O=l*this.bytesPerBlock;for(let e=0;e<D.length;e++){let t=D[e].rows*O,n=h?this._cachedStagings[e]:void 0;(!n||n.size<t)&&(n=i.createBuffer({label:`${this.label}-staging-${e}`,size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),h?(this._cachedStagings[e]?.destroy(),this._cachedStagings[e]=n):b.push(n)),y.push(n)}let ee=new Uint32Array(Fd*Pd/4);D.forEach((e,t)=>{ee.set([l,u,a,o,e.y0],t*Pd/4)});let te=`${l},${u},${a},${o},${D.length}`;h?(this._cachedParams||(this._cachedParams=i.createBuffer({label:`${this.label}-params`,size:Fd*Pd,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._lastParamsKey=null),v=this._cachedParams,this._lastParamsKey!==te&&(i.queue.writeBuffer(v,0,ee),this._lastParamsKey=te)):(v=i.createBuffer({label:`${this.label}-params`,size:Fd*Pd,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i.queue.writeBuffer(v,0,ee)),h&&(r||w||C||this._cachedBindGroupsPipeline!==f)&&(this._cachedBindGroups=[],this._cachedBindGroupsPipeline=f);let k=[];for(let e=0;e<D.length;e++){let t=h?this._cachedBindGroups[e]:void 0;if(!t){let n=[{binding:0,resource:S?S[0].createView():g.createView()},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:v,offset:e*Pd,size:Md}}];S?n.push({binding:3,resource:S[1].createView()}):p&&(this._sampler??=i.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),n.push({binding:3,resource:this._sampler})),t=i.createBindGroup({label:`${this.label}-bg-${e}`,layout:f.getBindGroupLayout(0),entries:n}),h&&(this._cachedBindGroups[e]=t)}k.push(t)}let ne=h&&!C&&!r?this._cachedPrepBindGroup:null;m&&S&&!ne&&(ne=this._createPrepBindGroup(m,g.createView(),S,v),h&&(this._cachedPrepBindGroup=ne));let A=n?this._createTiming():null,re=performance.now(),j=[];for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e],r=e===0,a=e===D.length-1,o=i.createCommandEncoder({label:`${this.label}-encode-${e}`});if(r&&m&&ne){let e=o.beginComputePass(A?{timestampWrites:{querySet:A.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(m),e.setBindGroup(0,ne);let[t,n]=this.prepDispatch(l,u);e.dispatchWorkgroups(Math.ceil(t/T),Math.ceil(n/E),1),e.end()}let s=A&&(r||a)?{querySet:A.querySet,...r&&!m?{beginningOfPassWriteIndex:0}:{},...a?{endOfPassWriteIndex:1}:{}}:void 0,c=o.beginComputePass(s?{timestampWrites:s}:void 0);c.setPipeline(f),c.setBindGroup(0,k[e]),c.dispatchWorkgroups(Math.ceil(l/T),Math.ceil(n/E),1),c.end(),o.copyBufferToBuffer(_,t*O,y[e],0,n*O),A&&a&&(o.resolveQuerySet(A.querySet,0,2,A.resolve,0),o.copyBufferToBuffer(A.resolve,0,A.staging,0,16)),i.queue.submit([o.finish()]),j.push(y[e].mapAsync(GPUMapMode.READ,0,n*O))}let M=Rd(d);for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e];await j[e],M.set(new Uint8Array(y[e].getMappedRange(0,n*O)),t*O),y[e].unmap()}return{width:a,height:o,paddedWidth:s,paddedHeight:c,data:M,encodeMs:performance.now()-re,gpuMs:A?await this._readTimingMs(A):void 0}}finally{if(h)this._resourcesBusy=!1;else{g?.destroy(),_?.destroy();for(let e of b)e.destroy();if(v?.destroy(),x)for(let e of x)e.destroy()}}}async encodeMipChainToBytes(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device;if(e.length===0)throw Error(`${this.label}Encoder: encodeMipChainToBytes needs at least one level`);let{pipeline:i,usesSampler:a,isOpaque:o}=await this._pipelineFor(n),s=this._prepPipelineReady?await this._prepPipelineReady:null,c=performance.now();e.forEach((e,t)=>{if(!e.width||!e.height)throw Error(`${this.label}Encoder: mip level ${t} has no dimensions`);if(e.data.length<e.width*e.height*4)throw Error(`${this.label}Encoder: mip level ${t} has ${e.data.length} bytes, expected ${e.width*e.height*4}`)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(e),f=l.map(e=>`${e.width}x${e.height}`).join()+(o?`|opaque`:``),p=!this._chainBusy;p&&(this._chainBusy=!0);let m,h,g,_,v,y,b,x=[],S=!1;try{let n=!0;if(p&&this._chainDst&&this._chainDst.size>=u?(b=this._chainDst,n=!1):(b=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),p&&(this._chainDst?.destroy(),this._chainDst=b)),p&&!n&&this._chainSig===f&&this._chainParams)m=this._chainTextures,_=this._chainParams,v=this._chainBindGroups,y=this._chainBandBindGroups,h=this._chainPrepPlanes,g=this._chainPrepBindGroups;else{let e=l.map((e,t)=>r.createTexture({label:`${this.label}-chain-src-${t}`,size:[e.paddedWidth,e.paddedHeight,1],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}));m=e,_=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let t=b,n=_,o=s?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):[];h=o,g=s?l.map((t,r)=>this._createPrepBindGroup(s,e[r].createView(),o[r],n,r*jd)):[];let c=(c,u)=>{let d=l[c],f=[{binding:0,resource:s?o[c][0].createView():e[c].createView()},{binding:1,resource:{buffer:t,offset:d.dstOffset,size:d.byteLen}},{binding:2,resource:{buffer:n,offset:u*jd,size:Md}}];return s?f.push({binding:3,resource:o[c][1].createView()}):a&&f.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${c}`,layout:i.getBindGroupLayout(0),entries:f})};if(v=l.map((e,t)=>c(t,t)),y=d.map((e,t)=>c(0,l.length+t)),p){for(let e of this._chainTextures)e.destroy();for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainParams?.destroy(),this._chainTextures=m,this._chainPrepPlanes=o,this._chainPrepBindGroups=g,this._chainParams=_,this._chainBindGroups=v,this._chainBandBindGroups=y,this._chainSig=f}else S=!0}for(let t=0;t<e.length;t++){let n=e[t];r.queue.writeTexture({texture:m[t]},n.data,{bytesPerRow:n.width*4},[n.width,n.height,1])}return await this._submitChainAndRead(i,l,u,d,v,y,b,p,x,t,c,s&&g?{pipeline:s,bindGroups:g}:null)}finally{p?this._chainBusy=!1:b?.destroy();for(let e of x)e.destroy();if(S){if(m)for(let e of m)e.destroy();if(h)for(let e of h)for(let t of e)t.destroy();_?.destroy()}}}async encodeMipChainFromTexture(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device,{pipeline:i,usesSampler:a}=await this._pipelineFor(n),o=this._prepPipelineReady?await this._prepPipelineReady:null,s=performance.now(),c=[];for(let t=0;t<e.mipLevelCount;t++)c.push({width:Math.max(1,e.width>>t),height:Math.max(1,e.height>>t)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(c),f=!this._chainBusy;f&&(this._chainBusy=!0);let p,m=[],h,g=null;try{f&&this._chainDst&&this._chainDst.size>=u?p=this._chainDst:(p=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),f&&(this._chainDst?.destroy(),this._chainDst=p,this._chainSig=null)),h=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let n=p,c=h;g=o?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let _=g,v=o&&_?l.map((t,n)=>this._createPrepBindGroup(o,e.createView({baseMipLevel:n,mipLevelCount:1}),_[n],c,n*jd)):null,y=(t,o)=>{let s=l[t],u=[{binding:0,resource:_?_[t][0].createView():e.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:{buffer:n,offset:s.dstOffset,size:s.byteLen}},{binding:2,resource:{buffer:c,offset:o*jd,size:Md}}];return _?u.push({binding:3,resource:_[t][1].createView()}):a&&u.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${t}`,layout:i.getBindGroupLayout(0),entries:u})},b=l.map((e,t)=>y(t,t)),x=d.map((e,t)=>y(0,l.length+t));return await this._submitChainAndRead(i,l,u,d,b,x,p,f,m,t,s,o&&v?{pipeline:o,bindGroups:v}:null)}finally{f?this._chainBusy=!1:p?.destroy();for(let e of m)e.destroy();if(h?.destroy(),g)for(let e of g)for(let t of e)t.destroy()}}_chainGeometry(e){let t=0,n=e.map(({width:e,height:n})=>{let r=e+3&-4,i=n+3&-4,a=r>>2,o=i>>2,s=a*o*this.bytesPerBlock,c=t;return t=Math.ceil((t+s)/jd)*jd,{width:e,height:n,paddedWidth:r,paddedHeight:i,blocksX:a,blocksY:o,byteLen:s,dstOffset:c}}),r=n[n.length-1],i=n[0];return{geoms:n,byteSpan:r.dstOffset+r.byteLen,bands:Ld(i.blocksY,i.byteLen,this.workgroupSize[1])}}_createChainParams(e,t){let n=e.length+t.length,r=this.device.createBuffer({label:`${this.label}-chain-params`,size:n*jd,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=new Uint32Array(n*jd/4);e.forEach((e,t)=>i.set([e.blocksX,e.blocksY,e.width,e.height,0],t*jd/4));let a=e[0];return t.forEach((t,n)=>i.set([a.blocksX,a.blocksY,a.width,a.height,t.y0],(e.length+n)*jd/4)),this.device.queue.writeBuffer(r,0,i),r}async _submitChainAndRead(e,t,n,r,i,a,o,s,c,l,u,d=null){let f=this.device,p=l?this._createTiming():null,[m,h]=this.workgroupSize,g=t[0],_=g.blocksX*this.bytesPerBlock,v=r.map((e,t)=>{let i=g.dstOffset+e.y0*_;return{start:i,len:(t===r.length-1?n:i+e.rows*_)-i}}),y=v.map(({len:e},t)=>{let n=s?this._chainStagings[t]:void 0;return(!n||n.size<e)&&(n=f.createBuffer({label:`${this.label}-chain-staging-${t}`,size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),s?(this._chainStagings[t]?.destroy(),this._chainStagings[t]=n):c.push(n)),n}),b=[];for(let n=0;n<r.length;n++){let s=n===0,c=n===r.length-1,l=f.createCommandEncoder({label:`${this.label}-encode-chain-${n}`});if(s&&d){let e=l.beginComputePass(p?{timestampWrites:{querySet:p.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(d.pipeline);for(let n=0;n<t.length;n++){let r=t[n];e.setBindGroup(0,d.bindGroups[n]);let[i,a]=this.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/m),Math.ceil(a/h),1)}e.end()}let u=p&&(s||c)?{querySet:p.querySet,...s&&!d?{beginningOfPassWriteIndex:0}:{},...c?{endOfPassWriteIndex:1}:{}}:void 0,_=l.beginComputePass(u?{timestampWrites:u}:void 0);if(_.setPipeline(e),_.setBindGroup(0,a[n]),_.dispatchWorkgroups(Math.ceil(g.blocksX/m),Math.ceil(r[n].rows/h),1),c)for(let e=1;e<t.length;e++){let n=t[e];_.setBindGroup(0,i[e]),_.dispatchWorkgroups(Math.ceil(n.blocksX/m),Math.ceil(n.blocksY/h),1)}_.end(),l.copyBufferToBuffer(o,v[n].start,y[n],0,v[n].len),p&&c&&(l.resolveQuerySet(p.querySet,0,2,p.resolve,0),l.copyBufferToBuffer(p.resolve,0,p.staging,0,16)),f.queue.submit([l.finish()]),b.push(y[n].mapAsync(GPUMapMode.READ,0,v[n].len))}let x=t.map(e=>({width:e.width,height:e.height,paddedWidth:e.paddedWidth,paddedHeight:e.paddedHeight,data:Rd(e.byteLen)}));for(let e=0;e<r.length;e++){let{start:n,len:i}=v[e];await b[e];let a=y[e].getMappedRange(0,i);if(e<r.length-1)x[0].data.set(new Uint8Array(a),n-g.dstOffset);else{let e=g.dstOffset+g.byteLen-n;x[0].data.set(new Uint8Array(a,0,e),n-g.dstOffset);for(let e=1;e<t.length;e++){let r=t[e];x[e].data.set(new Uint8Array(a,r.dstOffset-n,r.byteLen))}}y[e].unmap()}return{levels:x,encodeMs:performance.now()-u,gpuMs:p?await this._readTimingMs(p):void 0}}_createTiming(){let e=this.device;return e.features.has(`timestamp-query`)?{querySet:e.createQuerySet({type:`timestamp`,count:2}),resolve:e.createBuffer({label:`${this.label}-ts-resolve`,size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),staging:e.createBuffer({label:`${this.label}-ts-staging`,size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}:null}async _readTimingMs(e){await e.staging.mapAsync(GPUMapMode.READ);let[t,n]=new BigUint64Array(e.staging.getMappedRange().slice(0));if(e.staging.unmap(),e.staging.destroy(),e.resolve.destroy(),e.querySet.destroy(),n!==void 0&&t!==void 0&&n>t)return Number(n-t)/1e6}},Bd=`// BC1 (DXT1) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte BC1 block
// written as 2 x u32 into the destination storage buffer. This is the f32
// fallback; bc1_fast_f16.wgsl is the same algorithm and is preferred when
// the device reports shader-f16.
//
// BC1 block layout (little-endian):
//   u32[0]: color0 (low 16) | color1 (high 16)   both in RGB565
//   u32[1]: 16 x 2-bit indices, pixel 0 = bits 0..1, pixel 15 = bits 30..31
//
// We always force the 4-color mode (color0 > color1, numeric 16-bit):
//   idx 0 -> color0
//   idx 1 -> color1
//   idx 2 -> (2*color0 +   color1) / 3
//   idx 3 -> (  color0 + 2*color1) / 3
//
// ALGORITHM (same as bc1_fast_f16.wgsl, which documents the measurements):
// near-flat blocks take a solid colour — per channel the endpoint pair whose
// ⅔/⅓ interpolant lands nearest the block mean; other blocks get a
// principal-axis endpoint seed (covariance power-iteration; inset bbox on
// degenerate blocks), inset by ~half a 565 cell along the axis. A
// projection pass then assigns every pixel the rounded projection onto the
// decoded-endpoint line (the 4 palette entries are colinear and evenly
// spaced, so that is the nearest entry) while accumulating the block error
// and projection moments, followed by up to TWO least-squares refit rounds
// solved from those moments (re-quantise, reproject, accept only on lower
// block error).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn to565(c: vec3<f32>) -> u32 {
  // Round-to-nearest quantization into 5-6-5, packed in float (exact) and
  // converted once.
  let q = clamp(floor(c * vec3<f32>(31.0, 63.0, 31.0) + 0.5), vec3<f32>(0.0), vec3<f32>(31.0, 63.0, 31.0));
  return bitcast<u32>(dot(q, vec3<f32>(2048.0, 32.0, 1.0)) + MAGIC) ^ MAGIC_BITS;
}

fn from565(c: u32) -> vec3<f32> {
  let r = (c >> 11u) & 31u;
  let g = (c >>  5u) & 63u;
  let b =  c         & 31u;
  // 5/6-bit -> 8-bit: (x*527+23)>>6 (6-bit: 259/33) — round-to-nearest
  // scaling, matching bc1_ref.ts and typical hardware decoders (white ->
  // 255). Integer u32 math is exact. NOTE: this is NOT plain bit-replication
  // ((x<<3)|(x>>2)) — they differ for some codes (e.g. 5-bit 3 -> 25 vs 24).
  // Selecting indices against this palette is what makes the encoder agree
  // with what the GPU will actually sample.
  let r8 = (r * 527u + 23u) >> 6u;
  let g8 = (g * 259u + 33u) >> 6u;
  let b8 = (b * 527u + 23u) >> 6u;
  return vec3<f32>(vec3<u32>(r8, g8, b8)) / 255.0;
}

// Force 4-colour mode: c0 > c1 strictly.
fn order565(a: u32, b: u32) -> vec2<u32> {
  var c0 = a; var c1 = b;
  if (c0 == c1) {
    if (c1 > 0u) { c1 = c1 - 1u; } else { c0 = c0 + 1u; }
  } else if (c0 < c1) {
    let t = c0; c0 = c1; c1 = t;
  }
  return vec2<u32>(c0, c1);
}

// One projection pass against the decoded endpoints of (c0,c1): levels
// L = 0..3 along p0→p1 (palette = p0, p0+⅓d, p0+⅔d, p1 — colinear, evenly
// spaced, so rounding the projection IS the nearest-entry search), the
// packed indices, the block's squared error, and the projection MOMENTS a
// refit needs: ΣL, ΣL², Σu, ΣL·u (u = v − p0). Level → BC1 index: 0→0
// (c0), 1→2 (⅔c0+⅓c1), 2→3, 3→1 (c1); as a packed LUT: (0x78 >> 2L) & 3.
struct Moments { sL: f32, sLL: f32, sU: vec3<f32>, sLu: vec3<f32>, indices: u32, err: f32 };
fn project(m: ptr<function, Moments>, v: vec3<f32>, p0: vec3<f32>, dir: vec3<f32>, inv: f32, k: u32) {
  let u = v - p0;
  let L = clamp(floor(dot(u, dir) * inv + 0.5), 0.0, 3.0);
  (*m).sL = (*m).sL + L;
  (*m).sLL = (*m).sLL + L * L;
  (*m).sU = (*m).sU + u;
  (*m).sLu = (*m).sLu + L * u;
  // 2L read out of the float by the MAGIC trick (no u32() conversion).
  (*m).indices = (*m).indices | (((0x78u >> (bitcast<u32>(L * 2.0 + MAGIC) & 7u)) & 3u) << (k * 2u));
  let e = u - L * (1.0 / 3.0) * dir;
  (*m).err = (*m).err + dot(e, e);
}
// Unrolled over constant texel indices (see bc1_fast_f16.wgsl).
fn moments(pix: ptr<function, array<vec3<f32>, 16>>, c0: u32, c1: u32) -> Moments {
  let p0 = from565(c0);
  let dir = from565(c1) - p0;
  let inv = 3.0 / dot(dir, dir);
  var out = Moments(0.0, 0.0, vec3<f32>(0.0), vec3<f32>(0.0), 0u, 0.0);
  project(&out, (*pix)[0], p0, dir, inv, 0u);
  project(&out, (*pix)[1], p0, dir, inv, 1u);
  project(&out, (*pix)[2], p0, dir, inv, 2u);
  project(&out, (*pix)[3], p0, dir, inv, 3u);
  project(&out, (*pix)[4], p0, dir, inv, 4u);
  project(&out, (*pix)[5], p0, dir, inv, 5u);
  project(&out, (*pix)[6], p0, dir, inv, 6u);
  project(&out, (*pix)[7], p0, dir, inv, 7u);
  project(&out, (*pix)[8], p0, dir, inv, 8u);
  project(&out, (*pix)[9], p0, dir, inv, 9u);
  project(&out, (*pix)[10], p0, dir, inv, 10u);
  project(&out, (*pix)[11], p0, dir, inv, 11u);
  project(&out, (*pix)[12], p0, dir, inv, 12u);
  project(&out, (*pix)[13], p0, dir, inv, 13u);
  project(&out, (*pix)[14], p0, dir, inv, 14u);
  project(&out, (*pix)[15], p0, dir, inv, 15u);
  return out;
}

// One least-squares refit from moments (b = L/3, a = 1 − b):
//   sBB = ΣL²/9   sAB = ΣL/3 − ΣL²/9   sAA = 16 − 2ΣL/3 + ΣL²/9
//   Σb·u = ΣL·u/3   Σa·u = Σu − Σb·u
// clamped to [lim_lo, lim_hi], re-quantised and ordered. Returns (c0, c1)
// unchanged when every pixel sits on ONE level (16·ΣL² == (ΣL)², singular).
fn solve(m: Moments, c0: u32, c1: u32, lim_lo: vec3<f32>, lim_hi: vec3<f32>) -> vec2<u32> {
  if (16.0 * m.sLL == m.sL * m.sL) { return vec2<u32>(c0, c1); }
  let sBB = m.sLL * (1.0 / 9.0);
  let sAB = m.sL * (1.0 / 3.0) - sBB;
  let sAA = 16.0 - m.sL * (2.0 / 3.0) + sBB;
  let det = sAA * sBB - sAB * sAB;
  let p0 = from565(c0);
  let sBu = m.sLu * (1.0 / 3.0);
  let sAu = m.sU - sBu;
  let e0 = clamp(p0 + (sBB * sAu - sAB * sBu) / det, lim_lo, lim_hi);
  let e1 = clamp(p0 + (sAA * sBu - sAB * sAu) / det, lim_lo, lim_hi);
  return order565(to565(e0), to565(e1));
}

// Solid-colour channel code: the pair (a, b) of \`bits\`-bit codes whose ⅔/⅓
// interpolant (2·dec(a) + dec(b))/3 — palette index 2 — lands nearest v
// (8-bit units). See bc1_fast_f16.wgsl.
fn solid_pair(v: f32, bits: u32) -> vec2<u32> {
  let maxc = (1u << bits) - 1u;
  let q = min(u32(v * f32(maxc) / 255.0), maxc - 1u);
  var x: f32; var y: f32;
  if (bits == 5u) {
    x = f32((q * 527u + 23u) >> 6u);
    y = f32(((q + 1u) * 527u + 23u) >> 6u);
  } else {
    x = f32((q * 259u + 33u) >> 6u);
    y = f32(((q + 1u) * 259u + 33u) >> 6u);
  }
  var best = vec2<u32>(q, q);
  var be = abs(x - v);
  let c1 = (2.0 * x + y) / 3.0;
  if (abs(c1 - v) < be) { be = abs(c1 - v); best = vec2<u32>(q, q + 1u); }
  let c2 = (x + 2.0 * y) / 3.0;
  if (abs(c2 - v) < be) { be = abs(c2 - v); best = vec2<u32>(q + 1u, q); }
  if (abs(y - v) < be) { best = vec2<u32>(q + 1u, q + 1u); }
  return best;
}

// Principal colour axis via covariance power-iteration, seeded with the bbox
// diagonal. Returns a unit axis, or vec3(0) for a degenerate (constant)
// block. The bbox diagonal alone is sign-blind and points across
// anti-correlated data (normal maps, hue edges) instead of along it.
fn principal_axis(
  pixels: ptr<function, array<vec3<f32>, 16>>,
  mean: vec3<f32>,
  seed: vec3<f32>,
) -> vec3<f32> {
  // Symmetric 3x3 covariance, stored as its three rows.
  var c0v = vec3<f32>(0.0);
  var c1v = vec3<f32>(0.0);
  var c2v = vec3<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = (*pixels)[k] - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec3<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < 8u; iter = iter + 1u) {
    let nv = vec3<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v));
    len = length(nv);
    if (len < 1e-12) { return vec3<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let bx = gid.x;
  let by = gid.y;
  let block_index = by * params.blocks_x + bx;

  let base = vec2<i32>(i32(bx) * 4, i32(by) * 4);
  let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pixels: array<vec3<f32>, 16>;
  var bb_min = vec3<f32>(1.0, 1.0, 1.0);
  var bb_max = vec3<f32>(0.0, 0.0, 0.0);
  var mean = vec3<f32>(0.0);
  var gd = 0.0;

  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let lx = i32(i & 3u);
    let ly = i32(i >> 2u);
    // Clamp to edge for non-multiple-of-4 textures.
    let p  = min(base + vec2<i32>(lx, ly), max_xy);
    let c  = textureLoad(src_tex, p, 0).rgb;
    pixels[i] = c;
    bb_min = min(bb_min, c);
    bb_max = max(bb_max, c);
    mean = mean + c;
    gd = max(gd, max(abs(c.x - c.y), abs(c.x - c.z)));
  }
  mean = mean * (1.0 / 16.0);
  // Exactly-gray blocks free the refit from the bbox clamp (no hue to
  // protect; smooth gradients want endpoints outside the data range) —
  // see bc1_fast_f16.wgsl.
  let gray = gd == 0.0;
  let lim_lo = select(bb_min, vec3<f32>(0.0), gray);
  let lim_hi = select(bb_max, vec3<f32>(1.0), gray);

  // Near-flat blocks (every channel within 3 levels): solid colour at the
  // block mean, per channel the endpoint pair whose ⅔/⅓ interpolant lands
  // nearest; they share the index pass below and skip the seed + refits.
  let span = bb_max - bb_min;
  let flat = max(max(span.x, span.y), span.z) <= 3.0 / 255.0;
  var c0: u32;
  var c1: u32;
  if (flat) {
    let m8 = mean * 255.0;
    let pr = solid_pair(m8.x, 5u);
    let pg = solid_pair(m8.y, 6u);
    let pb = solid_pair(m8.z, 5u);
    let s0 = (pr.x << 11u) | (pg.x << 5u) | pb.x;
    let s1 = (pr.y << 11u) | (pg.y << 5u) | pb.y;
    c0 = max(s0, s1);
    c1 = min(s0, s1);
  } else {
    // Seed endpoints from the block's principal colour axis at the exact
    // projection extents, inset by ~half a 565 cell along the axis
    // (stb_dxt heuristic). Degenerate blocks keep the inset-bbox seed.
    var seed_hi: vec3<f32>;
    var seed_lo: vec3<f32>;
    let axis = principal_axis(&pixels, mean, bb_max - bb_min);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pixels[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      let pad = (t_max - t_min) / 16.0;
      seed_hi = clamp(mean + (t_max - pad) * axis, vec3<f32>(0.0), vec3<f32>(1.0));
      seed_lo = clamp(mean + (t_min + pad) * axis, vec3<f32>(0.0), vec3<f32>(1.0));
    } else {
      let inset = (bb_max - bb_min) / 16.0;
      seed_hi = clamp(bb_max - inset, vec3<f32>(0.0), vec3<f32>(1.0));
      seed_lo = clamp(bb_min + inset, vec3<f32>(0.0), vec3<f32>(1.0));
    }
    let seed = order565(to565(seed_hi), to565(seed_lo));
    c0 = seed.x;
    c1 = seed.y;
  }

  // Projection pass on the seed, then up to two least-squares refit rounds
  // (solve() off the previous pass's moments), each re-projected and
  // accepted only if the block error drops — the refit minimises a
  // continuous objective and can lose after 565 quantisation. Equal flat
  // codes encode the colour itself: index 0 (opaque in either mode).
  var indices = 0u;
  if (c0 != c1) {
    var cur = moments(&pixels, c0, c1);
    for (var it: u32 = 0u; it < select(2u, 0u, flat); it = it + 1u) {
      let cand = solve(cur, c0, c1, lim_lo, lim_hi);
      if (cand.x == c0 && cand.y == c1) { break; }
      let nxt = moments(&pixels, cand.x, cand.y);
      if (nxt.err >= cur.err) { break; }
      c0 = cand.x;
      c1 = cand.y;
      cur = nxt;
    }
    indices = cur.indices;
  }

  let out = block_index * 2u;
  dst[out]      = c0 | (c1 << 16u);
  dst[out + 1u] = indices;
}
`,Vd=`// bc1 encoder — f16 variant (requires the shader-f16 feature).
//
// BC1 quantises endpoints to RGB565 anyway, so nothing here needs f32
// precision except the refit sums (see moments()). Same algorithm as the
// f32 fallback in bc1.wgsl:
//
//   1. NEAR-FLAT blocks (every channel within 3 levels) take a solid colour
//      at the block mean: per channel the endpoint pair whose ⅔/⅓
//      interpolant lands nearest (solid_pair — the stb_dxt single-colour
//      idea). Direct 565 quantisation is up to 4 levels off on R/B there,
//      and a line fit has nothing to fit. +0.05..3.9 dB on content with
//      flat regions (displacement/AO maps, UI, the normal card).
//   2. Otherwise a principal-axis endpoint seed (covariance power
//      iteration; inset bbox on degenerate blocks), inset by ~half a 565
//      cell (stb_dxt heuristic), quantised to 565 in 4-colour mode (c0 > c1).
//   3. Projection passes: every pixel's level is the rounded projection
//      onto the decoded-endpoint line (the 4 palette entries are colinear
//      and evenly spaced, so that IS the nearest entry), packed as indices
//      on the fly, with the block error and projection MOMENTS accumulated.
//   4. Up to TWO least-squares refit rounds solved from those moments
//      (solve()), each re-projected and accepted only if the block error
//      drops. The moments replace the full normal-equation sums a refit
//      used to accumulate per pixel (the refit rounds were ~60% of the
//      kernel): −10..15% GPU on non-flat content at equal quality.
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc1.wgsl otherwise.
enable f16;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
alias h = f16;
alias h3 = vec3<f16>;
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

// Packed in float (r·2048 + g·32 + b, exact), then ONE conversion (−2% GPU
// over three u32() conversions).
fn to565(c: h3) -> u32 {
  let q = clamp(floor(c * h3(31.0, 63.0, 31.0) + h(0.5)), h3(0.0), h3(31.0, 63.0, 31.0));
  return bitcast<u32>(dot(vec3<f32>(q), vec3<f32>(2048.0, 32.0, 1.0)) + MAGIC) ^ MAGIC_BITS;
}

// Decode a 565 endpoint to [0,1]: (x*527+23)>>6 (6-bit: 259/33) —
// round-to-nearest scaling, matching bc1_ref.ts / bc1.wgsl and typical
// hardware decoders. Exact in u32 integer math (f16 could not evaluate the
// products exactly).
fn from565(c: u32) -> h3 {
  let r = (c >> 11u) & 31u;
  let g = (c >> 5u) & 63u;
  let b = c & 31u;
  let r8 = (r * 527u + 23u) >> 6u;
  let g8 = (g * 259u + 33u) >> 6u;
  let b8 = (b * 527u + 23u) >> 6u;
  return h3(vec3<f32>(vec3<u32>(r8, g8, b8))) * h(1.0 / 255.0);
}

// Force 4-colour mode: c0 > c1 strictly.
fn order565(a: u32, b: u32) -> vec2<u32> {
  var c0 = a; var c1 = b;
  if (c0 == c1) {
    if (c1 > 0u) { c1 = c1 - 1u; } else { c0 = c0 + 1u; }
  } else if (c0 < c1) {
    let t = c0; c0 = c1; c1 = t;
  }
  return vec2<u32>(c0, c1);
}

// Projection MOMENTS against the decoded endpoints of (c0, c1): levels
// L = 0..3 along p0→p1 (the rounded projection — the palette is colinear
// and evenly spaced, so that IS the nearest entry), their BC1 indices, and
// ΣL, ΣL² (exact small integers), Σu, ΣL·u (u = v − p0, f32: the f16 block
// mean is off by up to ~½ level — its running sum reaches ~8, where f16's
// ulp is a whole level — which skews the closed-form solve by several
// levels) — plus the block's exact squared error against this palette.
// Level → BC1 index: 0→0 (c0), 1→2, 2→3, 3→1 (c1); packed LUT
// (0x78 >> 2L) & 3, with 2L read out of the float by the MAGIC trick (a
// u32(L) conversion per texel cost ~5% GPU).
struct Moments { sL: f32, sLL: f32, sU: vec3<f32>, sLu: vec3<f32>, indices: u32, err: f32 };
struct MomAcc { sL: f16, sLL: f16, err: f16, sU: vec3<f32>, sLu: vec3<f32>, indices: u32 };
fn project(a: ptr<function, MomAcc>, v: h3, p0: h3, dir: h3, inv: f16, k: u32) {
  let u = v - p0;
  let L = clamp(floor(dot(u, dir) * inv + h(0.5)), h(0.0), h(3.0));
  (*a).sL = (*a).sL + L;
  (*a).sLL = (*a).sLL + L * L;
  let uf = vec3<f32>(u);
  (*a).sU = (*a).sU + uf;
  (*a).sLu = (*a).sLu + f32(L) * uf;
  (*a).indices = (*a).indices | (((0x78u >> (bitcast<u32>(f32(L) * 2.0 + MAGIC) & 7u)) & 3u) << (k * 2u));
  let e = u - L * h(1.0 / 3.0) * dir;
  (*a).err = (*a).err + dot(e, e);
}
// Unrolled over constant texel indices: a pix[k] loop kept the array in
// indexable memory (−3.5% GPU unrolled; the f16/f32 sums then reassociate
// differently, moving ~0.5% of blocks by ±0.001 dB).
fn moments(pix: ptr<function, array<h3, 16>>, c0: u32, c1: u32) -> Moments {
  let p0 = from565(c0);
  let dir = from565(c1) - p0;
  let inv = h(3.0) / dot(dir, dir);
  var a = MomAcc(h(0.0), h(0.0), h(0.0), vec3<f32>(0.0), vec3<f32>(0.0), 0u);
  project(&a, (*pix)[0], p0, dir, inv, 0u);
  project(&a, (*pix)[1], p0, dir, inv, 1u);
  project(&a, (*pix)[2], p0, dir, inv, 2u);
  project(&a, (*pix)[3], p0, dir, inv, 3u);
  project(&a, (*pix)[4], p0, dir, inv, 4u);
  project(&a, (*pix)[5], p0, dir, inv, 5u);
  project(&a, (*pix)[6], p0, dir, inv, 6u);
  project(&a, (*pix)[7], p0, dir, inv, 7u);
  project(&a, (*pix)[8], p0, dir, inv, 8u);
  project(&a, (*pix)[9], p0, dir, inv, 9u);
  project(&a, (*pix)[10], p0, dir, inv, 10u);
  project(&a, (*pix)[11], p0, dir, inv, 11u);
  project(&a, (*pix)[12], p0, dir, inv, 12u);
  project(&a, (*pix)[13], p0, dir, inv, 13u);
  project(&a, (*pix)[14], p0, dir, inv, 14u);
  project(&a, (*pix)[15], p0, dir, inv, 15u);
  var out: Moments;
  out.sU = a.sU;
  out.sLu = a.sLu;
  out.indices = a.indices;
  out.err = f32(a.err);
  out.sL = f32(a.sL);
  out.sLL = f32(a.sLL);
  return out;
}

// One least-squares refit from moments: every normal-equation sum is an
// O(1) function of them (b = L/3, a = 1 − b)
//   sBB = ΣL²/9   sAB = ΣL/3 − ΣL²/9   sAA = 16 − 2ΣL/3 + ΣL²/9
//   Σb·u = ΣL·u/3   Σa·u = Σu − Σb·u
// solved in f32 for endpoints relative to p0, clamped to [lim_lo, lim_hi]
// (the block bbox, except exactly-gray blocks — see the load pass: on
// multi-cluster blocks the unconstrained solve extrapolates outside the
// block's colours and the clamp would bend the hue), re-quantised and
// ordered for 4-colour mode. Returns (c0, c1) unchanged when every pixel
// sits on ONE level — then 16·ΣL² == (ΣL)² exactly and the system is
// singular.
fn solve(m: Moments, c0: u32, c1: u32, lim_lo: h3, lim_hi: h3) -> vec2<u32> {
  if (16.0 * m.sLL == m.sL * m.sL) { return vec2<u32>(c0, c1); }
  let sBB = m.sLL * (1.0 / 9.0);
  let sAB = m.sL * (1.0 / 3.0) - sBB;
  let sAA = 16.0 - m.sL * (2.0 / 3.0) + sBB;
  let det = sAA * sBB - sAB * sAB;
  let p0 = vec3<f32>(from565(c0));
  let sBu = m.sLu * (1.0 / 3.0);
  let sAu = m.sU - sBu;
  let e0 = clamp(p0 + (sBB * sAu - sAB * sBu) / det, vec3<f32>(lim_lo), vec3<f32>(lim_hi));
  let e1 = clamp(p0 + (sAA * sBu - sAB * sAu) / det, vec3<f32>(lim_lo), vec3<f32>(lim_hi));
  return order565(to565(h3(e0)), to565(h3(e1)));
}

// Solid-colour channel code: the pair (a, b) of \`bits\`-bit codes whose ⅔/⅓
// interpolant (2·dec(a) + dec(b))/3 — palette index 2 — lands nearest v
// (8-bit units). With a == b it's a plain endpoint; straddling pairs reach
// the ~2.7-level sub-steps between codes that direct quantisation (steps of
// ~8 levels at 5 bits) cannot.
fn solid_pair(v: f32, bits: u32) -> vec2<u32> {
  let maxc = (1u << bits) - 1u;
  let q = min(u32(v * f32(maxc) / 255.0), maxc - 1u);
  var x: f32; var y: f32;
  if (bits == 5u) {
    x = f32((q * 527u + 23u) >> 6u);
    y = f32(((q + 1u) * 527u + 23u) >> 6u);
  } else {
    x = f32((q * 259u + 33u) >> 6u);
    y = f32(((q + 1u) * 259u + 33u) >> 6u);
  }
  var best = vec2<u32>(q, q);
  var be = abs(x - v);
  let c1 = (2.0 * x + y) / 3.0;
  if (abs(c1 - v) < be) { be = abs(c1 - v); best = vec2<u32>(q, q + 1u); }
  let c2 = (x + 2.0 * y) / 3.0;
  if (abs(c2 - v) < be) { be = abs(c2 - v); best = vec2<u32>(q + 1u, q); }
  if (abs(y - v) < be) { best = vec2<u32>(q + 1u, q + 1u); }
  return best;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pix: array<h3, 16>;
  var mn = h3(1.0);
  var mxv = h3(0.0);
  var mean = h3(0.0);
  var gd = h(0.0);
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = min(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), mx);
    let px = h3(textureLoad(src_tex, p, 0).rgb);
    pix[i] = px; mn = min(mn, px); mxv = max(mxv, px);
    mean = mean + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  mean = mean * h(1.0 / 16.0);
  // Exactly-gray blocks free the refit from the bbox clamp below: a gray
  // block has no hue to bend (the clamp's whole purpose), and on smooth
  // gradients the LSQ optimum often lies OUTSIDE the data range — endpoints
  // spread wider than the block so the 1/3-2/3 interpolants land on the
  // values. Same rationale as the BC5 scalar channels (+0.32 dB there).
  let gray = gd == h(0.0);
  let lim_lo = select(mn, h3(0.0), gray);
  let lim_hi = select(mxv, h3(1.0), gray);

  // NEAR-FLAT blocks (every channel within 3 levels) take a solid colour
  // at the block mean: per channel the endpoint pair whose ⅔/⅓ interpolant
  // lands nearest (see solid_pair). A line fit has nothing to fit there,
  // and direct 565 quantisation is up to 4 levels off on R/B. They share
  // the index pass below (pixels ±1 level off the mean may sit closer to
  // an endpoint than to the interpolant) and skip the PCA seed and refits.
  let span = mxv - mn;
  let flat = max(max(span.x, span.y), span.z) <= h(3.0 / 255.0);
  var c0: u32;
  var c1: u32;
  if (flat) {
    let m8 = vec3<f32>(mean) * 255.0;
    let pr = solid_pair(m8.x, 5u);
    let pg = solid_pair(m8.y, 6u);
    let pb = solid_pair(m8.z, 5u);
    let s0 = (pr.x << 11u) | (pg.x << 5u) | pb.x;
    let s1 = (pr.y << 11u) | (pg.y << 5u) | pb.y;
    // c0 > c1 keeps 4-colour mode (index 2 = ⅔·c0 + ⅓·c1; swapped, the
    // same colour is index 3). Equal codes encode the colour itself.
    c0 = max(s0, s1);
    c1 = min(s0, s1);
  } else {
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration, seeded with the bbox diagonal). The bbox diagonal is
    // sign-blind: on anti-correlated channels (normal maps, hue edges) it
    // points across the data instead of along it, the projection indices
    // come out garbage, and the LSQ refit — which fits endpoints GIVEN
    // those indices — can't recover. Deviations are pre-scaled ×16 so
    // covariance entries for shallow blocks stay in f16's normal range
    // (span ~1/255 → d² ≈ 1e-3) while full-range sums stay ≤4096; the
    // iteration renormalises by the max component (a plain length() of the
    // matvec output could overflow f16), so only the direction survives.
    var seed_hi: h3;
    var seed_lo: h3;
    var c0v = h3(0.0);
    var c1v = h3(0.0);
    var c2v = h3(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k] - mean) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
    }
    var axis = mxv - mn;
    var axis_ok = true;
    for (var it: u32 = 0u; it < 4u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      // Inset along the axis by ~half a 565 cell (stb_dxt heuristic,
      // matching the degenerate-case bbox inset below).
      let pad = (t_max - t_min) * h(1.0 / 16.0);
      seed_hi = clamp(mean + (t_max - pad) * axis, h3(0.0), h3(1.0));
      seed_lo = clamp(mean + (t_min + pad) * axis, h3(0.0), h3(1.0));
    } else {
      // Degenerate block: inset bbox seed.
      let inset = (mxv - mn) * h(1.0 / 16.0);
      seed_hi = clamp(mxv - inset, h3(0.0), h3(1.0));
      seed_lo = clamp(mn + inset, h3(0.0), h3(1.0));
    }
    let seed = order565(to565(seed_hi), to565(seed_lo));
    c0 = seed.x;
    c1 = seed.y;
  }

  // Projection pass on the seed, then up to two refit rounds (solve() off
  // the previous pass's moments), each re-projected and accepted only if
  // the block error drops — the refit minimises a continuous objective and
  // can lose after 565 quantisation. Flat blocks keep their solid pair
  // (equal codes: the colour itself, index 0 — opaque in either mode).
  var indices = 0u;
  if (c0 != c1) {
    var cur = moments(&pix, c0, c1);
    for (var it: u32 = 0u; it < select(2u, 0u, flat); it = it + 1u) {
      let cand = solve(cur, c0, c1, lim_lo, lim_hi);
      if (cand.x == c0 && cand.y == c1) { break; }
      let nxt = moments(&pix, cand.x, cand.y);
      if (nxt.err >= cur.err) { break; }
      c0 = cand.x;
      c1 = cand.y;
      cur = nxt;
    }
    indices = cur.indices;
  }

  let o = bi * 2u;
  dst[o] = c0 | (c1 << 16u);
  dst[o + 1u] = indices;
}
`,Hd=class extends zd{static requiredFeature=Dd.BC;static textureFormats=[$.BC1,$.BC1_SRGB];get label(){return`bc1`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return Bd}wgslSourceFastF16(){return Vd}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc1-rgba-unorm-srgb`:`bc1-rgba-unorm`}},Ud=`// BC4 (RGTC1) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block of the source's R channel into
// an 8-byte BC4 block written as 2 x u32 into the destination storage
// buffer. This is the f32 fallback; bc4_fast_f16.wgsl is the same algorithm
// and is preferred when the device reports shader-f16.
//
// BC4 block (8 bytes):
//   byte 0     : red0 (8-bit endpoint)
//   byte 1     : red1 (8-bit endpoint)
//   bytes 2..7 : 16 × 3-bit indices, LSB-first, pixel 0 at bit 0
//
// We always produce the 6-interpolation mode (red0 > red1). The algorithm is
// the single-channel half of bc5.wgsl — a BC4 block is byte-identical to the
// R half of the BC5 block for the same texels (see bc5_fast_f16.wgsl for the
// full notes):
//   • seed at the extremes (spans ≤ 7: a lossless 7-wide window); pass-1
//     levels come from that range inset by ~5.5/256 of the span and
//     accumulate MOMENTS (ΣL, ΣL², Σd, ΣL·d with d = v − r0);
//   • refit = the least-squares line through those levels straight off the
//     moments (den = 16ΣL² − (ΣL)² = 0 keeps the seed);
//   • pass 2 derives the levels once, against the refit endpoints, then an
//     offset round shifts both endpoints by the rounded mean residual;
//   • the 16 texel reads are 4 textureGather fetches through a clamp-to-edge
//     sampler, byte-identical to per-texel loads;
//   • 3-bit levels pack as Σ L·8^k in f32 (exact below 2^24), then one SWAR
//     level → BC4 index map (0→0, 7→1, L→L+1) per 24-bit word.
// Values are kept in the [0,255] f32 domain throughout.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order (w=(0,0) z=(1,0) x=(0,1)
  // y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2)). Interior blocks read via 4
  // gathers normalised by the PHYSICAL (padded) texture size; blocks
  // straddling the source edge of a non-multiple-of-4 image fall back to
  // per-texel loads clamped to the last real texel.
  var v: array<vec4<f32>, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    v[0] = textureGather(0, src_tex, smp, cc) * 255.0;
    v[1] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    v[2] = textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    v[3] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    v[0] = load_quad(base + vec2<i32>(0, 0), mx) * 255.0;
    v[1] = load_quad(base + vec2<i32>(2, 0), mx) * 255.0;
    v[2] = load_quad(base + vec2<i32>(0, 2), mx) * 255.0;
    v[3] = load_quad(base + vec2<i32>(2, 2), mx) * 255.0;
  }
  let mn = min(min(v[0], v[1]), min(v[2], v[3]));
  let mxv = max(max(v[0], v[1]), max(v[2], v[3]));
  let vmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let vmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));

  // Seed endpoints at the extremes (round-to-nearest, the same rule the CPU
  // reference uses); spans ≤ 7 (incl. flat blocks) seed a 7-wide window
  // instead — lossless, and the refit keeps it.
  let vhi = clamp(floor(vmax + 0.5), 0.0, 255.0);
  let vlo = clamp(floor(vmin + 0.5), 0.0, 255.0);
  let small = vhi - vlo <= 7.0;
  let r1f = select(vlo, min(vlo, 248.0), small);
  let r0f = select(vhi, r1f + 7.0, small);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span:
  // scale ×7.3125/7, offset ½ − 0.15625 (exact dyadic constants).
  let scale = 7.3125 / (r1f - r0f);

  // Pass 1 — MOMENTS only. t = d·scale ∈ [0,7.3125] (the seed covers the
  // data), L = floor(t + 11/32) ∈ [0,7], no clamp.
  var sL = 0.0; var sLL = 0.0; var sd = 0.0; var sLd = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = v[q] - r0f;
    let L = floor(d * scale + 0.34375);
    sL = sL + dot(L, vec4<f32>(1.0));
    sLL = sLL + dot(L, L);
    sd = sd + dot(d, vec4<f32>(1.0));
    sLd = sLd + dot(L, d);
  }

  // Refit: least-squares line v ≈ r0 + α + β·L through the pass-1 levels;
  // den = 0 ⟺ every pixel on one level — keep the seed then. Endpoints
  // clamp to [0,255], NOT the block's value range.
  let den = 16.0 * sLL - sL * sL;
  let beta = (16.0 * sLd - sL * sd) / den;
  let e0 = r0f + (sd - beta * sL) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, 0.0, 255.0) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, 0.0, 255.0) + 0.5);
  let acc = (den > 0.0) & (q0f > q1f);
  let n0f = select(r0f, q0f, acc);
  let n1f = select(r1f, q1f, acc);

  // Pass 2 — levels against the refit endpoints, packed as Σ L·8^k
  // (A = pixels 0..7, B = pixels 8..15), plus ΣL for the offset round.
  let sc2 = 7.0 / (n1f - n0f);
  var pk = vec2<f32>(0.0);
  var sL2 = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let L = clamp(floor((v[q] - n0f) * sc2 + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let p = dot(L, w);
    pk = pk + vec2<f32>(select(p, 0.0, hi), select(0.0, p, hi));
    sL2 = sL2 + dot(L, vec4<f32>(1.0));
  }

  // Offset round: shift both endpoints by the rounded mean residual of the
  // shipped levels (never worse on those indices, under any decoder).
  let res = sd + 16.0 * (r0f - n0f) - (n1f - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -n1f, 255.0 - n0f);
  let m0 = fu(n0f + sh);
  let m1 = fu(n1f + sh);
  let iA = lvl_to_idx(u32(pk.x));
  let iB = lvl_to_idx(u32(pk.y));

  // BC4 block = 2 endpoint bytes + 48 index bits = 2 u32s.
  let o = bi * 2u;
  dst[o] = m0 | (m1 << 8u) | (iA << 16u);
  dst[o + 1u] = (iA >> 16u) | (iB << 8u);
}
`,Wd=`// bc4 "fast" encoder — f16 variant (requires the shader-f16 feature).
// One BC4 (RGTC1) block per 4×4 tile, from the source's R channel: the
// single-channel half of bc5_fast_f16.wgsl — same seed, same refit, same
// offset round, so a BC4 block is byte-identical to the R half of the BC5
// block for the same texels. See that file for the full notes and
// measurements; in short:
//
//   • The 8-entry palette in 6-interpolation mode is colinear and evenly
//     spaced from r0 to r1, so the nearest entry is the rounded projection
//     of v onto the r0→r1 axis.
//   • Math runs in the exact-integer [0,255] f16 domain.
//   • The 16 texel reads are 4 textureGather fetches for interior blocks;
//     blocks straddling the source edge of a non-multiple-of-4 image use
//     clamped per-texel loads (the upload pads the texture with zeros).
//   • SEED: endpoints at the extremes, pass-1 levels assigned against that
//     range inset by ~5.5/256 of the span (scale ×7.3125/7, offset 11/32).
//     Spans ≤ 7 (incl. flat blocks) seed a 7-wide window instead, whose
//     levels land on every integer the block holds: lossless.
//   • Pass 1 accumulates the moments ΣL, ΣL², Σd, ΣL·d (d = v − r0); the
//     refit is the least-squares line through those levels, accepted
//     whenever it stays in 6-interpolation mode.
//   • Pass 2 derives the shipped levels against the refit endpoints, then
//     an offset round shifts both endpoints by the rounded mean residual.
//   • 3-bit indices are packed as float (Σ L·8^k, exact below 2^24) and
//     mapped level → BC4 index with SWAR bit tricks.
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc4.wgsl otherwise.
enable f16;
alias h = f16;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order: component w=(0,0)
  // z=(1,0) x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2). ×255 then f16
  // lands every value on an exact integer.
  var v: array<h4, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    v[0] = h4(textureGather(0, src_tex, smp, cc) * 255.0);
    v[1] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    v[2] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    v[3] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    v[0] = h4(load_quad(base + vec2<i32>(0, 0), mx) * 255.0);
    v[1] = h4(load_quad(base + vec2<i32>(2, 0), mx) * 255.0);
    v[2] = h4(load_quad(base + vec2<i32>(0, 2), mx) * 255.0);
    v[3] = h4(load_quad(base + vec2<i32>(2, 2), mx) * 255.0);
  }
  let mn = min(min(v[0], v[1]), min(v[2], v[3]));
  let mxv = max(max(v[0], v[1]), max(v[2], v[3]));
  let vmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let vmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));

  // Seed endpoints at the exact extremes; spans ≤ 7 (incl. flat blocks)
  // seed a 7-wide window instead — lossless, and the refit keeps it.
  let small = vmax - vmin <= h(7.0);
  let r1 = fu(f32(select(vmin, min(vmin, h(248.0)), small)));
  let r0 = select(fu(f32(vmax)), r1 + 7u, small);

  let r0h = h(f32(r0));
  let dirf = f32(r1) - f32(r0);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span.
  let scale = h(7.3125 / dirf);

  // Pass 1 — t = d·scale ∈ [0,7.3125] by construction (seed covers the
  // data), so L = floor(t + 11/32) ∈ [0,7] needs no clamp.
  var sL = h(0.0); var sLL = h(0.0); var sd = 0.0; var sLd = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = v[q] - r0h;
    let L = floor(d * scale + h(0.34375));
    sL = sL + dot(L, h4(1.0)); sLL = sLL + dot(L, L);
    sd = sd + f32(dot(d, h4(1.0)));
    sLd = sLd + dot(vec4<f32>(L), vec4<f32>(d));
  }

  // Refit in f32: least-squares line v ≈ r0 + α + β·L through the pass-1
  // levels. den = 0 ⟺ every pixel on one level — keep the seed then.
  let sLf = f32(sL);
  let den = 16.0 * f32(sLL) - sLf * sLf;
  let beta = (16.0 * sLd - sLf * sd) / den;
  let e0 = f32(r0) + (sd - beta * sLf) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, 0.0, 255.0) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, 0.0, 255.0) + 0.5);
  let acc = (den > 0.0) & (q0f > q1f);
  let n0 = select(r0, fu(q0f), acc);
  let n1 = select(r1, fu(q1f), acc);

  // Pass 2 — levels against the FINAL endpoints, accumulated as 3-bit
  // fields in f32 (Σ L·8^k ≤ 2^24 − 1, exact): A = pixels 0..7, B = 8..15.
  let n0h = h(f32(n0));
  let sc2 = h(7.0 / (f32(n1) - f32(n0)));
  var pk = vec2<f32>(0.0);
  var sLq = h(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let L = clamp(floor((v[q] - n0h) * sc2 + h(0.5)), h4(0.0), h4(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let p = dot(vec4<f32>(L), w);
    pk = pk + vec2<f32>(select(p, 0.0, hi), select(0.0, p, hi));
    sLq = sLq + dot(L, h4(1.0));
  }
  // Offset round: shift both endpoints by the rounded mean residual.
  let n0f = f32(n0);
  let res = sd + 16.0 * (f32(r0) - n0f) - (f32(n1) - n0f) * f32(sLq) * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -f32(n1), 255.0 - n0f);
  let m0 = fu(n0f + sh);
  let m1 = fu(f32(n1) + sh);
  let iA = lvl_to_idx(u32(pk.x));
  let iB = lvl_to_idx(u32(pk.y));

  // BC4 block = 2 endpoint bytes + 48 index bits = 2 u32s.
  let o = bi * 2u;
  dst[o] = m0 | (m1 << 8u) | (iA << 16u);
  dst[o + 1u] = (iA >> 16u) | (iB << 8u);
}
`,Gd=class extends zd{static requiredFeature=Dd.BC;static textureFormats=[$.BC4];get label(){return`bc4`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return Ud}wgslSourceFastF16(){return Wd}gpuTextureFormat(){return`bc4-r-unorm`}},Kd=`// BC5 (RGTC2) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into a 16-byte BC5 block
// written as 4 x u32 into the destination storage buffer. This is the f32
// fallback; bc5_fast_f16.wgsl is the same algorithm and is preferred when
// the device reports shader-f16.
//
// BC5 = two BC4 blocks concatenated:
//   block bytes  0..7  : BC4 of R channel (normal.x for tangent-space normals)
//   block bytes  8..15 : BC4 of G channel (normal.y)
//
// Each BC4 half-block (8 bytes):
//   byte 0     : red0 (8-bit endpoint)
//   byte 1     : red1 (8-bit endpoint)
//   bytes 2..7 : 16 × 3-bit indices, LSB-first, pixel 0 at bit 0
//
// We always produce the 6-interpolation mode (red0 > red1). See \`bc4_ref.ts\`
// for the reference this encoder is validated against.
//
// Same algorithm as bc5_fast_f16.wgsl (see that file for the full notes):
//   • both channels processed in the same fused passes, texels held as
//     quad-major vec4s per channel (the gather layout);
//   • seed at the per-channel extremes (spans ≤ 7: a lossless 7-wide
//     window); pass-1 levels come from that range inset by ~5.5/256 of the
//     span and accumulate MOMENTS (ΣL, ΣL², Σd, ΣL·d with d = v − r0) — the
//     seed covers the data, so pass 1 needs no clamp;
//   • refit = the least-squares line through those levels straight off the
//     moments (den = 16ΣL² − (ΣL)² = 0 keeps the seed), both channels as
//     branch-free vec2 lanes;
//   • pass 2 derives the levels ONCE, against the refit endpoints — full
//     reprojection quality — then an offset round shifts both endpoints by
//     the rounded mean residual of those levels (never worse on them);
//   • the 16 texel reads are 8 textureGather fetches (4 quads × R,G)
//     through a clamp-to-edge sampler, byte-identical to per-texel loads;
//   • 3-bit levels pack as Σ L·8^k in f32 (exact below 2^24), then one
//     SWAR level → BC4 index map (0→0, 7→1, L→L+1) per 24-bit word.
// Values are kept in the [0,255] f32 domain throughout.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu2(x: vec2<f32>) -> vec2<u32> {
  return bitcast<vec2<u32>>(x + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}

// Edge blocks: one quad's R and G from four clamped texel loads, in gather
// order (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
struct QuadRG {
  r: vec4<f32>,
  g: vec4<f32>,
};
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> QuadRG {
  let cx = textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0);
  let cy = textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0);
  let cz = textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0);
  let cw = textureLoad(src_tex, min(qo, mx), 0);
  return QuadRG(vec4<f32>(cx.r, cy.r, cz.r, cw.r), vec4<f32>(cx.g, cy.g, cz.g, cw.g));
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R and G as quad-major vec4s in gather order (w=(0,0) z=(1,0)
  // x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2)). Interior blocks read
  // via 8 gathers normalised by the PHYSICAL (padded) texture size; blocks
  // straddling the source edge of a non-multiple-of-4 image fall back to
  // per-texel loads clamped to the last real texel (the padding strip is
  // zero-initialised — see bc5_fast_f16.wgsl).
  var vr: array<vec4<f32>, 4>;
  var vg: array<vec4<f32>, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    // Unrolled: runtime-indexed vr[q]/vg[q] writes cost ~1% GPU.
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    vr[0] = textureGather(0, src_tex, smp, cc) * 255.0;
    vg[0] = textureGather(1, src_tex, smp, cc) * 255.0;
    vr[1] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    vg[1] = textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    vr[2] = textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    vg[2] = textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    vr[3] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
    vg[3] = textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let l0 = load_quad(base + vec2<i32>(0, 0), mx);
    let l1 = load_quad(base + vec2<i32>(2, 0), mx);
    let l2 = load_quad(base + vec2<i32>(0, 2), mx);
    let l3 = load_quad(base + vec2<i32>(2, 2), mx);
    vr[0] = l0.r * 255.0;
    vg[0] = l0.g * 255.0;
    vr[1] = l1.r * 255.0;
    vg[1] = l1.g * 255.0;
    vr[2] = l2.r * 255.0;
    vg[2] = l2.g * 255.0;
    vr[3] = l3.r * 255.0;
    vg[3] = l3.g * 255.0;
  }
  let mnr = min(min(vr[0], vr[1]), min(vr[2], vr[3]));
  let mxr = max(max(vr[0], vr[1]), max(vr[2], vr[3]));
  let mng = min(min(vg[0], vg[1]), min(vg[2], vg[3]));
  let mxg = max(max(vg[0], vg[1]), max(vg[2], vg[3]));
  let vmin = vec2<f32>(min(min(mnr.x, mnr.y), min(mnr.z, mnr.w)), min(min(mng.x, mng.y), min(mng.z, mng.w)));
  let vmax = vec2<f32>(max(max(mxr.x, mxr.y), max(mxr.z, mxr.w)), max(max(mxg.x, mxg.y), max(mxg.z, mxg.w)));

  // Seed endpoints at the per-channel extremes (round-to-nearest, the same
  // rule the CPU reference uses); spans ≤ 7 (incl. flat blocks) seed a
  // 7-wide window instead, whose levels land on every integer the block
  // holds — lossless, and the refit keeps it.
  let vhi = clamp(floor(vmax + 0.5), vec2<f32>(0.0), vec2<f32>(255.0));
  let vlo = clamp(floor(vmin + 0.5), vec2<f32>(0.0), vec2<f32>(255.0));
  let small = vhi - vlo <= vec2<f32>(7.0);
  let r1f = select(vlo, min(vlo, vec2<f32>(248.0)), small);
  let r0f = select(vhi, r1f + 7.0, small);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span
  // on both ends: scale ×7.3125/7, offset ½ − 0.15625 (exact dyadic
  // constants, so the WebGL port folds them identically).
  let scale = vec2<f32>(7.3125) / (r1f - r0f);

  // Pass 1, both channels — MOMENTS only. t = d·scale ∈ [0,7.3125] (the seed
  // covers the data), L = floor(t + 11/32) ∈ [0,7], no clamp.
  var sL = vec2<f32>(0.0); var sLL = vec2<f32>(0.0);
  var sd = vec2<f32>(0.0); var sLd = vec2<f32>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let dr = vr[q] - r0f.x;
    let dg = vg[q] - r0f.y;
    let Lr = floor(dr * scale.x + 0.34375);
    let Lg = floor(dg * scale.y + 0.34375);
    sL = sL + vec2<f32>(dot(Lr, vec4<f32>(1.0)), dot(Lg, vec4<f32>(1.0)));
    sLL = sLL + vec2<f32>(dot(Lr, Lr), dot(Lg, Lg));
    sd = sd + vec2<f32>(dot(dr, vec4<f32>(1.0)), dot(dg, vec4<f32>(1.0)));
    sLd = sLd + vec2<f32>(dot(Lr, dr), dot(Lg, dg));
  }

  // Refit: least-squares line v ≈ r0 + α + β·L through the pass-1 levels,
  // straight off the moments; den = 0 ⟺ every pixel on one level — keep
  // the seed then. Endpoints clamp to [0,255], NOT the block's value
  // range: for a scalar channel, endpoints beyond the data range are often
  // genuinely optimal and there is no colour axis to bend.
  let den = 16.0 * sLL - sL * sL;
  let beta = (16.0 * sLd - sL * sd) / den;
  let e0 = r0f + (sd - beta * sL) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let acc = (den > vec2<f32>(0.0)) & (q0f > q1f);
  let n0f = select(r0f, q0f, acc);
  let n1f = select(r1f, q1f, acc);

  // Pass 2, both channels — levels against the refit endpoints, packed as
  // Σ L·8^k (A = pixels 0..7, B = pixels 8..15), plus ΣL for the offset
  // round.
  let sc2 = vec2<f32>(7.0) / (n1f - n0f);
  var pk = vec4<f32>(0.0); // (Ax, Bx, Ay, By)
  var sL2 = vec2<f32>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let Lr = clamp(floor((vr[q] - n0f.x) * sc2.x + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let Lg = clamp(floor((vg[q] - n0f.y) * sc2.y + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let pr = dot(Lr, w);
    let pg = dot(Lg, w);
    pk = pk + vec4<f32>(select(pr, 0.0, hi), select(0.0, pr, hi), select(pg, 0.0, hi), select(0.0, pg, hi));
    sL2 = sL2 + vec2<f32>(dot(Lr, vec4<f32>(1.0)), dot(Lg, vec4<f32>(1.0)));
  }

  // Offset round: shift both endpoints by the rounded mean residual of the
  // shipped levels (a whole-level shift moves every palette entry equally,
  // so the error on these indices can only drop, under any decoder).
  let res = sd + 16.0 * (r0f - n0f) - (n1f - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -n1f, vec2<f32>(255.0) - n0f);
  let m0 = fu2(n0f + sh);
  let m1 = fu2(n1f + sh);
  let iAx = lvl_to_idx(u32(pk.x));
  let iBx = lvl_to_idx(u32(pk.y));
  let iAy = lvl_to_idx(u32(pk.z));
  let iBy = lvl_to_idx(u32(pk.w));

  // BC5 block = R half (bytes 0..7) || G half (bytes 8..15) = 4 u32s.
  let o = bi * 4u;
  dst[o] = m0.x | (m1.x << 8u) | (iAx << 16u);
  dst[o + 1u] = (iAx >> 16u) | (iBx << 8u);
  dst[o + 2u] = m0.y | (m1.y << 8u) | (iAy << 16u);
  dst[o + 3u] = (iAy >> 16u) | (iBy << 8u);
}
`,qd=`// bc5 "fast" encoder — f16 variant (requires the shader-f16 feature).
// Two BC4 halves (R and G) — same output family as bc5.wgsl, tuned for
// throughput:
//
//   • The 8-entry palette in 6-interpolation mode is COLINEAR and EVENLY
//     spaced from r0 to r1 (levels 0..7 in palette order 0,2,3,4,5,6,7,1),
//     so the nearest entry is the rounded projection of v onto the r0→r1
//     axis — O(1) per pixel instead of an 8-entry distance search.
//   • Math runs in the exact-integer [0,255] f16 domain: endpoints and pixel
//     values are whole numbers ≤ 255 (exact in f16), so the only rounding is
//     the single 1/(r1−r0) division.
//   • BOTH channels ride the same fused passes — each loop computes
//     projections and moments for R and G at once instead of two scalar
//     encode_bc4 calls.
//   • The 16 texel reads are 8 textureGather fetches (4 quads × R,G) for
//     interior blocks — byte-identical output to per-texel loads, −3.6%
//     GPU on 4096² (/ab, 2026-07). Blocks straddling the source edge of a
//     non-multiple-of-4 image use clamped per-texel loads instead: the
//     upload pads the texture with ZEROS, so a normalised-coordinate
//     gather there would read padding (or mis-scale against the padded
//     size) instead of replicating the last real texel.
//   • SEED: endpoints at the per-channel extremes, but pass-1 levels are
//     assigned against that range INSET by ~5.5/256 of the span on both
//     ends (level scale ×7.3125/7, offset ½ − 0.15625 = 11/32 — exact dyadic
//     constants so every backend folds them identically), so each extreme level
//     gathers the pixels NEAR the extremes instead of only the extreme
//     pixel itself — the refit then lands much closer to the optimum
//     (an exhaustive search over all endpoint pairs showed the plain
//     bbox seed leaving 0.7–6 dB on the table). Swept 0..20/256; 5.5 wins
//     under both the /7 spec decode and Apple's hardware decode (below),
//     and per-block adaptive insets (variance, extreme gaps) all lost.
//     Spans ≤ 7 (incl. flat blocks) seed a 7-wide window instead, whose
//     levels land on every integer the block holds: lossless.
//   • Pass 1 accumulates MOMENTS ΣL, ΣL², Σd, ΣL·d per channel (d = v − r0,
//     exact integers). ΣL ≤ 112 and ΣL² ≤ 784 are exact f16 integers; ΣL·d
//     (≤ 28560) and Σd accumulate in f32 so they stay exact too. The seed
//     covers the data, so t ∈ [0,7.3125] and L = floor(t + 11/32) ∈ [0,7] needs
//     no clamp.
//   • REFIT = the least-squares line v ≈ r0 + α + β·L through those levels,
//     straight off the moments: β = (16ΣLd − ΣL·Σd)/(16ΣL² − (ΣL)²), α =
//     (Σd − βΣL)/16 — ~12 ops per channel. den = 0 ⟺ every pixel on one
//     level (exact integer test) keeps the seed. Accepted whenever it stays
//     in 6-interp mode: on the inset partition, pricing it against the seed
//     (the previous E(δ) closed form) changed nothing, and dropping that
//     pricing is what pays for the offset round below.
//   • Pass 2 derives the shipped levels ONCE, against the refit endpoints —
//     full reprojection quality — as a LOOP over quads (the unrolled form
//     with all eight level vectors live measured ~6% slower once ΣL was
//     added).
//   • OFFSET ROUND: both endpoints shift by round(mean residual) of the
//     shipped levels (Σv is exact from pass 1, so only ΣL is new). A
//     whole-level shift moves every palette entry equally, so the error on
//     these indices can only drop, under ANY decoder's weights. Buys half
//     of a full second refit round (+0.05 dB) for ~1/4 of its cost; the
//     full round (ΣL², ΣL·v in pass 2 + a second solve) measured +0.1 dB
//     more but +18% GPU at 1K — rejected.
//   • Apple GPUs (M3 measured) decode BC4/BC5 with BC7-style 6-bit weights
//     (0,9,18,27,37,46,55,64)/64, not exact sevenths — up to ±0.0067·span
//     off the spec palette. The encoder targets the spec (/7) palette;
//     /eval's hardware-decoded PSNR sits ~0.07 dB under the CPU-decoded one.
//   • Texels live as quad-major vec4<f16> per channel (the gather layout),
//     so min/max reduce as vectors and both passes run 4-wide; edge blocks
//     load into the same layout.
//   • 3-bit indices are packed as FLOAT: each group of 8 pixels'
//     levels accumulates as Σ L·8^k in f32 (≤ 2^24 − 1, exact) — one fma
//     per texel — and the level → BC4 index map (0→0, 7→1, L→L+1) is
//     applied to the whole 24-bit word with SWAR bit tricks.
//   The moment/float-packing structure measured −22% GPU vs the kernel
//   before it (rg8 source; 2K/4K normal maps sit at the read floor on rgba8
//   either way) — the 1K case is ALU-bound, not read-bound (/eval 2026-09).
//   The inset seed + regression refit + offset round then lowered MSE by
//   3.8–9% on every real texture (normals 3.8–6.4%, displacement 9–60%,
//   hardware decode) at equal GPU time (/eval 2026-09-24).
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc5.wgsl otherwise.
enable f16;
alias h = f16;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu2(x: vec2<f32>) -> vec2<u32> {
  return bitcast<vec2<u32>>(x + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}

// Edge blocks: one quad's R and G from four clamped texel loads, in gather
// order (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
struct QuadRG {
  r: vec4<f32>,
  g: vec4<f32>,
};
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> QuadRG {
  let cx = textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0);
  let cy = textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0);
  let cz = textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0);
  let cw = textureLoad(src_tex, min(qo, mx), 0);
  return QuadRG(vec4<f32>(cx.r, cy.r, cz.r, cw.r), vec4<f32>(cx.g, cy.g, cz.g, cw.g));
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R and G as quad-major vec4s in gather order: component
  // w=(0,0) z=(1,0) x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2).
  // INTERIOR blocks — every block when the source is a multiple of 4, so
  // the branch is wavefront-uniform on benchmark-shaped content — read via
  // 8 gathers; the gather point (base+quad+1) normalised by the PHYSICAL
  // (padded) texture size sits exactly between the quad's texel centers,
  // and interior quads never touch the zero-initialised padding strip.
  // Blocks straddling the source edge of a non-multiple-of-4 image fall
  // back to per-texel loads clamped to the last real texel (gather cannot
  // replicate an edge texel mid-quad). ×255 then f16 lands every value on
  // an exact integer.
  var vr: array<h4, 4>;
  var vg: array<h4, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    // Unrolled: runtime-indexed vr[q]/vg[q] writes cost ~1% GPU.
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    vr[0] = h4(textureGather(0, src_tex, smp, cc) * 255.0);
    vg[0] = h4(textureGather(1, src_tex, smp, cc) * 255.0);
    vr[1] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    vg[1] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    vr[2] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    vg[2] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    vr[3] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
    vg[3] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let l0 = load_quad(base + vec2<i32>(0, 0), mx);
    let l1 = load_quad(base + vec2<i32>(2, 0), mx);
    let l2 = load_quad(base + vec2<i32>(0, 2), mx);
    let l3 = load_quad(base + vec2<i32>(2, 2), mx);
    vr[0] = h4(l0.r * 255.0);
    vg[0] = h4(l0.g * 255.0);
    vr[1] = h4(l1.r * 255.0);
    vg[1] = h4(l1.g * 255.0);
    vr[2] = h4(l2.r * 255.0);
    vg[2] = h4(l2.g * 255.0);
    vr[3] = h4(l3.r * 255.0);
    vg[3] = h4(l3.g * 255.0);
  }
  let mnr = min(min(vr[0], vr[1]), min(vr[2], vr[3]));
  let mxr = max(max(vr[0], vr[1]), max(vr[2], vr[3]));
  let mng = min(min(vg[0], vg[1]), min(vg[2], vg[3]));
  let mxg = max(max(vg[0], vg[1]), max(vg[2], vg[3]));
  let vmin = vec2<h>(min(min(mnr.x, mnr.y), min(mnr.z, mnr.w)), min(min(mng.x, mng.y), min(mng.z, mng.w)));
  let vmax = vec2<h>(max(max(mxr.x, mxr.y), max(mxr.z, mxr.w)), max(max(mxg.x, mxg.y), max(mxg.z, mxg.w)));

  // Seed endpoints at the exact per-channel extremes; spans ≤ 7 (incl.
  // flat blocks) seed a 7-wide window instead, whose levels land on every
  // integer the block holds — lossless, and the refit keeps it.
  let small = vmax - vmin <= vec2<h>(7.0);
  let r1 = fu2(vec2<f32>(select(vmin, min(vmin, vec2<h>(248.0)), small)));
  let r0 = select(fu2(vec2<f32>(vmax)), r1 + 7u, small);

  let r0h = vec2<h>(vec2<f32>(r0));
  let dirf = vec2<f32>(r1) - vec2<f32>(r0);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span
  // on both ends (see header).
  let scale = vec2<h>(vec2<f32>(7.3125) / dirf);

  // Pass 1 — t = d·scale ∈ [0,7.3125] by construction (seed covers the
  // data), so L = floor(t + 11/32) ∈ [0,7] needs no clamp.
  var sLr = h(0.0); var sLLr = h(0.0); var sdr = 0.0; var sLdr = 0.0;
  var sLg = h(0.0); var sLLg = h(0.0); var sdg = 0.0; var sLdg = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let dr = vr[q] - r0h.x;
    let dg = vg[q] - r0h.y;
    let Lr = floor(dr * scale.x + h(0.34375));
    let Lg = floor(dg * scale.y + h(0.34375));
    sLr = sLr + dot(Lr, h4(1.0)); sLLr = sLLr + dot(Lr, Lr);
    sLg = sLg + dot(Lg, h4(1.0)); sLLg = sLLg + dot(Lg, Lg);
    sdr = sdr + f32(dot(dr, h4(1.0)));
    sdg = sdg + f32(dot(dg, h4(1.0)));
    sLdr = sLdr + dot(vec4<f32>(Lr), vec4<f32>(dr));
    sLdg = sLdg + dot(vec4<f32>(Lg), vec4<f32>(dg));
  }

  // Per-block refit in f32: least-squares line v ≈ r0 + α + β·L through
  // the pass-1 levels, straight off the (exact-integer) moments. den = 0
  // ⟺ every pixel on one level (rank-deficient) — keep the seed then.
  let sLf = vec2<f32>(f32(sLr), f32(sLg));
  let sLLf = vec2<f32>(f32(sLLr), f32(sLLg));
  let sdf = vec2<f32>(sdr, sdg);
  let den = 16.0 * sLLf - sLf * sLf;
  let beta = (16.0 * vec2<f32>(sLdr, sLdg) - sLf * sdf) / den;
  let e0 = vec2<f32>(r0) + (sdf - beta * sLf) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let acc = (den > vec2<f32>(0.0)) & (q0f > q1f);
  let n0 = select(r0, fu2(q0f), acc);
  let n1 = select(r1, fu2(q1f), acc);

  // Pass 2 — levels against the FINAL endpoints (rejected channels
  // re-derive their seed assignment), accumulated as 3-bit fields in f32
  // (Σ L·8^k ≤ 2^24 − 1, exact): iA = pixels 0..7, iB = pixels 8..15.
  let n0h = vec2<h>(vec2<f32>(n0));
  let sc2 = vec2<h>(vec2<f32>(7.0) / (vec2<f32>(n1) - vec2<f32>(n0)));
  var pk = vec4<f32>(0.0);   // (Ax, Bx, Ay, By) level words
  var sLq = vec2<h>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let Lr = clamp(floor((vr[q] - n0h.x) * sc2.x + h(0.5)), h4(0.0), h4(7.0));
    let Lg = clamp(floor((vg[q] - n0h.y) * sc2.y + h(0.5)), h4(0.0), h4(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let pr = dot(vec4<f32>(Lr), w);
    let pg = dot(vec4<f32>(Lg), w);
    pk = pk + vec4<f32>(select(pr, 0.0, hi), select(0.0, pr, hi), select(pg, 0.0, hi), select(0.0, pg, hi));
    sLq = sLq + vec2<h>(dot(Lr, h4(1.0)), dot(Lg, h4(1.0)));
  }
  let n0f = vec2<f32>(n0);
  let sL2 = vec2<f32>(sLq);
  let res = sdf + 16.0 * (vec2<f32>(r0) - n0f) - (vec2<f32>(n1) - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -vec2<f32>(n1), vec2<f32>(255.0) - n0f);
  let m0 = fu2(n0f + sh);
  let m1 = fu2(vec2<f32>(n1) + sh);
  let iAx = lvl_to_idx(u32(pk.x));
  let iBx = lvl_to_idx(u32(pk.y));
  let iAy = lvl_to_idx(u32(pk.z));
  let iBy = lvl_to_idx(u32(pk.w));

  // BC5 block = R half (bytes 0..7) || G half (bytes 8..15) = 4 u32s.
  let o = bi * 4u;
  dst[o] = m0.x | (m1.x << 8u) | (iAx << 16u);
  dst[o + 1u] = (iAx >> 16u) | (iBx << 8u);
  dst[o + 2u] = m0.y | (m1.y << 8u) | (iAy << 16u);
  dst[o + 3u] = (iAy >> 16u) | (iBy << 8u);
}
`,Jd=class extends zd{static requiredFeature=Dd.BC;static textureFormats=[$.BC5];get label(){return`bc5`}get bytesPerBlock(){return 16}get supportsSrgb(){return!1}get srcTextureFormat(){return`rg8unorm`}wgslSource(){return Kd}wgslSourceFastF16(){return qd}gpuTextureFormat(){return`bc5-rg-unorm`}},Yd=`// BC7 (BPTC) compute shader encoder — modes 6 and 4.
//
// One invocation per 4×4 block. Emits 16 bytes = 4 u32s into the storage
// buffer at \`dst[block_index * 4 .. + 3]\`. This is the f32 fallback;
// bc7_fast_f16.wgsl is the same algorithm (see its header for the design,
// the mode-decision model and the measurements) and is preferred when the
// device reports shader-f16. This module works in the 8-bit integer domain
// (texels rounded to 0..255), so covariance-scaled constants are the f16
// module's × 65025/256.
//
// ALGORITHM: per block, the covariance picks mode 6 (one RGBA line, 16
// levels) or mode 4 (one channel split off into its own scalar plane, the
// other three on a line; 2-bit + 3-bit index sets) by comparing the
// variance each explains net of quantisation; the principal axis comes
// from a power iteration seeded with the largest-variance column. Both
// modes then share ONE extents pass whose stored projections become the
// indices, one endpoint quantiser (7-bit + p / 5-bit) and an anchor rule
// applied before indexing. Gray + opaque blocks take an integer 1-D tail:
// lossless for spans ≤ 15 with odd endpoints (alpha exactly 255),
// alpha-aware scalar LSQ refit above.
//
// MODE 6 LAYOUT (LSB-first, bit 0 = byte 0's bit 0)
//   bits 0..6    mode field      (0b0000001 — only bit 6 is 1)
//   bits 7..13   R0 (7-bit)   bits 14..20 R1   bits 21..27 G0   bits 28..34 G1
//   bits 35..41  B0   bits 42..48 B1   bits 49..55 A0   bits 56..62 A1
//   bit  63      P0   bit 64 P1
//   bits 65..67  pixel 0 index (3 bits; anchor, MSB implicit 0)
//   bits 68..71  pixel 1 index (4 bits) ... bits 124..127 pixel 15 index
//
// Effective 8-bit endpoint channel = (7_bit_value << 1) | p_bit.
// Palette[i] = ((64 − W4[i]) × e0_8 + W4[i] × e1_8 + 32) >> 6, integer.
//
// MODE 4 LAYOUT: see bc7_fast_f16.wgsl (decode reference in bc7_ref.ts).
//
// The block is assembled with straight-line constant shifts — a generic
// write_bits() helper's dynamic word indexing keeps the output array out of
// registers.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert): the gray path's per-texel ones cost ~5% on gray maps.
// (The colour path's endpoint conversions measured faster left as u32().)
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fbits(x: f32, mask: u32) -> u32 {
  return bitcast<u32>(x + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Mode-4 endpoint-precision charge (8-bit² covariance units; see the f16
// module's header — 0.15 there).
const N4: f32 = 38.1;

// Nibble-slot compaction for the mode-4 index fields (see bc7_fast_f16.wgsl).
fn compact2(x: u32) -> u32 {
  var y = (x | (x >> 2u)) & 0x0F0F0F0Fu;
  y = (y | (y >> 4u)) & 0x00FF00FFu;
  return (y | (y >> 8u)) & 0x0000FFFFu;
}
fn compact3(x: u32) -> u32 {
  var y = (x & 0x07070707u) | ((x >> 1u) & 0x38383838u);
  y = (y & 0x003F003Fu) | ((y >> 2u) & 0x0FC00FC0u);
  return (y & 0x00000FFFu) | ((y >> 4u) & 0x00FFF000u);
}

// ------------------------------- Entry --------------------------------- //

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let block_index = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load 16 RGBA pixels (8-bit integer domain), the per-channel bbox and
  // the gray test.
  var pixels: array<vec4<f32>, 16>;
  var lo = vec4<f32>(255.0);
  var hi = vec4<f32>(0.0);
  var gd = 0.0;
  let xs = min(vec4<i32>(base.x) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.x));
  let ys = min(vec4<i32>(base.y) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.y));
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let px = clamp(floor(textureLoad(src_tex, vec2<i32>(xs[i & 3u], ys[i >> 2u]), 0) * 255.0 + 0.5), vec4<f32>(0.0), vec4<f32>(255.0));
    pixels[i] = px;
    lo = min(lo, px);
    hi = max(hi, px);
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }

  // Gray + opaque blocks: 1-D, own tail (see bc7_fast_f16.wgsl) — lossless
  // for spans ≤ 15 with odd endpoints (alpha exactly 255), closed-form
  // scalar LSQ refit with alpha-aware p-bit pricing above that.
  if (lo.w == 255.0 && gd == 0.0) {
    let vmin = lo.x;
    let vmax = hi.x;
    var e0 = vmin;
    var e1 = vmax;
    if (vmax - vmin <= 15.0) {
      if (fract(e0 * 0.5) == 0.0 && e0 > 0.0 && e1 - e0 < 15.0) { e0 = e0 - 1.0; }
      if (fract(e1 * 0.5) == 0.0 && e1 < 255.0 && e1 - e0 < 15.0) { e1 = e1 + 1.0; }
    } else {
      let k1 = 15.0 / (vmax - vmin);
      let k0 = 0.5 - vmin * k1;
      var sL = 0.0;
      var sLL = 0.0;
      var sv = 0.0;
      var sLv = 0.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = pixels[k].x;
        let L = floor(v * k1 + k0);
        sL = sL + L;
        sLL = sLL + L * L;
        sv = sv + v;
        sLv = sLv + L * v;
      }
      let C = sLL * (1.0 / 225.0);
      let B = sL * (1.0 / 15.0) - C;
      let A = 16.0 - sL * (2.0 / 15.0) + C;
      let Y = sLv * (1.0 / 15.0);
      let X = sv - Y;
      let det = A * C - B * B;
      if (det > 1e-3) {
        let s0 = clamp((C * X - B * Y) / det, 0.0, 255.0);
        let s1 = clamp((A * Y - B * X) / det, 0.0, 255.0);
        // price(e0, e1, p0, p1) up to the block constant: RGB ×3 + alpha.
        let ps0 = vmin - 2.0 * floor(vmin * 0.5);
        let ps1 = vmax - 2.0 * floor(vmax * 0.5);
        var best = 3.0 * (A * vmin * vmin + 2.0 * B * vmin * vmax + C * vmax * vmax - 2.0 * (X * vmin + Y * vmax))
          + A * (1.0 - ps0) + 2.0 * B * (1.0 - ps0) * (1.0 - ps1) + C * (1.0 - ps1);
        for (var pc: u32 = 0u; pc < 4u; pc = pc + 1u) {
          let p0 = f32(pc & 1u);
          let p1 = f32(pc >> 1u);
          let c0 = 2.0 * clamp(floor((s0 - p0) * 0.5 + 0.5), 0.0, 127.0) + p0;
          let c1 = 2.0 * clamp(floor((s1 - p1) * 0.5 + 0.5), 0.0, 127.0) + p1;
          let pr = 3.0 * (A * c0 * c0 + 2.0 * B * c0 * c1 + C * c1 * c1 - 2.0 * (X * c0 + Y * c1))
            + A * (1.0 - p0) + 2.0 * B * (1.0 - p0) * (1.0 - p1) + C * (1.0 - p1);
          if (pr < best) {
            best = pr;
            e0 = c0;
            e1 = c1;
          }
        }
      }
    }
    var glo = 0u;
    var ghi = 0u;
    if (e1 != e0) {
      let k1 = 15.0 / (e1 - e0);
      let k0 = 0.5 - e0 * k1;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let sg = clamp(floor(pixels[k].x * k1 + k0), 0.0, 15.0);
        glo = glo | (fbits(sg, 15u) << (k * 4u));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let sg = clamp(floor(pixels[k].x * k1 + k0), 0.0, 15.0);
        ghi = ghi | (fbits(sg, 15u) << ((k - 8u) * 4u));
      }
    }
    var u0 = fu(e0);
    var u1 = fu(e1);
    if ((glo & 0x8u) != 0u) {
      let t = u0; u0 = u1; u1 = t;
      glo = ~glo; ghi = ~ghi;
    }
    let q0 = u0 >> 1u;
    let q1 = u1 >> 1u;
    let og = block_index * 4u;
    dst[og] = 0x40u | (q0 << 7u) | (q1 << 14u) | (q0 << 21u) | (q1 << 28u);
    dst[og + 1u] = (q1 >> 4u) | (q0 << 3u) | (q1 << 10u) | (127u << 17u) | (127u << 24u) | ((u0 & 1u) << 31u);
    dst[og + 2u] = (u1 & 1u) | ((glo & 0x7u) << 1u) | (glo & 0xFFFFFFF0u);
    dst[og + 3u] = ghi;
    return;
  }

  // Covariance (10 symmetric products) over d = px − p0, stored back into
  // pixels: every later pass works block-relative.
  let p0v = pixels[0];
  pixels[0] = vec4<f32>(0.0);
  var sd = vec4<f32>(0.0);
  var cx = vec4<f32>(0.0);
  var cy = vec3<f32>(0.0);
  var cz = vec2<f32>(0.0);
  var cw = 0.0;
  for (var i: u32 = 1u; i < 16u; i = i + 1u) {
    let d = pixels[i] - p0v;
    pixels[i] = d;
    sd = sd + d;
    cx = cx + d.x * d;
    cy = cy + d.y * d.yzw;
    cz = cz + d.z * d.zw;
    cw = cw + d.w * d.w;
  }
  let md = sd * (1.0 / 16.0);
  let sd4 = sd * 0.25;
  cx = cx - sd4.x * sd4;
  cy = cy - sd4.y * sd4.yzw;
  cz = cz - sd4.z * sd4.zw;
  cw = cw - sd4.w * sd4.w;
  let diag = vec4<f32>(cx.x, cy.x, cz.x, cw);
  let trace = diag.x + diag.y + diag.z + diag.w;

  // Mode decision + fit axis (see bc7_fast_f16.wgsl). Flat blocks keep
  // axis 0: every index 0, both endpoints at the mean.
  var use4 = false;
  var idx1 = false;
  var ch = 0u;
  var cmask = vec4<f32>(1.0);
  var axisF = vec4<f32>(0.0);
  if (trace > 0.254) {
    let s = 1.0 / trace;
    let m0 = cx * s;
    let m1 = vec4<f32>(cx.y, cy) * s;
    let m2 = vec4<f32>(cx.z, cy.y, cz) * s;
    let m3 = vec4<f32>(cx.w, cy.z, cz.y, cw) * s;
    var axis = m0;
    var dm = diag.x;
    if (diag.y > dm) { axis = m1; dm = diag.y; }
    if (diag.z > dm) { axis = m2; dm = diag.z; }
    if (diag.w > dm) { axis = m3; }
    axis = axis * inverseSqrt(dot(axis, axis));
    axis = vec4<f32>(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    axis = vec4<f32>(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    let a4 = max(dot(axis, axis), 1e-12);
    axis = axis * inverseSqrt(a4);
    let lamn = sqrt(sqrt(a4));
    let lam = lamn * trace;

    // λ3 for all four scalar-channel candidates at once (lane c).
    let a2 = axis * axis;
    var nn = vec4<f32>(0.0);
    { let wr = lamn * axis.x - axis * m0; nn = nn + wr * wr * vec4<f32>(0.0, 1.0, 1.0, 1.0); }
    { let wr = lamn * axis.y - axis * m1; nn = nn + wr * wr * vec4<f32>(1.0, 0.0, 1.0, 1.0); }
    { let wr = lamn * axis.z - axis * m2; nn = nn + wr * wr * vec4<f32>(1.0, 1.0, 0.0, 1.0); }
    { let wr = lamn * axis.w - axis * m3; nn = nn + wr * wr * vec4<f32>(1.0, 1.0, 1.0, 0.0); }
    var l3v = sqrt(nn / max(vec4<f32>(1.0) - a2, vec4<f32>(1e-3))) * trace;
    let d1 = max(max(diag.x, diag.y), max(diag.z, diag.w));
    let oh1 = diag == vec4<f32>(d1);
    let dr = select(diag, vec4<f32>(-1.0), oh1);
    let d2 = max(max(dr.x, dr.y), max(dr.z, dr.w));
    l3v = clamp(l3v, select(vec4<f32>(d1), vec4<f32>(d2), oh1), vec4<f32>(trace) - diag);

    let sb = max(l3v, diag) * (48.0 / 49.0) + min(l3v, diag) * (8.0 / 9.0);
    let smax = max(max(sb.x, sb.y), max(sb.z, sb.w));
    use4 = smax - N4 > lam * (224.0 / 225.0);
    if (sb.y == smax) { ch = 1u; }
    if (sb.z == smax) { ch = 2u; }
    if (sb.w == smax) { ch = 3u; }
    let ohc = select(vec4<f32>(0.0), vec4<f32>(1.0), vec4<u32>(ch) == vec4<u32>(0u, 1u, 2u, 3u));
    idx1 = dot(l3v - diag, ohc) > 0.0;

    let col = select(select(select(m0, m1, ch == 1u), m2, ch == 2u), m3, ch == 3u);
    cmask = select(vec4<f32>(1.0), vec4<f32>(1.0) - ohc, use4);
    var v = select(axis, (lamn * axis - dot(axis, ohc) * col) * cmask + (hi - lo) * cmask * (1e-3 / 255.0), use4);
    v = v * inverseSqrt(max(dot(v, v), 1e-12));
    v = vec4<f32>(dot(m0, v), dot(m1, v), dot(m2, v), dot(m3, v)) * cmask;
    let vv = dot(v, v);
    axisF = select(vec4<f32>(0.0), v * inverseSqrt(max(vv, 1e-12)), vv > 1e-6);
  }

  // Mode-4 scalar plane: 6-bit codes at the channel's exact extremes, index
  // map v = ⌊d·ks + os⌋. chs = 0 leaves ks = 0 for mode 6.
  let chs = vec4<f32>(1.0) - cmask;
  let Ls = select(7.0, 3.0, idx1);
  var A0 = u32(floor(dot(lo, chs) * (63.0 / 255.0) + 0.5));
  var A1 = u32(floor(dot(hi, chs) * (63.0 / 255.0) + 0.5));
  var ks = vec4<f32>(0.0);
  var os = 0.0;
  {
    let d0a = f32((A0 << 2u) | (A0 >> 4u));
    let d1a = f32((A1 << 2u) | (A1 >> 4u));
    let aspan = d1a - d0a;
    if (aspan > 0.0) {
      let sca = Ls / aspan;
      ks = chs * sca;
      os = (dot(p0v, chs) - d0a) * sca + 0.5;
    }
    // Anchor rule up front: pixel 0 (the d-space origin) indexes at ⌊os⌋.
    if (floor(os) >= (Ls + 1.0) * 0.5) {
      let t = A0; A0 = A1; A1 = t;
      ks = -ks;
      os = Ls + 1.0 - os;
    }
  }

  // ONE extents pass along the fit axis: projections kept for the colour
  // indices, scalar-plane indices ride along as float nibble fields.
  var tv: array<f32, 16>;
  var t_min = 1e30;
  var t_max = -1e30;
  var ga = 0.0;
  var gb = 0.0;
  var gc = 0.0;
  var w3 = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let t = dot(pixels[k], axisF);
    tv[k] = t;
    t_min = min(t_min, t);
    t_max = max(t_max, t);
    var v = clamp(floor(dot(pixels[k], ks) + os), 0.0, Ls);
    if (k == 0u) { v = min(v, floor(Ls * 0.5)); }
    if (k < 6u) { ga = ga + v * w3; } else if (k < 12u) { gb = gb + v * w3; } else { gc = gc + v * w3; }
    w3 = select(w3 * 16.0, 1.0, k == 5u || k == 11u);
  }
  let tm = dot(md, axisF);
  let mean = p0v + md;
  let seed_lo = clamp(mean + (t_min - tm) * axisF, vec4<f32>(0.0), vec4<f32>(255.0));
  let seed_hi = clamp(mean + (t_max - tm) * axisF, vec4<f32>(0.0), vec4<f32>(255.0));

  // Endpoint codes, one quantiser for both modes: mode 6 = 7-bit + p-bit
  // (per endpoint, by quantisation error), mode 4 colour = 5-bit.
  let sc = select(0.5, 31.0 / 255.0, use4);
  let cmax = select(127.0, 31.0, use4);
  let y0 = seed_lo * sc;
  let y1 = seed_hi * sc;
  let r0 = min(floor(y0 + 0.5), vec4<f32>(cmax));
  let r1 = min(floor(y1 + 0.5), vec4<f32>(cmax));
  let f0 = min(floor(y0), vec4<f32>(cmax));
  let f1 = min(floor(y1), vec4<f32>(cmax));
  let e0r = r0 - y0;
  let e0f = f0 + 0.5 - y0;
  let e1r = r1 - y1;
  let e1f = f1 + 0.5 - y1;
  let pp0 = !use4 && dot(e0f, e0f) < dot(e0r, e0r);
  let pp1 = !use4 && dot(e1f, e1f) < dot(e1r, e1r);
  let g0 = select(r0, f0, pp0);
  let g1 = select(r1, f1, pp1);
  var q0c = vec4<u32>(g0);
  var q1c = vec4<u32>(g1);
  var P0 = u32(pp0);
  var P1 = u32(pp1);
  // Decoded 8-bit endpoints: mode 6 2q + p, mode 4 q << 3 | q >> 2.
  let d0 = select(g0 * 2.0 + f32(P0), g0 * 8.0 + floor(g0 * 0.25), use4);
  let d1 = select(g1 * 2.0 + f32(P1), g1 * 8.0 + floor(g1 * 0.25), use4);
  let Lc = select(15.0, select(3.0, 7.0, idx1), use4);

  let tau0 = dot(d0 - p0v, axisF);
  let tau1 = dot(d1 - p0v, axisF);
  let span = tau1 - tau0;
  var kc = 0.0;
  var oc = 0.0;
  if (abs(span) > 0.25) {
    kc = Lc / span;
    oc = 0.5 - tau0 * kc;
  }
  // Anchor rule up front (pixel 0 projects to t = 0, index ⌊oc⌋).
  if (min(floor(oc), Lc) >= (Lc + 1.0) * 0.5) {
    let tq = q0c; q0c = q1c; q1c = tq;
    let tp = P0; P0 = P1; P1 = tp;
    oc = 0.5 + tau1 * kc;
    kc = -kc;
  }
  var fa = 0.0;
  var fb = 0.0;
  var fc = 0.0;
  var w = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    var sg = clamp(floor(tv[k] * kc + oc), 0.0, Lc);
    if (k == 0u) { sg = min(sg, floor(Lc * 0.5)); }
    if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
    w = select(w * 16.0, 1.0, k == 5u || k == 11u);
  }
  let ub = u32(fb);
  let ilo = u32(fa) | (ub << 24u);
  let ihi = (ub >> 8u) | (u32(fc) << 16u);

  let o = block_index * 4u;
  if (!use4) {
    dst[o] = 0x40u | (q0c.x << 7u) | (q1c.x << 14u) | (q0c.y << 21u) | (q1c.y << 28u);
    dst[o + 1u] = (q1c.y >> 4u) | (q0c.z << 3u) | (q1c.z << 10u) | (q0c.w << 17u) | (q1c.w << 24u) | (P0 << 31u);
    dst[o + 2u] = P1 | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[o + 3u] = ihi;
  } else {
    let vb = u32(gb);
    let slo = u32(ga) | (vb << 24u);
    let shi = (vb >> 8u) | (u32(gc) << 16u);
    let c2 = compact2(select(ilo, slo, idx1)) | (compact2(select(ihi, shi, idx1)) << 16u);
    let iA = compact3(select(slo, ilo, idx1));
    let iB = compact3(select(shi, ihi, idx1));
    let R0 = select(q0c.x, q0c.w, ch == 0u);
    let G0 = select(q0c.y, q0c.w, ch == 1u);
    let B0 = select(q0c.z, q0c.w, ch == 2u);
    let R1 = select(q1c.x, q1c.w, ch == 0u);
    let G1 = select(q1c.y, q1c.w, ch == 1u);
    let B1 = select(q1c.z, q1c.w, ch == 2u);
    let rot = (ch + 1u) & 3u;
    let field2 = (c2 & 1u) | ((c2 >> 2u) << 1u);
    let f_lo = (iA & 3u) | ((iA >> 3u) << 2u) | (iB << 23u);
    let f_hi = iB >> 9u;
    dst[o] = 0x10u | (rot << 5u) | (u32(idx1) << 7u) | (R0 << 8u) | (R1 << 13u) | (G0 << 18u) | (G1 << 23u) | (B0 << 28u);
    dst[o + 1u] = (B0 >> 4u) | (B1 << 1u) | (A0 << 6u) | (A1 << 12u) | ((field2 & 0x3FFFu) << 18u);
    dst[o + 2u] = (field2 >> 14u) | (f_lo << 17u);
    dst[o + 3u] = (f_lo >> 15u) | (f_hi << 17u);
  }
}
`,Xd=`// bc7 encoder — f16 variant (requires the shader-f16 feature). The host
// selects this module when the device reports shader-f16, falling back to
// bc7.wgsl (the same algorithm in f32) otherwise.
//
// TWO BC7 MODES, chosen per block from the covariance and then encoded ONCE
// by the same per-pixel code:
//   • mode 6: one RGBA line, 16 levels, 7-bit + p-bit endpoints — the best
//     single-subset mode when the block's colours lie near one line.
//   • mode 4: "rotation": one channel (ch) becomes its own scalar plane with
//     6-bit endpoints at its exact extremes, the other three share a 5-bit
//     line; a 2-bit and a 3-bit index set, the 3-bit set going to whichever
//     plane carries more variance (idxMode). Decorrelated channels — normal
//     maps, channel-packed atlases, noisy chroma in photos, independent
//     alpha — are exactly where any single 4-D line fails.
//   Measured on the /eval corpus vs the mode-6-only encoder (hardware
//   decode, RGBA PSNR): rock colour +1.1..+2.2 dB, normal maps +2.4..+4.5,
//   packed atlases +0.1..+4.4, proc/cutout/alpha test images +2.6..+7.8;
//   gray maps unchanged (own tail below), wood colour ±0.03. MSE −33%
//   geomean over all 41 images. An exhaustive oracle (every mode-6/4/5
//   candidate encoded, exact error, best kept) sits only 0.1–0.9 dB higher.
//
// MODE DECISION (per block, no pixel pass): score = variance a candidate
// explains net of its quantisation, in the ×256 covariance units below:
//   mode 6:  λ·(1 − 1/225)                     (λ = principal eigenvalue)
//   mode 4:  (48/49)·max(λ3, σ²ch) + (8/9)·min(λ3, σ²ch) − N4
// with σ²ch the scalar channel's variance, λ3 the principal eigenvalue of
// the other three channels, N4 a flat charge for mode 4's coarser endpoint
// codes (tuned: 0.1 over-picks mode 4 on smooth wood, 0.3 under-picks it on
// normal maps). λ3 for all four candidate channels comes from ONE
// closed-form power step: with Ma = λa, M·a_m = λa − a_c·col_c for the axis
// restricted to the plane (a_m), and |M·a_m| / |a_m| bounds λ3 from below;
// the plane's largest variance is a second lower bound that takes over for
// the channel dominating the axis (a_m ≈ 0 there). Exact per-plane power
// iterations measured within 0.05 dB of this at +60% GPU. (A per-block
// per-candidate noise model from the actual 5/6-bit rounding errors of the
// bbox corners was within ±0.05 dB of the flat N4 — not worth its ALU.)
//
// PERFORMANCE DESIGN — both modes run the SAME instructions wherever
// possible, because content that benefits from mode 4 mixes it with mode 6
// in nearly every SIMD group (5–10% scattered coverage poisons most warps;
// the previous gated/opt-in mode 4 paid 1.4–1.5× for exactly that):
//   • Covariance over d = (px − pixel0)·16, stored back into the pixel
//     array (block-relative, so f16 sums don't cancel), 10 symmetric
//     products per pixel instead of 16.
//   • Power iteration on C/trace seeded with the largest-variance column
//     (a free step) and ONE step pair; λ = |M²a|^½ comes out of the pair's
//     normalisation. (The old bbox seed needed 8 iterations; a single step
//     loses 0.1–0.2 dB.) One further masked step refines the fit axis: mode
//     4 from its closed-form plane vector, mode 6 on its own axis.
//   • ONE extents pass along the fit axis keeps every pixel's projection t;
//     the indices come straight from those (decoded endpoints' positions
//     along the axis set the level scale — the off-axis part of endpoint
//     quantisation enters only at second order; exact projection onto the
//     quantised line measured ≤0.05 dB better). The same pass computes the
//     mode-4 scalar-plane indices (zero weights for mode 6).
//   • One quantiser for both endpoint formats (7-bit + p / 5-bit).
//   • The anchor rule is applied BEFORE indexing: pixel 0 is the d-space
//     origin, so its index is ⌊offset⌋ and a flip just mirrors the map — no
//     post-hoc index inversion in either packing path.
//   • Indices accumulate as float nibble fields (≤ 2^24, exact) for both
//     modes; mode 4 squeezes its nibbles into 2/3-bit fields at pack time.
//   Net: GPU time ×0.98 geomean vs the mode-6-only kernel over the corpus
//   (1K colour/normal textures ≤ +3%, 2K/4K ≈ par, low-mode-4 content
//   faster). All in f16 ([0,1] domain) except the float index fields.
//
//   • GRAY + opaque blocks (every texel R == G == B, A == 1) are a 1-D
//     problem and take their own tail in the integer domain (no power
//     iteration, no extents pass, no covariance — −34% GPU on roughness/
//     AO/displacement content vs the generic path):
//       – span ≤ 15: LOSSLESS. With integer endpoints ≤ 15 apart, mode 6's
//         rounded palette covers every integer between them and
//         round(15·(v − e0)/d) selects it (exhaustively verified, either
//         tie rounding). Even endpoints step outward while the span stays
//         ≤ 15 so both p-bits are 1 and alpha decodes to exactly 255 —
//         free for RGB (alpha = 254 + p is otherwise wrong on up to half
//         the texels, which capped RGBA PSNR at ~51 dB on smooth maps).
//       – span > 15: closed-form scalar LSQ refit off BC5-style moments
//         (ΣL, ΣL², Σv, ΣL·v of the seed levels), with all four p-bit
//         combinations priced INCLUDING the alpha term, accept-if-better.
//
// HISTORY: a MODE 1 (2-subset) candidate bought ~+1.3 dB on multi-modal
// content for up to ~3× the pass (2026-07, dropped). Mode 4 then shipped as
// an opt-in behind a pipeline constant with a variance-ratio gate and
// separate per-mode passes (+2..3 dB where used, 1.4–1.5× GPU from warp
// divergence); it is replaced by this always-on design. Mode 5 was priced
// by the oracle: +0.0–0.3 dB on real textures — not worth a third packing.
// The CPU reference decoder handles modes 1, 4 and 6 (bc7_ref.ts).
//
// MODE 6 BIT LAYOUT (LSB-first): see bc7.wgsl. Summary:
//   w0: mode(7 bits, 0x40) R0 R1 G0 G1[3:0]
//   w1: G1[6:4] B0 B1 A0 A1 P0
//   w2: P1, pixel0 index (3 bits), pixels 1..7 (4 bits each)
//   w3: pixels 8..15 (4 bits each)
// MODE 4 BIT LAYOUT (LSB-first): mode 0b00001, rotation @5 (channel swapped
// with alpha), idxMode @7 (0 = colour → 2-bit set, scalar → 3-bit set),
// colour endpoints 6×5 bits @8, alpha endpoints 2×6 @38, 31-bit 2-bit index
// field @50 (pixel 0 anchored to 1 bit), 47-bit 3-bit index field @81
// (pixel 0 anchored to 2 bits). Validated bit-exact against hardware
// bc7-rgba-unorm sampling; decode reference in bc7_ref.ts.
enable f16;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
alias h = f16;
alias h4 = vec4<f16>;

// Mode-4 endpoint-precision charge (×256 covariance units; see header).
const N4: f16 = 0.15;

// Nibble-slot compaction for the mode-4 index fields: both index streams are
// accumulated 4 bits per pixel like mode 6's, then squeezed here.
// compact2: eight 2-bit values in nibbles → 16 bits; compact3: eight 3-bit
// values in nibbles → 24 bits.
fn compact2(x: u32) -> u32 {
  var y = (x | (x >> 2u)) & 0x0F0F0F0Fu;
  y = (y | (y >> 4u)) & 0x00FF00FFu;
  return (y | (y >> 8u)) & 0x0000FFFFu;
}
fn compact3(x: u32) -> u32 {
  var y = (x & 0x07070707u) | ((x >> 1u) & 0x38383838u);
  y = (y & 0x003F003Fu) | ((y >> 2u) & 0x0FC00FC0u);
  return (y & 0x00000FFFu) | ((y >> 4u) & 0x00FFF000u);
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load pass: texels, bbox and the gray test (edge blocks of odd-sized
  // images replicate the last row/column). The covariance is accumulated
  // only on the colour path below (gray blocks never use it).
  var pix: array<h4, 16>;
  var lo = h4(1.0);
  var hi = h4(0.0);
  var gd = h(0.0);
  let xs = min(vec4<i32>(base.x) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.x));
  let ys = min(vec4<i32>(base.y) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.y));
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let px = h4(textureLoad(src_tex, vec2<i32>(xs[i & 3u], ys[i >> 2u]), 0));
    pix[i] = px; lo = min(lo, px); hi = max(hi, px);
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }

  if (lo.w == h(1.0) && gd == h(0.0)) {
    // GRAY + opaque: always mode 6, fully specialised tail (see header) —
    // gray textures are warp-uniform, and routing them through the shared
    // colour path measured +28% on displacement content. Integer domain: f16 holds k/255 to ±0.06 levels, so the
    // rounding recovers the exact 8-bit value. 8-bit endpoints E = 2q + p;
    // RGB share q, alpha is 254 + p.
    var gv: array<f32, 16>;
    for (var k: u32 = 0u; k < 16u; k = k + 1u) { gv[k] = floor(f32(pix[k].x) * 255.0 + 0.5); }
    let vmin = floor(f32(lo.x) * 255.0 + 0.5);
    let vmax = floor(f32(hi.x) * 255.0 + 0.5);
    var e0 = vmin;
    var e1 = vmax;
    if (vmax - vmin <= 15.0) {
      // LOSSLESS: with integer endpoints ≤ 15 apart, the rounded palette
      // covers every integer in [e0, e1] and round(15·(v − e0)/d) picks it
      // (exhaustively verified, either tie rounding). Odd endpoints keep
      // alpha exactly 255 (p = 1), so even ones step outward while the
      // span stays ≤ 15 — free for RGB.
      if (fract(e0 * 0.5) == 0.0 && e0 > 0.0 && e1 - e0 < 15.0) { e0 = e0 - 1.0; }
      if (fract(e1 * 0.5) == 0.0 && e1 < 255.0 && e1 - e0 < 15.0) { e1 = e1 + 1.0; }
    } else {
      // Closed-form scalar LSQ refit (BC5-style moments): seed levels
      // L = round(15·(v − vmin)/d) against the exact extremes, then the
      // endpoint pair minimising Σ(v − (1−t)e0 − t·e1)² (t = L/15), priced
      // for all four p-bit combinations INCLUDING the alpha channel
      // (254 + p vs 255) and accepted only if it beats the seed.
      let k1 = 15.0 / (vmax - vmin);
      let k0 = 0.5 - vmin * k1;
      var sL = 0.0;
      var sLL = 0.0;
      var sv = 0.0;
      var sLv = 0.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = gv[k];
        let L = floor(v * k1 + k0);
        sL = sL + L;
        sLL = sLL + L * L;
        sv = sv + v;
        sLv = sLv + L * v;
      }
      let C = sLL * (1.0 / 225.0);
      let B = sL * (1.0 / 15.0) - C;
      let A = 16.0 - sL * (2.0 / 15.0) + C;
      let Y = sLv * (1.0 / 15.0);
      let X = sv - Y;
      let det = A * C - B * B;
      if (det > 1e-3) {
        let s0 = clamp((C * X - B * Y) / det, 0.0, 255.0);
        let s1 = clamp((A * Y - B * X) / det, 0.0, 255.0);
        // price(e0, e1, p0, p1) − Σv²·3, RGB ×3 plus alpha.
        let ps0 = vmin - 2.0 * floor(vmin * 0.5);
        let ps1 = vmax - 2.0 * floor(vmax * 0.5);
        var best = 3.0 * (A * vmin * vmin + 2.0 * B * vmin * vmax + C * vmax * vmax - 2.0 * (X * vmin + Y * vmax))
          + A * (1.0 - ps0) + 2.0 * B * (1.0 - ps0) * (1.0 - ps1) + C * (1.0 - ps1);
        for (var pc: u32 = 0u; pc < 4u; pc = pc + 1u) {
          let p0 = f32(pc & 1u);
          let p1 = f32(pc >> 1u);
          let c0 = 2.0 * clamp(floor((s0 - p0) * 0.5 + 0.5), 0.0, 127.0) + p0;
          let c1 = 2.0 * clamp(floor((s1 - p1) * 0.5 + 0.5), 0.0, 127.0) + p1;
          let pr = 3.0 * (A * c0 * c0 + 2.0 * B * c0 * c1 + C * c1 * c1 - 2.0 * (X * c0 + Y * c1))
            + A * (1.0 - p0) + 2.0 * B * (1.0 - p0) * (1.0 - p1) + C * (1.0 - p1);
          if (pr < best) {
            best = pr;
            e0 = c0;
            e1 = c1;
          }
        }
      }
    }
    // Index pass against the final endpoints: levels accumulate as float
    // nibble fields (≤ 2^24, exact), 6 + 6 + 4 pixels per accumulator.
    var ilo = 0u;
    var ihi = 0u;
    if (e1 != e0) {
      let k1 = 15.0 / (e1 - e0);
      let k0 = 0.5 - e0 * k1;
      var fa = 0.0;
      var fb = 0.0;
      var fc = 0.0;
      var w = 1.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let sg = clamp(floor(gv[k] * k1 + k0), 0.0, 15.0);
        if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
        w = select(w * 16.0, 1.0, k == 5u || k == 11u);
      }
      let ua = u32(fa);
      let ub = u32(fb);
      let uc = u32(fc);
      ilo = ua | (ub << 24u);
      ihi = (ub >> 8u) | (uc << 16u);
    }
    var u0 = u32(e0);
    var u1 = u32(e1);
    if ((ilo & 0x8u) != 0u) {
      let t = u0; u0 = u1; u1 = t;
      ilo = ~ilo; ihi = ~ihi;
    }
    let q0 = u0 >> 1u;
    let q1 = u1 >> 1u;
    let og = bi * 4u;
    dst[og] = 0x40u | (q0 << 7u) | (q1 << 14u) | (q0 << 21u) | (q1 << 28u);
    dst[og + 1u] = (q1 >> 4u) | (q0 << 3u) | (q1 << 10u) | (127u << 17u) | (127u << 24u) | ((u0 & 1u) << 31u);
    dst[og + 2u] = (u1 & 1u) | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[og + 3u] = ihi;
    return;
  }

  // Covariance (10 symmetric products) over d = (px − p0)·16, stored back
  // into pix: every later pass works block-relative. The ×16 pre-scale
  // lifts shallow blocks (span ~1/255 → d² ≈ 4e-3) off the f16 subnormal
  // floor while full-range sums stay ≤ 4096. C = Σddᵀ − (Σd)(Σd)ᵀ/16 is the
  // ×256-scaled covariance.
  let p0v = pix[0];
  let p016 = p0v * h(16.0);
  pix[0] = h4(0.0);
  var sd = h4(0.0);
  var cx = h4(0.0);
  var cy = vec3<f16>(0.0);
  var cz = vec2<f16>(0.0);
  var cw = h(0.0);
  for (var i: u32 = 1u; i < 16u; i = i + 1u) {
    let d = pix[i] * h(16.0) - p016;
    pix[i] = d;
    sd = sd + d;
    cx = cx + d.x * d;
    cy = cy + d.y * d.yzw;
    cz = cz + d.z * d.zw;
    cw = cw + d.w * d.w;
  }
  let md = sd * h(1.0 / 16.0);
  // Mean correction via sd4 = Σd/4: every product ≤ 4096 (Σd·Σdᵀ could
  // reach 65536 and overflow f16).
  let sd4 = sd * h(0.25);
  cx = cx - sd4.x * sd4;
  cy = cy - sd4.y * sd4.yzw;
  cz = cz - sd4.z * sd4.zw;
  cw = cw - sd4.w * sd4.w;
  let diag = h4(cx.x, cy.x, cz.x, cw);
  let trace = diag.x + diag.y + diag.z + diag.w;

  // Mode decision + fit axis (see header). Flat blocks (trace ≈ 0) keep
  // axis 0: every index 0, both endpoints at the mean.
  var use4 = false;
  var idx1 = false;
  var ch = 0u;
  var cmask = h4(1.0);
  var axisF = h4(0.0);
  if (trace > h(1e-3)) {
    // M = C/trace: eigenvalues ≤ 1, the dominant one ≥ ¼.
    let s = h(1.0) / trace;
    let m0 = cx * s;
    let m1 = h4(cx.y, cy) * s;
    let m2 = h4(cx.z, cy.y, cz) * s;
    let m3 = h4(cx.w, cy.z, cz.y, cw) * s;
    var axis = m0;
    var dm = diag.x;
    if (diag.y > dm) { axis = m1; dm = diag.y; }
    if (diag.z > dm) { axis = m2; dm = diag.z; }
    if (diag.w > dm) { axis = m3; }
    axis = axis * inverseSqrt(dot(axis, axis));
    axis = h4(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    axis = h4(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    let a4 = max(dot(axis, axis), h(6.2e-5));
    axis = axis * inverseSqrt(a4);
    let lamn = sqrt(sqrt(a4));
    let lam = lamn * trace;

    // λ3 for all four scalar-channel candidates at once (lane c).
    let a2 = axis * axis;
    var nn = h4(0.0);
    { let wr = lamn * axis.x - axis * m0; nn = nn + wr * wr * h4(0.0, 1.0, 1.0, 1.0); }
    { let wr = lamn * axis.y - axis * m1; nn = nn + wr * wr * h4(1.0, 0.0, 1.0, 1.0); }
    { let wr = lamn * axis.z - axis * m2; nn = nn + wr * wr * h4(1.0, 1.0, 0.0, 1.0); }
    { let wr = lamn * axis.w - axis * m3; nn = nn + wr * wr * h4(1.0, 1.0, 1.0, 0.0); }
    var l3v = sqrt(nn / max(h4(1.0) - a2, h4(1e-3))) * trace;
    // Bounds: ≥ the plane's largest variance, ≤ the plane's trace.
    let d1 = max(max(diag.x, diag.y), max(diag.z, diag.w));
    let oh1 = diag == h4(d1);
    let dr = select(diag, h4(-1.0), oh1);
    let d2 = max(max(dr.x, dr.y), max(dr.z, dr.w));
    l3v = clamp(l3v, select(h4(d1), h4(d2), oh1), h4(trace) - diag);

    let sb = max(l3v, diag) * h(48.0 / 49.0) + min(l3v, diag) * h(8.0 / 9.0);
    let smax = max(max(sb.x, sb.y), max(sb.z, sb.w));
    use4 = smax - N4 > lam * h(224.0 / 225.0);
    if (sb.y == smax) { ch = 1u; }
    if (sb.z == smax) { ch = 2u; }
    if (sb.w == smax) { ch = 3u; }
    let ohc = select(h4(0.0), h4(1.0), vec4<u32>(ch) == vec4<u32>(0u, 1u, 2u, 3u));
    idx1 = dot(l3v - diag, ohc) > h(0.0);

    // Fit axis, branch-free for both modes: mode 4 starts from its plane's
    // closed-form vector (plus a whisker of the bbox diagonal for the
    // dominant-channel case where that vector vanishes), mode 6 from its
    // own axis; one masked power step each.
    let col = select(select(select(m0, m1, ch == 1u), m2, ch == 2u), m3, ch == 3u);
    cmask = select(h4(1.0), h4(1.0) - ohc, use4);
    var v = select(axis, (lamn * axis - dot(axis, ohc) * col) * cmask + (hi - lo) * cmask * h(1e-3), use4);
    v = v * inverseSqrt(max(dot(v, v), h(6.2e-5)));
    v = h4(dot(m0, v), dot(m1, v), dot(m2, v), dot(m3, v)) * cmask;
    let vv = dot(v, v);
    axisF = select(h4(0.0), v * inverseSqrt(max(vv, h(6.2e-5))), vv > h(1e-6));
  }

  // Mode-4 scalar plane: 6-bit codes at the channel's exact extremes, index
  // map v = ⌊d·ks + os⌋ in d space. chs = 0 leaves ks = 0 for mode 6.
  let chs = h4(1.0) - cmask;
  let Ls = select(h(7.0), h(3.0), idx1);
  var A0 = u32(floor(dot(lo, chs) * h(63.0) + h(0.5)));
  var A1 = u32(floor(dot(hi, chs) * h(63.0) + h(0.5)));
  var ks = h4(0.0);
  var os = h(0.0);
  {
    let d0a = h(f32((A0 << 2u) | (A0 >> 4u))) * h(1.0 / 255.0);
    let d1a = h(f32((A1 << 2u) | (A1 >> 4u))) * h(1.0 / 255.0);
    let aspan = d1a - d0a;
    if (aspan > h(0.001)) {
      let sca = Ls / aspan;
      ks = chs * (sca * h(1.0 / 16.0));
      os = (dot(p0v, chs) - d0a) * sca + h(0.5);
    }
    // Anchor rule up front: pixel 0 (the d-space origin) indexes at ⌊os⌋;
    // if its MSB would be set, swap the endpoints and mirror the map.
    if (floor(os) >= (Ls + h(1.0)) * h(0.5)) {
      let t = A0; A0 = A1; A1 = t;
      ks = -ks;
      os = Ls + h(1.0) - os;
    }
  }

  // ONE extents pass along the fit axis: projections kept for the colour
  // indices; the scalar-plane indices ride along as float nibble fields
  // (pixels 0–5, 6–11, 12–15; ≤ 2^24, exact).
  var tv: array<h, 16>;
  var t_min = h(64.0);
  var t_max = h(-64.0);
  var ga = 0.0;
  var gb = 0.0;
  var gc = 0.0;
  var w3 = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let t = dot(pix[k], axisF);
    tv[k] = t;
    t_min = min(t_min, t);
    t_max = max(t_max, t);
    var v = f32(clamp(floor(dot(pix[k], ks) + os), h(0.0), Ls));
    // (an exact tie at the mirrored anchor rounds down — equal error)
    if (k == 0u) { v = min(v, f32(floor(Ls * h(0.5)))); }
    if (k < 6u) { ga = ga + v * w3; } else if (k < 12u) { gb = gb + v * w3; } else { gc = gc + v * w3; }
    w3 = select(w3 * 16.0, 1.0, k == 5u || k == 11u);
  }
  let tm = dot(md, axisF);
  let base01 = p0v + md * h(1.0 / 16.0);
  let seed_lo = clamp(base01 + (t_min - tm) * h(1.0 / 16.0) * axisF, h4(0.0), h4(1.0));
  let seed_hi = clamp(base01 + (t_max - tm) * h(1.0 / 16.0) * axisF, h4(0.0), h4(1.0));

  // Endpoint codes, one quantiser for both modes: mode 6 = 7-bit + p-bit
  // (chosen per endpoint by quantisation error, alpha included), mode 4
  // colour = 5-bit.
  let sc = select(h(127.5), h(31.0), use4);
  let cmax = select(h(127.0), h(31.0), use4);
  let y0 = seed_lo * sc;
  let y1 = seed_hi * sc;
  let r0 = min(floor(y0 + h(0.5)), h4(cmax));
  let r1 = min(floor(y1 + h(0.5)), h4(cmax));
  let f0 = min(floor(y0), h4(cmax));
  let f1 = min(floor(y1), h4(cmax));
  let e0r = r0 - y0;
  let e0f = f0 + h(0.5) - y0;
  let e1r = r1 - y1;
  let e1f = f1 + h(0.5) - y1;
  let pp0 = !use4 && dot(e0f, e0f) < dot(e0r, e0r);
  let pp1 = !use4 && dot(e1f, e1f) < dot(e1r, e1r);
  let g0 = select(r0, f0, pp0);
  let g1 = select(r1, f1, pp1);
  var q0c = vec4<u32>(g0);
  var q1c = vec4<u32>(g1);
  var P0 = u32(pp0);
  var P1 = u32(pp1);
  // Decoded: mode 6 (2q + p)/255, mode 4 (q << 3 | q >> 2)/255 = (8q + ⌊q/4⌋)/255.
  let d0 = select(g0 * h(2.0) + h(f32(P0)), g0 * h(8.0) + floor(g0 * h(0.25)), use4) * h(1.0 / 255.0);
  let d1 = select(g1 * h(2.0) + h(f32(P1)), g1 * h(8.0) + floor(g1 * h(0.25)), use4) * h(1.0 / 255.0);
  let Lc = select(h(15.0), select(h(3.0), h(7.0), idx1), use4);

  // Index map from the stored projections: the decoded endpoints'
  // positions along the axis (tau) set the level scale.
  let tau0 = dot((d0 - p0v) * h(16.0), axisF);
  let tau1 = dot((d1 - p0v) * h(16.0), axisF);
  let span = tau1 - tau0;
  var kc = h(0.0);
  var oc = h(0.0);
  if (abs(span) > h(1.0 / 64.0)) {
    kc = Lc / span;
    oc = h(0.5) - tau0 * kc;
  }
  // Anchor rule up front (pixel 0 projects to t = 0, index ⌊oc⌋).
  if (min(floor(oc), Lc) >= (Lc + h(1.0)) * h(0.5)) {
    let tq = q0c; q0c = q1c; q1c = tq;
    let tp = P0; P0 = P1; P1 = tp;
    oc = h(0.5) + tau1 * kc;
    kc = -kc;
  }
  var fa = 0.0;
  var fb = 0.0;
  var fc = 0.0;
  var w = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    var sg = f32(clamp(floor(tv[k] * kc + oc), h(0.0), Lc));
    if (k == 0u) { sg = min(sg, f32(floor(Lc * h(0.5)))); }
    if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
    w = select(w * 16.0, 1.0, k == 5u || k == 11u);
  }
  let ub = u32(fb);
  let ilo = u32(fa) | (ub << 24u);
  let ihi = (ub >> 8u) | (u32(fc) << 16u);

  let o = bi * 4u;
  if (!use4) {
    dst[o] = 0x40u | (q0c.x << 7u) | (q1c.x << 14u) | (q0c.y << 21u) | (q1c.y << 28u);
    dst[o + 1u] = (q1c.y >> 4u) | (q0c.z << 3u) | (q1c.z << 10u) | (q0c.w << 17u) | (q1c.w << 24u) | (P0 << 31u);
    dst[o + 2u] = P1 | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[o + 3u] = ihi;
  } else {
    let vb = u32(gb);
    let slo = u32(ga) | (vb << 24u);
    let shi = (vb >> 8u) | (u32(gc) << 16u);
    // 2-bit field ← colour (idxMode 0) or scalar (1); 3-bit field ← the other.
    let c2 = compact2(select(ilo, slo, idx1)) | (compact2(select(ihi, shi, idx1)) << 16u);
    let iA = compact3(select(slo, ilo, idx1));
    let iB = compact3(select(shi, ihi, idx1));
    // Rotated-space RGB: position ch carries the original alpha.
    let R0 = select(q0c.x, q0c.w, ch == 0u);
    let G0 = select(q0c.y, q0c.w, ch == 1u);
    let B0 = select(q0c.z, q0c.w, ch == 2u);
    let R1 = select(q1c.x, q1c.w, ch == 0u);
    let G1 = select(q1c.y, q1c.w, ch == 1u);
    let B1 = select(q1c.z, q1c.w, ch == 2u);
    let rot = (ch + 1u) & 3u;
    // Index fields drop the anchors' MSBs: 31 bits (2-bit set) and 47 bits
    // (3-bit set).
    let field2 = (c2 & 1u) | ((c2 >> 2u) << 1u);
    let f_lo = (iA & 3u) | ((iA >> 3u) << 2u) | (iB << 23u);
    let f_hi = iB >> 9u;
    dst[o] = 0x10u | (rot << 5u) | (u32(idx1) << 7u) | (R0 << 8u) | (R1 << 13u) | (G0 << 18u) | (G1 << 23u) | (B0 << 28u);
    dst[o + 1u] = (B0 >> 4u) | (B1 << 1u) | (A0 << 6u) | (A1 << 12u) | ((field2 & 0x3FFFu) << 18u);
    dst[o + 2u] = (field2 >> 14u) | (f_lo << 17u);
    dst[o + 3u] = (f_lo >> 15u) | (f_hi << 17u);
  }
}
`,Zd=class extends zd{static requiredFeature=Dd.BC;static textureFormats=[$.BC7,$.BC7_SRGB];get label(){return`bc7`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return Yd}wgslSourceFastF16(){return Xd}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc7-rgba-unorm-srgb`:`bc7-rgba-unorm`}},Qd=`// ASTC 4×4 LDR compute shader encoder.
//
// One invocation per 4×4 block. Emits 16 bytes = 4 u32s into the storage
// buffer at \`dst[block_index * 4 .. + 3]\`. This is the f32 fallback;
// astc4x4_fast_f16.wgsl is the same algorithm (and documents the design
// measurements) and is preferred when the device reports shader-f16.
//
// ALGORITHM: per-block class selection, then a single-line fit:
//   gray + opaque → CEM 0  (luminance), 5-bit weights, block mode 0x253 —
//                   scalar path: exact min/max endpoints, 32-level weight
//                   assignment, no covariance / iteration / refit needed
//   opaque        → CEM 8  (RGB), 3-channel PCA extents, two bit budgets:
//                   span > 12 → QUANT_192 endpoints (trit ISE) + 4-bit
//                   weights, mode 0x242; span ≤ 12 → 8-bit endpoints +
//                   3-bit weights, mode 0x053
//   translucent   → CEM 12 (RGBA), 2-bit weights, block mode 0x042 — PCA
//                   seed → fused projection + least-squares refit, the fit
//                   pass's weights shipped
// The palette entries of a single-line fit are colinear, so the nearest is
// the rounded projection — no per-entry search. The endpoint ordering rule
// is applied before the weight pass, so no reflection is needed.
//
// RESTRICTED SUBSET + BLOCK LAYOUT: see astc4x4_ref.ts (single partition,
// no dual-plane, CEM 0/8/12, plain-bit weights; block mode derivations,
// the QUANT_192 trit ISE and the weight-stream bit order are documented
// there).
//
// WEIGHT PLACEMENT: stream bit q (bit j of weight k, q = nBits·k + j) lives
// at block bit 127 − q, so a stream word assembled LSB-first maps onto a
// block word with a single reverseBits().
//
// ENDPOINT ORDERING: CEM 8/12 decoders branch into blue contraction when
// sum(e0.rgb) > sum(e1.rgb) (unquantised values); the encoder swaps
// endpoints up front (weights are assigned after the swap, so no
// reflection pass). CEM 0 has no rule (L0 ≤ L1 by construction).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> int for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's float -> int conversions SATURATE (compares + selects
// around the convert) — to8's four per texel were the costliest.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fbits(x: f32, mask: u32) -> u32 {
  return bitcast<u32>(x + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn fi4(x: vec4<f32>) -> vec4<i32> {
  return bitcast<vec4<i32>>(bitcast<vec4<u32>>(x + MAGIC) ^ vec4<u32>(MAGIC_BITS));
}

fn to8(v: vec4<f32>) -> vec4<i32> {
  return fi4(clamp(floor(v * 255.0 + 0.5), vec4<f32>(0.0), vec4<f32>(255.0)));
}

// One pass over the block: project every pixel onto the e0→e1 line
// (lmax + 1 colinear levels, so the nearest entry is the rounded
// projection) and accumulate the least-squares normal-equation sums;
// solve for the refit endpoints. Weights are not produced here — the
// caller reprojects against the quantised refit endpoints anyway.
struct Fit { e0: vec4<i32>, e1: vec4<i32>, valid: bool, wstream: u32 };
fn proj_fit(pixels: ptr<function, array<vec4<i32>, 16>>, e0: vec4<i32>, e1: vec4<i32>) -> Fit {
  var out: Fit;
  out.valid = false;
  out.wstream = 0u;
  let dir = vec4<f32>(e1 - e0);
  let dd = dot(dir, dir);
  if (dd == 0.0) { return out; }
  let e0f = vec4<f32>(e0);
  let inv = 3.0 / dd;
  var sAA: f32 = 0.0; var sBB: f32 = 0.0; var sAB: f32 = 0.0;
  var sAV: vec4<f32> = vec4<f32>(0.0); var sBV: vec4<f32> = vec4<f32>(0.0);
  var s_min = 3.0; var s_max = 0.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let v = vec4<f32>((*pixels)[k]);
    let s = clamp(floor(dot(v - e0f, dir) * inv + 0.5), 0.0, 3.0);
    out.wstream = out.wstream | (fbits(s, 3u) << (2u * k));
    s_min = min(s_min, s); s_max = max(s_max, s);
    let b = s * (1.0 / 3.0); let a = 1.0 - b;
    sAA = sAA + a * a; sBB = sBB + b * b; sAB = sAB + a * b;
    sAV = sAV + a * v; sBV = sBV + b * v;
  }
  // Rank-1 guard: if every pixel projects to ONE level the system is
  // singular — det and the numerators are pure float rounding noise and the
  // solve returns garbage endpoints. With ≥2 levels det ≥ 15·(1/3)² ≈ 1.67.
  if (s_min == s_max) { return out; }
  let det = sAA * sBB - sAB * sAB;
  if (abs(det) < 1e-3) { return out; }
  out.e0 = fi4(clamp(round((sBB * sAV - sAB * sBV) / det), vec4<f32>(0.0), vec4<f32>(255.0)));
  out.e1 = fi4(clamp(round((sAA * sBV - sAB * sAV) / det), vec4<f32>(0.0), vec4<f32>(255.0)));
  out.valid = true;
  return out;
}

// Principal colour axis via covariance power-iteration (RGBA, 8-bit integer
// pixel domain), seeded with the bbox diagonal. Returns a unit axis, or
// vec4(0) for a degenerate (constant) block. Used to seed the LSQ fit — the
// bbox diagonal is sign-blind and points across anti-correlated data (normal
// maps, hue edges) instead of along it.
fn principal_axis4(
  pixels: ptr<function, array<vec4<i32>, 16>>,
  mean: vec4<f32>,
  seed: vec4<f32>,
  iters: u32,
) -> vec4<f32> {
  var c0v = vec4<f32>(0.0);
  var c1v = vec4<f32>(0.0);
  var c2v = vec4<f32>(0.0);
  var c3v = vec4<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = vec4<f32>((*pixels)[k]) - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
    c3v = c3v + d.w * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec4<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < iters; iter = iter + 1u) {
    let nv = vec4<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v), dot(c3v, v));
    len = length(nv);
    if (len < 1e-12) { return vec4<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

// Principal RGB axis for opaque blocks (alpha is constant there, so the
// 4th covariance lane is dead weight). Same iteration as principal_axis4.
fn principal_axis3(
  pixels: ptr<function, array<vec4<i32>, 16>>,
  mean: vec3<f32>,
  seed: vec3<f32>,
) -> vec3<f32> {
  var c0v = vec3<f32>(0.0);
  var c1v = vec3<f32>(0.0);
  var c2v = vec3<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = vec3<f32>((*pixels)[k].xyz) - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec3<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < 8u; iter = iter + 1u) {
    let nv = vec3<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v));
    len = length(nv);
    if (len < 1e-12) { return vec3<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; see astc4x4_ref.ts).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint to x ∈ [0,255]; returns (ISE value =
// trit·64 + bits, unquantised level). See astc4x4_fast_f16.wgsl.
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}

// ------------------------------- Entry ---------------------------------- //

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let bx = gid.x;
  let by = gid.y;
  let block_index = by * params.blocks_x + bx;

  let base   = vec2<i32>(i32(bx) * 4, i32(by) * 4);
  let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pixels: array<vec4<i32>, 16>;
  var lo = vec4<i32>(255);
  var hi = vec4<i32>(0);
  var isum = vec4<i32>(0);
  var gd = 0; // max |R−G|, |R−B| over the block; 0 ⇔ exactly grayscale
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = clamp(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), vec2<i32>(0, 0), max_xy);
    let px = to8(textureLoad(src_tex, p, 0));
    pixels[i] = px;
    lo = min(lo, px);
    hi = max(hi, px);
    isum = isum + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  let opaque = lo.w == 255;

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (opaque && gd == 0) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Endpoints at the exact extremes; 32 palette levels make an LSQ refit
    // unnecessary.
    let L0 = u32(lo.x);
    let L1 = u32(hi.x);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let sc = 64.0 / f32(hi.x - lo.x);
      // Exact nearest entry of the QUANT_32 grid: unq = 2w for w ≤ 15,
      // 2w + 2 for w ≥ 16 (4-wide gap at the middle, so uniform rounding
      // is wrong there). Best candidate of each half, keep the closer.
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let u = clamp(f32(pixels[k].x - lo.x) * sc, 0.0, 64.0);
        let wlo = clamp(floor(u * 0.5 + 0.5), 0.0, 15.0);
        let whi = clamp(floor((u - 2.0) * 0.5 + 0.5), 16.0, 31.0);
        let pick = abs(u - wlo * 2.0) <= abs(u - (whi * 2.0 + 2.0));
        let w = fbits(select(whi, wlo, pick), 31u);
        // Stream bit q = 5k + j; straddles handled with constant shifts.
        let off = 5u * k;
        if (off < 28u) { s0 = s0 | (w << off); }
        else if (off == 30u) { s0 = s0 | (w << 30u); s1 = s1 | (w >> 2u); }
        else if (off < 60u) { s1 = s1 | (w << (off - 32u)); }
        else if (off == 60u) { s1 = s1 | (w << 28u); s2 = s2 | (w >> 4u); }
        else { s2 = s2 | (w << (off - 64u)); }
      }
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream words map onto block words via reverseBits.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else if (opaque) {
    // ------------- Opaque colour: CEM 8, two bit budgets -------------------
    // span > 12 → QUANT_192 endpoints + 4-bit weights (mode 0x242), else
    // exact 8-bit endpoints + 3-bit weights (mode 0x053); endpoints are the
    // bbox-clamped PCA extents. See astc4x4_fast_f16.wgsl for the design
    // and measurements.
    let mean3 = vec3<f32>(isum.xyz) * (1.0 / 16.0);
    let lo3 = vec3<f32>(lo.xyz);
    let hi3 = vec3<f32>(hi.xyz);
    var x0 = lo3;
    var x1 = hi3;
    let axis = principal_axis3(&pixels, mean3, hi3 - lo3);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(vec3<f32>(pixels[k].xyz) - mean3, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      x0 = clamp(mean3 + t_min * axis, lo3, hi3);
      x1 = clamp(mean3 + t_max * axis, lo3, hi3);
    }
    let span3 = hi.xyz - lo.xyz;
    let small = max(max(span3.x, span3.y), span3.z) <= 12;
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let q0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let q1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(q0.x); g0 = vec2<u32>(q0.y); b0 = vec2<u32>(q0.z);
      r1 = vec2<u32>(q1.x); g1 = vec2<u32>(q1.y); b1 = vec2<u32>(q1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the unquantised levels.
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y));
    let d1 = vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y));
    // One weight loop for both budgets; weights as 4-bit nibbles.
    let lmax = select(15.0, 7.0, small);
    let dir = d1 - d0;
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd > 0.0) {
      let inv = lmax / dd;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let w = fbits(clamp(floor(dot(vec3<f32>(pixels[k].xyz) - d0, dir) * inv + 0.5), 0.0, lmax), 15u);
        s0 = s0 | (w << (4u * k));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let w = fbits(clamp(floor(dot(vec3<f32>(pixels[k].xyz) - d0, dir) * inv + 0.5), 0.0, lmax), 15u);
        s1 = s1 | (w << (4u * (k - 8u)));
      }
    }
    if (small) {
      // Mode 0x053: plain 8-bit endpoints; the 3-bit weight stream is the
      // nibbles compacted (8 nibbles → 24 bits).
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242: trit-ISE QUANT_192 endpoints (v0..v5 = R0 R1 G0 G1 B0
      // B1, 46 bits from bit 17: group 1 = v0..v4 with trit field T, group
      // 2 = v5 with its lone trit as 2 bits), 4-bit weights.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  } else {
    // ------------- Translucent: CEM 12, 2-bit weights, PCA seed + refit ----
    let mean = vec4<f32>(isum) * (1.0 / 16.0);

    // Fused LSQ fit seeded from the block's principal RGBA axis (4 power
    // iterations — the refit absorbs residual axis error) at the exact
    // projection extents. The refit is clamped to the block bbox: on
    // multi-cluster blocks the unconstrained solve extrapolates outside the
    // block's colours and the per-channel clamp would bend the hue.
    var seed0 = lo;
    var seed1 = hi;
    let axis = principal_axis4(&pixels, mean, vec4<f32>(hi - lo), 4u);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(vec4<f32>(pixels[k]) - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed0 = fi4(clamp(round(mean + t_min * axis), vec4<f32>(0.0), vec4<f32>(255.0)));
      seed1 = fi4(clamp(round(mean + t_max * axis), vec4<f32>(0.0), vec4<f32>(255.0)));
    }
    var e0 = lo;
    var e1 = hi;
    var fitStream = 0u;
    var haveFitWeights = false;
    let r = proj_fit(&pixels, seed0, seed1);
    if (r.valid) {
      e0 = clamp(r.e0, lo, hi);
      e1 = clamp(r.e1, lo, hi);
      fitStream = r.wstream;
      haveFitWeights = true;
    }
    var swapped = false;
    if (e0.x + e0.y + e0.z > e1.x + e1.y + e1.z) {
      let tmp = e0; e0 = e1; e1 = tmp;
      swapped = true;
    }
    let E0 = vec4<u32>(e0);
    let E1 = vec4<u32>(e1);
    // Valid fits ship the fit-pass weights; the blue-contraction swap is a
    // full reflection w → 3−w = bitwise NOT of the packed stream.
    var s0 = 0u;
    if (haveFitWeights) {
      s0 = select(fitStream, ~fitStream, swapped);
    } else {
      let dir = vec4<f32>(e1 - e0);
      let dd = dot(dir, dir);
      let e0f = vec4<f32>(e0);
      if (dd > 0.0) {
        let inv = 3.0 / dd;
        for (var k: u32 = 0u; k < 16u; k = k + 1u) {
          let w = fbits(clamp(floor(dot(vec4<f32>(pixels[k]) - e0f, dir) * inv + 0.5), 0.0, 3.0), 3u);
          s0 = s0 | (w << (2u * k));
        }
      }
    }
    // Mode 0x042, CEM 12 @13, endpoints R0 R1 G0 G1 B0 B1 A0 A1 from 17.
    w0 = 0x042u | (12u << 13u) | (E0.x << 17u) | (E1.x << 25u);
    w1 = (E1.x >> 7u) | (E0.y << 1u) | (E1.y << 9u) | (E0.z << 17u) | (E1.z << 25u);
    w2 = (E1.z >> 7u) | (E0.w << 1u) | (E1.w << 9u);
    w3 = reverseBits(s0);
  }

  let out = block_index * 4u;
  dst[out + 0u] = w0;
  dst[out + 1u] = w1;
  dst[out + 2u] = w2;
  dst[out + 3u] = w3;
}
`,$d=`// astc4x4 encoder — f16 variant (requires the shader-f16 feature). Same
// algorithm as the f32 fallback in astc4x4.wgsl, with the projection / fit
// math in f16:
//
//   • THREE block classes, picked per block from the loaded pixels (the
//     ASTC bit budget trades endpoint bits against weight bits, so a block
//     only pays for the channels it uses):
//       gray + opaque → CEM 0  (luminance), 5-bit weights, mode 0x253
//       opaque        → CEM 8  (RGB), two budgets:
//                         span > 12  → QUANT_192 endpoints + 4-bit
//                                      weights (QUANT_16), mode 0x242
//                         span ≤ 12  → QUANT_256 endpoints + 3-bit
//                                      weights (QUANT_8), mode 0x053
//       translucent   → CEM 12 (RGBA), 2-bit weights, mode 0x042
//     "gray" = every texel R == G == B exactly (f16 equality is exact for
//     8-bit sources), "opaque" = every texel A == 1. Every class fills the
//     128-bit block; the old opaque layout (8-bit endpoints + 3-bit weights
//     for every block) left 15 bits unused.
//   • OPAQUE BUDGETS. 16 weight levels need QUANT_192 endpoints (46 bits)
//     to fit — trit-ISE coded, 1/4 of the 8-bit values fall on excluded
//     slots and round to a neighbour. On wide blocks the finer weights win
//     by far (+0.6..1.2 dB on photographic colour); when the block's colour
//     span is small the endpoint error dominates instead (the weight error
//     scales with the span, the endpoint error doesn't), and exact 8-bit
//     endpoints with 8 levels win (the 12-level threshold was swept:
//     8/12/16/24 on the /eval corpus). Both budgets share ONE weight loop
//     (weights accumulate as 4-bit nibbles; the 3-bit stream is compacted
//     afterwards) — two loops measured ~8% slower on mixed warps.
//   • The opaque path runs in 3-channel math (alpha is constant): the dead
//     4th lane in the covariance, power iteration, extents and weight
//     loops cost ~10% of the kernel. Opaque endpoints are the PCA extents
//     (8 power iterations; 6 measured −0.1 dB on normal maps), bbox-clamped
//     — no LSQ refit: with 8–16 weight levels a converged axis carries the
//     quality.
//   • QUANT_16 weight levels are not uniform (0 4 8 12 17 21 25 29 35 …);
//     the weights are the uniformly rounded projection anyway — the exact
//     nearest-level mapping measured +0.03..0.06 dB for +15% GPU.
//   • The GRAY path is scalar — no covariance, no power iteration — in
//     [0,255]-integer f16 math (exact endpoints, and 64/span ≤ 64 never
//     overflows f16, unlike a [0,1]-domain 1/dd).
//   • TRANSLUCENT blocks: PCA seed (4 power iterations) → fused projection
//     + LSQ refit (the 4-level grid is coarse enough to need it, and the fit
//     pulls the line through the dominant cluster of multi-cluster blocks)
//     → the fit-pass weights are shipped without a reprojection. A
//     3-bit-weight + QUANT_192 translucent budget measured +1.5 dB on
//     translucent content but +10..20% GPU there — not taken.
//   • f16 range: projection directions are pre-scaled by 32 — a shallow
//     block (endpoints ~1/255 apart) has dd ≈ 1.5e-5, where L/dd overflows
//     f16 (max 65504) and the projection dots go subnormal, turning weights
//     and the refit to garbage (banding on smooth gradients). Scaled, every
//     intermediate stays in f16's normal range (worst case, 16 levels:
//     inv = 480/0.0157 ≈ 3.1e4).
//   • Endpoint ordering (the blue-contraction rule: sum(e0.rgb) must not
//     exceed sum(e1.rgb), compared on the UNQUANTISED values) is applied
//     BEFORE the weight pass, so no weight-reflection pass is needed.
//   • Weight streams are accumulated LSB-first into u32 words and placed
//     into the block's reversed-bit-order field with reverseBits() —
//     stream bit q lives at block bit 127 − q.
//
// BLOCK LAYOUTS + ISE: see astc4x4_ref.ts (single partition, CEM 0/8/12,
// trit-ISE QUANT_192 endpoints, plain-bit weights, block modes
// 0x253/0x242/0x053/0x042).
//
// The host selects this module only when the device reports shader-f16,
// falling back to astc4x4.wgsl otherwise.
enable f16;
alias h = f16;
alias h3 = vec3<f16>;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert): the per-texel weight conversions alone cost ~1.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn hbits(x: f16, mask: u32) -> u32 {
  return bitcast<u32>(f32(x) + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn fu4(x: vec4<f32>) -> vec4<u32> {
  return bitcast<vec4<u32>>(x + MAGIC) ^ vec4<u32>(MAGIC_BITS);
}

// Fused projection + least-squares refit against the 4-level QUANT_4
// palette (translucent blocks). Returns the refit endpoints and the
// projection's packed weight stream.
struct Fit { e0: h4, e1: h4, valid: bool, wstream: u32 };
fn proj_fit(pix: ptr<function, array<h4, 16>>, e0: h4, e1: h4) -> Fit {
  var out: Fit;
  out.valid = false;
  out.wstream = 0u;
  // Spans below ~0.7 of an 8-bit step (dd₃₂ < 0.008, possible only for
  // non-8-bit sources) are treated as flat.
  let dir = (e1 - e0) * h(32.0);
  let dd = dot(dir, dir);
  if (dd < h(0.008)) { return out; }
  let inv = h(96.0) / dd; // 32·3/dd₃₂ ≡ 3/dd
  var sAA = h(0.0); var sBB = h(0.0); var sAB = h(0.0);
  var sAV = h4(0.0); var sBV = h4(0.0);
  var s_min = h(3.0); var s_max = h(0.0);
  // Value sums accumulate v − e0 (the basis is affine, a + b = 1, so the fit
  // commutes with the shift): accumulators scale with the block span, keeping
  // f16 rounding a fraction of the span instead of ±1 level at high absolute
  // values.
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let vr = (*pix)[k] - e0;
    let s = clamp(floor(dot(vr, dir) * inv + h(0.5)), h(0.0), h(3.0));
    out.wstream = out.wstream | (hbits(s, 3u) << (2u * k));
    s_min = min(s_min, s); s_max = max(s_max, s);
    let b = s * h(1.0 / 3.0);
    let a = h(1.0) - b;
    sAA = sAA + a * a; sBB = sBB + b * b; sAB = sAB + a * b;
    sAV = sAV + a * vr; sBV = sBV + b * vr;
  }
  // Rank-1 guard: if every pixel projects to ONE level the system is
  // singular — det/numerators are pure f16 rounding noise. With ≥2 distinct
  // levels det = Σ_i<j (b_j − b_i)² ≥ 15·(1/3)² ≈ 1.67 — 0.5 separates
  // cleanly.
  if (s_min == s_max) { return out; }
  let det = sAA * sBB - sAB * sAB;
  if (abs(det) < h(0.5)) { return out; }
  out.e0 = clamp(e0 + (sBB * sAV - sAB * sBV) / det, h4(0.0), h4(1.0));
  out.e1 = clamp(e0 + (sAA * sBV - sAB * sAV) / det, h4(0.0), h4(1.0));
  out.valid = true;
  return out;
}

// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; all 243 tuples round-trip — see the ref tests).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint (one trit + 6 bits) to x ∈ [0,255]. The 192
// unquantised levels are every value ≤ 127 that is not ≡ 3 (mod 4), plus
// their mirror images 255 − u above: lower-half value u = 4q + t (t < 3)
// is ISE value trit t, bits q << 1; the upper half sets bit 0 (the spec's
// A-mask inversion). A value that falls on an excluded slot moves to the
// nearer representable neighbour (a fixed direction instead costs up to
// 0.4 dB on smooth content). Returns (ISE value = trit·64 + bits, level).
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}

fn q8(e: h4) -> vec4<u32> {
  return fu4(vec4<f32>(clamp(floor(e * h(255.0) + h(0.5)), h4(0.0), h4(255.0))));
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load pass. gd tracks the largest chroma deviation — 0 iff the block is
  // exactly grayscale (equal 8-bit channels convert to identical f16s).
  var pix: array<h4, 16>;
  var lo = h4(1.0);
  var hi = h4(0.0);
  var mean = h4(0.0);
  var gd = h(0.0);
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = clamp(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), vec2<i32>(0), mx);
    let px = h4(textureLoad(src_tex, p, 0));
    pix[i] = px; lo = min(lo, px); hi = max(hi, px);
    mean = mean + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  mean = mean * h(1.0 / 16.0);
  let opaque = lo.w == h(1.0);

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (opaque && gd == h(0.0)) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Scalar [0,255]-integer domain. Endpoints at the exact extremes (the
    // 8-bit values round-trip f16 exactly); 32 palette levels make an LSQ
    // refit unnecessary.
    let L0 = hbits(floor(lo.x * h(255.0) + h(0.5)), 255u);
    let L1 = hbits(floor(hi.x * h(255.0) + h(0.5)), 255u);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let l0f = h(f32(L0));
      let sc = h(64.0) / h(f32(L1 - L0)); // span ≥ 1 → sc ≤ 64, no overflow
      // Exact nearest entry of the QUANT_32 grid: unq = 2w for w ≤ 15,
      // 2w + 2 for w ≥ 16 (the grid has a 4-wide gap at the middle, so
      // uniform rounding is wrong there). Evaluate the best candidate of
      // each half and keep the closer.
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = floor(pix[k].x * h(255.0) + h(0.5)) - l0f; // exact integer
        let u = clamp(v * sc, h(0.0), h(64.0));
        let wlo = clamp(floor(u * h(0.5) + h(0.5)), h(0.0), h(15.0));
        let whi = clamp(floor((u - h(2.0)) * h(0.5) + h(0.5)), h(16.0), h(31.0));
        let pick = abs(u - wlo * h(2.0)) <= abs(u - (whi * h(2.0) + h(2.0)));
        let w = hbits(select(whi, wlo, pick), 31u);
        // Stream bit q = 5k + j; straddles handled with constant shifts.
        let off = 5u * k;
        if (off < 28u) { s0 = s0 | (w << off); }
        else if (off == 30u) { s0 = s0 | (w << 30u); s1 = s1 | (w >> 2u); }
        else if (off < 60u) { s1 = s1 | (w << (off - 32u)); }
        else if (off == 60u) { s1 = s1 | (w << 28u); s2 = s2 | (w >> 4u); }
        else { s2 = s2 | (w << (off - 64u)); }
      }
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream word q∈[0,31] → block bits 127…96 via
    // reverseBits, q∈[32,63] → 95…64, q∈[64,79] → 63…48.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else if (opaque) {
    // ------------- Opaque colour: CEM 8, two bit budgets (header) -------------
    // 3-channel math throughout (alpha is constant 1 here, so a 4-lane
    // pass would carry a dead lane through the covariance, iteration,
    // extents and weight loops).
    //
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration, seeded with the bbox diagonal). The bbox diagonal is
    // sign-blind: on anti-correlated channels (normal maps, hue edges) it
    // points across the data instead of along it. Deviations are
    // pre-scaled ×16 so covariance entries for shallow blocks stay in f16's
    // normal range (span ~1/255 → d² ≈ 1e-3) while full-range sums stay
    // ≤4096; the iteration renormalises by the max component (a plain
    // length() of the matvec output could overflow f16), so only the
    // direction survives.
    let lo3 = lo.xyz;
    let hi3 = hi.xyz;
    let mean3 = mean.xyz;
    var c0v = h3(0.0);
    var c1v = h3(0.0);
    var c2v = h3(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k].xyz - mean3) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
    }
    var seed_lo = lo3;
    var seed_hi = hi3;
    var axis = hi3 - lo3;
    var axis_ok = true;
    // 8 iterations: the axis IS the endpoint quality here (no refit).
    for (var it: u32 = 0u; it < 8u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k].xyz - mean3, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed_lo = mean3 + t_min * axis;
      seed_hi = mean3 + t_max * axis;
    }
    // Endpoints: the PCA extents, bbox-clamped (on multi-cluster blocks the
    // axis extents overshoot the data per channel and would decode to
    // colours that exist nowhere in the block).
    let x0 = vec3<f32>(clamp(seed_lo, lo3, hi3)) * 255.0;
    let x1 = vec3<f32>(clamp(seed_hi, lo3, hi3)) * 255.0;
    // Bit budget: span ≤ 12 → exact QUANT_256 endpoints + 8 weight levels
    // (mode 0x053), wider → QUANT_192 endpoints + 16 levels (mode 0x242).
    let span3 = hi3 - lo3;
    let small = max(max(span3.x, span3.y), span3.z) <= h(12.0 / 255.0);
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let e0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let e1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(e0.x); g0 = vec2<u32>(e0.y); b0 = vec2<u32>(e0.z);
      r1 = vec2<u32>(e1.x); g1 = vec2<u32>(e1.y); b1 = vec2<u32>(e1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the UNQUANTISED levels, before the
    // weight pass so the weights come out oriented (no reflection).
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = h3(vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y))) * h(1.0 / 255.0);
    let d1 = h3(vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y))) * h(1.0 / 255.0);
    // Weight pass — ONE loop for both budgets (mixed warps would otherwise
    // run two): weights land as 4-bit nibbles, levels = 16 or 8. ×32
    // pre-scale as in the other formats (distinct levels are ≥1/255 apart,
    // so dd₃₂ ≥ 0.0157 and the flat threshold only catches identical ones).
    let lmax = select(h(15.0), h(7.0), small);
    let dir = (d1 - d0) * h(32.0);
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd >= h(0.008)) {
      let inv = lmax * h(32.0) / dd;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let w = hbits(clamp(floor(dot(pix[k].xyz - d0, dir) * inv + h(0.5)), h(0.0), lmax), 15u);
        s0 = s0 | (w << (4u * k));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let w = hbits(clamp(floor(dot(pix[k].xyz - d0, dir) * inv + h(0.5)), h(0.0), lmax), 15u);
        s1 = s1 | (w << (4u * (k - 8u)));
      }
    }
    if (small) {
      // Mode 0x053: endpoints as plain bytes from bit 17; the 3-bit weight
      // stream (48 bits) is the nibbles compacted: 8 nibbles → 24 bits.
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242, CEM 8 @13. Endpoint ISE (v0..v5 = R0 R1 G0 G1 B0 B1,
      // 46 bits from bit 17): group 1 = v0..v4 with trit field T, group 2 =
      // v5 with its lone trit as 2 bits (T of (t5,0,0,0,0) is t5 itself).
      // Weight stream bit q = 4k + j lives at block bit 127 − q.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  } else {
    // ------ Translucent: CEM 12, 2-bit weights, PCA seed + LSQ refit ------
    // Seed from the principal RGBA axis (covariance power iteration, bbox
    // diagonal start — sign-blind on anti-correlated channels, hence the
    // iteration). Deviations pre-scaled ×16 (f16 normal range for shallow
    // blocks, full-range sums ≤4096); renormalised by the max component.
    var c0v = h4(0.0);
    var c1v = h4(0.0);
    var c2v = h4(0.0);
    var c3v = h4(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k] - mean) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
      c3v = c3v + d.w * d;
    }
    var seed_lo = lo;
    var seed_hi = hi;
    var axis = hi - lo;
    var axis_ok = true;
    // 4 iterations: the refit absorbs residual axis error (4 more measured
    // 0.000 dB on the alpha card).
    for (var it: u32 = 0u; it < 4u; it = it + 1u) {
      let nv = h4(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis), dot(c3v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), max(abs(nv.z), abs(nv.w)));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed_lo = clamp(mean + t_min * axis, h4(0.0), h4(1.0));
      seed_hi = clamp(mean + t_max * axis, h4(0.0), h4(1.0));
    }
    // Refit result clamped to the block bbox: on multi-cluster blocks the
    // unconstrained solve extrapolates outside the block's colours and the
    // per-channel [0,1] clamp would bend the hue.
    var e0 = lo;
    var e1 = hi;
    var fitStream = 0u;
    var haveFitWeights = false;
    let r = proj_fit(&pix, seed_lo, seed_hi);
    if (r.valid) {
      e0 = clamp(r.e0, lo, hi);
      e1 = clamp(r.e1, lo, hi);
      fitStream = r.wstream;
      haveFitWeights = true;
    }
    var E0 = q8(e0);
    var E1 = q8(e1);
    var swapped = false;
    if (E0.x + E0.y + E0.z > E1.x + E1.y + E1.z) {
      let t = E0; E0 = E1; E1 = t;
      swapped = true;
    }
    // Valid fits ship the FIT-PASS weights instead of reprojecting (a whole
    // 16-pixel pass for −0.09 dB on the alpha card); the swap is a full
    // reflection w → 3 − w, i.e. bitwise NOT of the stream. Degenerate fits
    // reproject against the bbox endpoints.
    var s0 = 0u;
    if (haveFitWeights) {
      s0 = select(fitStream, ~fitStream, swapped);
    } else {
      let d0 = h4(vec4<f32>(E0)) * h(1.0 / 255.0);
      let d1 = h4(vec4<f32>(E1)) * h(1.0 / 255.0);
      let dir = (d1 - d0) * h(32.0);
      let dd = dot(dir, dir);
      if (dd >= h(0.008)) {
        let inv = h(96.0) / dd;
        for (var k: u32 = 0u; k < 16u; k = k + 1u) {
          let w = hbits(clamp(floor(dot(pix[k] - d0, dir) * inv + h(0.5)), h(0.0), h(3.0)), 3u);
          s0 = s0 | (w << (2u * k));
        }
      }
    }
    // Mode 0x042, CEM 12 @13, endpoints R0 R1 G0 G1 B0 B1 A0 A1 from 17.
    w0 = 0x042u | (12u << 13u) | (E0.x << 17u) | (E1.x << 25u);
    w1 = (E1.x >> 7u) | (E0.y << 1u) | (E1.y << 9u) | (E0.z << 17u) | (E1.z << 25u);
    w2 = (E1.z >> 7u) | (E0.w << 1u) | (E1.w << 9u);
    w3 = reverseBits(s0);
  }

  let o = bi * 4u;
  dst[o] = w0; dst[o + 1u] = w1; dst[o + 2u] = w2; dst[o + 3u] = w3;
}
`,ef=`// astc4x4 encoder for OPAQUE sources — f16 (requires the shader-f16 feature).
//
// The host selects this module instead of astc4x4_fast_f16.wgsl when the
// caller promises that every texel of the source has alpha 255 (see
// \`EncodeOptions.opaque\`; \`compressTexture\` derives the promise from the
// image file itself — JPEG, PNG without an alpha channel or tRNS chunk, WebP
// without alpha). It is the general kernel's algorithm restricted to the
// two opaque block classes, and produces blocks of the same quality (within
// 0.02 dB on real textures, +0.08 dB on the colour test card):
//
//       gray   → CEM 0 (luminance), 5-bit weights, mode 0x253
//       colour → CEM 8 (RGB): QUANT_192 endpoints + 4-bit weights (mode
//                0x242) when the block spans more than 12 levels, exact
//                8-bit endpoints + 3-bit weights (mode 0x053) otherwise
//
// (principal-axis endpoints from a covariance power iteration seeded with
// the largest-variance column, bbox-clamped; rounded-projection weights —
// astc4x4_fast_f16.wgsl documents the design measurements, astc4x4_ref.ts
// the block layouts and ISE.)
//
// What the promise buys is a different SHAPE, which is where the time goes
// on mobile GPUs:
//   • 12 texture fetches per block instead of 16: three channels × four
//     textureGather quads, no alpha. Adreno's cost is close to proportional
//     to the fetch count.
//   • No translucent path. The general kernel's RGBA covariance + refit is
//     the largest part of its code, and mobile shader compilers price the
//     WHOLE shader: with that path present the same colour-path code ran
//     up to 2× slower on Mali and 3× on Adreno (register allocation falls
//     off a cliff), whichever way the path was written.
//   • Quad-major data: the block is twelve vec4s (one per channel per 2×2
//     quad) held in registers, and every per-texel pass is four vec4
//     operations — no function-local texel array (a memory round trip per
//     access on Mali) and no 16-step loops.
// Per-dispatch compute time against the general kernel on the same opaque
// 1024² images (interleaved, same session):
//       Mali-G76 (Galaxy S10)   colour ×0.68–0.73   gray ×0.38–0.39
//       Adreno 620 (Pixel 5)    colour ×0.84–0.92   gray ×0.76
//       Apple M3                colour ×0.92–0.94   gray ×0.88
// The same quad-major rewrite of the general kernel (all three classes) did
// NOT pay: translucent content 1.3–2.2× slower on Mali and everything ~3×
// slower on Adreno — which is why this is a second module and not a
// replacement.
enable f16;
alias h = f16;
alias h3 = vec3<f16>;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn hbits(x: f16, mask: u32) -> u32 {
  return bitcast<u32>(f32(x) + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn hu2(x: vec2<f16>) -> vec2<u32> {
  return bitcast<vec2<u32>>(vec2<f32>(x) + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}
fn hu4(x: h4) -> vec4<u32> {
  return bitcast<vec4<u32>>(vec4<f32>(x) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
}

// Horizontal reductions of one quad.
fn hmin(v: h4) -> h { return min(min(v.x, v.y), min(v.z, v.w)); }
fn hmax(v: h4) -> h { return max(max(v.x, v.y), max(v.z, v.w)); }
fn hsum(v: h4) -> h { return (v.x + v.y) + (v.z + v.w); }

// One 2×2 quad, one vec4 per channel, in textureGather component order:
// x = (0,1), y = (1,1), z = (1,0), w = (0,0).
struct Quad { r: h4, g: h4, b: h4, };
// Edge blocks (sources whose size is not a multiple of 4): four texel loads
// clamped to the last real row / column, arranged like a gather.
fn load_quad(p: vec2<i32>, mx: vec2<i32>) -> Quad {
  let t00 = textureLoad(src_tex, min(p, mx), 0);
  let t10 = textureLoad(src_tex, min(p + vec2<i32>(1, 0), mx), 0);
  let t01 = textureLoad(src_tex, min(p + vec2<i32>(0, 1), mx), 0);
  let t11 = textureLoad(src_tex, min(p + vec2<i32>(1, 1), mx), 0);
  return Quad(
    h4(vec4<f32>(t01.r, t11.r, t10.r, t00.r)),
    h4(vec4<f32>(t01.g, t11.g, t10.g, t00.g)),
    h4(vec4<f32>(t01.b, t11.b, t10.b, t00.b)),
  );
}


// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; all 243 tuples round-trip — see the ref tests).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint (one trit + 6 bits) to x ∈ [0,255]. The 192
// unquantised levels are every value ≤ 127 that is not ≡ 3 (mod 4), plus
// their mirror images 255 − u above: lower-half value u = 4q + t (t < 3)
// is ISE value trit t, bits q << 1; the upper half sets bit 0 (the spec's
// A-mask inversion). A value that falls on an excluded slot moves to the
// nearer representable neighbour (a fixed direction instead costs up to
// 0.4 dB on smooth content). Returns (ISE value = trit·64 + bits, level).
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}


// Luminance weights of one quad: exact nearest entry of the QUANT_32 grid
// (unq = 2w for w ≤ 15, 2w + 2 for w ≥ 16 — a 4-wide gap at the middle, so
// uniform rounding is wrong there): best candidate of each half, keep the
// closer.
fn wl(x: h4, l0f: h, sc: h) -> vec4<u32> {
  let v = floor(x * h(255.0) + h(0.5)) - l0f; // exact integers
  let u = clamp(v * sc, h4(0.0), h4(64.0));
  let wlo = clamp(floor(u * h(0.5) + h(0.5)), h4(0.0), h4(15.0));
  let whi = clamp(floor((u - h(2.0)) * h(0.5) + h(0.5)), h4(16.0), h4(31.0));
  let pick = abs(u - wlo * h(2.0)) <= abs(u - (whi * h(2.0) + h(2.0)));
  return hu4(select(whi, wlo, pick));
}

// Colour weights of one quad on the d0 → d0 + dir/32 line, packed as two
// bytes of 4-bit weights: x = texels (0,0),(1,0), y = texels (0,1),(1,1).
fn wq(r: h4, g: h4, b: h4, d0: h3, dir: h3, inv: h, lmax: h) -> vec2<u32> {
  let w = clamp(floor(((r - d0.x) * dir.x + (g - d0.y) * dir.y + (b - d0.z) * dir.z) * inv + h(0.5)), h4(0.0), h4(lmax));
  return hu2(vec2<f16>(w.w + w.z * h(16.0), w.x + w.y * h(16.0)));
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load pass: the block as four 2×2 quads per channel (cr0 = red of the
  // top-left quad; quad 1 = top-right, 2 = bottom-left, 3 = bottom-right).
  var cr0: h4; var cg0: h4; var cb0: h4;
  var cr1: h4; var cg1: h4; var cb1: h4;
  var cr2: h4; var cg2: h4; var cb2: h4;
  var cr3: h4; var cg3: h4; var cb3: h4;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + vec2<f32>(1.0)) / vec2<f32>(textureDimensions(src_tex));
    cr0 = h4(textureGather(0, src_tex, smp, cc));
    cg0 = h4(textureGather(1, src_tex, smp, cc));
    cb0 = h4(textureGather(2, src_tex, smp, cc));
    cr1 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)));
    cg1 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)));
    cb1 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(2, 0)));
    cr2 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)));
    cg2 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)));
    cb2 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(0, 2)));
    cr3 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)));
    cg3 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)));
    cb3 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(2, 2)));
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base + vec2<i32>(0, 0), mx); cr0 = q0.r; cg0 = q0.g; cb0 = q0.b;
    let q1 = load_quad(base + vec2<i32>(2, 0), mx); cr1 = q1.r; cg1 = q1.g; cb1 = q1.b;
    let q2 = load_quad(base + vec2<i32>(0, 2), mx); cr2 = q2.r; cg2 = q2.g; cb2 = q2.b;
    let q3 = load_quad(base + vec2<i32>(2, 2), mx); cr3 = q3.r; cg3 = q3.g; cb3 = q3.b;
  }
  let lo3 = h3(hmin(min(min(cr0, cr1), min(cr2, cr3))), hmin(min(min(cg0, cg1), min(cg2, cg3))), hmin(min(min(cb0, cb1), min(cb2, cb3))));
  let hi3 = h3(hmax(max(max(cr0, cr1), max(cr2, cr3))), hmax(max(max(cg0, cg1), max(cg2, cg3))), hmax(max(max(cb0, cb1), max(cb2, cb3))));
  // Exactly grayscale: R == G == B in every texel (equal 8-bit channels
  // convert to identical f16s).
  let gray = all(cr0 == cg0) && all(cr0 == cb0) && all(cr1 == cg1) && all(cr1 == cb1) && all(cr2 == cg2) && all(cr2 == cb2) && all(cr3 == cg3) && all(cr3 == cb3);

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (gray) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Scalar [0,255]-integer domain. Endpoints at the exact extremes (the
    // 8-bit values round-trip f16 exactly); 32 palette levels make an LSQ
    // refit unnecessary.
    let L0 = hbits(floor(lo3.x * h(255.0) + h(0.5)), 255u);
    let L1 = hbits(floor(hi3.x * h(255.0) + h(0.5)), 255u);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let l0f = h(f32(L0));
      let sc = h(64.0) / h(f32(L1 - L0)); // span ≥ 1 → sc ≤ 64, no overflow
      let g0 = wl(cr0, l0f, sc); let g1 = wl(cr1, l0f, sc); let g2 = wl(cr2, l0f, sc); let g3 = wl(cr3, l0f, sc);
      // Stream bit q = 5k + j for texel k = 4y + x; quad components are
      // w = (0,0), z = (1,0), x = (0,1), y = (1,1).
      s0 = g0.w | (g0.z << 5u) | (g1.w << 10u) | (g1.z << 15u) | (g0.x << 20u) | (g0.y << 25u) | (g1.x << 30u);
      s1 = (g1.x >> 2u) | (g1.y << 3u) | (g2.w << 8u) | (g2.z << 13u) | (g3.w << 18u) | (g3.z << 23u) | (g2.x << 28u);
      s2 = (g2.x >> 4u) | (g2.y << 1u) | (g3.x << 6u) | (g3.y << 11u);
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream word q∈[0,31] → block bits 127…96 via
    // reverseBits, q∈[32,63] → 95…64, q∈[64,79] → 63…48.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else {
    // ------------- Colour: CEM 8, two bit budgets (header) -------------
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration from the largest-variance column; the bbox diagonal
    // is sign-blind on anti-correlated channels). Deviations are
    // pre-scaled ×16 so covariance entries for shallow blocks stay in
    // f16's normal range (span ~1/255 → d² ≈ 1e-3) while full-range sums
    // stay ≤4096; the iteration renormalises by the max component (a
    // plain length() of the matvec output could overflow f16), so only the
    // direction survives.
    let mean3 = h3(hsum(((cr0 + cr1) + (cr2 + cr3))), hsum(((cg0 + cg1) + (cg2 + cg3))), hsum(((cb0 + cb1) + (cb2 + cb3)))) * h(1.0 / 16.0);
    let dr0 = (cr0 - mean3.x) * h(16.0); let dr1 = (cr1 - mean3.x) * h(16.0); let dr2 = (cr2 - mean3.x) * h(16.0); let dr3 = (cr3 - mean3.x) * h(16.0);
    let dg0 = (cg0 - mean3.y) * h(16.0); let dg1 = (cg1 - mean3.y) * h(16.0); let dg2 = (cg2 - mean3.y) * h(16.0); let dg3 = (cg3 - mean3.y) * h(16.0);
    let db0 = (cb0 - mean3.z) * h(16.0); let db1 = (cb1 - mean3.z) * h(16.0); let db2 = (cb2 - mean3.z) * h(16.0); let db3 = (cb3 - mean3.z) * h(16.0);
    let cxx = ((dot(dr0, dr0) + dot(dr1, dr1)) + (dot(dr2, dr2) + dot(dr3, dr3)));
    let cyy = ((dot(dg0, dg0) + dot(dg1, dg1)) + (dot(dg2, dg2) + dot(dg3, dg3)));
    let czz = ((dot(db0, db0) + dot(db1, db1)) + (dot(db2, db2) + dot(db3, db3)));
    let cxy = ((dot(dr0, dg0) + dot(dr1, dg1)) + (dot(dr2, dg2) + dot(dr3, dg3)));
    let cxz = ((dot(dr0, db0) + dot(dr1, db1)) + (dot(dr2, db2) + dot(dr3, db3)));
    let cyz = ((dot(dg0, db0) + dot(dg1, db1)) + (dot(dg2, db2) + dot(dg3, db3)));
    let c0v = h3(cxx, cxy, cxz);
    let c1v = h3(cxy, cyy, cyz);
    let c2v = h3(cxz, cyz, czz);
    var seed_lo = lo3;
    var seed_hi = hi3;
    // The seed column's largest entry is its diagonal one (|cov_ij| ≤
    // √(var_i·var_j) ≤ the largest variance), so dividing by it normalises
    // the seed the same way the iteration does. A zero variance everywhere
    // is a flat block: keep the bbox endpoints (lo == hi).
    let dmax = max(cxx, max(cyy, czz));
    var axis = c0v;
    if (cyy > cxx) { axis = c1v; }
    if (czz > max(cxx, cyy)) { axis = c2v; }
    axis = axis / max(dmax, h(1e-4));
    var axis_ok = dmax >= h(1e-4);
    // 6 iterations: the axis IS the endpoint quality here (no refit).
    for (var it: u32 = 0u; it < 6u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      // Extents along the axis, from the ×16 deviations.
      let t0 = dr0 * axis.x + dg0 * axis.y + db0 * axis.z; let t1 = dr1 * axis.x + dg1 * axis.y + db1 * axis.z; let t2 = dr2 * axis.x + dg2 * axis.y + db2 * axis.z; let t3 = dr3 * axis.x + dg3 * axis.y + db3 * axis.z;
      let t_min = hmin(min(min(t0, t1), min(t2, t3))) * h(1.0 / 16.0);
      let t_max = hmax(max(max(t0, t1), max(t2, t3))) * h(1.0 / 16.0);
      seed_lo = mean3 + t_min * axis;
      seed_hi = mean3 + t_max * axis;
    }
    // Endpoints: the PCA extents, bbox-clamped (on multi-cluster blocks the
    // axis extents overshoot the data per channel and would decode to
    // colours that exist nowhere in the block).
    let x0 = vec3<f32>(clamp(seed_lo, lo3, hi3)) * 255.0;
    let x1 = vec3<f32>(clamp(seed_hi, lo3, hi3)) * 255.0;
    // Bit budget: span ≤ 12 → exact QUANT_256 endpoints + 8 weight levels
    // (mode 0x053), wider → QUANT_192 endpoints + 16 levels (mode 0x242).
    let span3 = hi3 - lo3;
    let small = max(max(span3.x, span3.y), span3.z) <= h(12.0 / 255.0);
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let e0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let e1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(e0.x); g0 = vec2<u32>(e0.y); b0 = vec2<u32>(e0.z);
      r1 = vec2<u32>(e1.x); g1 = vec2<u32>(e1.y); b1 = vec2<u32>(e1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the UNQUANTISED levels, before the
    // weight pass so the weights come out oriented (no reflection).
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = h3(vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y))) * h(1.0 / 255.0);
    let d1 = h3(vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y))) * h(1.0 / 255.0);
    // Weight pass — one code path for both budgets (mixed warps would
    // otherwise run two): weights land as 4-bit nibbles, levels = 16 or 8.
    // ×32 pre-scale as in the other formats (distinct levels are ≥1/255
    // apart, so dd₃₂ ≥ 0.0157 and the flat threshold only catches identical
    // ones).
    let lmax = select(h(15.0), h(7.0), small);
    let dir = (d1 - d0) * h(32.0);
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd >= h(0.008)) {
      let inv = lmax * h(32.0) / dd;
      let p0 = wq(cr0, cg0, cb0, d0, dir, inv, lmax); let p1 = wq(cr1, cg1, cb1, d0, dir, inv, lmax); let p2 = wq(cr2, cg2, cb2, d0, dir, inv, lmax); let p3 = wq(cr3, cg3, cb3, d0, dir, inv, lmax);
      // Texel k = 4y + x carries stream bits 4k…4k+3.
      s0 = p0.x | (p1.x << 8u) | (p0.y << 16u) | (p1.y << 24u);
      s1 = p2.x | (p3.x << 8u) | (p2.y << 16u) | (p3.y << 24u);
    }
    if (small) {
      // Mode 0x053: endpoints as plain bytes from bit 17; the 3-bit weight
      // stream (48 bits) is the nibbles compacted: 8 nibbles → 24 bits.
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242, CEM 8 @13. Endpoint ISE (v0..v5 = R0 R1 G0 G1 B0 B1,
      // 46 bits from bit 17): group 1 = v0..v4 with trit field T, group 2 =
      // v5 with its lone trit as 2 bits (T of (t5,0,0,0,0) is t5 itself).
      // Weight stream bit q = 4k + j lives at block bit 127 − q.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  }

  let o = bi * 4u;
  dst[o] = w0; dst[o + 1u] = w1; dst[o + 2u] = w2; dst[o + 3u] = w3;
}
`,tf=class extends zd{static requiredFeature=Dd.ASTC;static textureFormats=[$.ASTC_4x4,$.ASTC_4x4_SRGB];get label(){return`astc4x4`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return Qd}wgslSourceFastF16(){return $d}wgslSourceOpaqueF16(){return ef}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`astc-4x4-unorm-srgb`:`astc-4x4-unorm`}},nf=`// ETC2 RGB8 compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte ETC2 RGB8 block
// written as 2 x u32 into the destination storage buffer. ETC2 blocks are
// big-endian on the wire (byte 0 = bits 63..56), so both words are byte-
// swapped on the way out. This is the f32 fallback; the f16 module
// (etc2_fast_f16.wgsl) is an EXACT-VALUE port of it — byte-identical where
// the sampler's unorm→float conversion is exact; see its header.
//
// ALGORITHM — scalar-luma selection:
//
//   • The ETC1 modifier is a SCALAR shift along (1,1,1), so per texel
//     err(m) = ||e||² − 2mD + 3m² with D = luma(p) − luma(base), where
//     luma(x) = x.r+x.g+x.b. Selection therefore needs only |D| threshold
//     tests, and Σ||e||² per subblock is O(1) from the quadrant sums. The
//     block-constant Σ||p||² is dropped from EVERY estimate (ETC1 flips and
//     planar alike): only differences between estimates are ever used.
//     The estimate is exact for unclamped decode and an upper bound on the
//     true clamped error.
//   • Loads: 4 textureGather quads × R,G,B for interior blocks (the gather
//     point, normalised by the PHYSICAL texture size, sits exactly between
//     the quad's texel centres, the other three quads by constant texel
//     offsets; interior quads never touch the zeroed padding strip). Blocks
//     straddling the edge of a non-multiple-of-4 image build the same quads
//     from clamped per-texel loads — never a runtime-indexed loop: one that
//     wrote col[x][y]/qsum[q] cost ~2% on EVERY block. Lumas are kept as 4
//     COLUMN vectors — wire pixel order is x·4 + y — so both flips' half-
//     blocks and the index packing use only constant indexing.
//   • Channel sums stay in the sampler's UNIT domain: the ×255 lives in
//     the constants that consume them (quantisers, estimates), not in 48
//     per-texel multiplies (−3..4% GPU). Lumas are exact integers (one FMA
//     chain per texel). The unit sums carry f32 rounding noise, which only
//     moves exact decision ties (quality-neutral: ~0.1-0.5% of colour
//     blocks change bytes, ΔPSNR ±0.001 dB); the gray path, where the two
//     flips often tie exactly, rounds its five scalars back to integers
//     and stays byte-identical to the integer-domain form.
//   • Flip preselect, O(1): per subblock the residual after continuous luma
//     modulation is within-variance − κ·(luma variance)/3, κ = 0.9. κ = 1
//     is the exact chroma residual; keeping a tenth of the luma variance
//     prefers the split with less luma spread for the 4-level tables to
//     cover (+0.07-0.10 dB on photo colour vs κ = 1, free). Only the chosen
//     flip is searched. Evaluated in half-difference form (only the two
//     halves' difference varies between flips; −1..2% GPU).
//   • Exactly-gray blocks (R = G = B in every texel, tested on the raw
//     gathers before any luma or sum is formed; their lumas and sums then
//     come from R alone — a third of the load-side ALU, −4..5% on gray
//     maps) have no chroma to steer the preselect, so both flips
//     are scored — worth ~0.3 dB on roughness/AO content over any O(1)
//     proxy tried (luma variance, luma range, squared range all land at
//     −0.30 dB; deciding the flip on the cover table's score alone loses
//     0.3-0.5 dB). They use a one-channel copy of the fit (fit_gray), the
//     second flip is a separate straight-line call (the older
//     single-call-site loop cost 7-9% even on colour content that never ran
//     its second iteration), and their planar solve runs on two channels:
//     R and B share the 6-bit code, G takes the 7-bit one (−4..5% on gray
//     maps).
//     Widening the second evaluation to chroma near-ties (the previous
//     rule) cost 12-25% on colour textures through warp divergence for
//     ≤ 0.015 dB.
//   • Table search is pruned to two candidates — the table whose LARGE
//     magnitude covers max|D| and its lower neighbour (outlier hedge).
//     One candidate loses ~0.7-2.9 dB; all eight gain ≤ 0.05 dB. Scores use
//     the min form: per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) is the
//     threshold rule exactly, summed as an |x| form (see table_score). A flip's
//     two subblocks are searched together (sb_pair): the lower-neighbour
//     scores sit behind ONE branch, skipped when both covers are table 0 —
//     then the lower neighbour IS the cover table. Smooth content skips it
//     wholesale (−9..16% on displacement maps at 2K/4K); a per-subblock
//     branch cost 2-4% on noisy content by splitting the score pair.
//   • NO base refit (worth ~0.2 dB on photo colour for ≥ 13% GPU).
//   • PLANAR runs unconditionally: the LSQ solve is O(1) from the block sum
//     and the first moments Σx·p, Σy·p (the Gram inverse of the fixed
//     sample positions is a constant; folding it into fewer coefficients
//     saved ~1% but resolved rounding ties unlike the CPU mirror on ~9% of
//     the colour card's blocks), and its residual is the closed form
//     −2·θ·rhs + θᵀGθ evaluated with the QUANTISED, clamped corners —
//     clamp-aware, which a continuous-corner estimate is not. Gating the
//     quantised evaluation on the continuous plane's residual (an exact
//     lower bound) is byte-identical but measured 0-1%: ~half the warps
//     still hold a block that needs it.
//   • T and H modes are decoded by hardware but never emitted — their win
//     is limited to two-chroma-cluster blocks and needs a clustering pass.
//
// Numeric notes: every m3 in A3/B3 is divisible by 3 so m = m3/3 is exact;
// the table-search terms are integer sums held exactly in f32 (< 2^24).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

const A3  = array<f32, 8>(6.0, 15.0, 27.0, 39.0, 54.0, 72.0, 99.0, 141.0);
const B3  = array<f32, 8>(24.0, 51.0, 87.0, 126.0, 180.0, 240.0, 318.0, 549.0);
const THR = array<f32, 8>(15.0, 33.0, 57.0, 82.5, 117.0, 156.0, 208.5, 345.0);

// Planar's closed-form estimate models the QUANTISED corners exactly; only
// decode's floor-rounding (±½ per sample) is unmodelled. This small bias
// keeps near-ties on the predictable ETC1 side.
const PLANAR_FUDGE = 8.0;
// Fraction of the luma variance the flip preselect treats as absorbed.
const KAPPA = 0.9;
const ONE3 = vec3<f32>(1.0);
const ONE4 = vec4<f32>(1.0);
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x, and a left shift by
// >= 8 drops the exponent bits on its own. WGSL's u32(f32) is a SATURATING
// conversion (compares + selects around the convert): packing's 15 of them
// cost ~2.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn bswap(x: u32) -> u32 {
  let t = ((x & 0x00ff00ffu) << 8u) | ((x >> 8u) & 0x00ff00ffu);
  return (t << 16u) | (t >> 16u);
}

fn max4(v: vec4<f32>) -> f32 {
  return max(max(v.x, v.y), max(v.z, v.w));
}

// Base colours from subblock SUMS (8 texels each, unit domain: 31·255/2040
// = 3.875, 15·255/2040 = 1.875): codes (as floats) and their 8-bit
// expansions. Differential mode when the 5-bit codes are within
// the 3-bit delta range, else individual 4-bit. Expansions in float:
// (q<<3)|(q>>2) = floor(8.25·q) for 5 bits, (q<<4)|q = 17·q for 4 bits —
// the mode's codes are selected first, then expanded once. (The codes
// themselves must stay a select of q/i: recomputing floor(sum·k + 0.5)
// with a selected k could round differently from the q the diff test saw.)
struct Bases {
  c0: vec3<f32>,
  c1: vec3<f32>,
  b0: vec3<f32>,
  b1: vec3<f32>,
  diff: bool,
};
fn quantise_bases(sum0: vec3<f32>, sum1: vec3<f32>) -> Bases {
  let q0 = floor(sum0 * 3.875 + 0.5);
  let q1 = floor(sum1 * 3.875 + 0.5);
  let d = q1 - q0;
  var o: Bases;
  o.diff = all(d >= vec3<f32>(-4.0)) && all(d <= vec3<f32>(3.0));
  let i0 = floor(sum0 * 1.875 + 0.5);
  let i1 = floor(sum1 * 1.875 + 0.5);
  o.c0 = select(i0, q0, o.diff);
  o.c1 = select(i1, q1, o.diff);
  let k = select(17.0, 8.25, o.diff);
  o.b0 = floor(o.c0 * k);
  o.b1 = floor(o.c1 * k);
  return o;
}

// Subblock error (×3) of table t under the threshold rule, in min form:
// per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) = (a3² − 2·a3·ad) + min(0, x)
// with x = (b3² − a3²) − 2·(b3 − a3)·ad. min(0, x) = (x − |x|)/2, and Σx
// and the a3 part both sum in closed form from sad = Σ ad, so per texel
// only one FMA and one |·| add remain (|·| is a free source modifier):
//   score = 4(a3² + b3²) − (a3 + b3)·sad − ½·Σ|x|
// All terms are integers (or halves) below 2^24 — exact in f32, identical
// to the per-texel min form (−2% GPU; −3% on gray maps, which search twice).
// One vec4 per table (DK = b3² − a3², DM = −2(b3 − a3), C0 = 4(a3² + b3²),
// C1 = −(a3 + b3)): every runtime-indexed lookup also pays a bounds clamp,
// so four scalar arrays cost ~1% more.
const TAB = array<vec4<f32>, 8>(
  vec4<f32>(540.0, -36.0, 2448.0, -30.0),
  vec4<f32>(2376.0, -72.0, 11304.0, -66.0),
  vec4<f32>(6840.0, -120.0, 33192.0, -114.0),
  vec4<f32>(14355.0, -174.0, 69588.0, -165.0),
  vec4<f32>(29484.0, -252.0, 141264.0, -234.0),
  vec4<f32>(52416.0, -336.0, 251136.0, -312.0),
  vec4<f32>(91323.0, -438.0, 443700.0, -417.0),
  vec4<f32>(281520.0, -816.0, 1285128.0, -690.0),
);
fn table_score(au: vec4<f32>, av: vec4<f32>, sad: f32, t: u32) -> f32 {
  let k = TAB[t];
  let xu = au * k.y + k.x;
  let xv = av * k.y + k.x;
  return fma(k.w, sad, k.z) - 0.5 * dot(abs(xu) + abs(xv), ONE4);
}

// Both subblocks of one flip (lumas u, v against base luma lb): cover
// tables and their scores, then the lower neighbours behind ONE branch —
// skipped when both covers are table 0 (the lower neighbour IS the cover
// table; smooth content), branch-free inside so the two scores interleave.
struct PairOut {
  t0: u32,
  t1: u32,
  acc: f32,
};
fn sb_pair(u0: vec4<f32>, v0: vec4<f32>, lbf0: f32, u1: vec4<f32>, v1: vec4<f32>, lbf1: f32) -> PairOut {
  let au0 = abs(u0 - lbf0);
  let av0 = abs(v0 - lbf0);
  let au1 = abs(u1 - lbf1);
  let av1 = abs(v1 - lbf1);
  let mx = vec2<f32>(max(max4(au0), max4(av0)), max(max4(au1), max4(av1)));
  let sad0 = dot(au0 + av0, ONE4);
  let sad1 = dot(au1 + av1, ONE4);
  // cover = #{B3[k] < mx : k < 7}, the first table whose large modifier
  // reaches mx — a binary search over the 7 thresholds.
  let s1 = mx > vec2<f32>(126.0);
  let s2 = mx > select(vec2<f32>(51.0), vec2<f32>(240.0), s1);
  let s3 = mx > select(select(vec2<f32>(24.0), vec2<f32>(87.0), s2), select(vec2<f32>(180.0), vec2<f32>(318.0), s2), s1);
  let cover = select(vec2<u32>(0u), vec2<u32>(4u), s1) + select(vec2<u32>(0u), vec2<u32>(2u), s2) + select(vec2<u32>(0u), vec2<u32>(1u), s3);
  let hi0 = table_score(au0, av0, sad0, cover.x);
  let hi1 = table_score(au1, av1, sad1, cover.y);
  var out: PairOut;
  out.t0 = cover.x;
  out.t1 = cover.y;
  out.acc = hi0 + hi1;
  if (any(cover != vec2<u32>(0u))) {
    let t_lo = max(cover, vec2<u32>(1u)) - vec2<u32>(1u);
    let lo0 = table_score(au0, av0, sad0, t_lo.x);
    let lo1 = table_score(au1, av1, sad1, t_lo.y);
    let w0 = lo0 <= hi0;
    let w1 = lo1 <= hi1;
    out.t0 = select(cover.x, t_lo.x, w0);
    out.t1 = select(cover.y, t_lo.y, w1);
    out.acc = select(hi0, lo0, w0) + select(hi1, lo1, w1);
  }
  return out;
}

// One flip's fit: base quantisation + table search, and its estimate
// (Σ||p||² omitted; sums in the unit domain, hence 2·255 = 510).
struct FlipFit {
  est: f32,
  bases: Bases,
  lb0: f32,
  lb1: f32,
  t0: u32,
  t1: u32,
};
fn fit_flip(
  s0u: vec4<f32>,
  s0v: vec4<f32>,
  s1u: vec4<f32>,
  s1v: vec4<f32>,
  sum0: vec3<f32>,
  sum1: vec3<f32>,
) -> FlipFit {
  var out: FlipFit;
  out.bases = quantise_bases(sum0, sum1);
  let b0 = out.bases.b0;
  let b1 = out.bases.b1;
  out.lb0 = b0.r + b0.g + b0.b;
  out.lb1 = b1.r + b1.g + b1.b;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = dot(b0, 8.0 * b0 - 510.0 * sum0) + dot(b1, 8.0 * b1 - 510.0 * sum1) + pp.acc * (1.0 / 3.0);
  return out;
}

// fit_flip for exactly-gray blocks (r = g = b): the same arithmetic on one
// channel; sum0/sum1 are one channel's subblock sums, as exact integers.
fn fit_gray(
  s0u: vec4<f32>,
  s0v: vec4<f32>,
  s1u: vec4<f32>,
  s1v: vec4<f32>,
  sum0: f32,
  sum1: f32,
) -> FlipFit {
  var out: FlipFit;
  let q0 = floor(sum0 * (31.0 / 2040.0) + 0.5);
  let q1 = floor(sum1 * (31.0 / 2040.0) + 0.5);
  let d = q1 - q0;
  let diff = d >= -4.0 && d <= 3.0;
  let i0 = floor(sum0 * (15.0 / 2040.0) + 0.5);
  let i1 = floor(sum1 * (15.0 / 2040.0) + 0.5);
  let c0 = select(i0, q0, diff);
  let c1 = select(i1, q1, diff);
  out.bases.diff = diff;
  out.bases.c0 = vec3<f32>(c0);
  out.bases.c1 = vec3<f32>(c1);
  let k = select(17.0, 8.25, diff);
  let b0 = floor(c0 * k);
  let b1 = floor(c1 * k);
  out.lb0 = 3.0 * b0;
  out.lb1 = 3.0 * b1;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = 3.0 * (b0 * (8.0 * b0 - 2.0 * sum0) + b1 * (8.0 * b1 - 2.0 * sum1)) + pp.acc * (1.0 / 3.0);
  return out;
}

// One gathered 2×2 quad: per-texel luma (gather order, exact 0..765),
// unit-domain channel sums, and the sums of its right column and bottom row
// (the planar moments' local parts). Gather order: w=(0,0) z=(1,0) x=(0,1)
// y=(1,1). \`gray\` (R = G = B in all four texels) is set by load_quad only.
struct Quad {
  l: vec4<f32>,
  s: vec3<f32>,
  right: vec3<f32>,
  bottom: vec3<f32>,
  gray: bool,
};
fn gather_quad(r: vec4<f32>, g: vec4<f32>, b: vec4<f32>) -> Quad {
  var o: Quad;
  o.l = fma(r, vec4<f32>(255.0), fma(g, vec4<f32>(255.0), b * 255.0));
  o.right = vec3<f32>(r.z + r.y, g.z + g.y, b.z + b.y);
  o.s = o.right + vec3<f32>(r.w + r.x, g.w + g.x, b.w + b.x);
  o.bottom = vec3<f32>(r.x + r.y, g.x + g.y, b.x + b.y);
  return o;
}

// Edge blocks: four clamped texel loads per quad, in gather order (the
// sums then carry the same unit-domain rounding as interior blocks).
fn load_quad(p: vec2<i32>, max_xy: vec2<i32>) -> Quad {
  let a = textureLoad(src_tex, min(p, max_xy), 0);
  let b = textureLoad(src_tex, min(p + vec2<i32>(1, 0), max_xy), 0);
  let c = textureLoad(src_tex, min(p + vec2<i32>(0, 1), max_xy), 0);
  let d = textureLoad(src_tex, min(p + vec2<i32>(1, 1), max_xy), 0);
  let r = vec4<f32>(c.r, d.r, b.r, a.r);
  let g = vec4<f32>(c.g, d.g, b.g, a.g);
  let bl = vec4<f32>(c.b, d.b, b.b, a.b);
  var o = gather_quad(r, g, bl);
  o.gray = all(r == g) && all(g == bl);
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let block_index = gid.y * params.blocks_x + gid.x;
  let base_xy = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Luma by column: col[x][y]. Quadrant q = (x >= 2) | (y >= 2) << 1.
  var col: array<vec4<f32>, 4>;
  var qsum: array<vec3<f32>, 4>;
  // Planar right-hand sides: Σ x·p and Σ y·p (all sums in the unit domain).
  var sxp = vec3<f32>(0.0);
  var syp = vec3<f32>(0.0);
  // Exactly gray (R = G = B in every texel): no chroma, so the gray path
  // below searches both flips on one channel, and R and B share their
  // planar solve (same 6-bit code) — only R (6-bit) and G (7-bit) remain.
  var gray: bool;
  if (u32(base_xy.x) + 4u <= params.width && u32(base_xy.y) + 4u <= params.height) {
    let inv = vec2<f32>(1.0) / vec2<f32>(textureDimensions(src_tex));
    let c0 = (vec2<f32>(base_xy) + 1.0) * inv;
    let r0 = textureGather(0, src_tex, smp, c0);
    let g0 = textureGather(1, src_tex, smp, c0);
    let b0 = textureGather(2, src_tex, smp, c0);
    let r1 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 0));
    let g1 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 0));
    let b1 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 0));
    let r2 = textureGather(0, src_tex, smp, c0, vec2<i32>(0, 2));
    let g2 = textureGather(1, src_tex, smp, c0, vec2<i32>(0, 2));
    let b2 = textureGather(2, src_tex, smp, c0, vec2<i32>(0, 2));
    let r3 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 2));
    let g3 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 2));
    let b3 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 2));
    gray = all(r0 == g0) && all(g0 == b0) && all(r1 == g1) && all(g1 == b1) &&
           all(r2 == g2) && all(g2 == b2) && all(r3 == g3) && all(g3 == b3);
    if (gray) {
      // Lumas and sums from R alone (the gray path reads only the R lanes
      // of qsum/sxp/syp): a third of the colour path's load-side ALU. The
      // luma is rounded: r·765 alone misses 3k by an f32 ulp for 87 of the
      // 256 values (the f16 module's conversion snaps it), and (r·255)·3 is
      // exact but fast-math may refold it into r·765.
      let l0 = round(r0 * 765.0);
      let l1 = round(r1 * 765.0);
      let l2 = round(r2 * 765.0);
      let l3 = round(r3 * 765.0);
      let rt0 = r0.z + r0.y;
      let rt1 = r1.z + r1.y;
      let rt2 = r2.z + r2.y;
      let rt3 = r3.z + r3.y;
      let s0 = rt0 + (r0.w + r0.x);
      let s1 = rt1 + (r1.w + r1.x);
      let s2 = rt2 + (r2.w + r2.x);
      let s3 = rt3 + (r3.w + r3.x);
      qsum[0] = vec3<f32>(s0);
      qsum[1] = vec3<f32>(s1);
      qsum[2] = vec3<f32>(s2);
      qsum[3] = vec3<f32>(s3);
      sxp = vec3<f32>((rt0 + rt1) + (rt2 + rt3) + 2.0 * (s1 + s3));
      syp = vec3<f32>(((r0.x + r0.y) + (r1.x + r1.y)) + ((r2.x + r2.y) + (r3.x + r3.y)) + 2.0 * (s2 + s3));
      col[0] = vec4<f32>(l0.w, l0.x, l2.w, l2.x);
      col[1] = vec4<f32>(l0.z, l0.y, l2.z, l2.y);
      col[2] = vec4<f32>(l1.w, l1.x, l3.w, l3.x);
      col[3] = vec4<f32>(l1.z, l1.y, l3.z, l3.y);
    } else {
      let q0 = gather_quad(r0, g0, b0);
      let q1 = gather_quad(r1, g1, b1);
      let q2 = gather_quad(r2, g2, b2);
      let q3 = gather_quad(r3, g3, b3);
      qsum[0] = q0.s;
      qsum[1] = q1.s;
      qsum[2] = q2.s;
      qsum[3] = q3.s;
      sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
      syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
      col[0] = vec4<f32>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
      col[1] = vec4<f32>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
      col[2] = vec4<f32>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
      col[3] = vec4<f32>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    }
  } else {
    // Edge of a non-multiple-of-4 image: clamp to the last texel.
    let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base_xy, max_xy);
    let q1 = load_quad(base_xy + vec2<i32>(2, 0), max_xy);
    let q2 = load_quad(base_xy + vec2<i32>(0, 2), max_xy);
    let q3 = load_quad(base_xy + vec2<i32>(2, 2), max_xy);
    qsum[0] = q0.s;
    qsum[1] = q1.s;
    qsum[2] = q2.s;
    qsum[3] = q3.s;
    sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
    syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
    col[0] = vec4<f32>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
    col[1] = vec4<f32>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
    col[2] = vec4<f32>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
    col[3] = vec4<f32>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    gray = q0.gray && q1.gray && q2.gray && q3.gray;
  }

  let total = (qsum[0] + qsum[1]) + (qsum[2] + qsum[3]);
  // Right and bottom halves (subblock 1 of flip 0 / flip 1).
  let right = qsum[1] + qsum[3];
  let bottom = qsum[2] + qsum[3];

  var planar_est: f32;
  var qo: vec3<f32>;
  var qh: vec3<f32>;
  var qv: vec3<f32>;
  var bflip = 0u;
  var sel: FlipFit;
  if (gray) {
    // The unit-domain sums carry f32 rounding noise; gray blocks resolve
    // exact est ties (the two flips often tie), so their five scalars are
    // snapped back to the exact integers first.
    let tr = round(total.r * 255.0);
    let r1 = round(right.r * 255.0);
    let b1 = round(bottom.r * 255.0);
    // Planar on two channels: R and B share the 6-bit solve.
    let rB = round(sxp.r * 255.0) * 0.25;
    let rC = round(syp.r * 255.0) * 0.25;
    let rA = tr - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec2<f32>(63.0, 127.0);
    let qo2 = clamp(floor(po * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qh2 = clamp(floor(ph * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qv2 = clamp(floor(pv * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let xk = vec2<f32>(4.0625, 2.015625);
    let eo = floor(qo2 * xk);
    let eh = floor(qh2 * xk);
    let ev = floor(qv2 * xk);
    let gram = 3.5 * (eo * eo + eh * eh + ev * ev) + 0.5 * eo * (eh + ev) + 4.5 * eh * ev;
    let pe = gram - 2.0 * (eo * rA + eh * rB + ev * rC);
    planar_est = 2.0 * pe.x + pe.y + PLANAR_FUDGE;
    qo = qo2.xyx;
    qh = qh2.xyx;
    qv = qv2.xyx;

    let sum1a = r1;
    let sum0a = tr - r1;
    let sum1b = b1;
    let sum0b = tr - b1;
    sel = fit_gray(col[0], col[1], col[2], col[3], sum0a, sum1a);
    let alt = fit_gray(
      vec4<f32>(col[0].xy, col[1].xy),
      vec4<f32>(col[2].xy, col[3].xy),
      vec4<f32>(col[0].zw, col[1].zw),
      vec4<f32>(col[2].zw, col[3].zw),
      sum0b,
      sum1b,
    );
    if (alt.est < sel.est) {
      sel = alt;
      bflip = 1u;
    }
  } else {
    // LSQ plane in closed form: rhs rA = Σ(1 − x/4 − y/4)·p, rB = Σ(x/4)·p,
    // rC = Σ(y/4)·p times the constant inverse Gram matrix (the same
    // coefficient form as the CPU mirror, so rounding ties resolve alike);
    // estimate with the quantised, clamped corners: −2·θ·rhs + θᵀGθ. In
    // the unit domain the corner clamp is a free saturate().
    let rB = sxp * 0.25;
    let rC = syp * 0.25;
    let rA = total - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec3<f32>(63.0, 127.0, 63.0);
    qo = floor(saturate(po) * pmax + 0.5);
    qh = floor(saturate(ph) * pmax + 0.5);
    qv = floor(saturate(pv) * pmax + 0.5);
    // 6-bit expand (q<<2)|(q>>4) = floor(4.0625·q); 7-bit (q<<1)|(q>>6) = floor(2.015625·q).
    let xk = vec3<f32>(4.0625, 2.015625, 4.0625);
    let eo = floor(qo * xk);
    let eh = floor(qh * xk);
    let ev = floor(qv * xk);
    // θᵀGθ − 2θ·rhs in Horner form (rhs scaled back to 0..255 units).
    let mA = -510.0 * rA;
    let mB = -510.0 * rB;
    let mC = -510.0 * rC;
    let pe = eo * (3.5 * eo + 0.5 * (eh + ev) + mA) + eh * (3.5 * eh + 4.5 * ev + mB) + ev * (3.5 * ev + mC);
    planar_est = dot(pe, ONE3) + PLANAR_FUDGE;

    // Flip 0 splits columns (subblock 1 = right half), flip 1 splits rows
    // (subblock 1 = bottom half). Per flip, the preselect residual minus
    // flip-independent terms: with the halves' difference Δ = s0 − s1 and
    // δ = Σ_c Δ_c, −Σ||s||²/8 + κ·(Σℓ)²/24 over the two subblocks is
    // (κ·δ² − 3·||Δ||²)/48 plus a flip-independent constant.
    let da = total - 2.0 * right;
    let db = total - 2.0 * bottom;
    let la = dot(da, ONE3);
    let lb = dot(db, ONE3);
    let res_a = KAPPA * la * la - 3.0 * dot(da, da);
    let res_b = KAPPA * lb * lb - 3.0 * dot(db, db);
    let fb = res_b < res_a;
    bflip = select(0u, 1u, fb);
    let sum1 = select(right, bottom, fb);
    // sb_pair is order-blind within a subblock: rows 0-1 of columns 0-1 are
    // in subblock 0 and rows 2-3 of columns 2-3 in subblock 1 for either
    // flip, so only the other two half-columns swap (8 selects, not 16).
    let cz = vec4<f32>(col[0].zw, col[1].zw);
    let cx = vec4<f32>(col[2].xy, col[3].xy);
    sel = fit_flip(
      vec4<f32>(col[0].xy, col[1].xy),
      select(cz, cx, fb),
      vec4<f32>(col[2].zw, col[3].zw),
      select(cx, cz, fb),
      total - sum1,
      sum1,
    );
  }

  // ------------------------------------------------------------ packing --
  var hi: u32;
  var lo: u32;
  if (sel.est <= planar_est) {
    let t0 = sel.t0;
    let t1 = sel.t1;
    // Per channel byte: differential = base5 << 3 | (delta & 7), individual
    // = base4a << 4 | base4b — built in float, converted once (MAGIC).
    let dfl = sel.bases.diff;
    let dd = sel.bases.c1 - sel.bases.c0;
    let low = select(sel.bases.c1, select(dd, dd + 8.0, dd < vec3<f32>(0.0)), dfl);
    let bytes = bitcast<vec3<u32>>(fma(sel.bases.c0, vec3<f32>(select(16.0, 8.0, dfl)), low) + MAGIC);
    hi = (bytes.r << 24u) | (bytes.g << 16u) | (bytes.b << 8u) | (t0 << 5u) | (t1 << 2u) | select(0u, 2u, dfl) | bflip;
    // Wire indices, column by column (bit x·4 + y): flip 0 gives columns
    // 0,1 subblock 0; flip 1 gives rows 0,1 (lanes x, y) subblock 0.
    // LSB = large modifier, MSB = negative.
    let fb = bflip == 1u;
    let lb0 = sel.lb0;
    let lb1 = sel.lb1;
    let th0 = THR[t0];
    let th1 = THR[t1];
    let lb_rows = vec4<f32>(lb0, lb0, lb1, lb1);
    let th_rows = vec4<f32>(th0, th0, th1, th1);
    let lb_l = select(vec4<f32>(lb0), lb_rows, fb);
    let lb_r = select(vec4<f32>(lb1), lb_rows, fb);
    let th_l = select(vec4<f32>(th0), th_rows, fb);
    let th_r = select(vec4<f32>(th1), th_rows, fb);
    // Unrolled by hand (~1% over the equivalent 4-iteration loop).
    var lsb = 0u;
    var msb = 0u;
    {
      let d = col[0] - lb_l;
      let bits = vec4<u32>(1u, 2u, 4u, 8u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[1] - lb_l;
      let bits = vec4<u32>(16u, 32u, 64u, 128u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[2] - lb_r;
      let bits = vec4<u32>(256u, 512u, 1024u, 2048u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[3] - lb_r;
      let bits = vec4<u32>(4096u, 8192u, 16384u, 32768u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    lo = lsb | (msb << 16u);
  } else {
    let pi = bitcast<vec4<u32>>(vec4<f32>(qo, qh.r) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
    let ro = pi.x; let go = pi.y; let bo = pi.z; let rh = pi.w;
    // ETC1-view overflow fixes. R and G fields read as base + signed 3-bit
    // delta (x >> 3, x & 7) must stay in [0, 31]: signed3(v) = (v ^ 4) − 4.
    let xr = (ro << 1u) | (go >> 6u);
    let xg = ((go & 63u) << 1u) | (bo >> 5u);
    let r_fix = select(0u, 0x80000000u, (xr >> 3u) + ((xr & 7u) ^ 4u) < 4u);
    let g_fix = select(0u, 0x800000u, (xg >> 3u) + ((xg & 7u) ^ 4u) < 4u);
    // B must overflow: bits 47-45 = 111 with bit 42 = 0 when p + q >= 4,
    // else 000 with bit 42 = 1.
    let b_fix = select(0x400u, 0xE000u, ((bo >> 3u) & 3u) + ((bo >> 1u) & 3u) >= 4u);
    // go + (go & 64) moves GO bit 6 up one place (bit 24; bit 23 is g_fix);
    // rh + (rh & 62) spreads RH around the diff bit.
    hi = r_fix | (ro << 25u) | ((go + (go & 64u)) << 17u) | g_fix
       | ((bo & 32u) << 11u) | ((bo & 24u) << 8u) | ((bo & 7u) << 7u) | b_fix
       | (rh + (rh & 62u)) | 2u;
    // GH·2^25 | BH·2^19 | RV·2^13 | GV·2^6 | BV: two exact float field sums.
    lo = (bitcast<u32>(fma(qh.g, 64.0, qh.b) + MAGIC) << 19u) | (bitcast<u32>(fma(fma(qv.r, 128.0, qv.g), 64.0, qv.b) + MAGIC) ^ MAGIC_BITS);
  }

  dst[block_index] = vec2<u32>(bswap(hi), bswap(lo));
}
`,rf=`// ETC2 RGB8 compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte ETC2 RGB8 block
// written as 2 x u32 into the destination storage buffer. ETC2 blocks are
// big-endian on the wire (byte 0 = bits 63..56), so both words are byte-
// swapped on the way out. This is the f16 module; etc2.wgsl is the f32
// fallback with the same algorithm.
//
// EXACT-VALUE f16: unlike the other formats' f16 fast paths (which accept
// float rounding in a [0,1] domain), the f16 values here are integers (or
// half-integers) that f16 represents exactly — per-texel lumas and base
// lumas (<= 765), luma deviations |D| (<= 765) and the index thresholds
// (<= 345, halves included) all sit below f16's exactness limits. Sums,
// scores and estimates stay f32 (they reach ~1e6). Where the sampler's
// unorm→float conversion is exact (verified on Apple/metal-3), the f16 and
// f32 modules are BYTE-IDENTICAL; elsewhere they can differ only on exact
// decision ties. f16 buys register space (the 16 lumas are 4 × vec4<f16>)
// and measured 1-3% faster than the f32 module on Apple.
//
// ALGORITHM — scalar-luma selection:
//
//   • The ETC1 modifier is a SCALAR shift along (1,1,1), so per texel
//     err(m) = ||e||² − 2mD + 3m² with D = luma(p) − luma(base), where
//     luma(x) = x.r+x.g+x.b. Selection therefore needs only |D| threshold
//     tests, and Σ||e||² per subblock is O(1) from the quadrant sums. The
//     block-constant Σ||p||² is dropped from EVERY estimate (ETC1 flips and
//     planar alike): only differences between estimates are ever used.
//     The estimate is exact for unclamped decode and an upper bound on the
//     true clamped error.
//   • Loads: 4 textureGather quads × R,G,B for interior blocks (the gather
//     point, normalised by the PHYSICAL texture size, sits exactly between
//     the quad's texel centres, the other three quads by constant texel
//     offsets; interior quads never touch the zeroed padding strip). Blocks
//     straddling the edge of a non-multiple-of-4 image build the same quads
//     from clamped per-texel loads — never a runtime-indexed loop: one that
//     wrote col[x][y]/qsum[q] cost ~2% on EVERY block. Lumas are kept as 4
//     COLUMN vectors — wire pixel order is x·4 + y — so both flips' half-
//     blocks and the index packing use only constant indexing.
//   • Channel sums stay in the sampler's UNIT domain: the ×255 lives in
//     the constants that consume them (quantisers, estimates), not in 48
//     per-texel multiplies (−3..4% GPU). Lumas are exact integers (one FMA
//     chain per texel). The unit sums carry f32 rounding noise, which only
//     moves exact decision ties (quality-neutral: ~0.1-0.5% of colour
//     blocks change bytes, ΔPSNR ±0.001 dB); the gray path, where the two
//     flips often tie exactly, rounds its five scalars back to integers
//     and stays byte-identical to the integer-domain form.
//   • Flip preselect, O(1): per subblock the residual after continuous luma
//     modulation is within-variance − κ·(luma variance)/3, κ = 0.9. κ = 1
//     is the exact chroma residual; keeping a tenth of the luma variance
//     prefers the split with less luma spread for the 4-level tables to
//     cover (+0.07-0.10 dB on photo colour vs κ = 1, free). Only the chosen
//     flip is searched. Evaluated in half-difference form (only the two
//     halves' difference varies between flips; −1..2% GPU).
//   • Exactly-gray blocks (R = G = B in every texel, tested on the raw
//     gathers before any luma or sum is formed; their lumas and sums then
//     come from R alone — a third of the load-side ALU, −4..5% on gray
//     maps) have no chroma to steer the preselect, so both flips
//     are scored — worth ~0.3 dB on roughness/AO content over any O(1)
//     proxy tried (luma variance, luma range, squared range all land at
//     −0.30 dB; deciding the flip on the cover table's score alone loses
//     0.3-0.5 dB). They use a one-channel copy of the fit (fit_gray), the
//     second flip is a separate straight-line call (the older
//     single-call-site loop cost 7-9% even on colour content that never ran
//     its second iteration), and their planar solve runs on two channels:
//     R and B share the 6-bit code, G takes the 7-bit one (−4..5% on gray
//     maps).
//     Widening the second evaluation to chroma near-ties (the previous
//     rule) cost 12-25% on colour textures through warp divergence for
//     ≤ 0.015 dB.
//   • Table search is pruned to two candidates — the table whose LARGE
//     magnitude covers max|D| and its lower neighbour (outlier hedge).
//     One candidate loses ~0.7-2.9 dB; all eight gain ≤ 0.05 dB. Scores use
//     the min form: per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) is the
//     threshold rule exactly, summed as an |x| form (see table_score). A flip's
//     two subblocks are searched together (sb_pair): the lower-neighbour
//     scores sit behind ONE branch, skipped when both covers are table 0 —
//     then the lower neighbour IS the cover table. Smooth content skips it
//     wholesale (−9..16% on displacement maps at 2K/4K); a per-subblock
//     branch cost 2-4% on noisy content by splitting the score pair.
//   • NO base refit (worth ~0.2 dB on photo colour for ≥ 13% GPU).
//   • PLANAR runs unconditionally: the LSQ solve is O(1) from the block sum
//     and the first moments Σx·p, Σy·p (the Gram inverse of the fixed
//     sample positions is a constant; folding it into fewer coefficients
//     saved ~1% but resolved rounding ties unlike the CPU mirror on ~9% of
//     the colour card's blocks), and its residual is the closed form
//     −2·θ·rhs + θᵀGθ evaluated with the QUANTISED, clamped corners —
//     clamp-aware, which a continuous-corner estimate is not. Gating the
//     quantised evaluation on the continuous plane's residual (an exact
//     lower bound) is byte-identical but measured 0-1%: ~half the warps
//     still hold a block that needs it.
//   • T and H modes are decoded by hardware but never emitted — their win
//     is limited to two-chroma-cluster blocks and needs a clustering pass.
//
// Numeric notes: every m3 in A3/B3 is divisible by 3 so m = m3/3 is exact;
// the table-search terms are integer sums held exactly in f32 (< 2^24).

enable f16;

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

const A3  = array<f32, 8>(6.0, 15.0, 27.0, 39.0, 54.0, 72.0, 99.0, 141.0);
const B3  = array<f32, 8>(24.0, 51.0, 87.0, 126.0, 180.0, 240.0, 318.0, 549.0);
const THR = array<f32, 8>(15.0, 33.0, 57.0, 82.5, 117.0, 156.0, 208.5, 345.0);

// Planar's closed-form estimate models the QUANTISED corners exactly; only
// decode's floor-rounding (±½ per sample) is unmodelled. This small bias
// keeps near-ties on the predictable ETC1 side.
const PLANAR_FUDGE = 8.0;
// Fraction of the luma variance the flip preselect treats as absorbed.
const KAPPA = 0.9;
const ONE3 = vec3<f32>(1.0);
const ONE4 = vec4<f32>(1.0);
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x, and a left shift by
// >= 8 drops the exponent bits on its own. WGSL's u32(f32) is a SATURATING
// conversion (compares + selects around the convert): packing's 15 of them
// cost ~2.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn bswap(x: u32) -> u32 {
  let t = ((x & 0x00ff00ffu) << 8u) | ((x >> 8u) & 0x00ff00ffu);
  return (t << 16u) | (t >> 16u);
}

fn max4(v: vec4<f16>) -> f16 {
  return max(max(v.x, v.y), max(v.z, v.w));
}

// Base colours from subblock SUMS (8 texels each, unit domain: 31·255/2040
// = 3.875, 15·255/2040 = 1.875): codes (as floats) and their 8-bit
// expansions. Differential mode when the 5-bit codes are within
// the 3-bit delta range, else individual 4-bit. Expansions in float:
// (q<<3)|(q>>2) = floor(8.25·q) for 5 bits, (q<<4)|q = 17·q for 4 bits —
// the mode's codes are selected first, then expanded once. (The codes
// themselves must stay a select of q/i: recomputing floor(sum·k + 0.5)
// with a selected k could round differently from the q the diff test saw.)
struct Bases {
  c0: vec3<f32>,
  c1: vec3<f32>,
  b0: vec3<f32>,
  b1: vec3<f32>,
  diff: bool,
};
fn quantise_bases(sum0: vec3<f32>, sum1: vec3<f32>) -> Bases {
  let q0 = floor(sum0 * 3.875 + 0.5);
  let q1 = floor(sum1 * 3.875 + 0.5);
  let d = q1 - q0;
  var o: Bases;
  o.diff = all(d >= vec3<f32>(-4.0)) && all(d <= vec3<f32>(3.0));
  let i0 = floor(sum0 * 1.875 + 0.5);
  let i1 = floor(sum1 * 1.875 + 0.5);
  o.c0 = select(i0, q0, o.diff);
  o.c1 = select(i1, q1, o.diff);
  let k = select(17.0, 8.25, o.diff);
  o.b0 = floor(o.c0 * k);
  o.b1 = floor(o.c1 * k);
  return o;
}

// Subblock error (×3) of table t under the threshold rule, in min form:
// per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) = (a3² − 2·a3·ad) + min(0, x)
// with x = (b3² − a3²) − 2·(b3 − a3)·ad. min(0, x) = (x − |x|)/2, and Σx
// and the a3 part both sum in closed form from sad = Σ ad, so per texel
// only one FMA and one |·| add remain (|·| is a free source modifier):
//   score = 4(a3² + b3²) − (a3 + b3)·sad − ½·Σ|x|
// All terms are integers (or halves) below 2^24 — exact in f32, identical
// to the per-texel min form (−2% GPU; −3% on gray maps, which search twice).
// One vec4 per table (DK = b3² − a3², DM = −2(b3 − a3), C0 = 4(a3² + b3²),
// C1 = −(a3 + b3)): every runtime-indexed lookup also pays a bounds clamp,
// so four scalar arrays cost ~1% more.
const TAB = array<vec4<f32>, 8>(
  vec4<f32>(540.0, -36.0, 2448.0, -30.0),
  vec4<f32>(2376.0, -72.0, 11304.0, -66.0),
  vec4<f32>(6840.0, -120.0, 33192.0, -114.0),
  vec4<f32>(14355.0, -174.0, 69588.0, -165.0),
  vec4<f32>(29484.0, -252.0, 141264.0, -234.0),
  vec4<f32>(52416.0, -336.0, 251136.0, -312.0),
  vec4<f32>(91323.0, -438.0, 443700.0, -417.0),
  vec4<f32>(281520.0, -816.0, 1285128.0, -690.0),
);
fn table_score(au: vec4<f32>, av: vec4<f32>, sad: f32, t: u32) -> f32 {
  let k = TAB[t];
  let xu = au * k.y + k.x;
  let xv = av * k.y + k.x;
  return fma(k.w, sad, k.z) - 0.5 * dot(abs(xu) + abs(xv), ONE4);
}

// Both subblocks of one flip (lumas u, v against base luma lb): cover
// tables and their scores, then the lower neighbours behind ONE branch —
// skipped when both covers are table 0 (the lower neighbour IS the cover
// table; smooth content), branch-free inside so the two scores interleave.
// |D| is exact in f16; the scores need f32.
struct PairOut {
  t0: u32,
  t1: u32,
  acc: f32,
};
fn sb_pair(u0: vec4<f16>, v0: vec4<f16>, lbf0: f32, u1: vec4<f16>, v1: vec4<f16>, lbf1: f32) -> PairOut {
  let lb0 = f16(lbf0);
  let lb1 = f16(lbf1);
  let ah0 = abs(u0 - lb0);
  let bh0 = abs(v0 - lb0);
  let ah1 = abs(u1 - lb1);
  let bh1 = abs(v1 - lb1);
  let mx = vec2<f16>(max(max4(ah0), max4(bh0)), max(max4(ah1), max4(bh1)));
  let au0 = vec4<f32>(ah0);
  let av0 = vec4<f32>(bh0);
  let au1 = vec4<f32>(ah1);
  let av1 = vec4<f32>(bh1);
  let sad0 = dot(au0 + av0, ONE4);
  let sad1 = dot(au1 + av1, ONE4);
  // cover = #{B3[k] < mx : k < 7}, the first table whose large modifier
  // reaches mx — a binary search over the 7 thresholds.
  let s1 = mx > vec2<f16>(126.0h);
  let s2 = mx > select(vec2<f16>(51.0h), vec2<f16>(240.0h), s1);
  let s3 = mx > select(select(vec2<f16>(24.0h), vec2<f16>(87.0h), s2), select(vec2<f16>(180.0h), vec2<f16>(318.0h), s2), s1);
  let cover = select(vec2<u32>(0u), vec2<u32>(4u), s1) + select(vec2<u32>(0u), vec2<u32>(2u), s2) + select(vec2<u32>(0u), vec2<u32>(1u), s3);
  let hi0 = table_score(au0, av0, sad0, cover.x);
  let hi1 = table_score(au1, av1, sad1, cover.y);
  var out: PairOut;
  out.t0 = cover.x;
  out.t1 = cover.y;
  out.acc = hi0 + hi1;
  if (any(cover != vec2<u32>(0u))) {
    let t_lo = max(cover, vec2<u32>(1u)) - vec2<u32>(1u);
    let lo0 = table_score(au0, av0, sad0, t_lo.x);
    let lo1 = table_score(au1, av1, sad1, t_lo.y);
    let w0 = lo0 <= hi0;
    let w1 = lo1 <= hi1;
    out.t0 = select(cover.x, t_lo.x, w0);
    out.t1 = select(cover.y, t_lo.y, w1);
    out.acc = select(hi0, lo0, w0) + select(hi1, lo1, w1);
  }
  return out;
}

// One flip's fit: base quantisation + table search, and its estimate
// (Σ||p||² omitted; sums in the unit domain, hence 2·255 = 510).
struct FlipFit {
  est: f32,
  bases: Bases,
  lb0: f32,
  lb1: f32,
  t0: u32,
  t1: u32,
};
fn fit_flip(
  s0u: vec4<f16>,
  s0v: vec4<f16>,
  s1u: vec4<f16>,
  s1v: vec4<f16>,
  sum0: vec3<f32>,
  sum1: vec3<f32>,
) -> FlipFit {
  var out: FlipFit;
  out.bases = quantise_bases(sum0, sum1);
  let b0 = out.bases.b0;
  let b1 = out.bases.b1;
  out.lb0 = b0.r + b0.g + b0.b;
  out.lb1 = b1.r + b1.g + b1.b;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = dot(b0, 8.0 * b0 - 510.0 * sum0) + dot(b1, 8.0 * b1 - 510.0 * sum1) + pp.acc * (1.0 / 3.0);
  return out;
}

// fit_flip for exactly-gray blocks (r = g = b): the same arithmetic on one
// channel; sum0/sum1 are one channel's subblock sums, as exact integers.
fn fit_gray(
  s0u: vec4<f16>,
  s0v: vec4<f16>,
  s1u: vec4<f16>,
  s1v: vec4<f16>,
  sum0: f32,
  sum1: f32,
) -> FlipFit {
  var out: FlipFit;
  let q0 = floor(sum0 * (31.0 / 2040.0) + 0.5);
  let q1 = floor(sum1 * (31.0 / 2040.0) + 0.5);
  let d = q1 - q0;
  let diff = d >= -4.0 && d <= 3.0;
  let i0 = floor(sum0 * (15.0 / 2040.0) + 0.5);
  let i1 = floor(sum1 * (15.0 / 2040.0) + 0.5);
  let c0 = select(i0, q0, diff);
  let c1 = select(i1, q1, diff);
  out.bases.diff = diff;
  out.bases.c0 = vec3<f32>(c0);
  out.bases.c1 = vec3<f32>(c1);
  let k = select(17.0, 8.25, diff);
  let b0 = floor(c0 * k);
  let b1 = floor(c1 * k);
  out.lb0 = 3.0 * b0;
  out.lb1 = 3.0 * b1;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = 3.0 * (b0 * (8.0 * b0 - 2.0 * sum0) + b1 * (8.0 * b1 - 2.0 * sum1)) + pp.acc * (1.0 / 3.0);
  return out;
}

// One gathered 2×2 quad: per-texel luma (gather order, exact 0..765),
// unit-domain channel sums, and the sums of its right column and bottom row
// (the planar moments' local parts). Gather order: w=(0,0) z=(1,0) x=(0,1)
// y=(1,1). \`gray\` (R = G = B in all four texels) is set by load_quad only.
struct Quad {
  l: vec4<f16>,
  s: vec3<f32>,
  right: vec3<f32>,
  bottom: vec3<f32>,
  gray: bool,
};
fn gather_quad(r: vec4<f32>, g: vec4<f32>, b: vec4<f32>) -> Quad {
  var o: Quad;
  o.l = vec4<f16>(fma(r, vec4<f32>(255.0), fma(g, vec4<f32>(255.0), b * 255.0)));
  o.right = vec3<f32>(r.z + r.y, g.z + g.y, b.z + b.y);
  o.s = o.right + vec3<f32>(r.w + r.x, g.w + g.x, b.w + b.x);
  o.bottom = vec3<f32>(r.x + r.y, g.x + g.y, b.x + b.y);
  return o;
}

// Edge blocks: four clamped texel loads per quad, in gather order (the
// sums then carry the same unit-domain rounding as interior blocks).
fn load_quad(p: vec2<i32>, max_xy: vec2<i32>) -> Quad {
  let a = textureLoad(src_tex, min(p, max_xy), 0);
  let b = textureLoad(src_tex, min(p + vec2<i32>(1, 0), max_xy), 0);
  let c = textureLoad(src_tex, min(p + vec2<i32>(0, 1), max_xy), 0);
  let d = textureLoad(src_tex, min(p + vec2<i32>(1, 1), max_xy), 0);
  let r = vec4<f32>(c.r, d.r, b.r, a.r);
  let g = vec4<f32>(c.g, d.g, b.g, a.g);
  let bl = vec4<f32>(c.b, d.b, b.b, a.b);
  var o = gather_quad(r, g, bl);
  o.gray = all(r == g) && all(g == bl);
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let block_index = gid.y * params.blocks_x + gid.x;
  let base_xy = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Luma by column: col[x][y]. Quadrant q = (x >= 2) | (y >= 2) << 1.
  var col: array<vec4<f16>, 4>;
  var qsum: array<vec3<f32>, 4>;
  // Planar right-hand sides: Σ x·p and Σ y·p (all sums in the unit domain).
  var sxp = vec3<f32>(0.0);
  var syp = vec3<f32>(0.0);
  // Exactly gray (R = G = B in every texel): no chroma, so the gray path
  // below searches both flips on one channel, and R and B share their
  // planar solve (same 6-bit code) — only R (6-bit) and G (7-bit) remain.
  var gray: bool;
  if (u32(base_xy.x) + 4u <= params.width && u32(base_xy.y) + 4u <= params.height) {
    let inv = vec2<f32>(1.0) / vec2<f32>(textureDimensions(src_tex));
    let c0 = (vec2<f32>(base_xy) + 1.0) * inv;
    let r0 = textureGather(0, src_tex, smp, c0);
    let g0 = textureGather(1, src_tex, smp, c0);
    let b0 = textureGather(2, src_tex, smp, c0);
    let r1 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 0));
    let g1 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 0));
    let b1 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 0));
    let r2 = textureGather(0, src_tex, smp, c0, vec2<i32>(0, 2));
    let g2 = textureGather(1, src_tex, smp, c0, vec2<i32>(0, 2));
    let b2 = textureGather(2, src_tex, smp, c0, vec2<i32>(0, 2));
    let r3 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 2));
    let g3 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 2));
    let b3 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 2));
    gray = all(r0 == g0) && all(g0 == b0) && all(r1 == g1) && all(g1 == b1) &&
           all(r2 == g2) && all(g2 == b2) && all(r3 == g3) && all(g3 == b3);
    if (gray) {
      // Lumas and sums from R alone (the gray path reads only the R lanes
      // of qsum/sxp/syp): a third of the colour path's load-side ALU.
      let l0 = vec4<f16>(r0 * 765.0);
      let l1 = vec4<f16>(r1 * 765.0);
      let l2 = vec4<f16>(r2 * 765.0);
      let l3 = vec4<f16>(r3 * 765.0);
      let rt0 = r0.z + r0.y;
      let rt1 = r1.z + r1.y;
      let rt2 = r2.z + r2.y;
      let rt3 = r3.z + r3.y;
      let s0 = rt0 + (r0.w + r0.x);
      let s1 = rt1 + (r1.w + r1.x);
      let s2 = rt2 + (r2.w + r2.x);
      let s3 = rt3 + (r3.w + r3.x);
      qsum[0] = vec3<f32>(s0);
      qsum[1] = vec3<f32>(s1);
      qsum[2] = vec3<f32>(s2);
      qsum[3] = vec3<f32>(s3);
      sxp = vec3<f32>((rt0 + rt1) + (rt2 + rt3) + 2.0 * (s1 + s3));
      syp = vec3<f32>(((r0.x + r0.y) + (r1.x + r1.y)) + ((r2.x + r2.y) + (r3.x + r3.y)) + 2.0 * (s2 + s3));
      col[0] = vec4<f16>(l0.w, l0.x, l2.w, l2.x);
      col[1] = vec4<f16>(l0.z, l0.y, l2.z, l2.y);
      col[2] = vec4<f16>(l1.w, l1.x, l3.w, l3.x);
      col[3] = vec4<f16>(l1.z, l1.y, l3.z, l3.y);
    } else {
      let q0 = gather_quad(r0, g0, b0);
      let q1 = gather_quad(r1, g1, b1);
      let q2 = gather_quad(r2, g2, b2);
      let q3 = gather_quad(r3, g3, b3);
      qsum[0] = q0.s;
      qsum[1] = q1.s;
      qsum[2] = q2.s;
      qsum[3] = q3.s;
      sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
      syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
      col[0] = vec4<f16>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
      col[1] = vec4<f16>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
      col[2] = vec4<f16>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
      col[3] = vec4<f16>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    }
  } else {
    // Edge of a non-multiple-of-4 image: clamp to the last texel.
    let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base_xy, max_xy);
    let q1 = load_quad(base_xy + vec2<i32>(2, 0), max_xy);
    let q2 = load_quad(base_xy + vec2<i32>(0, 2), max_xy);
    let q3 = load_quad(base_xy + vec2<i32>(2, 2), max_xy);
    qsum[0] = q0.s;
    qsum[1] = q1.s;
    qsum[2] = q2.s;
    qsum[3] = q3.s;
    sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
    syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
    col[0] = vec4<f16>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
    col[1] = vec4<f16>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
    col[2] = vec4<f16>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
    col[3] = vec4<f16>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    gray = q0.gray && q1.gray && q2.gray && q3.gray;
  }

  let total = (qsum[0] + qsum[1]) + (qsum[2] + qsum[3]);
  // Right and bottom halves (subblock 1 of flip 0 / flip 1).
  let right = qsum[1] + qsum[3];
  let bottom = qsum[2] + qsum[3];

  var planar_est: f32;
  var qo: vec3<f32>;
  var qh: vec3<f32>;
  var qv: vec3<f32>;
  var bflip = 0u;
  var sel: FlipFit;
  if (gray) {
    // The unit-domain sums carry f32 rounding noise; gray blocks resolve
    // exact est ties (the two flips often tie), so their five scalars are
    // snapped back to the exact integers first.
    let tr = round(total.r * 255.0);
    let r1 = round(right.r * 255.0);
    let b1 = round(bottom.r * 255.0);
    // Planar on two channels: R and B share the 6-bit solve.
    let rB = round(sxp.r * 255.0) * 0.25;
    let rC = round(syp.r * 255.0) * 0.25;
    let rA = tr - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec2<f32>(63.0, 127.0);
    let qo2 = clamp(floor(po * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qh2 = clamp(floor(ph * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qv2 = clamp(floor(pv * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let xk = vec2<f32>(4.0625, 2.015625);
    let eo = floor(qo2 * xk);
    let eh = floor(qh2 * xk);
    let ev = floor(qv2 * xk);
    let gram = 3.5 * (eo * eo + eh * eh + ev * ev) + 0.5 * eo * (eh + ev) + 4.5 * eh * ev;
    let pe = gram - 2.0 * (eo * rA + eh * rB + ev * rC);
    planar_est = 2.0 * pe.x + pe.y + PLANAR_FUDGE;
    qo = qo2.xyx;
    qh = qh2.xyx;
    qv = qv2.xyx;

    let sum1a = r1;
    let sum0a = tr - r1;
    let sum1b = b1;
    let sum0b = tr - b1;
    sel = fit_gray(col[0], col[1], col[2], col[3], sum0a, sum1a);
    let alt = fit_gray(
      vec4<f16>(col[0].xy, col[1].xy),
      vec4<f16>(col[2].xy, col[3].xy),
      vec4<f16>(col[0].zw, col[1].zw),
      vec4<f16>(col[2].zw, col[3].zw),
      sum0b,
      sum1b,
    );
    if (alt.est < sel.est) {
      sel = alt;
      bflip = 1u;
    }
  } else {
    // LSQ plane in closed form: rhs rA = Σ(1 − x/4 − y/4)·p, rB = Σ(x/4)·p,
    // rC = Σ(y/4)·p times the constant inverse Gram matrix (the same
    // coefficient form as the CPU mirror, so rounding ties resolve alike);
    // estimate with the quantised, clamped corners: −2·θ·rhs + θᵀGθ. In
    // the unit domain the corner clamp is a free saturate().
    let rB = sxp * 0.25;
    let rC = syp * 0.25;
    let rA = total - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec3<f32>(63.0, 127.0, 63.0);
    qo = floor(saturate(po) * pmax + 0.5);
    qh = floor(saturate(ph) * pmax + 0.5);
    qv = floor(saturate(pv) * pmax + 0.5);
    // 6-bit expand (q<<2)|(q>>4) = floor(4.0625·q); 7-bit (q<<1)|(q>>6) = floor(2.015625·q).
    let xk = vec3<f32>(4.0625, 2.015625, 4.0625);
    let eo = floor(qo * xk);
    let eh = floor(qh * xk);
    let ev = floor(qv * xk);
    // θᵀGθ − 2θ·rhs in Horner form (rhs scaled back to 0..255 units).
    let mA = -510.0 * rA;
    let mB = -510.0 * rB;
    let mC = -510.0 * rC;
    let pe = eo * (3.5 * eo + 0.5 * (eh + ev) + mA) + eh * (3.5 * eh + 4.5 * ev + mB) + ev * (3.5 * ev + mC);
    planar_est = dot(pe, ONE3) + PLANAR_FUDGE;

    // Flip 0 splits columns (subblock 1 = right half), flip 1 splits rows
    // (subblock 1 = bottom half). Per flip, the preselect residual minus
    // flip-independent terms: with the halves' difference Δ = s0 − s1 and
    // δ = Σ_c Δ_c, −Σ||s||²/8 + κ·(Σℓ)²/24 over the two subblocks is
    // (κ·δ² − 3·||Δ||²)/48 plus a flip-independent constant.
    let da = total - 2.0 * right;
    let db = total - 2.0 * bottom;
    let la = dot(da, ONE3);
    let lb = dot(db, ONE3);
    let res_a = KAPPA * la * la - 3.0 * dot(da, da);
    let res_b = KAPPA * lb * lb - 3.0 * dot(db, db);
    let fb = res_b < res_a;
    bflip = select(0u, 1u, fb);
    let sum1 = select(right, bottom, fb);
    // sb_pair is order-blind within a subblock: rows 0-1 of columns 0-1 are
    // in subblock 0 and rows 2-3 of columns 2-3 in subblock 1 for either
    // flip, so only the other two half-columns swap (8 selects, not 16).
    let cz = vec4<f16>(col[0].zw, col[1].zw);
    let cx = vec4<f16>(col[2].xy, col[3].xy);
    sel = fit_flip(
      vec4<f16>(col[0].xy, col[1].xy),
      select(cz, cx, fb),
      vec4<f16>(col[2].zw, col[3].zw),
      select(cx, cz, fb),
      total - sum1,
      sum1,
    );
  }

  // ------------------------------------------------------------ packing --
  var hi: u32;
  var lo: u32;
  if (sel.est <= planar_est) {
    let t0 = sel.t0;
    let t1 = sel.t1;
    // Per channel byte: differential = base5 << 3 | (delta & 7), individual
    // = base4a << 4 | base4b — built in float, converted once (MAGIC).
    let dfl = sel.bases.diff;
    let dd = sel.bases.c1 - sel.bases.c0;
    let low = select(sel.bases.c1, select(dd, dd + 8.0, dd < vec3<f32>(0.0)), dfl);
    let bytes = bitcast<vec3<u32>>(fma(sel.bases.c0, vec3<f32>(select(16.0, 8.0, dfl)), low) + MAGIC);
    hi = (bytes.r << 24u) | (bytes.g << 16u) | (bytes.b << 8u) | (t0 << 5u) | (t1 << 2u) | select(0u, 2u, dfl) | bflip;
    // Wire indices, column by column (bit x·4 + y): flip 0 gives columns
    // 0,1 subblock 0; flip 1 gives rows 0,1 (lanes x, y) subblock 0.
    // LSB = large modifier, MSB = negative.
    let fb = bflip == 1u;
    let lb0 = f16(sel.lb0);
    let lb1 = f16(sel.lb1);
    let th0 = f16(THR[t0]);
    let th1 = f16(THR[t1]);
    let lb_rows = vec4<f16>(lb0, lb0, lb1, lb1);
    let th_rows = vec4<f16>(th0, th0, th1, th1);
    let lb_l = select(vec4<f16>(lb0), lb_rows, fb);
    let lb_r = select(vec4<f16>(lb1), lb_rows, fb);
    let th_l = select(vec4<f16>(th0), th_rows, fb);
    let th_r = select(vec4<f16>(th1), th_rows, fb);
    // Unrolled by hand (~1% over the equivalent 4-iteration loop).
    var lsb = 0u;
    var msb = 0u;
    {
      let d = col[0] - lb_l;
      let bits = vec4<u32>(1u, 2u, 4u, 8u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[1] - lb_l;
      let bits = vec4<u32>(16u, 32u, 64u, 128u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[2] - lb_r;
      let bits = vec4<u32>(256u, 512u, 1024u, 2048u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[3] - lb_r;
      let bits = vec4<u32>(4096u, 8192u, 16384u, 32768u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    lo = lsb | (msb << 16u);
  } else {
    let pi = bitcast<vec4<u32>>(vec4<f32>(qo, qh.r) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
    let ro = pi.x; let go = pi.y; let bo = pi.z; let rh = pi.w;
    // ETC1-view overflow fixes. R and G fields read as base + signed 3-bit
    // delta (x >> 3, x & 7) must stay in [0, 31]: signed3(v) = (v ^ 4) − 4.
    let xr = (ro << 1u) | (go >> 6u);
    let xg = ((go & 63u) << 1u) | (bo >> 5u);
    let r_fix = select(0u, 0x80000000u, (xr >> 3u) + ((xr & 7u) ^ 4u) < 4u);
    let g_fix = select(0u, 0x800000u, (xg >> 3u) + ((xg & 7u) ^ 4u) < 4u);
    // B must overflow: bits 47-45 = 111 with bit 42 = 0 when p + q >= 4,
    // else 000 with bit 42 = 1.
    let b_fix = select(0x400u, 0xE000u, ((bo >> 3u) & 3u) + ((bo >> 1u) & 3u) >= 4u);
    // go + (go & 64) moves GO bit 6 up one place (bit 24; bit 23 is g_fix);
    // rh + (rh & 62) spreads RH around the diff bit.
    hi = r_fix | (ro << 25u) | ((go + (go & 64u)) << 17u) | g_fix
       | ((bo & 32u) << 11u) | ((bo & 24u) << 8u) | ((bo & 7u) << 7u) | b_fix
       | (rh + (rh & 62u)) | 2u;
    // GH·2^25 | BH·2^19 | RV·2^13 | GV·2^6 | BV: two exact float field sums.
    lo = (bitcast<u32>(fma(qh.g, 64.0, qh.b) + MAGIC) << 19u) | (bitcast<u32>(fma(fma(qv.r, 128.0, qv.g), 64.0, qv.b) + MAGIC) ^ MAGIC_BITS);
  }

  dst[block_index] = vec2<u32>(bswap(hi), bswap(lo));
}
`,af=class extends zd{static requiredFeature=Dd.ETC2;static textureFormats=[$.ETC2_RGB8,$.ETC2_RGB8_SRGB];get label(){return`etc2`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return nf}wgslSourceFastF16(){return rf}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`etc2-rgb8unorm-srgb`:`etc2-rgb8unorm`}},of=`// EAC R11 (unsigned) compute shader encoder — f32 module.
//
// Each invocation encodes one 4x4 block of the source's R channel into an
// 8-byte EAC R11 block (2 x u32 in the destination storage buffer). The
// mobile-side analogue of BC4: 4 bpp, one channel, 11-bit reconstruction.
//
// Block layout (big-endian bit order):
//   byte 0     : base codeword
//   byte 1     : multiplier (high nibble) | modifier table (low nibble)
//   bytes 2..7 : 16 × 3-bit modifier indices, pixel 0 in the TOP three
//                bits; pixels are COLUMN-major (pixel = x·4 + y)
// Decode, in 11-bit units: clamp(base·8 + 4 + modifier·M, 0, 2047) with
// M = multiplier·8, or 1 when the multiplier is 0; the sampler returns
// value/2047. Every table is symmetric about −½: its eight modifiers are
// −½ ± (p + ½) for the four positive entries p, so the palette is a centre
// C = base·8 + 4 − M/2 plus/minus four magnitudes (2p + 1)·M/2.
//
// Algorithm — everything in EXACT 11-bit integer (or half-integer)
// arithmetic, so the f16 module, the WebGL port and the CPU reference
// (eac_r11_ref.ts) agree byte for byte:
//   • TARGETS: each texel's 8-bit value v maps to T = round(v·2047/255)
//     (0 → 0 and 255 → 2047 exactly), held relative to the block minimum.
//   • CANDIDATES: the block's 8-bit span and its shape index a 164-entry
//     table of two (modifier table, multiplier rule) picks. The shape is the
//     mean distance of the texels from the mid-range, as a fraction of the
//     half-span, in four buckets: low for blocks that sit near their middle
//     (tables with tight inner steps win), high for two-level blocks (tables
//     with their steps at the ends win). The multiplier rule is
//     round(half-span / largest magnitude) — the table just covers the
//     block — or that plus one, or multiplier 0 (1/8-step precision, for
//     spans of a few levels). The table was fitted offline, per cell, on
//     roughness / AO / displacement / mask / normal-channel textures (best
//     pair on this encoder's own policy, every texture weighted alike).
//   • SCORE: each candidate is scored with the palette centre on the block's
//     mid-range: per texel, the magnitude whose threshold interval holds its
//     distance from the centre (thresholds are the midpoints of neighbouring
//     magnitudes; the outermost magnitude is clamped to the [0, 2047] range
//     on each side). The pass sums the squared residuals E and the SIGNED
//     residuals S.
//   • BASE: S / 16 is the mean residual, so stepping the base by
//     round(S / 128) zeroes it, and with the texels' magnitudes unchanged
//     that leaves an error of E − 16·step·S + 1024·step². The candidate with
//     the lower predicted error wins, at its stepped base — the phase of the
//     palette against the data is fitted without scoring any other base.
//   • INDICES: against the final palette, with every magnitude clamped to
//     [0, 2047] on the texel's side (so texels at 0 or 255 are matched
//     exactly by an over-reaching palette: masks keep true black and white),
//     a texel's index is the number of thresholds below its distance. The
//     3-bit indices are packed as float fields Σ i·8^k (exact below 2^24),
//     one 24-bit word per pair of columns.
// Two scores + one index pass per block, each four vec4 steps. Measured
// over 17 textures (mean PSNR): a third pick is +0.3 dB for +24% GPU time;
// one pick is −0.8 dB; scoring on half the texels −0.3 dB.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// 2p + 1 for the four positive modifiers p of each table.
const QV = array<vec4<f32>, 16>(
  vec4<f32>(5.0, 11.0, 17.0, 29.0), vec4<f32>(5.0, 13.0, 19.0, 25.0),
  vec4<f32>(3.0, 9.0, 15.0, 25.0),  vec4<f32>(3.0, 7.0, 11.0, 25.0),
  vec4<f32>(5.0, 11.0, 15.0, 23.0), vec4<f32>(5.0, 13.0, 17.0, 21.0),
  vec4<f32>(7.0, 13.0, 15.0, 21.0), vec4<f32>(5.0, 9.0, 15.0, 21.0),
  vec4<f32>(3.0, 11.0, 15.0, 19.0), vec4<f32>(3.0, 9.0, 15.0, 19.0),
  vec4<f32>(3.0, 7.0, 15.0, 19.0),  vec4<f32>(3.0, 9.0, 13.0, 19.0),
  vec4<f32>(5.0, 7.0, 13.0, 19.0),  vec4<f32>(1.0, 3.0, 5.0, 19.0),
  vec4<f32>(7.0, 11.0, 15.0, 17.0), vec4<f32>(5.0, 9.0, 13.0, 17.0));
// Per table, with q0..q3 the row above: the two inner thresholds
// (q0 + q1) / 2 and (q1 + q2) / 2, then 4·q3 + ½ and 1 / (8·q3) for the
// covering-multiplier rule.
const QT = array<vec4<f32>, 16>(
  vec4<f32>(8.0, 14.0, 116.5, 1.0 / 232.0), vec4<f32>(9.0, 16.0, 100.5, 1.0 / 200.0),
  vec4<f32>(6.0, 12.0, 100.5, 1.0 / 200.0), vec4<f32>(5.0, 9.0, 100.5, 1.0 / 200.0),
  vec4<f32>(8.0, 13.0, 92.5, 1.0 / 184.0), vec4<f32>(9.0, 15.0, 84.5, 1.0 / 168.0),
  vec4<f32>(10.0, 14.0, 84.5, 1.0 / 168.0), vec4<f32>(7.0, 12.0, 84.5, 1.0 / 168.0),
  vec4<f32>(7.0, 13.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 12.0, 76.5, 1.0 / 152.0),
  vec4<f32>(5.0, 11.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 11.0, 76.5, 1.0 / 152.0),
  vec4<f32>(6.0, 10.0, 76.5, 1.0 / 152.0), vec4<f32>(2.0, 4.0, 76.5, 1.0 / 152.0),
  vec4<f32>(9.0, 13.0, 68.5, 1.0 / 136.0), vec4<f32>(7.0, 11.0, 68.5, 1.0 / 136.0));

// (Span, shape) → two candidates, 6 bits each (low first): table in bits
// 0..3, rule in bits 4..5 (0 = covering multiplier, 1 = that + 1,
// 2 = multiplier 0). Index = span bucket · 4 + shape bucket; span bucket =
// the 8-bit span below 32, then 8 sub-buckets per octave of span, 40 for
// full-range blocks (span 255: both black and white).
const LUT = array<u32, 164>(
  0xb63u, 0xb63u, 0xb63u, 0xb63u, 0xae8u, 0xae8u, 0xae8u, 0xae8u, 0xae4u, 0xae4u,
  0x92bu, 0x969u, 0x360u, 0x360u, 0x84du, 0x360u, 0x80du, 0x360u, 0x360u, 0x360u,
  0x80du, 0x80du, 0x360u, 0x340u, 0x342u, 0x342u, 0x74du, 0x74du, 0x74du, 0x74du,
  0x0cdu, 0x303u, 0x35du, 0x35du, 0x0ddu, 0x74cu, 0x0ddu, 0x0ddu, 0x2ddu, 0x09du,
  0x743u, 0x743u, 0x743u, 0x743u, 0x0ddu, 0x0ddu, 0x0ddu, 0x743u, 0x743u, 0x743u,
  0x743u, 0x0cfu, 0x2c3u, 0x2c3u, 0x0cbu, 0x2cfu, 0x2cau, 0x2cau, 0x2cfu, 0x3ceu,
  0x24au, 0x24au, 0x3c9u, 0x3c6u, 0x34bu, 0x289u, 0x3c9u, 0x3ceu, 0x348u, 0x2cau,
  0x24fu, 0x38fu, 0x34bu, 0x2cau, 0x24fu, 0x388u, 0x344u, 0x28bu, 0x24bu, 0x308u,
  0x34au, 0x2cdu, 0x2cau, 0x202u, 0x340u, 0x28bu, 0x2c7u, 0x1c5u, 0x2c7u, 0x2c7u,
  0x2c7u, 0x141u, 0x1c2u, 0x1c2u, 0x147u, 0x144u, 0x084u, 0x084u, 0x081u, 0x044u,
  0x0c2u, 0x0c2u, 0x081u, 0x7c1u, 0x0c2u, 0x0c2u, 0x042u, 0x081u, 0x0c2u, 0x0c2u,
  0x042u, 0x05bu, 0x080u, 0x080u, 0x081u, 0x04fu, 0x002u, 0x002u, 0x040u, 0x38fu,
  0x080u, 0x080u, 0x040u, 0x00eu, 0x002u, 0x002u, 0x200u, 0x00eu, 0x080u, 0x080u,
  0x3c9u, 0x385u, 0x2c2u, 0x2c2u, 0x089u, 0x20eu, 0x08bu, 0x08bu, 0x1c9u, 0x14eu,
  0x084u, 0x084u, 0x207u, 0x10eu, 0x042u, 0x042u, 0x081u, 0x28eu, 0x042u, 0x042u,
  0x042u, 0x14eu, 0x08bu, 0x08bu, 0x2c9u, 0x389u, 0x009u, 0x009u, 0x009u, 0x14eu,
  0x655u, 0x655u, 0x655u, 0x655u);

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// Index weights 8^k for the big-endian, column-major index field. Quads 0
// and 1 hold rows 0..1 of their two columns, quads 2 and 3 rows 2..3
// (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const WA = vec4<f32>(262144.0, 64.0, 512.0, 2097152.0);
const WB = vec4<f32>(4096.0, 1.0, 8.0, 32768.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let org = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order, straight to 11-bit
  // targets: round(v·2047/255) = floor(unorm·2047 + ½) (the nearest a
  // product gets to a rounding boundary is 0.002, far above f32 error).
  var u: array<vec4<f32>, 4>;
  if (u32(org.x) + 4u <= params.width && u32(org.y) + 4u <= params.height) {
    let cc = (vec2<f32>(org) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    u[0] = floor(textureGather(0, src_tex, smp, cc) * 2047.0 + 0.5);
    u[1] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 2047.0 + 0.5);
    u[2] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 2047.0 + 0.5);
    u[3] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 2047.0 + 0.5);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    u[0] = floor(load_quad(org + vec2<i32>(0, 0), mx) * 2047.0 + 0.5);
    u[1] = floor(load_quad(org + vec2<i32>(2, 0), mx) * 2047.0 + 0.5);
    u[2] = floor(load_quad(org + vec2<i32>(0, 2), mx) * 2047.0 + 0.5);
    u[3] = floor(load_quad(org + vec2<i32>(2, 2), mx) * 2047.0 + 0.5);
  }
  let mn = min(min(u[0], u[1]), min(u[2], u[3]));
  let mxv = max(max(u[0], u[1]), max(u[2], u[3]));
  let tmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let tmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));
  // Targets relative to the block minimum.
  u[0] = u[0] - tmin;
  u[1] = u[1] - tmin;
  u[2] = u[2] - tmin;
  u[3] = u[3] - tmin;

  let h2f = tmax - tmin;        // twice the half-span
  let mid2f = tmin + tmax;      // twice the mid-range
  // 8-bit span (T is monotone in v, and v = round(T·255/2047)).
  let s8 = u32(floor(tmax * (255.0 / 2047.0) + 0.5) - floor(tmin * (255.0 / 2047.0) + 0.5));
  let sub = (s8 >> (2u + u32(s8 >= 64u) + u32(s8 >= 128u))) & 7u;
  // Shape bucket: floor(4 · Σ|2T − (min + max)| / (16 · span + 1)), as
  // three exact comparisons.
  let f4 = abs(u[0] + u[0] - h2f) + abs(u[1] + u[1] - h2f) + abs(u[2] + u[2] - h2f) + abs(u[3] + u[3] - h2f);
  let fx = 4.0 * (f4.x + f4.y + f4.z + f4.w);
  let fd = 16.0 * h2f + 1.0;
  let fb = u32(fx >= fd) + u32(fx >= 2.0 * fd) + u32(fx >= 3.0 * fd);
  let lut = LUT[select(select(32u + sub, s8, s8 < 32u), 40u, s8 == 255u) * 4u + fb];

  var best = 3.0e38;
  var bt = 0u; var bmf = 0.0; var bbf = 0.0;   // best table / multiplier / base
  for (var k: u32 = 0u; k < 2u; k = k + 1u) {
    let c = (lut >> (6u * k)) & 63u;
    let tab = c & 15u;
    let rule = c >> 4u;
    let qv = QV[tab];
    let qt = QT[tab];
    // Covering multiplier floor((h2 + 4·q3) / (8·q3)); the extra ½ keeps the
    // product off integer boundaries, so the floor is exact.
    var mulf = clamp(floor((h2f + qt.z) * qt.w), 1.0, 15.0);
    mulf = select(mulf, min(mulf + 1.0, 15.0), rule == 1u);
    let fine = rule == 2u;
    let half_m = select(4.0 * mulf, 0.5, fine);
    let basf = min(floor((mid2f + 2.0 * half_m) * 0.0625), 255.0);
    let cr = 8.0 * basf + 4.0 - half_m - tmin;   // centre, relative
    let mf = qv * half_m;
    // Outermost magnitude and its threshold, clamped per side (+, −). With a
    // multiplier the distances are integers, so a half-integer threshold is
    // floored: the same comparison, and exact in f16 at any magnitude.
    let m3f = min(vec2<f32>(mf.w), vec2<f32>(2047.0 - tmin - cr, cr + tmin));
    let t2r = (vec2<f32>(mf.z) + m3f) * 0.5;
    let t2f = select(floor(t2r), t2r, vec2<bool>(fine));
    let t01 = qt.xy * half_m;
    let m0 = vec4<f32>(mf.x);
    let m1 = vec4<f32>(mf.y);
    let m2 = vec4<f32>(mf.z);
    let m3p = vec4<f32>(m3f.x);
    let m3n = vec4<f32>(m3f.y);
    let t0 = vec4<f32>(t01.x);
    let t1 = vec4<f32>(t01.y);
    let t2p = vec4<f32>(t2f.x);
    let t2n = vec4<f32>(t2f.y);
    var ev = vec4<f32>(0.0);
    var sv = vec4<f32>(0.0);
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
      let d = u[q] - cr;
      let a = abs(d);
      let pos = d >= vec4<f32>(0.0);
      var ms = select(m0, m1, a > t0);
      ms = select(ms, m2, a > t1);
      ms = select(ms, select(m3n, m3p, pos), a > select(t2n, t2p, pos));
      let rh = a - ms;
      let rf = select(-rh, rh, pos);
      ev = ev + rf * rf;
      sv = sv + rf;
    }
    let e = ev.x + ev.y + ev.z + ev.w;
    let s = sv.x + sv.y + sv.z + sv.w;
    // Base step that zeroes the mean residual, and the error it predicts.
    let nb = clamp(basf + floor((s + 64.0) * 0.0078125), 0.0, 255.0);
    let db = nb - basf;
    let ep = e - 16.0 * db * s + 1024.0 * db * db;
    if (ep < best) { best = ep; bt = tab; bmf = select(mulf, 0.0, fine); bbf = nb; }
  }
  let bm = u32(bmf);
  let bb = u32(bbf);

  // Index pass against the final (table, multiplier, base): the number of
  // thresholds below the texel's distance, with all four magnitudes clamped
  // to the [0, 2047] range on its side.
  let fine = bm == 0u;
  let half_m = select(4.0 * bmf, 0.5, fine);
  let cr = 8.0 * bbf + 4.0 - half_m - tmin;
  let mf = QV[bt] * half_m;
  let np = min(mf, vec4<f32>(2047.0 - tmin - cr));
  let nn = min(mf, vec4<f32>(cr + tmin));
  let tpr = (np.xyz + np.yzw) * 0.5;
  let tnr = (nn.xyz + nn.yzw) * 0.5;
  let tp = select(floor(tpr), tpr, vec3<bool>(fine));
  let tn = select(floor(tnr), tnr, vec3<bool>(fine));
  var pk = vec2<f32>(0.0);   // (columns 0..1, columns 2..3) index words
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = u[q] - cr;
    let a = abs(d);
    let pos = d >= vec4<f32>(0.0);
    let i = select(vec4<f32>(0.0), vec4<f32>(4.0), pos)
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.x), vec4<f32>(tp.x), pos))
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.y), vec4<f32>(tp.y), pos))
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.z), vec4<f32>(tp.z), pos));
    let p = dot(i, select(WA, WB, q >= 2u));
    let lo = (q & 1u) == 1u;
    pk = pk + vec2<f32>(select(p, 0.0, lo), select(0.0, p, lo));
  }
  let hi24 = u32(pk.x);
  let lo24 = u32(pk.y);

  // Bytes 0..7 as two little-endian u32s.
  let o = bi * 2u;
  dst[o] = bb | (((bm << 4u) | bt) << 8u) | ((hi24 >> 16u) << 16u) | (((hi24 >> 8u) & 255u) << 24u);
  dst[o + 1u] = (hi24 & 255u) | ((lo24 >> 16u) << 8u) | (((lo24 >> 8u) & 255u) << 16u) | ((lo24 & 255u) << 24u);
}
`,sf=`// EAC R11 (unsigned) compute shader encoder — EXACT-VALUE f16 module
// (requires the shader-f16 feature; eac_r11.wgsl is the f32 fallback).
//
// Same algorithm as eac_r11.wgsl, with the per-texel vectors (targets,
// distances, magnitudes, thresholds, residuals) held in f16. Every one of
// those is an integer or half-integer f16 represents exactly — targets
// relative to the block minimum are ≤ 2047, magnitudes ≤ 1740, thresholds
// are floored to integers whenever a multiplier is in play, and
// half-integers only occur with multiplier 0, whose blocks span a few
// levels — so the output matches the f32 module byte for byte. The residual
// sums (squares up to 2^24) stay f32.
//
// Each invocation encodes one 4x4 block of the source's R channel into an
// 8-byte EAC R11 block (2 x u32 in the destination storage buffer). The
// mobile-side analogue of BC4: 4 bpp, one channel, 11-bit reconstruction.
//
// Block layout (big-endian bit order):
//   byte 0     : base codeword
//   byte 1     : multiplier (high nibble) | modifier table (low nibble)
//   bytes 2..7 : 16 × 3-bit modifier indices, pixel 0 in the TOP three
//                bits; pixels are COLUMN-major (pixel = x·4 + y)
// Decode, in 11-bit units: clamp(base·8 + 4 + modifier·M, 0, 2047) with
// M = multiplier·8, or 1 when the multiplier is 0; the sampler returns
// value/2047. Every table is symmetric about −½: its eight modifiers are
// −½ ± (p + ½) for the four positive entries p, so the palette is a centre
// C = base·8 + 4 − M/2 plus/minus four magnitudes (2p + 1)·M/2.
//
// Algorithm — everything in EXACT 11-bit integer (or half-integer)
// arithmetic, so the f16 module, the WebGL port and the CPU reference
// (eac_r11_ref.ts) agree byte for byte:
//   • TARGETS: each texel's 8-bit value v maps to T = round(v·2047/255)
//     (0 → 0 and 255 → 2047 exactly), held relative to the block minimum.
//   • CANDIDATES: the block's 8-bit span and its shape index a 164-entry
//     table of two (modifier table, multiplier rule) picks. The shape is the
//     mean distance of the texels from the mid-range, as a fraction of the
//     half-span, in four buckets: low for blocks that sit near their middle
//     (tables with tight inner steps win), high for two-level blocks (tables
//     with their steps at the ends win). The multiplier rule is
//     round(half-span / largest magnitude) — the table just covers the
//     block — or that plus one, or multiplier 0 (1/8-step precision, for
//     spans of a few levels). The table was fitted offline, per cell, on
//     roughness / AO / displacement / mask / normal-channel textures (best
//     pair on this encoder's own policy, every texture weighted alike).
//   • SCORE: each candidate is scored with the palette centre on the block's
//     mid-range: per texel, the magnitude whose threshold interval holds its
//     distance from the centre (thresholds are the midpoints of neighbouring
//     magnitudes; the outermost magnitude is clamped to the [0, 2047] range
//     on each side). The pass sums the squared residuals E and the SIGNED
//     residuals S.
//   • BASE: S / 16 is the mean residual, so stepping the base by
//     round(S / 128) zeroes it, and with the texels' magnitudes unchanged
//     that leaves an error of E − 16·step·S + 1024·step². The candidate with
//     the lower predicted error wins, at its stepped base — the phase of the
//     palette against the data is fitted without scoring any other base.
//   • INDICES: against the final palette, with every magnitude clamped to
//     [0, 2047] on the texel's side (so texels at 0 or 255 are matched
//     exactly by an over-reaching palette: masks keep true black and white),
//     a texel's index is the number of thresholds below its distance. The
//     3-bit indices are packed as float fields Σ i·8^k (exact below 2^24),
//     one 24-bit word per pair of columns.
// Two scores + one index pass per block, each four vec4 steps. Measured
// over 17 textures (mean PSNR): a third pick is +0.3 dB for +24% GPU time;
// one pick is −0.8 dB; scoring on half the texels −0.3 dB.

enable f16;
alias h = f16;
alias h4 = vec4<f16>;

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// 2p + 1 for the four positive modifiers p of each table.
const QV = array<vec4<f32>, 16>(
  vec4<f32>(5.0, 11.0, 17.0, 29.0), vec4<f32>(5.0, 13.0, 19.0, 25.0),
  vec4<f32>(3.0, 9.0, 15.0, 25.0),  vec4<f32>(3.0, 7.0, 11.0, 25.0),
  vec4<f32>(5.0, 11.0, 15.0, 23.0), vec4<f32>(5.0, 13.0, 17.0, 21.0),
  vec4<f32>(7.0, 13.0, 15.0, 21.0), vec4<f32>(5.0, 9.0, 15.0, 21.0),
  vec4<f32>(3.0, 11.0, 15.0, 19.0), vec4<f32>(3.0, 9.0, 15.0, 19.0),
  vec4<f32>(3.0, 7.0, 15.0, 19.0),  vec4<f32>(3.0, 9.0, 13.0, 19.0),
  vec4<f32>(5.0, 7.0, 13.0, 19.0),  vec4<f32>(1.0, 3.0, 5.0, 19.0),
  vec4<f32>(7.0, 11.0, 15.0, 17.0), vec4<f32>(5.0, 9.0, 13.0, 17.0));
// Per table, with q0..q3 the row above: the two inner thresholds
// (q0 + q1) / 2 and (q1 + q2) / 2, then 4·q3 + ½ and 1 / (8·q3) for the
// covering-multiplier rule.
const QT = array<vec4<f32>, 16>(
  vec4<f32>(8.0, 14.0, 116.5, 1.0 / 232.0), vec4<f32>(9.0, 16.0, 100.5, 1.0 / 200.0),
  vec4<f32>(6.0, 12.0, 100.5, 1.0 / 200.0), vec4<f32>(5.0, 9.0, 100.5, 1.0 / 200.0),
  vec4<f32>(8.0, 13.0, 92.5, 1.0 / 184.0), vec4<f32>(9.0, 15.0, 84.5, 1.0 / 168.0),
  vec4<f32>(10.0, 14.0, 84.5, 1.0 / 168.0), vec4<f32>(7.0, 12.0, 84.5, 1.0 / 168.0),
  vec4<f32>(7.0, 13.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 12.0, 76.5, 1.0 / 152.0),
  vec4<f32>(5.0, 11.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 11.0, 76.5, 1.0 / 152.0),
  vec4<f32>(6.0, 10.0, 76.5, 1.0 / 152.0), vec4<f32>(2.0, 4.0, 76.5, 1.0 / 152.0),
  vec4<f32>(9.0, 13.0, 68.5, 1.0 / 136.0), vec4<f32>(7.0, 11.0, 68.5, 1.0 / 136.0));

// (Span, shape) → two candidates, 6 bits each (low first): table in bits
// 0..3, rule in bits 4..5 (0 = covering multiplier, 1 = that + 1,
// 2 = multiplier 0). Index = span bucket · 4 + shape bucket; span bucket =
// the 8-bit span below 32, then 8 sub-buckets per octave of span, 40 for
// full-range blocks (span 255: both black and white).
const LUT = array<u32, 164>(
  0xb63u, 0xb63u, 0xb63u, 0xb63u, 0xae8u, 0xae8u, 0xae8u, 0xae8u, 0xae4u, 0xae4u,
  0x92bu, 0x969u, 0x360u, 0x360u, 0x84du, 0x360u, 0x80du, 0x360u, 0x360u, 0x360u,
  0x80du, 0x80du, 0x360u, 0x340u, 0x342u, 0x342u, 0x74du, 0x74du, 0x74du, 0x74du,
  0x0cdu, 0x303u, 0x35du, 0x35du, 0x0ddu, 0x74cu, 0x0ddu, 0x0ddu, 0x2ddu, 0x09du,
  0x743u, 0x743u, 0x743u, 0x743u, 0x0ddu, 0x0ddu, 0x0ddu, 0x743u, 0x743u, 0x743u,
  0x743u, 0x0cfu, 0x2c3u, 0x2c3u, 0x0cbu, 0x2cfu, 0x2cau, 0x2cau, 0x2cfu, 0x3ceu,
  0x24au, 0x24au, 0x3c9u, 0x3c6u, 0x34bu, 0x289u, 0x3c9u, 0x3ceu, 0x348u, 0x2cau,
  0x24fu, 0x38fu, 0x34bu, 0x2cau, 0x24fu, 0x388u, 0x344u, 0x28bu, 0x24bu, 0x308u,
  0x34au, 0x2cdu, 0x2cau, 0x202u, 0x340u, 0x28bu, 0x2c7u, 0x1c5u, 0x2c7u, 0x2c7u,
  0x2c7u, 0x141u, 0x1c2u, 0x1c2u, 0x147u, 0x144u, 0x084u, 0x084u, 0x081u, 0x044u,
  0x0c2u, 0x0c2u, 0x081u, 0x7c1u, 0x0c2u, 0x0c2u, 0x042u, 0x081u, 0x0c2u, 0x0c2u,
  0x042u, 0x05bu, 0x080u, 0x080u, 0x081u, 0x04fu, 0x002u, 0x002u, 0x040u, 0x38fu,
  0x080u, 0x080u, 0x040u, 0x00eu, 0x002u, 0x002u, 0x200u, 0x00eu, 0x080u, 0x080u,
  0x3c9u, 0x385u, 0x2c2u, 0x2c2u, 0x089u, 0x20eu, 0x08bu, 0x08bu, 0x1c9u, 0x14eu,
  0x084u, 0x084u, 0x207u, 0x10eu, 0x042u, 0x042u, 0x081u, 0x28eu, 0x042u, 0x042u,
  0x042u, 0x14eu, 0x08bu, 0x08bu, 0x2c9u, 0x389u, 0x009u, 0x009u, 0x009u, 0x14eu,
  0x655u, 0x655u, 0x655u, 0x655u);

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// Index weights 8^k for the big-endian, column-major index field. Quads 0
// and 1 hold rows 0..1 of their two columns, quads 2 and 3 rows 2..3
// (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const WA = vec4<f32>(262144.0, 64.0, 512.0, 2097152.0);
const WB = vec4<f32>(4096.0, 1.0, 8.0, 32768.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let org = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order, straight to 11-bit
  // targets: round(v·2047/255) = floor(unorm·2047 + ½) (the nearest a
  // product gets to a rounding boundary is 0.002, far above f32 error).
  var u: array<vec4<f32>, 4>;
  if (u32(org.x) + 4u <= params.width && u32(org.y) + 4u <= params.height) {
    let cc = (vec2<f32>(org) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    u[0] = floor(textureGather(0, src_tex, smp, cc) * 2047.0 + 0.5);
    u[1] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 2047.0 + 0.5);
    u[2] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 2047.0 + 0.5);
    u[3] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 2047.0 + 0.5);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    u[0] = floor(load_quad(org + vec2<i32>(0, 0), mx) * 2047.0 + 0.5);
    u[1] = floor(load_quad(org + vec2<i32>(2, 0), mx) * 2047.0 + 0.5);
    u[2] = floor(load_quad(org + vec2<i32>(0, 2), mx) * 2047.0 + 0.5);
    u[3] = floor(load_quad(org + vec2<i32>(2, 2), mx) * 2047.0 + 0.5);
  }
  let mn = min(min(u[0], u[1]), min(u[2], u[3]));
  let mxv = max(max(u[0], u[1]), max(u[2], u[3]));
  let tmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let tmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));
  // Targets relative to the block minimum, as exact f16 integers.
  var t: array<h4, 4>;
  t[0] = h4(u[0] - tmin);
  t[1] = h4(u[1] - tmin);
  t[2] = h4(u[2] - tmin);
  t[3] = h4(u[3] - tmin);

  let h2f = tmax - tmin;        // twice the half-span
  let mid2f = tmin + tmax;      // twice the mid-range
  // 8-bit span (T is monotone in v, and v = round(T·255/2047)).
  let s8 = u32(floor(tmax * (255.0 / 2047.0) + 0.5) - floor(tmin * (255.0 / 2047.0) + 0.5));
  let sub = (s8 >> (2u + u32(s8 >= 64u) + u32(s8 >= 128u))) & 7u;
  // Shape bucket: floor(4 · Σ|2T − (min + max)| / (16 · span + 1)), as
  // three exact comparisons.
  let f4 = abs(u[0] + u[0] - mid2f) + abs(u[1] + u[1] - mid2f) + abs(u[2] + u[2] - mid2f) + abs(u[3] + u[3] - mid2f);
  let fx = 4.0 * (f4.x + f4.y + f4.z + f4.w);
  let fd = 16.0 * h2f + 1.0;
  let fb = u32(fx >= fd) + u32(fx >= 2.0 * fd) + u32(fx >= 3.0 * fd);
  let lut = LUT[select(select(32u + sub, s8, s8 < 32u), 40u, s8 == 255u) * 4u + fb];

  var best = 3.0e38;
  var bt = 0u; var bmf = 0.0; var bbf = 0.0;   // best table / multiplier / base
  for (var k: u32 = 0u; k < 2u; k = k + 1u) {
    let c = (lut >> (6u * k)) & 63u;
    let tab = c & 15u;
    let rule = c >> 4u;
    let qv = QV[tab];
    let qt = QT[tab];
    // Covering multiplier floor((h2 + 4·q3) / (8·q3)); the extra ½ keeps the
    // product off integer boundaries, so the floor is exact.
    var mulf = clamp(floor((h2f + qt.z) * qt.w), 1.0, 15.0);
    mulf = select(mulf, min(mulf + 1.0, 15.0), rule == 1u);
    let fine = rule == 2u;
    let half_m = select(4.0 * mulf, 0.5, fine);
    let basf = min(floor((mid2f + 2.0 * half_m) * 0.0625), 255.0);
    let cr = 8.0 * basf + 4.0 - half_m - tmin;   // centre, relative
    let mf = qv * half_m;
    // Outermost magnitude and its threshold, clamped per side (+, −). With a
    // multiplier the distances are integers, so a half-integer threshold is
    // floored: the same comparison, and exact in f16 at any magnitude.
    let m3f = min(vec2<f32>(mf.w), vec2<f32>(2047.0 - tmin - cr, cr + tmin));
    let t2r = (vec2<f32>(mf.z) + m3f) * 0.5;
    let t2f = select(floor(t2r), t2r, vec2<bool>(fine));
    let t01 = qt.xy * half_m;
    let mh = h4(mf);
    let m3h = vec2<f16>(m3f);
    let th = h4(vec4<f32>(t01, t2f));
    let m0 = h4(mh.x);
    let m1 = h4(mh.y);
    let m2 = h4(mh.z);
    let m3p = h4(m3h.x);
    let m3n = h4(m3h.y);
    let t0 = h4(th.x);
    let t1 = h4(th.y);
    let t2p = h4(th.z);
    let t2n = h4(th.w);
    let crh = h(cr);
    var ev = vec4<f32>(0.0);
    var sv = vec4<f32>(0.0);
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
      let d = t[q] - crh;
      let a = abs(d);
      let pos = d >= h4(0.0);
      var ms = select(m0, m1, a > t0);
      ms = select(ms, m2, a > t1);
      ms = select(ms, select(m3n, m3p, pos), a > select(t2n, t2p, pos));
      let rh = a - ms;
      let rf = vec4<f32>(select(-rh, rh, pos));
      ev = ev + rf * rf;
      sv = sv + rf;
    }
    let e = ev.x + ev.y + ev.z + ev.w;
    let s = sv.x + sv.y + sv.z + sv.w;
    // Base step that zeroes the mean residual, and the error it predicts.
    let nb = clamp(basf + floor((s + 64.0) * 0.0078125), 0.0, 255.0);
    let db = nb - basf;
    let ep = e - 16.0 * db * s + 1024.0 * db * db;
    if (ep < best) { best = ep; bt = tab; bmf = select(mulf, 0.0, fine); bbf = nb; }
  }
  let bm = u32(bmf);
  let bb = u32(bbf);

  // Index pass against the final (table, multiplier, base): the number of
  // thresholds below the texel's distance, with all four magnitudes clamped
  // to the [0, 2047] range on its side.
  let fine = bm == 0u;
  let half_m = select(4.0 * bmf, 0.5, fine);
  let cr = 8.0 * bbf + 4.0 - half_m - tmin;
  let mf = QV[bt] * half_m;
  let np = min(mf, vec4<f32>(2047.0 - tmin - cr));
  let nn = min(mf, vec4<f32>(cr + tmin));
  let tpr = (np.xyz + np.yzw) * 0.5;
  let tnr = (nn.xyz + nn.yzw) * 0.5;
  let tp = vec3<f16>(select(floor(tpr), tpr, vec3<bool>(fine)));
  let tn = vec3<f16>(select(floor(tnr), tnr, vec3<bool>(fine)));
  let crh = h(cr);
  var pk = vec2<f32>(0.0);   // (columns 0..1, columns 2..3) index words
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = t[q] - crh;
    let a = abs(d);
    let pos = d >= h4(0.0);
    let i = select(h4(0.0), h4(4.0), pos)
      + select(h4(0.0), h4(1.0), a > select(h4(tn.x), h4(tp.x), pos))
      + select(h4(0.0), h4(1.0), a > select(h4(tn.y), h4(tp.y), pos))
      + select(h4(0.0), h4(1.0), a > select(h4(tn.z), h4(tp.z), pos));
    let p = dot(vec4<f32>(i), select(WA, WB, q >= 2u));
    let lo = (q & 1u) == 1u;
    pk = pk + vec2<f32>(select(p, 0.0, lo), select(0.0, p, lo));
  }
  let hi24 = u32(pk.x);
  let lo24 = u32(pk.y);

  // Bytes 0..7 as two little-endian u32s.
  let o = bi * 2u;
  dst[o] = bb | (((bm << 4u) | bt) << 8u) | ((hi24 >> 16u) << 16u) | (((hi24 >> 8u) & 255u) << 24u);
  dst[o + 1u] = (hi24 & 255u) | ((lo24 >> 16u) << 8u) | (((lo24 >> 8u) & 255u) << 16u) | ((lo24 & 255u) << 24u);
}
`,cf=class extends zd{static requiredFeature=Dd.ETC2;static textureFormats=[$.EAC_R11];get label(){return`eac-r11`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return of}wgslSourceFastF16(){return sf}gpuTextureFormat(){return`eac-r11unorm`}};function lf(e,t,n={}){let{colorSpace:r=`srgb`,preferredFormat:i,quality:a=`high`}=n,o=r===`srgb`&&t!==`singleChannel`,s=kd(e),c={format:o?$.BC1_SRGB:$.BC1,encoderClass:Hd,astcNormalRemap:!1},l={format:o?$.ETC2_RGB8_SRGB:$.ETC2_RGB8,encoderClass:af,astcNormalRemap:!1};if(i===`bc1`){if(t!==`color`)console.warn(`[gputex] preferredFormat 'bc1' ignored for hint '${t}' \u2014 BC1 is for opaque colour: it has no real alpha channel and is unsuitable for normal maps and single-channel data.`);else if(s.bc)return c}if(a===`low`&&t===`color`){if(s.bc)return c;if(s.etc2)return l}if(t===`singleChannel`){if(s.bc)return{format:$.BC4,encoderClass:Gd,astcNormalRemap:!1};if(s.etc2)return{format:$.EAC_R11,encoderClass:cf,astcNormalRemap:!1}}return s.bc?t===`normal`?{format:$.BC5,encoderClass:Jd,astcNormalRemap:!1}:{format:o?$.BC7_SRGB:$.BC7,encoderClass:Zd,astcNormalRemap:!1}:s.astc?{format:o?$.ASTC_4x4_SRGB:$.ASTC_4x4,encoderClass:tf,astcNormalRemap:t===`normal`}:s.etc2&&t===`color`?l:{format:null,encoderClass:null,astcNormalRemap:!1}}function uf(e,t){return 32-Math.clz32(Math.max(e,t))}var df=`
@group(0) @binding(0) var src : texture_2d<f32>;
@group(0) @binding(1) var dst : texture_storage_2d<rgba8unorm, write>;

// 2x2 box filter, clamp-to-edge fold on odd source dimensions, integer
// round-to-nearest — bit-exact with mipgen.ts downsample2x.
@compute @workgroup_size(8, 8, 1)
fn downsample(@builtin(global_invocation_id) gid : vec3<u32>) {
  let dstSize = textureDimensions(dst);
  if (gid.x >= dstSize.x || gid.y >= dstSize.y) { return; }
  let srcMax = textureDimensions(src) - vec2<u32>(1u, 1u);
  let x0 = min(gid.x * 2u, srcMax.x);
  let x1 = min(gid.x * 2u + 1u, srcMax.x);
  let y0 = min(gid.y * 2u, srcMax.y);
  let y1 = min(gid.y * 2u + 1u, srcMax.y);
  // round() recovers the exact byte values (unorm->f32 conversion is only
  // correctly-rounded, so a*255 is n +/- ~1e-5 — floor() would misround
  // sums divisible by 4 without it).
  let s = round(textureLoad(src, vec2<u32>(x0, y0), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x1, y0), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x0, y1), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x1, y1), 0) * 255.0);
  textureStore(dst, gid.xy, floor((s + 2.0) * 0.25) / 255.0);
}
`,ff=new WeakMap;function pf(e){let t=ff.get(e);return t||(t=e.createComputePipelineAsync({label:`gputex-mipgen-pipeline`,layout:`auto`,compute:{module:e.createShaderModule({label:`gputex-mipgen`,code:df}),entryPoint:`downsample`}}),ff.set(e,t),t.catch(()=>ff.delete(e))),t}async function mf(e,t,{flipY:n=!1}={}){let r=t.width,i=t.height;if(!r||!i)throw Error(`generateGpuMipChain: source has no dimensions`);let a=uf(r,i),o=e.createTexture({label:`gputex-mip-chain`,size:[r,i,1],format:`rgba8unorm`,mipLevelCount:a,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});e.queue.copyExternalImageToTexture({source:t,flipY:n},{texture:o},[r,i,1]);let s=await pf(e),c=e.createCommandEncoder({label:`gputex-mipgen`}),l=c.beginComputePass();l.setPipeline(s);for(let t=0;t+1<a;t++){let n=e.createBindGroup({label:`gputex-mipgen-bg-${t}`,layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:o.createView({baseMipLevel:t+1,mipLevelCount:1})}]});l.setBindGroup(0,n);let a=Math.max(1,r>>t+1),c=Math.max(1,i>>t+1);l.dispatchWorkgroups(Math.ceil(a/8),Math.ceil(c/8),1)}return l.end(),e.queue.submit([c.finish()]),o}$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB,$.ASTC_4x4,$.ASTC_4x4_SRGB,$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11,$.BC1_SRGB,$.BC7_SRGB,$.ASTC_4x4_SRGB,$.ETC2_RGB8_SRGB;var hf=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`alphaMap`],gf=256,_f=20,vf=`
struct RepackParams {
  srcBase: u32,
  dstBase: u32,
  srcStride: u32,
  dstStride: u32,
  rows: u32,
};
@group(0) @binding(0) var<storage, read> src: array<vec2<u32>>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> p: RepackParams;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.srcStride || gid.y >= p.rows) { return; }
  dst[p.dstBase + gid.y * p.dstStride + gid.x] = src[p.srcBase + gid.y * p.srcStride + gid.x];
}
`,yf={COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},bf={COPY_DST:2,TEXTURE_BINDING:4,RENDER_ATTACHMENT:16},xf=null,Sf=new Map,Cf=null,wf=null,Tf=null;function Ef(e){return e.backend.device??null}function Df(e,t){let n=Sf.get(t);return n||(n=new t({device:e,ownsDevice:!1}),Sf.set(t,n)),n}function Of(e){if(!Cf){let t=e.createShaderModule({label:`gputex-repack256`,code:vf});Cf=e.createComputePipelineAsync({label:`gputex-repack256-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`main`}})}return Cf}function kf(e){let t=Ef(e);if(!t)return Promise.resolve();xf=t;let n=[Of(t)];for(let{hint:e,colorSpace:r}of[{hint:`color`,colorSpace:`srgb`},{hint:`colorWithAlpha`,colorSpace:`srgb`},{hint:`singleChannel`,colorSpace:`linear`}]){let i=lf(t,e,{colorSpace:r,quality:`high`});i.encoderClass&&n.push(Df(t,i.encoderClass).ready())}return Promise.allSettled(n).then(()=>void 0)}async function Af(){let e=xf;xf=null,Cf=null;try{e?.queue&&await e.queue.onSubmittedWorkDone()}catch{}for(let e of Sf.values())e.destroy();Sf.clear(),wf?.destroy(),wf=null,Tf?.destroy(),Tf=null}function jf(e,t){t.wrapS=e.wrapS,t.wrapT=e.wrapT,t.anisotropy=e.anisotropy,t.repeat.copy(e.repeat),t.offset.copy(e.offset),t.center.copy(e.center),t.rotation=e.rotation,t.matrixAutoUpdate=e.matrixAutoUpdate,t.name=e.name}function Mf(e,t,n,r){return t&&t.size>=n?t:(t?.destroy(),e.createBuffer({label:r,size:n,usage:yf.STORAGE|yf.COPY_SRC}))}async function Nf(e,t,n,r,i,a,o){let s=n.width,c=n.height,l;a?l=await mf(e,n,{flipY:i}):(l=e.createTexture({label:`gputex-src-0`,size:[s,c,1],format:`rgba8unorm`,mipLevelCount:1,usage:bf.COPY_DST|bf.RENDER_ATTACHMENT|bf.TEXTURE_BINDING}),e.queue.copyExternalImageToTexture({source:n,flipY:i},{texture:l},[s,c,1]));let u=null,d=null,f=null;try{let{pipeline:n,usesSampler:i}=await t._pipelineFor(o),a=t._prepPipelineReady?await t._prepPipelineReady:null,p=[];for(let e=0;e<l.mipLevelCount;e++)p.push({width:Math.max(1,s>>e),height:Math.max(1,c>>e)});let{geoms:m,byteSpan:h,bands:g}=t._chainGeometry(p);wf=Mf(e,wf,h,`gputex-gpu-dst`);let _=wf;u=t._createChainParams(m,g),i&&(t._sampler??=e.createSampler({label:`${t.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})),f=a?m.map(e=>t._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let v=a&&f?m.map((e,n)=>t._createPrepBindGroup(a,l.createView({baseMipLevel:n,mipLevelCount:1}),f[n],u,n*gf)):null,y=(r,a)=>{let o=m[r],s=[{binding:0,resource:f?f[r][0].createView():l.createView({baseMipLevel:r,mipLevelCount:1})},{binding:1,resource:{buffer:_,offset:o.dstOffset,size:o.byteLen}},{binding:2,resource:{buffer:u,offset:a*gf,size:_f}}];return f?s.push({binding:3,resource:f[r][1].createView()}):i&&s.push({binding:3,resource:t._sampler}),e.createBindGroup({label:`${t.label}-gpu-bg-${r}`,layout:n.getBindGroupLayout(0),entries:s})},b=m.map((e,t)=>y(t,t)),x=g.map((e,t)=>y(0,m.length+t)),S=0,C=m.map((e,n)=>{let r=e.blocksX*t.bytesPerBlock,i=!!(r&255),a=i?r+255&-256:r,o=i?S:e.dstOffset;return i&&(S+=a*e.blocksY),{level:n,width:e.paddedWidth,height:e.paddedHeight,blocksY:e.blocksY,rowBytes:r,alignedRowBytes:a,srcOffset:e.dstOffset,alignedOffset:o,needsRepack:i}}),w=C.filter(e=>e.needsRepack),T=null,E=[];if(w.length>0){T=await Of(e),Tf=Mf(e,Tf,S,`gputex-gpu-aligned`),d=e.createBuffer({label:`gputex-repack-params`,size:w.length*gf,usage:yf.UNIFORM|yf.COPY_DST});let t=new Uint32Array(w.length*gf/4);w.forEach((e,n)=>{t.set([e.srcOffset>>3,e.alignedOffset>>3,e.rowBytes>>3,e.alignedRowBytes>>3,e.blocksY],n*gf/4)}),e.queue.writeBuffer(d,0,t);let n=T.getBindGroupLayout(0);E=w.map((t,r)=>e.createBindGroup({label:`gputex-repack-bg-${r}`,layout:n,entries:[{binding:0,resource:{buffer:_}},{binding:1,resource:{buffer:Tf}},{binding:2,resource:{buffer:d,offset:r*gf,size:_f}}]}))}let D=e.createTexture({label:`gputex-${r}-${s}x${c}`,size:[s,c,1],mipLevelCount:m.length,format:r,usage:bf.TEXTURE_BINDING|bf.COPY_DST}),[O,ee]=t.workgroupSize,te=m[0];for(let r=0;r<g.length;r++){let i=r===0,o=r===g.length-1,s=e.createCommandEncoder({label:`gputex-gpu-chain-${r}`});if(i&&a&&v){let e=s.beginComputePass();e.setPipeline(a);for(let n=0;n<m.length;n++){let r=m[n];e.setBindGroup(0,v[n]);let[i,a]=t.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/O),Math.ceil(a/ee),1)}e.end()}let c=s.beginComputePass();if(c.setPipeline(n),c.setBindGroup(0,x[r]),c.dispatchWorkgroups(Math.ceil(te.blocksX/O),Math.ceil(g[r].rows/ee),1),o)for(let e=1;e<m.length;e++){let t=m[e];c.setBindGroup(0,b[e]),c.dispatchWorkgroups(Math.ceil(t.blocksX/O),Math.ceil(t.blocksY/ee),1)}if(c.end(),o){if(T&&w.length>0){let e=s.beginComputePass();e.setPipeline(T);for(let t=0;t<w.length;t++){let n=w[t];e.setBindGroup(0,E[t]),e.dispatchWorkgroups(Math.ceil((n.rowBytes>>3)/8),Math.ceil(n.blocksY/8),1)}e.end()}for(let e of C)s.copyBufferToTexture({buffer:e.needsRepack?Tf:_,offset:e.alignedOffset,bytesPerRow:e.alignedRowBytes,rowsPerImage:e.blocksY},{texture:D,mipLevel:e.level},[e.width,e.height,1])}e.queue.submit([s.finish()])}return{gpuTexture:D,bytes:m.reduce((e,t)=>e+t.byteLen,0)}}finally{if(l.destroy(),u?.destroy(),d?.destroy(),f)for(let e of f)for(let t of e)t.destroy()}}async function Pf(e,t=[]){let n=xf;if(!n)return;let r=new Map,i=e=>{let t=r.get(e);return t||(t={texture:e,refs:[],appliers:[],needsAlpha:!1},r.set(e,t)),t};for(let t of e)t.traverse(e=>{if(!(e instanceof P))return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e instanceof T)for(let t of hf){let n=e[t];if(!(n instanceof xe))continue;let r=i(n);r.refs.push({material:e,slot:t}),(t===`alphaMap`||t===`map`&&(e.transparent||e.alphaTest>0||e.alphaToCoverage||e.aoMap===n))&&(r.needsAlpha=!0)}});for(let e of t){let t=i(e.texture);t.explicitHint=e.hint,t.explicitColorSpace=e.colorSpace,t.appliers.push(e.apply)}let a=0;for(let e of r.values()){let t=e.texture,r=t.image;if(!r||typeof r.width!=`number`||typeof r.height!=`number`)continue;let{width:i,height:o}=r;if(i<16||o<16||i%4!=0||o%4!=0)continue;let s=e.explicitHint??(e.needsAlpha?`colorWithAlpha`:`color`),c=e.explicitColorSpace??(t.colorSpace===`srgb`?`srgb`:`linear`),l=lf(n,s,{colorSpace:c,quality:`high`});if(!l.format||!l.encoderClass)continue;let u=Df(n,l.encoderClass);if(!u.supportsSampling)continue;let d=c===`srgb`&&u.supportsSrgb,f=u.gpuTextureFormat({colorSpace:d?`srgb`:`linear`}),p=t.generateMipmaps!==!1,m,h;try{({gpuTexture:m,bytes:h}=await Nf(n,u,r,f,t.flipY,p,s===`color`))}catch(e){console.warn(`[compress] GPU-direct compression failed, keeping RGBA8:`,e);continue}let g=new b(m);g.image={width:i,height:o},g.colorSpace=c===`srgb`&&u.supportsSrgb?x:oe,g.minFilter=p?Ee:M,g.magFilter=M,g.generateMipmaps=!1,g.flipY=!1,jf(t,g),g.userData.gputexFormat=l.format,g.userData.compressedBytes=h;let _=g.dispose.bind(g);g.dispose=()=>{m.destroy(),_()};for(let{material:t,slot:n}of e.refs)t[n]=g;for(let t of e.appliers)t(g);t.dispose(),r.width=0,r.height=0,a+=i*o,a>=1048576&&(a=0,await Pi())}}function Ff(e,t,n=[]){let r=e.backend,i=new Set(n),a=new Set;for(let e of t)e.traverse(e=>{if(!(e instanceof P))return;e.geometry&&a.add(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e)continue;for(let t of Object.values(e))t&&t.isTexture&&i.add(t);let t=e.opts;if(t)for(let e of Object.values(t))e&&e.isTexture&&i.add(e)}});for(let e of a){!e.boundingSphere&&e.attributes.position&&e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index]){if(!t||!(`array`in t)||!t.array||t.array.byteLength===0||t.usage===35048)continue;let e=r.getBufferAttribute(t);r.get(e)?.buffer&&(t.array=new t.array.constructor(0))}}for(let e of i)if(r.get(e)?.texture){if(e instanceof me&&Array.isArray(e.mipmaps))for(let t of e.mipmaps)t.data&&t.data.byteLength>0&&(t.data=new Uint8Array);else if(e instanceof w||e instanceof ie){let t=e.image?.data;if(t&&t.byteLength>0){let n=t.constructor;e.image.data=new n(0)}}}}var If=72,Lf=172,Rf=26,zf=200;function Bf(e,t){let n=document.getElementById(`perf`),r=document.getElementById(`perfFps`),i=document.getElementById(`perfMode`),a=document.getElementById(`perfFrame`),o=document.getElementById(`perfGpu`),s=document.getElementById(`perfCpu`),c=document.getElementById(`perfDraws`),l=document.getElementById(`perfHeapRow`),u=document.getElementById(`perfHeap`),d=document.getElementById(`perfRes`),f=document.getElementById(`perfRef60`),p=document.getElementById(`perfFill`),m=document.getElementById(`perfLine`),h=e.backend,g=!!h.trackTimestamp,_=performance.memory;_||(l.hidden=!0,u.hidden=!0);let v=t,y=!1,b=!0,x=0,S=0,C=0,w=0,T=0,E=0,D=null,O=!1,ee=0,te=0,k=new Float32Array(If),ne=0,A=0;function re(){document.body.classList.toggle(`perf`,v),n.setAttribute(`aria-hidden`,String(!v)),g&&(h.trackTimestamp=v),v||(w=0,T=0,E=0,S=0)}re();function j(e){return e>=1e6?(e/1e6).toFixed(2)+`M`:e>=1e3?Math.round(e/1e3)+`K`:String(e)}function M(e,t){let n=(Rf-Math.min(24,16.67/e*23)).toFixed(1);if(f.setAttribute(`y1`,n),f.setAttribute(`y2`,n),A<2)return;let r=Lf/71,i=If-A,a=[];for(let t=0;t<A;t++){let n=(ne-A+t+If)%If,o=k[n],s=((i+t)*r).toFixed(1),c=(Rf-Math.max(1,Math.min(24.5,o/e*23))).toFixed(1);a.push(`${s},${c}`)}let o=a.join(` `),s=(i*r).toFixed(1),c=Lf.toFixed(1);m.setAttribute(`points`,o),p.setAttribute(`points`,`${s},${Rf} ${o} ${c},${Rf}`);let l=t>25?`#f57c5e`:t>17.5?`#ffce91`:`#85dba0`,u=t>25?`#f57c5e28`:t>17.5?`#ffce9128`:`#85dba028`;m.setAttribute(`stroke`,l),p.setAttribute(`fill`,u)}function ie(t){let l=w>0?T/w:0,f=w>0?E/w:0,p=l>0?1e3/l:0;r.textContent=p>0?`${Math.round(p)} FPS`:`-- FPS`;let m=ks.value?` · SSR`:` · Planar`;i.textContent=`WebGPU · TRAA${m}`,n.dataset.era=y?`2127`:`2027`,a.textContent=l>0?`${l.toFixed(1)} ms`:`—`,o.textContent=D===null?`—`:`${D.toFixed(2)} ms`,s.textContent=`${f.toFixed(2)} ms`,c.textContent=`${ee} / ${j(te)}`,_&&(u.textContent=`${(_.usedJSHeapSize/1048576).toFixed(0)} MiB`);let h=e.domElement.width,g=e.domElement.height;d.textContent=`${h}×${g}`;let v=33.4;for(let e=0;e<A;e++){let t=k[(ne-A+e+If)%If];t>v&&(v=t)}M(Math.min(66.7,v*1.15),l),w=0,T=0,E=0,C=t}return{setVisible(e){v=e,re()},toggle(){return v=!v,re(),v},setFuture(e){y=e},begin(t){if(v){if(S>0){let e=t-S;e>0&&e<500&&(T+=e,w++,k[ne]=e,ne=(ne+1)%If,A<If&&A++)}S=t,x=performance.now(),b=e.info.autoReset,e.info.autoReset=!1,e.info.reset()}},end(t){v&&(E+=performance.now()-x,ee=e.info.render.drawCalls,te=e.info.render.triangles,e.info.autoReset=b,g&&!O&&(O=!0,e.resolveTimestampsAsync(`render`).then(e=>{typeof e==`number`&&Number.isFinite(e)&&e>=0&&(D=D===null?e:D*.8+e*.2)}).catch(()=>{}).finally(()=>{O=!1})),t-C>=zf&&ie(t))}}}var Vf=lt(new Se(800,800,800,800)).setGroup(Xe),Hf=lt(new Se).setGroup(Xe);function Uf(e,t){let n=document.createElement(`canvas`);n.width=1024,n.height=288;let r=n.getContext(`2d`),i=new xe(n);i.colorSpace=x;let a=new pe({map:i,color:new de(1.65,1.65,1.65)});for(let n of ei[+(t>=5)])for(let r of[-1,1]){let i=new P(new v(2.26,.626),a);i.position.set(ya(t)+va(t)*1.66,2.77,n+r*.098),i.rotation.y=r===1?0:Math.PI,e.add(i)}let o=``;return e=>{let{r:n,t:a,exit:s,warning:c}=e,l=a<0?-a:232-a,u=c||s<0&&s>=-4?`発車します`:a<0&&a>=-20?`電車がまいります`:a>=0&&s<0?`停車中`:Math.ceil(l/60)+`分後`;if(o===u)return;o=u,r.fillStyle=`#11191a`,r.fillRect(0,0,1024,288),r.fillStyle=`#cc2040`,r.fillRect(0,0,1024,8);function d(e,t,n,i,a=`#fff`){r.font=`bold `+i+`px sans-serif`,r.fillStyle=a,r.fillText(e,t,n)}d(t+`  東横線　`+(t<5?`横浜方面`:`渋谷方面`),21,65,46),d(`TŌYOKO LINE`,737,63,31,`#dfdfde`),r.fillStyle=n.cars===8?`#2c5087`:`#ac361e`,r.fillRect(17,92,183,97),d(n.kind,34,169,72),d(n.destination,242,170,74,`#ffc862`),d(n.cars+`両`,826,168,66,`#83f6af`),d(n.english,24,252,39),d(u,530,259,48,c?`#fe6443`:`#ffce7a`),r.fillStyle=`#01020655`;for(let e=90;e<288;e+=4)r.fillRect(0,e,1024,1);i.needsUpdate=!0}}async function Wf(e){let t=new D,n=[],r=ec.map(()=>[]);e.traverse(e=>{if(e.name.startsWith(`gate:`)){r[Number(e.name.slice(5))-3].push(e);for(let t of e.children)t.userData.slide&&(n.push(t),t.visible=!1)}});let i=[],a=new we,o=new we;for(let e of[-1,1]){let n=new D;for(let t of r[0][0].children)if(t.userData.slide===e){let e=t.clone();e.visible=!0,n.add(e)}let s=await ys(n);for(let[n,c]of r.entries()){let r=n+3,l=[];for(let e of s.children){let n=new k(e.geometry,e.material,40);n.instanceMatrix.setUsage(_),n.receiveShadow=!0,n.frustumCulled=!1,t.add(n),l.push(n)}let u=-1;i.push(()=>{let t=mc[n].doors;if(t!==u){u=t;for(let[n,i]of c.entries()){let s=Math.floor((100-i.position.z)/20);a.makeTranslation(ic(r,s)?t*1.102*e:0,0,0),o.multiplyMatrices(i.matrixWorld,a);for(let e of l)e.setMatrixAt(n,o)}for(let e of l)e.instanceMatrix.needsUpdate=!0}})}}return{root:t,restore(){for(let e of n)e.visible=!0},animate(){for(let e of i)e()}}}async function Gf(e,t){let n=await Wf(e),r=await Uc(),i=new D;i.add(n.root,r.root);let a=ec.map(e=>Uf(i,e.track)),o={time:gc(t),paused:t.get(`paused`)===`1`};function s(e){o.paused||(o.time+=e);for(let[t,{r:n,consist:i,cars:s,join:c}]of r.formations.entries()){let r=mc[t]=pc(n,o.time),l=Vf.value.getComponent(t);if(Vf.value.setComponent(t,r.active?r.centre:800),Hf.value.setComponent(t,e&&Math.abs(r.centre-l)<4?r.centre-l:0),a[t](r),i.visible=r.active,r.active)for(let e=0;e<s.length;e++){let{unit:t,moving:i,side:a}=s[e],o=rc(n.track,e)+r.dz,l=Oa(n.track,o-6.67),u=Oa(n.track,o+6.67),d=Ca(n.track,l),f=Ca(n.track,u);t.position.set((d+f)/2,(Sa(l)+Sa(u))/2,(l+u)/2),t.rotation.set(-Math.atan2(Sa(u)-Sa(l),Math.hypot(f-d,u-l)),Math.atan2(f-d,u-l),0,`YXZ`),e&&c(e,t,s[e-1].unit);for(let e=0;e<i.length;e++)i[e].position.set(-a*r.doors*.093,0,(e===0?-1:1)*r.doors*.675)}}n.animate()}return{root:i,clock:o,update:s,restore:n.restore}}function Kf(){let e=tn().y.mul(tn().y),t=Kt.z.mul(2.1).add(bu.mul(1.66)).add(Kt.x.mul(.71));return Kt.add(I(e.mul(.032).mul(Ie(t)),0,e.mul(.046).mul(Ct(t.mul(.75)))))}async function qf(e){let t=J(401238),n=(e,n)=>e+t()*(n-e),{sin:r,cos:i,PI:a}=Math,o=[],s=[],c=[],l=[],u=[7442212,0xb7c951,7311905,0x99b630,4557620,0x98bc42].map(e=>new de(e));function d(e,d,f){let p=u[Math.floor(t()*u.length)],m=7+Math.floor(7*t()),h=r(d*1.72)+.52*i(e*2.1),g=n(.14,.58),_=n(.014,.046);for(let t=0;t<m;t++){let u=t*2.4+d,m=i(u),v=r(u),y=f*n(.65,1.17),b=_*n(.57,1.37),x=n(.006,.053),S=n(.22,.87),C=n(-2.74,2.74),w=n(.7,1.3),T=y>.27?6:4;for(let t=0;t<=T;t++){let n=t/T,f=x+S*y*n*(1-.48*n),_=u+C*n,E=e+m*f+.12*h*y*n*n,D=d+v*f-g*y*n*n,O=-1.391+y*n*(1-.68*S*n*n),ee=b*(.4+.64*r(a*n))*(1-n**5),te=o.length/3;for(let e of[-1,1]){o.push(E-r(_)*ee*e,O,D+i(_)*ee*e);let t=w*(.18+1.21*n)*(.91+.16*e);s.push(p.r*t,p.g*t,p.b*t),c.push(e,n)}t&&l.push(te-2,te,te-1,te-1,te,te+1)}}}for(let e of[-1,1]){e===1&&await Pi();for(let r=0;r<196;r++){let r=n(-57,57);if(e<0&&r<-2.5)continue;let i=t()<.49?n(6.96,7.89):n(4.44,5.06),a=n(.22,.71);for(let t=0;t<8;t++)d(e*(i+n(-.15,.15)),r+n(-.42,.42),a*n(.56,1))}for(let r=-86;r<87;r++){if(e<0&&r<-4||t()<.49)continue;let i=cn+n(-.35,.35),a=r*.625,o=n(.13,.38);for(let t=0;t<4;t++)d(e*(i+n(-.105,.105)),a+n(-.087,.087),o*n(.58,1))}}await Pi();let f=new Oe;f.setAttribute(`position`,new g(o,3)),f.setAttribute(`uv`,new g(c,2)),f.setAttribute(`color`,new g(s,3)),f.setIndex(l),f.computeVertexNormals();let p=new T({side:2,roughness:.8,vertexColors:!0});p.userData={organic:!0,finish:`riverGrass`};let m=new P(f,p);m.receiveShadow=!0,e.add(m)}function Jf(e,t){switch(e){case`groundcover`:{let e=tn(),n=Ve(e.mul(2)),r=z(.005,.026,H(n.x.sub(.5))).oneMinus(),i=Ft(.5,e.x).mul(Ft(e.y,.5)),a=z(.04,.93,n.y),o=z(.66,.93,t.r),s=V(L(1.28),L(.32),a),c=L(.98).sub(a.mul(.34)).sub(H(n.x.sub(.5)).mul(.35)).add(r.mul(.64)).add(o.mul(.34));return V(c,s,i)}case`crown`:{let e=z(-.005,.04,t.g.sub(t.r)).oneMinus();return L(1.04).sub(z(.04,.45,t.g).mul(.51)).add(e.mul(4))}case`liriope`:return V(L(1.29),L(.51),tn().y);case`epiphyte`:return V(L(.89),L(.34),tn().y);case`riverGrass`:return V(L(1.48),L(.49),tn().y);case`pond`:return tn().x;case`windfall`:return L(.86);default:return null}}function Yf(e,t){let n=Wt(e,0,1),r=V(n,wt(n),.54),i=I(.82,.73,1.95).mul(t);return{opticalDepth:i,transmission:r.mul(Dt(i.negate()))}}function Xf(e,t,n,r,i,a){let o=ze(e,n).negate(),s=F(0,o.add(.24).div(1.24)),c=ze(t,n).negate(),l=.52,u=L(1-l*l).mul(nt(F(.01,L(1.2704).sub(c.mul(2*l))),-1.5)),d=L(.42).mul(L(1).sub(H(o))),f=i.mul(Dt(a.mul(d).negate()));return r.mul(1/Math.PI).mul(f).mul(s).mul(L(.63).add(u.mul(.33)))}async function Zf(e=!1){let t=e?`afterlight.bin`:zu?`evening.bin`:`daylight.bin`,n=`./`+t+`?bake=07d&grid=`+Uu.toArray().join(`x`),r=Uu.x*Uu.y*Uu.z*24*Uint16Array.BYTES_PER_ELEMENT,i;try{let e=await fetch(n,{cache:`no-cache`});if(!e.ok)throw new Tu(`probes`,t+` (HTTP `+e.status+`)`);if(i=await e.arrayBuffer(),i.byteLength!==r)throw new Tu(`probes`,t+` (`+i.byteLength+` / `+r+` bytes)`)}catch(e){throw e instanceof Tu?e:new Tu(`probes`,t,e)}let a=new Uint16Array(i),o=new ie(a,Uu.x*6,Uu.y,Uu.z);return o.format=f,o.type=te,o.minFilter=o.magFilter=M,o.needsUpdate=!0,o}var Qf=class extends r{alongTrack;constructor(e=!1){super(),this.alongTrack=e}setup(e){let t=e.scene?.environment;if(!t)return null;let n=mt.negate().reflect(Ut),r=V(n,Ut,Xt(Je)).normalize().transformDirection(gt),i=e.scene.userData.approaches,a=St(t,r,Je);if(this.alongTrack&&i){let e=$t.z,n=(t,n)=>{let i=Wt(e.sub(n).mul(.045),-.9,.9);return St(t,At(r.add(I(0,0,i))),Je)};a=V(n(i[0],-81),n(t,8.4),z(-83,-5,e)),a=V(a,n(i[1],81),z(6,82,e))}return e.context.radiance.addAssign(a.mul(Yt)),null}},$f=L(0),ep=(e,t)=>an(e,t);function tp(e,t,n,r){let i=z(14.1,15.75,H(t.x.sub(8))).add(z(104,107.75,H(t.z))).add(z(3.9,5,t.y)).add(z(.3,1.8,t.y.negate())).toVar(),a=n.y.mul(.5).add(.5),o=V(I(.125,.098,.082),I(.48,.57,.73),a),s=o.toVar(),c=r?V(I(.125,.098,.082),I(.48,.57,.73),a.oneMinus()):null,l=r?c.toVar():null;return en(i.lessThan(1),()=>{let a=I(Wu.x,Wu.y,Wu.z),u=I(Uu.x,Uu.y,Uu.z),d=n.mul(n),f=He(n.x.greaterThanEqual(0),L(0),L(1)),p=He(n.y.greaterThanEqual(0),L(2),L(3)),m=He(n.z.greaterThanEqual(0),L(4),L(5)),h=t.add(n.mul(.185)).sub(a).div(Gu),g=Wt(h,I(0),u.sub(1)).add(.5).div(u),_=t=>Ht(e,I(t.add(g.x).div(6),g.y,g.z)).level($f).rgb,v=_(f).mul(d.x).add(_(p).mul(d.y)).add(_(m).mul(d.z));if(s.assign(V(v,o,i)),r){let r=t.sub(n.mul(.185)).sub(a).div(Gu),o=Wt(r,I(0),u.sub(1)).add(.5).div(u),s=t=>Ht(e,I(t.add(o.x).div(6),o.y,o.z)).level($f).rgb,h=s(L(1).sub(f)).mul(d.x).add(s(L(5).sub(p)).mul(d.y)).add(s(L(9).sub(m)).mul(d.z));l.assign(V(h,c,i))}}),{front:s.mul(Math.PI),back:r?l.mul(Math.PI):null}}var np=ct(([e])=>{let t=Xu.field.x,n=I(1).toVar();return en(t.greaterThanEqual(0),()=>{let r=Wt(e.z.sub(Xu.field.w).mul(.021),-.53,.61),i=z(.52,.596,t.sub(r)).mul(z(Yu+.28,Yu+.38,t.add(r.mul(.78))).oneMinus()),a=Xu.field.z,o=Tt(Ze(e.z.mul(.25)),3),s=Ft(1.5,o),c=Ft(3.14,e.y).mul(Ft(e.y,3.25)),l=V(I(1),I(.061,.118,.18),i);n.assign(l.mul(V(I(1),V(I(.045),I(1.1,2.77,3.21),s.mul(a)),i.mul(c))))}),n}),rp=class extends n{opts;sampledMap;leafOpt=null;constructor(e,t=null){super(),this.opts=e,this.sampledMap=t}start(e){let{finish:t,sourceMap:n,reflection:r}=this.opts;if(r)this.leafOpt=null;else{let e=Jf(t,this.sampledMap??(n?B(n,tn()):null));this.leafOpt=e?Yf(Zt.rgb,e):null}super.start(e)}direct(e,t){super.direct(e,t);let{reflectedLight:n,lightDirection:r,lightColor:i}=e;if(this.leafOpt&&n.directDiffuse.addAssign(Xf(Ut,mt,r,i,this.leafOpt.transmission,this.leafOpt.opticalDepth)),!this.opts.weather&&!this.opts.moving){let e=$t,t=Wt(e.y.oneMinus().add(1.73).div(Vu.y),0,zu?16:5),r=e.x.add(t.mul(Vu.x)),i=e.z.add(t.mul(Vu.z)),a=Jt(80,100,100,80).sub(H(Vf.sub(i))),o=z(Jt(-.2),Jt(.2),a),s=Jt(-5.815,5.815,10.245,21.875),c=zu?F(e.x.sub(s),s.sub(r)):F(s.sub(e.x),r.sub(s)),l=ze(o,z(Jt(1.35),Jt(1.52),c).oneMinus()),u=Wt(l,0,1).mul(z(2.56,2.79,e.y).oneMinus()).mul(.91);if(n.directDiffuse.mulAssign(u.oneMinus()),n.directSpecular.mulAssign(u.oneMinus()),this.opts.floor){let t=ze(o,z(Jt(1.5),Jt(4.4),H(s.sub(e.x))).oneMinus());n.directDiffuse.addAssign(I(.037,.042,.039).mul(t))}}}indirectSpecular(e){let{field:t}=this.opts,{front:n,back:r}=tp(t,$t,bt,!!this.leafOpt);e.context.iblIrradiance.assign(zu&&!this.opts.weather?n:n.mul(1.28)),super.indirectSpecular(e),this.leafOpt&&r&&e.context.reflectedLight.indirectDiffuse.addAssign(r.mul(this.leafOpt.transmission).mul(.46/Math.PI))}finish(e){if(super.finish(e),this.opts.weather)return;let{reflectedLight:t,outgoingLight:n}=e.context,r=Xu.field.x;en(r.greaterThanEqual(0),()=>{let e=$t,i=Wt(e.z.sub(Xu.field.w).mul(.021),-.53,.61),a=z(.46,1,r.sub(i)).mul(z(Yu,Yu+.46,r.add(i.mul(.46))).oneMinus()),o=Xu.field.z,s=Dt(H(r.sub(Ju+.21).sub(i.mul(.75))).mul(-9)).add(Dt(H(r.sub(Yu).sub(i.mul(.39))).mul(-7)).mul(.84)),c=t.directDiffuse.add(t.directSpecular),l=t.indirectDiffuse.add(t.indirectSpecular),u=l.mul(I(.036,.119,.211)).mul(L(.53).add(o.mul(.62))).toVar(),d=Ie(r.mul(3.04).add(e.z.mul(.23)));u.addAssign(c.mul(I(.26,.088,.028).mul(o).mul(L(1).add(d.mul(.071))).add(I(.012,.035,.058))));let f=I(et(e.x).mul(2.97),3.2,Ze(e.z.sub(4).div(12)).mul(12).add(10)).sub(e),p=I(f.x,f.y,et(f.z).mul(F(0,H(f.z).sub(1.28)))),m=F(0,ze(At(p.add(1e-4)),bt));u.addAssign(I(.057,.238,.385).mul(m).mul(Zt.rgb).mul(o).div(L(1).add(ze(p,p).mul(.15))));let h=V(l.add(c),u,a);n.assign(h.add(s.mul(c.mul(I(1.4,.96,.72)).add(Zt.rgb.mul(I(.63,.45,.26))))))})}},ip=class e extends t{source;opts;cacheKey;refl=null;reflClipped=null;sampledMap=null;pavingSlope=null;agedRelief=null;constructor(e,t){if(super(),this.source=e,this.opts=t,this.cacheKey=[t.moving,!!t.weather,t.organic,!!e.userData.sway,!!e.userData.swim,t.aged,t.finish,t.packedRoughness,t.packedAO,t.hasEmissive,!!e.userData.atlasEmissive,!!e.userData.paintEmissive,!!t.clipFloor,!!t.reflection].join(`-`),this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.roughnessMap=t.packedRoughness?null:e.roughnessMap,this.aoMap=t.packedAO?null:e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.userData.atlasEmissive?null:e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.transparent=e.transparent,this.opacity=e.opacity,t.finish===`laminate`){let e=Xt(H(ze(Ut,mt)).clamp(0,1).oneMinus());this.opacityNode=V(ep(`opacity`,`float`),L(.96),e)}if(this.depthWrite=e.depthWrite,this.depthTest=e.depthTest,this.side=e.side,this.vertexColors=e.vertexColors,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.userData={...e.userData},t.packedAO&&e.map&&(this.aoNode=V(L(1),Zt.a,ep(`aoMapIntensity`,`float`))),!t.weather&&t.hasEmissive&&!e.userData.atlasEmissive){let t=e.userData.paintEmissive?Zt.rgb.mul(st(`emissiveGain`,`float`)):Be;this.emissiveNode=t.mul(np($t))}if(t.weather){let n=t.finish===`riverGrass`?Kf():e.userData.sway?wu():null;n&&(this.positionNode=n,this.castShadowPositionNode=n)}if([`groundcover`,`crown`,`riverGrass`,`pond`,`windfall`,`liriope`,`epiphyte`].includes(t.finish)){let e=I(t.sunVec.x,t.sunVec.y,t.sunVec.z);this.receivedShadowPositionNode=$t.add(e.mul(.019)).sub(bt.mul(.008))}}getReflection(t){return t?this.reflClipped??=new e(this.source,{...this.opts,clipFloor:!0,reflection:!0}):this.refl??=new e(this.source,{...this.opts,clipFloor:!1,reflection:!0})}customProgramCacheKey(){return super.customProgramCacheKey()+`|`+this.cacheKey}setupObserver(e){let t=super.setupObserver(e);return t.hasNode=!1,t}setupEnvironment(e){return this.opts.reflection&&(this.opts.finish===`groundcover`||this.opts.finish===`crown`)?null:e.scene?.environment?new Qf(this.opts.moving):null}setupLightingModel(){return new rp(this.opts,this.sampledMap)}setupDiffuseColor(e){this.opts.clipFloor&&en($t.y.lessThan(Os),()=>{_t()}),this.sampledMap=null;let t=this.colorNode;this.opts.sourceMap&&(this.opts.packedAO||this.opts.packedRoughness||this.opts.finish===`groundcover`||this.opts.finish===`crown`||this.userData.atlasEmissive)&&(this.sampledMap=ep(`map`,`texture`).toVar(),this.colorNode=Jt(ep(`color`,`color`).mul(this.sampledMap.rgb),this.sampledMap.a),!this.opts.weather&&this.userData.atlasEmissive&&(this.emissiveNode=this.sampledMap.rgb.mul(st(`emissiveGain`,`float`)).mul(np($t)))),super.setupDiffuseColor(e),this.colorNode=t}setupVariants(e){let{finish:t,floor:n,aged:r,moving:i,weather:a,organic:o,abrasions:s,aggregate:c,packedRoughness:l}=this.opts,u=(t===`paint`?tn().x:l&&this.sampledMap?ep(`roughness`,`float`).mul(this.sampledMap.a):it).toVar(),d=(t===`paint`?tn().y:Ue).toVar();if(this.pavingSlope=null,this.agedRelief=null,n){let e=$t.xz,n=e.div(t===`edge`?R(.32,.45):R(.295,.59)),r=Ze(n),i=Ve(n).sub(.5),a=L(.5).sub(H(i)),o=Mt(We(n),R(.28)),l=Ve(Ve(ze(r,R(.06711,.5306))).mul(52.982)),d=z(R(.003,.001).sub(o.mul(.5)),R(.009,.005).add(o.mul(.5)),a).oneMinus(),f=z(R(.002),R(.019,.012).add(o.mul(.45)),a).oneMinus().mul(z(R(.024),R(.097),o).oneMinus()),p=F(d.x,d.y),m=B(s,e.mul(.126)).r,h=B(c,e.mul(.525)).g,g=B(c,e.mul(.089)).g,_=Mt(H(e.x),H(e.x.sub(16.06))),v=z(0,.43,H(_.sub(3))).oneMinus(),y=L(.97).add(Wt(h.sub(.108).mul(1.12),-.13,.21)),b=Wt(m.mul(1.05).sub(.05),.28,1);Zt.rgb.mulAssign(I(.96,.99,1).mul(L(.875).add(l.mul(.2))).mul(y).mul(b)),Zt.rgb.mulAssign(V(.965,1.125,z(.06,.29,g))),Zt.rgb.mulAssign(L(1).sub(v.mul(.22))),Zt.rgb.mulAssign(L(1).sub(p.mul(.71))),u.assign(Wt(u.sub(.105).add(l.mul(.072)).add(p.mul(.35)).add(H(h.sub(.09)).mul(.34)).add(m.oneMinus().mul(.36)),.32,.94));let x=z(2.08,3.91,_.add(g.mul(1.65))),S=z(.18,.95,H(_.sub(1.72))),C=Wt(x.mul(.62).add(S.mul(.21)).add(z(.071,.244,B(c,e.mul(R(.391,.226))).g).mul(.43)),0,1);Zt.rgb.mulAssign(L(1).sub(C.mul(.28))),u.assign(V(u,Wt(L(.19).add(h.mul(.64)).add(p.mul(.23)),.17,.79),C)),this.pavingSlope=I(et(i.x).mul(f.x),0,et(i.y).mul(f.y)).toVar()}else if(r){let e=H(Rt),t=i?Kt.z:$t.z,n=He(e.x.greaterThan(.7),R(t,$t.y),R($t.x,$t.y)),r=He(e.y.greaterThan(.62),R($t.x,t),n).toVar(),a=B(c,r.mul(.78)).g,o=B(c,r.mul(R(.21,.094))).g,l=B(s,r.mul(.4)).r,f=z(.018,.51,H($t.y)).oneMinus(),p=Wt(L(.86).add(Mt(.31,a).mul(.84)).add(o.sub(.11).mul(.66)),.54,1.23),m=z(.21,.52,a.mul(1.2).add(o.mul(.3)));Zt.rgb.mulAssign(p.mul(L(.74).add(l.mul(.26)))),Zt.rgb.mulAssign(L(1).sub(f.mul(L(.14).add(o.mul(.46))))),Zt.rgb.assign(V(Zt.rgb,I(.106,.056,.027),m.mul(.4).mul(L(1).sub(d.mul(.6))))),u.assign(Wt(u.add(m.mul(.25)).add(l.oneMinus().mul(.22)),.08,.98))}if(t===`pond`&&a){let e=B(a.erosion,$t.xz.mul(4.47)).rb,t=z(.64,.88,e.x.add(e.y.mul(.09)));Zt.rgb.mulAssign(I(L(.69).add(e.x.mul(.48)).add(e.y.mul(.12))).add(I(.37,-.45,-.26).mul(t))),u.assign(L(.37).add(e.x.mul(.26)))}a&&!o&&(this.agedRelief=Su($t,Zt.rgb,u,d,a,c,n,t===`enamel`).toVar()),this.roughnessNode=u,this.metalnessNode=d,super.setupVariants(e)}setupNormal(){let e=super.setupNormal();if(this.pavingSlope){let t=Lt(It);e=At(e.add(t.mul(this.pavingSlope).mul(.184)))}return this.agedRelief&&!this.opts.reflection&&(e=Cu(e,this.agedRelief)),e}};function ap(e,t,n=!1,r){let i=Kn(),a=Vn(`asphalt_02`),o=r?Lu:Vu,s=new Map;e.traverse(e=>{if(!(e instanceof P)||!(e.material instanceof T))return;let c=e.material,l=s.get(c);if(!l){let e=c.userData.finish||``,u=e===`floor`||e===`edge`,d=!!c.userData.organic||!!c.alphaTest&&c.side===2,f=!!(c.emissiveIntensity&&c.emissive.getHex()),p=!r&&!c.map&&!c.transparent&&!f,m=!!c.map&&c.roughnessMap===c.map,h=!!c.map&&c.aoMap===c.map;l=new ip(c,{field:t,abrasions:i,aggregate:a,sunVec:o,moving:n,weather:r,finish:e,organic:d,aged:p,floor:u,packedRoughness:m,packedAO:h,baseRoughness:c.roughness,baseAOIntensity:c.aoMapIntensity,sourceMap:c.map,hasEmissive:f}),s.set(c,l)}e.material=l})}function op(e,t,n,r,i,a,o){return ct(()=>{let s=B(n,t(e)),c=B(r,t(e)),l=e.sub(.5).mul(R(1.78,1)),u=F(0,Mt(s.a,c.a)),d=Dt(u.mul(-.117)).oneMinus(),f=Bt(l),p=B(i,l.mul(.59).add(R(o.mul(.04),o.mul(.012)))).r,m=B(i,l.mul(2.8).sub(R(o.mul(.02),o.mul(.1)))).r,h=V(L(-.28),L(1.31),a),g=d.oneMinus().mul(.72).add(f.mul(.18)).add(p.sub(.5).mul(.22)).add(m.sub(.5).mul(.085)).add(.045),_=h.sub(g),v=z(-.145,.145,_),y=Dt(H(_).mul(-16)),b=Dt(H(_).mul(-66)),x=R(.5).sub(e).mul(y.mul(.041).add(b.mul(.018))).mul(p.add(.8)),S=B(n,t(e.add(x))).rgb,C=B(r,t(e.sub(x))).rgb,w=V(S,C,v).toVar();w.r.assign(V(w.r,s.r,y.mul(.43).mul(v.oneMinus()))),w.b.assign(V(w.b,c.b,y.mul(.43).mul(v))),w.addAssign(I(1,.68,.27).mul(y.mul(.41).add(b.mul(.51))).mul(L(.22).add(m.mul(.8)))),w.addAssign(I(.055,.081,.093).mul(Ie(a.mul(Math.PI))).mul(p.add(.65)));let T=on(F(w,I(0)));return Jt(T,1)})()}function sp(e){let t=[],n=[],r=(e,t,n,r,i)=>new he(new N(e,i,t),new N(n,i,r));for(let e=-108;e<108;e+=3)for(let n of[0,16.06])t.push(r(n-8.35,e,n-4.25,e+3,Ts),r(n+4.25,e,n+8.35,e+3,Ts));let{width:i,height:a,data:o}=e.image;if(!o)throw Error(`水たまりのマスクを読み込めません`);for(let e=0;e<a;e+=48)for(let t=0;t<i;t+=i/2){let s=i,c=-1;for(let n=e;n<Math.min(a,e+48);n++)for(let e=t;e<t+i/2;e++)o[n*i+e]<123||(e<s&&(s=e),e>c&&(c=e));s<=c&&n.push(r((s-1)/i*8.5-4.25,(e-1)/a*216-108,(c+2)/i*8.5-4.25,(e+49)/a*216-108,Es))}for(let e of n.slice())n.push(r(16.06-e.max.x,-e.max.z,16.06-e.min.x,-e.min.z,Es));let s=new ee,c=new we,l=new N,u=le.smoothstep;return(e,r,i,a)=>{let o=i===Ts;e.updateMatrixWorld(),c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(c,ce,e.reversedDepth);let d=c.elements,f=e.projectionMatrix.elements[0],p=e.projectionMatrix.elements[5],m=1/Math.hypot(1,1/f,1/p),h=1,g=-1,_=-1,v=1;for(let r of o?t:n){if(!s.intersectsBox(r))continue;let t=r.distanceToPoint(e.position),n=(o?1:.33)*.093*Math.SQRT1_2+.03312;if(!o)for(let e of Gs)a-e.z>=1.68||(l.set(e.x,i,e.y),n+=.1872*Math.exp(-6*Math.max(0,r.distanceToPoint(l)-1.52)));let c=2*n*(1-.83*u(t,6,25)),y=c/Math.max(m-c,.001),b=y*Math.hypot(f,1),x=y*Math.hypot(p,1);for(let e=0;e<4;e++){let t=e&1?r.min.x:r.max.x,n=e&2?r.min.z:r.max.z,a=d[3]*t+d[7]*i+d[11]*n+d[15];if(a<=0){h=v=-1,g=_=1;break}let o=(d[0]*t+d[4]*i+d[8]*n+d[12])/a,s=(d[1]*t+d[5]*i+d[9]*n+d[13])/a;h=Math.min(h,o-b),g=Math.max(g,o+b),v=Math.min(v,s-x),_=Math.max(_,s+x)}if(h<=-1&&g>=1&&_>=1&&v<=-1)break}if(g<=h||_<=v)return!1;let y=Math.max(0,Math.floor((h+1)*r.width*.5)-2),b=Math.max(0,Math.floor((1-_)*r.height*.5)-2),x=Math.min(r.width,Math.ceil((g+1)*r.width*.5)+2),S=Math.min(r.height,Math.ceil((1-v)*r.height*.5)+2);return r.scissor.set(y,b,x-y,S-b),r.scissorTest=!0,!0}}function cp(e,t){let n,r,i=new ve,a=new l(1,1,{format:f,type:te}),o=a.clone();return{track:a,puddle:o,trackMirror:B(a.texture),puddleMirror:B(o.texture),draw(t,s,c,l,u=!1){if(ks.value)return;let d=n??=sp(e);if(!r||r.scene!==s){let e=[],t=[];s.traverse(n=>{if(n.userData.underwater)t.push(n);else if(n instanceof P&&n.material instanceof ip){let t=n.geometry.boundingBox,r=n.material.userData.organic?.07:0,i=n instanceof k||!t?-1/0:t.min.y-r,a=n.material.getReflection(!1),o=i<.008?n.material.getReflection(!0):null;e.push({mesh:n,base:n.material,refl:a,clipped:o,minY:i})}}),r={scene:s,items:e,underwater:t}}let f=[];for(let e of r.underwater)e.visible&&(e.visible=!1,f.push(e));i.copy(c,!1),i.coordinateSystem=c.coordinateSystem,i._reversedDepth=c._reversedDepth;let p=c.quaternion;i.quaternion.set(-p.x,p.y,-p.z,p.w);function m(e,n){if(i.position.y=2*e-c.position.y,d(i,n,e,l)){Os.value=e;for(let t of r.items)t.mesh.material=t.clipped&&t.minY<e?t.clipped:t.refl;t.setRenderTarget(n),t.render(s,i)}}try{u||m(Ts,a),m(Es,o)}finally{Os.value=-1e3;for(let e of r.items)e.mesh.material=e.base;for(let e of f)e.visible=!0}}}}function lp(e,t=!1){let n=zu&&t,{st:r,point:i,readLinearZ:a,contact:o,rtUV:s,cameraWorld:c,projScale:l,sunDir:u,shadowTex:d,worldToSun:f,time:p,erosion:m,bank:h,waves:g,steps:_,trackMirror:v,puddleMirror:y,stationProbe:b,dry:x}=e,S=L(0),{waterSlope:C,caustic:w}=vu(g,_,p),T=I(Ds.x,Ds.y,Ds.z),E=Lt(c),D=xt(E),O=R(.5).div(l),ee=e=>e.xy.mul(O).div(F(e.z.negate(),.001)).add(.5),te=e=>e.xy.mul(O).div(e.z.negate()).add(.5),k=e=>{let t=f.mul(Jt(e,1)).xyz;return d.sample(R(t.x,t.y.oneMinus())).compare(t.z)},ne=ct(([e,t])=>{let n=I(0).toVar(),r=L(0).toVar();en(t.y.greaterThan(0),()=>{let i=I(D.mul(t)),o=L(0).toVar(),c=Nt(!0).toVar();rt(40,({i:t})=>{let l=L(t).add(1),u=L(.018).add(l.mul(L(.042).add(l.mul(L(.011).add(l.mul(62e-5)))))),d=e.add(i.mul(u));en(d.z.greaterThanEqual(-.05),()=>{Pt()});let f=te(d).toVar();en(f.x.lessThan(0).or(f.y.lessThan(0)).or(f.x.greaterThan(1)).or(f.y.greaterThan(1)),()=>{Pt()});let p=a(f).negate().sub(d.z).toVar();en(c.and(p.greaterThanEqual(0)),()=>{let t=o.toVar(),c=u.toVar();rt(5,()=>{let n=t.add(c).mul(.5),r=e.add(i.mul(n)),o=te(r),s=a(o).negate().sub(r.z);en(s.greaterThanEqual(0),()=>{c.assign(n),f.assign(o),p.assign(s)}).Else(()=>{t.assign(n)})});let l=L(.04).sub(e.z.add(i.z.mul(c)).mul(.012));en(p.lessThan(l),()=>{let e=Mt(f,f.oneMinus()),t=z(.003,.054,Mt(e.x,e.y)).mul(z(l.mul(.24),l,p).oneMinus());n.assign(x.sample(s(f)).level(S).rgb),r.assign(t),Pt()})}),c.assign(p.lessThan(0)),o.assign(u)})});let i=n.toVar();return en(r.lessThan(1),()=>{let e=qt(b,t,L(.95)).rgb;i.assign(V(e,n,r))}),i});return ct(()=>{let e=i(r).toVar(),a=I(E.mul(e)).toVar(),l=c.mul(Jt(0,0,0,1)).xyz,d=l.add(a),f=t?Nt(!1):d.y.lessThan(Ts),p=He(f,L(Ts),L(Es)),g=p.sub(l.y).div(Mt(a.y,-1e-4)),_=l.add(a.mul(g)),b=_.xz,O=R(Mt(H(b.x),H(b.x.sub(16.06))),H(b.y)),te=Ws(h,b),A=O.x.lessThan(8.35).and(O.y.lessThan(106)).and(O.x.greaterThan(4.25)),re=d.y.lessThan(p).and(d.y.greaterThan(-.014)).and(O.x.lessThan(4.25)).and(O.y.lessThan(107)),j=He(f,He(A,L(1),L(0)),He(re,z(-.018,.026,te),L(0))).toVar(),M=r.toVar(),ie=e.toVar(),ae=I(0).toVar(),N=L(0).toVar(),oe=I(0,1,0).toVar(),se=I(0,-1,0).toVar(),ce=d.toVar();en(j.greaterThan(0),()=>{ae.assign(At(a)),N.assign(Bt(l.sub(_)));let e=C(b,f).mul(z(6,25,N).mul(.83).oneMinus());oe.assign(At(I(e.x,1,e.y))),en(f,()=>{se.assign(Re(ae,oe,.751));let t=L(.69).div(F(se.y.negate(),.3)),n=V(r,ee(I(D.mul(_.add(se.mul(t)).sub(l)))),.24).add(e.mul(.116)),a=i(n),o=l.add(I(E.mul(a))),s=Mt(n.x,n.y).greaterThan(.001).and(F(n.x,n.y).lessThan(.999));en(s.and(o.y.lessThan(p)).and(H(o.x).lessThanEqual(8.36)),()=>{M.assign(n),ie.assign(a),ce.assign(o)})})});let le=o(x.sample(s(M)).level(S).rgb,M,ie).toVar(),ue=Jt(le,F(1,e.z.negate())).toVar();return en(j.greaterThan(0),()=>{let t=kt(ae,oe),r=I(0).toVar();en(ks,()=>{r.assign(ne(e.mul(g),t))}).Else(()=>{let e=ee(I(D.mul(t.mul(I(1,-1,1))))),n=s(R(e.x,e.y.oneMinus()));r.assign(He(f,v.sample(n).level(S).rgb,y.sample(n).level(S).rgb))});let i=Wt(ze(oe,ae.negate()),0,1),a=L(.024).add(nt(i.oneMinus(),4.7).mul(.957)),o=k(_.add(I(0,.019,0))),c=I(0).toVar();en(f,()=>{let e=Wt(p.sub(ce.y),0,2),t=w(ce.xz.add(u.xz.mul(e).mul(.72))),n=k(ce.add(I(0,.045,0))),i=Mt(2.6,t.mul(1.43)).mul(n).mul(z(0,.34,e)),s=le.mul(L(.93).add(i)),l=Dt(T.negate().mul(e).div(F(se.y.negate(),.3))),d=B(m,b.mul(.123)).level(S).r,f=V(I(.055,.107,.085),I(.176,.284,.197),o).mul(V(I(.86,1.17,.83),I(.81,.82,1.17),d)),h=s.mul(l).add(f.mul(l.oneMinus()).mul(L(.74).add(i.mul(.49)))),g=Mt(.94,L(.047).add(a.mul(.86)));c.assign(V(h,r.mul(I(.88,.99,1.04)),g))}).Else(()=>{let e=V(le.mul(I(.53,.59,.61)),r,Mt(.96,L(.25).add(a.mul(.95))));c.assign(V(le,e,j))});let l=F(ze(t,u),0),d=n?I(1,.66,.34):I(1,.99,.91),h=n?I(.65,.556,.46):I(.44,.57,.68);c.addAssign(d.mul(o).mul(j).mul(nt(l,1860).mul(17).add(nt(l,140).mul(.67)))),c.assign(V(c,h,Dt(N.mul(N).mul(n?-58e-6:-45e-6)).oneMinus())),ue.assign(Jt(c,F(1,e.z.negate().mul(g))))}),ue})()}function up(e,t=!1,n=!1){let r=!n&&e;return new l(1,1,{depthBuffer:t,samples:0,format:r?se:f,type:r?ue:te})}var dp=[[0,.5-1/3],[.25,.5-2/3],[-.25,.5-1/9],[.5-1/8,.5-4/9],[.5-5/8,.5-7/9],[.5-3/8,.5-2/9],[.5-7/8,.5-5/9],[.5-1/16,.5-8/9]];function fp(e,t,n,r,i){let a=e.hasFeature(`rg11b10ufloat-renderable`),o=up(a,!0,!0);o.depthTexture=new ye(1,1,S);let c=[up(a),up(a)],u=new l(1,1,{depthBuffer:!1,samples:0,format:s,type:S,minFilter:E,magFilter:E}),d=new l(1,1,{depthBuffer:!1,samples:0,format:ae,type:te,minFilter:E,magFilter:E}),p=new l(1,1,{depthBuffer:!1,samples:0,format:f,type:te,minFilter:E,magFilter:E}),m=Array.from({length:5},()=>up(a)),h=up(a,!1,!0),g=up(a,!1,!0),_=up(a,!1,!0),v=lt(new ke),y=lt(new ke(1,1)),b=lt(new ke(0,0)),x=lt(new ke(1,1)),C=lt(new ke(0,0)),w=lt(new ke(1,1)),T=lt(new ke(0,0)),D=lt(new ke(1,1)),O=lt(t.projectionMatrixInverse),ee=lt(new ke(0,0)),k=lt(1),ne=lt(t.matrixWorld),A=lt(Vu.clone()),re=B(n.sun.shadow.map.depthTexture),j=lt(n.sun.shadow.matrix.clone()),M=lt(0),ie=lt(0),oe=lt(1),se=lt(new ke),ce=B(o.texture),le=lt(new N),ue=lt(new De),de=lt(new N),fe=new De,pe=new De,me=new we,P=lt(1),he=new we,ge=new N,_e=lt(0),ve=lt(0),be=lt(1.08),xe=lt(ge),Ce=lt(he),Te=lt(0),Ee=new Se(-1,0,0,0),Oe=lt(Ee.clone()),Ae=e=>R(e.x,e.y.oneMinus()),je=()=>R(tn().x,tn().y.oneMinus()),Me=()=>R(at.x,Ot.y.sub(at.y)),Ne=e=>Ve(Ve(ze(e,R(.06711056,.00583715))).mul(52.9829189)),Pe=e=>{let t=Wt(Ze(R(e.x,e.y.oneMinus()).mul(y)),R(0),b);return vt(u.texture,jt(t)).r},Fe=ct(([e])=>{let t=Pe(e);return I(e.mul(2).sub(1).mul(D).mul(t),t.negate())}),Le=ct(([e,t])=>{let n=L(1).toVar(),r=t.z.negate();return en(r.lessThanEqual(40),()=>{let i=Ze(R(e.x,e.y.oneMinus()).mul(y)),a=e.mul(2).sub(1).mul(D),o=v.mul(2).mul(D),s=e=>{let n=Wt(i.add(R(e.x,e.y.negate())),R(0),b),s=vt(u.texture,jt(n)).r;return I(a.add(e.mul(o)).mul(s).sub(t.xy),r.sub(s))},c=s(R(1,0)),l=s(R(-1,0)).negate(),d=s(R(0,1)),f=s(R(0,-1)).negate(),p=He(H(c.z).lessThan(H(l.z)),c,l),m=He(H(d.z).lessThan(H(f.z)),d,f),h=At(dt(p,m)),g=Ne(Me()).mul(6.283),_=R(Ct(g),Ie(g)).toVar(),x=L(0).toVar(),S=Mt(128,L(.38).div(r.mul(v.y))).mul(1/324),C=yt(-.73737,.67549,-.67549,-.73737);rt(18,({i:e})=>{let t=L(e).add(.5),n=tt(_.mul(L(1.5).add(S.mul(t).mul(t)))),r=s(n),i=ze(r,r),a=F(0,ze(h,r).mul(ot(F(i,1e-8))).sub(.075));x.addAssign(a.mul(F(0,L(1).sub(i.mul(3))))),_.assign(C.mul(_))}),n.assign(Wt(L(1).sub(x.mul(.128)),.34,1))}),n}),Re=ct(([e,t])=>{let n=R(e.x,e.y.oneMinus()).mul(x).sub(.5),r=Ze(n),i=Wt(n.sub(r),R(0),R(1)),a=L(1).div(F(t,.15)),o=L(0).toVar(),s=L(0).toVar(),c=(e,n,i)=>{let c=jt(Wt(r.add(R(e,n)),R(0),C)),l=vt(d.texture,c),u=H(l.g.sub(t)).mul(a),f=i.div(L(.002).add(u.mul(u).mul(180)));o.addAssign(l.r.mul(f)),s.addAssign(f)},l=i.x,u=i.y,f=l.oneMinus(),p=u.oneMinus();return c(0,0,f.mul(p)),c(1,0,l.mul(p)),c(0,1,f.mul(u)),c(1,1,l.mul(u)),o.div(s)}),Be=ct(([e,t,n])=>{let r=ze(e,I(.33)),i=e.toVar(),a=n.z.negate();return en(r.lessThan(1).and(a.lessThanEqual(40)),()=>{let n=Re(t,a);i.assign(e.mul(V(n,1,z(.35,1,r))))}),i});function Ue(e){let t=new Qe;return t.depthTest=!1,t.depthWrite=!1,t.fog=!1,t.fragmentNode=e,new Ye(t)}let We=L(0),Ke=Ue(ct(()=>{let e=B(o.depthTexture,tn()).r,t=O.mul(Jt(0,0,e,1));return Jt(t.z.negate().div(t.w),0,0,1)})()),qe=Ue(ct(()=>{let e=je(),t=Fe(e),n=Le(e,t);return Jt(n,t.z.negate(),0,1)})()),Je=Ue(ct(()=>{let e=Fe(je()),t=Bt(e),n=Mt(39,t),r=e.div(F(t,1e-4)),i=I(ue.mul(r)).mul(n.div(32)),a=le.add(i.mul(Ne(Me()))).toVar(),o=L(0).toVar();rt(32,()=>{let e=re.sample(a.xy).compare(a.z);o.addAssign(e),a.addAssign(i)});let s=L(1).div(L(.056).add(F(0,L(1).sub(ze(r,de))))),c=o.div(32).mul(n).mul(L(52e-5).add(s.mul(4e-4)));return Jt(V(I(.964,.985,1),I(1,.557,.187),ie).mul(c),e.z.negate())})()),Xe=e=>Ue(ct(()=>{let t=tn(),n=n=>{let r=ce.sample(t.add(n.mul(se))).level(We).rgb;return e?F(Mt(r,I(9)).sub(.69),I(0)):r},r=n(R(0)).mul(4).toVar();for(let[e,t]of[[1,-1],[1,1],[-1,-1],[-1,1]])r.addAssign(n(R(e*.95,t*.95)).mul(2).add(n(R(e*2.16,t*2.16))));return Jt(r.div(16),1)})()),$e=Xe(!0),et=Xe(!1),it=cp(i.bank,a),st=cp(i.rain,a),ut=B(o.texture),ft=(e,t)=>Ue(lp({st:je(),point:Fe,readLinearZ:Pe,contact:Be,rtUV:Ae,cameraWorld:ne,projScale:D,sunDir:A,shadowTex:re,worldToSun:j,time:_e,erosion:i.erosion,bank:e?i.rain:i.bank,waves:i.waves,steps:Gs,trackMirror:t.trackMirror,puddleMirror:t.puddleMirror,stationProbe:(e?n:r).scene.environment,dry:ut},e)),pt=ft(!1,it),mt=ft(!0,st),ht=B(o.texture),gt=B(h.texture),_t=B(o.texture),bt=B(c[0].texture),xt=m.map(e=>B(e.texture)),St=e=>{let t=e.r.sub(e.b),n=e.b.add(t.mul(.5)),r=e.g.sub(n),i=n.add(r.mul(.5));return I(i,t,r)},wt=e=>{let t=e.x.sub(e.z.mul(.5)),n=e.z.add(t),r=t.sub(e.y.mul(.5)),i=r.add(e.y);return F(I(i,n,r),I(0))},Tt=e=>{let t=ze(e,I(.2126,.7152,.0722));return e.div(L(1).add(F(t,0)))},Et=e=>{let t=ze(e,I(.2126,.7152,.0722));return e.div(F(L(1).sub(t),.001))},kt=e=>{let t=e.mul(y),n=Ze(t.sub(.5)).add(.5),r=t.sub(n),i=r.mul(r),a=i.mul(r),o=i.sub(a.mul(.5)).sub(r.mul(.5)),s=a.mul(1.5).sub(i.mul(2.5)).add(1),c=a.mul(.5).sub(r.mul(.5)),l=L(1).sub(o).sub(s).sub(c),u=s.add(l),d=n.sub(1).mul(v),f=n.add(2).mul(v),p=n.add(l.div(u)).mul(v),m=bt.sample(R(p.x,d.y)).level(We).rgb.mul(u.x.mul(o.y)),h=bt.sample(R(d.x,p.y)).level(We).rgb.mul(o.x.mul(u.y)),g=bt.sample(R(p.x,p.y)).level(We).rgb.mul(u.x.mul(u.y)),_=bt.sample(R(f.x,p.y)).level(We).rgb.mul(c.x.mul(u.y)),b=bt.sample(R(p.x,f.y)).level(We).rgb.mul(u.x.mul(c.y)),x=u.x.mul(o.y).add(o.x.mul(u.y)).add(u.x.mul(u.y)).add(c.x.mul(u.y)).add(u.x.mul(c.y));return F(m.add(h).add(g).add(_).add(b).div(x),I(0))},Nt=Ue(ct(()=>{let e=je(),t=Wt(Ze(R(e.x,e.y.oneMinus()).mul(y)),R(0),b),n=e=>_t.sample(R(e).add(.5).mul(v)).level(We).rgb,r=n(t),i=r.toVar();return en(k.lessThan(.5),()=>{let a=I(0).toVar(),o=I(0).toVar(),s=L(1e9).toVar(),c=R(0).toVar();for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=Wt(t.add(R(r,e)),R(0),b),l=vt(u.texture,jt(i)).r;en(l.lessThan(s),()=>{s.assign(l),c.assign(R(r,-e))});let d=St(Tt(n(i)));a.addAssign(d),o.addAssign(d.mul(d))}let l=a.div(9),d=nt(F(o.div(9).sub(l.mul(l)),I(0)),I(.5)),f=l.sub(d.mul(1.25)),p=l.add(d.mul(1.25)),m=e.add(c.mul(v)),h=m.mul(2).sub(1).sub(ee),g=I(h.mul(D).mul(s),s.negate()),_=ne.mul(Jt(g,1)).xyz.toVar(),y=Ft(H(Vf.sub(_.z)),Jt(80,100,100,80)),x=Ft(H(Jt(-5.815,5.815,10.245,21.875).sub(_.x)),Jt(1.46)),S=ze(y.mul(x),Hf).mul(Ft(-1.1,_.y)).mul(Ft(_.y,3.1)).mul(M.oneMinus()),C=Ce.mul(Jt(_.sub(I(0,0,S)),1)),w=C.xy.div(F(C.w,1e-4)).mul(.5).add(.5),T=ee.mul(.5),E=m.sub(T).sub(w),O=e.sub(E),te=O.x.greaterThan(0).and(O.y.greaterThan(0)).and(O.x.lessThan(1)).and(O.y.lessThan(1)).and(C.w.greaterThan(.01));en(te,()=>{let e=kt(Ae(O)),t=Wt(St(Tt(e)),f,p),n=St(Tt(r)),a=Bt(E.div(v)),o=V(.08,.22,Wt(a.mul(.25),0,1)),s=V(t,n,o);i.assign(Et(wt(s)))})}),Jt(i,1)})()),Pt=ct(([e,t])=>{let n=R(e.x,e.y.oneMinus()).mul(w).sub(.5),r=Ze(n),i=Wt(n.sub(r),R(0),R(1)),a=L(1).div(F(t,.5)),o=I(0).toVar(),s=L(0).toVar(),c=(e,n,i)=>{let c=jt(Wt(r.add(R(e,n)),R(0),T)),l=vt(p.texture,c),u=H(l.a.sub(t)).mul(a),d=i.div(L(.004).add(u.mul(u).mul(120)));o.addAssign(l.rgb.mul(d)),s.addAssign(d)},l=i.x,u=i.y,d=l.oneMinus(),f=u.oneMinus();return c(0,0,d.mul(f)),c(1,0,l.mul(f)),c(0,1,d.mul(u)),c(1,1,l.mul(u)),o.div(s)}),It=ct(([e,t,n])=>{let r=ne.mul(Jt(t,1)).xyz.toVar(),i=Ce.mul(Jt(r,1)),a=e.sub(i.xy.div(i.w).mul(.5).add(.5)).mul(Mt(.72,L(.006).div(F(.001,Te)))).toVar(),o=Bt(a.div(v)),s=n.toVar();return en(o.greaterThanEqual(1).and(i.w.greaterThanEqual(.01)),()=>{a.mulAssign(Mt(1,L(11).div(o)));let r=I(0).toVar(),i=L(0).toVar(),c=L(1).div(t.z.negate());rt(7,({i:t})=>{let n=e.add(a.mul(L(t).sub(3).mul(.16667))),o=z(.01,.15,H(Pe(n).mul(c).sub(1))).oneMinus();r.addAssign(ht.sample(Ae(n)).level(We).rgb.mul(o)),i.addAssign(o)}),s.assign(V(n,r.div(F(i,1)),z(1,3.5,o).mul(.76)))}),s}),Rt=ct(([e])=>{let t=I(0).toVar();return en(xe.z.greaterThanEqual(.01).and(F(H(xe.x.sub(.5)),H(xe.y.sub(.5))).lessThanEqual(.49)),()=>{let n=L(0).toVar();for(let e=0;e<5;e++){let t=R(Math.cos(e*1.257)*.004,Math.sin(e*1.257)*.004),r=Pe(xe.xy.add(t));n.addAssign(Ft(392,r).mul(.2))}let r=e.sub(xe.xy).mul(R(v.y.div(v.x),1)),i=Bt(r),a=Ge(r.y,r.x),o=nt(H(Ct(a.mul(5).add(.325))),68).mul(Dt(i.mul(-47))),s=e.sub(.5).add(xe.xy.sub(.5).mul(.64)),c=Bt(s),l=z(.048,.072,c).mul(z(.072,.085,c).oneMinus()),u=V(I(.96,.955,.876),I(1,.462,.104),ie),d=V(I(1,.93,.78),I(1,.77,.47),ie),f=u.mul(Dt(i.mul(-4.9)).mul(.128).add(Dt(i.mul(-24)).mul(.52))).add(d.mul(o).mul(3.4));t.assign(f.add(I(.002,.003,.001).mul(l)).mul(n))}),t}),zt=ct(([e])=>{let t=F(e.sub(.004),I(0)),n=ze(t,I(.24,.68,.08)),r=V(t,I(n),z(1,4,n).mul(.09)),i=r.mul(r.mul(2.46).add(.04)).div(r.mul(r.mul(2.43).add(.76)).add(.147));return Wt(i,0,1)}),Vt=Ue(ct(()=>{let e=je().mul(2).sub(1),t=ze(e,e),n=e.mul(L(.935).add(t.mul(.032))),r=n.mul(.5).add(.5).toVar(),i=n.mul(t).mul(L(37e-5).add(ve.mul(14e-5))).toVar(),a=Oe.y,o=L(0).toVar();en(Oe.x.greaterThan(0),()=>{let t=Oe.x.sub(Ju),n=Oe.x.sub(Yu),a=He(t.greaterThan(6),n,t),s=He(xe.z.greaterThan(.04),Wt(xe.xy,R(-.3),R(1.3)),R(.5)),c=r.sub(s),l=Bt(c.mul(R(v.y.div(v.x),1))).sub(a.mul(2.76)).mul(11);o.assign(z(-.16,.012,a).mul(Dt(F(0,a).mul(-6.8))));let u=Dt(H(l).negate()).mul(z(-.04,.06,a)).mul(z(.27,.82,a).oneMinus());r.addAssign(c.mul(u).mul(.024).add(e.mul(o).mul(.011)).sub(e.mul(Oe.z).mul(.008))),i.addAssign(c.mul(u).mul(.008).add(e.mul(o).mul(.003)))});let s=Ae(r),c=ht.sample(s).level(We),l=I(ht.sample(Ae(r.add(i))).level(We).r,c.g,ht.sample(Ae(r.sub(i))).level(We).b).toVar(),u=Fe(r).toVar();en(P.greaterThan(.5),()=>{l.assign(It(r,u,l))});let d=xt[0].sample(s).level(We).rgb.mul(.25).add(xt[1].sample(s).level(We).rgb.mul(.23)).add(xt[2].sample(s).level(We).rgb.mul(.22)).add(xt[3].sample(s).level(We).rgb.mul(.3)).add(xt[4].sample(s).level(We).rgb.mul(.35)),f=Pt(r,u.z.negate()),p=L(0).toVar();en(a.greaterThan(0),()=>{let e=At(I(Lt(ne).mul(u))),t=At(A.add(I(.041,.061,.03).mul(Oe.z)));p.assign(a.mul(z(.099,.143,Bt(e.sub(t)).div(F(.001,Oe.z))).oneMinus()))});let m=V(.055,.105,ie),h=V(I(L(1).sub(M.mul(.18))),I(.42,.17,.074).mul(Oe.z),a);l.addAssign(L(1).sub(p.mul(.94)).mul(d.mul(m).add(f.mul(h)))),l.addAssign(a.oneMinus().mul(Rt(r)).mul(V(I(.83,.91,1),I(1),ie)).add(I(.19,.154,.102).mul(o))),l.mulAssign(L(1).sub(V(.129,.204,ie).mul(t)));let g=zt(l.mul(be)).toVar(),_=ze(g,I(.23,.69,.08));g.assign(V(I(_),g,V(.951,.868,ie)));let y=V(I(.964,1,1.03),I(1.013,1,.987),z(.04,.54,_));g.mulAssign(V(y,I(1),ie)),g.addAssign(I(.0015,.006,.012).add(I(.006,.012,.013).mul(M)).mul(z(0,.32,_).oneMinus()));let b=F(g,I(0)),x=gt.sample(s).level(We).a,S=on(b),C=He(oe.greaterThan(.5),S,b),w=Ne(Me().add(Ve(_e.mul(13)).mul(243))).sub(.5),T=C.add(w.mul(L(.025).sub(_.mul(.012)).sub(M.mul(.009))));return Jt(T,x)})()),Ht=Ue(op(je(),Ae,g.texture,_.texture,i.erosion,Xu.age,_e)),Ut=!1,Gt=0,Kt=0,qt=-1;function Yt(n,i){let a=n===r,s=i===null,l=+!!a,f=Ut||!s||qt!==l;A.value.copy(a?Lu:Vu),n.sun.userData.follow(t.position.z),re.value=n.sun.shadow.map.depthTexture,j.value.copy(n.sun.shadow.matrix),Oe.value.copy(a?Ee:Xu.field.value),M.value=+!!a,ie.value=zu&&!a?1:0,be.value=ie.value?1.08:1.07,oe.value=+(i===null);let g=t.projectionMatrix.elements;D.value.set(t.projectionMatrixInverse.elements[0],t.projectionMatrixInverse.elements[5]),ge.copy(A.value).transformDirection(t.matrixWorldInverse),de.value.copy(ge);let _=-ge.z;ge.applyMatrix4(t.projectionMatrix).multiplyScalar(.5).addScalar(.5),ge.z=_,le.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(j.value),le.value.y=1-le.value.y,fe.setFromMatrix4(j.value),pe.setFromMatrix4(t.matrixWorld),ue.value.multiplyMatrices(fe,pe);let y=ue.value.elements;y[1]=-y[1],y[4]=-y[4],y[7]=-y[7],me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ut&&he.copy(me);let b=!1;for(let e=0;e<16;e++)if(me.elements[e]!==he.elements[e]){b=!0;break}P.value=+!!b;let x=0,S=0;if(s){let[e,t]=dp[Kt&7];x=e*2*v.value.x,S=t*2*v.value.y,g[8]=x,g[9]=S,Kt++}ee.value.set(x,S),e.setRenderTarget(o),e.render(n.scene,t),g[8]=0,g[9]=0,e.setRenderTarget(u),Ke.render(e),e.setRenderTarget(d),qe.render(e),(a?it:st).draw(e,n.scene,t,_e.value,!a),e.setRenderTarget(h),(a?pt:mt).render(e),e.setRenderTarget(p),Je.render(e);let C=h,w=C;if(s){let t=c[Gt],n=c[1-Gt];_t.value=C.texture,bt.value=t.texture,k.value=+!!f,e.setRenderTarget(n),Nt.render(e),Gt=1-Gt,qt=l,w=n}else qt=-1;ht.value=w.texture;let T=w;for(let t of m)se.value.set(1/T.width,1/T.height),ce.value=T.texture,e.setRenderTarget(t),(T===w?$e:et).render(e),T=t;e.setRenderTarget(i),Vt.render(e)}return{cut(){Ut=!0},resize(t,n){let r=cu?1.35:1.6,i=cu?125e4:35e5,a=Math.min(r,window.devicePixelRatio,Math.sqrt(i/(t*n))),s=Math.ceil(t*a),l=Math.ceil(n*a);e.setSize(s,l,!1),v.value.set(1/s,1/l),y.value.set(s,l),b.value.set(s-1,l-1);let f=Math.ceil(s/2),S=Math.ceil(l/2);x.value.set(f,S),C.value.set(f-1,S-1),d.setSize(f,S);for(let e of[o,u,g,_,h,...c])e.setSize(s,l);qt=-1,it.track.setSize(Math.ceil(s*.75),Math.ceil(l*.75)),st.puddle.setSize(Math.ceil(s*.54),Math.ceil(l*.54)),it.puddle.setSize(Math.ceil(s*.54),Math.ceil(l*.54));let E=Math.ceil(s/4),D=Math.ceil(l/4);w.value.set(E,D),T.value.set(E-1,D-1),p.setSize(E,D),m.forEach((e,t)=>e.setSize(Math.max(1,s>>t+1),Math.max(1,l>>t+1)))},async prepare(i){e.setRenderTarget(o);let a=Fi(e,n.scene);await e.compileAsync(n.scene,t),await e.compileAsync(r.scene,t),e.setRenderTarget(null),await a,i(1),Yt(n,g),await Ii(e),i(2),Yt(r,_),await Ii(e),i(3),e.setRenderTarget(null),Ht.render(e),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),await Ii(e)},draw(i,a){Te.value=i-_e.value,_e.value=i,ve.value=a;let o=Xu.age.value;o===0||o===1?Yt(o===0?n:r,null):(Yt(n,g),Yt(r,_),e.setRenderTarget(null),Ht.render(e)),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ut=!1}}}function pp(e){let t=new Set,n=!1,r=!1,i=e=>e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.keyCode===229;function a(t){return t.repeat||t.defaultPrevented||i(t)||e()||document.hidden||!document.body.classList.contains(`ready`)||t.target instanceof Element&&!!t.target.closest(`input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]`)}window.addEventListener(`keydown`,e=>{if(e.code===`ShiftLeft`||e.code===`ShiftRight`){let i=t.size===0;t.add(e.code),i&&!a(e)&&(n=!n,r=!0)}else r&&(i(e)||e.code===`Tab`||/^(Meta|Control|Alt)(Left|Right)$/.test(e.code)?(n=!n,r=!1):!e.repeat&&/^Key[WASD]$/.test(e.code)&&(r=!1))},!0),window.addEventListener(`keyup`,e=>{t.delete(e.code)&&!t.size&&(r=!1)},!0);function o(){t.clear(),r=!1}return window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),{blocked:a,get running(){return n}}}var mp=class{rolling=[];trainBus;ctx;master;street;canopy;draught;compressor;stream;crossing;noise;puddles;recentSplashes=[];nextDrop=.45;nextSong=1.6;nextTrain=4.7;nextBeam=11.5;nextBeep=3;muted=!0;rand=J(70126);gain(e,t){let n=this.ctx.createGain();return n.gain.value=t,n.connect(e),n}layer(e,t,n,r){let i=this.ctx,a=i.createBufferSource(),o=i.createBiquadFilter();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=r,o.type=`bandpass`,o.frequency.value=t,o.Q.value=.83;let s=this.gain(e,n);return a.connect(o).connect(s),a.start(0,this.rand()*6),s}voice(e,t,n,r,i,a,o=0){let s=this.ctx,c=s.currentTime+o,l=s.createOscillator(),u=s.createStereoPanner();u.pan.value=t;let d=this.gain(e,0);l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(r,c+a),d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(i,c+a*.14),d.gain.exponentialRampToValueAtTime(1e-5,c+a),l.connect(u).connect(d),l.start(c),l.stop(c+a+.012)}trainSource(){let e=this.ctx,t=e.createStereoPanner(),n=this.gain(t,0);t.connect(this.trainBus);let r=this.layer(n,248,.02,.85),i=this.layer(n,864,.02,.94),a=this.layer(n,3216,.01,1.31),o=e.createOscillator(),s=this.gain(n,.01);o.type=`triangle`,o.connect(s),o.start();let c=``,l=-1,u=!1;return(d,f,p,m)=>{let h=e.currentTime,g=Math.min(d.maxZ-1,Math.max(d.minZ+1,p)),_=Ca(d.r.track,g)-f,v=g-p,y=Math.hypot(_,v),b=Math.tanh((Math.cos(m)*_-Math.sin(m)*v)/Math.max(3,y*.81)),x=d.speed/18;t.pan.setTargetAtTime(b,h,.053),n.gain.setTargetAtTime(d.active?.77/(1+.103*y+44e-5*y*y):0,h,.042),o.frequency.setTargetAtTime(82+385*x,h,.055),s.gain.setTargetAtTime(.014+.054*x,h,.05),i.gain.setTargetAtTime(.044+.39*x*x,h,.064),r.gain.setTargetAtTime(.21+1.28*x,h,.064),a.gain.setTargetAtTime(d.t<0&&d.t>-6?.136*Math.sin(-d.t*Math.PI/6):0,h,.056);let S=Math.floor(d.dz/12.5);if(S!==l&&x>.15&&y<80){let e=Math.abs(g)>165&&Math.abs(g)<213;for(let t of[0,.09])this.impact(n,e?1470:570,t,(e?.78:.51)*x,.139,1.23)}if(l=S,!u&&d.warning)for(let e of[0,.36,.72])this.voice(n,0,841,839,.105,.225,e);u=d.warning,c!==d.phase&&[`DoorOpening`,`DoorClosing`].includes(d.phase)&&(this.impact(n,1560,0,.49,1.8,1),this.voice(n,0,399,170,.047,1.6),this.impact(n,525,1.68,.64,.29,1.2)),c=d.phase}}start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=this.ctx=new AudioContext;this.master=this.gain(e.destination,this.muted?0:.29),this.street=this.gain(this.master,1-Xu.age.value),this.canopy=this.gain(this.master,Xu.age.value);let t=(this.noise=e.createBuffer(1,e.sampleRate*10,e.sampleRate)).getChannelData(0);for(let e=0;e<t.length;e++)t[e]=this.rand()*2-1;this.trainBus=this.gain(this.street,1),this.rolling=mc.map(()=>this.trainSource()),this.layer(this.street,184,.36,.86),this.layer(this.street,1080,.043,1.12),this.compressor=this.layer(this.street,92,.22,.71);let n=e.createOscillator();n.frequency.value=100,n.connect(this.gain(this.compressor,.067)),n.start(),this.crossing=e.createStereoPanner(),this.crossing.connect(this.street),this.layer(this.canopy,412,.14,.96),this.draught=this.layer(this.canopy,3720,.045,.64),this.stream=this.layer(this.canopy,1430,.08,1.07),this.loadSteps(e).catch(()=>{})}toggle(){return this.start(),this.muted=!this.muted,this.master&&this.master.gain.setTargetAtTime(this.muted?0:.29,this.ctx.currentTime,.035),!this.muted}pause(){this.ctx?.suspend()}position(e,t,n){let r=this.ctx;if(!r||r.state!==`running`||!this.master)return;let i=r.currentTime,a=Xu.age.value,o=1/(1+Math.hypot(e-hn(e),t-8*Math.round(t/8))*.46),s=(e,t)=>Math.tanh((e*Math.cos(n)-t*Math.sin(n))*.48);if(this.street.gain.setTargetAtTime(1-a,i,.068),this.canopy.gain.setTargetAtTime(a,i,.068),this.compressor.gain.setTargetAtTime(.035+.84/(1+Math.max(.5,e+4.31)),i,.15),this.draught.gain.setTargetAtTime(.024+.034*(1+Math.sin(.63*i)*Math.sin(.23*i)),i,.31),this.stream.gain.setTargetAtTime(.013+o*.151,i,.14),this.trainBus.gain.setTargetAtTime(+!Xu.future,i,.062),!this.muted){if(!Xu.future)for(let r=0;r<mc.length;r++)this.rolling[r](mc[r],e,t,n);if(i>=this.nextDrop){let n=s(-e,8*Math.round(t/8)-t),r=442+this.rand()*636;this.voice(this.master,n,r,r*1.84,.12*o,.082),this.impact(this.canopy,3520,.013,.23*o,.059,1),this.rand()<.31&&this.voice(this.master,n,r*.84,r*1.32,.07*o,.06,.142),this.nextDrop=i+.19+this.rand()*(1.4-.7*a)}if(a<1&&i>=this.nextTrain){let r=.19/(1+Math.abs(t-5+e*.62)*.087),a=Math.cos(n)*.76;this.crossing.pan.setValueAtTime(-a,i),this.crossing.pan.linearRampToValueAtTime(a,i+5.5);for(let e=0;e<23;e++){let t=r*Math.sin(Math.PI*(e+.5)/23);this.impact(this.crossing,275,e*.238,t*2.6,.87,1),this.impact(this.crossing,668,e*.238+.073,t*1.46,.144,1.2)}this.nextTrain=i+26+this.rand()*19}if(i>=this.nextBeep&&a<1&&(this.voice(this.street,s(.71-e,4.55-t),1130,1124,.038/(1+Math.hypot(e-.71,t-4.55)),.19),this.nextBeep=i+12+this.rand()*24),a>0&&i>=this.nextSong){let e=this.rand()*1.7-.85,t=2110+this.rand()*1560;this.voice(this.canopy,e,t*.73,t,.046,.16),this.voice(this.canopy,e,t*1.15,t*.84,.041,.18,.144),this.rand()<.65&&this.voice(this.canopy,e,t*.91,t*.78,.029,.183,.369),this.nextSong=i+3.5+this.rand()*7}if(i>=this.nextBeam&&a>0){for(let e=0;e<9;e++)this.voice(this.canopy,-.41,212+e*12,174+e*10,.016,.15,e*.047);this.nextBeam=i+16+this.rand()*33}}}impact(e,t,n,r,i,a){let o=this.ctx,s=o.currentTime+n,c=o.createBufferSource();c.buffer=this.noise;let l=o.createBiquadFilter();l.type=`lowpass`,l.Q.value=a,l.frequency.value=t*(.96+Math.random()*.09);let u=o.createGain();u.gain.setValueAtTime(.001,s),u.gain.linearRampToValueAtTime(r,s+.005),u.gain.exponentialRampToValueAtTime(.001,s+i),c.connect(l).connect(u).connect(e),c.start(s,Math.random()*4,i+.01)}async loadSteps(e){let t=await fetch(`./puddles.wav`);if(!t.ok)throw Error(String(t.status));this.puddles=await e.decodeAudioData(await t.arrayBuffer())}waterStep(e,t,n,r){let i=this.ctx,a=[0,1,2,3,4,5,6,7,8],o=a.filter(e=>!this.recentSplashes.includes(e)),s=o[Math.floor(Math.random()*o.length)];this.recentSplashes.push(s),this.recentSplashes.length>4&&this.recentSplashes.shift();let c=e.duration/a.length,l=i.createBufferSource();l.buffer=e,l.playbackRate.value=.85+.049*t+.09*Math.random();let u=i.createStereoPanner();u.pan.value=.12*Math.sign(r);let d=i.createGain();d.gain.value=n*(t/1.69)**.61*(1.01+.12*Math.random()),l.connect(d).connect(u).connect(this.master),l.start(i.currentTime,s*c,c)}step(e,t,n,r){if(!this.master||this.muted)return;let i=Math.min(e,2.65),a=this.puddles?n:0;this.impact(this.master,168,0,(1.18-.41*a)*i,.21,3),this.puddles&&a>0&&this.waterStep(this.puddles,i,a,r);let o=i*(1-a);if(o&&(this.impact(this.master,980,.016,.195*o,.126,1),this.impact(this.master,t?3640:2450,.082,.086*o,.19,0),Xu.age.value>.05))for(let e=0;e<6;e++)this.impact(this.canopy,1860+Math.random()*4160,.018*e+Math.random()*.02,o*(.038+.063*Math.random()),.024+.08*Math.random(),1.5)}};function hp(e,t){let n=document.querySelector(`.view-picker`),r=n.querySelector(`#view`),i=n.querySelector(`#view-label`),a=i.textContent,o=n.querySelector(`#view-menu`),s=Array.from(o.querySelectorAll(`[role=menuitemradio]`));function c(e){let t=String(e);if(r.value===t)return;r.value=t;let n=s.find(e=>e.value===t);i.textContent=n?.textContent?.trim()||a,r.setAttribute(`aria-label`,`視点を移動、`+i.textContent);for(let e of s)e.setAttribute(`aria-checked`,String(e===n))}function l(e){e.focus({preventScroll:!0}),e.scrollIntoView({block:`nearest`})}function u(e=0){t(),o.hidden=!1,r.setAttribute(`aria-expanded`,`true`),l(s.find(e=>e.value===r.value)??s[e])}function d(e=!1){o.hidden||(o.hidden=!0,r.setAttribute(`aria-expanded`,`false`),e&&r.focus({preventScroll:!0}))}for(let t of s)t.tabIndex=-1,t.onclick=n=>{e(Number(t.value)),d(n.detail===0)};r.onpointerdown=t,r.onclick=()=>o.hidden?u():d(),n.onkeydown=e=>{if(o.hidden){if(e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;e.preventDefault(),e.stopPropagation(),u(e.key===`ArrowUp`?s.length-1:0);return}if(e.stopPropagation(),e.key===`Tab`){d(!0);return}let t=s.indexOf(document.activeElement);switch(e.key){case`Escape`:d(!0);break;case`Home`:l(s[0]);break;case`End`:l(s[s.length-1]);break;case`ArrowUp`:l(s[(t+s.length-1)%s.length]);break;case`ArrowDown`:l(s[(t+1)%s.length]);break;default:return}e.preventDefault()};function f(e){!o.hidden&&!n.contains(e.target)&&d()}return document.addEventListener(`pointerdown`,f,!0),document.addEventListener(`focusin`,f),window.addEventListener(`blur`,()=>d()),{set:c,get current(){return Number(r.value)},get open(){return!o.hidden}}}var{damp:gp,clamp:_p}=le,vp=1.86,yp=4.36,bp=[`home`,`sign`,`bench`,`drinks`,`17`,`forestNorth`],xp=new URLSearchParams(location.search),Sp=xp.get(`view`),Cp=Object.hasOwn(wn,Sp)?Sp:`home`;function wp(e){let t=.248;e.y=_p(e.y,...dn);let n=3.433-gn(e.y);e.x=0+_p(+e.x,-n,n);for(let r=0;r<3;r++)for(let{x:r,z:i,w:a,d:o,future:s}of In){if(s&&!Xu.future||Math.abs(e.y-i)>o+t||Math.abs(e.x-r)>a+t)continue;let c=e.x-_p(e.x,r-a,r+a),l=e.y-_p(e.y,i-o,i+o),u=c*c+l*l;if(u>=t*t)continue;if(!u){if(a-Math.abs(e.x-r)<o-Math.abs(e.y-i)){let i=e.x<r?-1:1,o=r+i*(a+t);e.x=Math.abs(+o)<=n?o:r-i*(a+t)}else e.y=i+(e.y<i?-1:1)*(o+t);continue}let d=t/Math.sqrt(u)-1,f=e.x+c*d;e.x=Math.abs(+f)>n&&c*+r>0?r-Math.sign(c)*(a+t):f,e.y+=l*d}e.y=_p(e.y,...dn);let r=3.433-gn(e.y);e.x=_p(e.x,-r,r)}function Tp(e,t,n,r,i){let a=new ke,o=new ke,s=new ke,c=new ke,l=new Set,u=new mp,d=matchMedia(`(prefers-reduced-motion: reduce)`),f=0,p=0,m=1.65,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=!1,C=!1,w=1,T=null,E=0,D=0,O=null,ee=0,te=0,k=document.getElementById(`stick`),ne=document.getElementById(`stickKnob`),A=document.getElementById(`btnCrouch`),re=hp(e=>ae(bp[e]),M),j=pp(()=>re.open);function M(){l.clear(),T!==null&&e.hasPointerCapture(T)&&e.releasePointerCapture(T),T=null,oe(),o.set(0,0)}function ie(e,n,i,o){M(),a.set(e,n),g=p=i,_=f=o,m=1.65,h=v=y=b=x=0,S=!1,A.setAttribute(`aria-pressed`,`false`),t.zoom=1,t.updateProjectionMatrix(),wp(a),r()}function ae(e){let[t,n,r,i]=wn[e];ie(t,n,r,i),re.set(bp.findIndex(t=>t===e)),e===`home`&&N()}function N(){let e=_p(53+(1.78-t.aspect)*14,48,80);w=Math.tan(t.fov*Math.PI/360)/Math.tan(e*Math.PI/360),re.current===0&&(p=g=wn.home[2]+Math.atan(1/(3*t.projectionMatrix.elements[0])))}ae(Cp),xp.get(`debug`)===`1`&&Object.assign(window,{inspectWalk:{view(e,t,n=0,r=0){![e,t,n,r].every(Number.isFinite)||Math.abs(e)>3.433||(re.set(-1),ie(e,t,n,r))},read:()=>[a.x,a.y,p,f,m],obstacles:In,camera:()=>[...t.position.toArray(),t.rotation.x,t.rotation.y,t.rotation.z,t.fov,t.zoom]}});function oe(){O=null,ee=0,te=0,k?.classList.remove(`active`),ne&&(ne.style.transform=``)}function se(e,t){if(!k||!ne)return;let n=k.getBoundingClientRect(),r=n.width*.34,i=e-(n.left+n.width*.5),a=t-(n.top+n.height*.5),o=Math.hypot(i,a),s=Math.min(o,r),c=o>0?i/o:0,l=o>0?a/o:0,u=s/r;if(ne.style.transform=`translate(${(c*s).toFixed(1)}px,${(l*s).toFixed(1)}px)`,u<.08)ee=0,te=0;else{let e=(u-.08)/.92;ee=c*e,te=-l*e}}function ce(e,n){(e||n)&&re.set(-1),g-=_p(e,-350,350)*.0028/t.zoom,_=_p(_-_p(n,-350,350)*.0028/t.zoom,-1.42,1.42)}if(e.onwheel=e=>{e.preventDefault(),re.open||(t.zoom=_p(t.zoom*Math.exp(-e.deltaY*.0017),1,5),t.updateProjectionMatrix(),re.set(-1))},e.onpointerdown=t=>{document.body.classList.contains(`ready`)&&t.button===0&&T===null&&(e.setPointerCapture(t.pointerId),T=t.pointerId,E=t.clientX,D=t.clientY)},e.onpointermove=e=>{T===e.pointerId&&(ce(e.clientX-E,e.clientY-D),E=e.clientX,D=e.clientY)},e.onlostpointercapture=e=>{T===e.pointerId&&(T=null)},window.addEventListener(`blur`,()=>{M(),u.pause()}),window.addEventListener(`focus`,()=>{C&&u.start()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&M()}),k){k.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`ready`)&&!re.open&&O===null){e.stopPropagation(),O=e.pointerId,k.classList.add(`active`);try{k.setPointerCapture(e.pointerId)}catch{}se(e.clientX,e.clientY)}}),k.addEventListener(`pointermove`,e=>{e.pointerId===O&&(e.stopPropagation(),se(e.clientX,e.clientY))});let e=e=>{e.pointerId===O&&oe()};k.addEventListener(`pointerup`,e),k.addEventListener(`pointercancel`,e)}A.onclick=()=>{S=!S,A.setAttribute(`aria-pressed`,String(S))};function ue(e){Xu.future!==e&&Xu.travel(),n.selectYear(e)}n.years.forEach((e,t)=>e.onclick=()=>ue(t===1)),n.sound.onclick=()=>{C=u.toggle(),n.sound.setAttribute(`aria-pressed`,String(C)),n.sound.title=C?`環境音をオフにする（M）`:`環境音をオンにする（M）`},window.addEventListener(`keydown`,e=>{if(!j.blocked(e)){switch(e.code){case`KeyT`:ue(!Xu.future);return;case`KeyR`:ae(`home`);return;case`KeyM`:n.sound.click();return;case`KeyH`:n.toggleUI();return;case`KeyP`:i();return;case`KeyF`:ks.value=!ks.value;return;case`Escape`:M();return}/^Digit[1-6]$/.test(e.code)?ae(bp[Number(e.code.at(-1))-1]):/^(Key[WASDC]|Arrow(Up|Down|Left|Right))$/.test(e.code)&&(e.preventDefault(),l.add(e.code))}}),window.addEventListener(`keyup`,e=>l.delete(e.code));let de=e=>Number(l.has(e));function fe(e,n){ce(525*e*(de(`ArrowRight`)-de(`ArrowLeft`)),410*e*(de(`ArrowDown`)-de(`ArrowUp`)));let r=_p(de(`KeyD`)-de(`KeyA`)+ee,-1,1),i=_p(de(`KeyW`)-de(`KeyS`)+te,-1,1),l=Math.hypot(ee,te);p=gp(p,g,26,e),f=gp(f,_,25,e),x=gp(x,Math.max(de(`KeyC`),+!!S),10,e);let C=!!(de(`KeyW`)||de(`KeyS`)||de(`KeyA`)||de(`KeyD`)),T=l>.85||C&&j.running;(i||r)&&re.set(-1);let E=(T?yp:vp)*(1-x*.58),D=Math.min(1,Math.hypot(r,i)),O=Math.sin(p),k=Math.cos(p);s.set(r*k-i*O,-i*k-r*O),s.lengthSq()>0&&s.normalize().multiplyScalar(E*D),o.lerp(s,1-Math.exp(-e*(s.lengthSq()?10:14))),c.copy(a),a.addScaledVector(o,e),wp(a);let ne=a.distanceTo(c),A=ne/Math.max(1e-4,e),M=le.smoothstep(A,vp,yp),ie=le.lerp(vp/2.56,yp/3.66,M),ae=Math.floor(v/Math.PI);if(v+=ne*Math.PI/ie,Math.floor(v/Math.PI)!==ae){let e=ae%2?.111:-.111,t=a.x+e*k-.17*O,r=a.y-e*O-.17*k,i=le.smoothstep(Xu.age.value>.5?Hs(t,r):Bs(t,r),0,.21);i>0&&qs(t,r,n),u.step(A,Math.abs(a.x)>2.95,i,e)}u.position(a.x,a.y,p),y=gp(y,_p(A/1.67,0,1.39),12,e);let N=d.matches?0:Math.min(A/vp,1)*(1+.5*M);b=gp(b,N,12,e),m=gp(m,1.65-.603*x,22,e),h=gp(h,_p((p-g)*.087,-.048,.048)-.013*r,12,e);let oe=b*w/t.zoom,se=oe*Math.cos(v),ue=-oe*Math.cos(v*2),fe=.0085*b*Math.cos(v+Math.PI/6);t.rotation.set(f+.003*ue,p+.003*se,h+fe,`YXZ`);let pe=.015*se,me=3.433-gn(a.y);return t.position.set(_p(a.x+k*pe,-me,me),m+.016*ue,_p(a.y-O*pe,...dn)),t.updateMatrixWorld(),y}return{walk:fe,frameHome:N,customView:Cp!==`home`}}function Ep(e,t){let n=J(4338),r=2300,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n()*9-4.5,n()*3.4+.13,n()*108-54],e*3);let a=new v(1,1),o=new A;o.index=a.index,o.attributes={position:a.attributes.position,uv:a.attributes.uv},o.setAttribute(`origin`,new h(i,3)),o.instanceCount=r;let s=lt(0),c=lt(t.position.clone().normalize()),l=lt(t.shadow.matrix),u=t.shadow.map.depthTexture,d=Qt(`vec3`,`vDustShadowUV`),f=Qt(`float`,`vDustLight`),p=new Qe;p.transparent=!0,p.depthWrite=!1,p.blending=2,p.fog=!1,p.vertexNode=ct(()=>{let e=st(`origin`,`vec3`),t=L(qe),n=s.mul(.45).add(t.mul(2.684)),r=e.add(I(Ct(n).mul(.22),Ie(n.mul(1.5)).mul(.092),Ie(n.mul(.57)).mul(.46))),i=r.sub(Et),a=Bt(i),o=l.mul(Jt(r,1)).xyz;d.assign(I(o.x,o.y.oneMinus(),o.z));let u=L(.031).add(nt(F(0,ze(At(i),c)),9).mul(.65));f.assign(u.mul(z(3,10,a).oneMinus()).mul(z(.15,1.15,a)).mul(L(.7).add(Ie(n.mul(5)).mul(.3))));let p=Wt(L(3.6).div(F(.15,a)),1.3,6),m=ft.mul(It.mul(Jt(r,1))),h=ut.xy.mul(p).mul(2).div(Ot).mul(m.w);return Jt(m.xy.add(h),m.z,m.w)})(),p.fragmentNode=ct(()=>{let e=z(0,.5,Bt(tn().sub(.5))).oneMinus(),t=B(u,d.xy).compare(d.z),n=e.mul(f).mul(t);return Jt(1,.821,.59,n)})();let m=new P(o,p);return m.frustumCulled=!1,e.add(m),e=>{s.value=e}}function Dp(e){let t=new Oe;t.setAttribute(`position`,new g([0,0,-.051,-.015,.003,-.023,.015,.004,-.023,-.021,.009,.004,0,0,.004,.021,.008,.004,-.013,.01,.026,.012,.008,.026,0,.018,.042],3)),t.setIndex([0,1,4,0,4,2,1,3,4,2,4,5,3,6,4,4,7,5,6,8,4,4,8,7]),t.computeVertexNormals();let n=new T({side:2,roughness:.79});n.userData={organic:!0,finish:`windfall`};let r=J(7884),i=xs.flatMap(([e,t,n])=>Array.from({length:Math.ceil((n-t)*1.37)},()=>({x:e*(2.58+1.29*r()),z:t+.5+(n-t-1)*r(),phase:r(),speed:.056+r()*.116,span:.82+r()*2.67,size:.38+r()*.57}))),a=new k(t,n,i.length);a.instanceMatrix.setUsage(_),a.frustumCulled=!1,a.receiveShadow=!0;let o=[9598771,9015330,0xaa5b17,6190877,0xb4903a].map(e=>new de(e));i.forEach((e,t)=>a.setColorAt(t,o[t%o.length])),e.add(a);let s=new y;return e=>{i.forEach(({x:t,z:n,phase:r,speed:i,span:o,size:c},l)=>{let u=(r+i*e)%1,d=u*37+r*100,f=Math.sin(1.48*e+n*.21);s.position.set(t-Math.sign(t)*o*u+.35*Math.cos(d*.76)+f*.34,(1-u)*5.2-.16+.11*Math.cos(d*1.29),n+.5*Math.sin(d*.81)-.76*u),s.rotation.set(d*1.22,.58*d,Math.sin(d)*1.37+f),s.scale.setScalar(c),s.updateMatrix(),a.setMatrixAt(l,s.matrix)}),a.instanceMatrix.needsUpdate=!0}}var{sin:Op,cos:kp,abs:Ap,PI:jp}=Math;function Mp(e){let t=J(91147),n=(e,n)=>e+(n-e)*t(),r=[],i=[],a=[],o=[],s=new de;function c(e,t,n,a,c=1,l=0,u=.95){return s.setHex(a),i.push(s.r*c,s.g*c,s.b*c),r.push(e,t,n),o.push(u,l),r.length/3-1}let l=new Map;function u(e,r,i){let o=Math.floor(r*2);for(let t=o-1;t<=o+1;t++){let n=l.get(t);if(n)for(let t of n){let n=Math.hypot(t.x-e,t.z-r)-t.r;i=Math.min(i,n*.97)}}if(i<.033)return 0;l.has(o)||l.set(o,[]),l.get(o).push({x:e,z:r,r:i});let s=6.28*t(),u=Ts+n(.004,.014),d=[6328360,7973430,3702582,6722098,3439417,0x9fac2c][Math.floor(6*t())],f=c(e,u,r,0xadc454,.86,0,1.65),p=i>.074?42:15,m=n(.015,.07),h=n(.81,.99);for(let o=0;o<=p;o++){let l=s+(m+o/p*(2-2*m))*jp,g=t()<.026,_=i*(g?.85:n(.966,1.022)),v=u+i*(.047+.025*Op(5*l)+.047*kp(3*l)),y=kp(l)*_,b=Op(l)*_*h,x=c(e+.62*y,u+i*(o%3?.004:-.021),r+.62*b,d,o%3?.64:1.06);c(e+y,v,r+b,g?9988899:d,n(.83,1.4),0,.56),o>0&&a.push(f,x,x-2,x-2,x,x-1,x-1,x,x+1)}return i}function d(e,n,r,i,o,s,l=t()>.47){let u=o?l?0xfffbec:0xff9abf:l?0xfffdf4:0xffbc16,d=o?0:.26;for(let t=0;t<s;t++){let l=t*2.4,f=t/s,p=kp(l)*i,m=Op(l)*i,h=o?.21:.41,g=o?1-.49*f:1,_=i*(o?.32+.67*f:.32+.14*kp(l)),v=c(e,n,r,0xffb910,.82,d);for(let t of[-1,1])c(e+p*g*.53+m*h*t,n+_*.36,r+m*g*.53-p*h*t,u,.85,d);c(e+p*g*.67,n+_*.26,r+m*g*.67,u,.62,d),c(e+p*g,n+_,r+m*g,u,1.48,d,.36),a.push(v,v+1,v+3,v,v+3,v+2,v+1,v+4,v+3,v+3,v+4,v+2)}let f=c(e,n+i*(o?.66:.29),r,0xffdf21,1.46,d);for(let t=0;t<=7;t++){let o=t*2*jp/7,s=c(e+.31*i*kp(o),n+.13*i,r+.31*i*Op(o),0xf19709,.95,d);t&&a.push(f,s,s-1)}}function f(e,r,i,a){let o=u(e,r,.101);o>.065&&d(e,Ts+.019,r,o*n(.67,1.02),!0,19);let s=t()*6.28;for(let o=1;o<=i;o++){let c=Math.sqrt(o),l=s+o*2.399+n(-.3,.3),f=e+.153*kp(l)*c*(a?1:.61),p=r+.219*Op(l)*c,m=n(.052,.159)*(1-o/i*.57);if(Ap(f)>8.16||Ap(f)<4.29+m)continue;let h=u(f,p,m);h>.052&&o>4&&t()>.927&&d(f,Ts+.016,p,h*.65,!0,14)}}for(let e of[-1,1])for(let r=-53;r<53;r+=n(1.8,4.5))e<0&&r<-1.5||(f(e*n(7.08,7.74),r,21,!0),t()<.53&&f(e*n(4.49,4.95),r+1.36,13,!1));for(let[e,t]of[[-5.16,.2],[-6.96,1.06],[4.75,6.85],[6.94,3.33],[7.27,9.75]])f(e,t,18,!1);for(let e=0;e<1430;e++){let e=n(-4.17,4.17),r=n(-53,53),i=Hs(e,r);if(i>.014||i<-.41)continue;let o=n(.47,1.32);for(let i=0;i<7;i++){let i=e+n(-.16,.16),s=r+n(-.23,.23),l=n(.084,.267)*o,u=i+n(-.045,.045),f=n(.011,.029)*o,p=t()>.47;if(Ap(i)<1.63&&bn(0,s,.06))continue;let m=c(i,0,s,3634977);c(i+.006,0,s+.003,5869840),c(u,l,s,9026337,.8,.26),c(u+.0025,l,s+.002,6657830,.8,.26),a.push(m,m+1,m+2,m+1,m+2,m+3),d(u,l,s,f,!1,6,p)}}let p=new Oe;p.setIndex(a),p.setAttribute(`position`,new g(r,3)),p.setAttribute(`uv`,new g(o,2)),p.setAttribute(`color`,new g(i,3)),p.computeVertexNormals();let m=new T({roughness:.56,vertexColors:!0,side:2});m.userData={organic:!0,sway:!0,finish:`pond`};let h=new P(p,m);h.castShadow=h.receiveShadow=!0,e.add(h)}var Np=new URLSearchParams(location.search),Pp=[`2127`,`2126`].includes(Np.get(`year`)??``),Fp=Np.get(`perf`)===`1`,Ip=Mu(Pp);async function Lp(){Ip.progress(0);let t=document.querySelector(`canvas`),n=new p,r=new ve(61,innerWidth/innerHeight,.045,420);r.coordinateSystem=ce,r._reversedDepth=!0;let i;try{i=new e({canvas:t,powerPreference:`high-performance`,reversedDepthBuffer:!0,trackTimestamp:!0}),await i.init()}catch(e){throw new Tu(`webgpu`,``,e)}if(!i.backend.isWebGPUBackend)throw new Tu(`webgpu`);i.outputColorSpace=oe;let a=!1,o=()=>{a=!0,Ip.fail(new Tu(`lost`))};i.onDeviceLost=o,Td(i);let s=i.backend.device?.limits?.maxTextureDimension2D??4096;ds(cu?Math.min(4096,s):s);let l=kf(i);Ip.progress(2);let u=0;function d(e){return u++,Ip.progress(Math.min(38,2+2*u)),e}let f=e=>Ed(e).then(d),m=async e=>{let t=await new td().loadAsync(`./`+e);return t.flipY=!1,t.wrapS=c,t.needsUpdate=!0,d(t)},[h,g,_,v,y]=await Promise.all([m(Nu),zu?m(Bu):null,Zf().then(d),Zf(!0).then(d),xu(Bn(f))]);Ip.progress(39),await Pi();let b=await au();Ip.progress(45),await Pi();let x=await Gf(b,Np),S=await ys(b);x.restore(),x.update(0),Ip.progress(48),await Pi();let C=await ou(b);Ip.progress(55),await Pi(),Mp(C),await Pi(),await qf(C);let w=Dp(C);w(0),Ip.progress(56),await l;let T=Kn();await Pf([S,C,x.root],T instanceof xe?[{texture:T,hint:`singleChannel`,colorSpace:`linear`,apply:Gn}]:[]),await Pi(),ap(S,_),ap(x.root,_,!0),ap(C,v,!1,y),n.add(S);let E=new p;E.add(C),Ip.progress(58),await Pi();let D=new Le(i),O=await ed(n,i,g??h,await hu(S),D,e=>Ip.progress(62+4*e));Ip.progress(72),await Pi();let ee=await ed(E,i,h,await hu(C),D,e=>Ip.progress(76+4*e),!0);n.add(x.root),D.dispose(),Ip.progress(86),await Pi(),await Af();let te=Ep(n,O),k=Ep(E,ee);Ip.progress(88),await Pi();let ne=fp(i,r,{scene:n,sun:O},{scene:E,sun:ee},y),A=Bf(i,Fp),{walk:re,frameHome:j,customView:M}=Tp(t,r,Ip,ne.cut,()=>A.toggle());Np.get(`debug`)===`1`&&Object.assign(window,{inspectRail:{clock:x.clock,views:wn,stairs:_n,read:()=>mc.map(e=>[e.r.track,e.phase,e.centre,e.doors]),seek(e){x.clock.paused=!0,x.clock.time=e,x.update(0),ne.cut()}}}),Pp&&(Xu.travel(),Xu.age.value=1);function ie(){let e=window.visualViewport?.width??innerWidth,t=window.visualViewport?.height??innerHeight;r.aspect=e/t,r.fov=r.aspect<1?le.clamp(68+(1-r.aspect)*28,67,84):le.clamp(M?68-(r.aspect-1)*9:63-(r.aspect-1.6)*9,52,67),Np.has(`hfov`)&&(r.fov=2*Math.atan(Math.tan(40*Math.PI/180)/r.aspect)*180/Math.PI),Number(Np.get(`fov`))&&(r.fov=le.clamp(Number(Np.get(`fov`)),26,105)),r.updateProjectionMatrix(),j(),ne.resize(e,t)}let ae=innerWidth,N=innerHeight,se=devicePixelRatio;if(ie(),re(0,0),Ip.progress(90),await Pi(),await ne.prepare(e=>Ip.progress(91+2*e)),Ff(i,[n,E],[h,...g?[g]:[],_,v,y.erosion,y.bank,y.rain,y.waves]),i.onDeviceLost=o,a)return;(ae!==innerWidth||N!==innerHeight||se!==devicePixelRatio)&&ie(),window.addEventListener(`resize`,ie),window.visualViewport?.addEventListener(`resize`,ie);let ue=performance.now(),de=0,fe=0;function pe(e){let t=Math.max(0,Math.min((e-ue)*.001,.072));if(ue=e,a)return;if(document.hidden){requestAnimationFrame(pe);return}de+=t,Xu.advance(t),Xu.future||x.update(t),bu.value=de,Ip.display(Xu.age.value,e),fe+=t,Xu.age.value<1&&te(fe),Xu.age.value>0&&(k(de),w(de));let n=re(t,de);A.setFuture(Xu.age.value>=.5),A.begin(e),ne.draw(de,n),A.end(e),requestAnimationFrame(pe)}Ip.progress(98),await Pi(),a||(pe(ue),Ip.progress(100),Ip.ready())}Reflect.get(navigator,`gpu`)&&Lp().catch(e=>{Af(),console.error(e),Ip.fail(e)});
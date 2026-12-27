import{i as e,n as t,r as n,t as r}from"./three-renderer-D_YN5V6J.js";import{A as i,Bn as a,C as o,Cn as s,Dn as c,En as l,F as u,Hn as d,Ht as f,In as p,It as m,J as h,L as g,M as _,Nt as v,Ot as y,P as b,Pn as x,R as S,Rn as C,S as w,St as T,Tt as E,U as D,Un as O,V as ee,W as k,X as A,Xn as te,Y as j,Yn as ne,a as M,at as N,b as re,bn as ie,cr as P,ct as ae,dn as oe,dr as se,dt as ce,er as le,f as ue,g as de,gt as fe,h as pe,ht as F,i as me,in as he,j as ge,jt as _e,k as ve,kt as ye,l as be,lr as xe,mn as Se,mt as Ce,o as we,ot as Te,pt as Ee,s as De,sr as Oe,u as ke,w as Ae,y as je,z as Me,zn as Ne,zt as Pe}from"./three-core-DakpBChK.js";import{$n as I,$r as Fe,A as Ie,Ar as Le,At as Re,Ci as L,Cn as ze,Ft as Be,Gr as Ve,In as He,It as Ue,J as We,Jr as Ge,Jt as Ke,Lr as qe,Mt as R,N as Je,Nr as Ye,Nt as Xe,O as Ze,Ot as Qe,Qr as $e,Rr as et,Si as z,Sr as tt,T as nt,Un as rt,Vr as it,Yt as at,Z as ot,_ as st,_i as ct,_r as lt,_t as ut,at as dt,bi as ft,br as pt,bt as mt,ct as ht,ei as B,f as gt,fi as _t,fn as vt,fr as yt,gi as bt,gr as xt,gt as St,ii as Ct,ir as wt,it as Tt,jt as Et,ki as Dt,kr as Ot,li as V,mr as kt,nn as At,nr as jt,nt as Mt,o as Nt,oi as Pt,ot as Ft,pn as It,pr as Lt,q as Rt,rn as zt,rr as H,u as Bt,ui as Vt,ur as Ht,ut as Ut,vi as Wt,vr as Gt,vt as Kt,wi as qt,wn as Jt,wr as Yt,wt as Xt,xi as Zt,xr as Qt,y as $t,yi as en,yr as tn,yt as nn,z as U,zn as rn,zr as an}from"./three-tsl-Bn-U-jjm.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var on=16.06,sn=5.815,cn=[{track:4,centres:[-30,-10,10],facing:-1,seed:51202,name:`TY07:stationary-5050`},{track:3,centres:[80,60],facing:1,seed:73261,name:`TY07:stationary-5050-3`}],ln=(e,t=0)=>e>=cn[1].centres[1]-10-t&&e<=cn[1].centres[0]+10+t,un=[-106.9,106.9],dn=2.5,fn=[-7.29,-2.43,2.43,7.29],pn=1.34,mn=e=>e>8.03?on:0,hn=e=>Math.max(0,Math.abs(e)-101.25)*.315,gn=[[-33,14.4],[-43,8.5,56]],_n=gn.flatMap((e,t)=>e.flatMap(e=>{let n=t*on,r=t?-1:1;return[{x0:n-1.65,x1:n+1.65,z0:e-.02,z1:e+8.1,y0:-3.82,y1:1.05,entry:e,part:`well`},{x0:n+Math.min(r*1.49,r*7.73),x1:n+Math.max(r*1.49,r*7.73),z0:e+5.82,z1:e+8.1,y0:-3.82,y1:-1.76,entry:e,part:`passage`}]})),vn=[[-20,34],[-22,33]],yn=(e,t,n=0)=>gn[e].some(e=>t>=e-n&&t<e+8+n),bn=e=>e>0?-1:1,xn=(e,t)=>vn[e].some(e=>{let n=(t-e)*bn(e);return n>=-1.75&&n<3.41}),Sn=(e,t)=>yn(e,t,.46)||xn(e,t),Cn={wreck3Front:[-3.27,93.022,.651,-.235],wreck3Side:[-2.09,68.03,2.615,-.144],wreck3Door:[-3.28,72.49,1.82,-.35],stairLanding:[-.923121,14.051312,-2.996251,-.518628],backLane:[-3.433,16.237707,1.393748,-.236273],oimachi:[-3.42,12.55,2.31,-.183],oimachiRoof:[-3.4,22.9,2.05,-.33],lift:[1.56,30.48,2.71,.012],stairs:[.56,13.67,2.986,-.695],gateButton:[-2.56,36.96,1.14,-.532],trainFloor:[-3.21,-62.49,1.57,-.43],forestNorth:[.32,105.14,Math.PI,-.19],forestSouth:[-.48,-105.23,.02,-.194],"01":[2.42,12.85,-.139,-.033],"02":[.32,105.14,Math.PI,-.19],"03":[-.48,-105.23,.02,-.194],"04":[-2.65,33,1.78,.03],"05":[2.83,-4.7,-1.24,-.036],11:[-.74,13.56,-3.027,-.747],13:[-1.39,-103.65,2.48,-.071],14:[2.42,-104.35,-2.76,-.071],15:[2.56,-.44,-1.43,-.083],16:[2.11,3.22,-1.328,-.23],17:[.04,-106.8,Math.PI,-.05],19:[-3.424,12.55,1.88,-.245],20:[2.41,6.29,1.23,.214],platform3:[-2.15,15.55,.5,-.055],extinguisher:[2.53,2.8,-.139,-.033],exhibit:[2.16,12.11,Math.PI/2,-.166],garden:[1.46,10.51,1.31,-.647],product:[1.39,4.55,Math.PI/2,-.37],abandonedFront:[3.31,-42.84,-2.461,-.153],abandonedSide:[3.25,-18.17,-2.31,-.145],abandonedInterior:[3.42,10.71,-1.18,-.23],seats:[3.42,-10.62,-1.97,-.19],abandonedTree:[2.84,6.21,-2.495,.36],remnant:[2.59,24.47,-.586,-.217],home:[2.25,-9.45,-Math.PI,0],nose:[-3.37,16.14,.66,-.102],car:[-2.98,5.24,.62,-.055],interior:[-3.4,2.51,1.595,-.036],drinks:[2.47,5.64,1.16,-.246],sign:[2.29,6.17,1.339,.428],roof:[2.58,2.6,-.79,.451],bench:[2.47,-2.22,1.04,-.355],track:[3.32,6.15,-1.016,-.446],vista:[2.7,12.85,-.298,-.011],machine:[2.53,4.55,Math.PI/2,-.245]},wn=new P;function Tn(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wn.copy(t),wn[r]=0,wn.normalize();let l=.5*o/(o+s),u=1-wn.angleTo(e)/c;return Math.sign(wn[n])===1?u*l:s/(o+s)+l+l*(1-u)}var En=class e extends M{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new P,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Tn(m,c,`z`,`y`,i,n),f[a+1]=1-Tn(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Tn(m,c,`z`,`y`,i,n),f[a+1]=1-Tn(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Tn(m,c,`x`,`z`,i,e),f[a+1]=Tn(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Tn(m,c,`x`,`z`,i,e),f[a+1]=1-Tn(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Tn(m,c,`x`,`y`,i,e),f[a+1]=1-Tn(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Tn(m,c,`x`,`y`,i,e),f[a+1]=1-Tn(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Dn=new M,On=new O(1,12,8),kn=new Map,An=new Map,jn=new P(0,1,0),Mn=new P,Nn={polygonOffset:!0,polygonOffsetUnits:-4};function W(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new F(Dn,t);return d.position.set(n,r,i),d.scale.set(a,o,s),d.rotation.set(c,l,u),e.add(d),d}function G(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0){let f=[a,o,s,c].join(`/`);kn.has(f)||kn.set(f,new En(a,o,s,1,c));let p=new F(kn.get(f),t);return p.position.set(n,r,i),p.rotation.set(l,u,d),e.add(p),p}function K(e,t,n,r,i,a,o,s,c,l=8){let u=`r`+l;kn.has(u)||kn.set(u,new je(1,1,1,l));let d=new F(kn.get(u),t);return Mn.set(a-n,o-r,s-i),d.position.set((n+a)/2,(r+o)/2,(i+s)/2),d.scale.set(c,Mn.length(),c),d.quaternion.setFromUnitVectors(jn,Mn.normalize()),e.add(d),d}function Pn(e,t,n,r,i,a,o,s){let c=new F(On,t);return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function q(e,t=.65,n=.1,r=0){let i=[new ue(e).getHex(),t,n,r].join(`/`);return An.has(i)||An.set(i,new T({color:e,roughness:t,metalness:n,emissive:e,emissiveIntensity:r})),An.get(i)}function J(e,t,n,r=0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new be(i);return a.colorSpace=x,a.anisotropy=8,new T({map:a,emissiveMap:r?a:null,emissive:0xffffff,emissiveIntensity:r,roughness:.53})}var Fn=[];function In(e,t,n=!1){for(let r of Fn.slice(e))r.x+=t,r.future=n}function Ln(e,t,n,r){Fn.push({x:e,z:t,w:n/2,d:r/2})}function Y(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var Rn=new Map;async function zn(e){let t=[`asphalt_02`,`concrete_floor`,`concrete_floor_worn_001`,`corrugated_iron`,`ballast`],n=[...t,...t.map(e=>e+`-normal`),`concrete_moss`,`forest_floor`,`rusty_metal_04`];await Promise.all(n.map(async t=>Rn.set(t,await e(t))))}function Bn(e){let t=Rn.get(e);if(!t)throw Error(`未読込のテクスチャ `+e);return t}function Vn(e,t,n,r,i=``){let a=new T({color:t,roughness:n,map:Bn(e),roughnessMap:Bn(e),normalMap:Bn(e+`-normal`),normalScale:new Oe(r,r)});return a.userData.finish=i,a}function Hn(e,t,n,r,i,a,o,s=0){let c=new v(i,a),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,(n+(l.getX(e)-.5)*i)/o,(-r+(l.getY(e)-.5)*a)/o);let u=new F(c,t);return u.rotation.x=-Math.PI/2,u.position.set(n,s,r),e.add(u),u}var Un;function Wn(e){Un=e}function Gn(){if(Un)return Un;let e=document.createElement(`canvas`),t=e.width=e.height=2048,n=e.getContext(`2d`),r=Y(912);n.fillStyle=`white`,n.fillRect(0,0,t,t);for(let e=0;e<760;e++){let e=r()*t,i=r()*t,a=r()*6.28,o=r()*350+18;n.beginPath(),n.arc(e,i,o,a,a+r()*.47),n.strokeStyle=`rgba(20,15,5,`+(.04+r()*.17)+`)`,n.lineWidth=.4+r()*3,n.stroke()}for(let e=0;e<100;e++){n.save(),n.translate(r()*t,r()*t),n.rotate(r()*.8-.4),n.fillStyle=`rgba(40,25,10,`+(.015+r()*.05)+`)`;for(let e=0;e<11;e++)n.fillRect(-7,e*4,(e>6?13:17)*(.8+r()*.2),r()*3);n.restore()}for(let e=0;e<3700;e++)n.fillStyle=`rgba(20,15,0,`+r()*.6+`)`,n.fillRect(t*r(),t*r(),.5+r()**4*4,.8+r()**3*4);let i=new be(e);return i.wrapS=i.wrapT=c,i.anisotropy=8,Un=i,Un}var Kn=q(7829099,.63,.42),qn=q(9212304,.37,.69),Jn=q(0xb1b1a8,.53,.21),Yn=q(0xc9c9b9,.6,.24),Xn=q(0xa9aaa0,.68,.29),Zn=q(6836287,.89,.24),Qn=q(2631463,.66,.09),$n=q(0xe0e3dd,.53,.02),er=q(0xf2fff9,.29,.07,10.8),tr=q(9523242,.81,.18),nr=2.97;function rr(e,t,n,r){Ln(0,t,.71,.72),G(e,Xn,0,.047,t,.668,.117,.66,.022),W(e,Zn,0,.132,t,.536,.054,.54),G(e,Yn,0,1.92,t,.38,3.61,.38,.017).name=`check:post`;for(let n of[.53,2.92]){W(e,Kn,0,n,t,.403,.012,.405);for(let r of[-1,1])for(let i of[-1,1])K(e,qn,r*.149,n+.047,t+i*.19,r*.149,n+.047,t+i*.208,.014,6)}W(e,Kn,0,.29,t,.399,.27,.397);for(let n of[-1,1]){W(e,Kn,n*.208,.27,t,.026,.234,.384),W(e,Kn,n*.222,.187,t,.074,.058,.29);for(let r of[-1,1]){let i=.226*n,a=.227*r;K(e,Kn,i,.149,t+a,i,.197,t+a,.026,6),K(e,qn,i,.188,t+a,i,.209,t+a,.014,8)}}W(e,n,0,2.565,t,.389,.177,.39),W(e,r,0,2.229,t,.14,.184,.392),W(e,Xn,0,3.385,t,.44,.163,.464),W(e,Kn,0,3.383,t,.56,.044,.56);for(let n=0;n<2;n++){let r=-.123+.06*n;K(e,n?Kn:Yn,r,.05,t-.222,r,3.37,t-.222,n?.017:.024,10);for(let n of[.46,1.32,2.78])W(e,qn,r,n,t-.219,.066,.025,.07),K(e,Kn,r,n,t-.254,r,n,t-.263,.009,6)}t%16==0&&(G(e,Xn,0,.83,t-.274,.309,.422,.148,.021),W(e,Qn,0,.83,t-.349,.298,.411,.006),G(e,Yn,0,.83,t-.359,.297,.408,.022,.01),W(e,Kn,-.111,.82,t-.383,.023,.125,.026),W(e,qn,0,.926,t-.373,.075,.029,.007))}function ir(e,t,n,r){for(let r of[-1,1])K(e,Kn,t,3.325,n+r*1.045,t,4.04,n+r*1.045,.013),W(e,Xn,t,3.292,n+r*1.045,.19,.1,.033);W(e,Kn,t,3.291,n,.131,.098,2.717),W(e,$n,t,3.237,n,.206,.032,2.73);for(let i of[-1,1]){W(e,Yn,t+i*.102,3.213,n,.014,.064,2.734,0,0,.32*i);for(let a of[-1,1]){let o=t+a*.045;K(e,r&&a<0?$n:er,o,3.198,n+i*.043,o,3.198,n+i*1.313,.021,10);for(let t of[.029,1.327])W(e,Yn,o,3.201,n+i*t,.058,.071,.038)}}}function ar(e,t,n,r){for(let i of[-1,1]){if(n&&!Sn(r,t))for(let n of[-1,1]){let r=t+n*.146;K(e,Yn,i*.192,2.865,r,i*1.94,3.565,r,.048,6);let a=W(e,Kn,i*.236,2.868,r,.11,.209,.042);a.rotation.z=i*.13;for(let t of[2.81,2.912])K(e,qn,i*.234,t,r,i*.234,t,r+.032*n,.018,6)}let a=.051*i,o=i*2.064;W(e,Xn,o,3.735,t,4.15,.38,.039,0,0,a).name=`check:beam`;for(let n of[3.56,3.91])W(e,Yn,o,n,t,4.162,.037,.177,0,0,a);for(let n=0;n<6;n++){let r=.25+.668*n;W(e,Xn,r*i,3.632+r*.051,t,.027,.328,.158,0,0,a)}if(n){for(let n of[-1,1]){let a=t+n*.112;W(e,Kn,i*.248,3.633,t+.044*n,.438,.298,.021);for(let r=0;r<3;r++)for(let a of[3.533,3.722])K(e,qn,i*(.109+r*.124),a,t+.05*n,i*(.109+r*.124),a,t+.083*n,.021,6);Sn(r,t)||(W(e,Xn,i*.689,3.23,a,1.35,.084,.027,0,0,i*.44),W(e,Yn,i*.697,3.206,a,1.36,.016,.084,0,0,i*.44))}W(e,Jn,4.058*i,3.842,t,.18,.275,.2),W(e,Kn,4.148*i,3.844,t,.035,.319,.27);for(let n of[3.768,3.887])K(e,Zn,4.149*i,n,t,4.189*i,n,t,.023,6)}}}function or(e){let t=Y(46863);for(let n of[-1,1]){let r=n*1.307;for(let t of[-1,1])W(e,Kn,r+.181*t,3.321,0,.022,.112,195.98);for(let t=0;t<5;t++)K(e,t===3?Zn:Qn,r+.064*(t-2),3.315,-98,r+.064*(t-2),3.315,98,.029);for(let t=-271;t<=271;t++)W(e,Xn,r,3.277,t*.36,.385,.022,.036);K(e,Yn,n*.741,3.331,-98,n*.741,3.331,98,.051,12),K(e,Kn,n*.603,3.337,-98,n*.603,3.337,98,.032),K(e,Qn,n*3.133,3.416,-98,n*3.133,3.416,98,.015,7),K(e,Kn,n*nr,3.391,-98,n*nr,3.391,98,.027);for(let t=-96;t<=96;t+=2){W(e,qn,n*.998,3.249,t,1.225,.033,.045);for(let r of[.47,1.565])K(e,Kn,n*r,3.235,t,n*r,3.966,t,.011);K(e,Kn,n*.741,3.331,t-.044,n*.741,3.331,t+.046,.065)}for(let i=-24;i<24;i++){let a=i*4;if(ir(e,n*nr,a+2,i===5||i===-5),i%2!=0)continue;let o=.32+t()*.13;for(let t=0;t<2;t++){let i=new ke([new P(r,3.341,a+.45),new P(r+n*.366,3.45,a+.52),new P(n*2.41,3.69-o,a+.71+t*.09),new P(n*3.139,3.446,a+.7)]);e.add(new F(new te(i,11,.01+t*.004,5,!1),t?Qn:Zn))}}}}function sr(e,t){let n=J(512,256,e=>{e.fillStyle=`#e0e3dc`,e.fillRect(0,0,512,256),e.fillStyle=`#c3c1b8`,e.transform(1,0,-.84,1,0,0);for(let t=0;t<740;t+=155)e.fillRect(t,0,73,256)}),r=Vn(`corrugated_iron`,9606537,1,.72);r.metalness=.24;let i=J(128,168,e=>{e.fillStyle=`#ad1935`,e.fillRect(0,0,128,168),e.fillStyle=`#fff`,e.font=`bold 31px sans-serif`,e.fillText(`TY`,41,43),e.font=`bold 72px sans-serif`,e.fillText(`07`,23,130)});for(let r=-96;r<=96;r+=8)if(ar(e,r,!0,t),!Sn(t,r))rr(e,r,n,i);else for(let t of[-1,1]){let n=t*1.735;W(e,Yn,n,1.815,r,.18,3.63,.25).name=`check:post`,W(e,Kn,n,3.616,r,.32,.091,.32),G(e,Xn,n,.079,r,.224,.158,.31,.009),Ln(n,r,.224,.31)}W(e,Kn,0,4.019,0,.46,.151,196);for(let t of[-1,1]){for(let n of[.28,1.21,2.24,3.27,4.078]){let r=3.907+n*.054;W(e,Kn,n*t,r,0,.064,.144,196),W(e,Xn,n*t,r-.08,0,.138,.024,196)}for(let n=-49;n<49;n++){let i=(n+24)%8==0,a=n*2+1,o=W(e,r,t*2.084,4.131,a,4.199,.053,i?.913:1.995,0,0,.051*t);i&&(o.position.z+=.54),W(e,Xn,t*2.08,4.054,a+1,4.212,.131,.053,0,0,.051*t),i&&W(e,Kn,t*2.08,4.054,a+.08,4.212,.131,.054,0,0,.051*t),W(e,Zn,t*4.124,4.087,a,.156,.055,.054)}W(e,Jn,t*4.153,4.061,0,.096,.39,196),W(e,Yn,t*4.163,3.878,0,.14,.05,196),W(e,tr,t*4.111,3.906,0,.018,.012,196);for(let n=-96;n<96;n+=8)for(let r of[-1,1])K(e,Kn,t*(r===1?.38:3.95),3.876,n,t*(r===1?3.95:.38),3.892,n+8,.017)}for(let n of[-88,-72,-56,-40,-24,-8,8,24,40,56,72,88])if(!Sn(t,n)){for(let t of[-1,1])K(e,Yn,.11,3.53,n+.243,t*4.05,3.83,n+.243,.043,10),K(e,Yn,t*4.05,3.83,n+.243,t*4.05,4.05,n+.243,.052,10);K(e,qn,.11,.047,n+.243,.11,3.58,n+.243,.056,14);for(let t of[.23,1.31,2.73,3.38])W(e,Kn,.11,t,n+.195,.143,.063,.094),K(e,Kn,.11,t-.02,n+.243,.11,t+.02,n+.243,.063,14)}or(e)}var cr=`#121820`,lr=`#fafbf3`,ur=`"Yu Mincho", "Hiragino Mincho ProN", "MS Mincho", serif`;function X(e,t,n,r,i,a,o=0){e.fillStyle=t,o===0?e.fillRect(n,r,i,a):(e.beginPath(),e.roundRect(n,r,i,a,o),e.fill())}function Z(e,t,n,r,i,a=cr,o=700,s=`Arial, "BIZ UDGothic", Meiryo, sans-serif`){e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=o+` `+i+`px `+s,e.fillText(t,n,r)}function Q(e,t,n,r,i=0){let a=new D;return a.position.set(t,n,r),a.rotation.y=i,e.add(a),a}function dr(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=new F(new v(a,o),t);return u.position.set(n,r,i),u.rotation.set(c,s,l,`YXZ`),e.add(u),u}var fr=q(0xacd6cb,.085,.64),pr=q(5325612,.94,.02),mr=q(4405029,.91,0),hr=q(5400368,.94,0),gr=P,{sin:_r,cos:vr,PI:yr}=Math;function br(e,t,n){let r=Y(n),i=[],a=[],o=[],s=[],c=new T({vertexColors:!0,side:2,roughness:t?.39:.48});c.userData={organic:!0,finish:t?`epiphyte`:`liriope`};let l=(t?[5862188,8362809,3826990,0xb2c858]:[4813383,7837506,0x9aaf64,6330191]).map(e=>new ue(e));function u(c,u,d,f,p,m){for(let h=0;h<p;h++){let p=m===void 0?h*2.39996+n:m+2.43*(r()-.5),g=(t?.011:.009)*(.57+r()*.77),_=f*(.19+r()*.85),v=f*(.56+r()*.73),y=t?.35+r()*.5:.51+r()*.67,b=r()*.97-.49,x=r()<.046?new ue(0xab843e):l[Math.floor(r()*4)],S=i.length/3;for(let n=0;n<=9;n++){let l=n/9,f=p+b*l,m=.009+_*l**1.64,h=new gr(c+m*vr(f),u+v*(l*1.58-y*l*l),d+m*_r(f)),C=g*(t?_r(l**1.29*yr)**.57:(1-l**3)**.58)+15e-5;for(let e of[-1,0,1]){let t=e*C;i.push(h.x-t*_r(f),h.y-Math.abs(t)*.4,h.z+t*vr(f));let n=(.51+.59*l)*(e===0?1.23:e<0?.91:1);a.push(x.r*n,x.g*n,x.b*n),o.push(.5+.5*e,l)}if(n===7&&r()<.22&&Pn(e,fr,h.x,h.y+.0025,h.z,.003,.0043,.0038),n)for(let e of[0,1]){let t=S+(n-1)*3+e;s.push(t,t+1,t+3,t+1,t+4,t+3)}}}}function d(){let t=new De;t.setAttribute(`position`,new g(i,3)),t.setAttribute(`color`,new g(a,3)),t.setAttribute(`uv`,new g(o,2)),t.setIndex(s),t.computeVertexNormals(),e.add(new F(t,c))}return{tuft:u,end:d}}function xr(e){let t=Q(e,0,0,10.11),n=Q(t,0,0,0);n.name=`check:trough`,Ln(0,10.11,.73,1.76);let r=q(5334878,.53,.33),i=q(0xb16c48,.77,.05);for(let e of[-1,1])W(n,r,0,.063,.68*e,.63,.126,.087),W(n,r,.341*e,.413,0,.044,.038,1.747),W(n,r,0,.413,.856*e,.687,.038,.04);G(n,i,0,.245,0,.674,.335,1.692,.032),W(n,mr,0,.412,0,.635,.015,1.658);for(let e=-15;e<=15;e++)for(let t of[-1,1])W(n,i,.336*t,.25,e*.053,.011,.282,.019);let a=br(t,!1,59);for(let e of[-1,1])for(let t=-2;t<=2;t++)a.tuft(.128*e,.419,.3*t+.055*e,.31+.058*vr(t+e),38);for(let e=-3;e<=3;e++)a.tuft(0,.419,.22*e,.21+.078*vr(e*5),25);a.end(),dr(t,J(640,196,e=>{e.fillStyle=`#f2ebcf`,e.fillRect(0,0,640,196),e.fillStyle=`#234734`,e.font=`bold 62px serif`,e.fillText(`ヤブラン`,26,82),e.font=`italic 36px serif`,e.fillText(`Liriope muscari`,32,157),e.font=`26px sans-serif`,e.fillText(`日々の庭   03`,431,52),e.fillRect(412,29,2,130)}),.356,.273,0,.352,.108,yr/2)}function Sr(e){let t=br(e,!0,341),n=br(e,!1,284),r=Y(101);for(let i of[-8,0,8,24]){for(let n=0;n<12;n++){let a=2.4*n,o=.1+2.7*r(),s=.237*vr(a),c=i+.237*_r(a);Pn(e,hr,s,o,c,.064,.104,.066),t.tuft(s,o,c,.109+.123*r(),6,a)}for(let t=0;t<11;t++){let a=t/11,o=.18+.89*a,s=i+.37*_r(a*3.3);Pn(e,t%4?mr:hr,o,.015,s,.225,.087-.045*a,.183),t%2==1&&n.tuft(o,.072,s,.21+r()*.23,24),t%3==1&&G(e,q(8420465,.89),o,.034,s-.21,.269,.058,.268,.008,-.16,.059,-.18+.062*r())}K(e,pr,.2,.136,i+.12,1.28,.019,i+.21,.041)}for(let t=0;t<14;t++){let i=9.05+.293*t,a=.28+.16*r();Pn(e,hr,a,.02,i,.217,.095,.307),n.tuft(a,.058,i,.15+.36*r(),20)}Pn(e,mr,.296,.027,-4.53,.185,.121,.23),n.tuft(.296,.089,-4.53,.74,44),t.tuft(.54,.1,-4.55,.23,16,0);for(let n of[4.13,4.28,4.94])Pn(e,mr,.661,.914,n,.059,.038,.174),t.tuft(.66,.932,n,.255,9,0);t.end(),n.end()}function Cr(e){let t=Y(1297),n=J(192,256,e=>{let t=e.createLinearGradient(0,0,154,256);t.addColorStop(0,`#638741`),t.addColorStop(.52,`#346430`),t.addColorStop(1,`#8f9c41`),e.fillStyle=t,e.fillRect(0,0,192,256),e.strokeStyle=`#dce7998c`;for(let t of[1,-1])for(let n=0;n<26;n++)e.beginPath(),e.lineWidth=n%5?.7:1.68,e.moveTo(96,8*n),e.quadraticCurveTo(96+t*47,12+8*n,96+t*94,8*n+57),e.stroke();e.fillStyle=`#e5eab58c`,e.fillRect(95,0,2,256)});n.side=2,n.roughness=.38,n.userData={organic:!0,finish:`epiphyte`};let r=new De;r.setAttribute(`position`,new g([0,0,.09,-.52,.14,0,-.51,-.26,.05,-.19,-.47,.04,0,-1,.27,.19,-.47,.04,.51,-.26,.05,.52,.14,0,0,-.36,.18],3)),r.setAttribute(`uv`,new g([.5,1,0,.96,0,.69,.2,.4,.5,0,.8,.4,1,.69,1,.96,.5,.62],2)),r.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]),r.computeVertexNormals();for(let i=0;i<6;i++){let a=new gr(-.924,-.704,.118),o=[34,29,19,15,26,31][i];for(let s=1;s<=o;s++){let c=s/o,l=new gr(-.926+i%3*.43*c*c+.055*_r(s*.69+i),-.704+s/34*2.21,.136+.022*_r(s*.52));K(e,pr,a.x,a.y,a.z,l.x,l.y,l.z,.008-.005*c,5);let u=new F(r,n),d=s%2?1:-1,f=.041+t()*.078;u.position.copy(l).add(new gr(d*f*.31,.014,.031)),K(e,pr,l.x,l.y,l.z,u.position.x,u.position.y,u.position.z,.002,4),u.rotation.set(t()*.34,t()*.6-.3,d*(.6+t()*.69)),u.scale.set(f*(.77+t()*.53),f*(1.29-c*.41),f),e.add(u),t()<.2&&Pn(e,fr,l.x,l.y,l.z+.042,.003,.004,.003),a=l}}}var wr={x:1.56,z:7.94,half:.06,radius:.09,segments:12},{x:Tr,z:Er,half:Dr,radius:Or,segments:kr}=wr,Ar=Tr-Or,jr=Er-Or,Mr=Er-Dr;function Nr(e,t,n){let r=[],i=[],a=[],o=[],s=(e,t,n,o)=>(r.push(...e),i.push(...t),a.push(n,o),r.length/3-1);function c(e,t,n,r,i){i?o.push(e,n,t,e,r,n):o.push(e,t,n,e,n,r)}function l(e,t,n,r,i,a=!1){let o=(e,t,n)=>[e.px+t*Dr*e.nx,n,e.pz+t*Dr*e.nz];for(let a of[1,-1]){let l=(e,t)=>s(o(e,a,t),[a*e.nx,0,a*e.nz],e.u,(t+3.6)/3.6);c(l(e,n),l(t,n),l(t,r),l(e,r),i!==a<0)}if(a){let n=(e,t)=>s(o(e,t,r),[0,1,0],e.u,(1+t)/2);c(n(e,1),n(t,1),n(t,-1),n(e,-1),i)}if(e.pz===0){let t=(t,n)=>s(o(e,t,n),[0,0,-1],+(t>0),(n+3.6)/3.6);c(t(1,n),t(-1,n),t(-1,r),t(1,r),!i)}}function u(){let s=new De;s.setAttribute(`position`,new g(r,3)),s.setAttribute(`normal`,new g(i,3)),s.setAttribute(`uv`,new g(a,2)),s.setIndex(o);let c=new F(s,t);c.name=n,e.add(c)}return{strip:l,finish:u}}function Pr(e,t,n,r,i){let a=Nr(e,r,`stair:parapet`),o=Nr(t,i,`stair:lining`),s=-.024,c=-1.772,l=-3.6;for(let e of[-1,1]){let t=e===1,r=t=>({px:e*Tr,pz:t,nx:e,nz:0,u:t/jr}),i=5.93;a.strip(r(0),r(jr),s,1,t,!0),o.strip(r(0),r(i),l,s,t);let u=e===n?a:o,d=e===n?c:l;u.strip(r(i),r(jr),d,s,t);let f=t=>{let n=Math.PI*.5*t/kr,r=t===kr?0:e*Math.cos(n),i=Math.sin(n);return{px:e*Ar+Or*r,pz:jr+Or*i,nx:r,nz:i,u:.5+(e*Ar+e*Or*(Math.PI/2-n))/(2*Ar+Math.PI*Or)}};for(let e=0;e<kr;e++){let n=f(e),r=f(e+1);a.strip(n,r,s,1,t,!0),u.strip(n,r,d,s,t)}}let u=e=>({px:e,pz:Er,nx:0,nz:1,u:.5+e/(2*Ar+Math.PI*Or)});a.strip(u(-Ar),u(Ar),s,1,!1,!0),o.strip(u(-Ar),u(Ar),l,s,!1),o.strip(u(n*Ar),u(n*(Tr+Dr)),l,c,n<0),a.finish(),o.finish()}var Fr=q(0x999997,.3,.78),Ir=q(0xdddacb),Lr=q(2369320),Rr=q(5129788,.84,.21);q(0xe9b229,.61,.08);var zr=Math.PI*2;function Br(e,t){let n=Y(121),r=[0xe0ab26,0xd19a1b,0xdaa418,0xe6af25,0xeab334].map(e=>q(e,.5,.08)),i=new je(.0105,.013,.0055,10),a=q(0xf7be36,.41,.12),o=()=>new A(i,a,1e3),s=o(),c=0,l=()=>{s.count=c,s.userData.studs=!0,e.add(s),s=o(),c=0},u=new Ce,d=(t,i)=>{c===s.instanceMatrix.count&&l(),W(e,r[Math.floor(n()*5)],t,.002,i,.298,.01,.298);for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)s.setMatrixAt(c++,u.makeTranslation(t+e*.054,.0097,i+n*.054))};for(let n of[-1,1]){for(let t=0;t<674;t++){let i=-100.95+t*.3;d(3.18*n,i),W(e,r[t%4],2.997*n,.002,i,.062,.01,.298),W(e,r[t%4],2.992*n,.009,i,.028,.005,.278)}for(let i of gn[t]){for(let t=0;t<7;t++){let a=n*(1.047+.295*t);W(e,r[0],a,.002,i-.75,.293,.01,.298);for(let t=-2;t<2;t++)W(e,r[4],a,.009,i-.72+t*.069,.271,.005,.034)}for(let e of[i-.75,i-.45])for(let t of[.15,.45,.75])d(n*t,e)}l()}}function Vr(e){let t=Y(3978);function n(e){return J(768,224,n=>{n.fillStyle=`#ddd8be`,n.fillRect(0,0,768,224),n.fillStyle=`#be2745`,n.fillRect(7,7,754,210),n.fillStyle=`#f1e7d5`,n.textAlign=`center`,n.font=`900 87px "Yu Gothic", sans-serif`,n.fillText(e,384,111),n.font=`bold 54px Arial`,n.fillText(`Boarding Point`,384,183),n.globalCompositeOperation=`destination-out`;for(let e=0;e<12500;e++)n.fillRect(t()*768,t()*224,t()**4*5,t()*3);for(let e=0;e<140;e++)n.fillRect(t()*768,t()*224,t()*47,t()*2)})}let r=J(128,128,e=>{e.fillStyle=`#fff5da`,e.beginPath(),e.moveTo(64,6),e.lineTo(125,67),e.lineTo(91,67),e.lineTo(91,120),e.lineTo(37,120),e.lineTo(37,67),e.lineTo(3,67),e.closePath(),e.fill(),e.globalCompositeOperation=`destination-out`;for(let n=0;n<2400;n++)e.fillRect(t()*128,t()*128,t()*3,t()*2)}),i=n(`乗 車 口`);for(let e of[i,r])e.transparent=!0,e.depthWrite=!1,e.opacity=.8,e.roughness=.82;for(let t of[-1,1])for(let n=-97.5;n<=97.5;n+=5){for(let[a,o,s,c]of[[i,0,.62,.18],[r,-.54,.17,.17],[r,.54,.17,.17]]){let r=new F(new v(s,c),a);r.position.set(t*2.766,.002,n+o),r.rotation.set(-Math.PI/2,0,-t*Math.PI/2),e.add(r)}for(let r of[-.74,.74])W(e,Ir,t*2.49,.001,n+r,.72,.001,.035),W(e,Ir,t*2.05,.001,n+r,.078,.001,.035)}}function Hr(e){let t=J(512,256,e=>{e.fillStyle=`#e8e6d9`,e.fillRect(0,0,512,256),e.fillStyle=`#b42e17`,e.fillRect(6,6,500,156),e.fillStyle=`white`,e.font=`bold 100px "Yu Gothic",sans-serif`,e.fillText(`立入禁止`,52,124),e.fillStyle=`#252525`,e.font=`bold 49px Arial`,e.fillText(`NO ENTRY`,123,225)});for(let n of[-1,1]){let r=n*107.2;for(let t=-2;t<=2;t++)K(e,Fr,t,0,r,t,1.25,r,.043,12),W(e,Rr,t,.04,r,.21,.08,.19);for(let t=0;t<=3;t++)K(e,Fr,-2,.163+t*.36,r,2,.163+t*.36,r,.036,12);for(let t=-16;t<=16;t++)K(e,Fr,t*.125,.14,r,t*.125,1.22,r,.012,6);for(let n of[0])W(e,t,n,.858,r,.68,.34,.12)}}function Ur(e,t){let n=Y(7530),r=[9724726,0xad7e35,7166002,9929800].map(e=>q(e,.78,0)),i=new C;i.moveTo(-.03,0),i.lineTo(-.011,.012),i.lineTo(.014,.01),i.lineTo(.045,-.001),i.lineTo(0,-.013),i.closePath();let a=new Ne(i);for(let i=0;i<285;i++){let o=(n()<.5?-1:1)*(n()<.75?3.47+n()*.16:.32+n()*2.5),s=new F(a,r[i%4]);s.rotation.set(-1.54,0,n()*zr),s.position.set(o,.003,n()*105-52),s.scale.setScalar(.32+n()*.95),(Math.abs(o)>1.68||!yn(t,s.position.z,.06))&&e.add(s)}}function Wr(e,t){let n=Vn(`concrete_floor`,7633796,.92,.8),r=Vn(`concrete_floor`,0xbcd8ff,.68,.6,`floor`),i=Vn(`concrete_floor_worn_001`,0xffffff,1.18,.74,`edge`);i.color.multiplyScalar(2.35);let a=-101.25;function o(t,i,a=0){let o=(t+i)/2,s=i-t;for(let t of[-1,1])W(e,n,t*(4.25+a)/2,-.892,o,4.25-a,1.754,s),Hn(e,r,t*(2.97+a)/2,o,2.97-a,s,3.54)}for(let e of gn[t])o(a,e),o(e,e+wr.z,wr.x),a=e+wr.z,Ln(0,e+4,3.23,8.1);o(a,101.25);for(let a of[-1,1]){Hn(e,i,a*3.61,0,1.28,202.5,2.32);for(let t=0;t<16;t++){let i=a*(101.25+(t+.5)*.375),o=4.25-hn(i);W(e,n,0,-.892,i,o*2,1.754,.375),Hn(e,r,0,i,o*2,.375,3.54)}for(let t of[-1,1]){for(let n of[.18,.65,1.21])K(e,Fr,t*3.9,n,a*101.2,t*2.08,n,a*107.23,.033,10);for(let n=0;n<=36;n++)K(e,Fr,t*(3.9-1.82*n/36),.03,a*(101.2+n/6),t*(3.9-1.82*n/36),1.23,a*(101.2+n/6),n%9?.012:.04)}for(let n of[-41.25,-28,-11.97,3.8,18.01,38.4,49]){let r=yn(t,n,.007)?1.62:1.055,i=2.965;W(e,Rr,a*(i+r)/2,8e-4,n,i-r,.001,.013)}W(e,Lr,a*3.58,.001,0,.052,.002,202.5),W(e,q(9735035),a*4.127,.003,0,.077,.005,202.5),W(e,Fr,a*4.22,.002,0,.047,.005,202.5);for(let t=-101;t<101;t++){for(let n of[-.017,.017])W(e,Fr,a*3.58+n,.003,t+.5,.009,.007,.998);for(let n=0;n<16;n++)W(e,Rr,a*3.58,.004,t+n/16,.046,.006,.01)}}Br(e,t),Vr(e),Hr(e),Ur(e,t)}function Gr(e,t,n,r,i,a=!1,o=.09,s=6){let c=i.map(e=>new P(...e)),l=c.length,u=[];for(let e=0;e<l;e++){let t=c[e],n=t.clone().sub(c[(e+l-1)%l]),r=c[(e+1)%l].clone().sub(t);if(!a&&(e===0||e===l-1)){u.push({p:t,t:(e===0?r:n).normalize()});continue}let i=n.angleTo(r),d=Math.tan(i/2),f=Math.min(o*d,.45*n.length(),.45*r.length()),p=n.normalize().clone().cross(r.normalize()).normalize(),m=n.clone().cross(p).multiplyScalar(f/d),h=t.clone().addScaledVector(n,-f).sub(m),g=Math.ceil(i*2*s/Math.PI);for(let e=0;e<=g;e++){let t=i*e/g;u.push({p:m.clone().applyAxisAngle(p,t).add(h),t:n.clone().applyAxisAngle(p,t)})}}let d=[],f=[],p=[],m=Math.abs(u[0].t.x)<.9?new P(1,0,0):new P(0,1,0);for(let[e,{p:t,t:n}]of u.entries()){let i=n.clone().cross(m).normalize();m.crossVectors(i,n);for(let n=0;n<12;n++){let o=n*2*Math.PI/12,s=m.clone().multiplyScalar(Math.cos(o)).addScaledVector(i,Math.sin(o));if(d.push(...s.clone().multiplyScalar(r).add(t).toArray()),f.push(...s.toArray()),!a&&e===u.length-1)continue;let c=(n+1)%12,l=e*12,h=(e+1)%u.length*12;p.push(l+n,l+c,h+n,l+c,h+c,h+n)}}if(!a)for(let e of[0,u.length-1]){let{p:t,t:n}=u[e],r=d.length/3;d.push(...t.toArray()),f.push(...n.clone().multiplyScalar(e?1:-1).toArray());for(let t=0;t<12;t++){let n=e*12+t,i=e*12+(t+1)%12;p.push(r,e?n:i,e?i:n)}}let h=new De;h.setAttribute(`position`,new g(d,3)),h.setAttribute(`normal`,new g(f,3)),h.setIndex(p);let _=new F(h,t);_.name=`rail:`+n,e.add(_)}var Kr=q(0x9eaaa9,.25,.79),qr=q(8091763),Jr=q(0xdddcd2),Yr=q(2500134),Xr=q(0xe7ae23),Zr=q(0xf5fff5,.3,0,6),Qr={w:.35,h:.5,y:2.584};function $r(){return J(350,500,e=>{X(e,`#212629`,0,0,350,500),e.fillStyle=`#fff`,e.translate(175,250),e.scale(1.82,1.82),e.translate(-80,-120),e.fill(new Path2D(`M10 40 42 8 74 40V59L49 34V81H35V34L10 59Z`)),e.fill(new Path2D(`M86 30 111 55V8H125V55L150 30V49L118 81 86 49Z`)),e.fill(new Path2D(`M10 92H150V232H10Z M23 105V219H137V105H23Z`),`evenodd`);let t=new Path2D(`M-15 149Q-15 138 -5 138H5Q15 138 15 149V173H10V211H2L0 176-2 211H-10V173H-15Z`);for(let n of[46,80,114])e.save(),e.translate(n,0),e.beginPath(),e.arc(0,126,8,0,Math.PI*2),e.fill(),e.fill(t),e.restore()},.17)}function ei(e,t){let n=J(512,768,e=>{X(e,`#757571`,0,0,512,768);for(let t=0;t<8;t++)for(let n=0;n<16;n++)X(e,n===7?`#af552f`:`#dcd9cd`,64*t,48*n,62,46)},.15),r=J(1024,240,e=>{X(e,`#ffd141`,0,0,1024,240),Z(e,`↓ 出口`,221,94,126),Z(e,`Exit`,235,188,47),Z(e,`大井町線`,735,88,92),Z(e,`Ōimachi Line`,735,178,48)},.42);for(let i of gn[t]){let a=Q(e,0,0,i),o=W(a,qr,0,-1.9,4,3.14,3.76,7.98);o.visible=!1,o.name=`check:well`;let s=t?-1:1,c=Q(a,0,0,0);c.name=`landing`;for(let e=0;e<21;e++){let t=-.17*(e+1),n=(e+.5)*.28;W(a,qr,0,t-.095,n,3,.19,.282);for(let[e,r]of[[-.116,Kr],[-.078,Xr],[-.04,Yr]])W(a,r,0,t+.003,n+e,3,.007,.032);W(a,Yr,0,t-.024,n+.141,3,.014,.006)}W(c,qr,0,-3.67,6.905,3,.2,2.05),Pr(a,c,s,Jr,n);for(let e=0;e<11;e++)W(c,Xr,s*(e*.27-1.35),-3.564,6.81,.257,.014,.28);for(let e=0;e<11;e++)W(c,Yr,e*.281-1.41,-3.569,6.19,.26,.004,.01);W(c,qr,s*4.59,-3.67,6.905,6.18,.2,2.05),W(c,Jr,s*4.59,-1.8,6.93,6.18,.056,2),W(c,Jr,s*7.62,-2.699,6.93,.12,1.742,2);for(let e of[1.87,3.6,5.8])W(c,Kr,s*e,-1.851,6.93,.24,.05,1.6).name=`stair:fixture`,W(c,Zr,s*e,-1.89,6.93,.195,.034,1.53).name=`stair:lamp`;for(let e of[-1,1]){let t=e===s;for(let t=0;t<12;t++)W(a,Kr,(wr.x+wr.half+.005)*e,.5,(t+.5)*.666,.011,.95,.023);let r=t?5.93:Mr,i=r+(t?.17:-.17);W(c,n,s*4.65,-2.699,r+(t?-.05:.05),6.06,1.742,.1),Gr(a,Kr,`wall`+e,.037,[[e*1.524,.893,.061],[e*1.39,.893,.061],[e*1.39,-2.64,5.88],[e*1.39,-2.64,i],[s*7.58,-2.64,i]]);for(let t=0;t<7;t++){let n=.37+.867*t,r=.93-n*3.57/5.88;K(a,Kr,e*1.39,r,n,e*1.52,r-.16,n,.02)}t||K(c,Kr,e*1.39,-2.64,6.84,e*1.52,-2.8,6.84,.02);for(let e=t?1.9:-1.04;e<7.5;e+=1.31)K(c,Kr,e*s,-2.64,i,e*s,-2.745,r+(t?-.018:.018),.018);K(a,Kr,e*.72,2.84,-.31,e*.72,4,-.31,.022)}let{x:l,z:u,radius:d,segments:f}=wr;Gr(a,Kr,`cap`,.045,[[-l,1,.012],[-l,1,u],[l,1,u],[l,1,.012]],!1,d,f),Gr(a,Kr,`centre`,.034,[[0,.93,-.24],[0,.93,0],[0,-2.64,5.88],[0,-2.64,6.09],[0,-2.88,6.09],[0,-2.88,5.88],[0,.69,0],[0,.69,-.24]],!0);for(let e=0;e<=20;e+=4){let t=(e+.5)*.28,n=-.17*(e+1);K(a,Kr,0,n+.013,t,0,n+1.015,t,.028,12),K(a,Kr,0,n-.002,t,0,n+.026,t,.071,12)}W(a,Yr,0,2.66,-.31,2.17,.54,.144),dr(a,r,0,2.66,-.385,2.08,.48,Math.PI),dr(a,r,0,2.66,-.235,2.08,.48);let p=J(768,160,e=>{X(e,`#202327`,0,0,768,160),Z(e,s>0?`←　のりかえ`:`のりかえ　→`,384,80,97,`#ffcf23`)},.63);W(c,Yr,0,-1.7,Mr-.012,2.1,.44,.028),dr(c,p,0,-1.7,Mr-.028,2.08,.42,Math.PI),W(c,Kr,0,-.55,Mr-.035,2.23,.12,.076).name=`stair:fixture`,W(c,Zr,0,-.55,Mr-.119,2.17,.08,.1).name=`stair:lamp`}let i=$r();for(let r of vn[t]){Ln(0,r,2.32,2.49);let t=Q(e,0,0,r,bn(r)<0?Math.PI:0);t.name=`check:lift`,W(t,n,0,1.46,0,2.23,2.92,2.4),W(t,Kr,0,2.95,0,2.31,.13,2.48),W(t,Yr,0,1.14,1.211,1.59,2.28,.051);for(let e of[-1,1])W(t,Kr,.376*e,1.085,1.24,.74,2.17,.026);W(t,Kr,.92,1.21,1.215,.128,.61,.047),K(t,Zr,.92,1.15,1.23,.92,1.15,1.254,.039,14);let{w:a,h:o,y:s}=Qr;W(t,Yr,0,s,1.202,a-.014,o-.014,.006),G(t,q(3489865,.37,.46),0,s,1.21,a+.008,o+.008,.012,.003),dr(t,i,0,s,1.217,a,o).name=`エレベーター`}for(let n of t?[-80,-56,0,48,88]:[-88,-48,0,48,80]){let r=n+.61;Ln(0,r,.58,.6);let i=Q(e,0,0,r,Math.PI/2);i.name=`check:extinguisher`,G(i,Jr,0,.72,0,.46,1.44,.47,.026);for(let e of[-1,1]){W(i,Kr,.234*e,1.06,0,.027,.55,.42);for(let t=0;t<5;t++)W(i,Yr,.25*e,.875+t*.041,0,.009,.012,.28)}G(i,q(0xb52e24),0,.45,.243,.34,.65,.041,.012),dr(i,J(256,96,e=>{X(e,`#c3322b`,0,0,256,96),Z(e,`消火器`,128,48,58,`#fff`)}),0,.62,.269,.31,.12).name=`extinguisher-face`;let a=Q(e,0,0,n+.54),o=t?-2:2;K(a,Kr,o,3.02,0,o,3.86,0,.036),W(a,Jr,o,3.02,0,.19,.18,.42,-.25),K(a,Yr,o,3.07,.19,o,3.09,.24,.071,12),K(a,Jr,-o,3.35,0,-o,3.73,0,.122,14),K(a,Yr,-o,3.34,0,-o,3.355,0,.103,14)}}var ti=q(0xa9aeab,.41,.65),ni=q(4803918,.49,.46),ri=q(1646110,.47),ii=q(0xe0ddd2,.44,.28),ai=`#c71a38`;function oi(e,t,n,r,i){X(e,ai,n-i/2,r-i/2,i,i,.21*i),e.strokeStyle=lr,e.lineWidth=i*.022,e.beginPath(),e.roundRect(n-i*.47,r-i*.47,i*.94,i*.94,i*.18),e.stroke(),Z(e,`TY`,n,r-.194*i,i*.309,lr),Z(e,t,n,r+.191*i,i*.428,lr)}function si(e,t){let n=J(1920,608,n=>{let r=n.createLinearGradient(0,0,0,608);r.addColorStop(0,`#191c20`),r.addColorStop(.42,`#302f30`),r.addColorStop(1,`#202326`),n.fillStyle=r,n.fillRect(0,0,1920,608),Z(n,`自由が丘`,960,135,162,lr),Z(n,`Jiyūgaoka`,816,264,66,lr,500),Z(n,`自由丘   지유가오카`,1139,270,40,lr,500),X(n,lr,0,320,1920,4),X(n,ai,0,327,1920,65),oi(n,`07`,960,363,158),Z(n,`じゆうがおか`,960,525,79,lr);for(let r of[!1,!0]){let i=r===e,a=i?222:1698;if(Z(n,r?`田園調布`:`都立大学`,a,481,65,lr),Z(n,r?`Den-en-chōfu`:`Toritsu-daigaku`,a,557,39,lr,500),r===t)continue;oi(n,r?`08`:`06`,a,362,135);let o=i?501:1419;n.save(),n.translate(o,515),n.scale(i?-1:1,1),n.fillStyle=lr,n.beginPath(),n.moveTo(-55,-9),n.lineTo(15,-9),n.lineTo(15,-29),n.lineTo(60,0),n.lineTo(15,29),n.lineTo(15,9),n.lineTo(-55,9),n.fill(),n.restore()}for(let e=0;e<14;e++)X(n,`#05060809`,e,e,1920-e*2,1)},.56);return n.userData.finish=`enamel`,n}function ci(e){return J(1536,430,t=>{X(t,`#25272a`,0,0,1536,430),X(t,ai,0,382,1536,48),X(t,`#bcbab5`,325,42,3,294),Z(t,String(e),164,209,322,lr),Z(t,`東横線   Tōyoko Line`,807,72,58,lr),Z(t,e<5?`横浜・元町・中華街方面`:`渋谷・池袋方面`,925,197,101,lr),Z(t,e<5?`for Yokohama, Motomachi-Chūkagai`:`for Shibuya, Ikebukuro`,928,316,49,lr,500)},.68)}function li(e,t,n,r,i,a,o=a,{casing:s=ni,y:c=2.42,yaw:l=0,roof:u=4.03}={}){let d=Q(e,t,c+i/2,n,l),f=e=>u+.051*Math.abs(t+e*Math.cos(l))-d.position.y;G(d,s,0,0,0,r,i,.17,.015).name=`check:sign`;for(let e of[-1,1]){let t=e*r*.35,n=f(t);K(d,ti,t,i/2,0,t,n,0,.017),K(d,ni,t,i/2,0,t,i/2+.074,0,.03),W(d,s,t,n-.046,0,.17,.096,.21),W(d,ri,0,0,e*.087,r-.043,i-.044,.008);let c=e===1?a:o;c.setValues(Nn),dr(d,c,0,0,e*.092,r-.063,i-.062,e===1?0:Math.PI);for(let t of[-1,1])for(let n of[-1,1]){let a=t*(r/2-.016),o=n*(i/2-.016);K(d,ti,a,o,e*.082,a,o,e*.089,.005)}for(let t=0;t<5;t++)W(d,ri,e*(r/2+.001),t*.021-i*.33,0,.003,.008,.103)}let p=f(r*.35);K(d,ri,r*.35-.032,i/2,0,r*.35-.032,p,0,.008)}function ui(e,t,n){let r=Q(e,0,2.78,t);r.name=`check:clock`,K(r,ti,0,.24,0,0,1.21,0,.023),K(r,ni,0,0,-.104,0,0,.104,.284,48);for(let e of[-1,1]){K(r,ii,0,0,e*.092,0,0,e*.123,.27,48);let t=Q(r,0,0,e*.124,e>0?0:Math.PI);dr(t,n,0,0,0,.52,.52);for(let[e,n,r]of[[2.4/12,.152,.011],[.4,.218,.008],[46/60,.23,.003]])K(t,r<.005?q(0xee512a):ri,0,0,.008,n*Math.sin(e*2*Math.PI),n*Math.cos(e*2*Math.PI),.008,r);K(t,ri,0,0,.003,0,0,.024,.018)}}function di(e,t){let n=J(192,1024,e=>{X(e,lr,0,0,192,1024),X(e,ai,0,0,192,84),oi(e,`07`,96,189,153),[...`じゆうがおか`].forEach((t,n)=>Z(e,t,96,334+99*n,94)),X(e,`#343536`,0,901,192,123),Z(e,`自由が丘`,96,941,47,lr),Z(e,`Jiyūgaoka`,96,992,35,lr)},.08),r=J(400,257,e=>{X(e,lr,0,0,400,257),X(e,`#d4060b`,8,8,384,156),Z(e,`ＳＴＯＰ`,200,86,85,lr),Z(e,`非常停止ボタン`,200,197,45),Z(e,`EMERGENCY STOP BUTTON`,200,237,23)});for(let i=-12;i<=12;i++)if(!Sn(t,i*8))for(let t of[-1,1]){let a=Q(e,.201*t,0,i*8,Math.PI*.5*t);i%3!=0||t<0?(W(a,ni,0,1.745,0,.218,1.141,.032),dr(a,n,0,1.745,.017,.211,1.127)):(W(a,ti,0,2.12,.025,.027,1.94,.039),G(a,q(0xd35013),0,1.29,.09,.247,.377,.21,.015),W(a,ri,0,1.29,.192,.202,.285,.014),K(a,q(0xf1ba22),0,1.31,.195,0,1.31,.219,.084,24),K(a,q(0xdb1917,.25,.13,.27),0,1.31,.219,0,1.31,.253,.054,20),W(a,ti,0,1.66,.042,.368,.248,.023),dr(a,r,0,1.66,.055,.36,.231))}}function fi(e,t){let n=J(512,512,e=>{e.beginPath(),e.arc(256,256,255,0,Math.PI*2),e.fillStyle=`#efeede`,e.fill(),e.translate(256,256);for(let t=0;t<60;t++)X(e,cr,-3,-250,t%5==0?11:5,t%5==0?35:10),e.rotate(Math.PI/30);for(let t=1;t<=12;t++)Z(e,String(t),175*Math.sin(t*Math.PI/6),-175*Math.cos(t*Math.PI/6),54);Z(e,`TOKYO`,0,-100,20)},.47);n.alphaTest=.5;let r=si(!1,!!t),i=si(!0,!!t);for(let n of t?[-90,-61,-26,-5,21,46,74,91]:[-93,-70,-45,-5.9,5.7,29,51,76,91])li(e,0,n,2.16,.714,r,i,{y:2.36,yaw:Math.PI/2,roof:3.96});for(let n of[-1,1]){let r=ci((n>0?4:3)+2*t),i=q(1053720,.41,.23);for(let i of t?[-77,-46,-14,27,53,85]:[-86,-53,-36,1.16,25,45.7,69,88])li(e,n*1.84,i,1.97,.585,r);for(let r of pi[t])li(e,n*1.66,r,2.34,.7,i)}for(let r of pi[t])ui(e,r,n);di(e,t)}var pi=[[-61,-9.3,11.37,58],[-57,-10,36,68]];function mi(e){let t=Y(207),n=e.createLinearGradient(0,40,792,0);for(let e=0;e<=31;e++)n.addColorStop(e/31,e%7==0?`#ffffff1b`:`#2818050c`);e.fillStyle=n,e.fillRect(0,0,800,1100);for(let n=0;n<7e3;n++)X(e,n%3==0?`#ffffff35`:`#301a1018`,t()*790,t()*1100,t()*2+1,1)}function hi(e,t,n,r,i,a){Array.from(t).forEach((t,o)=>Z(e,t,n,r+o*i*1.12,i,a,700,ur))}function gi(){return J(800,1100,e=>{X(e,lr,0,0,800,1100),X(e,cr,0,0,800,136),Z(e,`東横線   ・   大井町線`,400,54,54,lr),Z(e,`TOYOKO LINE    /    OIMACHI LINE`,400,108,25,lr);let t=`#ce2242`;X(e,t,311,175,21,847),X(e,`#f09326`,75,541,660,20);for(let[t,n]of[`渋谷`,`中目黒`,`学芸大学`,`都立大学`,`自由が丘`,`田園調布`,`多摩川`,`武蔵小杉`,`横浜`,`元町・中華街`].entries()){let r=195+89*t;X(e,cr,304,r-17,35,35,16),X(e,lr,308,r-13,27,27,13),t===4?(X(e,cr,211,r-31,221,64,6),Z(e,n,322,r,38,lr)):Z(e,n,495,r,32)}Z(e,`大井町`,139,502,29),Z(e,`二子玉川`,645,502,29),Z(e,`現在地  TY 07`,311,607,23,t),Z(e,`主要駅のみ表示`,653,1054,22),mi(e)},.09)}function _i(e,t,n,r,i){e.beginPath(),e.fillStyle=i,e.arc(t,n,r,0,Math.PI*2),e.fill()}function vi(e,t,n,...r){e.beginPath(),e.strokeStyle=t,e.lineWidth=n,e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()}function yi(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(r),e.scale(i,i);let o=Y(603),s=e=>174*e*e;for(let t=0;t<32;t++){let n=t/32,r=-642*n,i=s(n);if(vi(e,a,6-4*n,i,r,s((t+1)/32),r-21),!(t<3))for(let t of[-1,1]){e.save(),e.translate(i,r),e.rotate(Math.atan(.54*n)),e.scale(t,1);let s=139*(1-n)**.65*(.89+.2*o());e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.31*s,-23,s*.43,-27,s,-s*.7-15),e.bezierCurveTo(s*.61,-s*.13-5,s*.58,-12,0,0),e.fill();for(let t=1;t<s/7;t++){let n=t*6.3;vi(e,a,2.3,n,-n*.58,n+5,-n*.58-10)}e.restore()}}e.restore()}function bi(e){let t=`#144b40`,n=`#f1efdc`;X(e,n,0,0,800,1100),_i(e,517,451,207,`#e5c066`),yi(e,372,949,-.64,.88,`#7e975a`),yi(e,360,991,.18,1.18,t),yi(e,421,926,.81,.78,`#406954`),X(e,n,0,905,800,195),hi(e,`日々の庭`,107,100,81,t),Z(e,`自由が丘植物展`,533,90,49,t,500,ur),Z(e,`A   G A R D E N   I N   T H E   C I T Y`,525,155,21,t,500),_i(e,109,461,23,`#dd532f`),X(e,t,48,929,704,3),Z(e,`6.06 — 6.28`,226,1002,61,t,500,`Georgia`),Z(e,`自由が丘　温室ギャラリー`,591,994,26,t),Z(e,`2026     /     11:00 – 18:00`,583,1039,22,t)}function xi(e){let t=`#f8ead3`,n=`#532919`,r=`#b95638`;X(e,t,0,0,800,1100),X(e,r,53,49,694,800,340),e.strokeStyle=t,e.lineWidth=33,e.beginPath(),e.arc(582,471,86,-1.89,1.45),e.stroke(),_i(e,373,432,190,t),X(e,r,175,207,412,211),X(e,t,183,405,380,44,13),X(e,n,283,641,189,15,7),X(e,t,122,664,544,12,6);for(let n=0;n<3;n++){let r=333+49*n;e.beginPath(),e.moveTo(r,365),e.bezierCurveTo(r+74,301,r-47,268,r+17,199),e.strokeStyle=t,e.lineWidth=7,e.stroke()}Z(e,`雨　音　珈　琲`,400,944,74,n,500,ur),Z(e,`A M A O T O      /      J I Y U G A O K A`,400,1034,25,n)}function Si(e){X(e,`#132743`,0,0,800,1100);let t=[`#a8c8d0`,`#74a0b5`,`#366484`,`#163959`];X(e,t[0],62,84,676,700);let n=Y(40);e.save(),e.beginPath(),e.rect(62,84,676,700),e.clip();for(let r=1;r<4;r++)for(let i=28;i<758;){let a=42+n()*87,o=232+r*116-126*n();X(e,t[r],i,o,a,800);for(let s=0;s<4;s++)for(let c=0;c<6;c++)n()<.34&&X(e,t[r-1],i+a*s/5+5,o+c*35+18,a/9,18);i+=a}for(let t=0;t<7;t++)vi(e,`#183052`,t<3?4:2,28,75+t*51,742,554+t*15);for(let t=0;t<540;t++)_i(e,n()*800,n()*790,1+n()**5*8,`#f5f9ff44`);e.restore(),Z(e,`窓 の あ と`,340,893,90,lr,500,ur),Z(e,`写真展    /    雨の記憶と街の輪郭`,318,1005,32,lr),Z(e,`06`,655,904,104,`#8daabc`,400,`Georgia`)}function Ci(e){let t=`#a4472d`;X(e,`#ece4d1`,0,0,800,1100),Z(e,`器　と　布`,400,160,112,t,400,ur);for(let[n,r,i,a,o]of[[190,704,189,241,t],[406,638,225,410,`#284e50`],[614,715,134,180,`#bb9540`]]){X(e,o,n-i/2,r-a/2,i,a,i*.41),X(e,o,n-i*.25,r-a*.75,i*.5,a*.42,9);for(let t=1;t<8;t++)X(e,`#faf4dd8a`,n-i*.431,r-52+14*t,i*.862,3)}Z(e,`生活道具店　　ひ と え`,402,949,45,cr,500,ur),Z(e,`H I T O E    01     /     TABLEWARE  &  LINEN`,400,1029,23,t)}function wi(e){let t=`#17222b`,n=`#da5b2e`;X(e,`#e9e8e4`,0,0,800,1100);for(let r=0;r<8;r++)e.strokeStyle=r===3?n:t,e.lineWidth=5,e.strokeRect(57+r*39,84+r*28,410,390);X(e,n,65,738,70,70,35),Z(e,`路地と余白`,440,787,86,t),Z(e,`小さな建築のデザイン展`,397,906,45,t,500),Z(e,`J I Y U G A O K A    /    OPEN  STUDIOS    2026`,394,1031,23,t)}function Ti(e){X(e,`#f7ecd6`,0,0,800,1100);for(let t=-1;t<6;t++)for(let n=0;n<4;n++){let r=t*155+79+n%2*56,i=96+n*151;_i(e,r,i,66,[`#236a67`,`#db673e`,`#e3ac43`][(t+n+3)%3]),X(e,`#f7ecd6`,r-7,i-4,14,67),X(e,`#f7ecd6`,r-31,i-4,62,9)}Z(e,`緑 道 の 市`,402,731,106,`#20504a`,600,ur),Z(e,`花と古本と、焼きたてのパン。`,398,858,39,cr,500),Z(e,`6 / 21   SUN     10:00 — 16:00`,397,976,48,`#c4563b`),Z(e,`自由が丘南口　商店街`,401,1049,27,cr)}var Ei=[bi,xi,Si,Ci,wi,Ti];async function Di(){return[...Ei.map(e=>J(800,1100,t=>{e(t),mi(t)},.085)),gi()]}function Oi(){return J(680,816,e=>{e.scale(.85,816/1100),xi(e)},.078)}function ki(){return J(400,410,e=>{X(e,`#f3f5e9`,0,0,400,410),X(e,`#226854`,10,10,380,390),Z(e,`リサイクル`,200,72,58,lr);for(let t=0;t<3;t++){e.save(),e.translate(200,205),e.rotate(2.094395*t),e.translate(0,-57),e.fillStyle=lr,e.beginPath();for(let[t,n]of[[-62,-14],[25,-14],[25,-34],[64,0],[25,34],[25,14],[-80,14]])e.lineTo(t,n);e.fill(),e.restore()}Z(e,`飲料容器専用`,200,349,48,lr)},.058)}var Ai=q(0xe6e1ce,.37,.25),ji=q(0xb2b8b7,.28,.7),Mi=q(5593432,.45,.56),Ni=q(2040868,.4,.18),Pi=q(2315333,.32,.28),Fi=q(0xff9816,.28,.12,.34),Ii=q(0xfff9e7,.5,.08,1.21),Li=new T({color:0x9dc3c7,transparent:!0,depthWrite:!1,opacity:.079,roughness:.081,metalness:.26}),Ri=[[`汀`,`MIGIWA  /  WATER`,`#d9efe9`,`#146469`,0xc3e2de],[`雨緑`,`AME  /  TEA`,`#456e51`,`#f0efc8`,0x9eae57],[`青庭`,`SENCHA`,`#b1c789`,`#233c31`,9212483],[`雫`,`SHIZUKU  SODA`,`#476497`,`#ecf4eb`,0xe0f2f5],[`雨音`,`A M A O T O`,`#342728`,`#ebdbba`,3615783],[`白雨`,`MILK  TEA`,`#f3e9d8`,`#705149`,0xbe9067],[`杏`,`APRICOT`,`#e27248`,`#fff3d7`,0xfda65e],[`柚子`,`YUZU`,`#eacb5f`,`#294b39`,0xe4c534],[`深煎`,`DARK  ROAST`,`#914933`,`#f6d2b6`,5776920],[`木苺`,`BERRY`,`#ad3d58`,`#ffeae6`,9445687],[`凪`,`NAGI  /  SALT`,`#ede9dd`,`#265887`,0xb0d5e8],[`花露`,`JASMINE`,`#889490`,`#fbf2eb`,0xdeb056]];function zi(e,t){let[n,r,i,a]=Ri[t];X(e,i,0,0,512,512),e.save(),e.globalAlpha=.73;for(let n of[71,441]){if(e.save(),e.translate(n,249),e.scale(n<100?1:-1,1),e.strokeStyle=a,e.fillStyle=a,e.lineWidth=6,[0,3,10].includes(t))for(let t=0;t<9;t++)e.beginPath(),e.moveTo(-80,135-t*29),e.bezierCurveTo(-12,95-t*29,63,180-t*29,116,135-t*29),e.stroke();else if([4,5,8].includes(t))for(let t=0;t<9;t++)X(e,a,-20+t*12,-159,3,259+Math.cos(t*.41)*68);else for(let n=-2;n<=2;n++)e.beginPath(),e.ellipse(47+17*Math.sin(n),n*63,39,t===9||t===6?37:16,-.49,0,Math.PI*2),e.fill();e.restore()}e.restore(),X(e,a,0,17,512,4),Z(e,r,256,71,31,a,600),Array.from(n).forEach((t,r)=>Z(e,t,256,248+117*(r-(n.length-1)/2),n.length===1?165:121,a,700,ur)),Z(e,(t===4||t===8?`185 g`:`500 ml`)+`   /   `+String(t+1).padStart(2,`0`),256,442,26,a),X(e,a,0,480,512,7);for(let t=0;t<20;t++)X(e,a,17+t*3,357,t%2+1,67)}function Bi(){let e=J(2048,1536,e=>{for(let t=0;t<Ri.length;t++)e.save(),e.translate(t%4*512,Math.floor(t/4)*512),e.beginPath(),e.rect(0,0,512,512),e.clip(),zi(e,t),e.restore()},.24);return e.roughness=.28,Ri.map(([,,,,t],n)=>{let r=new je(.032,.032,.11,12,1,!0,-Math.PI),i=r.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setXY(e,(n%4+.004+i.getX(e)*.992)/4,(2-Math.floor(n/4)+.004+i.getY(e)*.992)/3);return{bottle:r,print:e,liquid:q(t,.145,.21,.45),can:n===4||n===8}})}function Vi(){return{prices:[!1,!0].map(e=>J(1550,51,t=>{X(t,e?`#bd1e16`:`#1177ce`,0,0,1550,51);for(let n=0;n<12;n++){let r=(n+.5)*1550/12;X(t,lr,r-53,15,106,34,5),Z(t,e?`あったか～い`:`つめた～い`,r,8,13,lr),Z(t,[`¥ 140`,`¥ 160`,`¥ 150`,`¥ 130`][n%4],r,33,30,cr,900)}},.48)),ic:J(288,381,e=>{X(e,cr,0,0,288,381),X(e,`#93dfcd`,18,21,252,89,6),Z(e,`ご利用できます`,144,52,29),Z(e,`¥ 0`,222,86,28),X(e,`#27a4d2`,26,133,236,159,30),Z(e,`IC`,144,196,92,lr),Z(e,`タッチしてください`,144,264,21,lr),Z(e,`交通系電子マネー`,144,335,23,lr)},.64),logo:J(731,105,e=>{X(e,`#f3efe2`,0,0,731,105);for(let t=0;t<3;t++)e.fillStyle=[`#2e604d`,`#589a83`,`#d09338`][t],e.beginPath(),e.ellipse(37+26*t,54,14,32,.59,0,Math.PI*2),e.fill();Z(e,`丘の飲料店`,311,55,61,`#173f38`,600,ur),Z(e,`OKA   /   03`,599,56,35,`#317162`)},.44),advert:J(850,300,e=>{X(e,`#173f38`,0,0,850,300);for(let t=0;t<9;t++)e.strokeStyle=`#81b9a5`,e.lineWidth=4,e.beginPath(),e.moveTo(-20,166+t*18),e.bezierCurveTo(263,111+t*17,483,333+t*7,885,61+t*20),e.stroke();e.beginPath(),e.arc(695,98,46,0,Math.PI*2),e.fillStyle=`#e3b65f`,e.fill(),Z(e,`汀`,108,90,106,lr,500,ur),Z(e,`水辺のひと息。`,388,81,52,lr,500,ur),Z(e,`M I G I W A    /    STILL WATER`,383,136,20,lr)}),info:J(412,400,e=>{X(e,lr,0,0,412,400),X(e,`#156287`,0,0,412,61),Z(e,`自動販売機  管理番号`,207,32,35,lr),Z(e,`J Y – 0 0 7 3`,206,113,53),Z(e,`商品が出ない場合・おつりの不足`,206,181,23),Z(e,`金額と商品名をお知らせください`,206,221,23),X(e,`#fbe53a`,16,260,380,66),Z(e,`駅係員にお申し出ください`,206,296,28),Z(e,`飲料サービスセンター`,206,362,31)}),stock:Bi()}}function Hi(e,t,n){W(e,Ii,0,1.36,.241,1.113,.88,.03),W(e,Ii,0,1.737,.345,1.105,.015,.155);for(let r=0;r<3;r++){let i=.953+r*.268,a=r===0&&n,o=a?q(0xff400e,.27,.12,1.75):q(3717375,.25,.1,1.8);W(e,Ai,0,i-.026,.349,1.109,.065,.193),dr(e,t.prices[+a],0,i-.012,.447,1.1,.036),W(e,Mi,0,i-.047,.445,1.102,.025,.012);for(let s=0;s<12;s++){let c=(s-5.5)*1.1/12,l=a?[4,8,5][s%3]:(s+r*3+ +!!n)%12,{bottle:u,print:d,liquid:f,can:p}=t.stock[l],m=new F(u,d);m.position.set(c,i+.079,.367),m.rotation.y=.085*Math.sin(31*s+r),e.add(m),K(e,p?ji:f,c,i+.006,.367,c,i+.025,.367,.031,12),K(e,p?ji:f,c,i+.133,.367,c,i+(p?.14:.168),.367,.031,12),p||(K(e,f,c,i+.167,.367,c,i+.18,.367,.023),K(e,l===1?Pi:Ai,c,i+.18,.367,c,i+.201,.367,.015)),K(e,ji,c,i-.047,.449,c,i-.047,.463,.011,10).scale.x*=2.42,K(e,o,c,i-.047,.463,c,i-.047,.466,.008,10).scale.x*=2.41}}W(e,Li,0,1.319,.433,1.105,.847,.002);for(let t of[-1,1])W(e,Ai,.585*t,1.374,.359,.061,.973,.187),W(e,ji,.553*t,1.374,.445,.009,.964,.01)}function Ui(e,t,n,r,i){Ln(.28*r,n,.928,1.237);let a=Q(e,.28*r,0,n,r*Math.PI*.5);a.name=`check:drinks`;let o=i?Ai:Pi;G(a,o,0,.973,-.05,1.224,1.804,.643,.031),G(a,o,0,.481,.336,1.225,.819,.219,.019),W(a,Mi,0,.892,.35,1.198,.009,.194),G(a,Ai,0,1.793,.356,1.224,.139,.207,.013),dr(a,t.logo,0,1.794,.46,.895,.124);for(let e of[-1,1]){W(a,Mi,0,.057,e*.284,1.225,.077,.136),W(a,Ni,e*.606,.975,.255,.009,1.762,.024),K(a,ji,.505*e,.027,.36,.505*e,.127,.36,.021),W(a,Ni,.49*e,.014,.1,.105,.027,.72),dr(a,t.logo,.613*e,1.498,-.049,.58,.092,e*Math.PI*.5),dr(a,t.info,.614*e,.609,.088,.18,.173,e*Math.PI*.5);for(let t=0;t<9;t++)W(a,Mi,e*.6125,.153+t*.019,-.068,.002,.008,.357);for(let t=0;t<2;t++)W(a,ji,.614*e,.353+t*.994,.255,.017,.115,.037)}for(let e of[-1,1])G(a,Pi,e*.589,1.308,.433,.042,.906,.051,.011),W(a,ji,e*.563,1.308,.447,.009,.902,.019);for(let e=0;e<7;e++)W(a,q(8412993,.53,.21),-.544+e*.09,.193,.465,.06,.09,.016);Hi(a,t,i),G(a,ji,.352,.68,.455,.415,.356,.031,.013),G(a,Ni,.266,.69,.495,.182,.261,.076,.019),dr(a,t.ic,.266,.692,.534,.155,.211),K(a,ji,.464,.762,.461,.464,.762,.502,.06,16),W(a,Ni,.464,.761,.505,.009,.067,.007),K(a,Fi,.465,.619,.479,.465,.619,.509,.029,12),G(a,Fi,.487,.617,.516,.084,.021,.025,.007,0,0,-.34),W(a,Ni,.339,.45,.459,.222,.061,.039),W(a,Fi,.339,.451,.482,.175,.006,.008),G(a,ji,.353,.303,.455,.197,.129,.028,.009),W(a,Ni,.353,.302,.474,.175,.106,.009),W(a,ji,.353,.325,.481,.163,.052,.009,-.18),K(a,Mi,.553,.424,.438,.553,.424,.462,.016),W(a,Ni,.553,.424,.463,.004,.019,.006),G(a,ji,-.223,.392,.461,.689,.223,.043,.016),G(a,Ni,-.223,.392,.482,.641,.192,.026,.009),W(a,Mi,-.223,.421,.497,.612,.121,.014,-.11),W(a,ji,-.223,.337,.495,.619,.014,.036),W(a,Ii,-.223,.472,.507,.556,.006,.006),dr(a,t.advert,-.219,.687,.447,.653,.227);for(let e=0;e<6;e++)W(a,Mi,-.079,.128+e*.019,.447,.918,.006,.004);for(let e=0;e<12;e++)W(a,o,-.546+e*.083,.167,.45,.008,.122,.005);W(a,Mi,0,.94,-.376,1.135,1.652,.014),W(a,o,0,.94,-.384,1.106,1.634,.016);for(let e=0;e<10;e++)W(a,Mi,0,.233+e*.02,-.394,.68,.009,.005);K(a,Ni,-.5,.049,-.411,-.5,.45,-.39,.019),K(a,Ni,-.5,.049,-.411,.59,.033,-.415,.019)}function Wi(e,t,n){Ln(.258*n,t,.577,.655);let r=Q(e,.258*n,0,t,n*Math.PI/2);r.name=`check:bin`,G(r,Pi,0,.552,0,.65,1.043,.554,.028),G(r,Ni,0,.58,.275,.605,.968,.023,.011),W(r,Mi,0,.376,.298,.567,.512,.018),W(r,Ni,0,.041,0,.629,.082,.486),W(r,ji,0,.651,.313,.58,.015,.012);let i=J(620,107,e=>{X(e,lr,0,0,620,107),X(e,`#294142`,0,0,310,34),X(e,`#427862`,310,0,310,34),Z(e,`CANS / BOTTLES`,156,18,25,lr),Z(e,`PET BOTTLES`,465,18,25,lr),Z(e,`あきカン・びん`,156,75,34),Z(e,`ペットボトル`,465,75,34)});for(let e=0;e<9;e++)W(r,q(0xa48762,.59,.06),-.237+e*.059,.376,.313,.047,.46,.01);dr(r,i,0,.744,.288,.57,.098),dr(r,ki(),-.326,.711,.03,.241,.248,-Math.PI*.5);for(let e of[-.326,.326]){W(r,Ni,e,.153,0,.004,.006,.496),W(r,Ni,e,.99,0,.004,.007,.496);for(let t=-1;t<=1;t++)W(r,Ni,e,.231+t*.022,0,.004,.007,.28)}for(let e of[-1,1])K(r,ji,.141*e,.909,.285,.141*e,.909,.306,.099,24),K(r,q(461066),.141*e,.909,.305,.141*e,.909,.312,.081,24),K(r,ji,.256*e,.598,.307,.256*e,.598,.316,.011)}function Gi(e,t){let n=Vi();for(let r of t?[-70,-18.3,19.1,77]:[-58.4,66.54]){let t=r>0?1:-1;Ui(e,n,r,t,r<0),Wi(e,r+1.1,t)}t||(Ui(e,n,4.55,1,!1),dr(e,Oi(),.24,1.43,5.166,.568,.681),Wi(e,3.49,1),Ui(e,n,-14.62,-1,!0),Wi(e,-13.56,-1))}var Ki=new WeakSet;function qi(){return new Promise(e=>setTimeout(e,0))}async function Ji(e,t){let n=new Set;t.traverse(e=>{if(!(e instanceof F))return;let t=e.material.map;(t instanceof be||t instanceof pe)&&n.add(t)});let r=0;for(let t of n){if(Ki.has(t))continue;Ki.add(t),e.initTexture(t);let n=t.image,i=n?.width??t.mipmaps?.[0]?.width??0,a=n?.height??t.mipmaps?.[0]?.height??0;r+=i*a,r>=4194304&&(r=0,await qi())}await Yi(e)}async function Yi(e){let t=e.backend;t.device?.queue&&await t.device.queue.onSubmittedWorkDone()}var Xi=q(0x989c9a,.34,.72),Zi=q(5725017,.55,.53),Qi=q(0xb8b6a9,.52,.31),$i=q(2631976,.6,.12),ea=q(4482133,.34,.055),ta=q(7898996,.35,.05),na=q(0xbfa877,.4,.055);function ra(e,t,n,r){e.position.x===0&&Ln(0,t,.55,1.997);let i=Q(e,0,0,t,Math.PI/2);i.name=`check:display`,W(i,Zi,0,1.434,0,1.978,1.462,.125),G(i,Xi,0,2.167,0,2.023,.063,.192,.011),W(i,Zi,0,.688,0,1.976,.039,.156);for(let e of[-1,1]){let t=.941*e;W(i,Xi,t,1.076,0,.069,2.152,.16),W(i,Zi,t,.023,0,.139,.045,.505),W(i,Xi,t,.108,0,.084,.143,.197);for(let e of[-1,1])K(i,Xi,t,.045,.19*e,t,.063,.19*e,.019,6);let a=Q(i,0,1.436,.067*e,e===1?0:Math.PI);W(a,$i,0,0,0,1.814,1.395,.024),W(a,Qi,0,0,.012,1.793,1.366,.018),W(a,Xi,0,0,.032,.024,1.371,.023),W(a,Xi,0,-.661,.027,1.82,.033,.031),W(a,Xi,0,.661,.027,1.82,.033,.031);for(let t of[-1,1]){let i=(r+(e>0?0:2)+(t<0?0:1))%n.length,o=t*.449;dr(a,n[i],o,.006,.024,.856,1.205,0,0,.003*e*t);for(let e of[-1,1])K(a,Xi,o+e*.375,.578,.024,o+e*.375,.578,.03,.009,6);W(a,Zi,o,.636,.043,.121,.018,.011)}}}function ia(){let e=[[.337,.537],[.37,.552],[.427,.547],[.447,.514],[.451,.447],[.422,.244],[.43,.171],[.469,.13],[.525,.128],[.613,.105],[.729,.068],[.783,.052],[.799,.031],[.793,.008],[.77,.002],[.686,.024],[.568,.065],[.46,.082],[.411,.106],[.384,.179],[.39,.373],[.407,.478],[.387,.504],[.328,.508]],t=[-1,-.962,-.82,-.5,0,.5,.82,.962,1],n=[],r=[],i=[];for(let a=0;a<e.length;a++){let[o,s]=e[a],c=Math.min(1,Math.max(0,(o-.43)/.13));for(let l=0;l<t.length;l++){let u=t[l],d=u**2,f=(c*.057+(1-c)*.029)*d,p=Math.abs(u)===1?-.012:0,m=.239-.022*c-.015*(Math.max(.75,o)-.75)/.05;if(n.push(m*u,o+(f+p)*(1-c)-.028*d**4*c,s+(f+p)*c-.019*d**3*(1-c)),r.push(u*.5+.5,a/e.length),l===0)continue;let h=a*t.length+l-1,g=(a+1)%e.length*t.length+l-1;i.push(h,h+1,g,g,h+1,g+1)}}for(let o of[0,t.length-1]){let s=n.length/3,c=[];for(let i=0;i<e.length;i++){let e=(i*t.length+o)*3;n.push(n[e],n[e+1],n[e+2]),r.push(n[e+2],n[e+1]),c.push(new Oe(n[e+1],n[e+2]))}for(let[e,t,n]of a.triangulateShape(c,[]))o===0?i.push(s+e,s+n,s+t):i.push(s+e,s+t,s+n)}let o=new De;return o.setAttribute(`position`,new g(n,3)),o.setAttribute(`uv`,new g(r,2)),o.setIndex(i),o.computeVertexNormals(),o}function aa(e,t,n,r,i){let a=n*.53;e.position.x===0&&Ln(0,t,1.28,a+.11);let o=Q(e,0,0,t,Math.PI/2);o.name=`check:bench`;for(let e of[a*.382,-a*.382]){G(o,Zi,e,.052,0,.104,.098,.955,.024);for(let t of[-1,1])W(o,$i,e,.016,t*.425,.126,.031,.169),K(o,Xi,e,.086,t*.421,e,.112,t*.421,.015,6),W(o,Zi,e,.211,t*.232,.069,.322,.126,-.225*t);W(o,Zi,e,.302,0,.067,.072,.988)}for(let e of[-1,1]){let t=Q(o,0,0,e*.041,e<0?Math.PI:0);W(t,Zi,0,.34,.266,a+.047,.079,.193),W(t,Xi,0,.342,.373,a+.038,.019,.025);for(let a=0;a<n;a++){let o=(a-(n-1)*.5)*.53,s=new F(r,a===0||a===n-1?i:(a+e)%2?ea:ta);s.position.set(o,0,0),t.add(s),G(t,Xi,o,.4,.503,.362,.019,.019,.006),W(t,Zi,o,.386,.245,.285,.044,.199);for(let e of[-1,1])K(t,Xi,o+.135*e,.68,.056,o+.135*e,.68,.108,.009)}for(let e=0;e<=n;e++){if(e!==0&&e!==n&&e%2==1)continue;let r=(e-n*.5)*.53;W(t,Zi,r,.403,.271,.039,.124,.138),K(t,Xi,r,.401,.24,r,.608,.129,.019),K(t,Xi,r,.421,.309,r,.614,.405,.019),G(t,$i,r,.618,.266,.05,.045,.355,.02)}}}function oa(e,t){let n=Q(e,.378,.472,-4.558,Math.PI/2-.32);n.name=`garden-programme`,n.rotation.z=.065,W(n,q(0xe4ddbe,.89,0),0,0,0,.135,.006,.193),dr(n,t,0,.0034,0,.134,.19,0,-Math.PI/2),W(n,q(0xd59343),-.058,.0041,0,.003,.001,.19)}async function sa(e,t){let n=await Di();await qi();let r=ia();for(let[i,a]of[e,t].entries()){let e=Fn.length,t=Q(a,0,0,0);t.name=i?`TY07-west`:`TY07-equipment`,ei(a,i),fi(t,i),await qi(),Gi(t,i);let o=i?[-84,-66,-51,-29,-12,4,26,44,69,84]:[-91,-76,-52,-44,-10.75,-4,27,44,60,76,92];for(let e of o)aa(t,e,e%3?5:4,r,e<0?na:ta);i||oa(t,n[0]),(i?[-77,-60,-46,-26,-3,22,37,52,74,90]:[-83,-68,-49.54,-37,-6.56,2.02,12.11,38,53,70,85]).forEach((e,r)=>ra(t,e,n,[2,4,0,4,0,6,0,5,3,1,2][r])),In(e,a.position.x)}}function ca(e,t,n,r,i,a=`#202528`){e.font=`bold `+n+`px Arial, "Yu Gothic", Meiryo, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a,e.fillText(t,r,i)}function la(e,t,n,r){let i=Y(r),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,`rgba(48,34,16,0.38)`),a.addColorStop(.04,`rgba(70,57,19,.04)`),a.addColorStop(.64,`rgba(70,57,19,0)`),a.addColorStop(.94,`rgba(50,36,19,.12)`),a.addColorStop(1,`rgba(36,27,21,.45)`),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<280;r++){let r=i()*t,a=.5+i()**3*12,o=e.createLinearGradient(0,0,0,n*(.06+i()**2));o.addColorStop(0,`rgba(76,46,21,`+(.02+i()**2*.17)+`)`),o.addColorStop(1,`rgba(120,65,28,0)`),e.fillStyle=o,e.fillRect(r,0,a,n)}for(let r=0;r<8e3;r++)e.fillStyle=r%4?`#26170e22`:`#dad5bd24`,e.fillRect(i()*t,n*(1-i()**2),i()*1.8,i()*2);for(let r=0;r<80;r++){let a=i()*t,o=n*(1-i()**3);e.strokeStyle=r%3?`#150e0c29`:`#faf4da65`,e.lineWidth=i()*2,e.beginPath(),e.moveTo(a,o),e.lineTo(a+(i()-.5)*150,o+(i()-.5)*30),e.stroke()}}function ua(){let e=J(768,576,e=>{e.fillStyle=`rgba(97,159,152,.105)`,e.fillRect(0,0,768,576),e.fillStyle=`#b7c7c6ce`;for(let t of[102,115,128])for(let n=0;n<768;n+=16)e.beginPath(),e.arc(n+8,t,t===115?3:1.5,0,2*Math.PI),e.fill();ca(e,`TEMPERED   JIS   R3206    ●    12`,8,104,556,`#9daba9cf`),la(e,768,576,56)});e.transparent=!0,e.depthWrite=!1,e.side=2,e.forceSinglePass=!0,e.roughness=.17,e.metalness=.24;let t=J(2048,1920,e=>{for(let t=0;t<40;t++){let n=t%4*512,r=Math.floor(t/4)*192;e.save(),e.translate(n,r),e.fillStyle=`#332e29`,e.fillRect(0,0,512,192),e.fillStyle=`#f6f5ed`,e.fillRect(4,4,504,184),e.fillStyle=`#c9163b`,e.fillRect(4,4,504,12),ca(e,String(1+Math.floor(t/4)),132,78,92),ca(e,`号車`,46,191,103),ca(e,String(t%4+1),124,329,96),ca(e,`番ドア`,39,432,106),ca(e,`Car No.`,24,184,153),ca(e,`Door`,24,420,153),e.fillStyle=`#585955`,e.fillRect(255,29,2,142),e.restore()}}),n=J(768,200,e=>{e.fillStyle=`#eee9db`,e.fillRect(0,0,768,200),e.fillStyle=`#fac500`,e.fillRect(3,3,762,72),e.fillStyle=`#1f2426`,e.beginPath(),e.moveTo(94,14),e.lineTo(177,159),e.lineTo(11,159),e.fill(),ca(e,`!`,100,94,112,`#ffce24`),ca(e,`ホームドアにご注意ください`,41,470,41),ca(e,`ドアから離れてお待ちください`,34,469,113),ca(e,`Please stand clear of the platform doors.`,24,466,166),la(e,768,200,82)}),r=J(384,432,e=>{e.fillStyle=`#c22518`,e.fillRect(0,0,384,432),e.fillStyle=`#fffefa`,e.fillRect(7,7,370,321),e.fillStyle=`#1c1c1a`,e.fillRect(82,104,33,149),e.fillRect(116,143,42,77),e.fillRect(153,147,116,24);for(let t=0;t<4;t++)e.fillRect(118+t*20,170,15,49-t*3);e.strokeStyle=`#d12317`,e.lineWidth=24,e.beginPath(),e.arc(192,168,132,0,Math.PI*2),e.moveTo(92,75),e.lineTo(280,264),e.stroke(),ca(e,`さわらないで`,49,192,367,`#fffcf5`),ca(e,`Keep hands clear`,24,192,409,`#fffcf5`)}),i=[24,573,4612].map(e=>{let t=J(320,640,t=>{t.fillStyle=`#dbdcd5`,t.fillRect(0,0,320,640),t.fillStyle=`#c71741`,t.fillRect(0,62,320,52),t.fillStyle=`#9b1435`,t.fillRect(0,119,320,9),t.fillStyle=`#232426`,t.fillRect(19,510,65,31),ca(t,`製造番号`,8,52,518,`#bdbdb1`),ca(t,`FD-21-`+(7e3+e),8,52,530,`#bdbdb1`);for(let e=0;e<10;e++)t.fillStyle=`#a3a29a`,t.fillRect(168,481+e*9,120,5),t.fillStyle=`#35342e`,t.fillRect(170,482+e*9,116,2);la(t,320,640,e)});return t.roughness=.5,t.metalness=.18,t}),a=J(320,304,e=>{e.fillStyle=`#b61a12`,e.fillRect(0,0,320,304),ca(e,`非 常 開 放`,40,160,43,`#fffaec`),ca(e,`EMERGENCY`,24,160,272,`#fffaec`)}),o=J(768,384,e=>{let t=Y(48792);e.fillStyle=`#c5c8c4`,e.fillRect(0,0,768,384);for(let n=0;n<5400;n++)e.fillStyle=n%3?`#eae5d831`:`#3830292a`,e.fillRect(t()*900-132,t()*384,15+t()*117,.65);la(e,768,384,17);for(let t of[33,735])for(let n of[35,349])e.fillStyle=`#3d3c37`,e.beginPath(),e.arc(t,n,10,0,Math.PI*2),e.fill(),e.fillStyle=`#bab9b2`,e.beginPath(),e.arc(t,n,8.4,0,Math.PI*2),e.fill(),e.fillStyle=`#342e27`,e.fillRect(t-6,n-1.5,12,3),e.fillRect(t-1.5,n-6,3,12)});return o.metalness=.73,o.roughness=.35,o.bumpMap=o.map,o.bumpScale=35e-5,{glass:e,boards:t,notice:n,red:r,panels:i,stop:a,brushed:o}}function da(e,t,n,r,i,a,o,s,c=4,l=10){let u=new v(a,o);if(s!==void 0){let e=u.attributes.uv;for(let t=0;t<e.count;t++){let n=(s%c+.003+e.getX(t)*.994)/c,r=(l-1-Math.floor(s/c)+.006+e.getY(t)*.988)/l;e.setXY(t,n,r)}}let d=new F(u,t);return d.position.set(n,r,i),e.add(d),d}var fa=q(0xc6cbc6,.32,.69),pa=q(0xd9dcd6,.21,.77),ma=q(9013633,.56,.56),ha=q(2106146,.75),ga=q(3422262,.81),_a=q(0xc5123c,.48),va=q(0xfab620,.47),ya=q(0xe6e6df,.47,.18),ba=q(0xa1fdb6,.18,.15,1.4);function xa(e,t,n){let r=t*.55;da(e,n.glass,r,.614,0,1.048,.815);for(let[t,n]of[[.171,.104],[1.05,.126]])G(e,fa,r,t,0,1.089,n,.069,.008),W(e,ha,r,t>.5?.984:.226,.003,1.08,.014,.043),W(e,pa,r,t+n/2-.006,.035,1.076,.008,.004);W(e,ga,t*.009,.618,0,.017,.966,.054),W(e,ha,t*.065,.604,0,.017,.762,.037),W(e,fa,t*.041,.611,0,.049,.819,.061),W(e,va,t*.04,.611,.031,.036,.81,.003),W(e,ha,t*1.079,.601,0,.025,.8,.069),W(e,_a,r,1.038,.0356,1.054,.049,.003),W(e,_a,r,.154,.035,1.048,.011,.003);for(let n of[0,1])for(let r of[-1,1])W(e,ya,t*(.124+n*.033),1.038+r*.01,.038,.01,.03,.002,0,0,t*r*.78);t===1&&da(e,n.red,.906,.775,.004,.106,.12)}function Sa(e,t,n,r){let i=t*1.39;W(e,ga,i,.026,0,.61,.05,.348),W(e,ma,i,.089,0,.555,.095,.29),G(e,ya,i,.646,0,.58,1.111,.307,.02),W(e,ha,i,.654,.151,.534,1.064,.012),da(e,r.panels[(n+t+3)%3],i,.654,.159,.527,1.056),G(e,ma,i,1.209,0,.574,.038,.307,.009),G(e,fa,i,1.229,0,.582,.033,.315,.013),da(e,r.brushed,i,1.246,0,.555,.287).rotation.x=-Math.PI/2,t>0&&n%4!=0?da(e,r.notice,i,1.247,.008,.312,.081).rotation.x=-Math.PI/2:(W(e,ha,i,1.248,.044,.202,.004,.049),W(e,ga,i,1.251,.044,.177,.003,.029),W(e,ba,i,1.253,.044,.118,.002,.013)),W(e,ga,t*1.096,.657,0,.017,1.067,.217),W(e,ha,t*1.112,1.061,.073,.034,.244,.085),W(e,va,t*1.12,.615,.146,.012,1.013,.016);for(let t of[-1,1]){for(let n of[.166,1.142]){let r=i+.229*t;K(e,ma,r,n,.159,r,n,.164,.009,6),W(e,ha,r,n,.1645,.009,.0026,.001,0,0,t*.69)}K(e,fa,i+t*.172,.046,.156,i+t*.172,.062,.156,.018,6)}if(K(e,ma,i,.866,.159,i,.866,.174,.021,10),W(e,ha,i,.866,.175,.006,.022,.002),W(e,ha,i,1.196,.155,.243,.026,.012),W(e,ba,i,1.196,.162,.149,.012,.005),t===1){if(da(e,r.boards,i,1.047,.162,.313,.118,n),n%4==0){da(e,r.stop,i,.656,.162,.192,.184),K(e,ha,i,.656,.163,i,.656,.164,.049,18),K(e,wa,i,.656,.164,i,.656,.165,.035,20),da(e,Ca,i,.656,.168,.128,.112);for(let t of[-1,1])W(e,ma,i+.066*t,.656,.165,.006,.122,.009),W(e,fa,i,.656+.059*t,.165,.134,.006,.009),K(e,ga,i+.055*t,.704,.168,i+.055*t,.704,.17,.004,6)}else da(e,r.notice,i,.693,.161,.359,.094)}else da(e,r.red,i,1.046,.161,.091,.102)}var Ca=q(0xb7d8de,.23,.18).clone();Ca.transparent=!0,Ca.opacity=.29,Ca.depthWrite=!1;var wa=q(0xa3312c,.59);function Ta(e,t,n){W(e,ha,2.5,1.186,0,1.646,.045,.242),G(e,fa,2.5,1.213,0,1.636,.05,.258,.012),G(e,ya,2.5,1.061,0,1.637,.242,.217,.014),W(e,_a,2.5,1.037,.109,1.63,.086,.004),W(e,_a,2.5,.972,.109,1.63,.015,.004),W(e,ma,2.5,.925,0,1.64,.037,.151),W(e,ma,2.5,.105,0,1.64,.133,.182),W(e,ya,2.5,.195,0,1.64,.083,.2),W(e,ga,2.5,.57,0,1.637,.69,.168);for(let t of[-1,1]){let n=2.5+t*.408;G(e,ya,n,.57,.025,.81,.676,.16,.009),W(e,ya,n,.57,-.098,.81,.676,.024);for(let r of[.325,.803])K(e,fa,n+t*.382,r-.04,.11,n+t*.382,r+.04,.11,.011);W(e,ha,n-t*.32,.62,.107,.043,.095,.009),W(e,fa,n-t*.32,.62,.115,.024,.064,.012)}W(e,_a,2.5,1.037,-.11,1.63,.086,.005),t%4==3&&da(e,n.notice,2.5,1.06,.117,.434,.113)}function Ea(e){let t=ua();for(let n of[1,-1])for(let r=0;r<40;r++){let i=new D;i.name=`gate:`+((n<0?3:4)+(e.position.x?2:0)),i.rotation.y=-n*Math.PI/2,i.position.set(n*3.9,0,(r-19.5)*5*n),e.add(i);for(let e of[-1,1]){let a=i.children.length;xa(i,e,t);for(let t of i.children.slice(a))t.userData.slide=e;Sa(i,e,n<0?r:39-r,t)}r<39?Ta(i,r,t):Da(i,1),r===0&&Da(i,-1)}}function Da(e,t){for(let n=0;n<12;n++){let r=t*(1.77+n*.164);K(e,ma,r,.159,0,r,1.121,0,.013)}for(let n of[2.68,3.65])W(e,ma,t*n,.566,0,.077,1.132,.077),W(e,ha,t*n,.022,0,.161,.044,.193);for(let n of[.159,1.121])K(e,fa,t*1.68,n,0,t*3.72,n,0,.034)}var Oa=[3,4,5,6],ka=e=>e===3||e===6,Aa=e=>e<5?-1:1,ja=e=>e%2?-1:1,Ma=e=>e<5?0:on;function Na(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Pa(e){let t=Math.max(0,Math.abs(e)-128);return(e<0?-.22:.11)*(t<145?t*t/290:t-72.5)}function Fa(e){return-Math.max(0,Math.abs(e)-118)*(e<0?.011:.007)}function Ia(e,t){return(e<5?sn:on-sn)+(ka(e)?Aa(e)*2*sn*(1-Na((Math.abs(t)-106)/104)):0)+Pa(t)}var La=106,Ra=.5;function za(e,t){let n=new Float64Array(2049);n[0]=La;for(let r=1;r<n.length;r++){let i=t*(La+r*Ra),a=i-t*Ra;n[r]=n[r-1]+Math.hypot(Ra,Ia(e,i)-Ia(e,a),Fa(i)-Fa(a))}return n}var Ba=Oa.map(e=>[za(e,-1),za(e,1)]);function Va(e,t){let n=Math.abs(t);if(n<=La)return t;let r=Ba[e-3][+(t>0)],i=0,a=r.length-1;for(;a-i>1;){let e=i+a>>1;r[e]<n?i=e:a=e}return Math.sign(t)*(La+Ra*(i+(n-r[i])/(r[a]-r[i])))}var Ha=q(6314834,.92,.015),Ua=q(7226155,.83,.31),Wa=q(3155233,.75,.25),Ga=q(0xc8c5b8,.22,.86),Ka=q(6510409,.49,.53),qa=q(2170653,.83,.05),Ja=q(8486769,.73,.32),Ya=q(0xc89235,.61,.17);function Xa(){let e=Bn(`ballast`);return new T({map:e,normalMap:Bn(`ballast-normal`),normalScale:new Oe(1.23,1.23),roughness:.92,aoMap:e,aoMapIntensity:.82})}function Za(e,t,n,r,i,a,o,s){let c=Y(s),l=new v(i,a,9,Math.ceil(a*1.6)),{position:u,uv:d}=l.attributes;for(let e=0;e<d.count;e++){let t=u.getX(e),a=u.getY(e),o=Math.min(0,i/2-.68-Math.abs(t));u.setZ(e,o*.3+(c()-.5)*.04),d.setXY(e,(n+t)/3,(a-r)/3)}l.computeVertexNormals();let f=new F(l,t);f.rotation.x=-Math.PI/2,f.position.set(n,o,r),e.add(f)}function Qa(e,t){for(let n of[-1,1]){let r=t+n*.5675;W(e,Ka,r,-1.109,0,.069,.018,212),W(e,Ga,r,-1.099,0,.063,.004,212),W(e,Ua,r,-1.131,0,.064,.026,212),W(e,Ua,r,-1.194,0,.018,.104,212),W(e,Wa,r,-1.247,0,.095,.019,212),W(e,Ua,r,-1.258,0,.144,.016,212);for(let t=-5;t<=5;t++){let n=12.5*t+4.5;W(e,Ka,r,-1.194,n,.047,.079,.67);for(let t=-2;t<=2;t++)K(e,Wa,r-.036,-1.19,n+t*.128,r+.036,-1.19,n+t*.128,.019,6)}}}function $a(e,t){let n=[Ha,q(7169623,.91,.04),q(5525575,.95,.02)],r=Y(43299);for(let i=-170;i<170;i++){let a=(i+.5)*.625;if(W(e,n[Math.floor(r()*3)],t,-1.365,a,2.08,.16,.246,0,(r()-.5)*.019),!(Math.abs(a)>105))for(let n of[-1,1]){let r=t+n*.5675;W(e,Wa,r,-1.274,a,.325,.024,.187);for(let t of[-1,1]){let n=r+t*.112;W(e,Ka,n-.025*t,-1.236,a,.093,.023,.097,0,0,-.29*t),K(e,Ua,n,-1.244,a,n,-1.207,a,.024,6)}}}}function eo(e,t){let n=Y(52642),r=[7103062,4801090,8946042],i=new ye,a=i.attributes.position;for(let o of r){let r=i.clone(),s=[],c=[];for(let e=0;e<1820;e++){let e=t+(n()-.5)*2.86,r=(n()-.5)*207;if(Math.abs(r-Math.round(r/.625)*.625)>.21&&Math.abs(e-t)<1.06)continue;let i=n()*6.283,o=.017+n()*.037,l=.02+n()*.042,u=.014+n()*.035,d=(n()-.5)*.025,f=-1.372+n()*.022;for(let t=0;t<a.count;t++){let n=o*a.getX(t)+d*a.getY(t),p=l*a.getZ(t);s.push(e+n*Math.cos(i)-p*Math.sin(i),f+u*a.getY(t),r+p*Math.cos(i)+n*Math.sin(i)),c.push(n,p)}}r.setAttribute(`position`,new g(s,3)),r.setAttribute(`uv`,new g(c,2)),r.deleteAttribute(`normal`),r.computeVertexNormals(),e.add(new F(r,q(o,.91,.025)))}}function to(e,t){let n=7.58*t;W(e,Ha,n,-1.382,0,.391,.32,212),W(e,Ja,n,-1.202,0,.397,.042,212);for(let t of[-.13,-.04,.037])K(e,qa,n+t,-1.142,-106,n+t,-1.142,106,.04,7);for(let r=-25;r<=25;r++){let i=r*2.5;if(W(e,Ka,n,-1.092,i,.354,.016,.038),W(e,Wa,n,-1.179,i+.05,.391,.009,.018),r%3==0){let r=7.166*t;W(e,Ha,r,-1.267,i,.314,.216,.516),W(e,Ja,r,-1.11,i,.274,.164,.429),W(e,Ka,r,-1.028,i,.309,.031,.459),W(e,Ya,r,-1.009,i,.144,.009,.257);for(let t of[-1,1])K(e,qa,r,-1.113,i+t*.191,n,-1.133,i+t*.854,.022)}}for(let n=-3;n<=3;n++){let r=sn*t,i=n*15+2;W(e,Wa,r,-1.242,i,.51,.082,.451),W(e,Ya,r,-1.189,i,.483,.049,.414),W(e,Ja,r,-1.161,i,.202,.012,.158);for(let t of[-1,1])K(e,qa,r+.123*t,-1.24,i,r+.267*t,-1.296,i+.416,.018)}}function no(e){let t=Xa();for(let n of[-1,1]){let r=sn*n,i=e.position.x+6.125*n,a=(t,r,i=.81)=>W(e,Ha,6.125*n,-1.419-i/2,(t+r)/2,3.81,i,r-t),o=-106;for(let e of _n)e.part===`passage`&&i>e.x0&&i<e.x1&&(a(o,e.z0-.02),a(e.z0-.02,e.z1+.02,.33),o=e.z1+.02);a(o,106),Za(e,t,6.125*n,0,3.81,212,-1.351,n+142),Qa(e,r),$a(e,r),eo(e,r),to(e,n)}}function ro(e){let t=Xa();for(let n of[-1,1])for(let r=106;r<468;){let i=r<210?2:r<302?4:10,a=n*(r+i/2),o=Fa(a),s=8.03+Pa(a),c=(Ia(6,a)-Ia(3,a))/2+2.36,l=new D;e.add(l),l.position.set(s,o,a),l.rotation.set(-Math.atan((Fa(a+1)-Fa(a-1))/2),Math.atan((Pa(a+1)-Pa(a-1))/2),0,`YXZ`);let u=i/Math.cos(l.rotation.y);W(l,Ha,0,-2.01,0,c*2+.44,1.08,u+.04),Za(l,t,0,0,c*2+.3,u+.03,-1.357,r);for(let e of[-1,1]){let t=c*e;W(l,Ha,t,-1.02,0,.28,1.02,u+.02),W(l,Ja,t-e*.46,-1.19,0,.58,.32,u+.025);for(let e of[.07,.52])K(l,Ka,t,e,-u/2,t,e,u/2,.028);K(l,Ka,t,-.55,0,t,.53,0,.035),r%12==0&&W(l,Ha,e*(c-1.3),-5,0,1.8,6,1.65)}for(let e of[-1,1]){let t=Ia(4,a)-Ia(3,a);if(t<5.8)continue;let n=e*(2.215+t*.5),i=Math.atan((Ia(e<0?3:6,a+1)-Ia(e<0?3:6,a-1))*.25)-l.rotation.y*.5;for(let e of[-1,1]){let t=n+e*.79;W(l,Ja,t,-1.268,0,.38,.21,u+.01,0,i);for(let e=0;e<3;e++)K(l,qa,t-.108+e*.1-i,-1.135,-1,t-.108+e*.1+i,-1.135,1,.041,7);W(l,Ka,t,-1.086,0,.407,.031,.082)}for(let e of[-.5,.5])W(l,Ha,n+e*i,-1.24,e,1.139,.271,.991,0,i);if((r===112||r===130)&&t>7){let t=n+e*1.58;W(l,Ha,t,-1.22,0,1.276,.44,.917),W(l,Ja,t,-.462,0,1.098,1.11,.651),W(l,Ga,t,.106,0,1.167,.072,.731);for(let e of[-1,1]){W(l,Wa,t,-.42,e*.329,.016,1.014,.016);for(let n=0;n<7;n++)W(l,Ka,t+.23,-.39+n*.045,e*.333,.323,.022,.025);K(l,Wa,t-.032,-.67,e*.389,t-.032,-.492,e*.389,.021)}}}for(let t of Oa){if(ka(t)&&r>=210)continue;let s=new D;e.add(s);let c=Math.atan((Ia(t,a+i/2)-Ia(t,a-i/2))/i);s.position.set(Ia(t,a),o,a),s.rotation.set(l.rotation.x,c,0,`YXZ`);let u=i/Math.cos(c)+.007,d=Math.abs(Ia(3,a)-Ia(4,a));if(!ka(t)||d>2.2)for(let e=0;e<i*1.5;e++)W(s,Ha,!ka(t)&&d<2.2?Math.sign(t-4.5)*d/2:0,-1.365,(e+.5)*u/(i*1.5)-u/2,2.09+(d<2.2?d:0),.16,.23);for(let e of[-1,1]){let n=e*.5675,i=ka(t)&&d<.25;W(s,Ua,n,-1.19,0,i?.018:.049,.151,u),W(s,Ga,n,i?-1.106:-1.108,0,i?.028:.068,.022,u),r<196&&r>182&&W(s,Ka,n-e*.129,-1.139,0,.043,.101,u)}if(!ka(t)&&r===198&&(W(s,Wa,0,-1.205,0,3.23,.08,.21),W(s,Ja,1.39,-1.098,0,.52,.33,.99)),r%2==0){let a=Ia(t,n*r),s=Ia(t,n*(r+i));for(let t of[4,5])K(e,qa,a,Fa(n*r)+t,n*r,s,Fa(n*(r+i))+t,n*(r+i),.014,6);r%6==0&&K(e,Ka,a,4+o,n*r,a,5+o,n*r,.01,5)}}if((r-106)%24==0||r>=302&&(r-302)%30==0){for(let e of[-1,1]){let t=e*c;K(l,Ja,t,-1.4,0,t,6.5,0,.139,12)}for(let e of[5.63,6.08])W(l,Ka,0,e,0,c*2,.116,.23);for(let e=-Math.floor(c);e<c;e++)W(l,Ja,e+.43,5.85,0,.06,1.09,.09,0,0,e%2?1.12:-1.12);for(let e of Oa){if(ka(e)&&r>=210)continue;let t=Ia(e,a)-s;K(l,Ja,t,4,0,t,5.56,0,.018);for(let e=0;e<6;e++)K(l,Ga,t,5.15+e*.068,0,t,5.18+e*.068,0,.084,10)}}r+=i}}var io=q(9013889,.65,.36),ao=q(5854541,.72,.44),oo=q(8750718,.42,.64),so=q(8749431,.84,.05),co=q(3156003,.46,.53),lo=q(2237473,.82,.14),uo=q(0xcac8ae,.29,.04),fo=q(8078640,.88,.25),po=q(2039839,.72,.29);function mo(e,t,n){for(let r of[5.62,6.21])if(W(e,ao,0,r,t,16.12,.106,.292),n)for(let n of[-1,1])W(e,io,0,r,t+n*.132,16.12,.135,.034);for(let n=0;n<26;n++){let r=(n-12.5)*.61;W(e,oo,r,5.916,t,.058,.847,.22,0,0,n%2?.802:-.802),n%2==0&&W(e,io,r-.305,5.916,t,.069,.602,.252)}for(let r of[-1,1]){let i=8.03*r;K(e,so,i,-1.55,t,i,6.82,t,.147,12),W(e,so,i,-1.17,t,.438,.613,.484),W(e,ao,i,5.924,t,.408,.723,.459),K(e,ao,i,4.32,t,6.87*r,5.62,t,.054);for(let n of[5.15,6.52])K(e,oo,i,n,t,i,n+.062,t,.17,12);W(e,io,7.341*r,6.562,t,1.624,.108,.098),K(e,oo,i,5.914,t,6.651*r,6.562,t,.021);for(let i of[6.723,7.58]){let a=i*r;if(K(e,uo,a,6.6,t,a,6.843,t,.046),n)for(let n of[6.664,6.75,6.8])K(e,uo,a,n,t,a,n+.033,t,.089,9)}if(n){W(e,fo,i,-.845,t,.342,.07,.344);for(let n of[-.62,1.82,3.45,4.31])K(e,ao,i,n,t,i,n+.052,t,.166,12);K(e,po,i-r*.164,-.86,t,i-r*.164,4.312,t,.026);for(let n=0;n<15;n++){let r=.853+n*.303,a=i+(n%2?.284:-.284);K(e,ao,i,r,t,a,r,t,.014),K(e,ao,a,r-.026,t,a,r+.031,t,.022)}W(e,po,i-r*.151,.198,t,.067,.831,.319),W(e,io,i-r*.206,.205,t,.094,.807,.284),W(e,oo,i-r*.228,.607,t,.183,.034,.376)}}}function ho(e,t,n,r,i){let a=8.03*n;if(K(e,oo,t,5.028,r,t,5.631,r,.028),K(e,uo,t,5.152,r,t,5.484,r,.054),i)for(let n=0;n<5;n++){let i=5.172+n*.065;K(e,uo,t,i,r,t,i+.026,r,.105,10)}if(K(e,oo,a,4.42,r,t+n*.385,4.13,r,.038),K(e,oo,a,3.3,r,t+n*.785,4.2,r,.027),K(e,ao,t+n*.422,4.139,r,t,4,r,.023),W(e,ao,t,4.021,r,.074,.049,.116),i)for(let t=0;t<4;t++){let i=.244+t*.073;K(e,uo,a-n*i,4.42-i*.171,r,a-n*(i+.04),4.42-(i+.04)*.171,r,.089)}}function go(e,t,n,r,i){K(e,co,t,4,i,n,4,i+30,.012,6);let a=e=>4*e*(1-e);for(let o=0;o<6;o++){let s=o/6,c=(o+1)/6,l=t+(n-t)*s,u=t+(n-t)*c,d=5.04-.53*a(s),f=5.04-.53*a(c),p=i+o*5,m=p+5;K(e,co,l,d,p,u,f,m,.018,6),o&&K(e,co,l,4,p,l,d,p,.008,4);for(let t of[6.723,7.58])K(e,lo,r*t,6.85-.417*a(s),p,r*t,6.85-.417*a(c),m,.023,6);let h=8.178*r;K(e,lo,h,3.473-.369*a(s),p,h,3.473-.369*a(c),m,.019,6)}}var _o=[[-3.55,-111,1,0,3],[3.55,-111,1,2,4],[12.51,111,-1,2,5],[19.61,111,-1,0,6]];function vo(e,t,n){let[r,i,a,o]=_o[n],s=new D;e.add(s),s.position.set(r,0,i),s.rotation.y=a>0?0:Math.PI;let c=[q(0xff2411,.2,.08,10),q(0xffac17,.2,.08,8),q(3142307,.2,.08,6)],l=q(1383453,.17,.36);W(s,so,0,-1.147,0,.528,.672,.537),K(s,io,0,-.992,0,0,2.702,0,.084,12),K(s,po,-.09,-1.24,0,-.09,2.417,0,.025);for(let e of[-.62,.521,1.42,2.491])K(s,ao,0,e,0,0,e+.065,0,.143);for(let e of[-1,1]){W(s,oo,.204*e,.751,-.297,.052,3.339,.053);for(let t of[.362,1.937])K(s,ao,0,t,0,.204*e,t,-.297,.026)}for(let e=0;e<12;e++){let t=-.756+e*.279;K(s,ao,-.204,t,-.297,.204,t,-.297,.017)}G(s,po,0,2.235,.239,.566,1.256,.361,.18);for(let e=0;e<3;e++){let t=1.878+e*.356;K(s,io,0,t,.405,0,t,.452,.161,20),K(s,po,0,t,.446,0,t,.478,.146,20),K(s,e===o?c[e]:l,0,t,.469,0,t,.487,.109,20);for(let e=-3;e<=3;e++){let n=e*.368;W(s,po,Math.sin(n)*.161,t+Math.cos(n)*.156,.569,.064,.013,.28,0,0,-n)}}W(s,po,0,1.416,.101,.309,.251,.053),da(s,t,0,1.416,.129,.303,.247,n,_o.length,1)}function yo(e,t){for(let n of[e,t]){Ea(n),no(n);for(let e=-3;e<=3;e++){let t=e*30;mo(n,t,!0);for(let r of[-1,1]){let i=e%2?.152:-.152,a=sn*r+i;ho(n,a,r,t,!0),e<3&&go(n,a,a-2*i,r,t);for(let i of[-1,1])if(e===3*i)for(let e of[4,5])K(n,co,a,e,t,sn*r,e,106*i,.014)}}}ro(e);let n=J(192*_o.length,156,e=>{e.fillStyle=`#21231f`,e.fillRect(0,0,192*_o.length,156),e.fillStyle=`#e5e3d3`,e.font=`bold 112px Arial`,e.textAlign=`center`,_o.forEach((t,n)=>e.fillText(String(t[4]),96+192*n,120))});_o.forEach((t,r)=>vo(e,n,r))}var bo=Math.atan(.94),xo=e=>9-e*Math.tan(bo),So=Math.cos(bo),Co=Math.sin(bo),wo=e=>-.00112*Math.max(0,-e-105)**2;function To(e,t=0){let n=t+wo(e);return{x:So*e+Co*n,z:9-Co*e+So*n}}function Eo(e,t){return(t-9)*So+e*Co-wo(e*So-(t-9)*Co)}function Do(){let e=[];for(let[t,n,r,i,a,o,s,c]of[[-31.5,-11.1,12.4,8,4,5,`retail`],[-45,-29,13,9,4,0,`office`],[-60,-28.5,13,10,3,4,`flats`],[-77,-29.5,14,10,5,5,`retail`],[-51,-11,5.2,11,4,2,`flats`],[-58,-10.8,5.6,13,4,1,`office`],[-65.5,-10.4,6,13.3,4,0,`retail`],[-74.5,-10.6,8.1,15.4,5,5,`retail`],[-81.8,-10.3,4.6,15.5,5,6,`office`],[-87.6,-10.1,4.4,15.6,4,0,`retail`],[-95.2,-10.4,7.4,16,5,2,`flats`],[-74,11.3,14,8,3,5,`flats`],[-92,12,15,11,4,6,`office`],[-154,-11,70,24,4,3,`retail`,`フレル・ウィズ自由が丘`],[-119,14.3,10.4,10,3,2,`retail`],[-141,12,20.7,14,3,7,`flats`]]){let{x:l,z:u}=To(t,n);e.push([l,u,r,i,a,o,s,c,bo-Math.atan(.00224*Math.max(0,-t-105))+(n>0?Math.PI:0)-Math.PI/2])}for(let t=0;t<13;t++){let n=-162-t*11.9,r=(t%2?1:-1)*(8.7+t%4*.71);if(r<0&&n>-203)continue;let{x:i,z:a}=To(n,r);e.push([i,a,12+t%5,8,2+t%3,t%7,`flats`,void 0,bo-Math.atan(.00224*(-n-105))+(r>0?Math.PI:0)-Math.PI/2])}return e}function Oo(e){let t=Math.max(0,Math.abs(e)-91);return-7.5+Math.min(t,154)*(e<0?.024:.027)-Math.max(0,t-154)*.007}var ko=[[-19,-153,22,15,4,1,`office`],[-19,-125,26,18,6,3,`school`,`魚菜学園`],[-20,-101,16,12,4,4,`office`],[-18,-83,12,13,3,5,`flats`],[-21,-70,10,9,3,0,`retail`],[-20,-53,17,11,5,1,`flats`],[-19,-38,10,10,4,2,`retail`],[-20,-22,17,14,3,5,`retail`,`南口商店街`],[-18,-6,12,9,5,4,`retail`],[-19,5.5,9,11,3,6,`office`],[-18,53,14,9,5,3,`retail`,`駅前アトリエ`,-.18],[-20,67,11,12,5,1,`office`],[-19,80,12,11,3,7,`retail`],[-23,98,17,13,4,2,`flats`],[-20,115,11,10,3,4,`flats`],[-19,132,14,9,3,0,`flats`],[-21,148,13,10,2,5,`flats`],[35,-144,18,13,4,2,`flats`],[37,-125,15,12,5,1,`office`],[36,-107,11,9,4,4,`retail`],[35,-94,11,8,3,2,`retail`],[35,-76,15,12,5,5,`flats`],[34,-59,14,10,5,3,`retail`],[67,4,38,25,15,3,`site`,`JIYUGAOKA MUSE SQUARE`,-.07],[35,29,24,19,4,5,`retail`,`自由が丘デパート`],[36,49,11,10,3,2,`retail`,`北口`],[34,61,10,12,4,0,`retail`],[36,76,13,9,5,6,`office`],[35,90,12,11,3,4,`retail`],[37,111,19,14,6,5,`flats`],[34,130,12,10,4,2,`flats`],[35,149,14,13,3,7,`flats`],...Do()];function Ao(e,t,n,r,i,a,o){let{x:s,z:c}=To(e,t);return[s,c,n,r,i,a,o,void 0,bo+(t>0?Math.PI:0)-Math.PI/2]}var jo=[Ao(-31.8,-22.65,9.8,8.2,3,2,`flats`),Ao(-43.2,-11.8,8.1,11.4,3,7,`office`),[-37.9,88.6,9.2,7.1,3,0,`flats`],[-38.4,109.8,9.4,7.4,2,3,`office`],[-62.7,119.7,10.1,10.2,5,7,`flats`],Ao(-74.2,21.6,7,7.1,3,5,`office`),[-36.6,-91.3,10.8,8.7,3,6,`office`],[-34.4,-74,8.65,9.8,2,1,`flats`],[-35.8,-63,8.2,7.9,3,0,`office`],[-33.8,-44,11.72,10,2,5,`flats`],[-36.3,-31,8.9,8.3,4,7,`office`],[-36.7,-12,10.9,8.2,2,2,`flats`],[-33.6,-.6,7.42,9.3,3,1,`office`],[-37.35,-104.5,9.2,7.6,4,5,`flats`],[-64,7.6,13.3,11.6,5,6,`office`]],Mo={"0/-252":[0,-4],"0/47":[-2,0,10],"1/70":[-7,-7],"2/93":[-4,-7,10],"2/162":[0,3],"4/139":[-4,-7]},No=[`#c6b9a8`,`#b0afa7`,`#927965`,`#d6d1c7`,`#814f42`,`#bdbdb2`,`#8c9592`,`#d2bf9f`];function Po(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function Fo(e,t=!0){let n=new be(e.canvas);return t&&(n.colorSpace=x),n.anisotropy=4,n}function Io(e,t,n,r,i,a){e.fillStyle=t,e.fillRect(n,r,i,a)}function Lo(e,t,n){let r=[13,32,9,64,9,16,32,8][n],i=[6,24,6,64,6,16,32,7][n];Io(e,No[n],0,0,256,256);for(let a=0;a<256;a+=i){Io(e,`#2422224b`,0,a,256,1),Io(e,`#ffffff35`,0,a+1,256,1);for(let o=n===4&&a%12?-r/2:0;o<256;o+=r)Io(e,`#21191b3f`,o,a,1,i),e.globalAlpha=t()*.052,Io(e,t()<.52?`black`:`white`,o+1,a,r-1,i),e.globalAlpha=1}let a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,`#140f0c8f`),a.addColorStop(.19,`#120f0c09`),a.addColorStop(.76,`#180d0b00`),a.addColorStop(1,`#25130031`),Io(e,a,0,0,256,256);for(let n=0;n<45;n++){let n=t()*256,r=t()**3*102,i=e.createLinearGradient(n,0,n,r);i.addColorStop(0,`#27201542`),i.addColorStop(1,`#261b1300`),Io(e,i,n,0,t()*12+1,r)}}function Ro(e,t,n,r,i,a){if(a===7)return;let o=a===6,s=i===1||i===3||i===6,c=o?84:s?1:39,l=o?60:s?37:42,u=256-2*c,d=o?62:s?145:i===4?132:184,f=i===2||i===4?`#705646`:`#969996`,p=o||!s?2:3,m=(u-6)/p,h=!o&&r()<(s?.105:.065),g=Math.floor(r()*7),_=e.createLinearGradient(0,l,0,l+d);_.addColorStop(0,`#39474e`),_.addColorStop(.42,h?s?`#9fa9a9`:`#af8966`:`#6a7b7e`),_.addColorStop(.46,h?`#907651`:`#5a6769`),_.addColorStop(1,h?`#66513b`:`#232b2f`),Io(e,`#33251c36`,c-1,l+d+2,u+2,10),Io(e,`#322820`,c-1,l-1,u+2,d+4),Io(e,f,c+1,l+1,u-2,d),Io(e,`#161919`,c+2,l+2,u-4,d-4);for(let i=0;i<p;i++){let a=c+5+m*i,u=m-4;if(Io(e,_,a,l+4,u,d-9),Io(t,`#ff3474`,a,l+4,u,d-9),h&&Io(n,s?`#545b5e`:`#815026`,a,l+4,u,d-9),g<4&&!o){let t=(g===0?r()*.75:.9)*(d-9);if(Io(e,h?`#ebd9b67d`:`#b7b3ac78`,a,l+4,u,t),s)for(let n=0;n<t;n+=3)Io(e,`#181b184d`,a,l+4+n,u,.85);else for(let n=0;n<u;n+=5)Io(e,r()<.42?`#151c1942`:`#eee8e22e`,a+n,l+4,r()*4,t)}for(let t=0;t<u;t+=14){let n=(.14+r()*.28)*(d-9);Io(e,`#16212444`,a+t,l+d-5-n,Math.min(14,u-t),n)}h&&s&&Io(n,`#fff5de`,a+4,l+17,u-8,3),Io(e,f,a-4,l+3,3,d-6),Io(e,`#d4d2c6`,a-3,l+3,1,d-6),Io(e,`#1118176c`,a,l+3,2,d-7)}if(!o&&i!==3){let t=l+d*(s?.22:.63);Io(e,`#1b1c1d`,c,t,u,4),Io(e,f,c,t,u,2.7)}if(a===5&&!s){Io(e,`#665f58`,c+3,l+3,u-6,d-6);for(let t=4;t<d-3;t+=5)Io(e,`#c3b9a8`,c+3,l+t,u-6,3);Io(t,`#ffae32`,c+3,l+3,u-6,d-6),Io(n,`#000000`,c+3,l+3,u-6,d-6)}Io(e,`#1016166e`,c+3,l+2,u-6,6),Io(e,`#cecfc7`,c-2,l+d-1,u+4,2);for(let t of[c,c+u-4]){let n=e.createLinearGradient(0,l+d+3,0,256);n.addColorStop(0,`#291f1588`),n.addColorStop(1,`#291f1500`),Io(e,n,t,l+d+3,4,256-l-d)}}function zo(e,t){return Array.from({length:e*t},(n,r)=>{let i=new v,a=i.attributes.uv;for(let n=0;n<4;n++)a.setXY(n,(r%e+.006+.988*a.getX(n))/e,1-(Math.floor(r/e)+.006+.988*(1-a.getY(n)))/t);return i})}function Bo(e,t,n){let r=zo(t,n);return(t,n,i,a,o,s,c,l=0)=>{let u=new F(r[n],e);u.scale.set(s,c,1),u.position.set(i,a,o),u.rotation.y=l,t.add(u)}}function Vo(e){let t=Po(2048,2048),n=Po(1024,1024),r=Po(1024,1024);Io(n,`#ffdf08`,0,0,1024,1024),Io(r,`#000000`,0,0,1024,1024),n.scale(.5,.5),r.scale(.5,.5);for(let i=0;i<No.length;i++)for(let a=0;a<8;a++){for(let e of[t,n,r])e.save(),e.translate(a*256,i*256),e.beginPath(),e.rect(0,0,256,256),e.clip();Lo(t,e,i),Ro(t,n,r,e,i,a);for(let e of[t,n,r])e.restore()}let i=Fo(n,!1);return Bo(new T({map:Fo(t),roughnessMap:i,metalnessMap:i,metalness:1,emissive:0xffffff,emissiveMap:Fo(r),emissiveIntensity:.86}),8,8)}var Ho=[[`白 庭 舎`,`暮らしの設計室`,`二階`,`#345658`,`#f7ecd4`],[`芽吹書房`,`本と小さな出版`,`書店`,`#c0caa6`,`#203e37`],[`花葉薬房`,`調剤と日用品`,`南口`,`#f7f0d9`,`#545f40`],[`木立歯科`,`小児歯科・予防`,`三階`,`#ebf1ec`,`#2d5167`],[`雨粒写真`,`現像とプリント`,`写真室`,`#823d29`,`#fff3cc`],[`雨音珈琲`,`A M A O T O`,`自家焙煎`,`#603c2c`,`#fae9ce`],[`輪の眼鏡`,`眼鏡と修理`,`二階`,`#f3eee0`,`#264441`],[`器 と 布`,`U T S U W A`,`生活道具`,`#b54f35`,`#fff6da`],[`花 と 葉`,`枝ものと季節の花`,`花店`,`#efe6c5`,`#364634`],[`丘の菓子`,`焼菓子と紅茶`,`菓子店`,`#46465f`,`#fff4d7`],[`路地と余白`,`G A L L E R Y`,`展示室`,`#ebca7b`,`#30332d`],[`なつの庭`,`園芸の道具と種`,`園芸店`,`#f1ede0`,`#405d45`]];function Uo(){let e=Po(2048,1536);Ho.forEach(([t,n,r,i,a],o)=>{if(e.save(),e.translate(o%2*1024,Math.floor(o/2)*256),Io(e,i,0,0,1024,256),e.textAlign=`center`,[2,3,6].includes(o)){if(o===6){e.strokeStyle=a,e.lineWidth=20;for(let t of[112,180])e.beginPath(),e.arc(t,125,61,0,2*Math.PI),e.stroke()}else Io(e,a,102,32,71,189),Io(e,a,42,91,191,71);e.fillStyle=a,e.font=`900 144px "Yu Gothic", Meiryo, sans-serif`,e.fillText(t,635,154,676),e.font=`bold 44px "Yu Gothic", Meiryo, sans-serif`,e.fillText(n+`    `+r,635,219,670)}else[5,7,8,10].includes(o)?(e.strokeStyle=a,e.lineWidth=3,e.strokeRect(17,15,990,226),e.fillStyle=a,e.font=`bold 137px "Yu Mincho", serif`,e.fillText(t,512,156,880),e.font=`38px "Yu Mincho", serif`,e.fillText(n+`    /    `+r,512,217,840)):(Io(e,a,741,36,251,165),e.fillStyle=a,e.font=`900 157px "Yu Gothic", Meiryo, sans-serif`,e.fillText(t,378,158,675),e.font=`bold 43px "Yu Gothic", Meiryo, sans-serif`,e.fillText(n,378,225,640),e.fillStyle=i,e.font=`bold 62px "Yu Gothic", Meiryo, sans-serif`,e.fillText(r,866,139,233));for(let t=0;t<1024;t+=256)Io(e,`#18121630`,t,0,2,256),Io(e,`#ffffff42`,t+2,0,2,256);let s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,`#25100045`),s.addColorStop(.09,`#25100000`),s.addColorStop(.84,`#25100000`),s.addColorStop(1,`#2510001a`),Io(e,s,0,0,1024,256),e.restore()});let t=Fo(e);return Bo(new T({...Nn,map:t,roughness:.62,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.19}),2,6)}function Wo(){let e=Po(1536,512);Ho.forEach(([t,,n,r,i],a)=>{e.save(),e.translate(a*128,0),Io(e,r,0,0,128,512),Io(e,i,5,5,118,70),e.textAlign=`center`,e.fillStyle=r,e.font=`bold 30px "Yu Gothic", Meiryo, sans-serif`,e.fillText(n,64,51,109),e.fillStyle=i;let o=Array.from(t.replace(` `,``)),s=413/o.length;e.font=`bold ${Math.min(98,s)}px "Yu Gothic", Meiryo, sans-serif`,o.forEach((t,n)=>e.fillText(t,64,77+(n+.86)*s)),e.restore()});let t=Fo(e);return Bo(new T({...Nn,map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.42}),12,1)}function Go(e){return{facade:Vo(e),sign:Uo(),projectingSign:Wo()}}var Ko=q(7435380,.54,.54),qo=q(0xc8c6ba,.77),Jo=q(2962740),Yo=q(7966612,.2,.29).clone();Yo.transparent=!0,Yo.depthWrite=!1,Yo.opacity=.47;function Xo(e,t,n,r,i,a,o,s){let c=Q(e,t,n,0),l=q(No[a],.86),u=r*(o?.89:.69),d=i*(o?.57:.64),f=s%7==1,p=s%5!=0,m=f?q(0xbc9967,.83,0,.44):q(o?7503229:5855056);for(let e of[-1,1])W(c,l,0,e*(d+i)/4,-.088,r,(i-d)/2,.176),W(c,l,e*(u+r)/4,0,-.088,(r-u)/2,d,.176),W(c,Ko,e*u/2,0,.006,.064,d,.084),W(c,Jo,e*u/2,0,-.76,.064,d,1.39),W(c,m,0,e*d/2,-.76,u,.064,1.41);if(W(c,m,0,0,-1.44,u+.03,d,.087),p){W(c,q(5588280),0,-d*.274,-.91,u*.84,.07,.63);for(let e=0;e<5;e++)W(c,e%2?Jo:qo,-u*.31+.119*e,-d*.17,-.89,.103,.33,.21);o&&W(c,Jo,u*.19,-.16,-.78,.55,.34,.055),(f||s%3==1)&&W(c,q(o?0xeff7ff:0xffdc9b,.6,0,1.65),0,d*.42,-.57,o?u*.66:.32,.08,.18)}if(o&&s%4==0)for(let e=0;e<13;e++)W(c,qo,0,d*.45-e*.097,-.11,u,.063,.063,.18);if(!o)for(let e=0;e<5+s%4;e++)W(c,s%2?qo:q(6319985),-u*.46+e*.092,0,-.14,.118,d,.05,0,e%2?.56:-.56);W(c,Ko,0,0,.008,.047,d,.066),W(c,Yo,0,0,-.036,u,d,.012)}var Zo=[`rack`,`fire`,`duct`,`dry`,`hood`,`dry`,`meter`,`duct`,`fire`,`rack`,`louvre`,`hood`,`meter`,`dry`,`rack`,`dry`,`tank`];function Qo(e,t,n,r,i,a,o,s){let c=n<9?`meter`:Zo[t]||[`dry`,`fire`,`meter`,`duct`,`rack`][t%5],l=Y(702+t),u=t%2==0?-1:1,d=Q(e,u*n/2,0,-r*.5,u*Math.PI/2);n<9&&(d.scale.z=.53);let f=q([7763822,5656131,0xe6dfcb,5465706][t%4]);for(let e of[0,1,2]){let t=r*.37-.147*e;K(d,e===0?Ko:qo,t,0,.15,t,i-.4*e,.15,e?.039:.077);for(let e=0;e<o;e++)W(d,Ko,t,.5+a*e,.1,.121,.049,.224)}W(d,f,-.22*r,1.18,.063,.93,2.36,.111),W(d,Ko,-.22*r+.33,1.12,.159,.036,.305,.1);let p=[`duct`,`hood`,`louvre`].includes(c);for(let t=1;t<o;t++){let i=a*t,o=r*.21;if(W(d,Ko,0,i-.15,.047,r,.043,.09),c===`fire`){let e=t%2?-1:1;W(d,f,2.04*e,i,.811,1.43,.131,1.43),W(d,Ko,2*e,i+1,.033,.89,2,.068);for(let t=0;t<16;t++){let n=(t+.5)/16;W(d,Ko,e*(n-.5)*4.1,i-a+a*n,.73,.264,.064,1.03)}for(let t of[1,-1])K(d,f,-e*2.05,i-a+1,.75+t*.53,e*2.05,i+1,.75+t*.53,.048);for(let t=0;t<6;t++)W(d,f,e*(t*.8-2),i-.5*a+.5+t*a/5,1.29,.041,1.04,.041)}else{if(p){W(d,Ko,-.16*r,i+.93,.271,.62,2.27,.42);for(let e=0;e<9;e++)W(d,Jo,-.16*r,i+.33+e*.149,.5,.52,.062,.1,-.33)}W(d,Ko,o,i+.21,.367,1.27,.091,.721),W(d,qo,o,i+.581,.326,.97,.643,.54),W(d,s,o,i+.58,.603,.956,.621,.02);for(let e of[-1,1])K(d,f,o+e*.413,i-.31,.04,o+e*.413,i+.21,.657,.039);if(K(d,qo,o+.477,i+.42,.364,r*.36,i+.67,.148,.054),W(d,f,o-.82,i+.81,.183,.412,.53,.31),K(d,Ko,o-.79,i+.66,.19,o-.79,i-.11,.176,.03),c===`dry`){let t=Q(e,0,i,1.02);K(t,Ko,-n*.35,1.89,0,n*.36,1.89,0,.022);for(let e of[-.35,.36])K(t,Ko,n*e,1.89,0,n*e,a-.056,0,.023);if(l()>.38)for(let e=0;e<4;e++)W(t,e%3?qo:f,.43*e-.81,1.56,0,.39,.67,.027,.04*l())}}}for(let e=0;e<3;e++)W(d,e===0?Ko:qo,-.29*r+.441*e,.83,.15,.37,.451,.21),K(d,Ko,-.29*r+.441*e,.61,.13,-.29*r+.441*e,.04,.13,.036);if(p){let e=-r*.32;W(d,Ko,e,i*.54,.34,.56,i*1.07,.56);for(let t=0;t<i;t+=1.15)W(d,f,e,t,.34,.586,.047,.597);W(d,Jo,e,i*1.075+.14,.34,.71,.1,.71)}if(c===`meter`||c===`tank`){let t=Q(e,n*.26,i,-r*.4);for(let e of[-1,1])for(let n of[-1,1])W(t,Ko,e,.71,n,.125,1.32,.125);K(t,qo,0,1.36,0,0,3.32,0,1.28,16);for(let e of[1.38,2.23,3.31])K(t,Ko,0,e,0,0,e+.064,0,1.302,16)}if(c!==`dry`){for(let t=0;t<=12;t++)W(e,Ko,(t/12-.5)*n,i+.86,-r+.119,.046,1.45,.052);for(let t of[.71,1.58])W(e,Ko,0,i+t,-r+.119,n,.049,.052)}}var $o=q(9214362,.49,.55),es=q(5790551,.6,.38),ts=q(2369318),ns=q(0xa49f92,.85),rs=q(0xe6e2d6),is=q(8866091,.78),as=q(0xf6ac18),os=q(0xba2639),ss=q(7430491,.48,.7);function cs(e,t){let n=Q(e,t,0,wo(t));W(n,q(5592408),0,.15,0,5.12,.37,21);for(let e of[-1,1]){let t=Q(n,e*2.5,.28,e*4.92,e===1?0:Math.PI);W(t,ts,0,1.75,0,.13,3.5,.14);for(let e=0;e<8;e++)W(t,as,0,.2+e*.43,0,.142,.22,.15);for(let e of[-1,1])W(t,as,0,3.28,.09,1.27,.14,.067,0,0,e*.76),W(t,ts,.29*e,2.65,0,.45,.43,.22),K(t,q(7739410),.29*e,2.65,.09,.29*e,2.65,.17,.156,10);W(t,as,.14,.5,-.36,.4,.97,.4);for(let e=0;e<12;e++)W(t,e%2?as:ts,-.215*e,.88+e*.338,-.36,.055,.41,.061,0,0,.568);for(let t=0;t<5;t++)W(n,rs,t*.96-1.92,.34,6.01*e,.83,.015,.23)}}function ls(e){let t=Q(e,-68,0,0);W(t,es,0,5.97,0,3.26,.36,14.73);for(let e of[-1,1]){W(t,rs,e*1.57,6.65,0,.131,1.15,14.73),W(t,es,e*1.58,7.2,0,.19,.12,14.73);for(let n=-6;n<=6;n++)W(t,$o,e*1.57,7.66,n*1.17,.083,1.09,.075);W(t,q(7501942,.75,.33),e*.9,8.27,0,1.89,.09,15.07,0,0,-e*.155);for(let n=-16;n<=16;n++)W(t,es,e*.9,8.322,n*.46,1.91,.039,.044,0,0,-e*.155);for(let n of[-1.46,1.46])W(t,es,n,3.65,7.12*e,.196,4.77,.22);for(let n=0;n<27;n++)W(t,ns,1.72+.28*n,6.01-.173*n,5.81*e,.284,.256,1.96);for(let n of[-1,1]){let r=5.81*e+n*.99;W(t,rs,5.35,4.18,r,8.92,1.29,.116,0,0,-.553),K(t,es,1.52,7.21,r,9.31,2.39,r,.052);for(let e=0;e<5;e++)W(t,es,2+e*1.68,6.41-e*1.036,r,.092,2.79,.074)}W(t,q(6777965,.84,.27),5.36,5.88,5.81*e,9.17,.127,2.41,0,0,-.553)}}function us(e,t){let n=Math.cos(bo),r=Math.sin(bo),i=To(e,t*5.56),a=2.06,o=2.2;return _n.some(e=>{let t=(e.x1+e.x0)/2-i.x,s=(e.z1+e.z0)/2-i.z,c=(e.x1-e.x0)/2,l=(e.z1-e.z0)/2;return Math.abs(t)<c+a*n+o*r&&Math.abs(s)<l+a*r+o*n&&Math.abs(t*n-s*r)<a+n*c+r*l&&Math.abs(t*r+s*n)<o+r*c+n*l})}function ds(e,t){let n=Y(126+t),r=[0,1,2,3].map(e=>{let r=J(768,768,r=>{r.fillStyle=[`#888985`,`#777c7b`,`#95968e`,`#8b8d85`][e],r.fillRect(0,0,768,768);for(let e=0;e<16;e++){let i=48*e;for(let[e,t]of[[0,`#30353270`],[5,`#e9ebce3b`],[11,`#413d3452`]])r.fillStyle=t,r.fillRect(i+e,0,6,768);for(let e=0;e<13;e++){let a=n()*47+i,o=t<0?0:768,s=r.createLinearGradient(a,o,a,o-t*(84+n()*658));s.addColorStop(0,e%5==0?`#67442499`:`#2e32283b`),s.addColorStop(1,`#23252000`),r.fillStyle=s,r.fillRect(a,0,n()*5+1,768)}}for(let e=0;e<8500;e++)r.fillStyle=e%3?`#1f251622`:`#eed7bc30`,r.fillRect(n()*768,n()*768,2,2)});return r.roughness=.74,r.metalness=.23,r}),i=J(640,160,e=>{X(e,`#eeefeb`,0,0,640,160),X(e,`#ef851c`,0,117,640,20),Z(e,`自由が丘`,320,51,67),Z(e,`Jiyūgaoka     OM 10`,320,98,26)});W(e,ns,-32,.763,t*5.55,140,1.32,3.91);for(let n=0;n<140;n++)W(e,as,n-101.5,1.43,t*4.23,.995,.024,.288);for(let n=0;n<28;n++){let r=-99.5+n*5;W(e,rs,r,1.99,3.79*t,2.77,1.13,.22),W(e,os,r,2.31,3.79*t,2.79,.112,.237),W(e,es,r,2.59,3.79*t,2.83,.075,.25);for(let n of[1.63,2.38])W(e,$o,r+2.5,n,3.79*t,2.23,.11,.076);W(e,ts,r+2.5,2,3.79*t,.061,.83,.074)}for(let n of[-101.92,37.92]){for(let r=0;r<=14;r++)W(e,es,n,2.04,t*(3.65+r*.26),.044,1.28,.048);W(e,$o,n,2.68,5.53*t,.065,.068,3.93)}let a=Q(e,0,4.91,t*5.56);a.rotation.x=.067*t;for(let o=0;o<31;o++){let s=36-o*4;if(s===-68||s===-64||s===-60)continue;let c=r[Math.floor(n()*4)],l=Array.from({length:5},()=>[.4+n()*2,Math.floor(n()*15)*.25,n()*.064+.013]);if(us(s,t)){for(let n of[-1,1])if(!us(s+n*4,t)){let r=s+n*2,i=r+n*.32;W(a,$o,r,.016,0,.081,.17,4.16),W(a,es,i,-.32,0,.131,.229,3.99),W(e,rs,i,2.92,t*6.74,.164,3.08,.19),K(e,es,i,3.7,t*6.74,i,4.55,t*4.68,.052);let o=i+n*.14;K(e,$o,o,4.79,t*7.6,o,4.48,t*6.74,.056),K(e,$o,o,4.48,t*6.74,o,1.42,t*6.74,.056)}}else{W(a,c,s,0,0,3.995,.096,4.05);for(let e=-8;e<8;e+=4){let t=s+.25*e;if(W(a,es,t,.058,0,.048,.025,4.045),e%2==0&&s<0)for(let e of[-1,1])W(a,es,t,.083,e*1.72,.075,.022,.074)}W(a,es,s,.032,t*2.04,4,.169,.139),W(a,$o,s,-.084,-t*2,4,.228,.104);for(let e of[-1,1])W(a,es,s,-.164,1.41*e,4,.211,.086);if(W(a,es,s,-.32,0,.131,.229,3.98),W(e,rs,s,2.916,t*6.74,.175,3.08,.194),K(e,es,s,3.72,t*6.74,s,4.55,t*4.68,.055),o%3==0){let n=6.74*t;K(e,$o,s+.16,4.79,7.61*t,s+.16,4.48,n,.061),K(e,$o,s+.16,4.48,n,s+.16,1.37,n,.061),W(a,es,s,.15,t*1.51,4,.055,.063),W(a,$o,s,.196,t*1.32,1.45,.125,.24)}for(let[e,[n,r,i]]of l.entries())W(a,e===0&&o%4==0?is:q(7829354,.91),s-1.95+r,.051,t*(1.98-n*.5),i,.005,n);if(o%8==4&&W(a,$o,s+.44,.103,.19,1.02,.025,2.23),o%6==4){let n=Q(e,s,3.09,6.59*t,t===1?Math.PI:0);W(n,es,0,0,0,2.25,.62,.091),dr(n,i,0,0,.052,2.19,.55)}if(o%9==1){K(e,es,s,5,7.19*t,s,6.56,7.19*t,.024);for(let n=0;n<4;n++)K(e,$o,s-.32,6.28,7.19*t+n*.081,s+.32,6.28,7.19*t+n*.081,.014)}}}}function fs(e){let t=Q(e,0,-7.5,xo(0),bo);t.name=`OM10-ground`;let n=Y(803),r=Vn(`concrete_floor_worn_001`,6381145,.98,.47);for(let e of[-1,1])ds(t,e);ls(t);for(let e of[-108,44])cs(t,e);let i=e=>Oo(To(e).z)+7.5;for(let e=-320;e<192;e+=4){let a=e+2,o=(wo(e)+wo(e+4))/2,s=Q(t,a,(i(e)+i(e+4))*.5,o,-Math.atan((wo(e+4)-wo(e))/4)),c=Math.hypot(4,wo(e+4)-wo(e));s.rotation.order=`YXZ`,s.rotation.z=Math.atan((i(e+4)-i(e))/c);let l=a>-102&&a<38,u=Math.abs(a+108)<4||Math.abs(a-44)<4;W(s,r,0,-.054,0,c+.04,.461,7.28);for(let r of[-1,1]){for(let e=0;e<6;e++)W(s,es,((e+.5)/6-.5)*c,.218,1.98*r,.207,.104,2.47);for(let e of[-1,1])W(s,ss,0,.31,1.98*r+.5335*e,c+.046,.122,.094),a>-148&&a<55&&W(s,$o,0,.379,1.98*r+.5335*e,c+.046,.023,.073);for(let e of[4.78,5.34])K(s,ts,-c/2,e,1.98*r,c/2,e,1.98*r,.022,5);if(K(s,es,0,4.78,r*1.98,0,5.34,r*1.98,.014,4),u)continue;let d=(l?7.67:4.21)*r;W(s,ns,0,.21,d,c+.041,.69,.192),W(s,es,0,1.03,d,.084,1.52,.079);for(let e of[.85,1.71])W(s,es,0,e,d,c+.01,.04,.05);if(!l){for(let e=0;e<7;e++)W(s,q(e%2?7501879:6779958),n()*3.8-1.9,.19,d*.89,.063,.15+.36*n(),.042,.49*n(),0,n()-.5);e%24==0&&(W(s,rs,1,.805,d*.88,.847,1.21,.52),W(s,$o,1,1.441,d*.88,.912,.071,.58))}if(e%20==0&&Math.abs(a+68)>7&&Math.abs(a)>21&&(K(s,es,0,0,d,0,6.08,d,.102),W(s,es,0,5.85,d*.5,.13,.14,Math.abs(d)+.2),K(s,es,0,5.81,r*1.98,0,5.36,r*1.98,.045,6),!l)){K(s,ns,0,0,r*5.94,0,8.99,r*5.94,.132);for(let e of[7,8.22,8.53])K(t,ts,a,i(a)+e,o+r*5.94,a+20,i(a+20)+e,wo(a+20)+r*5.94,.022,4)}}}for(let e of[-117,52]){let n=e<0?3.56:-3.56;K(t,$o,e,0,n,e,4.1,n,.087),W(t,ts,e,3.92,n,.29,1.18,.47);for(let r of[3.61,3.92,4.23])K(t,r===3.61?os:es,e-.21,r,n,e+.21,r,n,.119,9)}}function ps(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=[`#72833a`,`#51672d`,`#44572a`,`#687e38`,`#8e9241`,`#39472b`];function i(t,a,o,s,c){let l=t+Math.sin(s)*o,u=a-Math.cos(s)*o;if(n.beginPath(),n.strokeStyle=`#423927`,n.lineWidth=c*1.3,n.moveTo(t,a),n.lineTo(l,u),n.stroke(),c>1)for(let t of[-1,0,1])i(l,u,o*.64,s+(t+e()-.5)*.7,c-1);else for(let t=0;t<83;t++){let t=Math.sqrt(e())*62,i=e()*Math.PI*2;n.fillStyle=r[Math.floor(e()*r.length)],n.beginPath(),n.ellipse(l+t*Math.sin(i),u+t*Math.cos(i),1+e()*4,4+e()*8,e()*Math.PI,0,Math.PI*2),n.fill()}}for(let e of[-1,0,1])i(256,443,118,e*.55,4);let a=Fo(n),o=new T({map:a,alphaTest:.48,roughness:.82,side:2});return o.userData={organic:!0,finish:`crown`},o}function ms(e,t){let n=q(4536106,.82),r=ps(t),i=new v;return(a,o,s,c)=>{K(e,n,a,o,s,a,o+.81*c,s,.18,7);for(let l=0;l<12;l++){let u=2.4*l,d=(1-l/15)*c*(.175+.107*t()),f=a+d*Math.cos(u),p=s+d*Math.sin(u),m=o+c*(.5+.032*l);K(e,n,a,m-.17*c,s,f,m,p,.069,5);for(let n=0;n<5;n++){let a=new F(i,r),o=(.19+t()*.23)*c;a.position.set(f,m+.074*c,p),a.rotation.set(t()*1.6-.8,n*.79+u,t()*2-1),a.scale.set(o,o,1),e.add(a)}}}}function hs(e,t,n){let r=q(9801601,.89),i=q(0xc1c2af,.4),a=q(7763829,.45,.45),o=q(2237477,.55),s=q(8685704,.56,.5),c=[.1,-.1],l=[[-1.24,.19,.014],[.12,.19,.013],[1.24,.19,.014],[-.82,-2.49,.035],[-.54,-2.5,.019],[.92,-2.53,.025],[.52,-3.58,.029],[.32,-4.18,.031],[.48,-4.46,.017]],u;for(let d=-108;d<130;d+=22+n()*6){let f=5.4+n()*1.7;if(Math.abs(Eo(t,d))<9)continue;let p=Math.abs(d)<82;K(e,r,t,-7.5,d,t,f+.4,d,.148,9),W(e,a,t,f,d+.16,2.84,.12,.09),W(e,a,t,f-2.69,d+.17,2.17,.1,.1),W(e,a,t+.29,f-4.18,d+.19,1.15,.1,.09);for(let r of[-1,1]){if(K(e,a,t,f-1,d+.16,t+r*1.16,f,d+.16,.035,5),!p||n()<.27)continue;let c=t+r*.63;K(e,s,c,f-2.61,d,c,f-1.54,d,.36,10),K(e,a,c,f-1.55,d,c,f-1.45,d,.39,10);for(let t of[-1,1]){let n=t*.16;K(e,i,c+n,f-1.5,d,c+n,f-1.27,d,.061,6),K(e,o,c+n,f-1.27,d,c+n*2,f,d+.16,.017,5)}}if(p){W(e,s,t,f-3.48,d+.27,.57,.53,.29);for(let n=0;n<13;n++)W(e,a,t+c[n%2]*2,f-5.2+.36*n,d,.29,.033,.034);for(let n=0;n<8;n++)K(e,a,t,f-n*.76,d,t,f-n*.76+.07,d,.17)}for(let[r,a,s]of l){let c=t+r;if(a>-3&&K(e,i,c,f+a-.23,d+.16,c,f+a,d+.16,.062),!u)continue;let l=.28+s*11+n()*.18,m=p?7:4,h=e=>u.h+(f-u.h)*e+a-l*4*e*(1-e),g=d-u.z;for(let t=0;t<m;t++){let n=t/m,r=(t+1)/m;K(e,o,c,h(n),u.z+n*g+.16,c,h(r),u.z+r*g+.16,s,4)}}u={z:d,h:f}}}function gs(e,t){let n=Vn(`concrete_floor_worn_001`,0xa6a3a0,.84,.4),r=q(6513502,.55,.32),i=q(4670269,.88),a=q(0xaca9a1,.82),o=J(256,128,e=>{e.fillStyle=`#d7d4c0`,e.fillRect(0,0,256,128),e.fillStyle=`#292624`,e.font=`800 101px sans-serif`,e.fillText(`1 5`,81,96),e.fillRect(14,22,17,81),e.fillRect(41,22,11,81)}),s=Math.sign(t),c=t-s*.18;W(e,n,t-s*.28,-1.965,0,.39,.57,212);for(let l=-103.5;l<105;l+=3){let u=Math.abs(l-xo(t))<10,d=u?-.87:0;if(W(e,n,t,-1.13+d*.5,l,.3,2.24+d,2.983),W(e,a,t,d,l,.346,.099,2.985),u){for(let n of[.01,-.42])K(e,r,t,n,l-1.5,t,n,l+1.5,.034);for(let n of[-1,0,1])K(e,r,t,-.88,l+n,t,.08,l+n,.029)}if(!(Math.abs(l)>84)){for(let t of[-.8,-.98])K(e,i,c,t,l-1.5,c,t,l+1.5,.04);W(e,r,t-s*.22,-.88,l,.09,.42,.088),(l-1.5)%24==0&&(W(e,r,t-s*.2,-.49,l,.09,.38,.55),W(e,o,t-s*.252,-.49,l,.51,.31,.01,0,-s*Math.PI/2))}}}function _s(e,t){let n=Vn(`asphalt_02`,9144452,.86,.4),r=q(0xb7b4ae,.81),i=q(0xd8d5c3,.8),a=q(0x9c9e9d,.45,.52),o=q(0xffecd5,.47,0,1.21);fs(e);let s=ms(e,t);for(let[e,t,n]of[[-32,9.3,6.8],[-45,-9,7.3],[-53,9,7.6],[-74,8.7,5.6],[-100,-9,8],[-128,7.3,9.3],[-157,-7,8.7]]){let{x:r,z:i}=To(e,t);s(r,Oo(i),i,n)}for(let e of[-24,-29,-39,-42,-47,-53,-65,-72,-78,-87,-96,-115,-119,-133,-151,-156,-178,-189]){let{x:n,z:r}=To(e,-9.1);s(n,Oo(r),r,4.1+t()*3.1)}for(let e of[-30,-24,-18,-12,29,36,42,48])s(e,-7.44,-49+t()*3,9+t()*2.8);Hn(e,n,0,0,516,182,5,-7.5);for(let t of[-1,1]){for(let r=91;r<471;r+=2)W(e,n,0,Oo(t*(r+1))-.52,t*(r+1),516,1,2.01);for(let n=-99;n<=100;n+=12){let i=+(t===1);if(!(Math.abs(n-xo(t*8+8))<20||gn[i].some(e=>n>e-1.4&&n<e+9.4))){for(let i of[-6,0,6])W(e,r,8+t*8+i,-4.66,n,1.24,5.56,1.84);W(e,r,8+t*8,-2.37,n,15.8,.79,2.38)}}}W(e,r,50,-7.39,4,8,.22,11);for(let e of[1,4,7])s(50,-7.29,e,6.8);for(let t=0;t<33;t++){let n=t*2*Math.PI/33;W(e,i,50+8*Math.sin(n),-7.47,4+9*Math.cos(n),1.13,.017,.112,0,n)}for(let t=0;t<8;t++)W(e,i,36+1.05*t,-7.45,6,.57,.034,4.51);for(let n of[1,-1]){let c=n===1?24.42:-8.36,l=c+n*4.8;gs(e,c),hs(e,c+n*2,t);for(let t of[-1,1])W(e,r,l+t*3.44,-7.443,0,1.44,.14,278),W(e,i,l+t*2.58,-7.485,0,.132,.02,278);for(let t of[-46,18,42])for(let n=-3;n<=3;n++)W(e,i,l+n*.7,-7.463,t,.37,.019,2.94);for(let r=-85;r<96;r+=16.5){let i=l+n*3.53;Math.abs(r+2.7-xo(i))<16||(K(e,a,i,-7.5,r,i,-.41,r,.081),K(e,a,i,-.53,r,i-n*1.46,-.04,r,.055),W(e,a,i-n*1.49,-.08,r,.74,.16,.37),W(e,o,i-n*1.49,-.17,r,.625,.068,.33),s(i,-7.36,r+5.4,6.61+t()*3.14))}}let c=q(4014400,.7,.34),l=q(8947579),u=q(8801592),d=Vn(`asphalt_02`,5789785,.94,.4);for(let[t,[n,i,o]]of[[-91,-34.6,3.1],[-76,-32.25,1.76],[-63.25,-33.4,2.95],[-43.75,-32,1.27],[-31.74,-34.5,2.03],[-12.75,-34.4,1.33],[12.12,-28.25,2.91],[60.73,-29,1.4],[73.25,-32,1.26],[87.74,-35.9,3.1],[108,-36.65,2.68]].entries()){let f=Oo(n),p=o/2,m=-18-i,h=t%2?-1:1,g=(Oo(n+p)-Oo(n-p))/o;W(e,d,i+m/2,f-.019,n,m,.114,o,-Math.atan(g));for(let t of[-1,1]){let a=t*(p-.065),o=f+a*g;W(e,r,i+m/2,o+.059,n+a,m,.087,.129),W(e,c,i+m/2,o+.04,n+a-t*.151,m,.009,.075)}let _=h*(p-.094),v=f+_*g;W(e,l,i+2.4,v+.51,n+_,4.8,.94,.171),W(e,r,i+2.4,v+.994,n+_,4.87,.092,.21);for(let t=0;t<=4;t++)W(e,a,i+1.2*t,v+1.38,n+_,.041,.72,.045);for(let t of[1.22,1.73])W(e,a,i+2.4,v+t,n+_,4.85,.043,.05);if(o<2)continue;let y=n-h*(p-.43);W(e,u,i+1.55,f+.22+g*(y-n),y,2.21,.4,.66),s(i+1.55,f+.38,y,2.63+t%3*.47),W(e,l,i+5.84,v+.673,n+_-h*.25,1.08,1.24,.44),W(e,a,i+5.84,v+1.31,n+_-h*.25,1.16,.046,.53);for(let t=0;t<4;t++)W(e,c,i+6.386,v+.32+t*.068,n+_-h*.25,.021,.034,.28)}}var vs=Math.PI*.5;function ys(e,t){let n=document.createElement(`canvas`);n.width=768,n.height=1024;let r=n.getContext(`2d`);r.fillStyle=No[t],r.fillRect(0,0,n.width,n.height);let i=t===6?12:6,a=n.width/i,o=t===4?22:t===6?2:12;for(let n=0;n<12;n++){let s=Math.floor(n*1024/12);for(let t=0;t<i;t++){let n=t*a,i=44+e()*78;r.fillStyle=e()<.06?`#ce9e62`:`rgb(${i},${i+12},${i+17})`,r.fillRect(n+o,s+8,a-2*o,59),r.fillStyle=`#121f239b`,r.fillRect(n+o,s+8,a-2*o,6),r.fillStyle=`#ccccbe`,r.fillRect(n+a/2-2,s+8,3,59)}r.fillStyle=`#0b0d1055`,r.fillRect(0,s,768,t===4?20:5),r.fillStyle=`#f0efdb`,r.fillRect(0,s-5,768,4)}return new T({map:Fo(r),roughness:.48,metalness:.24})}function bs(){return J(240,164,e=>{e.fillStyle=`#bcbaaf`,e.fillRect(0,0,240,164),e.fillStyle=`#464742`,e.beginPath(),e.arc(86,82,76,0,Math.PI*2),e.fill(),e.strokeStyle=`#adaea3`,e.lineWidth=2;for(let t=8;t<80;t+=6)e.beginPath(),e.arc(86,82,t,0,2*Math.PI),e.stroke();e.fillStyle=`#727573`,e.fillRect(174,0,2,164),e.fillStyle=`#467793`,e.fillRect(190,20,40,8),e.fillStyle=`#efe6cf`,e.fillRect(190,34,40,22)})}async function xs(e){let t=Y(240614),n=(e,n)=>e+(n-e)*t(),r=e=>Math.floor(t()*e),{facade:i,sign:a,projectingSign:o}=Go(Y(322)),s=q(6908262,.48,.6),c=q(0xd2cfc0,.7,.21),l=q(4670013,.82),u=q(0xb8b8b0,.35,.67),d=q(9212304,.73,.15),f=q(4280411,.3,.42),p=q(5592920,.47,.47),m=No.map(e=>q(e,.85,.04)),h=q(0xe9e6d9),g=bs(),_=new M,v=[1,4,5,6].map(e=>ys(t,e));function y(e,t,n,r){let i=Math.min(6.1,t*.78),o=i*.25;for(let t of[-.43,0,.43]){let r=t*i;W(e,s,r,n+o*.5+.42,-.6,.095,o+.92,.11),K(e,s,r,n+o+.68,-.6,r,n,-2.4,.048,4),K(e,p,r,n+o+.79,-.56,r,n+o+1.14,.12,.032,5),W(e,l,r,n+o+1.07,.16,.44,.1,.18,-.35)}W(e,s,0,n+o*.5+.78,-.46,i+.09,o+.09,.2),a(e,r,0,n+o*.5+.78,-.349,i,o)}function b(e,r,i,a,o){let f=(t()<.5?1:-1)*r*.24;if(t()<.72){let l=n(1.85,2.65);if(W(e,m[o],f,a+l/2,-.62*i,r*.32,l,3.25),W(e,d,f,a+l,-.62*i,r*.32+.22,.12,3.46),W(e,s,f,a+.93,-.62*i+1.67,.88,1.86,.09),t()<.44){let t=a+l,n=-.62*i,r=.2;for(let i of[.25,1.05,1.85])K(e,c,f,t+r,n,f,t+i,n,.93,12),r=i+.08,K(e,u,f,t+i,n,f,t+r,n,.97,12);K(e,c,f,t+r,n,f,t+2,n,.93,12)}}if(t()<.65){K(e,s,-f,a,-i*.53,-f,a+2.8,-i*.53,.04);for(let t of[a+1.9,a+2.5]){let n=-.53*i;K(e,s,-f-.81,t,n,-f+.59,t,n,.026,4);for(let r=0;r<6;r++)K(e,s,-f-.75+r*.24,t,n-.43,-f-.75+r*.24,t,n+.43,.014,4)}}for(let t=0;t<3;t++)W(e,d,-f,a+.44,-1.6-1.15*t,1.5,.9,.88),W(e,l,-f,a+.9,-1.6-1.15*t,1.32,.06,.71)}function x(e,i,a,o,s,l){let d=1.155;W(e,m[l],0,o+.05,d/2,i,.21,d),W(e,l===0||l===2?f:m[l],0,o+.68,1.105,i,.84,.115),W(e,u,0,o+1.24,1.1,i+.06,.06,.07);for(let d=0;d<=a;d++){let h=(d/a-.5)*i;if(W(e,p,h,o+.72,1.165,.06,1.09,.059),d===0||d===a?W(e,m[l],h,o+s/2,.54,.15,s,1.14):W(e,c,h,o+s*.4,.56,.04,s*.77,.95),!(d===a||t()>.26)){W(e,u,h+1.2,o+1.79,.74,1.82,.05,.05);for(let t=0;t<3;t++)W(e,[c,f,m[7]][r(3)],h+.67+.53*t,o+1.44,.77,.45,.74,.055,n(-.15,.15))}}}let S=0;function C([l,f,p,_,v,C,w,T,E=0],O,ee=-1){let k=Math.sign(l-8),A=new D;e.add(A),A.name=`block:`+(T||w),A.position.set(l,Oo(f),f),ee>=0&&(A.userData.infill=!0),A.rotation.y=-k*vs+E;let te=w!==`flats`,j=w===`site`,ne=T===`フレル・ウィズ自由が丘`?22:0,M=ne?ne/v:te?n(3.2,3.48):n(2.84,3.14),N=v*M,re=Math.max(2,Math.round(p/n(2.45,3.46))),ie=Math.round(_/3.43),P=!te,ae=w===`retail`&&!T,oe=O&&l<0&&l>-126&&p<40,se=ee>=0?ko.length+ee:oe?ko.findIndex(e=>e[0]===l&&e[1]===f):-1;if(i(A,C*8+7,0,N/2,-_,p,N,Math.PI),ee>=0&&Math.abs(f)+p/2>91&&W(A,d,0,-.23,-_/2,p,.46,_),W(A,d,0,N+.045,-.5*_,p+.45,.21,_+.38),O){if(W(A,m[C],0,N+.33,.02,p+.1,.54,.17),W(A,s,0,N+.59,.02,p+.17,.079,.22),t()<.91&&b(A,p,_,N,C),K(A,s,-.48*p,.14,.11,-.48*p,N+.37,.11,.078),K(A,u,.478*p,.14,.1,.478*p,N+.4,.1,.05),te)for(let e=0;e<=re;e++){let t=p*(e/re-.5);W(A,C===6?u:m[C],t,N/2,.094,.153,N+.12,.32)}}else W(A,d,.21*p,N+.98,-.61*_,.37*p,1.96,4);for(let e=0;e<v;e++){let n=M*e,a=n+M/2;for(let o=0;o<re;o++){let s=p*((o+.5)/re-.5),l=!te&&t()<.12?5:r(5);if(oe&&e>0&&e<5&&Math.abs(s)<p*.46&&((o+se)%3==1||e===2&&o===0)?Xo(A,s,a,p/re,M,C,te,se*7+o*2+e):i(A,C*8+l,s,a,0,p/re,M),oe&&!P&&e>0&&o===re-1&&C%2==0){let e=s+p/re*.2;W(A,c,e,n+.39,.21,.83,.58,.41),W(A,g,e,n+.39,.421,.78,.54,.02),K(A,c,e+.4,n+.36,.22,e+.62,n+1.55,.08,.047)}}for(let e of[-1,1])for(let t=0;t<ie;t++){let n=te||t===0?r(5):t%2==0?6:7;i(A,C*8+n,e*p/2,a,-_*(t+.5)/ie,_/ie,M,e*vs)}O&&(P&&e>0?x(A,p,re,n,M,C):(W(A,C===4?m[4]:d,0,n+.17,.12,p+.2,.25,.31),W(A,u,0,n+M-.38,.11,p+.12,.08,.28)))}if(oe&&Qo(A,se,p,_,N,M,v,g),O){for(let e=0;e<re;e++){let t=p*((e+.5)/re-.5);for(let n=1;n<Math.min(v,6);n++){let r=(n+.5)*M;for(let e of[-1,1])W(A,u,t+e*p/re*.37,r,.06,.052,M*.62,.14);if(W(A,s,t,r-M*.31,.093,p/re*.76,.092,.239),te&&e%3==1)for(let e=0;e<6;e++)W(A,c,t,r+.77-.09*e,.075,p/re*.71,.042,.073,.26)}}if(w===`school`||j||C===4)for(let e=0;e<v-1;e++){let t=e%2?-1:1,n=p*.41;W(A,d,n,e*M,1.41,2.05,.15,2.89);for(let r=0;r<14;r++)W(A,s,n+r*-.18,(e+(r+1)/14)*M,1.39+.52*t,.26,.086,1.01);K(A,s,n,1+e*M,1.39+1.04*t,n-2.52,1+(e+1)*M,1.39+1.04*t,.042),W(A,s,n+.67,(e+.5)*M,2.36,.112,M,.114)}if(j){for(let e=0;e<5;e++)W(A,m[0],0,M*(e+.12),1.15,p+.8,.83,2.41);for(let e=0;e<14;e++)W(A,c,p*(e/14-.46),1.48,2.71,p/14-.04,2.96,.13);for(let e=0;e<32;e++)W(A,s,p*(e/32-.48),N/2,.315,.116,N,.21)}if(T){let e=J(1536,224,e=>{X(e,w===`school`?`#faf8ed`:j?`#393735`:`#872431`,0,0,1536,224),Z(e,T,768,118,j?94:Math.min(145,Math.floor(1450/T.length)),w===`school`?`#a51e30`:`#f4eddb`)}),t=j?M*3.45:N-.83,n=Math.min(p*.82,j?17:11),r=j?2.39:.52;if(W(A,s,0,t,r,n+.19,n*.154,.25),dr(A,e,0,t,r+.138,n,n*.146),w===`school`)for(let[e,t]of[...T].entries())W(A,h,0,N-3-e*1.32,.37,1.38,1.33,.4),dr(A,J(192,192,e=>{X(e,`white`,0,0,192,192),Z(e,t,96,99,145,`#ac1731`)}),0,N-3-e*1.32,.582,1.25,1.25)}}if(O&&ae){let e=S++%12,n=q([7046247,9000258,0xe9deba,3692891][e%4],.77),r=p*.78;W(A,n,0,2.82,.77,r,.074,1.31,.29),W(A,n,0,2.55,1.39,r,.21,.038);for(let e of[-.47,.47])K(A,u,e*r,2.18,.06,e*r,2.61,1.36,.027);if(N<13&&t()<.27&&!(k>0&&f<-8&&f>-45)||k>0&&f>-20&&f<-12)y(A,p,N,e);else{let t=Math.min(p-.86,4.8),n=Math.min((3+e%2)*M,N-1.04);W(A,s,0,n,.46,t+.1,t*.25+.1,.28),a(A,e,0,n,.612,t,t*.25)}let i=(t()<.5?1:-1)*(p*.5-.23),c=Math.min(N-2.32,8.5+e%4*.41);for(let e of[-1.7,1.7])W(A,s,i,c+e,.23,.11,.1,.56);W(A,s,i,c,.82,.28,4.67,1.14);for(let t of[1,-1])o(A,e,i+t*.149,c,.82,1.08,4.52,t*vs)}}for(let e of ko)C(e,e[0]>-126);for(let t of[-1,1]){await qi();for(let e=-240;e<240;e+=18){let i=Math.abs(e)>162,a=Pa(e)+(t===1?i?32:59:i?-16:-48);t===1&&e>-30&&e<44||Math.abs(Eo(a,e))<30||t===-1&&e>=10&&e<30||C([a,t<0&&e===-168?e-3:e,n(9,16),11,i?2+r(3):3+r(4),r(8),`flats`],!1)}for(let i=0;i<5;i++)for(let a=-390;a<400;a+=23){let o=8+Pa(a)+t*((Math.abs(a)<170?95:Math.abs(a)>250?26:56)+i*28+n(0,5));if(Math.abs(Eo(o,a))<23)continue;let s=Math.abs(a)<128?n(11,29):n(7,15),c=new F(_,v[r(4)]),[l,u,f]=t<0?Mo[i+`/`+a]??[0,0]:[0,0],p=n(13,22),m=n(12,19),h=Oo(a+u);c.position.set(o+l,h+s/2-.5,a+u),c.scale.set(f??p,s+1,f??m),c.name=`skyline`,e.add(c),W(e,d,o+l+(f?1:2),h+s+.83,a+u+1,6,1.7,7)}}await qi(),_s(e,Y(2966));for(let[e,t]of jo.entries())C(t,!0,e)}var Ss=4,Cs=4160;function ws(e){Cs=Math.max(1024,Math.min(4160,e))}var Ts=new WeakMap,Es=1;function Ds(e){let t=[...e].sort((e,t)=>t.w*t.h-e.w*e.h||Math.max(t.w,t.h)-Math.max(e.w,e.h)),n=[],r=(e,t)=>{let n=[];for(let r of e)t.x>=r.x+r.w||t.x+t.w<=r.x||t.y>=r.y+r.h||t.y+t.h<=r.y?n.push(r):(t.x>r.x&&n.push({x:r.x,y:r.y,w:t.x-r.x,h:r.h}),t.x+t.w<r.x+r.w&&n.push({x:t.x+t.w,y:r.y,w:r.x+r.w-(t.x+t.w),h:r.h}),t.y>r.y&&n.push({x:r.x,y:r.y,w:r.w,h:t.y-r.y}),t.y+t.h<r.y+r.h&&n.push({x:r.x,y:t.y+t.h,w:r.w,h:r.y+r.h-(t.y+t.h)}));let r=[];for(let e=0;e<n.length;e++){let t=n[e],i=!1;for(let r=0;r<n.length;r++){if(e===r)continue;let a=n[r];if(t.x>=a.x&&t.y>=a.y&&t.x+t.w<=a.x+a.w&&t.y+t.h<=a.y+a.h){i=!0;break}}i||r.push(t)}return r};for(let e of t){let t=e.w+8,i=e.h+8,a=null,o=null,s=1/0,c=1/0;for(let e of n)for(let n of e.free)if(t<=n.w&&i<=n.h){let t=n.y+i;(t<s||t===s&&n.x<c)&&(s=t,c=n.x,a=e,o=n)}a||(a={free:[{x:0,y:0,w:Cs,h:Cs}],placements:[],maxX:0,maxY:0},n.push(a),o=a.free[0]);let l={x:o.x,y:o.y,w:t,h:i};a.placements.push({tex:e.tex,x:l.x+Ss,y:l.y+Ss,w:e.w,h:e.h}),l.x+t>a.maxX&&(a.maxX=l.x+t),l.y+i>a.maxY&&(a.maxY=l.y+i),a.free=r(a.free,l)}return n.map(e=>({placements:e.placements,width:Math.min(Cs,Math.max(16,Math.ceil(e.maxX/16)*16)),height:Math.min(Cs,Math.max(16,Math.ceil(e.maxY/16)*16))}))}function Os(e){let t=e.filter(e=>!Ts.has(e));if(!t.length)return;let n=Ds(t.map(e=>{let t=e.image;return{tex:e,w:t.width,h:t.height}}));for(let e of n){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`),r=new be(t);r.colorSpace=x,r.anisotropy=8;let i=Es++;for(let{tex:t,x:a,y:o,w:s,h:c}of e.placements){let l=t.image,u=Ss;n.drawImage(l,0,0,s,c,a,o,s,c),n.drawImage(l,0,0,s,1,a,o-u,s,u),n.drawImage(l,0,c-1,s,1,a,o+c,s,u),n.drawImage(l,0,0,1,c,a-u,o,u,c),n.drawImage(l,s-1,0,1,c,a+s,o,u,c),n.drawImage(l,0,0,1,1,a-u,o-u,u,u),n.drawImage(l,s-1,0,1,1,a+s,o-u,u,u),n.drawImage(l,0,c-1,1,1,a-u,o+c,u,u),n.drawImage(l,s-1,c-1,1,1,a+s,o+c,u,u),Ts.set(t,{atlas:r,id:i,x:a,y:o,w:s,h:c,aw:e.width,ah:e.height})}}}function ks(e){if(!(e instanceof T))return!1;let t=e.map;if(!(t instanceof be)||t.colorSpace!==`srgb`||!t.flipY)return!1;let n=t.image;return!(!n||n.width+8>Cs||n.height+8>Cs||e.normalMap||e.roughnessMap||e.aoMap||e.alphaMap||e.metalnessMap||e.transparent||e.alphaTest||e.vertexColors||e.userData.organic||e.emissiveMap&&(e.emissiveMap!==t||e.emissive.getHex()!==0xffffff)||!e.emissiveMap&&e.emissiveIntensity>0&&e.emissive.getHex()!==0)}function As(e){let t=e.attributes.uv;if(!t)return!1;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);if(n<-.001||n>1.001||r<-.001||r>1.001)return!1}return!0}async function js(e){let{meshes:t,material:n,tint:r,atlasSlots:i,emissiveAttr:a}=e,o=0,s=0;for(let{geometry:e}of t)o+=e.attributes.position.count,s+=e.index?.count??e.attributes.position.count;let c=new Float32Array(o*3),l=new Int16Array(o*3),u=r?new Uint8Array(o*2):new Float32Array(o*2),d=r?new Uint16Array(o*3):n.vertexColors?new Float32Array(o*3):null,f=a?new Float32Array(o):null,p=o>65535?new Uint32Array(s):new Uint16Array(s),m=new P,h=new Ee,g=0,_=0,v=1e5;for(let{geometry:e,matrixWorld:n,material:o}of t){g>=v&&(await qi(),v=g+1e5),e.attributes.normal||e.computeVertexNormals();let{position:t,normal:s,uv:y,color:b}=e.attributes,x=o,{color:S,roughness:C,metalness:w}=x,T=i?.get(x.map),E=Math.round(C*10),D=Math.round(w*10);h.getNormalMatrix(n);for(let e=0;e<t.count;e++){let i=(g+e)*3;if(m.fromBufferAttribute(t,e).applyMatrix4(n).toArray(c,i),m.fromBufferAttribute(s,e).applyNormalMatrix(h),l[i]=Math.round(m.x*32767),l[i+1]=Math.round(m.y*32767),l[i+2]=Math.round(m.z*32767),r)a?(u[(g+e)*2]=Math.round(C*255),u[(g+e)*2+1]=Math.round(w*255)):(u[(g+e)*2]=Math.round(E*25.5),u[(g+e)*2+1]=Math.round(D*25.5));else if(y&&T){let t=Math.max(0,Math.min(1,y.getX(e))),n=Math.max(0,Math.min(1,y.getY(e)));u[(g+e)*2]=(T.x+t*T.w)/T.aw,u[(g+e)*2+1]=(T.ah-T.y-T.h+n*T.h)/T.ah}else y&&(u[(g+e)*2]=y.getX(e),u[(g+e)*2+1]=y.getY(e));f&&(f[g+e]=x.emissiveIntensity),d&&(r?(d[i]=Math.round(S.r*65535),d[i+1]=Math.round(S.g*65535),d[i+2]=Math.round(S.b*65535)):b?m.fromBufferAttribute(b,e).toArray(d,i):d.fill(1,i,i+3))}let O=e.index?.count??t.count,ee=n.determinant()<0;for(let t=0;t<O;t+=3){p[_++]=g+(e.index?.getX(t)??t);let n=g+(e.index?.getX(t+1)??t+1),r=g+(e.index?.getX(t+2)??t+2);p[_++]=ee?r:n,p[_++]=ee?n:r}g+=t.count}let y=new De;return y.setIndex(new we(p,1)),y.setAttribute(`position`,new we(c,3)),y.setAttribute(`normal`,new we(l,3,!0)),y.setAttribute(`uv`,new we(u,2,r)),d&&y.setAttribute(`color`,new we(d,3,r)),f&&y.setAttribute(`emissiveGain`,new we(f,1)),new F(y,n)}async function Ms(e){let t=new Map,n=new D,r=[],i=new Set,a=new Set;e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof F))return;let t=e.material;if(e instanceof A||Array.isArray(t)){let t=e.clone(!1);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,n.add(t)}else if(r.push(e),ks(t)){let n=t.map;As(e.geometry)?i.add(n):a.add(n)}});for(let e of a)i.delete(e);Os([...i]);for(let e of r){let n=e.material,r=n instanceof T&&!n.map&&!n.emissiveIntensity&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic,a=ks(n)&&i.has(n.map)?Ts.get(n.map):void 0;if(a){let r=n,i=!!(r.emissiveMap&&r.emissiveIntensity>0),o=[`atlas`,a.id,r.userData.finish||``,r.side,r.polygonOffset,r.polygonOffsetUnits,r.roughness,r.metalness,r.color.getHex(),+!!i].join(`/`);if(!t.has(o)){let e=new T({map:a.atlas,color:r.color.clone(),roughness:r.roughness,metalness:r.metalness,side:r.side,polygonOffset:r.polygonOffset,polygonOffsetFactor:r.polygonOffsetFactor,polygonOffsetUnits:r.polygonOffsetUnits,emissiveMap:i?a.atlas:null,emissive:i?0xffffff:0,emissiveIntensity:+!!i});e.userData={...r.userData,atlasEmissive:i},t.set(o,{meshes:[],material:e,tint:!1,atlasSlots:new Map,emissiveAttr:i})}let s=t.get(o);s.atlasSlots.set(r.map,a),s.meshes.push(e);continue}if(n instanceof T&&!n.map&&n.emissiveIntensity>0&&n.emissive.getHex()===n.color.getHex()&&!n.emissiveMap&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic){let r=`paintEm/`+n.side;if(!t.has(r)){let e=new T({side:n.side,vertexColors:!0,emissive:0xffffff,emissiveIntensity:1});e.userData={finish:`paint`,paintEmissive:!0},t.set(r,{meshes:[],material:e,tint:!0,emissiveAttr:!0})}t.get(r).meshes.push(e);continue}let o=r?`paint/`+n.side:n.uuid;if(!t.has(o)){let e=r?new T({side:n.side,vertexColors:!0}):n;r&&(e.userData.finish=`paint`),t.set(o,{meshes:[],material:e,tint:r})}t.get(o).meshes.push(e)}await qi();let o=performance.now();for(let e of t.values())n.add(await js(e)),performance.now()-o>16&&(await qi(),o=performance.now());return n.traverse(e=>{e instanceof F&&(e.castShadow=!e.material.transparent,e.receiveShadow=!0,e.matrixAutoUpdate=!1)}),n}function Ns(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=Y(2618),r=(e,n,r,i,a,o)=>{t.lineWidth=a,t.strokeStyle=o,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(.62*e+.38*r,.38*n+.62*i,r,i),t.stroke()};function i(e){t.fillStyle=`#ebedc8`,t.beginPath(),t.moveTo(256,457);for(let n of[-1,1])t.moveTo(256,457),e?(t.bezierCurveTo(256+n*57,493,256+n*137,439,256+n*232,430),t.quadraticCurveTo(256+n*205,356,256+n*155,289),t.quadraticCurveTo(256+n*150,254,256+n*221,241),t.quadraticCurveTo(256+n*150,193,256+n*95,191),t.quadraticCurveTo(256+n*53,180,256,9)):t.bezierCurveTo(256+n*295,392,256+n*241,176,256,9),t.closePath();t.fill(),t.save(),t.clip();for(let n of[1,-1]){let i=t.createLinearGradient(256,0,256+n*226,0);i.addColorStop(0,`#232d2188`),i.addColorStop(.31,n===1?`#66755561`:`#52603c27`),i.addColorStop(1,`#78835112`),t.fillStyle=i,t.fillRect(256,0,n*247,512);for(let e=0;e<19;e++){let t=454-e*22,i=256+n*(50+Math.sin(e*.19)*192);r(256,t,i,t-114,1.77,`#f6edbb6e`);for(let e=1;e<7;e++){let a=256+(i-256)*e/7;r(a,t-114*e/7,a+n*41,t-114*e/7-14,.88,`#f4e9a957`)}}if(e)for(let[e,t]of[[219,429],[218,239],[145,282]])r(256,453,256+n*e,t,5,`#fafadfbb`)}for(let e=0;e<22e3;e++)t.fillStyle=n()<.56?`#1d311025`:`#fdfcb930`,t.fillRect(n()*512,n()*512,1+n()**5*8,2+n()**5*6);t.restore(),r(256,510,256,20,5,`#fffecc`),r(259,450,259,21,2,`#4a582964`)}i(!0),t.save(),t.translate(512,0),i(!1),t.restore(),t.save(),t.translate(0,512);for(let e=0;e<27;e++){let i=443-e*15.6,a=(.46+.54*Math.sin((e+1)/28*Math.PI))*(1-e/33)*234;for(let o of[-1,1]){t.save(),t.translate(256,i+n()*6),t.scale(o,1),t.rotate(-.32-e*.02);let s=a*(.84+n()*.22);for(let e=0;e<19;e++){let t=s*e/20,i=(1-e/23)*(.7+n()*.5);r(t,0,t+s*.09,-13*i,7*i,`#c9d5a3`),r(t,0,t+s*.09,12*i,6*i,`#acb483`)}r(0,0,s,0,2,`#e6e8ae`),t.restore()}}r(256,510,256,8,5,`#b4ab6d`),t.restore(),t.translate(512,512);for(let e=0;e<66;e++){let e=130+n()*252,r=17+n()**1.23*300,i=(e-256)*.64+n()*154-77,a=2+n()*6,o=t.createLinearGradient(0,r,0,510);o.addColorStop(0,n()<.22?`#fffac0`:`#e8f2cf`),o.addColorStop(.51,`#bec691`),o.addColorStop(1,`#393924`),t.fillStyle=o,t.beginPath(),t.moveTo(e,510),t.quadraticCurveTo(e+i*.18,r+44,e+i,r),t.quadraticCurveTo(e+i*.18+a,r+48,e+a,510),t.fill()}let a=new be(e);a.colorSpace=x,a.anisotropy=4;let o=new T({map:a,roughness:.8,vertexColors:!0,alphaTest:.34,side:2});return o.userData={organic:!0,sway:!0,finish:`groundcover`},o}var Ps=[[1,-93,-84],[-1,-82,-64],[1,-72,-59],[-1,-55,-49],[1,51,62],[-1,57,70],[1,69,78],[-1,82,94],[1,88,96],[1,-44,-32],[1,-25,-15],[1,-10.3,-4.7],[1,-1.4,2.52],[1,4.21,13.48],[1,19,24],[1,29,45],[-1,-39,-33],[-1,-30,-21],[-1,-6.1,2.19],[-1,7.66,11.64],[-1,14.7,17.1],[-1,23,36],[-1,42,50]];function Fs(e){return e?Ps.map(([e,t,n])=>[-e,-n,-t]):Ps}function Is(e){let t=Number(!!e.position.x),n=Y(823+t),r=Fs(t),i=(e,t)=>r.some(([n,r,i])=>n*e>0&&t>r&&t<i),a=q(5850163,.81,.41),o=q(2565152,.82,.07),s=q(9520678,.8,.32);for(let t of[...e.children]){if(!(t instanceof F))continue;let{x:r,y:a,z:o}=t.position;if(a<3.12||a>4.36||Math.abs(r)>4.24)continue;let s=t.scale;a>4.1&&t.geometry.type===`BoxGeometry`&&s.x>4.19&&s.y<.06&&(i(r,o)||n()<.19?t.visible=!1:n()<.31&&(t.rotation.x=(n()-.5)*.36,t.position.y+=.045));let c=Math.sign(r);if((Math.abs(r)>4.1||Math.abs(Math.abs(r)-2.24)<.001)&&s.z>90&&t.geometry.type===`BoxGeometry`){t.visible=!1;for(let n=-97;n<98;n+=2)i(r,n)||W(e,t.material,r,a,n,s.x,s.y,1.998)}if(Math.abs(r)>2.77&&Math.abs(r)<3.15&&a<3.76&&s.z<5&&s.y<3){let e=Math.floor(o/4)*4+2;(i(r,e)||Math.sin(e*19+c*63)>.35)&&(t.visible=!1)}a>3.94&&s.x>4&&s.z<.06&&i(r,o)&&n()<.89&&(t.visible=!1)}for(let[t,i,c]of r){let r=t*3.27,l=c-i;for(let r=0;r<5;r++){let o=i+.15+n()*.8,c=t*(.7+r*.72),l=.24+n()*.89,u=.36+n()*.89,d=l/Math.sin(u),f=o+d*Math.cos(u);W(e,r===3?s:a,c,4.01-l/2,(o+f)/2,.45+n()*.23,.031,d,u,0,t*.053);for(let t=-2;t<=2;t++)K(e,a,c+t*.102,4.032,o,c+t*.102,4.032-l,f,.016,5)}let u=i+l*.56,d=t*(.16+n()*.3),f=new D;f.position.set(t*2.96,3.03,u),f.rotation.x=d,f.rotation.y=t*.22,e.add(f),W(f,a,0,0,0,.19,.085,2.51),K(f,q(0xaeab95,.72),-.055,-.065,-1.206,-.055,-.065,1.206,.022);for(let t of[-1,1]){let n=new P(0,.025,t*1.12).applyEuler(f.rotation).add(f.position);K(e,o,n.x,n.y,n.z,r,4.067,n.z+.18,.014),W(f,s,0,-.051,1.218*t,.19,.089,.046)}for(let r=0;r<4;r++){let a=1.53+n()*(l*.63),s=i+.35+n()*(l-a-.4),c=(r<2?4.078:1.3)*t,u=.46+n()*(r<2?2.09:.72),d=Array.from({length:8},(e,t)=>{let n=t/7;return new P(c+.35*Math.sin(n*3.1+r)*4*n*(1-n),(r<2?4.06:3.31)-u*n*(1-n)*4,s+a*n)});e.add(new F(new te(new ke(d),14,.009+.009*n(),5),o))}}}function Ls(e){let t=Number(!!e.position.x),n=Y(87008+e.position.x),r=(e,t)=>e+n()*(t-e),i=[5657418,8747885,5789513,9602677].map(e=>q(e,.96,.01)),a=q(6110502,.94,.43),o=Array.from({length:9},()=>{let e=new ge(1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.84+.27*Math.sin((n+r*29+i*53)*12);t.setXYZ(e,n*a,r*a,i*a)}return e.computeVertexNormals(),e});for(let s=0;s<175;s++){let c=(n()>.5?1:-1)*(s%3?r(3.22,4.02):r(.22,.74)),l=s%3?r(-99,99):Math.round(r(-12,12))*8+r(-.75,.75);if(Math.abs(c)<1.6&&yn(t,l))continue;let u=Math.abs(c)>3||Math.abs(c)<.62,d=u?r(.074,.198):r(.034,.12);for(let a=0;a<13;a++){let s=d*r(.12,1)*(1-a/16),u=n()*6.283,f=a*.055,p=new F(o[Math.floor(n()*o.length)],i[Math.floor(n()*4)]);p.rotation.set(r(-.41,.41),u,r(-.6,.6)),p.position.set(c+Math.cos(u)*f,.003+s*.17,l+Math.sin(u)*f),p.scale.set(s,s*r(.28,.73),s*r(.46,1.54)),!e.position.x&&ln(p.position.z,.5)&&(p.position.x=Math.max(p.position.x,-4.24+1.6*s)),(Math.abs(p.position.x)>1.62+1.75*s||!yn(t,p.position.z,1.75*s))&&e.add(p)}if(u&&n()<.117){let n=r(.48,1.57),i=r(-.7,.7);for(let o=0;o<4;o++){let s=r(-.056,.086);(Math.abs(c)>2.5||!yn(t,l,n/2+.04))&&W(e,a,c+o*.058,.053+o*.005,l,.061,.017,n,s,i,o%2?.43:-.43)}}}for(let t of[-32,-15,13.48,29,45]){let n=t%2?1:-1;W(e,a,n*3.06,.12,t,.11,.14,2.45,.036,.28),K(e,a,n*3.29,.03,t-1.05,n*2.53,.24,t+.83,.018);for(let r=0;r<4;r++)W(e,i[1],n*3.03,.106,t+.216*r,.773,.024,.213,0,.45,.22)}}var Rs=-1.245,zs=.008,Bs=new P(.66,.28,.19),Vs=ct(-1e3).setGroup(Ye),Hs=ct(!0),Us=384,Ws=8192,{sin:Gs,cos:Ks,abs:qs,max:Js,min:Ys}=Math,Xs=new Map;function Zs(e,t,n,r,i){let a=n/r;for(let o=Math.floor(t-r-.7/a);o<=t+r+.7/a;o++)Xs.has(o)||Xs.set(o,[]),Xs.get(o).push([e,t,n,a,i])}for(let e of[-1,1])for(let t=-16;t<=16;t++){let n=t*4.41+e*2.5,r=t*6.32+Gs(n)*.87+(e<0?1.14:0),i=e*(2.13+.54*Gs(n*1.62));t!==1&&t!==0&&(Zs(i,r,.75+.26*Ks(n*1.41),1.63+.48*Gs(n),.2*Ks(n)),Zs(i-.67*e,r+.82,.34,.83,-.31),Zs(i+.44*e,r-2.41,.34,.44,.17))}Zs(2.88,8.02,.77,1.44,.19),Zs(2.29,6.15,.85,2.09,-.18),Zs(1.26,6.76,.49,.83,.09),Zs(2.59,9.66,.81,1.28,.07),Zs(1.78,.1,.72,1.17,.23),Zs(2.64,-.43,.33,.58,.09),Zs(-2.17,6.44,1.02,1.72,.32),Zs(-2.76,8.34,.57,.47,.02),Zs(-1.45,3.55,.38,.51,0),Zs(-2.53,.15,.91,1.92,-.25),Zs(.87,-4.98,.47,.91,.036),Zs(.69,8.01,.56,.85,-.11);var Qs=[[2.84,9.74,.35,1.07,.12],[2.51,9.29,.27,.69,-.11],[2.77,5.8,.43,1.24,.17],[2.05,6.89,.21,.35,.05],[.6,8.17,.26,.52,.12],[.58,.03,.22,.43,-.08],[-2.91,14.19,.34,.86,-.11],[-2.72,6.24,.39,1.33,-.1],[-2.34,5.72,.21,.45,.03],[-2.89,-3.45,.34,.82,.26],[2.59,-6.1,.31,.64,.17],[2.9,-1.23,.28,.59,-.1]];for(let e of[-1,1])for(let t=-5;t<=5;t++){if(!t)continue;let n=18*t+Math.sin(7*t+e)*3;Qs.push([e*(2.43+.4*Math.sin(t)),n,.35+.14*Ks(t),1.03+.43*Gs(t),.19*e])}function $s(e,t){e>8.03&&(e=16.06-e,t=-t);let n=-.63;for(let[r,i,a,o,s]of Qs){let c=t-i;if(qs(c)>o+.61)continue;let l=e-r-c*s,u=c*a/o;n=Js(n,a-Math.sqrt(l*l+u*u))}return n+.046*Gs(t*7.13+e*10.8)+.021*Ks(e*23.8-t*17.21)+.016*Ks(e*58.3+t*27.9)}var ec=[];function tc(e,t){e>8.03&&(e=16.06-e,t=-t);let n=-.66;for(let[r,i,a,o,s]of Xs.get(Math.floor(t))??ec){let c=e-r-(t-i)*s,l=(t-i)*o;n=Js(n,a-Math.sqrt(c*c+l*l))}return qs(n)<.56&&(n+=.123*Gs(t*4.34+e*3.2)+.081*Ks(e*11.53-t*6.48)+.046*Gs(t*13.7+Gs(e*17.9)*2.6)+.033*Ks(e*29.4+t*24.6)),Ys(n,3.98-qs(e),101.1-qs(t))}async function nc(e=!1){let t=new Uint8Array(Us*Ws);for(let n=0;n<Ws;n++){n%512==0&&await qi();let r=((n+.5)/Ws-.5)*216;for(let i=0;i<Us;i++){let a=((i+.5)/Us-.5)*8.5;t[i+Us*n]=ce.clamp(127.5+(e?$s(a,r):tc(a,r))*205,0,255)}}let n=new w(t,Us,Ws,s);return n.magFilter=n.minFilter=N,n.needsUpdate=!0,n}function rc(e,t){let n=Ve(t.x.greaterThan(8.03),z(16.06,0).sub(t),t),r=U(n.x).greaterThan(4.25).or(U(n.y).greaterThan(108)),i=n.div(z(8.5,216)).add(.5);return Ve(r,R(-.62),V(e,i).r.sub(.5).mul(1.244))}var ic=Array.from({length:6},()=>new P(0,0,-10)),ac=0;function oc(e,t,n){ic[ac].set(e,t,n),ac=(ac+1)%ic.length}var sc=P,cc=2*Math.PI,{sin:lc,cos:uc}=Math;function dc(e,t,n=!1){let r=[],i=[],a=[],o=[],s=[7903534,2909234,6721339,0xacc759,5211454,6589991,3304264,0xbdb745,3503412].map(e=>new ue(e)),c=new sc,l=new sc,u=new ue;function d(e,d,f,p,m,h,g,_,v=0,y=!1){let b=r.length/3;l.set(uc(f)*uc(h),lc(h),lc(f)*uc(h)),c.set(-lc(f),0,uc(f)).applyAxisAngle(l,v),y?u.setHex(0xe8c784):u.copy(s[Math.floor(_*s.length)%s.length]),u.multiplyScalar(.59+t()*.72);let x=d===3?1:d===2?4:2;for(let t=0;t<=x;t++){let s=t/x,f=p*g*s*s;for(let t of[-1,1]){let o=t*m*.5,h=e.z+l.z*p*s+c.z*o,g=e.x+l.x*p*s+c.x*o;n&&ln(h,.65)&&(g=e.x<-5.815?Math.min(g,-sn-1.5):Math.max(g,1.5-sn)),r.push(g,e.y+l.y*p*s+c.y*o-f,h);let _=.69+s*.45;i.push(u.r*_,u.g*_,u.b*_),a.push((d%2+.5+.49*t)*.5,1-(Math.floor(d/2)+.994-s*.988)*.5)}if(t){let e=b+(t-1)*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}}return{blade:d,finish(){let t=new De;t.setIndex(o),t.setAttribute(`position`,new g(r,3)),t.setAttribute(`color`,new g(i,3)),t.setAttribute(`uv`,new g(a,2)),t.computeVertexNormals(),e.add(new F(t,Ns()))}}}async function fc(e){let t=Number(!!e.position.x),n=Fs(t),r=Y(126073+t*2026),i=(e,t)=>e+(t-e)*r(),{blade:a,finish:o}=dc(e,r,t===0),s=new T({color:4800805,roughness:.95});s.userData.organic=!0;let c=(e,t,n,r)=>{let o=t*i(.72,1.38);a(e,0,n,o,o*i(.79,1.04),i(-1.1,.12),.27,r,i(-.86,.86))};function l(n,a,o,l,u=.124,d=.07){let f=Math.ceil(l/.066),p=new sc(n,a,o),m=r()*cc,h=i(-.19,.19),g=r();for(let i=1;i<=f;i++){let _=i/f,v=new sc(n+h*l*_+d*lc(_*8+m),a-l*_,o+d*uc(_*9+m));if(t===0&&ln(v.z,.65)&&(v.x=Math.max(-4.31,v.x)),(i%3==0||i===f)&&(K(e,s,p.x,p.y,p.z,v.x,v.y,v.z,.0045*(1.18-_*.81),4),p=v),r()<.08)continue;let y=m+i*2.32,b=u*(1.25-_*.63);c(v,b,y,g+.28*r()),r()<.43&&c(v,b*.86,y+2.7,g+.33*r())}}function u(e,t,n,r,a,o){for(let s=0;s<o;s++)l(e+i(-.12,.12),t+i(-.04,.06),n+i(-r,r),a*i(.22,1.14),i(.088,.18))}function d(e,n){if(Math.abs(e)<1.64){for(let e of gn[t])if(n>e-.08&&n<e+8.08)return n<e+4?e-.08:e+8.08}return n}function f(e,t,n,o,s=!1){let c=r(),l=s?10:13,u=new sc(e,t,t===0?d(e,n):n);for(let e=0;e<l;e++){let t=e*2.399+n,d=o*i(.77,1.45);a(u,s?2:1,t,d,d*(s?.47:.34),.59+.94*e/l,i(.18,.38),c+r()*.19,i(-.65,.65))}}function p(e,t,n,o){let s=r()*cc,c=r(),l=r()<.042;for(let r=0;r<3;r++){let u=new sc(e+i(-.06,.06),t-.034,n+i(-.06,.06));t===0&&(u.z=d(u.x,u.z)),a(u,3,s+r*2.08,o*i(.7,1.31),Math.min(.56,o)*i(.74,1.24),i(.94,1.54),.02,c+r*.04,0,l)}}let m=(e,t)=>n.some(([n,r,i])=>n===e&&t>r&&t<i);for(let a of[-1,1]){for(let[e,t,r]of n)if(e===a)for(let e of[t,r])u(a*4.045,4.066,e,.77,i(.96,2.85),10),u(a*2.79,3.92,e,.28,i(.47,1.43),6),u(a*1.32,3.35,e,.44,i(.46,1.14),5);for(let t of e.children.filter(e=>e instanceof D&&e.position.x===3.9*a))t.traverseVisible(t=>{if(!(t instanceof F)||t.position.y!==1.246||r()<.2)return;let n=e.worldToLocal(t.getWorldPosition(new sc));if(!(n.y<.6)){u(n.x-.09*a,n.y,n.z,.24,i(.45,1.18),5);for(let e=0;e<5;e++)f(n.x,n.y-.03,n.z+i(-.22,.22),i(.12,.38))}});await qi();for(let t=0;t<2230;t++){let n=i(-100,100),r=a*i(3.51,4.21),o=tc(r+e.position.x,n);if(o>.23)continue;let s=Math.abs(n)>94||m(a,n),c=Math.max(.084,.3+.21*lc(n*1.37)+.17*lc(n*3.6)+.1*lc(n*5.8))*(s?.86:o>-.1?.51:.29);p(r,0,n,c*i(.55,1.4)),t%4==0&&f(r,0,n,c*i(.6,1.45),t%12==0)}for(let e=0;e<1120;e++){let t=i(-108,108),n=a*i(7.57,8.31);if(lc(t*.81)+.5*uc(t*2.5)<-.48)continue;let r=i(.13,.85)+Math.max(0,lc(t*.91))*.48;p(n,Rs-.1,t,r+.12),e%6==0&&f(n,Rs-.082,t,Math.min(.91,r*.94))}await qi();for(let n=0;n<170;n++){let o=i(-102,102),s=a*(r()<.5?i(.22,.94):i(2.64,3.63));if(tc(s+e.position.x,o)>.06||!m(a,o)&&Math.abs(o%8)>1.5||Math.abs(s)<1.65&&yn(t,o))continue;let c=i(.08,.65);for(let e=0;e<7;e++)p(s+i(-.2,.2),0,o+i(-.56,.56),c*i(.31,1.13));n%2==0&&f(s,0,o,c*i(.51,1.22),n%4==0)}for(let t=0;t<66;t++){let t=a*i(1.01,2.8),n=i(-100,100);if(!(tc(t+e.position.x,n)>0))for(let e=0;e<6;e++)p(t+.07*e,0,n+i(-.031,.031),i(.06,.21))}}await qi();for(let e of[-88,-56,-24,-8,0,8,24,40,64,88])if(!Sn(t,e)){u(.25,3.19,e,.24,2.64,6);for(let t=0;t<11;t++)f(i(.19,.66),0,e+i(-.4,.38),i(.14,.53),t%3==0);for(let t=0;t<12;t++)f(i(7.35,8.29),Rs-.01,e+i(-.85,.85),i(.25,.83))}for(let n=0;n<5400;n++){let r=i(-4.2,4.2),a=i(-101,101),o=tc(r+e.position.x,a);if(o>.028||o<-.39||Math.abs(r)<1.58&&yn(t,a))continue;let s=i(.088,.226)*(.84+.33*lc(a*4.52));p(r,0,a,s),n%5==0&&f(r,0,a,s*1.12,n%4==0)}await qi();for(let n=-96;n<=96;n+=8)if(!Sn(t,n))for(let t=0;t<(n===8?8:n===0?4:3);t++){let a=r()*cc,o=new sc(0,0,n);for(let l=0;l<50;l++){let u=l/50,d=a+u*5.2+.3*lc(10*u+t),f=.242+.074*lc(u*17+t)**2,p=new sc(f*uc(d),u*3.55,n+f*lc(d));K(e,s,o.x,o.y,o.z,p.x,p.y,p.z,.012*(1.7-u),5),r()<.87&&c(p,i(.07,.186),d+i(-1.25,1.25),t*.2+.35*r()),o=p}let l=a,u=i(.48,1.92);o.set(.21*uc(l),.082,n+.21*lc(l));for(let t=1;t<=15;t++){let a=t/15,c=l+.12*lc(t*.85),f=new sc((.21+u*a)*uc(c),.012+.06*(1-a)**4,n+(.21+u*a)*lc(c));f.z=d(f.x,f.z),K(e,s,o.x,o.y,o.z,f.x,f.y,f.z,.036*(1-a)+.005,6),r()<.58&&p(f.x,0,f.z,i(.12,.32)),o=f}f(i(-.36,.36),0,n+i(-.52,.52),i(.32,.91),t%2==0)}let h=t?19.1:4.55;u(.744,1.86,h+.42,.15,1.62,6),f(.665,.887,h-.37,.265,!0);let g=t?4:-4;for(let e=0;e<19;e++)p(.34+i(-.1,.1),.024,g-.53+i(-.13,.13),i(.52,.94));u(-.49,1.85,t?-18.3:-14.62,.69,1.7,8),u(.05,3.09,t?21:6.53,.26,1.1,6);for(let n of gn[t]){for(let e of[-1,1]){for(let t=0;t<13;t++)l(e*1.44,1.05,n+i(.11,7.91),i(1.3,3.8));for(let t=0;t<19;t++){let t=i(.4,7.82),r=-.17*Math.min(21,Math.ceil(t/.28));f(e*i(1.07,1.47),r,n+t,i(.19,.61),!0)}}for(let e=0;e<32;e++)p(i(-1.31,1.31),-3.57,n+i(6.05,7.78),i(.21,.84));W(e,q(4741462,.12,.55),.16,-3.56,n+6.8,1.45,.021,1.04).name=`landing:puddle`;for(let t=0;t<45;t++){let a=i(-1.4,1.4),o=i(6,7.7),s=Math.abs(a-.16)<.725&&Math.abs(o-6.8)<.52?-3.545:Math.abs(o-6.81)<.14?-3.552:-3.565;W(e,q(t%2?7688226:5850156),a,s,n+o,.056,.012,.114,.08,r()*6).name=`landing:leaf`}}for(let e of t?[-85,-53,59,93]:[-79,-48,62,94])f((e%2?1:-1)*3.05,0,e,.72,!0);await qi(),o(),await qi(),Ls(e)}var pc=[{track:3,cars:8,arrival:24,dwell:45,kind:`各停`,en:`Local`,destination:`元町・中華街`,english:`Motomachi-Chukagai`,run:`07K`},{track:4,cars:10,arrival:60,dwell:45,kind:`特急`,en:`Ltd. Exp.`,destination:`元町・中華街`,english:`Motomachi-Chukagai`,run:`51K`},{track:5,cars:10,arrival:127,dwell:45,kind:`急行`,en:`Express`,destination:`池袋`,english:`Ikebukuro`,run:`56K`},{track:6,cars:8,arrival:91,dwell:45,kind:`各停`,en:`Local`,destination:`渋谷`,english:`Shibuya`,run:`12K`}];function mc(e,t){return{end:t===0||t===e.cars-1,pantos:e.cars===8?t===2||t===6?2:0:t===5?1:t===2||t===8?2:0,number:(e.cars===8?5151+t*100:4101+(t===9?-100:t*100))+ +(e.track>4),reverse:t===e.cars-1,front:t===(Aa(e.track)>0?0:e.cars-1)}}var hc=e=>e===3?2:+(e===6),gc=(e,t)=>90-20*(hc(e)+t),_c=(e,t)=>t>=hc(e)&&t<hc(e)+(ka(e)?8:10),vc=(e,t,n)=>-ja(e)*(t===n-1?-1:1),yc=2,bc=20,xc=18,Sc=xc/18;function Cc(e){return e<=0?0:e>=bc?(e-bc/2)*xc:e>18?xc*(e-bc/2)+wc(bc-e):e<yc?wc(e):Sc*(e*e/2-e*yc/2+4/6)}function wc(e){return e*e*e*Sc/12}function Tc(e){return e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)}function Ec(e,t){let n=((t-e.arrival+56)%232+232)%232-56,r=n-e.dwell,i=Math.max(-n,r,0),a=Cc(i)*(n<0?-1:1),o=(Cc(i+.01)-Cc(Math.max(0,i-.01)))*50,s=n<-48?`Waiting`:n<-20?`Approaching`:n<-3?`Braking`:n<.85?`Stopping`:n<2.55?`DoorOpening`:r<-4?`Dwelling`:r<0?`DoorClosing`:r<bc?`Departing`:r<48?`Leaving`:`Recycling`,c=Tc((n-.85)/1.7)*(1-Tc((r+4)/1.85)),l=a*Aa(e.track),u=l+gc(e.track,0)-(e.cars-1)*10;return{r:e,t:n,exit:r,phase:s,doors:c,speed:o,centre:Va(e.track,u),minZ:Va(e.track,u-e.cars*10),maxZ:Va(e.track,u+e.cars*10),dz:l,warning:r>=-6.6&&r<-4,active:i<48}}var Dc=pc.map(e=>Ec(e,0)),Oc={Waiting:-52,Approaching:-26,Braking:-10,Stopping:0,DoorOpening:1.68,Dwelling:9,DoorClosing:-3,Departing:6,Leaving:23,Recycling:49};function kc(e){let t=pc.find(t=>t.track===Number(e.get(`track`)??e.get(`platform`)))??pc[0],n=e.get(`state`),r=Object.entries(Oc).find(([e])=>e.toLowerCase()===n?.toLowerCase());if(r)return t.arrival+r[1]+([`DoorClosing`,`Departing`,`Leaving`,`Recycling`].includes(r[0])?t.dwell:0);let i=Number(e.get(`time`));return Number.isFinite(i)?i:0}var Ac=q(0xc1c5c7,.36,.58),jc=q(0xe0e1e2,.28,.68),Mc=q(9672858,.46,.53),Nc=q(1382683,.52,.12),Pc=q(0xe9e7e2,.32,.19),Fc=q(1712425,.245,.37),Ic=q(0xc52d43,.38,.16),Lc=q(0xe992a9,.39,.17),Rc=q(3749944,.54,.52),zc=q(0xfff7e8,.42,.05,2.95),Bc=new T({color:7644072,roughness:.068,metalness:.32,transparent:!0,opacity:.265,depthWrite:!1,side:2});Bc.userData.finish=`laminate`;var Vc=Bc.clone();Vc.color.setHex(3426646),Vc.opacity=.495;function Hc(e,t){let n=mc(e,t);function r(e,t,n,r=`#0d1219`){return J(e,144,i=>{X(i,r,0,0,e,144),Z(i,t,e/2,53,85,`#fff5d8`),Z(i,n,e/2,116,30,`#fff3ce`);for(let t=0;t<e;t+=5)X(i,`#0007`,t,0,1,144);for(let t=0;t<144;t+=5)X(i,`#0007`,0,t,e,1)},1.4)}let i=J(320,180,e=>{X(e,`#fffaf3`,0,0,320,180),X(e,`#274f73`,0,0,320,65),Z(e,`優先席`,160,35,49,`#fffaf3`),Z(e,`Priority Seats`,160,90,28);for(let t=0;t<4;t++)X(e,`#245470`,25+t*69,109,61,60,9),Z(e,[`♿`,`♥`,`✚`,`＋`][t],56+t*69,140,36,`white`)}),a=J(960,160,t=>{X(t,`#101318`,0,0,960,160),X(t,e.cars===8?`#274587`:`#bc4024`,10,10,251,140),Z(t,e.kind,136,61,84,`white`),Z(t,e.en,136,125,42,`white`),Z(t,e.destination,610,58,97,`#fff5df`),Z(t,e.english,610,127,44,`#fff9e8`);for(let e=0;e<160;e+=4)X(t,`#0006`,0,e,960,1);for(let e=0;e<960;e+=4)X(t,`#0005`,e,0,1,160)},1.25),o=e=>J(384,112,t=>{X(t,e?`#20272e`:`#bfc1c2`,0,0,384,112),X(t,`#d84361`,18,16,80,80,9),Z(t,`T`,58,59,65,`white`,900),Z(t,String(n.number),238,62,95,e?`#faf7ed`:`#212324`)}),s=J(384,124,t=>{X(t,`#1e252e`,0,0,384,124),X(t,`#ed88ad`,9,7,366,110,54),X(t,`white`,14,10,162,104,52),Z(t,String(e.cars),92,67,87),Z(t,`CARS`,266,68,55,`#fff4f7`)}),c=J(144,144,e=>{X(e,`#243244`,0,0,144,144),Z(e,String(t+1),72,77,97,`#fff`)}),l=J(640,156,t=>{X(t,`#f5f7f9`,0,0,640,156),Z(t,`自由が丘`,310,54,72),X(t,`#ce2c48`,0,93,640,8),Z(t,e.track<5?`TY 07    Jiyugaoka     →    田園調布   TY 08`:`TY 07    Jiyugaoka     →    都立大学   TY 06`,320,130,26)},.78);return{destination:r(612,e.destination,e.english),service:r(236,e.kind,e.en,e.cars===8?`#20366a`:`#b43220`),run:r(230,e.run,``),side:a,notice:i,number:o(!0),sideNumber:o(!1),plate:c,consist:s,info:l}}var Uc;function Wc(){return Uc||(Uc=J(512,3072,e=>{let t=Y(366),n=e.createImageData(512,3072);for(let e=0;e<3072;e++){let r=(.5-e/3072)*19.51,i=Math.min(...fn.map(e=>Math.abs(r-e))),a=Math.max(0,Math.min(1,(.88-i)*5));for(let r=0;r<512;r++){let i=Math.abs(r/256-1),o=(e*512+r)*4,s=(t()-.5)*13+(t()<.017?t()*46:0)+1.3*Math.cos(e*.09+r*.049),c=(1-a)*Math.max(0,i-.4)*51+i**9*14,l=66+s-c+a*i*i*12;n.data.set([l,l+5,l+9,255],o)}}e.putImageData(n,0,0);for(let n of fn)for(let r of[-1,1])for(let i=0;i<120;i++)e.fillStyle=i%2?`#0c182415`:`#d3d9d326`,e.fillRect(256+r*(142+t()*106),(.5-n/19.51)*3072+(t()-.5)*196,2+t()*18,.72)}),Uc.userData.finish=`coachVinyl`,Uc.roughness=.854,Uc.metalness=0,Uc)}function Gc(e,t){W(e,Rc,0,-.125,0,2.68,.266,19.54),W(e,Wc(),0,.023,0,2.73,.032,19.51);for(let t of[-1,1])for(let n of[-4.86,0,4.86])W(e,Nc,t*1.283,.081,n,.063,.085,3.45);for(let t of[-6.67,6.67]){W(e,Rc,0,-.51,t,1.55,.298,2.52);for(let n of[-1,1]){let r=t+n*1.05;K(e,Rc,-1,-.68,r,1,-.68,r,.092,12);for(let i of[-1,1])K(e,Mc,i*.464,-.68,r,i*.61,-.68,r,.417,24),K(e,Rc,i*.616,-.68,r,i*.627,-.68,r,.36,20),K(e,Mc,i*.76,-.68,r,i*.998,-.68,r,.147,12),K(e,Nc,i*.817,-.49,t+n*.64,i*.817,-.31,t+n*.64,.164,12)}for(let n of[-1,1])G(e,Rc,n*.874,-.568,t,.198,.213,2.36,.04),K(e,Mc,n*.983,-.522,t-.78,n*.983,-.337,t+.34,.033)}for(let t=0;t<7;t++){let n=(t-3)*1.24;G(e,t%3==0?Mc:Rc,0,-.497,n,2.03,.46,1.16,.039);for(let t of[-1,1]){for(let r=0;r<5;r++)W(e,Nc,1.02*t,-.39-r*.045,n,.017,.018,.81);for(let r of[-1,1])W(e,Ac,1.03*t,-.451,n+r*.491,.037,.244,.048)}}let n=new C;n.moveTo(-1.41,2.362),n.quadraticCurveTo(-1.403,2.587,-1.143,2.608),n.quadraticCurveTo(0,2.735,1.143,2.608),n.quadraticCurveTo(1.403,2.587,1.41,2.362),n.lineTo(1.32,2.27),n.lineTo(-1.32,2.27),n.closePath();let r=t===`tree`?[[-9.74,-1.63],[1.69,9.66]]:t===`vent`?[[-9.74,-1.03],[.96,9.66]]:[[-9.74,9.66]];for(let[t,i]of r){let r=new F(new u(n,{curveSegments:8,depth:i-t,bevelEnabled:!1}),Ac);r.position.z=t,e.add(r),W(e,Pc,0,2.243,(t+i)/2,2.634,.093,i-t-.01);for(let n of[-1,1]){K(e,jc,1.157*n,2.606,t,1.157*n,2.606,i,.015);for(let r of[-6.67,-.45,5.76]){let a=Math.max(t,r-2.935),o=Math.min(i,r+2.935);if(!(o-a<.3)){G(e,Mc,.66*n,2.172,(a+o)/2,.238,.069,o-a,.02);for(let t of[-1,1])K(e,zc,n*.66+t*.049,2.122,a+.095,n*.66+t*.049,2.122,o-.095,.027)}}}}if(!t){G(e,Mc,0,2.768,0,1.84,.226,5.18,.078),G(e,Ac,0,2.89,0,1.786,.09,5.04,.038);for(let t of[-1,1]){for(let n=0;n<16;n++)W(e,Rc,0,2.939,t*(.64+n*.108),1.55,.014,.048);for(let n of[-1,1])for(let r=0;r<19;r++)W(e,Nc,.921*t,2.766,n*(.73+r*.087),.009,.103,.042);G(e,Ac,0,2.75,8.56*t,.28,.189,.42,.052)}}}function Kc(e,t,n,r,i,a=0,o=!1){for(let o of[-1,1])W(e,Nc,t+o*r/2,n,a,.056,i+.043,.064),W(e,Nc,t,n+o*i/2,a,r,.054,.064),W(e,jc,t+o*(r/2+.017),n,a+.032,.017,i+.036,.023),W(e,jc,t,n+o*(i/2+.017),a+.032,r+.032,.018,.023);o&&(W(e,Mc,t,n,a,.041,i,.052),W(e,Ac,t,n-i*.327,a,r,.025,.041),K(e,jc,t-r/2,n+.269,a-.072,t+r/2,n+.269,a-.072,.012));let s=dr(e,Bc,t,n,a+.005,r-.026,i-.022);s.name=`glazing`}function qc(e,t,n){for(let n of[-1,1]){let r=t+pn*.25*n;W(e,Nc,t+n*.679,1.031,-.012,.033,2.06,.073);let i=e.children.length;W(e,Mc,r,.412,-.012,.661,.825,.062),W(e,Mc,r,1.935,-.012,.661,.234,.062);for(let t of[-1,1])W(e,Mc,r+t*.274,1.321,-.012,.113,.997,.062),W(e,jc,r+t*.31,1.046,.022,.015,1.971,.014);Kc(e,r,1.322,.441,.995,-.012),W(e,jc,r,.078,.023,.639,.059,.012),W(e,Ac,r,.953,.016,.388,.065,.012),W(e,Lc,r,.96,.024,.383,.022,.007),W(e,Mc,r,1.132,-.053,.05,.206,.021),W(e,Nc,t+n*.006,1.034,-.009,.012,2.046,.066).name=`door:joint`;for(let r of e.children.slice(i))r.userData.bay=t,r.userData.slide=-n*Math.sign(e.position.x),r.userData.side=Math.sign(e.position.x)}W(e,Ac,t,.036,.035,1.399,.055,.092),W(e,Mc,t,.035,-.064,1.37,.027,.114);for(let n of[-.098,-.069,-.04])W(e,Rc,t,.049,n,1.344,.003,.006);W(e,Nc,t,2.053,-.014,1.382,.039,.107),W(e,Pc,t,2.098,-.164,1.452,.247,.138);for(let r of[-1,1])W(e,Fc,t+r*.331,2.098,-.24,.595,.193,.031),dr(e,n.info,t+r*.331,2.098,-.258,.551,.152,Math.PI)}function Jc(e,t,n,r=!1){let i=n*.458,a=q(r?3430802:0xb83a5c,.91,0);W(e,Pc,t,.304,-.345,i,.213,.435);for(let i=0;i<n;i++){let o=t+(i-(n-1)/2)*.458;G(e,a,o,.444,-.365,.454,.124,.457,.048).name=`cushion`,G(e,a,o,.687,-.211,.454,.448,.117,.046,.095),W(e,q(r?6326453:0xdd6f86),o,.82,-.262,.43,.022,.013),(i===1||i===4)&&K(e,jc,o+.229,.399,-.58,o+.229,1.81,-.58,.018)}for(let n of[-1,1]){let r=t+n*(i/2+.042);G(e,q(0xb0c9d3,.36,.19),r,.703,-.38,.074,.907,.58,.033),K(e,jc,r,.346,-.67,r,1.84,-.67,.019),K(e,jc,r,1.836,-.677,r,1.836,-.086,.021)}for(let n=0;n<7;n++)K(e,jc,t-i/2,1.847,-.142-.087*n,t+i/2,1.847,-.142-.087*n,.01,6);K(e,jc,t-i/2,1.95,-.781,t+i/2,1.95,-.781,.02);for(let n of[-1,1])K(e,jc,t+n*i*.466,1.95,-.781,t+n*i*.466,2.213,-.781,.016);let o=r?q(0xec962d,.52,0):Pc;for(let r=0;r<n+1;r++){let i=t+(r-n/2)*.409,a=e.children.length;W(e,o,i,1.84,-.782,.034,.242,.017);for(let t of[-1,1])K(e,o,i,1.735,-.782,i+t*.067,1.63,-.782,.012);K(e,o,i-.067,1.63,-.782,i+.067,1.63,-.782,.012);for(let t of e.children.slice(a+1))t.userData.loop=i}}function Yc(e,t,n,r){let i=Q(e,t*1.369,0,0,t*Math.PI/2);function a(e,n,r,a){if(n<=e)return;let o=-t*(e+n)/2;W(i,Ac,o,r,0,n-e,a,.079),W(i,Pc,o,r,-.052,n-e,a,.027)}function o(e,n){a(e,n,1.31,1.49),a(e,n,.278,.574),W(i,Ic,-t*(e+n)/2,.669,.043,n-e,.372,.009),W(i,jc,-t*(e+n)/2,.082,.044,n-e,.038,.014),W(i,Mc,-t*(e+n)/2,.875,.04,n-e,.018,.009)}function s(e,n,r=1,o=1.383){let s=e-n/2,c=e+n/2;a(s,c,(o-r/2-.009)/2,o-r/2+.009),a(s,c,(o+r/2+2.055)/2,2.055-o-r/2),W(i,Ic,-t*e,.669,.043,n,.372,.009),W(i,jc,-t*e,.082,.044,n,.038,.014),W(i,Mc,-t*e,.875,.04,n,.018,.009),Kc(i,-t*e,o,n,r,.004,n>1.5)}a(-9.74,9.674,2.211,.312),W(i,Lc,.033*t,2.199,.044,19.414,.161,.01),K(i,jc,9.735*t,2.343,.045,-9.666*t,2.343,.045,.017);let c=-9.74;for(let e=0;e<fn.length;e++){let r=fn[e],a=e?r-2.43:-9.05,l=e?1.958:.714;o(c,a-l/2),s(a,l),o(a+l/2,r-.68),Jc(i,-t*a,e?7:3,!e),qc(i,-t*r,n),c=r+.68}if(dr(i,n.notice,9.05*t,1.234,.035,.381,.219),W(i,Nc,0,2.173,.06,1.309,.238,.037),dr(i,n.side,0,2.173,.082,1.246,.206),!r)o(c,8.68),s(9,.64),o(9.32,9.676),Jc(i,-t*8.83,3,!0);else{o(c,8.463),s(8.781,.636,.841,1.538),o(9.099,9.676);for(let e of[-1,1])W(i,Nc,-t*8.781+e*.399,1.109,.052,.019,1.991,.02);for(let e of[.119,2.099])W(i,Mc,-t*8.781,e,.063,.801,.036,.031);W(i,Mc,-t*8.781,.604,.055,.771,.961,.013),K(i,jc,-t*8.491,.68,.098,-t*8.491,1.037,.098,.016),W(i,Fc,-t*8.528,1.016,.091,.044,.15,.012),W(i,Ac,-t*8.781,-.065,.022,.693,.071,.156)}}function Xc(e,t,n){let r=Q(e,0,0,9.65);W(r,Pc,0,1.145,-1.426,2.67,2.211,.092),W(r,Mc,-.388,1.082,-1.373,.772,2.078,.034),G(r,Fc,-.388,1.365,-1.341,.547,.89,.048,.021),W(r,Fc,.699,.799,-.154,1.153,.643,.59),G(r,Rc,.701,1.072,-.139,1.138,.157,.568,.051,-.151);for(let e=0;e<3;e++)G(r,Nc,.374+e*.335,1.122,-.132,.302,.168,.188,.04,-.35);G(r,Fc,.708,.515,-.84,.53,.18,.51,.069),G(r,Fc,.708,.778,-1.098,.548,.623,.122,.047);for(let e of[.353,.679,.989])W(r,Mc,e,1.246,-.057,.305,.018,.167),W(r,Nc,e,1.175,.025,.249,.126,.045);for(let e of[.138,1.171])K(r,Nc,e,1.037,-.201,e,1.314,-.168,.015);G(r,Rc,.414,1.104,-1.072,.17,.177,.142,.051),G(r,Pc,0,.292,.066,2.819,.682,.514,.121),G(r,Ac,0,-.108,.003,2.809,.255,.441,.075);for(let e of[-1,1])G(r,Pc,e*1.338,1.468,.028,.149,1.94,.403,.067),G(r,Fc,e*1.25,1.531,.239,.092,1.808,.102,.044),K(r,Pc,e*1.343,2.351,.014,e*1.17,2.539,.014,.084,12);G(r,Pc,0,2.49,.019,2.49,.321,.397,.144),G(r,Fc,0,2.191,.203,2.573,.692,.211,.103);let i=new ke([[-1.31,2.296],[-1.202,2.467],[-.848,2.55],[0,2.597],[.848,2.55],[1.202,2.467],[1.31,2.296]].map(([e,t])=>new P(e,t,.288-.034*e*e)));r.add(new F(new te(i,36,.056,8,!1),Pc));for(let e of[-1,1])K(r,jc,1.31*e,.624,.243,1.31*e,2.315,.243,.014),K(r,Nc,1.284*e,.624,.271,1.284*e,2.329,.271,.019);G(r,Fc,0,.794,.253,2.581,.413,.155,.073),G(r,Ic,0,.567,.314,2.573,.084,.041,.018);for(let[e,t,n,i]of[[-1.036,.342,.843,1.413],[-.42,.604,1.132,1.561],[.612,1.188,.856,1.417]]){dr(r,Vc,e,i,.301,t,n).name=`windscreen`;for(let a of[-1,1])W(r,Fc,e+a*t/2,i,.284,.058,n+.07,.077),W(r,Fc,e,i+a*n/2,.285,t,.048,.076),W(r,Nc,e+a*(t/2-.02),i,.317,.019,n,.012)}for(let e of[-.814,-.027])W(r,Nc,e,1.216,.341,.018,2.372,.017);for(let e of[-.326,.862])K(r,Fc,e,.854,.364,e-.338,1.508,.365,.012),K(r,Fc,e-.149,1.058,.378,e-.478,1.694,.377,.016),K(r,Mc,e,.829,.348,e,.829,.391,.026);for(let[e,n,i]of[[-.637,.343,t.run],[-.261,.347,t.service],[.456,.823,t.destination]])G(r,Nc,e,2.33,.313,n+.027,.253,.041,.018),dr(r,i,e,2.33,.337,n,.206).name=`destination`;dr(r,t.number,.97,.849,.335,.456,.133),dr(r,t.consist,.684,2.049,.318,.553,.177);for(let e of[-1,1]){K(r,Fc,1.061*e,2.267,.288,1.061*e,2.267,.33,.105,20),K(r,jc,1.061*e,2.267,.331,1.061*e,2.267,.346,.075,20),K(r,q(0xffe9bf,.22,.21,n?4.2:0),1.061*e,2.267,.346,1.061*e,2.267,.352,.056,20),G(r,Fc,e*1.096,.157,.321,.461,.122,.048,.023,0,0,e*.065),G(r,q(0xd61723,.21,.16,n?0:4),e*1.096,.167,.348,.375,.047,.024,.011,0,0,e*.065),W(r,n?zc:Fc,e*1.102,.131,.35,.344,.017,.019,0,0,e*.065),G(r,Mc,e*.942,-.525,.039,.668,.478,.189,.068,.201,e*.162),W(r,Rc,e*.842,-.38,.145,.446,.165,.043);for(let t of[-1,1])K(r,jc,.842*e+t*.127,-.387,.17,.842*e+t*.127,-.387,.216,.027)}G(r,Mc,0,-.746,.118,2.211,.129,.16,.032),G(r,Rc,0,-.317,.061,.58,.48,.368,.083),W(r,Nc,0,-.362,.29,.419,.363,.28),W(r,Mc,0,-.367,.453,.479,.291,.056),W(r,Rc,0,-.365,.484,.298,.192,.014)}function Zc(e,t){W(e,Ac,0,1.193,t*9.698,2.798,2.419,.059);for(let n=0;n<4;n++)W(e,Rc,0,1.072,t*(9.752+n*.071),1.221,2.206,.054);W(e,Fc,0,1.112,t*9.788,1.03,2.146,.119),W(e,Rc,0,-.38,t*9.769,.44,.25,.207)}function Qc(e,t){let n=Q(e,0,2.71,t*6,t<0?Math.PI:0);for(let e of[-1,1]){for(let t of[-.6,.6])for(let r=0;r<4;r++)K(n,Pc,e*.45,r*.052,t,e*.45,r*.052+.036,t,.092,10);K(n,Rc,e*.45,.21,-.8,e*.45,.21,.8,.044),K(n,Mc,e*.41,.23,-.6,e*.18,.74,.86,.045),K(n,Rc,e*.18,.74,.86,e*.26,1.19,-.51,.029),K(n,Mc,e*.55,1.25,-.51,e*.86,1.09,-.51,.023),K(n,Rc,-.59,1.266,-.51+e*.09,.59,1.266,-.51+e*.09,.023)}K(n,Nc,.49,.071,-1.9,.49,.071,.81,.025)}function $c(e,t,n=!1){let r=new D,i=mc(e,t),a=Hc(e,t);Gc(r,n);for(let e of[-1,1])Yc(r,e,a,i.end),dr(Q(r,e*1.27,1.972,4.85,-e*Math.PI/2),J(600,146,e=>{X(e,`#204845`,0,0,600,146),Z(e,`小さな植物展   /   六月`,300,72,48,`#fff3d6`)}),0,0,0,.96,.214);return Zc(r,-1),i.end?Xc(r,a,i.front):n!==`tree`&&Zc(r,1),{body:r,art:a}}async function el(e,t){let{body:n,art:r}=$c(e,t),i=Array.from({length:4},()=>new D);n.updateMatrixWorld(!0);for(let e of[...n.children])for(let t of[...e.children])t.userData.slide&&i[(t.userData.side===1?2:0)+ +(t.userData.slide===1)].attach(t);let a=await Promise.all(i.map(e=>Ms(e)));return{body:await Ms(n),parts:a,art:r}}function tl(e,t){let n=new A(new M,Nc,2*(t-1));n.frustumCulled=!1,n.instanceMatrix.setUsage(_),e.add(n);let r=new P,i=new P,a=new m,o=new P,s=new P,c=new Ce;return(e,l,u)=>{a.copy(l.quaternion).slerp(u.quaternion,.5);for(let t=0;t<2;t++){let d=t?-.38:1.112;r.set(0,d,9.8).applyQuaternion(l.quaternion).add(l.position),i.set(0,d,-9.8).applyQuaternion(u.quaternion).add(u.position),o.set(t?.29:1.01,0,0).applyQuaternion(a),s.set(0,t?.191:2.112,0).applyQuaternion(a),c.makeBasis(o,s,i.sub(r)),c.setPosition(r.addScaledVector(i,.5)),n.setMatrixAt(2*(e-1)+t,c)}e===t-1&&(n.instanceMatrix.needsUpdate=!0)}}async function nl(){let e=new D,t=[],n=[];for(let e of[0,1,2]){let t=new D;e&&Qc(t,-1),e>1&&Qc(t,1),n.push(await Ms(t))}for(let r of pc){let i=new D;i.name=`TY `+r.track,e.add(i);let a=[],o=await el(r,1);for(let e=0;e<r.cars;e++){let t=mc(r,e),s=t.end?await el(r,e):o,c=Q(i,0,0,0);c.name=`東急 `+t.number;let l=Q(c,0,0,0,t.reverse?Math.PI:0);l.add(s.body.clone(),n[t.pantos].clone());let u=[],d=vc(r.track,e,r.cars);for(let[e,t]of s.parts.entries()){let n=t.clone();l.add(n),(e<2?-1:1)===d&&u.push(n)}let f=new D,p=t.end?s.art:Hc(r,e);for(let e of[-1,1]){let t=Q(f,e*1.369,0,0,e*Math.PI/2);dr(t,p.sideNumber,8.329*e,1.747,.044,.488,.138),dr(t,p.plate,8.333*e,1.445,.044,.146,.146)}l.add(await Ms(f)),a.push({unit:c,moving:u,side:d})}t.push({r,consist:i,cars:a,join:tl(i,r.cars)})}return e.traverse(e=>{e.castShadow=!1,e instanceof F&&e.material.userData.finish===`coachVinyl`&&(e.receiveShadow=!1)}),{root:e,formations:t}}var rl=P,il=q(5322280,.91,.19),al=q(8865835,.86,.22),ol=q(4806952,.96,0),sl=q(3418398,.94,0),cl=q(2172193,.82,.12),ll=q(8550768,.87,.21),ul=q(0x9a8058,.94,0),dl=q(3221539,.91),fl=q(7440770,.39,.15).clone();fl.side=2,fl.transparent=!0,fl.depthWrite=!1,fl.opacity=.53;function pl(e,t=!1,n=!1){let r=Y(e),i=J(512,384,e=>{e.fillStyle=t?n?`#965854`:`#8c4441`:n?`#9fa498`:`#a5a599`,e.fillRect(0,0,512,384);for(let n=0;n<176;n++){let i=r()*512,a=n%5==0?384:0,o=(.04+.92*r()**2)*(a?-.6:1)*384,s=e.createLinearGradient(i,a,i+3,a+o);if(s.addColorStop(0,[`#342a1edc`,`#965231cb`,`#4347398a`,`#452f2299`][n%4]),s.addColorStop(1,`#52361a00`),e.fillStyle=s,e.fillRect(i,a,1+r()**3*18,o),!(n%4))for(let n=0;n<45;n++){let s=r();e.fillStyle=t?`#b4a99487`:n%2?`#733a1886`:`#4b512aa0`,e.fillRect(i+r()*39-19,a+s*o*.26,r()*10,1+r()*9)}}if(n)for(let t=0;t<79;t++){let n=r()*512,i=52+r()*310,a=e.createLinearGradient(n,0,n+5,i);a.addColorStop(0,t%4?`#343b1ec9`:`#662a1799`),a.addColorStop(.54,`#5b603f47`),a.addColorStop(1,`#505b2700`),e.fillStyle=a,e.fillRect(n,0,1+r()**3*28,i)}for(let t=0;t<8500;t++)e.fillStyle=t%3?`#21230c32`:`#efdec254`,e.fillRect(r()*512,r()*384,1+r()*2,1+r()*3)});return i.roughness=.76,i.metalness=t?.05:.36,i}function ml(e,t,n){if(e.material=fl,t===0)return;let{width:r,height:i}=e.geometry.parameters;if(t===1){let t=Q(e,0,0,.002);for(let e=0;e<6;e++){let n=e*1.047,a=r*(.08+.11*Math.cos(n)),o=i*(.07+.13*Math.sin(n));K(t,ll,.08*r,.07*i,0,a,o,0,.0024,4),K(t,ll,a,o,0,a+.21*r*Math.cos(n+.25),o+.22*i*Math.sin(n+.25),0,.002,4)}return}if(t>=4){e.visible=!1;return}let a=new C;a.moveTo(-r/2,i/2),a.lineTo(-r/2,-i*.37);for(let e=0;e<=13;e++){let t=e/13;a.lineTo(r*(t-.5),i*(.43-n()*.24-.63*(1-t)**7))}a.lineTo(r/2,i/2),e.geometry=new Ne(a),t===3&&(e.rotation.z=Math.PI)}function hl(e,t,n,r,i,a){let o=Y(i+t),s=a?[[1,.21,.94,.04],[.37,1,.05,.86]][t]:[[.02,.48,0,.86],[.46,1,.18,0],[1,.1,.5,1]][t];e.traverse(i=>{if(!(i instanceof F))return;let{x:c,y:l,z:u}=i.position,d=i.material,f=d.color.getHex(),p=Math.abs(i.parent.position.x)>1.36;if(i.userData.slide){let e=fn.findIndex(e=>Math.abs(e+i.userData.side*i.userData.bay)<.01),t=s[e];i.position.x-=i.userData.slide*i.userData.side*.675*t,i.position.z-=.093*t}if(i.name===`glazing`||d.transparent){let e=p&&!i.userData.slide&&Math.abs(c-(a?4.86:0))<.1;ml(i,a&&i.name===`windscreen`?c>0?2:c<-.8?1:3:e?5:Math.floor(o()*6),o)}else if(a&&i.name===`destination`){let e=d.clone();e.color.setHex(6183752),e.emissiveIntensity=0,e.emissiveMap=null,e.roughness=.94,i.material=e}else if(d.emissiveIntensity>0)i.material=cl,i.parent===e&&l>2&&o()<.53&&(i.visible=!1);else if(d.map)i.material=d.clone(),i.material.color.setHex(9339748),i.material.roughness=.87;else if(f===0xc52d43||f===0xe992a9)i.material=r;else if(i.name===`cushion`&&o()<.22){i.visible=!1;let e=i.parent;for(let t=0;t<4;t++)W(e,il,c,.409,u-.18+t*.118,.442,.034,.027);W(e,ul,c-.061,.459,u,.24,.063,.365,.06,.12,.09)}else f===0xb83a5c||f===3430802||f===0xdd6f86||f===6326453?i.material=q(f===3430802?5792103:8412752,.96,0):l<0||f===3749944?i.material=o()<.7?il:al:f===0xc1c5c7||f===0xe9e7e2||f===9672858?i.material=n[Math.floor(o()*n.length)]:d.metalness>.48?i.material=o()<.44?al:ll:(f===0xffe9bf||f===0xd61723)&&(i.material=cl);i.userData.loop!==void 0&&Math.sin(i.userData.loop*10+t)>.24&&(i.visible=!1)})}function gl(e,t){for(let t of[-1,1]){W(e,il,t*1.28,2.405,.03,.14,.12,3.42);for(let n=0;n<10;n++){let r=.18+.44*Math.sin(n*4.72+t)**2;W(e,n%3?ll:al,n*.267-1.2,2.45,t*(1.66-r*.34),.264,.039,r,t*(.38+n%4*.27)),W(e,il,n*.267-1.2,2.25,t*1.63,.035,.037,.41,t*.44)}for(let n=0;n<5;n++){let r=1.08-n*.541;K(e,il,t*1.29,2.46,r,t*(.91+n*.046),2.57-r*.14,r,.044,6)}W(e,dl,0,2.25,t*1.69,2.43,.07,.08),W(e,ll,t*.81,1.99,t*1.53,.27,.025,.69,-t*.76)}e.updateWorldMatrix(!0,!1);let n=(t,n,r)=>new rl(t,n,r).applyMatrix4(e.matrixWorld),r=[n(0,.05,0),n(-.18,.36,.03),n(-.24,1,.06),n(.09,2.03,-.14),n(-.08,2.71,-.24),n(-.21,3.98,.02),n(.07,5.63,.48),n(-.46,7.22,.6),n(.31,9.4,-.1)];t.limb(r,.395,.042,14);for(let e=0;e<10;e++){let i=e*2.4;t.limb([r[1],n(.44*Math.sin(i),.089,.88*Math.cos(i)),n(.84*Math.sin(i),.055,1.73*Math.cos(i))],.117,.014,7)}for(let n=0;n<11;n++){let i=r[5+n%4],a=2.4*n,o=1.82+n%3*.68,s=i.clone().add(new rl(Math.cos(a)*o,1.28,Math.sin(a)*o).applyQuaternion(e.quaternion)),c=i.clone().lerp(s,.49);n%4==0&&(c.y+=.73),t.limb([i,c,s],.147,.021,8),t.cluster(s,1.84,!0,9),t.cluster(c,1.26,!0,5)}t.limb([r[2],n(-.79,1.23,.38),n(-1.47,1.33,.44),n(-1.57,1.77,.78)],.073,.012,7),t.cluster(n(-1.54,1.75,.78),.43,!0,7)}function _l(e){let t=pl(921);for(let n of[-1,1]){W(e,t,n*.971,1.19,9.7,.852,2.422,.073),W(e,il,n*.567,1.111,9.756,.064,2.21,.084);for(let t=0;t<8;t++){let r=9.813+t*.047,i=n*(.564+.009*Math.sin(t)),a=n<0?2.131-.054*t:2.13-t*.016;G(e,t%2?cl:dl,i,2.18-a/2,r,.137,a,.046,.013,-.009*t,.012,.018*n*t),G(e,t%2?cl:dl,0,2.194-.006*t,r,1.25,.094,.052,.012,0,0,-.008*t)}for(let t=0;t<7;t++)K(e,il,n*.703,.142+.327*t,9.736,n*.703,.142+.327*t,9.764,.025,6);for(let t of[.23,1.86])W(e,il,n*1.058,t,9.786,.061,.039,.105);K(e,ll,n*1.058,.23,9.832,n*1.058,1.86,9.832,.022),K(e,il,n*.68,-.155,9.73,n*.68,-.155,10.04,.065),K(e,dl,n*.68,-.155,10.04,n*.67,-.64,10.22,.043),K(e,dl,n*.67,-.64,10.22,n*.5,-.75,10.15,.043),K(e,al,n*.5,-.75,10.15,n*.434,-.712,10.126,.061),W(e,al,.373*n,-.077,9.99,.72,.052,.56,.235,-.07*n,.056*n)}W(e,t,0,2.305,9.7,1.108,.196,.073),W(e,il,0,-.419,9.996,.221,.182,.872),G(e,al,0,-.417,10.425,.474,.301,.24,.045),W(e,cl,0,-.444,10.546,.28,.176,.013),G(e,il,-.156,-.399,10.59,.139,.25,.126,.029);for(let t of[-1,1])K(e,ll,.179*t,-.324,10.52,.179*t,-.324,10.557,.03,6)}function vl(e,t,n){let r=Y((n?9185:1505)+t*450),{blade:i,finish:a}=dc(e,r);function o(e,t,n,a,o=2){for(let s=0;s<11;s++){let c=a*(.66+r()*.67);i(new rl(e,t,n),o,2.4*s+n,c,c*(o===2?.43:.32),.65+.08*s,.28+r()*.14,r()*.8,r()-.5)}}function s(t,n,a,o){let s=new rl(t,n,a);for(let c=1;c<=20;c++){let l=new rl(t+.029*Math.sin(c*.47),n-o*c/20,a+.073*Math.sin(c*.53)+c*.006);c%2==0&&(K(e,ol,s.x,s.y,s.z,l.x,l.y,l.z,.007,4),s=l);let u=.07+.096*r();i(l,0,2.39*c,u,u*.91,-r()*.68,.21,r()*.7,r()-.5)}}for(let i of[-1,1]){for(let t of[-6.67,6.67]){for(let e=0;e<18;e++)o(i*(1.02+.35*r()),-1.23,t+r()*2.6-1.3,.42+r()*.56,e%3?1:2);for(let n of[-1,1])W(e,il,i*.88,-.51,t+n*.46,.46,.073,.53,.08,.2,.18)}for(let a of[-4.86,0,4.86]){for(let t=0;t<10;t++){let n=i*(.79+.24*r()),s=a+.99*(r()-.5);Pn(e,ol,n,.497,s,.093,.012,.11),t<4&&o(n,.503,s,.16+r()*.34,t%2?2:1),W(e,t%2?sl:ul,i*(.77+.28*r()),1.866,s,.071,.009,.052,.14,t*1.33)}t===1&&!n&&(W(e,il,i*.86,.616,a+.281,.056,.278,.049,.45),dr(e,J(256,112,e=>{e.fillStyle=`#8c8064`,e.fillRect(0,0,256,112),e.fillStyle=`#544e3b`,e.font=`bold 30px serif`,e.fillText(`六月の庭`,20,49),e.fillRect(9,74,126,6)}),i*1.178,.955,a+.54,.49,.233,-i*Math.PI/2,-.1,.18))}for(let a=0;a<21;a++){let c=r()*19-9.5;t===2&&Math.abs(c)<1.76||n&&t===1&&Math.abs(c)<1.1||(Pn(e,ol,1.213*i,2.581,c,.113,.038,.135+r()*.36),a%2&&o(1.23*i,2.576,c,.085+r()*.21,1),a%4==0&&K(e,il,i*1.19,2.58,c,i*1.458,2.39,c,.017),s(i*1.437,2.39,c,.24+1.92*r()**2))}for(let t=0;t<46;t++){let n=r()*19-9.5,a=t%2?2.063:.855;if(fn.some(e=>Math.abs(e-n)<.69))continue;let o=.07+r()**3*.47;W(e,t%3?al:ll,i*1.419,a-o*.5,n,.006,o,.006+r()*.022)}}for(let t=0;t<46;t++){let n=r()*18.95-9.5,i=(r()-.5)*1.84;if(Pn(e,t%4==0?ol:sl,i,.043,n,.22+r()*.215,.018+r()*.045,.31+r()*.28),t%2==0&&o(i,.074,n,.19+r()*.36),t%9==0){K(e,ol,i,.06,n,i+.03,.48,n+.045,.006,4);for(let t=0;t<5;t++)Pn(e,q(0xffe6af),i+.03+.022*Math.sin(t*1.26),.484,n+.045+.022*Math.cos(t*1.26),.018,.006,.017)}}for(let t of fn){for(let e of[-1,1])o(e*1.273,.065,t+e*.48,.23,1);Pn(e,q(2636087,.087,.42),0,.054,t+.128,.47,.009,.42)}if(n){for(let n of fn){let a=t?1:-1,s=a*(.24+r()*.31);for(let t=0;t<9;t++){let i=2.4*t,a=.14+r()*.46,c=s+a*Math.sin(i),l=n+Math.cos(i)*a;Pn(e,t%3?sl:ol,c,.072,l,.17,.056,.22),o(c,.114,l,.22+.62*r(),t%3?2:1)}for(let e=0;e<120;e++){let t=r()*6.28,a=.067+r()*.122;i(new rl(r()*2.33-1.16,.049+r()*.018,n+(r()-.5)*1.68),e%2,t,a,a*.57,.085+r()*.11,.14,.1,.19*r()-.095,!0)}let c=Q(e,-a*.46,.073,n+.49,r()-.5);W(c,il,0,0,0,.278,.024,.44);for(let e=0;e<6;e++)W(c,ll,0,.021,e*.061-.15,.248,.023,.022,.42)}for(let n of[-1,1]){for(let i of[-8.63,-5.32,-4.19,-1.39,.72,3.96,5.26,7.97]){let a=.35+r()*1.94,c=i+(r()-.5)*.49;for(let i=-2;i<=2;i++){let l=c+i*.094;if(t===1&&Math.abs(l)<1.11)continue;Pn(e,i%2?ol:sl,1.12*n,2.604,l,.21,.085,.158),o(1.16*n,2.637,l,.15+r()*.46,i%2?1:2);let u=2.43-.043*Math.abs(i);K(e,ol,1.16*n,2.636,l,1.427*n,u,l+.04,.014,5),s(1.44*n,u,l+.04,a*(.36+.6*r()))}}for(let t of[-4.86,0,4.86]){let a=r()>.5?1:-1;for(let o=0;o<14;o++){let c=t+a*(.96-o*.117);Pn(e,ol,n*1.419,.878+r()*.037,c,.044,.052+r()*.052,.114);for(let e=0;e<3;e++)i(new rl(n*1.444,.896,c),0,n>0?e-1:Math.PI+e-1,.07+r()*.159,.111,r()*2-.93,.28,r(),r()-.5);o%5==1&&s(n*1.441,.883,c,.18+r()*.66)}}for(let i=0;i<8;i++){let a=(i-4)*2+.1;if(Math.abs(a)<1.45||!t&&Math.abs(a)<2.8)continue;let s=n*(.74+r()*.22);Pn(e,sl,s,2.64,a,.39,.125,.7);for(let e=0;e<6;e++)o(s,2.737,a+r()-.5,.37+r()*.5,e%2?1:2)}}if(!t){for(let t of[-1,1]){for(let n=0;n<5;n++){let i=t*(1.175-n*.084);K(e,ol,i,2.536,9.91,i,2.48,10.03,.014),s(i,2.48,10.03,.25+r()**2*1.35)}for(let e=0;e<8;e++)o(t*(.72+.064*e),-1.28,10.35+r()*.52,.64+r()*.39,e%2?1:2);K(e,al,t*.24,-.29,9.88,t*.24,-.34,10.17,.065),K(e,il,t*.24,-.34,10.17,t*.173,-.43,10.31,.074)}G(e,al,.02,-.408,10.263,.433,.22,.29,.048),W(e,cl,.07,-.413,10.414,.192,.134,.024)}}else for(let t=0;t<184;t++)W(e,t%3?ul:al,r()*2.42-1.21,.057,r()*19-9.5,.047,.011,.103,.082,t*2.39);if(!t)for(let t of[-1,1]){for(let e=0;e<9;e++)s(1.16*t+r()*.245-t*.139,2.47,10+.027*r(),.47+r()*1.71);for(let e=0;e<9;e++)o(t*r()*1.22,.62,9.987,.086+r()*.18,1);K(e,il,t*.88,2.62,9.74,t*.98,2.41,10.03,.027)}if(t===1){for(let t of[-1,1]){G(e,ll,1.169*t,2.426,0,.438,.168,2.14,.048),W(e,il,.947*t,2.474,0,.065,.139,2.19);for(let n=0;n<8;n++){let i=.11+.29*r();W(e,n%3?ll:al,(n-3.5)*.243,2.463,t*(.99-i*.27),.241,.036,i,t*(.32+r()*.71))}K(e,al,.83*t,2.46,-1.16,.72*t,2.681,.29,.029),K(e,cl,-.91,2.384,.89*t,.92,2.391,.89*t,.036)}for(let t of[-.76,-.52,-.08,.43,.53,.89,-3.78,-4.17])Pn(e,sl,1.018,.507,t,.098,.026,.167),o(.991,.517,t,.48+r()*.53,2),o(.918,.508,t+.073,.24+r()*.29,1);for(let t of[-2.08,-2.21,-2.69,-1.13])Pn(e,sl,.57,.091,t,.24,.063,.197),o(.52,.136,t,.3+r()*.32,2);for(let t of[-1,1]){let n=t*1.39;W(e,ll,.48,2.132,n,.41,.031,.78,.62*t,0,.15),K(e,dl,.34,2.27,n+.37*t,.422,1.83,n-.279*t,.013)}for(let t of[-1,1]){for(let n of[-1,1])K(e,ll,.56*t,2.676,6+n,.56*t,2.94,6+n,.092);K(e,il,.56*t,2.9,5,.51*t,3.19,7.08,.047),K(e,al,.51*t,3.19,7.08,.29*t,2.97,4.69,.039),K(e,il,-.95,3.02,4.61+.16*t,.96,2.87,4.61+.16*t,.031)}for(let e=0;e<7;e++)s(-1.36,1.847,.39+.1*e,.53+r()*.93)}if(t===2){for(let e=0;e<14;e++)s(-1.22+.186*e,2.28,-1.64,.15+.92*r());_l(e);for(let e of[-1,1]){for(let t=0;t<7;t++)s(e*(1.01+r()*.29),2.423,9.84,.37+r()*1.57);for(let e=0;e<9;e++)o((e-4)*.111,.075,9.48,.12+r()*.46)}for(let e=0;e<18;e++)o(.51,.061,.04+e*.14,.57,1)}a()}function yl(e,t,n){let r=cn.find(e=>e.track===n),i=pc.find(e=>e.track===n),a=n===3,o=Q(e,Ia(n,r.centres[0]),0,0);o.name=r.name;let s=(a?[733,859,187]:[29,311,618]).map(e=>pl(e,!1,a)),c=pl(a?819:655,!0,a);for(let[e,n]of r.centres.entries()){let l=a?e:i.cars-1-e,{body:u,art:d}=$c(i,l,e===2?`tree`:e===1&&`vent`);u.name=`car:`+mc(i,l).number,u.position.z=n;let f=e===0?r.facing:-r.facing;if(u.rotation.y=f<0?Math.PI:0,o.add(u),a)for(let e of[-1,1]){let t=Q(u,e*1.369,0,0,e*Math.PI/2);dr(t,d.sideNumber,8.329*e,1.747,.044,.488,.138),dr(t,d.plate,8.333*e,1.445,.044,.146,.146)}hl(u,e,s,c,r.seed,a),vl(u,e,a),e===2&&gl(u,t),e&&W(o,dl,0,1.14,(n+r.centres[e-1])/2,1.12,2.075,.478)}}var bl=Math.PI*2;function xl(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t.getContext(`2d`)}function Sl(){let e=xl(512),t=Y(4432);e.fillStyle=`#534538`,e.fillRect(0,0,512,512);for(let n=0;n<440;n++){let n=t()*512,r=t()*bl,i=1+22*t()**3,a=12+t()*145,o=t()*512,s=t()<.48?`#231d13`:`#9e9071`;e.globalAlpha=.14+t()*.39;for(let c=0;c<a;c+=2){let l=(o+c)%512,u=n+Math.sin(l*bl/128+r)*4+7*Math.sin(l*bl/512),d=i*Math.sin(c*Math.PI/a)*.5+t()*2;e.fillStyle=s,e.fillRect(u-d,l,2*d,3),e.fillStyle=`#271e13`,e.fillRect(u-d,l,1.1,2.2)}}for(let n=0;n<570;n++){let n=t()*512,r=t()*512;e.globalAlpha=t()*.43+.1,e.fillStyle=t()<.66?`#838554`:`#bbbd9b`;for(let i=0;i<16;i++)e.fillRect(n+t()*10,r+t()*13,1+t()*3,2)}let n=new be(e.canvas);n.colorSpace=x,n.wrapS=n.wrapT=c,n.anisotropy=4;let r=new T({map:n,roughness:.91});return r.userData.organic=!0,r}function Cl(e,t,n){let r=[85,77,97,81][n];function i(n,i,a,o){let s=o*(.135+.24*t()),c=t()*.67-.33,l=22+21*t()+7*(1-i/768),u=r+t()*19-8;e.save(),e.translate(n,i),e.rotate(a),e.strokeStyle=`#524a21`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,0),e.lineTo(s*c,-.24*o),e.stroke(),e.translate(s*c,-.21*o);for(let n of[-1,1])e.fillStyle=`hsl(${u+n*3},${42+t()*23}%,${l+n*4}%)`,e.beginPath(),e.moveTo(-n*.65,0),e.bezierCurveTo(n*s,-.13*o,n*s+c*s,-.55*o,c*s,-o),e.quadraticCurveTo(s*c*.18-n,-.6*o,-n*.65,0),e.fill();e.restore()}function a(n,r,o,s,c){e.strokeStyle=c>1?`#443620`:`#66552b`,e.lineWidth=1.2+c*c*.64;let l=Math.sin(o)*s,u=-Math.cos(o)*s,d=(t()-.5)*.17;if(e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(n+.5*l+d*u,r+.5*u-d*l,n+l,r+u),e.stroke(),c===0){for(let e=0;e<7;e++){let a=.14+.134*e,s=2*(1-a)*a*d;i(n+l*a+s*u,r+u*a-s*l,o+(e%2?-1:1)*(.48+t()*.98),19+t()*23)}i(n+l,r+u,o,25+t()*23);return}let f=c===1?5:3;for(let e=0;e<f;e++){let i=(e+1.7)/(f+.7),p=e===f-1?t()*.47-.235:(e%2?-1:1)*(.46+t()*.68),m=2*(1-i)*i*d;a(n+l*i+m*u,r+u*i-m*l,o*.87+p,s*(.55+t()*.21),c-1)}}e.lineCap=`round`;for(let e of[-1,1,0])a(384,760,e*(.61+t()*.26)+(n-1.5)*.084,e===0?239:192,3)}function wl(){let e=xl(1536),t=Y(21621);for(let n=0;n<4;n++)e.save(),e.translate(n%2*768,(n>>1)*768),e.beginPath(),e.rect(5,5,758,758),e.clip(),Cl(e,t,n),e.restore();let n=new be(e.canvas);n.colorSpace=x,n.anisotropy=4;let r=new T({map:n,vertexColors:!0,side:2,alphaTest:.31,roughness:.83});return r.userData={organic:!0,sway:!0,finish:`crown`},r}function Tl(e,t,n,r=3){e.setAttribute(t,new g(n,r))}function El(e,t){let n=new De,r=[],i=[],a=[],o=[],s=t?2:1;for(let n=0;n<=s;n++)for(let c=0;c<=s;c++){let l=c/s,u=n/s,d=l-.5;r.push(d,u,t?d*d*.44-u*u*.21:0),i.push((l+e%2)/2,(u+1-(e>>1))/2);let f=.37+.63*u;a.push(f,f,f);let p=n*(s+1)+c;c&&n&&o.push(p-s-2,p-s-1,p,p-s-2,p,p-1)}return Tl(n,`position`,r),Tl(n,`uv`,i,2),Tl(n,`color`,a),n.setIndex(o),n.computeVertexNormals(),n}function Dl(e,t,n,r){let i=new De,a=[],o=[],s=[],c=0,l=new P,u=new P,d=new P,f=new P(1,0,0);Math.abs(e[1].clone().sub(e[0]).normalize().x)>.85&&f.set(0,0,1);for(let i=0;i<e.length;i++){let p=i/(e.length-1),m=n+(t-n)*(1-p)**1.3;i>0&&(c+=e[i].distanceTo(e[i-1])),l.subVectors(e[Math.min(i+1,e.length-1)],e[Math.max(i-1,0)]).normalize(),d.crossVectors(l,f).normalize(),f.crossVectors(d,l).normalize();for(let n=0;n<=r;n++){let l=bl*n/r,h=m*(1+.105*Math.cos(5*l+p*1.86)+.087*Math.sin(3*l+p));if(u.copy(e[i]).addScaledVector(f,h*Math.cos(l)).addScaledVector(d,h*Math.sin(l)),a.push(u.x,u.y,u.z),o.push(n/r,c/(t*4+.75)),n&&i){let e=i*(r+1)+n;s.push(e-r-2,e-r-1,e,e-r-2,e,e-1)}}}return Tl(i,`position`,a),Tl(i,`uv`,o,2),i.setIndex(s),i.computeVertexNormals(),i}function Ol(e){let t=Y(62631),n=Sl(),r=wl(),i=Array.from({length:8},(e,t)=>El(t%4,t>=4)),a=new P(0,1,0),o=new P,s=new P,c=new me,l=(e,n)=>e+t()*(n-e);function u(t,r,i,a){e.add(new F(Dl(t,r,i,a),n))}function d(e){let t=ln(e.position.z,2*e.scale.y)&&Math.abs(e.position.x+5.815)<1.55+2*e.scale.y;if(!t&&(Math.abs(e.position.z)>108||Math.abs(e.position.x)>4.3+1.6*e.scale.y))return!1;if(e.updateMatrix(),t){e.geometry.boundingBox||e.geometry.computeBoundingBox(),c.copy(e.geometry.boundingBox).applyMatrix4(e.matrix);let{min:t,max:n}=c;if(n.x>-5.815-1.52&&t.x<-4.295&&t.y<3.16&&(ln(t.z,.45)||ln(n.z,.45)))return!0}let n=e.geometry.attributes.position;for(let t=0;t<n.count;t++)if(s.fromBufferAttribute(n,t).applyMatrix4(e.matrix),Math.abs(s.x)<4.3&&s.y<4.34)return!0;return!1}function f(n,s,c,u,f=0){let p=t()*bl;for(let m=0;m<u;m++){let u=p+m*2.4,h=l(.14,1.65)+f,g=l(.69,1.2)*s,_=i[(c?4:0)+Math.floor(t()*4)],v=new F(_,r);o.set(Math.sin(h)*Math.cos(u),Math.cos(h),Math.sin(h)*Math.sin(u)),v.quaternion.setFromUnitVectors(a,o),v.rotateY(l(-1.6,1.6)),v.position.copy(n),v.scale.set(g*l(.73,1.31),g,g),d(v)||e.add(v)}}function p(e,n){for(let r=0;r<9;r++){let i=r*bl/9+t()*.24,o=[e.clone().addScaledVector(a,.82*n)];for(let r=1;r<=4;r++){let a=r*.51*n,s=i+t()*.29;o.push(new P(e.x+a*Math.cos(s),e.y+(.76/r-r*.069)*n,e.z+a*Math.sin(s)))}u(o,.185*n,.01,7)}}function m(e,n,r){let i=e.map(e=>new P(...e));u(i,n,.025,8),f(i[i.length-1],r,!0,7);for(let e=0;e<8;e++){let a=e*2.4+t()*.48,o=i[1+e%(i.length-1)],s=l(.35,.96)*r,c=o.clone().add(new P(.51*s*Math.sin(a),s*l(-.19,.25),.51*s*Math.cos(a))),d=o.clone().add(new P(s*Math.sin(a),s*l(.19,.78),s*Math.cos(a)));u([o,c,d],n*.285,.008,5),t()<.94&&f(d,r*l(.53,.9),!0,4)}}function h(e,t,n,r){let i=(i,a,o)=>[e+i*n,-1.52+a*n,t+o*n*r],o=[i(0,-.12,0),i(.05,.19,.05),i(.16,.78,.06),i(-.03,1.49,-.16),i(-.49,2.6,-.81),i(-.61,3.44,-1.24),i(-.43,4.22,-1.53),i(-.27,4.94,-1.57),i(-.34,5.52,-1.14),i(-.78,6.44,-.81),i(-.66,7.44,-.67),i(-.16,8.21,-.93),i(-.47,9.03,-.55)],s=o.map(e=>new P(...e));u(s,.485*n,.07,15),p(s[0],n),m([o[5],i(-1.32,4.15,-1.1),i(-2.02,4.55,-.71),i(-2.28,4.73,-.15),i(-2.39,5.21,.32)],.206*n,1.15*n),m([o[6],i(.19,4.52,-2.27),i(.64,4.75,-3.37),i(.75,5.53,-4.24)],.17*n,1.7*n),m([o[7],i(.46,5.2,-1.93),i(1.29,5.09,-2.66),i(2.29,5.81,-3.27)],.149*n,1.42*n),m([o[7],i(-1.14,5.45,-2.36),i(-1.88,5.61,-3.47),i(-2.42,6.45,-3.82)],.163*n,1.68*n),m([o[8],i(-1.05,5.73,-.04),i(-1.84,5.32,.72),i(-2.06,5.52,1.63)],.143*n,1.35*n);for(let e=0;e<6;e++){let t=2.4*e,r=s[8+e%4],i=new P(Math.cos(t)*n,l(.18,.54)*n,Math.sin(t)*n),o=r.clone().addScaledVector(i,1.39),c=r.clone().addScaledVector(i,2.69).addScaledVector(a,n);m([r.toArray(),o.toArray(),c.toArray()],.14*n,1.85*n)}f(s[12],1.91*n,!0,11);for(let e=1;e<5;e++)f(s[e],.56*n,!0,5)}function g(e,n,r,i,a=!1){let o=[],s=l(-.133,.133),c=t()*bl,d=i*l(.017,.041);for(let t=0;t<=6;t++){let a=t/6;o.push(new P(e+i*a*(s+.053*Math.sin(c+t*1.45)),n+i*a*.86,r+a*i*.079*Math.cos(c+t)))}u(o,d,d*.115,a?5:8);let p=a?7:13,m=l(.18,.33)*i;for(let t=0;t<p;t++){let n=t/p,r=o[2+Math.floor(n*4)],s=c+t*2.4,h=m*l(.71,1.21)*(1-n*.56),g=r.clone().add(new P(h*Math.cos(s),i*l(.115,.235),h*Math.sin(s)));e<-7.5&&ln(g.z,4)&&Math.min(r.y,g.y)<3.7&&(g.x=Math.min(g.x,-7.63));let _=r.clone().lerp(g,.55);_.y-=.065*i,u([r,_,g],d*(.51-n*.23),d*.053,a?4:5),f(g,i*l(.19,.29),!1,a?5:7),!a&&t%2==0&&f(_,i*.19,!1,4)}f(o[6],i*.257,!1,7)}function _(e){u(e,.051,.018,5)}return{tree:g,trackTree:h,cluster:f,vine:_,limb:u,branch:m}}var kl=q(7433054,.91,.06),Al=q(4928550,.76,.52),jl=q(2697249,.93,.03);function Ml(e,t,n){let r=e.scale.x,i=e.scale.y,a=new D;a.position.copy(e.position),a.quaternion.copy(e.quaternion),e.parent.add(a),e.visible=!1,W(a,jl,0,0,-1.61,r,i,.17),W(a,kl,0,-i/2+.11,-.78,r,.22,1.72);for(let e of[-1,1])W(a,jl,e*(r*.5-.09),0,-.88,.16,i,1.48),(!n||t()<.58)&&W(a,kl,e*(r*.5-.09),0,-.09,.18,i,.26);let o=n?.12:.38,s=[],c=[];for(let e=0;e<=10;e++){let n=(e/10-.5)*r,a=i*(-.42+t()*o+.064*Math.abs(e-5));s.push(n,-.49*i,0,n,a,-.08*t()),e&&c.push(e*2-2,e*2,e*2+1,e*2-2,e*2+1,e*2-1)}let l=new De;l.setAttribute(`position`,new g(s,3)),l.setIndex(c),l.computeVertexNormals(),a.add(new F(l,kl)),n||(W(a,Al,0,i*.31,-.05,r,.094,.11),W(a,Al,t()-.5,.12,-.06,.08,i*.68,.08,-.19,0,t()*.27));for(let e=0;e<3;e++){let e=(t()-.5)*r;K(a,Al,e,-.38*i,-.072,e+t()*.37,-.51+t()*1.16,.33*t(),.019,4)}}function Nl(e,t,n,r,i,a,o,s){let c=t*.5,l=(c-a)*i,d=new C().moveTo(-c*i,0).lineTo(l,0);for(let t=1;t<=12;t++){let n=t/12,c=l+i*(a*n+(s()-.5)*.51),u=o*(.53*Math.sqrt(n)+.47*n)+s()*.37;d.lineTo(c,u),t%2==1&&K(e,Al,c,r,-u-.42,c+.04,r+s()*.5-.3,-u+.54,.022,4)}d.lineTo(c*i,o+.41).lineTo(c*i,n).lineTo(-c*i,n).closePath();let f=new F(new u(d,{depth:.24,bevelEnabled:!1}),kl);f.rotation.x=-Math.PI/2,f.position.y=r-.13,e.add(f),W(e,kl,l,r-1.38,-.066,.22,2.79,.28),W(e,kl,c*i,r-1.35,-o,.29,2.84,.33);for(let t=0;t<4;t++){let t=l+s()*.15;K(e,Al,t,r-.05,-.04,t+s()*.28,r+.32+s()*.75,-.16,.02,4)}}function Pl(e,t,n){let r=e.children[0];if(!(r instanceof F)||!r.material.metalnessMap||Math.abs(r.rotation.y-Math.PI)>.01)return;let i=r.scale.x,a=r.scale.y,o=-r.position.z,s=!!e.userData.infill||Math.abs(e.position.x)<38,c=[...e.children].filter(e=>e instanceof F),l=c.find(e=>e.material===r.material&&Math.abs(e.position.z)<.001&&e!==r);if(!l||o<7)return;let u=l.scale.y,d=n()<.5?-1:1,f=l.scale.x*(i>9&&n()<.4?2:1),p=o/Math.round(o/3.43),m=n()<.46,h=e.position.z,g=e.position.x>0&&h>-55&&h<-9,_=n()<.76;for(let e of c){let{x:t,y:o,z:c}=e.position;if(e===r)continue;let l=d*t>i/2-f-.04&&c>-p-.02;if(e.material===r.material)m&&l&&o>a-u?Ml(e,n,!0):s&&o>4&&Math.abs(t)<=i/2&&n()<.13&&Ml(e,n,!1);else if(m&&(o>=a||o>a-u&&l))e.visible=!1;else if(_&&e.material instanceof T&&e.material.polygonOffset&&e.material.map&&e.geometry.type===`PlaneGeometry`&&(e.visible=!1),m&&o+e.scale.y/2>=a&&l&&e.scale.y>u+.2){let t=Math.min(u,e.scale.y-.13);e.scale.y-=t,e.position.y-=t*.5}}m&&Nl(e,i,o,a,d,f,p,n);let v=a+e.position.y,y=(t,n,r)=>new P(t,n,r).applyQuaternion(e.quaternion).add(e.position);if(n()<(s?.73:.42)){let e=y(-d*i*.27,a+.07,-o*.39),r=g?1.1+n()*1.2:2.2+n()*4.35;t.tree(e.x,e.y,e.z,r,!0)}if(s)for(let r=0;r<8;r++){let o=(n()-.5)*(i-.36),s=m&&d*o>i/2-f?a-u+.15:a+.34,c=.72+n()*1.29,l=y(o,s,-.17);if(t.cluster(l,c,!1,6),r%2==0)continue;let p=Math.floor(3+6*n()),h=y(o,s,.35),g=[l,h.clone()];for(let r=0;r<p;r++)h.x-=Math.sign(e.position.x)*.071,h.y=Math.min(v+.33,h.y)-.52,h.z+=n()*.37-.185,g.push(h.clone()),t.cluster(h,c*(1-.69*r/p),!1,4,1.72);t.vine(g)}}function Fl(e,t){for(let n of[1,-1]){let r=n>0?24.43:-8.36;for(let i=0;i<2;i++)for(let a=-129;a<130;a+=4.3+t()*6.7){let o=1.57+i*3.95+t()*1.93,s=Math.abs(Eo(r+n*o,a))<8.5;if(s)continue;let c=s?9.82+t()*2.93:11.75+t()*7.53;e.tree(r+n*o,-7.5,a,c,i>0||Math.abs(a)>56)}for(let i=-102;i<103;i+=1.43+t()*3.89){let a=t()<.21&&!(n>0&&i>-7&&i<9),o=new P(r,.04,i);a&&e.tree(o.x,o.y,o.z,1.86+t()*2.89,!0);for(let n=0;n<3;n++)e.cluster(o,.56+t()*1.1,!0,6),o.z+=.33+t()*.49;(a||t()<.37)&&(o.x-=.21*n,e.cluster(o,1.27,!0,5,1.65))}}}function Il(e){let t=new D,n=Ol(t),r=Y(205814);n.trackTree(7.65,-56.62,1.04,1),n.trackTree(7.86,56.82,.88,-1);for(let t of e.children)t instanceof D&&t.name.startsWith(`block:`)&&!t.userData.infill&&Pl(t,n,r);Fl(n,r);for(let[e,t,r]of[[7.5,-47.25,8.56],[8.31,-29.08,4.8],[7.89,24.63,8.92],[7.14,41.45,6.45],[-7.48,10.2,8.32],[-7.11,34.05,8.04],[6.1,-72.4,12],[-6.92,44.6,9.34],[10.7,-53,9.8],[22.4,27,14.5],[22.9,-69,12.6],[9.7,74,10.1],[22,-98,11],[6.32,93,8.2],[-6.74,-95,13.3],[11.34,-93,10.3],[21.8,94,12.8],[11.04,-19,10.8]])n.tree(e,-1.47,t,r);for(let e of[0,16.06])for(let t of e?[-91,-65,71,90]:[-90,-68,68,89]){let i=e+(t%2?1:-1)*.93;n.tree(i,0,t,6.2+r()*3.4,!0),Ln(i,t,.84,.84),Fn[Fn.length-1].future=!0}for(let e of[-1,1])for(let t of[3,6])for(let i=0;i<24;i++){let a=e*(108+4.7*i+r()*2.3),o=t===3?-1:1,s=Ia(t,a)+o*(1.23+r()*.62),c=Fa(a)-1.39;i%4==1&&n.tree(s,c,a,3.1+6.8*r(),!0);for(let e=0;e<4;e++)n.cluster(new P(s-r()*o,c,a+e*.7),.67+r()*1.38,!0,4);i<11&&n.cluster(new P(s-3.45*o,c,a+r()),1.1,!0,5)}yl(e,n,4),Ll(n,t);let i=Y(7102);for(let t of e.children)t instanceof D&&t.userData.infill&&Pl(t,n,i);for(let[t,r]of[[-29,-90.7],[-25,-63.4],[-26.7,12.45],[-30.4,87.9],[-34,107.6]]){let a=Oo(r)+.035;n.tree(t,a,r,4.45+i()*3.25,!0);for(let e=0;e<5;e++)n.cluster(new P(t+e*.87,a,r),.48+i(),!0,5);for(let n=0;n<8;n++)W(e,jl,t+n*.61,a+.004,r+.14*Math.sin(n),.71,.008,.037,0,(i()-.5)*.6)}e.add(t),yl(e,n,3)}function Ll(e,t){let n=Y(43117),{blade:r,finish:i}=dc(t,n),a=P;for(let t of[-1,1]){for(let i=108;i<224;i+=.49+n()*.77){let o=i*t,s=Fa(o)-1.344,c=Ia(4,o)+2.17,l=2.4*Math.sin(.093*i+t);for(let t=0;t<4;t++){let u=t===0?c+l:Ia(3+Math.floor(n()*4),o)+n()*1.53-.76,d=.17+n()**2*.67+Math.max(0,i-119)*.006,f=new a(u,s,o+n()*.5),p=i<149?9:5;for(let e=0;e<p;e++)r(f,t%3==0?2:1,2.4*e+o,d*(.62+n()*.66),d*.22,.72+.76*e/p,.26,n()*.68,n()-.5);t===0&&i>117&&e.cluster(f,d+.62,!1,5)}}for(let r=109;r<215;r+=1.46+n()*2.16){let i=r*t,o=Fa(i)-1.32;for(let s of[3,4,5,6]){if(Math.sin(r*.178+s*4+t)<-.32)continue;let c=Ia(s,i)+(n()-.5)*1.34,l=(.54+n()*.86)*Math.min(2.7,.69+(r-108)*.041);e.cluster(new a(c,o+l*.29,i),l,!0,7);for(let t=0;t<4;t++)e.cluster(new a(c+.6*Math.sin(t*2.4),o+.15,i+.52*t),l*.56,!1,4)}if(r>140&&r<195){let t=Ia(n()<.5?3:4,i)+.6;e.tree(t,o,i,1.4+n()*(r<161?1.9:6.4),!0)}}for(let i of[-1,1])for(let o=109.8;o<151;o+=.86+n()*1.51){let s=o*t,c=Fa(s)-1.11,l=(Ia(i<0?3:6,s)+Ia(i<0?4:5,s))/2+i*.49*Math.cos(o*.53),u=.35+.9*n()+Math.max(0,o-123)*.039;e.cluster(new a(l,c+u*.18,s),u,!0,7),o>129&&n()<.37&&e.tree(l,c,s,1.3+n()*2.9,!0);for(let e=0;e<12;e++)r(new a(l,c,s),2,2.4*e,u*(.46+n()*.31),.213*u,.78+.057*e,.25,n()*.91)}for(let r=123;r<462;r+=2.34+n()*4.9){let i=r*t,o=Fa(i)-1.34,s=Ia(n()<.5?4:5,i)+n()*2.3-1.15,c=r<154?1.46*n()+.75:r<246?3.18+n()*6.23:6.31+n()*8.3;if((r<260||n()<.37)&&e.tree(s,o,i,c,!0),r>201)for(let t of[-1,1]){let s=Ia(t===-1?4:5,i)+t*1.64,c=(r>315?5.6:3.86)+n()*2.4,l=new a(s,o+c*.93,i);e.limb([new a(s,o,i),l],.16,.043,5),e.cluster(l,c,!1,r>310?6:9),e.cluster(new a(s,o+c*.38,i),c*.76,!1,5)}if(r<233&&n()<.3){let t=new a(s,o,i),n=new a(s-1.96,o+.32,i+3.32);e.limb([t,t.clone().lerp(n,.63),n],.148,.062,6),e.limb([n,new a(n.x-.9,o+1.8,n.z+.18)],.063,.01,5),e.vine([n,new a(n.x+.25,o+.19,n.z+.82),new a(n.x-.37,o+.05,n.z+1)])}}}i()}var Rl=q(2039838,.89,.09),zl=q(8601893,.87,.24),Bl=q(6705989,.69,.49),Vl=q(0xaeab96,.73,.24),Hl=q(9531471,.66,.43),Ul=q(2697512,.68,.38),Wl=q(7374980,.27,.46),Gl=[Rl,zl,Hl,Ul,q(2638144,.81,.14)];function Kl(e,t,n,...r){let i=new ke(r.map(e=>new P(...e)));e.add(new F(new te(i,r.length*3,n,5),t))}function ql(e,t,n,r,i=.016){if(!(e.geometry instanceof v))return;let{width:a,height:o}=e.geometry.parameters,s=Math.max(8,Math.round(33*a)),c=[],l=[],u=[],d=r()*6;for(let e=0;e<=s;e++){let f=e/s,p=(f-.5)*a,m=ce.lerp(t,n,f),h=(.43*Math.sin(d+f*11)+r()-.52)*Math.min(.14,m*.65),g=Math.min(1,Math.max(.006,m+h));for(let t=0;t<3;t++){let n=g*t*.5,a=i*(.22+.35*Math.cos(f*17+d)+r()*.44);if(c.push(p,(.5-n)*o,Math.max(0,a)*(t*.5)**3),l.push(f,1-n),!e||!t)continue;let s=e*3+t;u.push(s-4,s-3,s-1,s-3,s,s-1)}}let f=new De;f.setAttribute(`position`,new g(c,3)),f.setAttribute(`uv`,new g(l,2)),f.setIndex(u),f.computeVertexNormals(),e.geometry=f}function Jl(e,t,n,r,i){let a=new C(n.map(([e,t])=>new Oe(e,t))),o=new u(a,{depth:i,bevelEnabled:!1}),s=new F(o,t);return s.position.z=r,e.add(s),s}function Yl(e,t){for(let n of[-1,1]){let r=.554*n;for(let i=0;i<7;i++){if(t()<.32)continue;let a=.887+i*.118;Jl(e,Wl,[[r,a],[r,a+.117],[r-n*.017,a+.104],[r-n*(.026+t()*.083),a+.026+t()*.081],[r-n*.017,a+.023]],.429,.004)}}for(let n=0;n<28;n++){let r=.009+t()**2*.061,i=Jl(e,n%3==0?Bl:Wl,[[0,0],[r,r*.21],[r*.76,r*.47],[-r*.4,r*.83]],0,.003);i.position.set((t()-.5)*1.28,.004+t()*.004,.491+t()**3*.43),i.rotation.set(-Math.PI/2,.03*t(),t()*6)}}function Xl(e,t,n,r){let i=t.filter(e=>e.position.y>.895&&e.position.y<1.75&&e.position.z>.305);for(let e of i)e instanceof F&&e.material.transparent&&(e.visible=!1);for(let t=0;t<3;t++){let a=.953+.268*t,o=Q(e,-.548,a,.349),s=n&&t===1?-.19:-.028*r(),c=Array.from({length:12},()=>r()<(n?t===2?.54:.78:.44));for(let e of i){let i=e.position;i.y<a-.066||i.y>a+.202||Math.abs(i.x)>.548||!e.visible||(Math.abs(i.z-.367)<.001?(c[Math.round(i.x/1.1*12+5.5)]||s<-.1)&&(e.visible=!1):i.z>.45&&r()<.62?e.visible=!1:e instanceof F&&e.geometry instanceof v&&(n&&t!==2?e.visible=!1:t===1&&ql(e,1,.1,r,.005)),i.sub(o.position),o.add(e))}o.rotation.set(s*1.46,0,s);for(let e=0;e<5;e++){let e=.017+r()*.032;W(o,Bl,r()*1.03+.026,.011,.037,e,.008,.06,0,r()*.41)}}W(e,Ul,0,1.322,.276,1.112,.856,.009);for(let t=-5;t<=5;t++){let n=t*.102;W(e,Bl,n,1.307,.288,.009,.788,.018);for(let t of[1.07,1.36,1.612])W(e,Rl,n+.021,t,.282,.014,.057,.004)}for(let t=0;t<(n?6:2);t++){let n=r()*.931-.47,i=1.63-r()*.59;Kl(e,Gl[t%5],.004+r()*.004,[n,1.738,.386],[n+.013,1.662,.379],[n+.042,i+.01,.449],[n+.008,i-.065,.469],[n-.029,i-.043,.489]),K(e,Hl,n-.029,i-.043,.489,n-.041,i-.04,.493,.003)}Yl(e,r)}function Zl(e,t){W(e,Rl,0,.496,.278,1.192,.807,.011);for(let t of[-1,1]){W(e,Bl,.596*t,.478,.349,.028,.805,.185),W(e,zl,.579*t,.478,.437,.048,.819,.021);for(let n=0;n<6;n++)W(e,Rl,.58*t,.146+n*.126,.448,.018,.048,.006)}W(e,Bl,0,.105,.351,1.18,.037,.152),W(e,Bl,0,.858,.408,1.164,.042,.038);for(let t=0;t<17;t++)W(e,Ul,-.504+t*.026,.536,.307,.017,.477,.04);for(let t=0;t<10;t++){let n=.339+t*.044;K(e,Bl,-.521,n,.342,-.075,n,.342,.012);let r=t%2?.448:0;t!==9&&Kl(e,Hl,.009,[r-.521,n,.342],[r-.541+t%2*.04,n+.023,.342],[r-.521,n+.044,.342])}let n=Q(e,.257,.554,.309);K(n,Ul,0,0,-.015,0,0,.007,.214,32);for(let e=0;e<7;e++){if(e===5)continue;let t=Q(n,0,0,.022);t.rotation.z=e*Math.PI*2/7,W(t,Bl,.098,.014,0,.167,.055,.012,.41,0,.17)}K(n,zl,0,0,0,0,0,.061,.051,14);for(let e=1;e<=6;e++){let t=new F(new ne(e*.035,.0036,5,28,e===6?Math.PI*1.63:Math.PI*2),Bl);t.position.z=.064+e*.001,n.add(t)}for(let e=0;e<5;e++){let t=e*2*Math.PI/5;K(n,Bl,0,0,.071,.21*Math.cos(t),.21*Math.sin(t),.071,.005)}W(e,Ul,.048,.216,.31,.846,.128,.048);for(let n=0;n<5;n++){let r=.453-n*.037;W(e,Hl,r,.217,.347,.013,.041,.026),Kl(e,Gl[n],.007,[r,.22,.348],[r,.186,.39],[r-.044,.125,.414],[r-.108,.137,.391],[r-.112,.211+t()*.12,.369])}for(let n=0;n<7;n++){let r=.539-n*.013;Kl(e,Gl[n%5],.005,[r,.84,.329],[r-.033,.795,.389],[r-.19,.789-t()*.07,.445],[r-.41,.45+t()*.24,.499],[r-.467,.434+t()*.19,.475])}}function Ql(e,t,n){let r=Q(e,-.602,.087,.45,-.103);r.rotation.z=-.064,Jl(r,t,[[0,0],[1.181,0],[1.175,.064],[.9,.079],[.885,.055],[.821,.116],[.786,.082],[.69,.093],[.603,.1],[.52,.119],[.434,.226],[.423,.163],[.336,.275],[.343,.231],[.243,.352],[.24,.498],[.201,.524],[.214,.598],[.174,.611],[.15,.78],[0,.78]],0,.021);for(let e of[.14,.684])K(r,zl,0,e-.052,.015,0,e+.05,.015,.016),W(r,zl,.038,e,.027,.071,.041,.01),K(r,Ul,.055,e,.029,.055,e,.04,.008);for(let e=0;e<9;e++)W(r,Rl,.132+e*.083,.046,.023,.062,.009,.003);for(let e=0;e<10;e++){let e=.2+n()*.37,t=.005+n()*.017;W(r,zl,.053+n()*.112,e,.022,t,.011,.006,0,0,n()*1.6)}let i=Q(e,.231,.099,.543);i.rotation.set(-.51,-.13,-.105);for(let e=-3;e<=3;e++)W(i,Bl,0,e*.018,0,.578,.006,.012,0,n()*.04);for(let e=-2;e<=2;e++)W(i,zl,e*.131,0,.004,.013,.134,.018)}function $l(e,t){let n=e.position.z===4.55,r=e.children.slice(),i=Vl;for(let e of r){if(!(e instanceof F))continue;let{x:r,y:a,z:o}=e.position;e.geometry instanceof v&&Math.abs(r)>.6&&(a<1||n?e.visible=!1:ql(e,.32,.85,t,.004)),a===.481&&(i=e.material),a>.112&&a<.89&&o>.3&&((n||e.geometry instanceof v&&a>.665)&&(e.visible=!1),!n&&a===.421&&(e.rotation.x=.89),!n&&Math.abs(a-.619)<.008&&(e.visible=!1)),a===1.794&&(n?(e.position.z=.483,ql(e,.96,.47,t,.007)):ql(e,.92,.39,t,.005))}if(Xl(e,r,n,t),n){Zl(e,t),Ql(e,i,t),W(e,Bl,0,1.793,.462,1.165,.101,.012),W(e,Rl,0,1.793,.471,.924,.059,.008);for(let n=0;n<22;n++)W(e,zl,n*.039-.417,1.793,.476,.006,.062,.007,0,0,t()-.5)}else{W(e,Ul,.266,.692,.534,.155,.209,.005);for(let n=0;n<3;n++)Kl(e,Gl[n],.005,[.437,.626,.501],[.438,.564,.551],[.45-n*.024,.425,.559],[.442-n*.029,.36+t()*.12,.512]);W(e,Bl,-.214,.709,.447,.645,.208,.011);for(let t=0;t<7;t++)W(e,Ul,-.212,.631+t*.024,.454,.505,.009,.007)}}function eu(e,t){let n=e.position.z>0,r=Q(e,-.309,.127,.302,n?-.145:-.074);for(let i of e.children.slice()){if(!(i instanceof F))continue;let{x:e,y:a,z:o}=i.position;i.geometry instanceof v?ql(i,n?.78:.24,.12,t,.009):a===.376||a===.598?(i.position.sub(r.position),r.add(i)):a===.909&&e>0||a===.552?i.visible=!1:a===.58&&(i.scale.y=.43,i.position.y=.852),a===.651&&(i.rotation.z=.098),Math.abs(e)>.324&&a<.69&&n&&e<0&&(i.visible=!1)}if(W(e,Ul,0,1.042,0,.64,.058,.553),W(e,Ul,0,.533,-.266,.64,1.005,.028),W(e,Ul,.307,.527,0,.031,.994,.542),W(e,Bl,-.307,.83,0,.034,.39,.552),W(e,zl,-.311,.526,.25,.022,.986,.039),W(e,Bl,-.31,.52,-.239,.026,.958,.068),W(e,Ul,0,.542,.014,.53,.197,.477),K(e,Rl,.141,.908,.284,.141,.908,.289,.084,24),Kl(e,zl,.012,[.219,.956,.299],[.125,.999,.319],[.052,.904,.336],[.102,.836,.345],[.181,.842,.358]),!n)W(e,Bl,-.307,.361,0,.032,.557,.547);else{let t=Q(e,-.318,.077,-.217,-.15);Jl(t,Bl,[[0,0],[.436,0],[.436,.067],[.32,.144],[.296,.112],[.166,.23],[.128,.216],[.04,.329],[0,.293]],0,.008).rotation.y=-Math.PI/2}for(let n=0;n<10;n++){let r=t()*.335-.216,i=t()*.265-.149,a=Q(e,r,.132+Math.floor(n/4)*.071,i,t()*2);K(a,n%2?zl:Bl,-.052,0,0,.047,0,0,.034,10),K(a,Vl,-.057,0,0,-.052,0,0,.032,10),K(a,Rl,-.059,.014,0,-.057,.014,0,.009,8)}r.rotation.z=-.1,r.rotation.x=.06}var tu=q(2435625,.57,.22),nu=q(1448215,.78,.04),ru=q(0xc6b9a1,.58,.19);function iu(e,t,n){t.visible=!1;let r=Q(e,0,0,t.position.z,t.rotation.y);for(let e=0;e<8;e++){let t=(e-3.5)*.279;for(let e of[-.143,.086])if(n()<.17){for(let n of[-1,1]){W(r,Bl,t+n*.116,e,.006,.012,.182,.009);for(let i=0;i<3;i++)W(r,zl,t+n*.071,e-.062+i*.053,.004,.017,.028,.008)}Kl(r,Rl,.006,[t-.087,e+.086,.01],[t-.08,e-.12,.062],[t+.068,e-.154,.105],[t+.09,e+.05,.009])}else{W(r,n()<.31?nu:tu,t,e,.006,.269,.216,.012);for(let n=-3;n<=3;n++)W(r,Rl,t,e+n*.029,.013,.261,.003,.003)}W(r,Bl,t,.265,.005,.273,.028,.011)}}function au(e,t,n,r){let{width:i,height:a}=t.geometry.parameters,o=i*.5,s=a*.5,c=Q(e,0,0,t.position.z,t.rotation.y),l=t.position.z>0?1:-1,u=l*(o-.135),d=-s+.092;for(let[e,t]of[[l*o,d-.046],[u-l*.2,-s],[u-.26*l,d+.27]]){let r=u,i=d;for(let a=1;a<=7;a++){let o=u+(e-u)*a/7+(n()-.5)*.017,s=d+(t-d)*a/7+(n()-.5)*.017;K(c,Rl,r,i,.003,o,s,.003,.003,4),a%3==0&&K(c,Bl,o,s,.003,o-.053*l,s+.011,.003,.002,4),r=o,i=s}}for(let e=0;e<12;e++){let t=.008+.03*n();W(c,e%4?Bl:ru,u+(n()-.5)*.085,d+(n()-.5)*.048,.003,t,.009,.008,0,0,n()*2)}!r&&n()<.4&&ql(t,1,.34+n()*.34,n,.004)}function ou(e,t,n){let r=e.children.slice(),i=r.find(e=>e instanceof F&&e.geometry instanceof v);if(!(i instanceof F))return;let a=i.geometry.parameters.width+.063,o=i.geometry.parameters.height+.062,s=!n&&e.position.z===5.7,c=Math.abs(e.position.x)===1.66,l=a*.35,u=s?.18:.016+t()*(n?.101:.13),d=Q(e,0,0,0),f=0;for(let e of r)e instanceof F&&(e.position.y>o/2+.095?e.geometry.type===`BoxGeometry`?e.position.x>0&&(f=e.position.y):e.position.x>0&&(e.visible=!1):(d.add(e),e.geometry instanceof v&&(c?iu(d,e,t):au(d,e,t,s))));d.rotation.set(s?.042:t()*.053,s?-.48:(t()-.5)*.183,-u,`YXZ`);let p=new P(-l,o/2+.036,0);d.position.copy(p).sub(p.clone().applyQuaternion(d.quaternion)),d.updateMatrix();let m=new P(l,o/2+.051,0).applyMatrix4(d.matrix),h=f-.195;K(e,zl,l,f,0,l+.041,h,.024,.02),K(e,Bl,l+.041,h,.024,l+.051,h-.073,.036,.012),Kl(e,Rl,.014,[l-.032,f,0],[l-.025,h-.026,.076],[m.x+.019,m.y+.289,m.z*.91],m.toArray());let g=m.clone().add(new P(-.036,-.076,.057));if(Kl(e,zl,.007,[l,h,.032],[l-.12,h-.24,.099],[m.x-.158,m.y+.191,m.z+.014],g.toArray()),W(d,zl,l,o/2+.019,0,.202,.033,.128,0,0,.062),s){Kl(e,Rl,.005,[l+.048,h,.029],[l+.108,h-.192,.022],[l+.118,h-.304,.006],[l+.067,h-.354,.02]);for(let t of[-.012,.01])K(e,Bl,l+.067,h-.354,.02,l+.056+t,h-.398,.04+.5*t,.002);W(d,zl,l-.023,-o/2-.033,.104,.645,.014,.02,0,0,-.107);for(let e=0;e<3;e++){let t=.531+.138*e;K(d,Bl,t,-o/2-.012,.08,t,-o/2-.033,.109,.009)}}}function su(e,t){let n=e.children.find(e=>e.position.y>.36);if(!(n instanceof F))return;let r=Q(e,0,0,0);for(let i of e.children.slice())if(i!==r&&i!==n&&(r.add(i),i instanceof D)){for(let e of i.children)if(e.position.z===.008){if(e.scale.x<.005)e.visible=!1;else{let n=t()<.5?.11:-.19,r=e.scale.y;e.position.set(Math.sin(n)*r/2,-Math.cos(n)*r/2,.009),e.rotation.set(0,0,n)}}Kl(Q(i,0,0,.012),Rl,.003,[.007,.256,0],[.046,.199,.001],[.051,.132,0],[.092,.103,0],[.083,.079,0])}r.rotation.z=.135+t()*.22,r.position.x=.25*Math.sin(r.rotation.z),r.position.y=.25*(1-Math.cos(r.rotation.z))}function cu(e,t){for(let n of e.children){if(!(n instanceof D))continue;let r=n.children.filter(e=>e instanceof F),i=r.filter(e=>e.geometry.type===`BufferGeometry`&&e.position.y===0);for(let a of i){let i=a.position.x,o=r.filter(e=>e.position.y===.68&&Math.abs(e.position.x-i)<.16),s=e.position.z===-4&&Math.abs(i-.53)<.01?0:t();if(s<.34){a.visible=!1;for(let e of o)e.visible=!1;for(let e of[-1,1])W(n,Bl,i+e*.133,.412,.243,.031,.017,.196,t()*.33,0,0),K(n,zl,i+e*.079,.404,.22,i+e*.079,.441,.22,.012,6);if(t()<.52){let e=a.clone();e.visible=!0,e.rotation.set(.031,t()*.5,0),e.scale.set(.79,.11,.56),e.position.set(i,-.018,.086),n.add(e)}}else if(s<.81){let e=a.geometry.clone(),n=e.attributes.position,r=t()*7;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=.508+.037*Math.sin(51*t+r)+t*.181;i>o&&n.setXYZ(e,t,o+.067*(i-o),.084+.024*Math.cos(15*t+r)+.08*a)}e.computeVertexNormals(),a.geometry=e;for(let e of o)e.visible=!1;a.rotation.y=(t()-.5)*.193}}for(let e of r)if(e.position.y===.618&&t()<.55){e.visible=!1;let n=e.position.x;for(let e of r)e.position.x!==n||e.position.y<.49||e.position.y>.56||(e.material=zl,t()<.4&&(e.visible=!1))}}}function lu(e,t,n){let r=Q(e,0,.684,0),i=!n&&(e.position.z===12.11||e.position.z===-6.56),a=!i&&t()<(n?.43:.18);for(let n of e.children.slice())if(n!==r&&!(n instanceof F&&(Math.abs(n.position.x)>.915||n.position.y<.64))){if(n.position.y-=.684,r.add(n),a)n.visible=!1;else if(n instanceof D){for(let e of n.children.slice())if(e instanceof F){if(e.geometry instanceof v){let r=i?.56:t()<.38?.24:.047;ql(e,r+t()*.39,r+t()*.21,t,.033);let a=e.position.x;for(let e=0;e<6;e++){let r=.01+t()*.047;W(n,e%2?zl:Bl,a+(t()-.5)*.73,.43-t()*.923,.023,r,.1*t()+.017,.003,0,0,t()*.21)}}else e.position.z===.012&&(e.material=t()<.5?Bl:q(9011819,.82,.21))}}}if(a){W(e,Bl,0,.717,0,1.893,.053,.094);let n=t()<.5?-.923:.923;W(e,zl,n*.51,1.927,0,.995,.054,.101,0,0,.458*Math.sign(n)),Kl(e,Bl,.009,[n,1.91,.036],[n*.88,1.55,.063],[n*.77,.991,.013],[n*.87,.741,.02])}else r.rotation.set((t()-.5)*.172,0,-.014-t()*.079),r.position.y-=.014,i&&Cr(r)}function uu(e,t){let n=Y(t?5793:5109);for(let r of e.children.slice()){let{x:e,y:i,z:a}=r.position;r instanceof D?i>2.3?i===2.78?su(r,n):ou(r,n,t):Math.abs(e)===.28?$l(r,n):Math.abs(e)===.258?eu(r,n):r.name===`garden-programme`?r.visible=!1:e===0&&i===0&&r.rotation.y===Math.PI/2&&(r.children.some(e=>e instanceof D&&e.position.y===1.436)?lu(r,n,t):cu(r,n)):!t&&r instanceof F&&a===5.166&&ql(r,.083,.51,n,.012)}}function du(e){let t=e.getObjectByName(`TY07-equipment`);t instanceof D&&uu(t,!1);for(let t of e.children)t instanceof D&&t.name===`TY07-inbound`&&uu(t.getObjectByName(`TY07-west`),!0)}var fu=q(3483680,.84,.21),pu=q(8931622,.84,.21),mu=q(2502705,.63,.36);function hu(e,t,n){let r=Math.abs(e.position.z)>=97,i=t(),a=!r&&i<.22,o=a?n?.24:1.14+t()*.38:t()**2*.14,s=e.children.slice();for(let r of[-1,1]){let i=t(),c=a?i<.61:i<.27,l=Q(e,r*1.087,.124,0),u=Q(e,r*1.385,.041,0),d=!a&&i<.64,f=c&&t()<.36,p=c||d||t()<.74;for(let t of s){let n=r*t.position.x;if(t.parent!==e||n<=0||n>1.69||!(t instanceof F))continue;let i=n<1.091;t.material.emissiveIntensity>0&&(t.material=mu),i&&p&&(t.material.transparent||t.geometry.type===`PlaneGeometry`)&&(t.visible=!1),!i&&f&&t.position.y>.092&&(t.visible=!1);let a=i?l:u;t.position.sub(a.position),a.add(t)}u.rotation.x=-o;let m=.142*Math.sin(o);if(u.position.y+=m,l.visible=!c,c){W(e,pu,r*1.062,.159,0,.155,.087,.063);for(let n=0;n<3;n++){let n=r*(1.09-.63*t());K(e,pu,r*1.1,.171,0,n,.046+.173*t(),-.157*t(),.013,5)}}else{let e=d?t()*(n?.22:1.32):0;l.position.y+=m-.083*(1-Math.cos(o)),l.position.z-=Math.sin(o)*.083,l.rotation.set(-o-e,-r*(d?.12*t():0),r*(.007+(d?.093:.008)*t()),`YXZ`)}if(f)for(let n=0;n<5;n++){let n=r*(1.158+t()*.45);K(e,pu,n,.066,.054,n+.081*t(),.14+.25*t(),-.095,.017,6)}else if(c||d){let n=new P(r*1.12,.041+m+.478*Math.cos(o),-.478*Math.sin(o)),i=new P(r*(1.1-.23*t()),.16,-.113),a=new P(r*(1-.74*t()),.035,-.23);K(e,fu,n.x,n.y,n.z,i.x,i.y,i.z,.012),K(e,fu,i.x,i.y,i.z,a.x,a.y,a.z,.012)}}if(r)return;let c=Q(e,2.5,.085,0);for(let n of s)n.position.x<=1.69||n.parent!==e||(n.position.sub(c.position),c.add(n),n.scale.y===.69&&n.scale.x<.05&&t()<.32&&(n.visible=t()>.52,n.rotation.z=(t()-.5)*.58));c.rotation.x=-Math.min(1.5,o+t()**3*(n?.094:.56)),a&&(c.position.y+=.06),i>.91&&(c.visible=!1)}function gu(e,t,n){let r=!e.position.x&&t>0&&n>=-60&&n<=0,i=n%60?.152:-.152,a=sn*t;function o(e,o){let s=4*e*(1-e),c=r&&n===0?1.13:Math.sin(n*.41+t)*.51,l=o?5.04-(r?1.42:2.24)*s:4-(r?.73:2.06)*s;return new P(a+i*(1-2*e)+c*s,l,n+e*30)}function s(t,n,r){K(e,fu,t.x,t.y,t.z,n.x,n.y,n.z,r,6)}for(let t=0;t<24;t++){let n=t/24,i=n+1/24;if(s(o(n,!0),o(i,!0),.022),t%4==0&&t>0){let i=o(n,!1);t===12&&!r&&(i.y+=.46),s(o(n,!0),i,.011),W(e,pu,i.x,i.y,i.z,.055,.066,.095)}(r||t<8||t>=16)&&s(o(n,!1),o(i,!1),.017)}if(!r)for(let e of[-1,1]){let t=o(.5-e/6,!1);for(let n=0;n<2;n++){let r=t,i=e===1?3.26:2.29;for(let a=1;a<=14;a++){let o=a/14,c=new P(t.x+Math.sin(o*(n?8:4))*o*.214,t.y-i*o**1.49+n*o*.39,t.z+e*(1-Math.exp(-4*o))*(1.42-n*.31));s(r,c,n?.009:.017),r=c}}}}function _u(e){let t=Y(49166),n=new Set;for(let r of e.children){let{x:i,y:a,z:o}=r.position;if(r instanceof D&&Math.abs(i)===3.9&&a===0&&Math.abs(o%5)===2.5&&Math.abs(r.rotation.y)===Math.PI/2){let n=!e.position.x&&i<0&&ln(o,3);if(hu(r,t,n||!e.position.x&&i>0&&o>=-40&&o<20),(i>0?[-45,-40,-35,-30,-20,-15,-10,-5,0,5,10,15,25,30,35]:[-35,-15,0,5,10,25,30,45]).includes(o+2.5)||n&&[60,65,75,80,90,95].includes(o+2.5)){r.visible=!1;for(let t of[-1,1])W(e,pu,i,.027,o+t*1.39,.224,.053,.281),K(e,mu,i,.05,o+t*1.39,i,.102,o+t*1.39,.021)}}if(!(r instanceof F)||!(r.geometry instanceof je)||Math.abs(Math.abs(i)-5.815)>.16||a<4||a>5.04||![.008,.012,.018].includes(r.scale.x))continue;let s=Math.sign(i),c=30*Math.floor(o/30);c<-60||c>30||s<0&&c===30||(r.visible=!1,n.add(s+`/`+c))}for(let t of n){let[n,r]=t.split(`/`).map(Number);gu(e,n,r)}}async function vu(){let e=new D,t=new D;t.name=`TY07-inbound`,t.position.x=on,e.add(t);for(let[n,r]of[e,t].entries()){let e=Fn.length;Wr(r,n),sr(r,n),In(e,n*on),await qi()}return await qi(),e.children.length,t.children.length,yo(e,t),await qi(),await xs(e),await sa(e,t),xr(e),e}async function yu(e){Is(e);let t=e.getObjectByName(`TY07-inbound`);t instanceof D&&Is(t),du(e),Sr(e),await qi(),_u(e),t instanceof D&&_u(t),await qi(),Il(e),await qi();for(let n of[e,t]){if(!(n instanceof D))continue;let e=Fn.length;await fc(n),In(e,n.position.x,!0)}await qi();let n=new Map;return e.traverse(e=>{if(!(e instanceof F)||!(e.material instanceof T))return;let t=e.material;if(!n.has(t)){let e=t.clone();e.userData.organic||(t.emissiveIntensity>1.8&&t.emissiveMap&&e.color.multiplyScalar(.038),t.emissiveIntensity>1&&!t.map&&e.color.setHex(9341817),e.emissiveIntensity=0,e.emissiveMap=null),n.set(t,e)}e.material=n.get(t)}),Ms(e)}var bu=new URLSearchParams(location.search),xu=bu.get(`mobile`)===`1`||typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent),Su=bu.get(`nobc`)===`1`,Cu=new ee,wu=new Ce,Tu=new Ce;function Eu(e){let t=e.geometry,n=e.material,r=t.index,i=t.attributes.position.array,a=r.count/3,o=r.array,s=new Uint32Array(1920),c=new Uint16Array(a);for(let e=0;e<a;e++){let t=o[e*3]*3,r=o[e*3+1]*3,l=o[e*3+2]*3,u=(i[t]+i[r]+i[l])/3,d=Math.min(i[t+2],i[r+2],i[l+2]),f=Math.max(i[t+2],i[r+2],i[l+2]),p=Math.max(0,Math.min(127,64-Math.floor((d+f)/8))),m=Math.max(i[t+1],i[r+1],i[l+1])<Rs-.02,h=0;a>=5e4&&(h=u<-8.4?1:u<-4.25?2:u<0?3:u<4.25?4:u<8.4?5:u<11.81?6:u<16.06?10:u<20.31?11:u<24.4?12:13,m&&n.userData.finish===`paint`&&(h=u<0?7:8),f-d>9&&(h=9)),c[e]=h*128+p,s[c[e]]+=3}let l=o instanceof Uint16Array?new Uint16Array(o.length):new Uint32Array(o.length),u=new Uint32Array(s.length+1);for(let e=0;e<s.length;e++)u[e+1]=u[e]+s[e];let f=u.slice();for(let e=0;e<a;e++){let t=c[e],n=f[t];l[n]=o[3*e],l[n+1]=o[3*e+1],l[n+2]=o[3*e+2],f[t]+=3}let p=new we(l,1),m=[],h=new P;for(let r=0;r<15;r++){let a=r*128;if(u[a]===u[a+128])continue;let o=new De;o.attributes=t.attributes,o.setIndex(p);let c=[],f=new me;for(let e=a;e<a+128;e++){if(!s[e])continue;let t=new me,r=u[e],a=u[e+1];for(let e=r;e<a;e++)t.expandByPoint(h.fromArray(i,3*l[e]));n.userData.organic&&t.expandByScalar(.07),f.union(t),c.push({box:t,start:r,end:a})}o.boundingBox=f,o.boundingSphere=f.getBoundingSphere(new d),o.setDrawRange(u[a],u[a+128]-u[a]);let g=new F(o,n);g.castShadow=e.castShadow,g.receiveShadow=e.receiveShadow,g.matrixAutoUpdate=!1,m.push({mesh:g,box:f,spans:c})}return m}function Du(e){return e.max.y>=Vs.value&&Cu.intersectsBox(e)}async function Ou(e){let t=[],n=[],r=[10,6,4].map(e=>{let t=new je(.0105,.013,.0055,e);return t.setDrawRange(0,t.groups[2].start),t});for(let r of[...e.children]){if(!(r instanceof F))continue;if(r instanceof A){r.userData.studs&&(r.computeBoundingBox(),r.boundingBox.applyMatrix4(r.matrix),n.push(r));continue}let i=r.geometry;if(i.index&&i.index.count>24e3&&!r.material.transparent){e.remove(r);for(let n of Eu(r))e.add(n.mesh),t.push(n);i.index.count>18e4&&await qi()}else{i.computeBoundingBox();let e=i.boundingBox.clone();r.material.userData.organic&&e.expandByScalar(.07),t.push({mesh:r,box:e,spans:[]})}}e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1,e.traverse(e=>{e instanceof F&&(e.matrixWorldAutoUpdate=!1)});for(let{mesh:e,box:n}of t){let t=e.material;e.frustumCulled=!1,e.static=!0,t.transparent||(n.min.x>8.3||n.max.x<-8.3?e.renderOrder=3:t.userData.finish===`floor`||t.userData.finish===`edge`?e.renderOrder=-3:t.userData.finish===`paint`?e.renderOrder=n.max.y<-.5?1:-2:t.userData.organic&&(e.renderOrder=2))}return(e,i)=>{if(wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i?.scissorTest){let{x:e,y:t,z:n,w:r}=i.scissor,{width:a,height:o}=i;Tu.set(a/n,0,0,(a-2*e-n)/n,0,o/r,0,(2*t+r-o)/r,0,0,1,0,0,0,0,1),wu.premultiply(Tu)}Cu.setFromProjectionMatrix(wu,se,e.reversedDepth);let a=e.projectionMatrix.elements[5]*Math.max(1,(i?.height??1080)/1080),o=Vs.value<-500;for(let t of n){let n=t.boundingBox;if(t.visible=o&&Du(n),!t.visible)continue;let i=a/n.distanceToPoint(e.position);t.geometry=r[i>.23?0:i>.077?1:2]}for(let{mesh:e,box:n,spans:r}of t){if(e.visible=Du(n),!e.visible||!r.length)continue;let t=0,i=r.length-1;for(;t<=i&&!Du(r[t].box);)t++;if(t>i)e.visible=!1;else{for(;i>t&&!Du(r[i].box);)i--;e.geometry.setDrawRange(r[t].start,r[i].end-r[t].start)}}}}async function ku(){let e=Y(51512),t=new Float32Array(147456),n=new Float32Array(147456),r=new Float32Array(147456),i=new Uint8Array(589824),a=(e,t)=>(e+384)%384+(t+384)%384*384;for(let r=0;r<26;r++){r%4==0&&await qi();let i=e()*6.283,a=2+e()**1.55*21,o=Math.round(Math.cos(i)*a),s=Math.round(Math.sin(i)*a),c=e()*6.283,l=.33/(1+a*.025);for(let e=0;e<384;e++)for(let r=0;r<384;r++){let i=l*Math.sin((o*r+s*e)*2*Math.PI/384+c);t[e*384+r]+=i*o/a,n[e*384+r]+=i*s/a}}for(let e=0;e<384;e++)for(let o=0;o<384;o++){let s=e*384+o,c=o-t[s]*6.4,l=e-n[s]*6.4,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d;r[a(u,d)]+=(1-f)*(1-p),r[a(u+1,d)]+=f*(1-p),r[a(u,d+1)]+=(1-f)*p,r[a(u+1,d+1)]+=f*p,i[s*4]=ce.clamp(128+t[s]*66,0,255),i[s*4+1]=ce.clamp(128+n[s]*66,0,255),i[s*4+3]=255}for(let e=0;e<384;e++)for(let t=0;t<384;t++){let n=e*384+t,o=r[n]*4+r[a(t-1,e)]+r[a(t+1,e)]+r[a(t,e+1)]+r[a(t,e-1)];i[n*4+2]=Math.min(255,o*5.6)}let o=new w(i,384,384);return o.wrapS=o.wrapT=c,o.minFilter=Te,o.magFilter=N,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Au(e){return Be(Be(Re(e,z(.06711056,.00583715))).mul(52.9829189))}function ju(e,t,n){let r=Wt(t,`vec3`),i=R(0);function a(e,t,n){let r=zt(e),i=r.sub(t.mul(n)),a=Et(U(i).mul(-11)).add(Et(U(i.add(.19)).mul(-6)).mul(.44)),o=St(i.mul(59)).mul(a).mul(B(0,.09,t)).mul(B(.17,1.68,t).oneMinus());return e.mul(o).div(I(r,.014))}function o(t,o){let s=Ve(o,R(1),R(.33)),c=z(.028,-.052).mul(n),l=V(e,t.mul(z(.33,.51)).add(c)).level(i).rg.sub(.5),u=V(e,t.yx.mul(z(.61,.38)).sub(c.mul(.77))).level(i).gr.sub(.5),d=V(e,t.mul(z(1.64,2.1)).add(c.mul(1.62))).level(i).rg.sub(.5),f=l.mul(.047).add(u.mul(.031)).add(d.mul(.015)).mul(s).toVar(),p=Xe(t.mul(.48)),m=Au(p),h=wt(n.add(m.mul(24)),4.8),g=p.add(.3).add(z(m,Au(p.add(16))).mul(.4)).div(.48);return f.addAssign(a(t.sub(g),h,.47).mul(.023)),$t(o.not(),()=>{nt(6,({i:e})=>{let i=r.element(e),o=n.sub(i.z);$t(o.lessThan(1.68),()=>{f.addAssign(a(t.sub(i.xy),o,.9).mul(.13))})})}),f}function s(t){let r=z(.019,-.031).mul(n),a=t.mul(.446),o=V(e,a.add(r)).level(i).b,s=V(e,a.yx.mul(1.38).sub(r.mul(.81))).level(i).b;return o.mul(s).mul(1.8).add(o.add(s).mul(.54))}return{waterSlope:o,caustic:s}}async function Mu(){let e=1024,t=Y(101027),n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);function i(e,n,a,o,s){for(let c=0;c<o;c++){a+=(t()-.5)*1.18;let l=e+Math.cos(a)*(3+15*t()),u=n+Math.sin(a)*(3+15*t());r.lineWidth=s*(1-c/o)+.36,r.beginPath(),r.moveTo(e,n),r.lineTo(l,u),r.stroke(),s>1.12&&t()<.17&&i(l,u,a+(t()<.5?-1:1),12+t()*8,s*.52),e=l,n=u}}for(let n=0;n<22;n++)i(e*t(),e*t(),t()*6.28,17+33*t(),.97+3*t());let a=r.getImageData(0,0,e,e).data,o=new Uint8Array(a.length),s=ce.lerp,l=new Float32Array(e*e);for(let n=0;n<8;n++){n%2==0&&await qi();let r=4<<n,i=e/r,a=Float32Array.from({length:r*r},()=>t()-.5),o=158*.694**n;for(let t=0;t<e;t++){let n=Math.floor(t/i),c=(n+1)%r,u=ce.smoothstep(t/i-n,0,1);for(let d=0;d<e;d++){let f=Math.floor(d/i),p=(f+1)%r,m=ce.smoothstep(d/i-f,0,1);l[t*e+d]+=o*s(s(a[n*r+f],a[n*r+p],m),s(a[c*r+f],a[c*r+p],m),u)}}}for(let e=0;e<l.length;e++)o[4*e]=ce.clamp(128+l[e],0,255),o[4*e+1]=a[4*e+3],o[4*e+2]=t()*255,o[4*e+3]=255;let u=new w(o,e,e);return u.minFilter=Te,u.magFilter=N,u.wrapS=u.wrapT=c,u.generateMipmaps=!0,u.needsUpdate=!0,u}var Nu=ct(0).setGroup(Ye);async function Pu(e){let[t,n,r,i]=await Promise.all([Mu(),nc(),ku(),nc(!0),e]);return{erosion:t,bank:n,waves:r,rain:i,breeze:Nu,oxide:Bn(`rusty_metal_04`),moss:Bn(`concrete_moss`),litter:Bn(`forest_floor`)}}function Fu(e,t,n,r,i,a,o,s){let c=U(Lt).toVar(),l=Ve(c.x.greaterThan(.7),z(e.z,e.y.negate()),z(e.x,e.y.negate())),u=Ve(c.y.greaterThan(.68),e.xz,l).toVar(),d=V(i.erosion,u.mul(.143)).r.toVar(),f=V(i.erosion,u.mul(.851)).rgb.toVar(),p=V(i.erosion,u.mul(z(2.64,.149))).r.toVar(),m=V(a,u.mul(.7)).r.toVar(),h=V(i.moss,u.mul(.39)).rgb.mul(L(1.08,1.77,.94)),g=L(.098,.233,.019).mul(R(.26).add(f.r.mul(.85)).add(m.mul(2.24))),_=H(h,g,.43).toVar(),v=d.mul(.58).add(f.r.mul(.35)).add(p.mul(.26)).add(f.b.mul(.076)).add(.052).add(m.mul(.63)).toVar(),y=V(i.erosion,u.mul(.151)).g.toVar(),b=t.toVar(),x=B(.08,.52,r).toVar(),S=B(.77,1.08,v.add(x.mul(.078))).toVar();if(o){let a=U(e.x),o=B(.21,1.23,jt(a,U(a.sub(3.86)))).oneMinus(),s=rc(i.bank,u).toVar(),c=B(.015,.35,U(s)).oneMinus(),l=d.mul(.57).add(f.r.mul(.46)).add(m.mul(.69)).add(o.mul(.29)).add(c.mul(.31)),p=B(.623,.851,l),h=V(i.litter,u.mul(.364)).rgb,g=H(_,h,B(.7,.95,d).mul(.47)),v=B(-.022,.091,s),x=H(b.mul(1.27).mul(R(.57).add(f.r)),g,p.mul(R(1).sub(v.mul(.81)))).mul(R(1).sub(y.mul(.81))).toVar(),C=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002)).add(p.mul(.006)).add(Re(x,L(.3,.62,.08)).mul(.006)).sub(y.mul(.009)).mul(R(1).sub(v.mul(.7)));return r.mulAssign(R(.24).mul(S.oneMinus())),n.assign(.9),t.assign(x),C}let C=U(e.y),w=Pt(.68,c.y),T=B(.05,.89,C).oneMinus(),E=V(i.oxide,u.mul(z(.445,.42))).rgb.toVar(),D=B(.47,.99,v),O=H(b,L(Re(b,L(.26,.6,.14))),.43),ee=tt(I(O,L(.001)),L(.84)).mul(L(.89,.93,.887)).toVar(),k=Ut(R(.07).add(x.mul(.84)).add(Pt(2.8,e.y).mul(.26)),0,.89).toVar();s&&(S.mulAssign(.47),k.assign(.3),ee.mulAssign(1.14));let A=H(L(.115,.124,.103).mul(m.mul(4).add(.5)),E,k),te=H(ee,A,S.mul(.94)).mul(Ut(R(.89).add(m.mul(.22)).add(f.r.mul(.26)).sub(D.mul(.35)).sub(y.mul(.25)),.14,1.05)),j=B(.92,1.21,v.add(T.mul(.348)).add(w.mul(.141))),ne=H(te,_,j.mul(.94)).toVar(),M=jt(U(e.x),U(e.x.sub(16.06))),N=jt(M.sub(4.25),R(8.35).sub(M)),re=B(.002,.03,N);$t(re.greaterThan(0).and(e.y.lessThan(-1.07)),()=>{let t=U(M.sub(sn)),n=U(t.sub(.5675)).lessThan(.083).and(e.y.greaterThan(-1.27)),r=L(0).toVar();$t(n,()=>{let e=H(L(.17,.062,.019),L(.51,.24,.078),f.r.mul(.66).add(f.b.mul(.24)));r.assign(H(e,E,.48).mul(R(.74).add(m).add(d.mul(.24))))}).Else(()=>{let n=B(.54,.87,f.r.mul(.66).add(d.mul(.41)).add(m.mul(.22))),i=Pt(U(Be(e.z.div(.625)).sub(.5)),.199).mul(Pt(t,1.045)),a=b.mul(L(1.47,1.34,1.14)),o=H(b.mul(L(1.37,1.01,.76)),E,.18).mul(R(.58).add(p.mul(.66)).add(f.b.mul(.16)));r.assign(H(H(a,o,i),_.mul(L(.84,1.17,.71)),n.mul(.72)))}),ne.assign(H(ne,r,re))});let ie=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002));return r.mulAssign(R(.24).mul(S.oneMinus())),n.assign(Ut(R(.66).add(f.r.mul(.27)).sub(x.mul(.14)),.47,1)),t.assign(ne),ie}function Iu(e,t){let n=nn(tn),r=mt(tn),i=ut(r,e),a=ut(e,n),o=Re(n,i),s=$e(o).mul(i.mul(nn(t)).add(a.mul(mt(t))));return kt(e.sub(s.div(I(U(o),1e-6))))}function Lu(){let e=Be(en().y.mul(2)),t=Fe(Gt.x.mul(2.48).add(Gt.z.mul(1.76)).add(Nu.mul(2.3))),n=Fe(Gt.z.mul(4.61).sub(Nu.mul(4.1)));return Gt.add(L(e.mul(t.mul(.014).add(n.mul(.008))),e.mul(t.mul(.006)),e.mul(.012).mul(St(Gt.x.add(Gt.z).add(Nu.mul(2))))))}var Ru=class extends Error{reason;detail;constructor(e,t=``,n){super(e+` `+t,{cause:n}),this.reason=e,this.detail=t}},zu={ja:{webgpu:`WebGPU 対応ブラウザとハードウェアアクセラレーションが必要です。`,probes:`照明データを読み込めませんでした。ページを再読み込みしてください。`,hdr:`HDR 描画対応の GPU が必要です。`,lost:`GPU との接続が切れました。ページを再読み込みしてください。`,compression:`圧縮テクスチャの表示に必要な機能がありません。`,load:`駅を読み込めませんでした。ページを再読み込みしてください。`},en:{webgpu:`Enable hardware acceleration in a WebGPU-capable browser.`,hdr:`An HDR compatible GPU is required.`,lost:`Graphics connection lost. Reload the page.`,compression:`Missing compressed texture support.`,probes:`Could not load the lighting data. Please reload the page.`,load:`The station could not be loaded. Reload the page.`}},Bu=e=>document.getElementById(e),[Vu,Hu]=Array.from(document.querySelectorAll(`nav div button`),e=>Number(e.textContent));function Uu(){let e=document.getElementById(`year`),t=Hu-Vu,n=matchMedia(`(prefers-reduced-motion: reduce)`),r=-1,i=0;return(a,o)=>{if(r===a){i&&o>=i&&(e.classList.remove(`visible`),i=0);return}let s=a===0||a===1,c=Vu+(s?t*a:ce.clamp(Math.round(a*t),1,t-1));e.textContent!==String(c)&&(e.textContent=String(c)),r!==-1&&(e.classList.toggle(`visible`,s||!n.matches),i=s?o+2100:0),r=a}}var Wu=[[100,``],[98,`最初の景色を描いています`],[90,`年代の切り替えを準備しています`],[88,`景色の描画を準備しています`],[86,`光と空気の表現を整えています`],[72,`百年後の光を計算しています`],[58,`ホームの光を計算しています`],[56,`駅の質感を整えています`],[55,`水辺の草木を準備しています`],[48,`百年後の駅を組み立てています`],[45,`電車を準備しています`],[39,`駅とホームを組み立てています`],[2,`駅の素材と光を読み込んでいます`],[0,`描画環境を確認しています`]];function Gu(e){let t=/^ja\b/i.test(navigator.language)?`ja`:`en`;xu&&document.body.classList.add(`mobile`);let n=document.querySelector(`.line`),r=document.querySelectorAll(`[data-year]`),i=Bu(`audio`),a=Bu(`hud`),o=Bu(`status`),s=!1,c=-1;function l(e){r.forEach((t,n)=>{let r=!!n===e;t.classList.toggle(`active`,r),t.setAttribute(`aria-pressed`,String(r))})}return l(e),{ready(){s||document.body.classList.add(`ready`)},display:Uu(),selectYear:l,years:r,sound:i,toggleUI(){a.inert=document.body.classList.toggle(`hide`)},progress(e){if(s||document.body.classList.contains(`ready`))return;let t=Math.max(0,Math.min(100,Math.round(e)));if(t<=c)return;c=t;let r=Wu.find(([e])=>t>=e)[1];n.style.setProperty(`--progress`,String(t/100)),n.setAttribute(`aria-valuenow`,String(t)),o.textContent!==r&&(o.textContent=r)},fail(e){s||(s=!0,document.dispatchEvent(new Event(`garden-failed`)),Bu(`loading`).classList.add(`failed`),o.textContent=e instanceof Ru?[zu[t][e.reason],e.detail].filter(Boolean).join(` `):zu[t].load)}}}var Ku=`kloppenheim_03_puresky_2k.hdr`,qu=1229.5/2048,Ju=(.5-178.5/1024)*Math.PI,Yu=2.84,Xu=new P(Math.cos(Ju)*Math.cos(Yu),Math.sin(Ju),Math.cos(Ju)*Math.sin(Yu)),Zu=new ue(8.85,8.16,7.08),Qu=new URLSearchParams(globalThis.location?.search).get(`light`)!==`day`,$u=`qwantani_sunrise_puresky.hdr`,ed=Qu?new P(.55,.245,.8).normalize():Xu,td=Qu?new ue(15.8,9.18,4.77):Zu,nd=new P(64,12,432),rd=new P(-7.75,-.75,-107.75),id=.5;ct(dn+10.1).setGroup(Ye);function ad(e,t,n,r){let i=Rt(Ut(n.y,-1,1)),a=We(n.z,n.x).sub(Math.atan2(t.z,t.x));if(r){let n=Math.asin(t.y),r=R(n-.0399).mul(B(n,1.55,i).oneMinus()),o=z(a.mul(.15915494).add(qu),R(.5).sub(i.sub(r).mul(.31830989)));return V(e,o).level(R(0)).rgb}let o=z(a.mul(.15915494).add(qu),R(.5).sub(i.mul(.31830989)));return V(e,o).level(R(0)).rgb.mul(L(.95,1.05,1.19))}var{smoothstep:od}=ce,sd=2.05,cd=12.25,ld={running:!1,triggered:!1,seconds:-1,impactZ:0,future:!1,manual:!1,age:ct(0),travel(){this.future=!this.future,this.triggered=!0,this.manual=!0},field:ct(new xe(-1,0,0,0)).setGroup(Ye),restart(){this.future=!1,this.manual=!1,this.age.value=0,this.triggered=!1,this.seconds=-1,this.running=!0},advance(e){this.seconds>=0&&(!this.manual&&this.seconds<12.15&&this.seconds+e>=12.15&&(this.future=!0),this.seconds+=e,this.seconds>14.65&&(this.seconds=-1)),this.age.value=ce.clamp(this.age.value+(this.future?1:-1)*e/3.35,0,1),this.age.value===1&&(this.seconds=-1);let t=this.seconds,n=od(t,.47,1.3)*(1-od(t,12.17,12.99)),r=od(t,sd,2.9499999999999997)*(1-od(t,10.94,cd)),i=Math.max(0,t-sd-.89);this.field.value.set(t,n,r*(1+.12*Math.sin(i*4.6)*Math.exp(-i*1.57)),this.impactZ)}};function ud(e,t){let n=Ge(e,t);return n.setupRenderTarget=(e,t)=>{let n=new ve(e.mapSize.width,e.mapSize.height);n.name=`ShadowDepthTexture`,n.compareFunction=t.renderer.reversedDepthBuffer?518:515;let r=t.createRenderTarget(e.mapSize.width,e.mapSize.height,{count:0});return r.depthTexture=n,{shadowMap:r,depthTexture:n}},n}function dd(e,t){let n=Qu&&!t,r=t?Xu:ed,i=ct(r),a=ft(lt,`vSkyDir`),o=new Ze;o.side=1,o.depthWrite=!1,o.fog=!1,o.vertexNode=st(()=>{let e=It(Ft).mul(lt),t=dt.mul(qt(e,1));return qt(t.xy,0,t.w)})(),o.fragmentNode=st(()=>{let t=kt(a),o=Qe(t,i),s=I(ad(e,r,t,n),L(0));if(n){let e=H(L(.19,.4,.78),s.mul(L(.38,.46,.65)),.71),n=H(L(.89,.485,.232),L(.27,.51,.85),B(.015,.52,t.y)),r=H(n,e,B(.23,.57,t.y)),i=B(.007,.009,o).oneMinus().mul(38),a=L(1,.465,.091).mul(R(.047).div(o.mul(o).add(.014)).add(i)),c=L(1,.53,.19).mul(jt(L(.53),s.mul(.049))).mul(Et(o.mul(-2.9)));return qt(r.add(a).add(c),1)}let c=B(-.02,.15,t.y),l=H(L(.57,.69,.78),s,c),u=L(1,.952,.84).mul(R(.0035).div(o.mul(o).add(.002)));return qt(jt(l.add(u),L(39)),1)})();let s=new F(new O(1,48,24),o);return s.frustumCulled=!1,s.renderOrder=1e3,s}function fd(){let e=new Bt(256,{type:k,minFilter:Te,colorSpace:ae,depthBuffer:!1,generateMipmaps:!1});e.texture.isPMREMTexture=!0,e.texture.mipmapsAutoUpdate=!1;let t=[];for(let n=e.width;n>=8;n>>=1)t.push({width:n,height:n});return e.texture.mipmaps=t,e}async function pd(e,t,n,r,a,o,s=!1){let c=Qu&&!s,l=s?Xu:ed,u=c?new ue(.65,.556,.46):new ue(.44,.57,.68),d=new ue(.037,.082,.106),f=e.fog=new Me(u,.0076),p=!1,m,h=null;e.onAfterRender=(e,t,n)=>{p&&n===g.shadow.camera&&m&&r(m,h)},e.onBeforeRender=(e,n,i)=>{p&&(i!==g.shadow.camera&&(m=i,h=t.getRenderTarget()),r(i,i===g.shadow.camera?null:h));let a=s?0:ld.field.value.y;f.color.lerpColors(u,d,a),f.density=(c?.0076:.0065)+.003*a};let g=new i(s?Zu:td,1);g.position.copy(l).multiplyScalar(128),g.castShadow=!0;let{shadow:_}=g,v=t.backend.device?.limits.maxTextureDimension2D??8192,y=Math.min(xu?4096:8192,v);_.mapSize.set(y,y/2),Object.assign(_.camera,{left:-46,right:46,bottom:-22,top:24,near:2,far:223}),s&&Object.assign(_.camera,{left:-54,right:54,bottom:-38,top:38}),c?_.camera.up.set(0,1,0):_.camera.up.set(1,0,0),_.camera.updateProjectionMatrix();let b=new P().crossVectors(_.camera.up,l).normalize(),x=new P().crossVectors(l,b),S=(_.camera.right-_.camera.left)/y,C=(_.camera.top-_.camera.bottom)*2/y,w=0;function T(e){w=e;let t=new P(8.03,1,e);t.addScaledVector(b,Math.round(t.dot(b)/S)*S-t.dot(b)),t.addScaledVector(x,Math.round(t.dot(x)/C)*C-t.dot(x)),g.target.position.copy(t),g.position.copy(t).addScaledVector(l,128),g.updateMatrixWorld(!0),g.target.updateMatrixWorld(!0),_.updateMatrices(g),_.needsUpdate=!0}T(0),g.userData.follow=e=>{Math.abs(e-w)>17&&T(Math.round(e/24)*24)},_.normalBias=.008,_.bias=-13e-6,_.radius=1.58,_.autoUpdate=!1,_.needsUpdate=!0,_.shadowNode=ud(g,_),t.shadowMap.enabled=!0,t.shadowMap.type=1,e.add(g,g.target,dd(n,s));let E=new Bt(384,{type:k}),D=new de(.05,385,E);D.position.set(2,1.57,8.4);let O=fd();t.initRenderTarget(O),e.environment=O.texture,e.environmentIntensity=0,t.setRenderTarget(E),o(0),await a.compileCubemapShader();let ee=t.compileAsync(e,D.children[0]);if(t.setRenderTarget(null),await Promise.all([ee,Ji(t,e)]),o(1),D.update(t,e),p=!0,await Yi(t),o(2),a.fromCubemap(E.texture,O),!s&&!xu){let n=[];for(let r of[-81,81]){T(r),D.position.set(r<0?2.67:13.39,1.61,r),D.update(t,e),await Yi(t);let i=fd();t.initRenderTarget(i),a.fromCubemap(E.texture,i),n.push(i.texture)}e.userData.approaches=n,T(0)}return e.environmentIntensity=.88,await Yi(t),E.dispose(),g}var md=class extends o{constructor(e){super(e),this.type=k}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Ae.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Ae.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Ae.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Ae.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case S:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=S;break;case k:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=k;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:ae,minFilter:N,magFilter:N,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},hd,gd,_d,vd={env:{emscripten_notify_memory_growth:function(e){_d=new Uint8Array(gd.exports.memory.buffer)}}},yd=class{init(){return hd||(hd=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+bd).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,vd)).then(this._init):WebAssembly.instantiate(Buffer.from(bd,`base64`),vd).then(this._init),hd)}_init(e){gd=e.instance,vd.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!gd)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=gd.exports.malloc(n);_d.set(e,r),t||=Number(gd.exports.ZSTD_findDecompressedSize(r,n));let i=gd.exports.malloc(t),a=gd.exports.ZSTD_decompress(i,t,r,n),o=_d.slice(i,i+a);return gd.exports.free(r),gd.exports.free(i),o}},bd=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`;function xd(){return{vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null}}var Sd=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var Cd=[171,75,84,88,32,50,48,187,13,10,26,10];function wd(e){return new TextDecoder().decode(e)}function Td(e){let t=new Uint8Array(e.buffer,e.byteOffset,Cd.length);if(t[0]!==Cd[0]||t[1]!==Cd[1]||t[2]!==Cd[2]||t[3]!==Cd[3]||t[4]!==Cd[4]||t[5]!==Cd[5]||t[6]!==Cd[6]||t[7]!==Cd[7]||t[8]!==Cd[8]||t[9]!==Cd[9]||t[10]!==Cd[10]||t[11]!==Cd[11])throw Error(`Missing KTX 2.0 identifier.`);let n=xd(),r=17*Uint32Array.BYTES_PER_ELEMENT,i=new Sd(e,Cd.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=Math.max(n.levelCount,1)*3*8,f=new Sd(e,Cd.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new Sd(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};t.channelType&64?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new Sd(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=wd(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=wd(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}let i=e%4?4-e%4:0;b._skip(i)}if(u<=0)return n;let x=new Sd(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let ee=l+x._offset,k=ee+w,A=k+T,te=A+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+ee,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+k,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+A,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+te,D)},n}var Ed={COPY_DST:8,UNIFORM:64,STORAGE:128},Dd={COPY_SRC:1,COPY_DST:2,TEXTURE_BINDING:4,STORAGE_BINDING:8},Od=`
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
`,kd=`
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
`,Ad=`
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
`,jd=new WeakMap;function Md(e,t){let n=jd.get(e);if(n||(n={},jd.set(e,n)),!n[t]){let r=t===`bc5`?Od:t===`bc7`?kd:Ad,i=e.createShaderModule({label:`bc-decode-${t}`,code:r});n[t]=e.createComputePipelineAsync({label:`bc-decode-${t}-pipe`,layout:`auto`,compute:{module:i,entryPoint:`main`}})}return n[t]}async function Nd(e,t,n,r){let i=await Md(e,t),a=i.getBindGroupLayout(0);if(t===`bc6h`){let t=n[0],r=Math.max(1,t.width>>1),o=Math.max(1,t.height>>1),s=Math.ceil(t.width/4),c=e.createTexture({label:`bc6h-decoded-${r}x${o}`,size:[r,o,1],mipLevelCount:1,format:`rgba16float`,usage:Dd.TEXTURE_BINDING|Dd.STORAGE_BINDING}),l=e.createBuffer({size:t.data.byteLength,usage:Ed.STORAGE|Ed.COPY_DST});e.queue.writeBuffer(l,0,t.data);let u=e.createBuffer({size:16,usage:Ed.UNIFORM|Ed.COPY_DST});e.queue.writeBuffer(u,0,new Uint32Array([r,o,s,0]));let d=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:c.createView()},{binding:2,resource:{buffer:u}}]}),f=e.createCommandEncoder({label:`bc6h-decode`}),p=f.beginComputePass();return p.setPipeline(i),p.setBindGroup(0,d),p.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(o/8),1),p.end(),e.queue.submit([f.finish()]),l.destroy(),u.destroy(),{gpuTexture:c,width:r,height:o,format:`rgba16float`,mipLevelCount:1}}let o=r&&n.length>1?1:0,s=n.slice(o),c=s[0].width,l=s[0].height,u=t===`bc7`,d=e.createTexture({label:`${t}-decoded-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm`,usage:Dd.TEXTURE_BINDING|Dd.STORAGE_BINDING|(u?Dd.COPY_SRC:0)}),f=[],p=e.createCommandEncoder({label:`${t}-decode-chain`}),m=p.beginComputePass();m.setPipeline(i);for(let t=0;t<s.length;t++){let n=s[t],r=Math.ceil(n.width/4),i=e.createBuffer({size:n.data.byteLength,usage:Ed.STORAGE|Ed.COPY_DST});e.queue.writeBuffer(i,0,n.data);let o=e.createBuffer({size:16,usage:Ed.UNIFORM|Ed.COPY_DST});e.queue.writeBuffer(o,0,new Uint32Array([n.width,n.height,r,0])),f.push(i,o);let c=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:d.createView({baseMipLevel:t,mipLevelCount:1})},{binding:2,resource:{buffer:o}}]});m.setBindGroup(0,c),m.dispatchWorkgroups(Math.ceil(n.width/8),Math.ceil(n.height/8),1)}m.end();let h=d,g=`rgba8unorm`;if(u){let t=e.createTexture({label:`bc7-srgb-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm-srgb`,usage:Dd.TEXTURE_BINDING|Dd.COPY_DST});for(let e=0;e<s.length;e++){let n=s[e];p.copyTextureToTexture({texture:d,mipLevel:e},{texture:t,mipLevel:e},[n.width,n.height,1])}h=t,g=`rgba8unorm-srgb`}e.queue.submit([p.finish()]),h!==d&&d.destroy();for(let e of f)e.destroy();return{gpuTexture:h,width:c,height:l,format:g,mipLevelCount:s.length}}var Pd=new yd,Fd=new Map([[141,Pe],[143,Se],[146,he]]),Id=!0,Ld=null;function Rd(e){Id=!Su&&e.hasFeature(`texture-compression-bc`),Ld=e.backend.device??null}async function zd(e){let t=`./textures/`+e+`.ktx2`,[n]=await Promise.all([fetch(t).then(e=>{if(!e.ok)throw Error(`読込エラー `+t);return e.arrayBuffer()}),Pd.init()]),r=Td(new Uint8Array(n)),{pixelWidth:i,pixelHeight:a,vkFormat:o}=r,s=Fd.get(o);if(!s||r.supercompressionScheme!==2)throw Error(`未対応のKTX2形式 `+e);let l=o===143,u=r.levels.map(({levelData:t,uncompressedByteLength:n},r)=>{let o=Math.max(1,i>>r),s=Math.max(1,a>>r),c=16*Math.ceil(o/4)*Math.ceil(s/4);if(n!==c)throw Error(`KTX2ブロック数エラー `+e);let l=Pd.decode(t,c);if(l.length!==c)throw Error(`KTX2展開エラー `+e);return{data:l,width:o,height:s}});if(!Id&&Ld){let t=await Nd(Ld,o===141?`bc5`:l?`bc6h`:`bc7`,u,xu||!Id),n=new b(t.gpuTexture);n.image={width:t.width,height:t.height},n.name=e,n.colorSpace=l?ae:o===146?x:``,n.wrapS=c,n.generateMipmaps=!1,n.flipY=!1,l?(n.minFilter=N,n.magFilter=N):(n.wrapT=c,n.minFilter=t.mipLevelCount>1?Te:N,n.magFilter=N,n.anisotropy=xu?4:8);let r=n.dispose.bind(n);return n.dispose=()=>{t.gpuTexture.destroy(),r()},n}let d=new pe(u,i,a,s);return d.name=e,d.colorSpace=l?ae:o===146?x:``,d.wrapS=c,l?d.minFilter=N:(d.wrapT=c,d.anisotropy=8),d.needsUpdate=!0,d}var $={BC1:`BC1`,BC1_SRGB:`BC1_SRGB`,BC4:`BC4`,BC5:`BC5`,BC7:`BC7`,BC7_SRGB:`BC7_SRGB`,ASTC_4x4:`ASTC_4x4`,ASTC_4x4_SRGB:`ASTC_4x4_SRGB`,ETC2_RGB8:`ETC2_RGB8`,ETC2_RGB8_SRGB:`ETC2_RGB8_SRGB`,EAC_R11:`EAC_R11`},Bd={BC:`texture-compression-bc`,ASTC:`texture-compression-astc`,ETC2:`texture-compression-etc2`},Vd={[Bd.BC]:[$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB],[Bd.ASTC]:[$.ASTC_4x4,$.ASTC_4x4_SRGB],[Bd.ETC2]:[$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11]};function Hd(e){if(!e||!e.features||typeof e.features.has!=`function`)throw TypeError(`detectCapabilities: adapter.features (Set-like) is required`);let t=t=>e.features.has(t),n=t(Bd.BC),r=t(Bd.ASTC),i=t(Bd.ETC2),a=[];return n&&a.push(...Vd[Bd.BC]),r&&a.push(...Vd[Bd.ASTC]),i&&a.push(...Vd[Bd.ETC2]),{bc:n,astc:r,etc2:i,supportedFormats:a}}function Ud(e,t,n,r,i,a){if(n instanceof ImageData&&!a){if(t.format===`rg8unorm`){let a=n.data,o=new Uint8Array(r*i*2);for(let e=0;e<r*i;e++)o[e*2]=a[e*4],o[e*2+1]=a[e*4+1];e.queue.writeTexture({texture:t},o,{bytesPerRow:r*2},[r,i,1]);return}if(t.format===`r8unorm`){let a=n.data,o=new Uint8Array(r*i);for(let e=0;e<r*i;e++)o[e]=a[e*4];e.queue.writeTexture({texture:t},o,{bytesPerRow:r},[r,i,1]);return}e.queue.writeTexture({texture:t},n.data,{bytesPerRow:r*4},[r,i,1])}else e.queue.copyExternalImageToTexture({source:n,flipY:a},{texture:t},[r,i,1])}var Wd=256,Gd=32,Kd=/@binding\(3\)\s+var\s+\w+\s*:\s*sampler\s*;/,qd=256,Jd=8,Yd=2<<20;function Xd(e,t,n){let r=Math.min(Jd,Math.max(1,Math.round(t/Yd))),i=Math.ceil(e/r/n)*n,a=[];for(let t=0;t<e;t+=i)a.push({y0:t,rows:Math.min(i,e-t)});return a}function Zd(e){let t=new Uint8Array(e);for(let n=0;n<e;n+=4096)t[n]=0;return t}var Qd=class{static requiredFeature=null;static async create(){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU not available in this browser`);let e=await navigator.gpu.requestAdapter();if(!e)throw Error(`No WebGPU adapter`);let t=[];this.requiredFeature&&e.features.has(this.requiredFeature)&&t.push(this.requiredFeature),e.features.has(`shader-f16`)&&t.push(`shader-f16`),e.features.has(`timestamp-query`)&&t.push(`timestamp-query`);let n=await e.requestDevice({requiredFeatures:t});return new this({device:n,adapter:e,ownsDevice:!0})}device;adapter;ownsDevice;disableF16;_pipelineReady;_prepPipelineReady=null;_opaquePipelineReady=null;_opaqueUsesSampler=!1;_cachedSrcTex=null;_cachedSrcW=0;_cachedSrcH=0;_cachedSrcSource=null;_cachedSrcFlipY=!1;_cachedDst=null;_cachedStagings=[];_cachedParams=null;_lastParamsKey=null;_cachedBindGroups=[];_cachedBindGroupsPipeline=null;_cachedPrepPlanes=null;_cachedPrepBindGroup=null;_resourcesBusy=!1;_usesSampler=!1;_sampler=null;_chainSig=null;_chainTextures=[];_chainPrepPlanes=[];_chainPrepBindGroups=[];_chainParams=null;_chainBindGroups=[];_chainBandBindGroups=[];_chainDst=null;_chainStagings=[];_chainBusy=!1;constructor({device:e,adapter:t,ownsDevice:n=!1,disableF16:r=!1}){this.device=e,this.adapter=t,this.ownsDevice=n,this.disableF16=r,this._buildPipeline()}_buildPipeline(){let e=this.device,t=this._useF16,n=t?this.wgslSourceFastF16():this.wgslSource();this._usesSampler=Kd.test(n);let r=e.createShaderModule({label:`${this.label}-encoder${t?`-f16`:``}`,code:n});this._pipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-pipeline${t?`-f16`:``}`,layout:`auto`,compute:{module:r,entryPoint:`encode`}});let i=this.wgslPrepSource();if(i){let t=e.createShaderModule({label:`${this.label}-prep`,code:i});this._prepPipelineReady=e.createComputePipelineAsync({label:`${this.label}-prep-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._prepPipelineReady.catch(()=>{})}let a=t?this.wgslSourceOpaqueF16():null;if(a){this._opaqueUsesSampler=Kd.test(a);let t=e.createShaderModule({label:`${this.label}-encoder-opaque-f16`,code:a});this._opaquePipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-opaque-pipeline-f16`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._opaquePipelineReady.catch(()=>{})}this._pipelineReady.catch(()=>{})}async _pipelineFor(e){return e&&this._opaquePipelineReady?{pipeline:await this._opaquePipelineReady,usesSampler:this._opaqueUsesSampler,isOpaque:!0}:{pipeline:await this._pipelineReady,usesSampler:this._usesSampler,isOpaque:!1}}async ready(){await this._pipelineReady,this._prepPipelineReady&&await this._prepPipelineReady,this._opaquePipelineReady&&await this._opaquePipelineReady}destroy(){if(this._cachedSrcTex?.destroy(),this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=null,this._cachedPrepBindGroup=null,this._cachedDst?.destroy();for(let e of this._cachedStagings)e.destroy();this._cachedParams?.destroy(),this._cachedSrcTex=null,this._cachedSrcSource=null,this._cachedDst=null,this._cachedStagings=[],this._cachedParams=null,this._cachedBindGroups=[];for(let e of this._chainTextures)e.destroy();this._chainTextures=[];for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainPrepPlanes=[],this._chainPrepBindGroups=[],this._chainParams?.destroy(),this._chainDst?.destroy();for(let e of this._chainStagings)e.destroy();this._chainParams=null,this._chainDst=null,this._chainStagings=[],this._chainBindGroups=[],this._chainBandBindGroups=[],this._chainSig=null,this.ownsDevice&&this.device.destroy()}get workgroupSize(){return[8,8,1]}get supportsSrgb(){return!0}get srcTextureFormat(){return`rgba8unorm`}wgslSourceFastF16(){return null}wgslSourceOpaqueF16(){return null}get _useF16(){return!this.disableF16&&this.wgslSourceFastF16()!==null&&this.device.features.has(`shader-f16`)}wgslPrepSource(){return null}prepPlanes(e,t){return[]}prepDispatch(e,t){return[e,t]}_createPrepPlanes(e,t){return this.prepPlanes(e,t).map((e,t)=>this.device.createTexture({label:`${this.label}-prep-${t}`,size:[e.width,e.height,1],format:e.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}))}_createPrepBindGroup(e,t,n,r,i=0){return this.device.createBindGroup({label:`${this.label}-prep-bg`,layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:n[0].createView()},{binding:2,resource:{buffer:r,offset:i,size:Gd}},{binding:3,resource:n[1].createView()}]})}get supportsSampling(){let e=this.constructor.requiredFeature;return!e||this.device.features.has(e)}async encodeToBytes(e,{flipY:t=!1,withGpuTime:n=!1,opaque:r=!1}={}){let i=this.device,a=e.width,o=e.height;if(!a||!o)throw Error(`${this.label}Encoder: source has no dimensions`);let s=a+3&-4,c=o+3&-4,l=s>>2,u=c>>2,d=l*u*this.bytesPerBlock,{pipeline:f,usesSampler:p}=await this._pipelineFor(r),m=this._prepPipelineReady?await this._prepPipelineReady:null,h=!this._resourcesBusy;h&&(this._resourcesBusy=!0);let g,_,v,y=[],b=[],x=null;try{let r=!0;h&&this._cachedSrcTex&&this._cachedSrcW===s&&this._cachedSrcH===c?(g=this._cachedSrcTex,r=!1):(g=i.createTexture({label:`${this.label}-src`,size:[s,c,1],format:this.srcTextureFormat,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),h&&(this._cachedSrcTex?.destroy(),this._cachedSrcTex=g,this._cachedSrcW=s,this._cachedSrcH=c));let S=null,C=!1;if(m){if(h&&!r&&this._cachedPrepPlanes)S=this._cachedPrepPlanes;else if(S=this._createPrepPlanes(s,c),C=!0,h){if(this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=S,this._cachedPrepBindGroup=null}else x=S}!r&&e instanceof ImageBitmap&&this._cachedSrcSource===e&&this._cachedSrcFlipY===t||Ud(i,g,e,a,o,t),h&&(this._cachedSrcSource=e instanceof ImageBitmap?e:null,this._cachedSrcFlipY=t);let w=!0;h&&this._cachedDst&&this._cachedDst.size>=d?(_=this._cachedDst,w=!1):(_=i.createBuffer({label:`${this.label}-dst`,size:d,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),h&&(this._cachedDst?.destroy(),this._cachedDst=_));let[T,E]=this.workgroupSize,D=Xd(u,d,E),O=l*this.bytesPerBlock;for(let e=0;e<D.length;e++){let t=D[e].rows*O,n=h?this._cachedStagings[e]:void 0;(!n||n.size<t)&&(n=i.createBuffer({label:`${this.label}-staging-${e}`,size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),h?(this._cachedStagings[e]?.destroy(),this._cachedStagings[e]=n):b.push(n)),y.push(n)}let ee=new Uint32Array(Jd*qd/4);D.forEach((e,t)=>{ee.set([l,u,a,o,e.y0],t*qd/4)});let k=`${l},${u},${a},${o},${D.length}`;h?(this._cachedParams||(this._cachedParams=i.createBuffer({label:`${this.label}-params`,size:Jd*qd,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._lastParamsKey=null),v=this._cachedParams,this._lastParamsKey!==k&&(i.queue.writeBuffer(v,0,ee),this._lastParamsKey=k)):(v=i.createBuffer({label:`${this.label}-params`,size:Jd*qd,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i.queue.writeBuffer(v,0,ee)),h&&(r||w||C||this._cachedBindGroupsPipeline!==f)&&(this._cachedBindGroups=[],this._cachedBindGroupsPipeline=f);let A=[];for(let e=0;e<D.length;e++){let t=h?this._cachedBindGroups[e]:void 0;if(!t){let n=[{binding:0,resource:S?S[0].createView():g.createView()},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:v,offset:e*qd,size:Gd}}];S?n.push({binding:3,resource:S[1].createView()}):p&&(this._sampler??=i.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),n.push({binding:3,resource:this._sampler})),t=i.createBindGroup({label:`${this.label}-bg-${e}`,layout:f.getBindGroupLayout(0),entries:n}),h&&(this._cachedBindGroups[e]=t)}A.push(t)}let te=h&&!C&&!r?this._cachedPrepBindGroup:null;m&&S&&!te&&(te=this._createPrepBindGroup(m,g.createView(),S,v),h&&(this._cachedPrepBindGroup=te));let j=n?this._createTiming():null,ne=performance.now(),M=[];for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e],r=e===0,a=e===D.length-1,o=i.createCommandEncoder({label:`${this.label}-encode-${e}`});if(r&&m&&te){let e=o.beginComputePass(j?{timestampWrites:{querySet:j.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(m),e.setBindGroup(0,te);let[t,n]=this.prepDispatch(l,u);e.dispatchWorkgroups(Math.ceil(t/T),Math.ceil(n/E),1),e.end()}let s=j&&(r||a)?{querySet:j.querySet,...r&&!m?{beginningOfPassWriteIndex:0}:{},...a?{endOfPassWriteIndex:1}:{}}:void 0,c=o.beginComputePass(s?{timestampWrites:s}:void 0);c.setPipeline(f),c.setBindGroup(0,A[e]),c.dispatchWorkgroups(Math.ceil(l/T),Math.ceil(n/E),1),c.end(),o.copyBufferToBuffer(_,t*O,y[e],0,n*O),j&&a&&(o.resolveQuerySet(j.querySet,0,2,j.resolve,0),o.copyBufferToBuffer(j.resolve,0,j.staging,0,16)),i.queue.submit([o.finish()]),M.push(y[e].mapAsync(GPUMapMode.READ,0,n*O))}let N=Zd(d);for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e];await M[e],N.set(new Uint8Array(y[e].getMappedRange(0,n*O)),t*O),y[e].unmap()}return{width:a,height:o,paddedWidth:s,paddedHeight:c,data:N,encodeMs:performance.now()-ne,gpuMs:j?await this._readTimingMs(j):void 0}}finally{if(h)this._resourcesBusy=!1;else{g?.destroy(),_?.destroy();for(let e of b)e.destroy();if(v?.destroy(),x)for(let e of x)e.destroy()}}}async encodeMipChainToBytes(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device;if(e.length===0)throw Error(`${this.label}Encoder: encodeMipChainToBytes needs at least one level`);let{pipeline:i,usesSampler:a,isOpaque:o}=await this._pipelineFor(n),s=this._prepPipelineReady?await this._prepPipelineReady:null,c=performance.now();e.forEach((e,t)=>{if(!e.width||!e.height)throw Error(`${this.label}Encoder: mip level ${t} has no dimensions`);if(e.data.length<e.width*e.height*4)throw Error(`${this.label}Encoder: mip level ${t} has ${e.data.length} bytes, expected ${e.width*e.height*4}`)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(e),f=l.map(e=>`${e.width}x${e.height}`).join()+(o?`|opaque`:``),p=!this._chainBusy;p&&(this._chainBusy=!0);let m,h,g,_,v,y,b,x=[],S=!1;try{let n=!0;if(p&&this._chainDst&&this._chainDst.size>=u?(b=this._chainDst,n=!1):(b=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),p&&(this._chainDst?.destroy(),this._chainDst=b)),p&&!n&&this._chainSig===f&&this._chainParams)m=this._chainTextures,_=this._chainParams,v=this._chainBindGroups,y=this._chainBandBindGroups,h=this._chainPrepPlanes,g=this._chainPrepBindGroups;else{let e=l.map((e,t)=>r.createTexture({label:`${this.label}-chain-src-${t}`,size:[e.paddedWidth,e.paddedHeight,1],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}));m=e,_=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let t=b,n=_,o=s?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):[];h=o,g=s?l.map((t,r)=>this._createPrepBindGroup(s,e[r].createView(),o[r],n,r*Wd)):[];let c=(c,u)=>{let d=l[c],f=[{binding:0,resource:s?o[c][0].createView():e[c].createView()},{binding:1,resource:{buffer:t,offset:d.dstOffset,size:d.byteLen}},{binding:2,resource:{buffer:n,offset:u*Wd,size:Gd}}];return s?f.push({binding:3,resource:o[c][1].createView()}):a&&f.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${c}`,layout:i.getBindGroupLayout(0),entries:f})};if(v=l.map((e,t)=>c(t,t)),y=d.map((e,t)=>c(0,l.length+t)),p){for(let e of this._chainTextures)e.destroy();for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainParams?.destroy(),this._chainTextures=m,this._chainPrepPlanes=o,this._chainPrepBindGroups=g,this._chainParams=_,this._chainBindGroups=v,this._chainBandBindGroups=y,this._chainSig=f}else S=!0}for(let t=0;t<e.length;t++){let n=e[t];r.queue.writeTexture({texture:m[t]},n.data,{bytesPerRow:n.width*4},[n.width,n.height,1])}return await this._submitChainAndRead(i,l,u,d,v,y,b,p,x,t,c,s&&g?{pipeline:s,bindGroups:g}:null)}finally{p?this._chainBusy=!1:b?.destroy();for(let e of x)e.destroy();if(S){if(m)for(let e of m)e.destroy();if(h)for(let e of h)for(let t of e)t.destroy();_?.destroy()}}}async encodeMipChainFromTexture(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device,{pipeline:i,usesSampler:a}=await this._pipelineFor(n),o=this._prepPipelineReady?await this._prepPipelineReady:null,s=performance.now(),c=[];for(let t=0;t<e.mipLevelCount;t++)c.push({width:Math.max(1,e.width>>t),height:Math.max(1,e.height>>t)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(c),f=!this._chainBusy;f&&(this._chainBusy=!0);let p,m=[],h,g=null;try{f&&this._chainDst&&this._chainDst.size>=u?p=this._chainDst:(p=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),f&&(this._chainDst?.destroy(),this._chainDst=p,this._chainSig=null)),h=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let n=p,c=h;g=o?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let _=g,v=o&&_?l.map((t,n)=>this._createPrepBindGroup(o,e.createView({baseMipLevel:n,mipLevelCount:1}),_[n],c,n*Wd)):null,y=(t,o)=>{let s=l[t],u=[{binding:0,resource:_?_[t][0].createView():e.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:{buffer:n,offset:s.dstOffset,size:s.byteLen}},{binding:2,resource:{buffer:c,offset:o*Wd,size:Gd}}];return _?u.push({binding:3,resource:_[t][1].createView()}):a&&u.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${t}`,layout:i.getBindGroupLayout(0),entries:u})},b=l.map((e,t)=>y(t,t)),x=d.map((e,t)=>y(0,l.length+t));return await this._submitChainAndRead(i,l,u,d,b,x,p,f,m,t,s,o&&v?{pipeline:o,bindGroups:v}:null)}finally{f?this._chainBusy=!1:p?.destroy();for(let e of m)e.destroy();if(h?.destroy(),g)for(let e of g)for(let t of e)t.destroy()}}_chainGeometry(e){let t=0,n=e.map(({width:e,height:n})=>{let r=e+3&-4,i=n+3&-4,a=r>>2,o=i>>2,s=a*o*this.bytesPerBlock,c=t;return t=Math.ceil((t+s)/Wd)*Wd,{width:e,height:n,paddedWidth:r,paddedHeight:i,blocksX:a,blocksY:o,byteLen:s,dstOffset:c}}),r=n[n.length-1],i=n[0];return{geoms:n,byteSpan:r.dstOffset+r.byteLen,bands:Xd(i.blocksY,i.byteLen,this.workgroupSize[1])}}_createChainParams(e,t){let n=e.length+t.length,r=this.device.createBuffer({label:`${this.label}-chain-params`,size:n*Wd,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=new Uint32Array(n*Wd/4);e.forEach((e,t)=>i.set([e.blocksX,e.blocksY,e.width,e.height,0],t*Wd/4));let a=e[0];return t.forEach((t,n)=>i.set([a.blocksX,a.blocksY,a.width,a.height,t.y0],(e.length+n)*Wd/4)),this.device.queue.writeBuffer(r,0,i),r}async _submitChainAndRead(e,t,n,r,i,a,o,s,c,l,u,d=null){let f=this.device,p=l?this._createTiming():null,[m,h]=this.workgroupSize,g=t[0],_=g.blocksX*this.bytesPerBlock,v=r.map((e,t)=>{let i=g.dstOffset+e.y0*_;return{start:i,len:(t===r.length-1?n:i+e.rows*_)-i}}),y=v.map(({len:e},t)=>{let n=s?this._chainStagings[t]:void 0;return(!n||n.size<e)&&(n=f.createBuffer({label:`${this.label}-chain-staging-${t}`,size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),s?(this._chainStagings[t]?.destroy(),this._chainStagings[t]=n):c.push(n)),n}),b=[];for(let n=0;n<r.length;n++){let s=n===0,c=n===r.length-1,l=f.createCommandEncoder({label:`${this.label}-encode-chain-${n}`});if(s&&d){let e=l.beginComputePass(p?{timestampWrites:{querySet:p.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(d.pipeline);for(let n=0;n<t.length;n++){let r=t[n];e.setBindGroup(0,d.bindGroups[n]);let[i,a]=this.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/m),Math.ceil(a/h),1)}e.end()}let u=p&&(s||c)?{querySet:p.querySet,...s&&!d?{beginningOfPassWriteIndex:0}:{},...c?{endOfPassWriteIndex:1}:{}}:void 0,_=l.beginComputePass(u?{timestampWrites:u}:void 0);if(_.setPipeline(e),_.setBindGroup(0,a[n]),_.dispatchWorkgroups(Math.ceil(g.blocksX/m),Math.ceil(r[n].rows/h),1),c)for(let e=1;e<t.length;e++){let n=t[e];_.setBindGroup(0,i[e]),_.dispatchWorkgroups(Math.ceil(n.blocksX/m),Math.ceil(n.blocksY/h),1)}_.end(),l.copyBufferToBuffer(o,v[n].start,y[n],0,v[n].len),p&&c&&(l.resolveQuerySet(p.querySet,0,2,p.resolve,0),l.copyBufferToBuffer(p.resolve,0,p.staging,0,16)),f.queue.submit([l.finish()]),b.push(y[n].mapAsync(GPUMapMode.READ,0,v[n].len))}let x=t.map(e=>({width:e.width,height:e.height,paddedWidth:e.paddedWidth,paddedHeight:e.paddedHeight,data:Zd(e.byteLen)}));for(let e=0;e<r.length;e++){let{start:n,len:i}=v[e];await b[e];let a=y[e].getMappedRange(0,i);if(e<r.length-1)x[0].data.set(new Uint8Array(a),n-g.dstOffset);else{let e=g.dstOffset+g.byteLen-n;x[0].data.set(new Uint8Array(a,0,e),n-g.dstOffset);for(let e=1;e<t.length;e++){let r=t[e];x[e].data.set(new Uint8Array(a,r.dstOffset-n,r.byteLen))}}y[e].unmap()}return{levels:x,encodeMs:performance.now()-u,gpuMs:p?await this._readTimingMs(p):void 0}}_createTiming(){let e=this.device;return e.features.has(`timestamp-query`)?{querySet:e.createQuerySet({type:`timestamp`,count:2}),resolve:e.createBuffer({label:`${this.label}-ts-resolve`,size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),staging:e.createBuffer({label:`${this.label}-ts-staging`,size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}:null}async _readTimingMs(e){await e.staging.mapAsync(GPUMapMode.READ);let[t,n]=new BigUint64Array(e.staging.getMappedRange().slice(0));if(e.staging.unmap(),e.staging.destroy(),e.resolve.destroy(),e.querySet.destroy(),n!==void 0&&t!==void 0&&n>t)return Number(n-t)/1e6}},$d=`// BC1 (DXT1) compute shader encoder.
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
`,ef=`// bc1 encoder — f16 variant (requires the shader-f16 feature).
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
`,tf=class extends Qd{static requiredFeature=Bd.BC;static textureFormats=[$.BC1,$.BC1_SRGB];get label(){return`bc1`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return $d}wgslSourceFastF16(){return ef}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc1-rgba-unorm-srgb`:`bc1-rgba-unorm`}},nf=`// BC4 (RGTC1) compute shader encoder.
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
`,rf=`// bc4 "fast" encoder — f16 variant (requires the shader-f16 feature).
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
`,af=class extends Qd{static requiredFeature=Bd.BC;static textureFormats=[$.BC4];get label(){return`bc4`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return nf}wgslSourceFastF16(){return rf}gpuTextureFormat(){return`bc4-r-unorm`}},of=`// BC5 (RGTC2) compute shader encoder.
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
`,sf=`// bc5 "fast" encoder — f16 variant (requires the shader-f16 feature).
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
`,cf=class extends Qd{static requiredFeature=Bd.BC;static textureFormats=[$.BC5];get label(){return`bc5`}get bytesPerBlock(){return 16}get supportsSrgb(){return!1}get srcTextureFormat(){return`rg8unorm`}wgslSource(){return of}wgslSourceFastF16(){return sf}gpuTextureFormat(){return`bc5-rg-unorm`}},lf=`// BC7 (BPTC) compute shader encoder — modes 6 and 4.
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
`,uf=`// bc7 encoder — f16 variant (requires the shader-f16 feature). The host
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
`,df=class extends Qd{static requiredFeature=Bd.BC;static textureFormats=[$.BC7,$.BC7_SRGB];get label(){return`bc7`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return lf}wgslSourceFastF16(){return uf}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc7-rgba-unorm-srgb`:`bc7-rgba-unorm`}},ff=`// ASTC 4×4 LDR compute shader encoder.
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
`,pf=`// astc4x4 encoder — f16 variant (requires the shader-f16 feature). Same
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
`,mf=`// astc4x4 encoder for OPAQUE sources — f16 (requires the shader-f16 feature).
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
`,hf=class extends Qd{static requiredFeature=Bd.ASTC;static textureFormats=[$.ASTC_4x4,$.ASTC_4x4_SRGB];get label(){return`astc4x4`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return ff}wgslSourceFastF16(){return pf}wgslSourceOpaqueF16(){return mf}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`astc-4x4-unorm-srgb`:`astc-4x4-unorm`}},gf=`// ETC2 RGB8 compute shader encoder.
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
`,_f=`// ETC2 RGB8 compute shader encoder.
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
`,vf=class extends Qd{static requiredFeature=Bd.ETC2;static textureFormats=[$.ETC2_RGB8,$.ETC2_RGB8_SRGB];get label(){return`etc2`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return gf}wgslSourceFastF16(){return _f}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`etc2-rgb8unorm-srgb`:`etc2-rgb8unorm`}},yf=`// EAC R11 (unsigned) compute shader encoder — f32 module.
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
`,bf=`// EAC R11 (unsigned) compute shader encoder — EXACT-VALUE f16 module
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
`,xf=class extends Qd{static requiredFeature=Bd.ETC2;static textureFormats=[$.EAC_R11];get label(){return`eac-r11`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return yf}wgslSourceFastF16(){return bf}gpuTextureFormat(){return`eac-r11unorm`}};function Sf(e,t,n={}){let{colorSpace:r=`srgb`,preferredFormat:i,quality:a=`high`}=n,o=r===`srgb`&&t!==`singleChannel`,s=Hd(e),c={format:o?$.BC1_SRGB:$.BC1,encoderClass:tf,astcNormalRemap:!1},l={format:o?$.ETC2_RGB8_SRGB:$.ETC2_RGB8,encoderClass:vf,astcNormalRemap:!1};if(i===`bc1`){if(t!==`color`)console.warn(`[gputex] preferredFormat 'bc1' ignored for hint '${t}' \u2014 BC1 is for opaque colour: it has no real alpha channel and is unsuitable for normal maps and single-channel data.`);else if(s.bc)return c}if(a===`low`&&t===`color`){if(s.bc)return c;if(s.etc2)return l}if(t===`singleChannel`){if(s.bc)return{format:$.BC4,encoderClass:af,astcNormalRemap:!1};if(s.etc2)return{format:$.EAC_R11,encoderClass:xf,astcNormalRemap:!1}}return s.bc?t===`normal`?{format:$.BC5,encoderClass:cf,astcNormalRemap:!1}:{format:o?$.BC7_SRGB:$.BC7,encoderClass:df,astcNormalRemap:!1}:s.astc?{format:o?$.ASTC_4x4_SRGB:$.ASTC_4x4,encoderClass:hf,astcNormalRemap:t===`normal`}:s.etc2&&t===`color`?l:{format:null,encoderClass:null,astcNormalRemap:!1}}function Cf(e,t){return 32-Math.clz32(Math.max(e,t))}var wf=`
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
`,Tf=new WeakMap;function Ef(e){let t=Tf.get(e);return t||(t=e.createComputePipelineAsync({label:`gputex-mipgen-pipeline`,layout:`auto`,compute:{module:e.createShaderModule({label:`gputex-mipgen`,code:wf}),entryPoint:`downsample`}}),Tf.set(e,t),t.catch(()=>Tf.delete(e))),t}async function Df(e,t,{flipY:n=!1}={}){let r=t.width,i=t.height;if(!r||!i)throw Error(`generateGpuMipChain: source has no dimensions`);let a=Cf(r,i),o=e.createTexture({label:`gputex-mip-chain`,size:[r,i,1],format:`rgba8unorm`,mipLevelCount:a,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});e.queue.copyExternalImageToTexture({source:t,flipY:n},{texture:o},[r,i,1]);let s=await Ef(e),c=e.createCommandEncoder({label:`gputex-mipgen`}),l=c.beginComputePass();l.setPipeline(s);for(let t=0;t+1<a;t++){let n=e.createBindGroup({label:`gputex-mipgen-bg-${t}`,layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:o.createView({baseMipLevel:t+1,mipLevelCount:1})}]});l.setBindGroup(0,n);let a=Math.max(1,r>>t+1),c=Math.max(1,i>>t+1);l.dispatchWorkgroups(Math.ceil(a/8),Math.ceil(c/8),1)}return l.end(),e.queue.submit([c.finish()]),o}$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB,$.ASTC_4x4,$.ASTC_4x4_SRGB,$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11,$.BC1_SRGB,$.BC7_SRGB,$.ASTC_4x4_SRGB,$.ETC2_RGB8_SRGB;var Of=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`alphaMap`],kf=256,Af=20,jf=`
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
`,Mf={COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},Nf={COPY_DST:2,TEXTURE_BINDING:4,RENDER_ATTACHMENT:16},Pf=null,Ff=new Map,If=null,Lf=null,Rf=null;function zf(e){return e.backend.device??null}function Bf(e,t){let n=Ff.get(t);return n||(n=new t({device:e,ownsDevice:!1}),Ff.set(t,n)),n}function Vf(e){if(!If){let t=e.createShaderModule({label:`gputex-repack256`,code:jf});If=e.createComputePipelineAsync({label:`gputex-repack256-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`main`}})}return If}function Hf(e){let t=zf(e);if(!t)return Promise.resolve();Pf=t;let n=[Vf(t)];for(let{hint:e,colorSpace:r}of[{hint:`color`,colorSpace:`srgb`},{hint:`colorWithAlpha`,colorSpace:`srgb`},{hint:`singleChannel`,colorSpace:`linear`}]){let i=Sf(t,e,{colorSpace:r,quality:`high`});i.encoderClass&&n.push(Bf(t,i.encoderClass).ready())}return Promise.allSettled(n).then(()=>void 0)}async function Uf(){let e=Pf;Pf=null,If=null;try{e?.queue&&await e.queue.onSubmittedWorkDone()}catch{}for(let e of Ff.values())e.destroy();Ff.clear(),Lf?.destroy(),Lf=null,Rf?.destroy(),Rf=null}function Wf(e,t){t.wrapS=e.wrapS,t.wrapT=e.wrapT,t.anisotropy=e.anisotropy,t.repeat.copy(e.repeat),t.offset.copy(e.offset),t.center.copy(e.center),t.rotation=e.rotation,t.matrixAutoUpdate=e.matrixAutoUpdate,t.name=e.name}function Gf(e,t,n,r){return t&&t.size>=n?t:(t?.destroy(),e.createBuffer({label:r,size:n,usage:Mf.STORAGE|Mf.COPY_SRC}))}async function Kf(e,t,n,r,i,a,o){let s=n.width,c=n.height,l;a?l=await Df(e,n,{flipY:i}):(l=e.createTexture({label:`gputex-src-0`,size:[s,c,1],format:`rgba8unorm`,mipLevelCount:1,usage:Nf.COPY_DST|Nf.RENDER_ATTACHMENT|Nf.TEXTURE_BINDING}),e.queue.copyExternalImageToTexture({source:n,flipY:i},{texture:l},[s,c,1]));let u=null,d=null,f=null;try{let{pipeline:n,usesSampler:i}=await t._pipelineFor(o),a=t._prepPipelineReady?await t._prepPipelineReady:null,p=[];for(let e=0;e<l.mipLevelCount;e++)p.push({width:Math.max(1,s>>e),height:Math.max(1,c>>e)});let{geoms:m,byteSpan:h,bands:g}=t._chainGeometry(p);Lf=Gf(e,Lf,h,`gputex-gpu-dst`);let _=Lf;u=t._createChainParams(m,g),i&&(t._sampler??=e.createSampler({label:`${t.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})),f=a?m.map(e=>t._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let v=a&&f?m.map((e,n)=>t._createPrepBindGroup(a,l.createView({baseMipLevel:n,mipLevelCount:1}),f[n],u,n*kf)):null,y=(r,a)=>{let o=m[r],s=[{binding:0,resource:f?f[r][0].createView():l.createView({baseMipLevel:r,mipLevelCount:1})},{binding:1,resource:{buffer:_,offset:o.dstOffset,size:o.byteLen}},{binding:2,resource:{buffer:u,offset:a*kf,size:Af}}];return f?s.push({binding:3,resource:f[r][1].createView()}):i&&s.push({binding:3,resource:t._sampler}),e.createBindGroup({label:`${t.label}-gpu-bg-${r}`,layout:n.getBindGroupLayout(0),entries:s})},b=m.map((e,t)=>y(t,t)),x=g.map((e,t)=>y(0,m.length+t)),S=0,C=m.map((e,n)=>{let r=e.blocksX*t.bytesPerBlock,i=!!(r&255),a=i?r+255&-256:r,o=i?S:e.dstOffset;return i&&(S+=a*e.blocksY),{level:n,width:e.paddedWidth,height:e.paddedHeight,blocksY:e.blocksY,rowBytes:r,alignedRowBytes:a,srcOffset:e.dstOffset,alignedOffset:o,needsRepack:i}}),w=C.filter(e=>e.needsRepack),T=null,E=[];if(w.length>0){T=await Vf(e),Rf=Gf(e,Rf,S,`gputex-gpu-aligned`),d=e.createBuffer({label:`gputex-repack-params`,size:w.length*kf,usage:Mf.UNIFORM|Mf.COPY_DST});let t=new Uint32Array(w.length*kf/4);w.forEach((e,n)=>{t.set([e.srcOffset>>3,e.alignedOffset>>3,e.rowBytes>>3,e.alignedRowBytes>>3,e.blocksY],n*kf/4)}),e.queue.writeBuffer(d,0,t);let n=T.getBindGroupLayout(0);E=w.map((t,r)=>e.createBindGroup({label:`gputex-repack-bg-${r}`,layout:n,entries:[{binding:0,resource:{buffer:_}},{binding:1,resource:{buffer:Rf}},{binding:2,resource:{buffer:d,offset:r*kf,size:Af}}]}))}let D=e.createTexture({label:`gputex-${r}-${s}x${c}`,size:[s,c,1],mipLevelCount:m.length,format:r,usage:Nf.TEXTURE_BINDING|Nf.COPY_DST}),[O,ee]=t.workgroupSize,k=m[0];for(let r=0;r<g.length;r++){let i=r===0,o=r===g.length-1,s=e.createCommandEncoder({label:`gputex-gpu-chain-${r}`});if(i&&a&&v){let e=s.beginComputePass();e.setPipeline(a);for(let n=0;n<m.length;n++){let r=m[n];e.setBindGroup(0,v[n]);let[i,a]=t.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/O),Math.ceil(a/ee),1)}e.end()}let c=s.beginComputePass();if(c.setPipeline(n),c.setBindGroup(0,x[r]),c.dispatchWorkgroups(Math.ceil(k.blocksX/O),Math.ceil(g[r].rows/ee),1),o)for(let e=1;e<m.length;e++){let t=m[e];c.setBindGroup(0,b[e]),c.dispatchWorkgroups(Math.ceil(t.blocksX/O),Math.ceil(t.blocksY/ee),1)}if(c.end(),o){if(T&&w.length>0){let e=s.beginComputePass();e.setPipeline(T);for(let t=0;t<w.length;t++){let n=w[t];e.setBindGroup(0,E[t]),e.dispatchWorkgroups(Math.ceil((n.rowBytes>>3)/8),Math.ceil(n.blocksY/8),1)}e.end()}for(let e of C)s.copyBufferToTexture({buffer:e.needsRepack?Rf:_,offset:e.alignedOffset,bytesPerRow:e.alignedRowBytes,rowsPerImage:e.blocksY},{texture:D,mipLevel:e.level},[e.width,e.height,1])}e.queue.submit([s.finish()])}return{gpuTexture:D,bytes:m.reduce((e,t)=>e+t.byteLen,0)}}finally{if(l.destroy(),u?.destroy(),d?.destroy(),f)for(let e of f)for(let t of e)t.destroy()}}async function qf(e,t=[]){let n=Pf;if(!n)return;let r=new Map,i=e=>{let t=r.get(e);return t||(t={texture:e,refs:[],appliers:[],needsAlpha:!1},r.set(e,t)),t};for(let t of e)t.traverse(e=>{if(!(e instanceof F))return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e instanceof T)for(let t of Of){let n=e[t];if(!(n instanceof be))continue;let r=i(n);r.refs.push({material:e,slot:t}),(t===`alphaMap`||t===`map`&&(e.transparent||e.alphaTest>0||e.alphaToCoverage||e.aoMap===n))&&(r.needsAlpha=!0)}});for(let e of t){let t=i(e.texture);t.explicitHint=e.hint,t.explicitColorSpace=e.colorSpace,t.appliers.push(e.apply)}let a=0;for(let e of r.values()){let t=e.texture,r=t.image;if(!r||typeof r.width!=`number`||typeof r.height!=`number`)continue;let{width:i,height:o}=r;if(i<16||o<16||i%4!=0||o%4!=0)continue;let s=e.explicitHint??(e.needsAlpha?`colorWithAlpha`:`color`),c=e.explicitColorSpace??(t.colorSpace===`srgb`?`srgb`:`linear`),l=Sf(n,s,{colorSpace:c,quality:`high`});if(!l.format||!l.encoderClass)continue;let u=Bf(n,l.encoderClass);if(!u.supportsSampling)continue;let d=c===`srgb`&&u.supportsSrgb,f=u.gpuTextureFormat({colorSpace:d?`srgb`:`linear`}),p=t.generateMipmaps!==!1,m,h;try{({gpuTexture:m,bytes:h}=await Kf(n,u,r,f,t.flipY,p,s===`color`))}catch(e){console.warn(`[compress] GPU-direct compression failed, keeping RGBA8:`,e);continue}let g=new b(m);g.image={width:i,height:o},g.colorSpace=c===`srgb`&&u.supportsSrgb?x:ae,g.minFilter=p?Te:N,g.magFilter=N,g.generateMipmaps=!1,g.flipY=!1,Wf(t,g),g.userData.gputexFormat=l.format,g.userData.compressedBytes=h;let _=g.dispose.bind(g);g.dispose=()=>{m.destroy(),_()};for(let{material:t,slot:n}of e.refs)t[n]=g;for(let t of e.appliers)t(g);t.dispose(),r.width=0,r.height=0,a+=i*o,a>=1048576&&(a=0,await qi())}}function Jf(e,t,n=[]){let r=e.backend,i=new Set(n),a=new Set;for(let e of t)e.traverse(e=>{if(!(e instanceof F))return;e.geometry&&a.add(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e)continue;for(let t of Object.values(e))t&&t.isTexture&&i.add(t);let t=e.opts;if(t)for(let e of Object.values(t))e&&e.isTexture&&i.add(e)}});for(let e of a){!e.boundingSphere&&e.attributes.position&&e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index]){if(!t||!(`array`in t)||!t.array||t.array.byteLength===0||t.usage===35048)continue;let e=r.getBufferAttribute(t);r.get(e)?.buffer&&(t.array=new t.array.constructor(0))}}for(let e of i)if(r.get(e)?.texture){if(e instanceof pe&&Array.isArray(e.mipmaps))for(let t of e.mipmaps)t.data&&t.data.byteLength>0&&(t.data=new Uint8Array);else if(e instanceof w||e instanceof re){let t=e.image?.data;if(t&&t.byteLength>0){let n=t.constructor;e.image.data=new n(0)}}}}var Yf=72,Xf=172,Zf=26,Qf=200;function $f(e,t){let n=document.getElementById(`perf`),r=document.getElementById(`perfFps`),i=document.getElementById(`perfMode`),a=document.getElementById(`perfFrame`),o=document.getElementById(`perfGpu`),s=document.getElementById(`perfCpu`),c=document.getElementById(`perfDraws`),l=document.getElementById(`perfHeapRow`),u=document.getElementById(`perfHeap`),d=document.getElementById(`perfRes`),f=document.getElementById(`perfRef60`),p=document.getElementById(`perfFill`),m=document.getElementById(`perfLine`),h=e.backend,g=!!h.trackTimestamp,_=performance.memory;_||(l.hidden=!0,u.hidden=!0);let v=t,y=!1,b=!0,x=0,S=0,C=0,w=0,T=0,E=0,D=null,O=!1,ee=0,k=0,A=new Float32Array(Yf),te=0,j=0;function ne(){document.body.classList.toggle(`perf`,v),n.setAttribute(`aria-hidden`,String(!v)),g&&(h.trackTimestamp=v),v||(w=0,T=0,E=0,S=0)}ne();function M(e){return e>=1e6?(e/1e6).toFixed(2)+`M`:e>=1e3?Math.round(e/1e3)+`K`:String(e)}function N(e,t){let n=(Zf-Math.min(24,16.67/e*23)).toFixed(1);if(f.setAttribute(`y1`,n),f.setAttribute(`y2`,n),j<2)return;let r=Xf/71,i=Yf-j,a=[];for(let t=0;t<j;t++){let n=(te-j+t+Yf)%Yf,o=A[n],s=((i+t)*r).toFixed(1),c=(Zf-Math.max(1,Math.min(24.5,o/e*23))).toFixed(1);a.push(`${s},${c}`)}let o=a.join(` `),s=(i*r).toFixed(1),c=Xf.toFixed(1);m.setAttribute(`points`,o),p.setAttribute(`points`,`${s},${Zf} ${o} ${c},${Zf}`);let l=t>25?`#f57c5e`:t>17.5?`#ffce91`:`#85dba0`,u=t>25?`#f57c5e28`:t>17.5?`#ffce9128`:`#85dba028`;m.setAttribute(`stroke`,l),p.setAttribute(`fill`,u)}function re(t){let l=w>0?T/w:0,f=w>0?E/w:0,p=l>0?1e3/l:0;r.textContent=p>0?`${Math.round(p)} FPS`:`-- FPS`;let m=Hs.value?` · SSR`:` · Planar`;i.textContent=`WebGPU · TRAA${m}`,n.dataset.era=y?`2127`:`2027`,a.textContent=l>0?`${l.toFixed(1)} ms`:`—`,o.textContent=D===null?`—`:`${D.toFixed(2)} ms`,s.textContent=`${f.toFixed(2)} ms`,c.textContent=`${ee} / ${M(k)}`,_&&(u.textContent=`${(_.usedJSHeapSize/1048576).toFixed(0)} MiB`);let h=e.domElement.width,g=e.domElement.height;d.textContent=`${h}×${g}`;let v=33.4;for(let e=0;e<j;e++){let t=A[(te-j+e+Yf)%Yf];t>v&&(v=t)}N(Math.min(66.7,v*1.15),l),w=0,T=0,E=0,C=t}return{setVisible(e){v=e,ne()},toggle(){return v=!v,ne(),v},setFuture(e){y=e},begin(t){if(v){if(S>0){let e=t-S;e>0&&e<500&&(T+=e,w++,A[te]=e,te=(te+1)%Yf,j<Yf&&j++)}S=t,x=performance.now(),b=e.info.autoReset,e.info.autoReset=!1,e.info.reset()}},end(t){v&&(E+=performance.now()-x,ee=e.info.render.drawCalls,k=e.info.render.triangles,e.info.autoReset=b,g&&!O&&(O=!0,e.resolveTimestampsAsync(`render`).then(e=>{typeof e==`number`&&Number.isFinite(e)&&e>=0&&(D=D===null?e:D*.8+e*.2)}).catch(()=>{}).finally(()=>{O=!1})),t-C>=Qf&&re(t))}}}var ep=ct(new xe(800,800,800,800)).setGroup(Ye),tp=ct(new xe).setGroup(Ye);function np(e,t){let n=document.createElement(`canvas`);n.width=1024,n.height=288;let r=n.getContext(`2d`),i=new be(n);i.colorSpace=x;let a=new fe({map:i,color:new ue(1.65,1.65,1.65)});for(let n of pi[+(t>=5)])for(let r of[-1,1]){let i=new F(new v(2.26,.626),a);i.position.set(Ma(t)+ja(t)*1.66,2.77,n+r*.098),i.rotation.y=r===1?0:Math.PI,e.add(i)}let o=``;return e=>{let{r:n,t:a,exit:s,warning:c}=e,l=a<0?-a:232-a,u=c||s<0&&s>=-4?`発車します`:a<0&&a>=-20?`電車がまいります`:a>=0&&s<0?`停車中`:Math.ceil(l/60)+`分後`;if(o===u)return;o=u,r.fillStyle=`#11191a`,r.fillRect(0,0,1024,288),r.fillStyle=`#cc2040`,r.fillRect(0,0,1024,8);function d(e,t,n,i,a=`#fff`){r.font=`bold `+i+`px sans-serif`,r.fillStyle=a,r.fillText(e,t,n)}d(t+`  東横線　`+(t<5?`横浜方面`:`渋谷方面`),21,65,46),d(`TŌYOKO LINE`,737,63,31,`#dfdfde`),r.fillStyle=n.cars===8?`#2c5087`:`#ac361e`,r.fillRect(17,92,183,97),d(n.kind,34,169,72),d(n.destination,242,170,74,`#ffc862`),d(n.cars+`両`,826,168,66,`#83f6af`),d(n.english,24,252,39),d(u,530,259,48,c?`#fe6443`:`#ffce7a`),r.fillStyle=`#01020655`;for(let e=90;e<288;e+=4)r.fillRect(0,e,1024,1);i.needsUpdate=!0}}async function rp(e){let t=new D,n=[],r=pc.map(()=>[]);e.traverse(e=>{if(e.name.startsWith(`gate:`)){r[Number(e.name.slice(5))-3].push(e);for(let t of e.children)t.userData.slide&&(n.push(t),t.visible=!1)}});let i=[],a=new Ce,o=new Ce;for(let e of[-1,1]){let n=new D;for(let t of r[0][0].children)if(t.userData.slide===e){let e=t.clone();e.visible=!0,n.add(e)}let s=await Ms(n);for(let[n,c]of r.entries()){let r=n+3,l=[];for(let e of s.children){let n=new A(e.geometry,e.material,40);n.instanceMatrix.setUsage(_),n.receiveShadow=!0,n.frustumCulled=!1,t.add(n),l.push(n)}let u=-1;i.push(()=>{let t=Dc[n].doors;if(t!==u){u=t;for(let[n,i]of c.entries()){let s=Math.floor((100-i.position.z)/20);a.makeTranslation(_c(r,s)?t*1.102*e:0,0,0),o.multiplyMatrices(i.matrixWorld,a);for(let e of l)e.setMatrixAt(n,o)}for(let e of l)e.instanceMatrix.needsUpdate=!0}})}}return{root:t,restore(){for(let e of n)e.visible=!0},animate(){for(let e of i)e()}}}async function ip(e,t){let n=await rp(e),r=await nl(),i=new D;i.add(n.root,r.root);let a=pc.map(e=>np(i,e.track)),o={time:kc(t),paused:t.get(`paused`)===`1`};function s(e){o.paused||(o.time+=e);for(let[t,{r:n,consist:i,cars:s,join:c}]of r.formations.entries()){let r=Dc[t]=Ec(n,o.time),l=ep.value.getComponent(t);if(ep.value.setComponent(t,r.active?r.centre:800),tp.value.setComponent(t,e&&Math.abs(r.centre-l)<4?r.centre-l:0),a[t](r),i.visible=r.active,r.active)for(let e=0;e<s.length;e++){let{unit:t,moving:i,side:a}=s[e],o=gc(n.track,e)+r.dz,l=Va(n.track,o-6.67),u=Va(n.track,o+6.67),d=Ia(n.track,l),f=Ia(n.track,u);t.position.set((d+f)/2,(Fa(l)+Fa(u))/2,(l+u)/2),t.rotation.set(-Math.atan2(Fa(u)-Fa(l),Math.hypot(f-d,u-l)),Math.atan2(f-d,u-l),0,`YXZ`),e&&c(e,t,s[e-1].unit);for(let e=0;e<i.length;e++)i[e].position.set(-a*r.doors*.093,0,(e===0?-1:1)*r.doors*.675)}}n.animate()}return{root:i,clock:o,update:s,restore:n.restore}}function ap(){let e=en().y.mul(en().y),t=Gt.z.mul(2.1).add(Nu.mul(1.66)).add(Gt.x.mul(.71));return Gt.add(L(e.mul(.032).mul(Fe(t)),0,e.mul(.046).mul(St(t.mul(.75)))))}async function op(e){let t=Y(401238),n=(e,n)=>e+t()*(n-e),{sin:r,cos:i,PI:a}=Math,o=[],s=[],c=[],l=[],u=[7442212,0xb7c951,7311905,0x99b630,4557620,0x98bc42].map(e=>new ue(e));function d(e,d,f){let p=u[Math.floor(t()*u.length)],m=7+Math.floor(7*t()),h=r(d*1.72)+.52*i(e*2.1),g=n(.14,.58),_=n(.014,.046);for(let t=0;t<m;t++){let u=t*2.4+d,m=i(u),v=r(u),y=f*n(.65,1.17),b=_*n(.57,1.37),x=n(.006,.053),S=n(.22,.87),C=n(-2.74,2.74),w=n(.7,1.3),T=y>.27?6:4;for(let t=0;t<=T;t++){let n=t/T,f=x+S*y*n*(1-.48*n),_=u+C*n,E=e+m*f+.12*h*y*n*n,D=d+v*f-g*y*n*n,O=-1.391+y*n*(1-.68*S*n*n),ee=b*(.4+.64*r(a*n))*(1-n**5),k=o.length/3;for(let e of[-1,1]){o.push(E-r(_)*ee*e,O,D+i(_)*ee*e);let t=w*(.18+1.21*n)*(.91+.16*e);s.push(p.r*t,p.g*t,p.b*t),c.push(e,n)}t&&l.push(k-2,k,k-1,k-1,k,k+1)}}}for(let e of[-1,1]){e===1&&await qi();for(let r=0;r<196;r++){let r=n(-57,57);if(e<0&&r<-2.5)continue;let i=t()<.49?n(6.96,7.89):n(4.44,5.06),a=n(.22,.71);for(let t=0;t<8;t++)d(e*(i+n(-.15,.15)),r+n(-.42,.42),a*n(.56,1))}for(let r=-86;r<87;r++){if(e<0&&r<-4||t()<.49)continue;let i=sn+n(-.35,.35),a=r*.625,o=n(.13,.38);for(let t=0;t<4;t++)d(e*(i+n(-.105,.105)),a+n(-.087,.087),o*n(.58,1))}}await qi();let f=new De;f.setAttribute(`position`,new g(o,3)),f.setAttribute(`uv`,new g(c,2)),f.setAttribute(`color`,new g(s,3)),f.setIndex(l),f.computeVertexNormals();let p=new T({side:2,roughness:.8,vertexColors:!0});p.userData={organic:!0,finish:`riverGrass`};let m=new F(f,p);m.receiveShadow=!0,e.add(m)}function sp(e,t){switch(e){case`groundcover`:{let e=en(),n=Be(e.mul(2)),r=B(.005,.026,U(n.x.sub(.5))).oneMinus(),i=Pt(.5,e.x).mul(Pt(e.y,.5)),a=B(.04,.93,n.y),o=B(.66,.93,t.r),s=H(R(1.28),R(.32),a),c=R(.98).sub(a.mul(.34)).sub(U(n.x.sub(.5)).mul(.35)).add(r.mul(.64)).add(o.mul(.34));return H(c,s,i)}case`crown`:{let e=B(-.005,.04,t.g.sub(t.r)).oneMinus();return R(1.04).sub(B(.04,.45,t.g).mul(.51)).add(e.mul(4))}case`liriope`:return H(R(1.29),R(.51),en().y);case`epiphyte`:return H(R(.89),R(.34),en().y);case`riverGrass`:return H(R(1.48),R(.49),en().y);case`pond`:return en().x;case`windfall`:return R(.86);default:return null}}function cp(e,t){let n=Ut(e,0,1),r=H(n,Ct(n),.54),i=L(.82,.73,1.95).mul(t);return{opticalDepth:i,transmission:r.mul(Et(i.negate()))}}function lp(e,t,n,r,i,a){let o=Re(e,n).negate(),s=I(0,o.add(.24).div(1.24)),c=Re(t,n).negate(),l=.52,u=R(1-l*l).mul(tt(I(.01,R(1.2704).sub(c.mul(2*l))),-1.5)),d=R(.42).mul(R(1).sub(U(o))),f=i.mul(Et(a.mul(d).negate()));return r.mul(1/Math.PI).mul(f).mul(s).mul(R(.63).add(u.mul(.33)))}async function up(e=!1){let t=e?`afterlight.bin`:Qu?`evening.bin`:`daylight.bin`,n=`./`+t+`?bake=07d&grid=`+nd.toArray().join(`x`),r=nd.x*nd.y*nd.z*24*Uint16Array.BYTES_PER_ELEMENT,i;try{let e=await fetch(n,{cache:`no-cache`});if(!e.ok)throw new Ru(`probes`,t+` (HTTP `+e.status+`)`);if(i=await e.arrayBuffer(),i.byteLength!==r)throw new Ru(`probes`,t+` (`+i.byteLength+` / `+r+` bytes)`)}catch(e){throw e instanceof Ru?e:new Ru(`probes`,t,e)}let a=new Uint16Array(i),o=new re(a,nd.x*6,nd.y,nd.z);return o.format=f,o.type=k,o.minFilter=o.magFilter=N,o.needsUpdate=!0,o}var dp=class extends r{alongTrack;constructor(e=!1){super(),this.alongTrack=e}setup(e){let t=e.scene?.environment;if(!t)return null;let n=pt.negate().reflect(Ht),r=H(n,Ht,Yt(qe)).normalize().transformDirection(ht),i=e.scene.userData.approaches,a=xt(t,r,qe);if(this.alongTrack&&i){let e=Qt.z,n=(t,n)=>{let i=Ut(e.sub(n).mul(.045),-.9,.9);return xt(t,kt(r.add(L(0,0,i))),qe)};a=H(n(i[0],-81),n(t,8.4),B(-83,-5,e)),a=H(a,n(i[1],81),B(6,82,e))}return e.context.radiance.addAssign(a.mul(Jt)),null}},fp=R(0),pp=(e,t)=>rn(e,t);function mp(e,t,n,r){let i=B(14.1,15.75,U(t.x.sub(8))).add(B(104,107.75,U(t.z))).add(B(3.9,5,t.y)).add(B(.3,1.8,t.y.negate())).toVar(),a=n.y.mul(.5).add(.5),o=H(L(.125,.098,.082),L(.48,.57,.73),a),s=o.toVar(),c=r?H(L(.125,.098,.082),L(.48,.57,.73),a.oneMinus()):null,l=r?c.toVar():null;return $t(i.lessThan(1),()=>{let a=L(rd.x,rd.y,rd.z),u=L(nd.x,nd.y,nd.z),d=n.mul(n),f=Ve(n.x.greaterThanEqual(0),R(0),R(1)),p=Ve(n.y.greaterThanEqual(0),R(2),R(3)),m=Ve(n.z.greaterThanEqual(0),R(4),R(5)),h=t.add(n.mul(.185)).sub(a).div(id),g=Ut(h,L(0),u.sub(1)).add(.5).div(u),_=t=>Vt(e,L(t.add(g.x).div(6),g.y,g.z)).level(fp).rgb,v=_(f).mul(d.x).add(_(p).mul(d.y)).add(_(m).mul(d.z));if(s.assign(H(v,o,i)),r){let r=t.sub(n.mul(.185)).sub(a).div(id),o=Ut(r,L(0),u.sub(1)).add(.5).div(u),s=t=>Vt(e,L(t.add(o.x).div(6),o.y,o.z)).level(fp).rgb,h=s(R(1).sub(f)).mul(d.x).add(s(R(5).sub(p)).mul(d.y)).add(s(R(9).sub(m)).mul(d.z));l.assign(H(h,c,i))}}),{front:s.mul(Math.PI),back:r?l.mul(Math.PI):null}}var hp=st(([e])=>{let t=ld.field.x,n=L(1).toVar();return $t(t.greaterThanEqual(0),()=>{let r=Ut(e.z.sub(ld.field.w).mul(.021),-.53,.61),i=B(.52,.596,t.sub(r)).mul(B(cd+.28,cd+.38,t.add(r.mul(.78))).oneMinus()),a=ld.field.z,o=wt(Xe(e.z.mul(.25)),3),s=Pt(1.5,o),c=Pt(3.14,e.y).mul(Pt(e.y,3.25)),l=H(L(1),L(.061,.118,.18),i);n.assign(l.mul(H(L(1),H(L(.045),L(1.1,2.77,3.21),s.mul(a)),i.mul(c))))}),n}),gp=class extends n{opts;sampledMap;leafOpt=null;constructor(e,t=null){super(),this.opts=e,this.sampledMap=t}start(e){let{finish:t,sourceMap:n,reflection:r}=this.opts;if(r)this.leafOpt=null;else{let e=sp(t,this.sampledMap??(n?V(n,en()):null));this.leafOpt=e?cp(Xt.rgb,e):null}super.start(e)}direct(e,t){super.direct(e,t);let{reflectedLight:n,lightDirection:r,lightColor:i}=e;if(this.leafOpt&&n.directDiffuse.addAssign(lp(Ht,pt,r,i,this.leafOpt.transmission,this.leafOpt.opticalDepth)),!this.opts.weather&&!this.opts.moving){let e=Qt,t=Ut(e.y.oneMinus().add(1.73).div(ed.y),0,Qu?16:5),r=e.x.add(t.mul(ed.x)),i=e.z.add(t.mul(ed.z)),a=qt(80,100,100,80).sub(U(ep.sub(i))),o=B(qt(-.2),qt(.2),a),s=qt(-5.815,5.815,10.245,21.875),c=Qu?I(e.x.sub(s),s.sub(r)):I(s.sub(e.x),r.sub(s)),l=Re(o,B(qt(1.35),qt(1.52),c).oneMinus()),u=Ut(l,0,1).mul(B(2.56,2.79,e.y).oneMinus()).mul(.91);if(n.directDiffuse.mulAssign(u.oneMinus()),n.directSpecular.mulAssign(u.oneMinus()),this.opts.floor){let t=Re(o,B(qt(1.5),qt(4.4),U(s.sub(e.x))).oneMinus());n.directDiffuse.addAssign(L(.037,.042,.039).mul(t))}}}indirectSpecular(e){let{field:t}=this.opts,{front:n,back:r}=mp(t,Qt,yt,!!this.leafOpt);e.context.iblIrradiance.assign(Qu&&!this.opts.weather?n:n.mul(1.28)),super.indirectSpecular(e),this.leafOpt&&r&&e.context.reflectedLight.indirectDiffuse.addAssign(r.mul(this.leafOpt.transmission).mul(.46/Math.PI))}finish(e){if(super.finish(e),this.opts.weather)return;let{reflectedLight:t,outgoingLight:n}=e.context,r=ld.field.x;$t(r.greaterThanEqual(0),()=>{let e=Qt,i=Ut(e.z.sub(ld.field.w).mul(.021),-.53,.61),a=B(.46,1,r.sub(i)).mul(B(cd,cd+.46,r.add(i.mul(.46))).oneMinus()),o=ld.field.z,s=Et(U(r.sub(sd+.21).sub(i.mul(.75))).mul(-9)).add(Et(U(r.sub(cd).sub(i.mul(.39))).mul(-7)).mul(.84)),c=t.directDiffuse.add(t.directSpecular),l=t.indirectDiffuse.add(t.indirectSpecular),u=l.mul(L(.036,.119,.211)).mul(R(.53).add(o.mul(.62))).toVar(),d=Fe(r.mul(3.04).add(e.z.mul(.23)));u.addAssign(c.mul(L(.26,.088,.028).mul(o).mul(R(1).add(d.mul(.071))).add(L(.012,.035,.058))));let f=L($e(e.x).mul(2.97),3.2,Xe(e.z.sub(4).div(12)).mul(12).add(10)).sub(e),p=L(f.x,f.y,$e(f.z).mul(I(0,U(f.z).sub(1.28)))),m=I(0,Re(kt(p.add(1e-4)),yt));u.addAssign(L(.057,.238,.385).mul(m).mul(Xt.rgb).mul(o).div(R(1).add(Re(p,p).mul(.15))));let h=H(l.add(c),u,a);n.assign(h.add(s.mul(c.mul(L(1.4,.96,.72)).add(Xt.rgb.mul(L(.63,.45,.26))))))})}},_p=class e extends t{source;opts;cacheKey;refl=null;reflClipped=null;sampledMap=null;pavingSlope=null;agedRelief=null;constructor(e,t){if(super(),this.source=e,this.opts=t,this.cacheKey=[t.moving,!!t.weather,t.organic,!!e.userData.sway,!!e.userData.swim,t.aged,t.finish,t.packedRoughness,t.packedAO,t.hasEmissive,!!e.userData.atlasEmissive,!!e.userData.paintEmissive,!!t.clipFloor,!!t.reflection].join(`-`),this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.roughnessMap=t.packedRoughness?null:e.roughnessMap,this.aoMap=t.packedAO?null:e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.userData.atlasEmissive?null:e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.transparent=e.transparent,this.opacity=e.opacity,t.finish===`laminate`){let e=Yt(U(Re(Ht,pt)).clamp(0,1).oneMinus());this.opacityNode=H(pp(`opacity`,`float`),R(.96),e)}if(this.depthWrite=e.depthWrite,this.depthTest=e.depthTest,this.side=e.side,this.vertexColors=e.vertexColors,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.userData={...e.userData},t.packedAO&&e.map&&(this.aoNode=H(R(1),Xt.a,pp(`aoMapIntensity`,`float`))),!t.weather&&t.hasEmissive&&!e.userData.atlasEmissive){let t=e.userData.paintEmissive?Xt.rgb.mul(ot(`emissiveGain`,`float`)):ze;this.emissiveNode=t.mul(hp(Qt))}if(t.weather){let n=t.finish===`riverGrass`?ap():e.userData.sway?Lu():null;n&&(this.positionNode=n,this.castShadowPositionNode=n)}if([`groundcover`,`crown`,`riverGrass`,`pond`,`windfall`,`liriope`,`epiphyte`].includes(t.finish)){let e=L(t.sunVec.x,t.sunVec.y,t.sunVec.z);this.receivedShadowPositionNode=Qt.add(e.mul(.019)).sub(yt.mul(.008))}}getReflection(t){return t?this.reflClipped??=new e(this.source,{...this.opts,clipFloor:!0,reflection:!0}):this.refl??=new e(this.source,{...this.opts,clipFloor:!1,reflection:!0})}customProgramCacheKey(){return super.customProgramCacheKey()+`|`+this.cacheKey}setupObserver(e){let t=super.setupObserver(e);return t.hasNode=!1,t}setupEnvironment(e){return this.opts.reflection&&(this.opts.finish===`groundcover`||this.opts.finish===`crown`)?null:e.scene?.environment?new dp(this.opts.moving):null}setupLightingModel(){return new gp(this.opts,this.sampledMap)}setupDiffuseColor(e){this.opts.clipFloor&&$t(Qt.y.lessThan(Vs),()=>{gt()}),this.sampledMap=null;let t=this.colorNode;this.opts.sourceMap&&(this.opts.packedAO||this.opts.packedRoughness||this.opts.finish===`groundcover`||this.opts.finish===`crown`||this.userData.atlasEmissive)&&(this.sampledMap=pp(`map`,`texture`).toVar(),this.colorNode=qt(pp(`color`,`color`).mul(this.sampledMap.rgb),this.sampledMap.a),!this.opts.weather&&this.userData.atlasEmissive&&(this.emissiveNode=this.sampledMap.rgb.mul(ot(`emissiveGain`,`float`)).mul(hp(Qt)))),super.setupDiffuseColor(e),this.colorNode=t}setupVariants(e){let{finish:t,floor:n,aged:r,moving:i,weather:a,organic:o,abrasions:s,aggregate:c,packedRoughness:l}=this.opts,u=(t===`paint`?en().x:l&&this.sampledMap?pp(`roughness`,`float`).mul(this.sampledMap.a):rt).toVar(),d=(t===`paint`?en().y:He).toVar();if(this.pavingSlope=null,this.agedRelief=null,n){let e=Qt.xz,n=e.div(t===`edge`?z(.32,.45):z(.295,.59)),r=Xe(n),i=Be(n).sub(.5),a=R(.5).sub(U(i)),o=jt(Ue(n),z(.28)),l=Be(Be(Re(r,z(.06711,.5306))).mul(52.982)),d=B(z(.003,.001).sub(o.mul(.5)),z(.009,.005).add(o.mul(.5)),a).oneMinus(),f=B(z(.002),z(.019,.012).add(o.mul(.45)),a).oneMinus().mul(B(z(.024),z(.097),o).oneMinus()),p=I(d.x,d.y),m=V(s,e.mul(.126)).r,h=V(c,e.mul(.525)).g,g=V(c,e.mul(.089)).g,_=jt(U(e.x),U(e.x.sub(16.06))),v=B(0,.43,U(_.sub(3))).oneMinus(),y=R(.97).add(Ut(h.sub(.108).mul(1.12),-.13,.21)),b=Ut(m.mul(1.05).sub(.05),.28,1);Xt.rgb.mulAssign(L(.96,.99,1).mul(R(.875).add(l.mul(.2))).mul(y).mul(b)),Xt.rgb.mulAssign(H(.965,1.125,B(.06,.29,g))),Xt.rgb.mulAssign(R(1).sub(v.mul(.22))),Xt.rgb.mulAssign(R(1).sub(p.mul(.71))),u.assign(Ut(u.sub(.105).add(l.mul(.072)).add(p.mul(.35)).add(U(h.sub(.09)).mul(.34)).add(m.oneMinus().mul(.36)),.32,.94));let x=B(2.08,3.91,_.add(g.mul(1.65))),S=B(.18,.95,U(_.sub(1.72))),C=Ut(x.mul(.62).add(S.mul(.21)).add(B(.071,.244,V(c,e.mul(z(.391,.226))).g).mul(.43)),0,1);Xt.rgb.mulAssign(R(1).sub(C.mul(.28))),u.assign(H(u,Ut(R(.19).add(h.mul(.64)).add(p.mul(.23)),.17,.79),C)),this.pavingSlope=L($e(i.x).mul(f.x),0,$e(i.y).mul(f.y)).toVar()}else if(r){let e=U(Lt),t=i?Gt.z:Qt.z,n=Ve(e.x.greaterThan(.7),z(t,Qt.y),z(Qt.x,Qt.y)),r=Ve(e.y.greaterThan(.62),z(Qt.x,t),n).toVar(),a=V(c,r.mul(.78)).g,o=V(c,r.mul(z(.21,.094))).g,l=V(s,r.mul(.4)).r,f=B(.018,.51,U(Qt.y)).oneMinus(),p=Ut(R(.86).add(jt(.31,a).mul(.84)).add(o.sub(.11).mul(.66)),.54,1.23),m=B(.21,.52,a.mul(1.2).add(o.mul(.3)));Xt.rgb.mulAssign(p.mul(R(.74).add(l.mul(.26)))),Xt.rgb.mulAssign(R(1).sub(f.mul(R(.14).add(o.mul(.46))))),Xt.rgb.assign(H(Xt.rgb,L(.106,.056,.027),m.mul(.4).mul(R(1).sub(d.mul(.6))))),u.assign(Ut(u.add(m.mul(.25)).add(l.oneMinus().mul(.22)),.08,.98))}if(t===`pond`&&a){let e=V(a.erosion,Qt.xz.mul(4.47)).rb,t=B(.64,.88,e.x.add(e.y.mul(.09)));Xt.rgb.mulAssign(L(R(.69).add(e.x.mul(.48)).add(e.y.mul(.12))).add(L(.37,-.45,-.26).mul(t))),u.assign(R(.37).add(e.x.mul(.26)))}a&&!o&&(this.agedRelief=Fu(Qt,Xt.rgb,u,d,a,c,n,t===`enamel`).toVar()),this.roughnessNode=u,this.metalnessNode=d,super.setupVariants(e)}setupNormal(){let e=super.setupNormal();if(this.pavingSlope){let t=It(Ft);e=kt(e.add(t.mul(this.pavingSlope).mul(.184)))}return this.agedRelief&&!this.opts.reflection&&(e=Iu(e,this.agedRelief)),e}};function vp(e,t,n=!1,r){let i=Gn(),a=Bn(`asphalt_02`),o=r?Xu:ed,s=new Map;e.traverse(e=>{if(!(e instanceof F)||!(e.material instanceof T))return;let c=e.material,l=s.get(c);if(!l){let e=c.userData.finish||``,u=e===`floor`||e===`edge`,d=!!c.userData.organic||!!c.alphaTest&&c.side===2,f=!!(c.emissiveIntensity&&c.emissive.getHex()),p=!r&&!c.map&&!c.transparent&&!f,m=!!c.map&&c.roughnessMap===c.map,h=!!c.map&&c.aoMap===c.map;l=new _p(c,{field:t,abrasions:i,aggregate:a,sunVec:o,moving:n,weather:r,finish:e,organic:d,aged:p,floor:u,packedRoughness:m,packedAO:h,baseRoughness:c.roughness,baseAOIntensity:c.aoMapIntensity,sourceMap:c.map,hasEmissive:f}),s.set(c,l)}e.material=l})}function yp(e,t,n,r,i,a,o){return st(()=>{let s=V(n,t(e)),c=V(r,t(e)),l=e.sub(.5).mul(z(1.78,1)),u=I(0,jt(s.a,c.a)),d=Et(u.mul(-.117)).oneMinus(),f=zt(l),p=V(i,l.mul(.59).add(z(o.mul(.04),o.mul(.012)))).r,m=V(i,l.mul(2.8).sub(z(o.mul(.02),o.mul(.1)))).r,h=H(R(-.28),R(1.31),a),g=d.oneMinus().mul(.72).add(f.mul(.18)).add(p.sub(.5).mul(.22)).add(m.sub(.5).mul(.085)).add(.045),_=h.sub(g),v=B(-.145,.145,_),y=Et(U(_).mul(-16)),b=Et(U(_).mul(-66)),x=z(.5).sub(e).mul(y.mul(.041).add(b.mul(.018))).mul(p.add(.8)),S=V(n,t(e.add(x))).rgb,C=V(r,t(e.sub(x))).rgb,w=H(S,C,v).toVar();w.r.assign(H(w.r,s.r,y.mul(.43).mul(v.oneMinus()))),w.b.assign(H(w.b,c.b,y.mul(.43).mul(v))),w.addAssign(L(1,.68,.27).mul(y.mul(.41).add(b.mul(.51))).mul(R(.22).add(m.mul(.8)))),w.addAssign(L(.055,.081,.093).mul(Fe(a.mul(Math.PI))).mul(p.add(.65)));let T=an(I(w,L(0)));return qt(T,1)})()}function bp(e){let t=[],n=[],r=(e,t,n,r,i)=>new me(new P(e,i,t),new P(n,i,r));for(let e=-108;e<108;e+=3)for(let n of[0,16.06])t.push(r(n-8.35,e,n-4.25,e+3,Rs),r(n+4.25,e,n+8.35,e+3,Rs));let{width:i,height:a,data:o}=e.image;if(!o)throw Error(`水たまりのマスクを読み込めません`);for(let e=0;e<a;e+=48)for(let t=0;t<i;t+=i/2){let s=i,c=-1;for(let n=e;n<Math.min(a,e+48);n++)for(let e=t;e<t+i/2;e++)o[n*i+e]<123||(e<s&&(s=e),e>c&&(c=e));s<=c&&n.push(r((s-1)/i*8.5-4.25,(e-1)/a*216-108,(c+2)/i*8.5-4.25,(e+49)/a*216-108,zs))}for(let e of n.slice())n.push(r(16.06-e.max.x,-e.max.z,16.06-e.min.x,-e.min.z,zs));let s=new ee,c=new Ce,l=new P,u=ce.smoothstep;return(e,r,i,a)=>{let o=i===Rs;e.updateMatrixWorld(),c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(c,se,e.reversedDepth);let d=c.elements,f=e.projectionMatrix.elements[0],p=e.projectionMatrix.elements[5],m=1/Math.hypot(1,1/f,1/p),h=1,g=-1,_=-1,v=1;for(let r of o?t:n){if(!s.intersectsBox(r))continue;let t=r.distanceToPoint(e.position),n=(o?1:.33)*.093*Math.SQRT1_2+.03312;if(!o)for(let e of ic)a-e.z>=1.68||(l.set(e.x,i,e.y),n+=.1872*Math.exp(-6*Math.max(0,r.distanceToPoint(l)-1.52)));let c=2*n*(1-.83*u(t,6,25)),y=c/Math.max(m-c,.001),b=y*Math.hypot(f,1),x=y*Math.hypot(p,1);for(let e=0;e<4;e++){let t=e&1?r.min.x:r.max.x,n=e&2?r.min.z:r.max.z,a=d[3]*t+d[7]*i+d[11]*n+d[15];if(a<=0){h=v=-1,g=_=1;break}let o=(d[0]*t+d[4]*i+d[8]*n+d[12])/a,s=(d[1]*t+d[5]*i+d[9]*n+d[13])/a;h=Math.min(h,o-b),g=Math.max(g,o+b),v=Math.min(v,s-x),_=Math.max(_,s+x)}if(h<=-1&&g>=1&&_>=1&&v<=-1)break}if(g<=h||_<=v)return!1;let y=Math.max(0,Math.floor((h+1)*r.width*.5)-2),b=Math.max(0,Math.floor((1-_)*r.height*.5)-2),x=Math.min(r.width,Math.ceil((g+1)*r.width*.5)+2),S=Math.min(r.height,Math.ceil((1-v)*r.height*.5)+2);return r.scissor.set(y,b,x-y,S-b),r.scissorTest=!0,!0}}function xp(e,t){let n,r,i=new _e,a=new l(1,1,{format:f,type:k}),o=a.clone();return{track:a,puddle:o,trackMirror:V(a.texture),puddleMirror:V(o.texture),draw(t,s,c,l,u=!1){if(Hs.value)return;let d=n??=bp(e);if(!r||r.scene!==s){let e=[],t=[];s.traverse(n=>{if(n.userData.underwater)t.push(n);else if(n instanceof F&&n.material instanceof _p){let t=n.geometry.boundingBox,r=n.material.userData.organic?.07:0,i=n instanceof A||!t?-1/0:t.min.y-r,a=n.material.getReflection(!1),o=i<.008?n.material.getReflection(!0):null;e.push({mesh:n,base:n.material,refl:a,clipped:o,minY:i})}}),r={scene:s,items:e,underwater:t}}let f=[];for(let e of r.underwater)e.visible&&(e.visible=!1,f.push(e));i.copy(c,!1),i.coordinateSystem=c.coordinateSystem,i._reversedDepth=c._reversedDepth;let p=c.quaternion;i.quaternion.set(-p.x,p.y,-p.z,p.w);function m(e,n){if(i.position.y=2*e-c.position.y,d(i,n,e,l)){Vs.value=e;for(let t of r.items)t.mesh.material=t.clipped&&t.minY<e?t.clipped:t.refl;t.setRenderTarget(n),t.render(s,i)}}try{u||m(Rs,a),m(zs,o)}finally{Vs.value=-1e3;for(let e of r.items)e.mesh.material=e.base;for(let e of f)e.visible=!0}}}}function Sp(e,t=!1){let n=Qu&&t,{st:r,point:i,readLinearZ:a,contact:o,rtUV:s,cameraWorld:c,projScale:l,sunDir:u,shadowTex:d,worldToSun:f,time:p,erosion:m,bank:h,waves:g,steps:_,trackMirror:v,puddleMirror:y,stationProbe:b,dry:x}=e,S=R(0),{waterSlope:C,caustic:w}=ju(g,_,p),T=L(Bs.x,Bs.y,Bs.z),E=It(c),D=bt(E),O=z(.5).div(l),ee=e=>e.xy.mul(O).div(I(e.z.negate(),.001)).add(.5),k=e=>e.xy.mul(O).div(e.z.negate()).add(.5),A=e=>{let t=f.mul(qt(e,1)).xyz;return d.sample(z(t.x,t.y.oneMinus())).compare(t.z)},te=st(([e,t])=>{let n=L(0).toVar(),r=R(0).toVar();$t(t.y.greaterThan(0),()=>{let i=L(D.mul(t)),o=R(0).toVar(),c=Mt(!0).toVar();nt(40,({i:t})=>{let l=R(t).add(1),u=R(.018).add(l.mul(R(.042).add(l.mul(R(.011).add(l.mul(62e-5)))))),d=e.add(i.mul(u));$t(d.z.greaterThanEqual(-.05),()=>{Nt()});let f=k(d).toVar();$t(f.x.lessThan(0).or(f.y.lessThan(0)).or(f.x.greaterThan(1)).or(f.y.greaterThan(1)),()=>{Nt()});let p=a(f).negate().sub(d.z).toVar();$t(c.and(p.greaterThanEqual(0)),()=>{let t=o.toVar(),c=u.toVar();nt(5,()=>{let n=t.add(c).mul(.5),r=e.add(i.mul(n)),o=k(r),s=a(o).negate().sub(r.z);$t(s.greaterThanEqual(0),()=>{c.assign(n),f.assign(o),p.assign(s)}).Else(()=>{t.assign(n)})});let l=R(.04).sub(e.z.add(i.z.mul(c)).mul(.012));$t(p.lessThan(l),()=>{let e=jt(f,f.oneMinus()),t=B(.003,.054,jt(e.x,e.y)).mul(B(l.mul(.24),l,p).oneMinus());n.assign(x.sample(s(f)).level(S).rgb),r.assign(t),Nt()})}),c.assign(p.lessThan(0)),o.assign(u)})});let i=n.toVar();return $t(r.lessThan(1),()=>{let e=Kt(b,t,R(.95)).rgb;i.assign(H(e,n,r))}),i});return st(()=>{let e=i(r).toVar(),a=L(E.mul(e)).toVar(),l=c.mul(qt(0,0,0,1)).xyz,d=l.add(a),f=t?Mt(!1):d.y.lessThan(Rs),p=Ve(f,R(Rs),R(zs)),g=p.sub(l.y).div(jt(a.y,-1e-4)),_=l.add(a.mul(g)),b=_.xz,O=z(jt(U(b.x),U(b.x.sub(16.06))),U(b.y)),k=rc(h,b),j=O.x.lessThan(8.35).and(O.y.lessThan(106)).and(O.x.greaterThan(4.25)),ne=d.y.lessThan(p).and(d.y.greaterThan(-.014)).and(O.x.lessThan(4.25)).and(O.y.lessThan(107)),M=Ve(f,Ve(j,R(1),R(0)),Ve(ne,B(-.018,.026,k),R(0))).toVar(),N=r.toVar(),re=e.toVar(),ie=L(0).toVar(),P=R(0).toVar(),ae=L(0,1,0).toVar(),oe=L(0,-1,0).toVar(),se=d.toVar();$t(M.greaterThan(0),()=>{ie.assign(kt(a)),P.assign(zt(l.sub(_)));let e=C(b,f).mul(B(6,25,P).mul(.83).oneMinus());ae.assign(kt(L(e.x,1,e.y))),$t(f,()=>{oe.assign(Le(ie,ae,.751));let t=R(.69).div(I(oe.y.negate(),.3)),n=H(r,ee(L(D.mul(_.add(oe.mul(t)).sub(l)))),.24).add(e.mul(.116)),a=i(n),o=l.add(L(E.mul(a))),s=jt(n.x,n.y).greaterThan(.001).and(I(n.x,n.y).lessThan(.999));$t(s.and(o.y.lessThan(p)).and(U(o.x).lessThanEqual(8.36)),()=>{N.assign(n),re.assign(a),se.assign(o)})})});let ce=o(x.sample(s(N)).level(S).rgb,N,re).toVar(),le=qt(ce,I(1,e.z.negate())).toVar();return $t(M.greaterThan(0),()=>{let t=Ot(ie,ae),r=L(0).toVar();$t(Hs,()=>{r.assign(te(e.mul(g),t))}).Else(()=>{let e=ee(L(D.mul(t.mul(L(1,-1,1))))),n=s(z(e.x,e.y.oneMinus()));r.assign(Ve(f,v.sample(n).level(S).rgb,y.sample(n).level(S).rgb))});let i=Ut(Re(ae,ie.negate()),0,1),a=R(.024).add(tt(i.oneMinus(),4.7).mul(.957)),o=A(_.add(L(0,.019,0))),c=L(0).toVar();$t(f,()=>{let e=Ut(p.sub(se.y),0,2),t=w(se.xz.add(u.xz.mul(e).mul(.72))),n=A(se.add(L(0,.045,0))),i=jt(2.6,t.mul(1.43)).mul(n).mul(B(0,.34,e)),s=ce.mul(R(.93).add(i)),l=Et(T.negate().mul(e).div(I(oe.y.negate(),.3))),d=V(m,b.mul(.123)).level(S).r,f=H(L(.055,.107,.085),L(.176,.284,.197),o).mul(H(L(.86,1.17,.83),L(.81,.82,1.17),d)),h=s.mul(l).add(f.mul(l.oneMinus()).mul(R(.74).add(i.mul(.49)))),g=jt(.94,R(.047).add(a.mul(.86)));c.assign(H(h,r.mul(L(.88,.99,1.04)),g))}).Else(()=>{let e=H(ce.mul(L(.53,.59,.61)),r,jt(.96,R(.25).add(a.mul(.95))));c.assign(H(ce,e,M))});let l=I(Re(t,u),0),d=n?L(1,.66,.34):L(1,.99,.91),h=n?L(.65,.556,.46):L(.44,.57,.68);c.addAssign(d.mul(o).mul(M).mul(tt(l,1860).mul(17).add(tt(l,140).mul(.67)))),c.assign(H(c,h,Et(P.mul(P).mul(n?-58e-6:-45e-6)).oneMinus())),le.assign(qt(c,I(1,e.z.negate().mul(g))))}),le})()}function Cp(e,t=!1,n=!1){let r=!n&&e;return new l(1,1,{depthBuffer:t,samples:0,format:r?oe:f,type:r?le:k})}var wp=[[0,.5-1/3],[.25,.5-2/3],[-.25,.5-1/9],[.5-1/8,.5-4/9],[.5-5/8,.5-7/9],[.5-3/8,.5-2/9],[.5-7/8,.5-5/9],[.5-1/16,.5-8/9]];function Tp(e,t,n,r,i){let a=e.hasFeature(`rg11b10ufloat-renderable`),o=Cp(a,!0,!0);o.depthTexture=new ve(1,1,S);let c=[Cp(a),Cp(a)],u=new l(1,1,{depthBuffer:!1,samples:0,format:s,type:S,minFilter:E,magFilter:E}),d=new l(1,1,{depthBuffer:!1,samples:0,format:ie,type:k,minFilter:E,magFilter:E}),p=new l(1,1,{depthBuffer:!1,samples:0,format:f,type:k,minFilter:E,magFilter:E}),m=Array.from({length:5},()=>Cp(a)),h=Cp(a,!1,!0),g=Cp(a,!1,!0),_=Cp(a,!1,!0),v=ct(new Oe),y=ct(new Oe(1,1)),b=ct(new Oe(0,0)),x=ct(new Oe(1,1)),C=ct(new Oe(0,0)),w=ct(new Oe(1,1)),T=ct(new Oe(0,0)),D=ct(new Oe(1,1)),O=ct(t.projectionMatrixInverse),ee=ct(new Oe(0,0)),A=ct(1),te=ct(t.matrixWorld),j=ct(ed.clone()),ne=V(n.sun.shadow.map.depthTexture),M=ct(n.sun.shadow.matrix.clone()),N=ct(0),re=ct(0),ae=ct(1),oe=ct(new Oe),se=V(o.texture),ce=ct(new P),le=ct(new Ee),ue=ct(new P),de=new Ee,fe=new Ee,pe=new Ce,F=ct(1),me=new Ce,he=new P,ge=ct(0),_e=ct(0),ye=ct(1.08),be=ct(he),Se=ct(me),we=ct(0),Te=new xe(-1,0,0,0),De=ct(Te.clone()),ke=e=>z(e.x,e.y.oneMinus()),Ae=()=>z(en().x,en().y.oneMinus()),je=()=>z(it.x,Dt.y.sub(it.y)),Me=e=>Be(Be(Re(e,z(.06711056,.00583715))).mul(52.9829189)),Ne=e=>{let t=Ut(Xe(z(e.x,e.y.oneMinus()).mul(y)),z(0),b);return _t(u.texture,At(t)).r},Pe=st(([e])=>{let t=Ne(e);return L(e.mul(2).sub(1).mul(D).mul(t),t.negate())}),Ie=st(([e,t])=>{let n=R(1).toVar(),r=t.z.negate();return $t(r.lessThanEqual(40),()=>{let i=Xe(z(e.x,e.y.oneMinus()).mul(y)),a=e.mul(2).sub(1).mul(D),o=v.mul(2).mul(D),s=e=>{let n=Ut(i.add(z(e.x,e.y.negate())),z(0),b),s=_t(u.texture,At(n)).r;return L(a.add(e.mul(o)).mul(s).sub(t.xy),r.sub(s))},c=s(z(1,0)),l=s(z(-1,0)).negate(),d=s(z(0,1)),f=s(z(0,-1)).negate(),p=Ve(U(c.z).lessThan(U(l.z)),c,l),m=Ve(U(d.z).lessThan(U(f.z)),d,f),h=kt(ut(p,m)),g=Me(je()).mul(6.283),_=z(St(g),Fe(g)).toVar(),x=R(0).toVar(),S=jt(128,R(.38).div(r.mul(v.y))).mul(1/324),C=vt(-.73737,.67549,-.67549,-.73737);nt(18,({i:e})=>{let t=R(e).add(.5),n=et(_.mul(R(1.5).add(S.mul(t).mul(t)))),r=s(n),i=Re(r,r),a=I(0,Re(h,r).mul(at(I(i,1e-8))).sub(.075));x.addAssign(a.mul(I(0,R(1).sub(i.mul(3))))),_.assign(C.mul(_))}),n.assign(Ut(R(1).sub(x.mul(.128)),.34,1))}),n}),Le=st(([e,t])=>{let n=z(e.x,e.y.oneMinus()).mul(x).sub(.5),r=Xe(n),i=Ut(n.sub(r),z(0),z(1)),a=R(1).div(I(t,.15)),o=R(0).toVar(),s=R(0).toVar(),c=(e,n,i)=>{let c=At(Ut(r.add(z(e,n)),z(0),C)),l=_t(d.texture,c),u=U(l.g.sub(t)).mul(a),f=i.div(R(.002).add(u.mul(u).mul(180)));o.addAssign(l.r.mul(f)),s.addAssign(f)},l=i.x,u=i.y,f=l.oneMinus(),p=u.oneMinus();return c(0,0,f.mul(p)),c(1,0,l.mul(p)),c(0,1,f.mul(u)),c(1,1,l.mul(u)),o.div(s)}),ze=st(([e,t,n])=>{let r=Re(e,L(.33)),i=e.toVar(),a=n.z.negate();return $t(r.lessThan(1).and(a.lessThanEqual(40)),()=>{let n=Le(t,a);i.assign(e.mul(H(n,1,B(.35,1,r))))}),i});function He(e){let t=new Ze;return t.depthTest=!1,t.depthWrite=!1,t.fog=!1,t.fragmentNode=e,new Je(t)}let Ue=R(0),Ge=He(st(()=>{let e=V(o.depthTexture,en()).r,t=O.mul(qt(0,0,e,1));return qt(t.z.negate().div(t.w),0,0,1)})()),Ke=He(st(()=>{let e=Ae(),t=Pe(e),n=Ie(e,t);return qt(n,t.z.negate(),0,1)})()),qe=He(st(()=>{let e=Pe(Ae()),t=zt(e),n=jt(39,t),r=e.div(I(t,1e-4)),i=L(le.mul(r)).mul(n.div(32)),a=ce.add(i.mul(Me(je()))).toVar(),o=R(0).toVar();nt(32,()=>{let e=ne.sample(a.xy).compare(a.z);o.addAssign(e),a.addAssign(i)});let s=R(1).div(R(.056).add(I(0,R(1).sub(Re(r,ue))))),c=o.div(32).mul(n).mul(R(52e-5).add(s.mul(4e-4)));return qt(H(L(.964,.985,1),L(1,.557,.187),re).mul(c),e.z.negate())})()),Ye=e=>He(st(()=>{let t=en(),n=n=>{let r=se.sample(t.add(n.mul(oe))).level(Ue).rgb;return e?I(jt(r,L(9)).sub(.69),L(0)):r},r=n(z(0)).mul(4).toVar();for(let[e,t]of[[1,-1],[1,1],[-1,-1],[-1,1]])r.addAssign(n(z(e*.95,t*.95)).mul(2).add(n(z(e*2.16,t*2.16))));return qt(r.div(16),1)})()),Qe=Ye(!0),$e=Ye(!1),rt=xp(i.bank,a),ot=xp(i.rain,a),lt=V(o.texture),dt=(e,t)=>He(Sp({st:Ae(),point:Pe,readLinearZ:Ne,contact:ze,rtUV:ke,cameraWorld:te,projScale:D,sunDir:j,shadowTex:ne,worldToSun:M,time:ge,erosion:i.erosion,bank:e?i.rain:i.bank,waves:i.waves,steps:ic,trackMirror:t.trackMirror,puddleMirror:t.puddleMirror,stationProbe:(e?n:r).scene.environment,dry:lt},e)),ft=dt(!1,rt),pt=dt(!0,ot),mt=V(o.texture),ht=V(h.texture),gt=V(o.texture),yt=V(c[0].texture),bt=m.map(e=>V(e.texture)),xt=e=>{let t=e.r.sub(e.b),n=e.b.add(t.mul(.5)),r=e.g.sub(n),i=n.add(r.mul(.5));return L(i,t,r)},Ct=e=>{let t=e.x.sub(e.z.mul(.5)),n=e.z.add(t),r=t.sub(e.y.mul(.5)),i=r.add(e.y);return I(L(i,n,r),L(0))},wt=e=>{let t=Re(e,L(.2126,.7152,.0722));return e.div(R(1).add(I(t,0)))},Tt=e=>{let t=Re(e,L(.2126,.7152,.0722));return e.div(I(R(1).sub(t),.001))},Ot=e=>{let t=e.mul(y),n=Xe(t.sub(.5)).add(.5),r=t.sub(n),i=r.mul(r),a=i.mul(r),o=i.sub(a.mul(.5)).sub(r.mul(.5)),s=a.mul(1.5).sub(i.mul(2.5)).add(1),c=a.mul(.5).sub(r.mul(.5)),l=R(1).sub(o).sub(s).sub(c),u=s.add(l),d=n.sub(1).mul(v),f=n.add(2).mul(v),p=n.add(l.div(u)).mul(v),m=yt.sample(z(p.x,d.y)).level(Ue).rgb.mul(u.x.mul(o.y)),h=yt.sample(z(d.x,p.y)).level(Ue).rgb.mul(o.x.mul(u.y)),g=yt.sample(z(p.x,p.y)).level(Ue).rgb.mul(u.x.mul(u.y)),_=yt.sample(z(f.x,p.y)).level(Ue).rgb.mul(c.x.mul(u.y)),b=yt.sample(z(p.x,f.y)).level(Ue).rgb.mul(u.x.mul(c.y)),x=u.x.mul(o.y).add(o.x.mul(u.y)).add(u.x.mul(u.y)).add(c.x.mul(u.y)).add(u.x.mul(c.y));return I(m.add(h).add(g).add(_).add(b).div(x),L(0))},Mt=He(st(()=>{let e=Ae(),t=Ut(Xe(z(e.x,e.y.oneMinus()).mul(y)),z(0),b),n=e=>gt.sample(z(e).add(.5).mul(v)).level(Ue).rgb,r=n(t),i=r.toVar();return $t(A.lessThan(.5),()=>{let a=L(0).toVar(),o=L(0).toVar(),s=R(1e9).toVar(),c=z(0).toVar();for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=Ut(t.add(z(r,e)),z(0),b),l=_t(u.texture,At(i)).r;$t(l.lessThan(s),()=>{s.assign(l),c.assign(z(r,-e))});let d=xt(wt(n(i)));a.addAssign(d),o.addAssign(d.mul(d))}let l=a.div(9),d=tt(I(o.div(9).sub(l.mul(l)),L(0)),L(.5)),f=l.sub(d.mul(1.25)),p=l.add(d.mul(1.25)),m=e.add(c.mul(v)),h=m.mul(2).sub(1).sub(ee),g=L(h.mul(D).mul(s),s.negate()),_=te.mul(qt(g,1)).xyz.toVar(),y=Pt(U(ep.sub(_.z)),qt(80,100,100,80)),x=Pt(U(qt(-5.815,5.815,10.245,21.875).sub(_.x)),qt(1.46)),S=Re(y.mul(x),tp).mul(Pt(-1.1,_.y)).mul(Pt(_.y,3.1)).mul(N.oneMinus()),C=Se.mul(qt(_.sub(L(0,0,S)),1)),w=C.xy.div(I(C.w,1e-4)).mul(.5).add(.5),T=ee.mul(.5),E=m.sub(T).sub(w),O=e.sub(E),k=O.x.greaterThan(0).and(O.y.greaterThan(0)).and(O.x.lessThan(1)).and(O.y.lessThan(1)).and(C.w.greaterThan(.01));$t(k,()=>{let e=Ot(ke(O)),t=Ut(xt(wt(e)),f,p),n=xt(wt(r)),a=zt(E.div(v)),o=H(.08,.22,Ut(a.mul(.25),0,1)),s=H(t,n,o);i.assign(Tt(Ct(s)))})}),qt(i,1)})()),Nt=st(([e,t])=>{let n=z(e.x,e.y.oneMinus()).mul(w).sub(.5),r=Xe(n),i=Ut(n.sub(r),z(0),z(1)),a=R(1).div(I(t,.5)),o=L(0).toVar(),s=R(0).toVar(),c=(e,n,i)=>{let c=At(Ut(r.add(z(e,n)),z(0),T)),l=_t(p.texture,c),u=U(l.a.sub(t)).mul(a),d=i.div(R(.004).add(u.mul(u).mul(120)));o.addAssign(l.rgb.mul(d)),s.addAssign(d)},l=i.x,u=i.y,d=l.oneMinus(),f=u.oneMinus();return c(0,0,d.mul(f)),c(1,0,l.mul(f)),c(0,1,d.mul(u)),c(1,1,l.mul(u)),o.div(s)}),Ft=st(([e,t,n])=>{let r=te.mul(qt(t,1)).xyz.toVar(),i=Se.mul(qt(r,1)),a=e.sub(i.xy.div(i.w).mul(.5).add(.5)).mul(jt(.72,R(.006).div(I(.001,we)))).toVar(),o=zt(a.div(v)),s=n.toVar();return $t(o.greaterThanEqual(1).and(i.w.greaterThanEqual(.01)),()=>{a.mulAssign(jt(1,R(11).div(o)));let r=L(0).toVar(),i=R(0).toVar(),c=R(1).div(t.z.negate());nt(7,({i:t})=>{let n=e.add(a.mul(R(t).sub(3).mul(.16667))),o=B(.01,.15,U(Ne(n).mul(c).sub(1))).oneMinus();r.addAssign(mt.sample(ke(n)).level(Ue).rgb.mul(o)),i.addAssign(o)}),s.assign(H(n,r.div(I(i,1)),B(1,3.5,o).mul(.76)))}),s}),Lt=st(([e])=>{let t=L(0).toVar();return $t(be.z.greaterThanEqual(.01).and(I(U(be.x.sub(.5)),U(be.y.sub(.5))).lessThanEqual(.49)),()=>{let n=R(0).toVar();for(let e=0;e<5;e++){let t=z(Math.cos(e*1.257)*.004,Math.sin(e*1.257)*.004),r=Ne(be.xy.add(t));n.addAssign(Pt(392,r).mul(.2))}let r=e.sub(be.xy).mul(z(v.y.div(v.x),1)),i=zt(r),a=We(r.y,r.x),o=tt(U(St(a.mul(5).add(.325))),68).mul(Et(i.mul(-47))),s=e.sub(.5).add(be.xy.sub(.5).mul(.64)),c=zt(s),l=B(.048,.072,c).mul(B(.072,.085,c).oneMinus()),u=H(L(.96,.955,.876),L(1,.462,.104),re),d=H(L(1,.93,.78),L(1,.77,.47),re),f=u.mul(Et(i.mul(-4.9)).mul(.128).add(Et(i.mul(-24)).mul(.52))).add(d.mul(o).mul(3.4));t.assign(f.add(L(.002,.003,.001).mul(l)).mul(n))}),t}),Rt=st(([e])=>{let t=I(e.sub(.004),L(0)),n=Re(t,L(.24,.68,.08)),r=H(t,L(n),B(1,4,n).mul(.09)),i=r.mul(r.mul(2.46).add(.04)).div(r.mul(r.mul(2.43).add(.76)).add(.147));return Ut(i,0,1)}),Bt=He(st(()=>{let e=Ae().mul(2).sub(1),t=Re(e,e),n=e.mul(R(.935).add(t.mul(.032))),r=n.mul(.5).add(.5).toVar(),i=n.mul(t).mul(R(37e-5).add(_e.mul(14e-5))).toVar(),a=De.y,o=R(0).toVar();$t(De.x.greaterThan(0),()=>{let t=De.x.sub(sd),n=De.x.sub(cd),a=Ve(t.greaterThan(6),n,t),s=Ve(be.z.greaterThan(.04),Ut(be.xy,z(-.3),z(1.3)),z(.5)),c=r.sub(s),l=zt(c.mul(z(v.y.div(v.x),1))).sub(a.mul(2.76)).mul(11);o.assign(B(-.16,.012,a).mul(Et(I(0,a).mul(-6.8))));let u=Et(U(l).negate()).mul(B(-.04,.06,a)).mul(B(.27,.82,a).oneMinus());r.addAssign(c.mul(u).mul(.024).add(e.mul(o).mul(.011)).sub(e.mul(De.z).mul(.008))),i.addAssign(c.mul(u).mul(.008).add(e.mul(o).mul(.003)))});let s=ke(r),c=mt.sample(s).level(Ue),l=L(mt.sample(ke(r.add(i))).level(Ue).r,c.g,mt.sample(ke(r.sub(i))).level(Ue).b).toVar(),u=Pe(r).toVar();$t(F.greaterThan(.5),()=>{l.assign(Ft(r,u,l))});let d=bt[0].sample(s).level(Ue).rgb.mul(.25).add(bt[1].sample(s).level(Ue).rgb.mul(.23)).add(bt[2].sample(s).level(Ue).rgb.mul(.22)).add(bt[3].sample(s).level(Ue).rgb.mul(.3)).add(bt[4].sample(s).level(Ue).rgb.mul(.35)),f=Nt(r,u.z.negate()),p=R(0).toVar();$t(a.greaterThan(0),()=>{let e=kt(L(It(te).mul(u))),t=kt(j.add(L(.041,.061,.03).mul(De.z)));p.assign(a.mul(B(.099,.143,zt(e.sub(t)).div(I(.001,De.z))).oneMinus()))});let m=H(.055,.105,re),h=H(L(R(1).sub(N.mul(.18))),L(.42,.17,.074).mul(De.z),a);l.addAssign(R(1).sub(p.mul(.94)).mul(d.mul(m).add(f.mul(h)))),l.addAssign(a.oneMinus().mul(Lt(r)).mul(H(L(.83,.91,1),L(1),re)).add(L(.19,.154,.102).mul(o))),l.mulAssign(R(1).sub(H(.129,.204,re).mul(t)));let g=Rt(l.mul(ye)).toVar(),_=Re(g,L(.23,.69,.08));g.assign(H(L(_),g,H(.951,.868,re)));let y=H(L(.964,1,1.03),L(1.013,1,.987),B(.04,.54,_));g.mulAssign(H(y,L(1),re)),g.addAssign(L(.0015,.006,.012).add(L(.006,.012,.013).mul(N)).mul(B(0,.32,_).oneMinus()));let b=I(g,L(0)),x=ht.sample(s).level(Ue).a,S=an(b),C=Ve(ae.greaterThan(.5),S,b),w=Me(je().add(Be(ge.mul(13)).mul(243))).sub(.5),T=C.add(w.mul(R(.025).sub(_.mul(.012)).sub(N.mul(.009))));return qt(T,x)})()),Vt=He(yp(Ae(),ke,g.texture,_.texture,i.erosion,ld.age,ge)),Ht=!1,Wt=0,Gt=0,Kt=-1;function Jt(n,i){let a=n===r,s=i===null,l=+!!a,f=Ht||!s||Kt!==l;j.value.copy(a?Xu:ed),n.sun.userData.follow(t.position.z),ne.value=n.sun.shadow.map.depthTexture,M.value.copy(n.sun.shadow.matrix),De.value.copy(a?Te:ld.field.value),N.value=+!!a,re.value=Qu&&!a?1:0,ye.value=re.value?1.08:1.07,ae.value=+(i===null);let g=t.projectionMatrix.elements;D.value.set(t.projectionMatrixInverse.elements[0],t.projectionMatrixInverse.elements[5]),he.copy(j.value).transformDirection(t.matrixWorldInverse),ue.value.copy(he);let _=-he.z;he.applyMatrix4(t.projectionMatrix).multiplyScalar(.5).addScalar(.5),he.z=_,ce.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(M.value),ce.value.y=1-ce.value.y,de.setFromMatrix4(M.value),fe.setFromMatrix4(t.matrixWorld),le.value.multiplyMatrices(de,fe);let y=le.value.elements;y[1]=-y[1],y[4]=-y[4],y[7]=-y[7],pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ht&&me.copy(pe);let b=!1;for(let e=0;e<16;e++)if(pe.elements[e]!==me.elements[e]){b=!0;break}F.value=+!!b;let x=0,S=0;if(s){let[e,t]=wp[Gt&7];x=e*2*v.value.x,S=t*2*v.value.y,g[8]=x,g[9]=S,Gt++}ee.value.set(x,S),e.setRenderTarget(o),e.render(n.scene,t),g[8]=0,g[9]=0,e.setRenderTarget(u),Ge.render(e),e.setRenderTarget(d),Ke.render(e),(a?rt:ot).draw(e,n.scene,t,ge.value,!a),e.setRenderTarget(h),(a?ft:pt).render(e),e.setRenderTarget(p),qe.render(e);let C=h,w=C;if(s){let t=c[Wt],n=c[1-Wt];gt.value=C.texture,yt.value=t.texture,A.value=+!!f,e.setRenderTarget(n),Mt.render(e),Wt=1-Wt,Kt=l,w=n}else Kt=-1;mt.value=w.texture;let T=w;for(let t of m)oe.value.set(1/T.width,1/T.height),se.value=T.texture,e.setRenderTarget(t),(T===w?Qe:$e).render(e),T=t;e.setRenderTarget(i),Bt.render(e)}return{cut(){Ht=!0},resize(t,n){let r=xu?1.35:1.6,i=xu?125e4:35e5,a=Math.min(r,window.devicePixelRatio,Math.sqrt(i/(t*n))),s=Math.ceil(t*a),l=Math.ceil(n*a);e.setSize(s,l,!1),v.value.set(1/s,1/l),y.value.set(s,l),b.value.set(s-1,l-1);let f=Math.ceil(s/2),S=Math.ceil(l/2);x.value.set(f,S),C.value.set(f-1,S-1),d.setSize(f,S);for(let e of[o,u,g,_,h,...c])e.setSize(s,l);Kt=-1,rt.track.setSize(Math.ceil(s*.75),Math.ceil(l*.75)),ot.puddle.setSize(Math.ceil(s*.54),Math.ceil(l*.54)),rt.puddle.setSize(Math.ceil(s*.54),Math.ceil(l*.54));let E=Math.ceil(s/4),D=Math.ceil(l/4);w.value.set(E,D),T.value.set(E-1,D-1),p.setSize(E,D),m.forEach((e,t)=>e.setSize(Math.max(1,s>>t+1),Math.max(1,l>>t+1)))},async prepare(i){e.setRenderTarget(o);let a=Ji(e,n.scene);await e.compileAsync(n.scene,t),await e.compileAsync(r.scene,t),e.setRenderTarget(null),await a,i(1),Jt(n,g),await Yi(e),i(2),Jt(r,_),await Yi(e),i(3),e.setRenderTarget(null),Vt.render(e),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),await Yi(e)},draw(i,a){we.value=i-ge.value,ge.value=i,_e.value=a;let o=ld.age.value;o===0||o===1?Jt(o===0?n:r,null):(Jt(n,g),Jt(r,_),e.setRenderTarget(null),Vt.render(e)),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ht=!1}}}function Ep(e){let t=new Set,n=!1,r=!1,i=e=>e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.keyCode===229;function a(t){return t.repeat||t.defaultPrevented||i(t)||e()||document.hidden||!document.body.classList.contains(`ready`)||t.target instanceof Element&&!!t.target.closest(`input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]`)}window.addEventListener(`keydown`,e=>{if(e.code===`ShiftLeft`||e.code===`ShiftRight`){let i=t.size===0;t.add(e.code),i&&!a(e)&&(n=!n,r=!0)}else r&&(i(e)||e.code===`Tab`||/^(Meta|Control|Alt)(Left|Right)$/.test(e.code)?(n=!n,r=!1):!e.repeat&&/^Key[WASD]$/.test(e.code)&&(r=!1))},!0),window.addEventListener(`keyup`,e=>{t.delete(e.code)&&!t.size&&(r=!1)},!0);function o(){t.clear(),r=!1}return window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),{blocked:a,get running(){return n}}}var Dp=`the-garden-after-us.sound`;function Op(e){try{let t=localStorage.getItem(Dp);return t===null?e:![`off`,`false`,`0`,`muted`].includes(t)}catch{return e}}function kp(e,t){let n=document.querySelector(`#audio`),r,i,a=Op(!0),o=document.hasFocus(),s=!1,c=!1,l=!1,u=!1,d=0,f=()=>a&&o&&s&&!document.hidden&&!c,p=()=>f()&&l&&r?.state===`running`;function m(){let e=a?p()?`playing`:f()?`waiting`:`paused`:`muted`;n.dataset.state=e,n.setAttribute(`aria-pressed`,String(a)),n.title=(e===`waiting`?`操作すると再生します。`:e===`paused`?`一時停止中。`:``)+(a?`環境音をオフにする（M）`:`環境音をオンにする（M）`),n.setAttribute(`aria-description`,n.title)}function h(){let e=r;l=!1,r=i=void 0,e&&(e.onstatechange=null,e.state!==`closed`&&e.close().catch(()=>{})),m()}function g(e){if(!i||!r||l===e)return;let n=r.currentTime,a=i.volume;if(typeof a.cancelAndHoldAtTime==`function`)a.cancelAndHoldAtTime(n);else{let e=a.value;a.cancelScheduledValues(n),a.setValueAtTime(e,n)}r.state===`running`?a.linearRampToValueAtTime(e?t:0,n+(e?.098:.042)):a.setValueAtTime(0,n),e||i.release?.(n+.047),l=e}function _(){try{g(f()&&!u&&r?.state===`running`),m()}catch{h()}}function v(){if(clearTimeout(d),!f()||u){_();let e=r;e?.state===`running`&&(d=window.setTimeout(()=>{r===e&&!f()&&e.suspend().then(()=>{e===r&&f()&&v()}).catch(_)},165))}else try{r&&r.state!==`closed`||(r=new AudioContext,i=e(r),i.volume.value=0,r.onstatechange=_);let t=r;_(),t.state!==`running`&&t.resume().then(_,_)}catch{h()}}function y(){if(s&&!c){a=!a,u=!1,o=document.hasFocus();try{localStorage.setItem(Dp,a?`on`:`off`)}catch{}v()}}function b(e){if(!s||!a||p()||!e.isTrusted)return;let t=e instanceof KeyboardEvent?e.code:``;t===`KeyM`||e.composedPath().includes(n)&&(!t||t===`Enter`||t===`Space`)?u=!0:e instanceof KeyboardEvent&&(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)||(u=!1,o=document.hasFocus(),v())}n.onclick=e=>{y(),e.detail&&document.querySelector(`canvas`)?.focus({preventScroll:!0})};for(let e of[`keydown`,`pointerdown`,`pointerup`,`touchend`,`click`])window.addEventListener(e,b,{capture:!0,passive:!0});window.addEventListener(`blur`,()=>{o=!1,v()}),window.addEventListener(`focus`,()=>{o=!0,v()}),document.addEventListener(`visibilitychange`,()=>{o=document.hasFocus(),v()}),window.addEventListener(`storage`,e=>{(e.key===Dp||e.key===null)&&(a=Op(!0),u=!1,v())}),window.addEventListener(`garden-failed`,()=>{c=!0,v()},{capture:!0}),window.addEventListener(`pagehide`,e=>{o=!1,v(),e.persisted||h()}),window.addEventListener(`pageshow`,e=>{e.persisted&&(a=Op(a),o=document.hasFocus(),v())});function x(){!s&&document.body.classList.contains(`ready`)&&(S.disconnect(),s=!0,o=document.hasFocus(),v())}let S=new MutationObserver(x);return S.observe(document.body,{attributeFilter:[`class`]}),m(),x(),{toggle:y,playing:p,dispose:h,get status(){return a?r?.state??`waiting`:`muted`}}}var Ap=class{rolling=[];trainBus;ctx;master;street;canopy;draught;compressor;stream;crossing;noise;puddles;recentSplashes=[];nextDrop=.45;nextSong=1.6;nextTrain=4.7;nextBeam=11.5;nextBeep=3;output=kp(e=>this.create(e),.29);get muted(){return!this.output.playing()}rand=Y(70126);gain(e,t){let n=this.ctx.createGain();return n.gain.value=t,n.connect(e),n}layer(e,t,n,r){let i=this.ctx,a=i.createBufferSource(),o=i.createBiquadFilter();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=r,o.type=`bandpass`,o.frequency.value=t,o.Q.value=.83;let s=this.gain(e,n);return a.connect(o).connect(s),a.start(0,this.rand()*6),s}voice(e,t,n,r,i,a,o=0){let s=this.ctx,c=s.currentTime+o,l=s.createOscillator(),u=s.createStereoPanner();u.pan.value=t;let d=this.gain(e,0);l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(r,c+a),d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(i,c+a*.14),d.gain.exponentialRampToValueAtTime(1e-5,c+a),l.connect(u).connect(d),l.start(c),l.stop(c+a+.012)}trainSource(){let e=this.ctx,t=e.createStereoPanner(),n=this.gain(t,0);t.connect(this.trainBus);let r=this.layer(n,248,.02,.85),i=this.layer(n,864,.02,.94),a=this.layer(n,3216,.01,1.31),o=e.createOscillator(),s=this.gain(n,.01);o.type=`triangle`,o.connect(s),o.start();let c=``,l=-1,u=!1;return(d,f,p,m)=>{let h=e.currentTime,g=Math.min(d.maxZ-1,Math.max(d.minZ+1,p)),_=Ia(d.r.track,g)-f,v=g-p,y=Math.hypot(_,v),b=Math.tanh((Math.cos(m)*_-Math.sin(m)*v)/Math.max(3,y*.81)),x=d.speed/18;t.pan.setTargetAtTime(b,h,.053),n.gain.setTargetAtTime(d.active?.77/(1+.103*y+44e-5*y*y):0,h,.042),o.frequency.setTargetAtTime(82+385*x,h,.055),s.gain.setTargetAtTime(.014+.054*x,h,.05),i.gain.setTargetAtTime(.044+.39*x*x,h,.064),r.gain.setTargetAtTime(.21+1.28*x,h,.064),a.gain.setTargetAtTime(d.t<0&&d.t>-6?.136*Math.sin(-d.t*Math.PI/6):0,h,.056);let S=Math.floor(d.dz/12.5);if(S!==l&&x>.15&&y<80){let e=Math.abs(g)>165&&Math.abs(g)<213;for(let t of[0,.09])this.impact(n,e?1470:570,t,(e?.78:.51)*x,.139,1.23)}if(l=S,!u&&d.warning)for(let e of[0,.36,.72])this.voice(n,0,841,839,.105,.225,e);u=d.warning,c!==d.phase&&[`DoorOpening`,`DoorClosing`].includes(d.phase)&&(this.impact(n,1560,0,.49,1.8,1),this.voice(n,0,399,170,.047,1.6),this.impact(n,525,1.68,.64,.29,1.2)),c=d.phase}}create(e){this.ctx=e,this.master=this.gain(e.destination,0),this.street=this.gain(this.master,1-ld.age.value),this.canopy=this.gain(this.master,ld.age.value);let t=(this.noise=e.createBuffer(1,e.sampleRate*10,e.sampleRate)).getChannelData(0);for(let e=0;e<t.length;e++)t[e]=this.rand()*2-1;this.trainBus=this.gain(this.street,1),this.rolling=Dc.map(()=>this.trainSource()),this.layer(this.street,184,.36,.86),this.layer(this.street,1080,.043,1.12),this.compressor=this.layer(this.street,92,.22,.71);let n=e.createOscillator();return n.frequency.value=100,n.connect(this.gain(this.compressor,.067)),n.start(),this.crossing=e.createStereoPanner(),this.crossing.connect(this.street),this.layer(this.canopy,412,.14,.96),this.draught=this.layer(this.canopy,3720,.045,.64),this.stream=this.layer(this.canopy,1430,.08,1.07),this.loadSteps(e).catch(()=>{}),{volume:this.master.gain}}position(e,t,n){let r=this.ctx;if(!r||r.state!==`running`||!this.master)return;let i=r.currentTime,a=ld.age.value,o=1/(1+Math.hypot(e-mn(e),t-8*Math.round(t/8))*.46),s=(e,t)=>Math.tanh((e*Math.cos(n)-t*Math.sin(n))*.48);if(this.street.gain.setTargetAtTime(1-a,i,.068),this.canopy.gain.setTargetAtTime(a,i,.068),this.compressor.gain.setTargetAtTime(.035+.84/(1+Math.max(.5,e+4.31)),i,.15),this.draught.gain.setTargetAtTime(.024+.034*(1+Math.sin(.63*i)*Math.sin(.23*i)),i,.31),this.stream.gain.setTargetAtTime(.013+o*.151,i,.14),this.trainBus.gain.setTargetAtTime(+!ld.future,i,.062),!this.muted){if(!ld.future)for(let r=0;r<Dc.length;r++)this.rolling[r](Dc[r],e,t,n);if(i>=this.nextDrop){let n=s(-e,8*Math.round(t/8)-t),r=442+this.rand()*636;this.voice(this.master,n,r,r*1.84,.12*o,.082),this.impact(this.canopy,3520,.013,.23*o,.059,1),this.rand()<.31&&this.voice(this.master,n,r*.84,r*1.32,.07*o,.06,.142),this.nextDrop=i+.19+this.rand()*(1.4-.7*a)}if(a<1&&i>=this.nextTrain){let r=.19/(1+Math.abs(t-5+e*.62)*.087),a=Math.cos(n)*.76;this.crossing.pan.setValueAtTime(-a,i),this.crossing.pan.linearRampToValueAtTime(a,i+5.5);for(let e=0;e<23;e++){let t=r*Math.sin(Math.PI*(e+.5)/23);this.impact(this.crossing,275,e*.238,t*2.6,.87,1),this.impact(this.crossing,668,e*.238+.073,t*1.46,.144,1.2)}this.nextTrain=i+26+this.rand()*19}if(i>=this.nextBeep&&a<1&&(this.voice(this.street,s(.71-e,4.55-t),1130,1124,.038/(1+Math.hypot(e-.71,t-4.55)),.19),this.nextBeep=i+12+this.rand()*24),a>0&&i>=this.nextSong){let e=this.rand()*1.7-.85,t=2110+this.rand()*1560;this.voice(this.canopy,e,t*.73,t,.046,.16),this.voice(this.canopy,e,t*1.15,t*.84,.041,.18,.144),this.rand()<.65&&this.voice(this.canopy,e,t*.91,t*.78,.029,.183,.369),this.nextSong=i+3.5+this.rand()*7}if(i>=this.nextBeam&&a>0){for(let e=0;e<9;e++)this.voice(this.canopy,-.41,212+e*12,174+e*10,.016,.15,e*.047);this.nextBeam=i+16+this.rand()*33}}}impact(e,t,n,r,i,a){let o=this.ctx,s=o.currentTime+n,c=o.createBufferSource();c.buffer=this.noise;let l=o.createBiquadFilter();l.type=`lowpass`,l.Q.value=a,l.frequency.value=t*(.96+Math.random()*.09);let u=o.createGain();u.gain.setValueAtTime(.001,s),u.gain.linearRampToValueAtTime(r,s+.005),u.gain.exponentialRampToValueAtTime(.001,s+i),c.connect(l).connect(u).connect(e),c.start(s,Math.random()*4,i+.01)}async loadSteps(e){let t=await fetch(`./puddles.wav`);if(!t.ok)throw Error(String(t.status));this.puddles=await e.decodeAudioData(await t.arrayBuffer())}waterStep(e,t,n,r){let i=this.ctx,a=[0,1,2,3,4,5,6,7,8],o=a.filter(e=>!this.recentSplashes.includes(e)),s=o[Math.floor(Math.random()*o.length)];this.recentSplashes.push(s),this.recentSplashes.length>4&&this.recentSplashes.shift();let c=e.duration/a.length,l=i.createBufferSource();l.buffer=e,l.playbackRate.value=.85+.049*t+.09*Math.random();let u=i.createStereoPanner();u.pan.value=.12*Math.sign(r);let d=i.createGain();d.gain.value=.089*n*(t/1.69)**.61*(1.01+.12*Math.random()),l.connect(d).connect(u).connect(this.master),l.start(i.currentTime,s*c,c)}step(e,t,n,r){if(!this.master||this.muted)return;let i=Math.min(e,2.65),a=this.puddles?n:0;this.impact(this.master,168,0,(1.18-.41*a)*i,.21,3),this.puddles&&a>0&&this.waterStep(this.puddles,i,a,r);let o=i*(1-a);if(o&&(this.impact(this.master,980,.016,.195*o,.126,1),this.impact(this.master,t?3640:2450,.082,.086*o,.19,0),ld.age.value>.05))for(let e=0;e<6;e++)this.impact(this.canopy,1860+Math.random()*4160,.018*e+Math.random()*.02,o*(.038+.063*Math.random()),.024+.08*Math.random(),1.5)}};function jp(e,t){let n=document.querySelector(`.view-picker`),r=n.querySelector(`#view`),i=n.querySelector(`#view-label`),a=i.textContent,o=n.querySelector(`#view-menu`),s=Array.from(o.querySelectorAll(`[role=menuitemradio]`));function c(e){let t=String(e);if(r.value===t)return;r.value=t;let n=s.find(e=>e.value===t);i.textContent=n?.textContent?.trim()||a,r.setAttribute(`aria-label`,`視点を移動、`+i.textContent);for(let e of s)e.setAttribute(`aria-checked`,String(e===n))}function l(e){e.focus({preventScroll:!0}),e.scrollIntoView({block:`nearest`})}function u(e=0){t(),o.hidden=!1,r.setAttribute(`aria-expanded`,`true`),l(s.find(e=>e.value===r.value)??s[e])}function d(e=!1){o.hidden||(o.hidden=!0,r.setAttribute(`aria-expanded`,`false`),e&&r.focus({preventScroll:!0}))}for(let t of s)t.tabIndex=-1,t.onclick=n=>{e(Number(t.value)),d(n.detail===0)};r.onpointerdown=t,r.onclick=()=>o.hidden?u():d(),n.onkeydown=e=>{if(o.hidden){if(e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;e.preventDefault(),e.stopPropagation(),u(e.key===`ArrowUp`?s.length-1:0);return}if(e.stopPropagation(),e.key===`Tab`){d(!0);return}let t=s.indexOf(document.activeElement);switch(e.key){case`Escape`:d(!0);break;case`Home`:l(s[0]);break;case`End`:l(s[s.length-1]);break;case`ArrowUp`:l(s[(t+s.length-1)%s.length]);break;case`ArrowDown`:l(s[(t+1)%s.length]);break;default:return}e.preventDefault()};function f(e){!o.hidden&&!n.contains(e.target)&&d()}return document.addEventListener(`pointerdown`,f,!0),document.addEventListener(`focusin`,f),window.addEventListener(`blur`,()=>d()),{set:c,get current(){return Number(r.value)},get open(){return!o.hidden}}}var{damp:Mp,clamp:Np}=ce,Pp=1.86,Fp=4.36,Ip=[`home`,`sign`,`bench`,`drinks`,`17`,`forestNorth`],Lp=new URLSearchParams(location.search),Rp=Lp.get(`view`),zp=Object.hasOwn(Cn,Rp)?Rp:`home`;function Bp(e){let t=.248;e.y=Np(e.y,...un);let n=3.433-hn(e.y);e.x=0+Np(+e.x,-n,n);for(let r=0;r<3;r++)for(let{x:r,z:i,w:a,d:o,future:s}of Fn){if(s&&!ld.future||Math.abs(e.y-i)>o+t||Math.abs(e.x-r)>a+t)continue;let c=e.x-Np(e.x,r-a,r+a),l=e.y-Np(e.y,i-o,i+o),u=c*c+l*l;if(u>=t*t)continue;if(!u){if(a-Math.abs(e.x-r)<o-Math.abs(e.y-i)){let i=e.x<r?-1:1,o=r+i*(a+t);e.x=Math.abs(+o)<=n?o:r-i*(a+t)}else e.y=i+(e.y<i?-1:1)*(o+t);continue}let d=t/Math.sqrt(u)-1,f=e.x+c*d;e.x=Math.abs(+f)>n&&c*+r>0?r-Math.sign(c)*(a+t):f,e.y+=l*d}e.y=Np(e.y,...un);let r=3.433-hn(e.y);e.x=Np(e.x,-r,r)}function Vp(e,t,n,r,i){let a=new Oe,o=new Oe,s=new Oe,c=new Oe,l=new Set,u=new Ap,d=matchMedia(`(prefers-reduced-motion: reduce)`),f=0,p=0,m=1.65,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=!1,C=1,w=null,T=0,E=0,D=null,O=0,ee=0,k=document.getElementById(`stick`),A=document.getElementById(`stickKnob`),te=document.getElementById(`btnCrouch`),j=jp(e=>re(Ip[e]),M),ne=Ep(()=>j.open);function M(){l.clear(),w!==null&&e.hasPointerCapture(w)&&e.releasePointerCapture(w),w=null,P(),o.set(0,0)}function N(e,n,i,o){M(),a.set(e,n),g=p=i,_=f=o,m=1.65,h=v=y=b=x=0,S=!1,te.setAttribute(`aria-pressed`,`false`),t.zoom=1,t.updateProjectionMatrix(),Bp(a),r()}function re(e){let[t,n,r,i]=Cn[e];N(t,n,r,i),j.set(Ip.findIndex(t=>t===e)),e===`home`&&ie()}function ie(){let e=Np(53+(1.78-t.aspect)*14,48,80);C=Math.tan(t.fov*Math.PI/360)/Math.tan(e*Math.PI/360),j.current===0&&(p=g=Cn.home[2]+Math.atan(1/(3*t.projectionMatrix.elements[0])))}re(zp),Lp.get(`debug`)===`1`&&Object.assign(window,{inspectWalk:{view(e,t,n=0,r=0){![e,t,n,r].every(Number.isFinite)||Math.abs(e)>3.433||(j.set(-1),N(e,t,n,r))},read:()=>[a.x,a.y,p,f,m],obstacles:Fn,camera:()=>[...t.position.toArray(),t.rotation.x,t.rotation.y,t.rotation.z,t.fov,t.zoom]}});function P(){D=null,O=0,ee=0,k?.classList.remove(`active`),A&&(A.style.transform=``)}function ae(e,t){if(!k||!A)return;let n=k.getBoundingClientRect(),r=n.width*.34,i=e-(n.left+n.width*.5),a=t-(n.top+n.height*.5),o=Math.hypot(i,a),s=Math.min(o,r),c=o>0?i/o:0,l=o>0?a/o:0,u=s/r;if(A.style.transform=`translate(${(c*s).toFixed(1)}px,${(l*s).toFixed(1)}px)`,u<.08)O=0,ee=0;else{let e=(u-.08)/.92;O=c*e,ee=-l*e}}function oe(e,n){(e||n)&&j.set(-1),g-=Np(e,-350,350)*.0028/t.zoom,_=Np(_-Np(n,-350,350)*.0028/t.zoom,-1.42,1.42)}if(e.onwheel=e=>{e.preventDefault(),j.open||(t.zoom=Np(t.zoom*Math.exp(-e.deltaY*.0017),1,5),t.updateProjectionMatrix(),j.set(-1))},e.onpointerdown=t=>{document.body.classList.contains(`ready`)&&t.button===0&&w===null&&(e.setPointerCapture(t.pointerId),w=t.pointerId,T=t.clientX,E=t.clientY)},e.onpointermove=e=>{w===e.pointerId&&(oe(e.clientX-T,e.clientY-E),T=e.clientX,E=e.clientY)},e.onlostpointercapture=e=>{w===e.pointerId&&(w=null)},window.addEventListener(`blur`,M),document.addEventListener(`visibilitychange`,()=>{document.hidden&&M()}),k){k.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`ready`)&&!j.open&&D===null){e.stopPropagation(),D=e.pointerId,k.classList.add(`active`);try{k.setPointerCapture(e.pointerId)}catch{}ae(e.clientX,e.clientY)}}),k.addEventListener(`pointermove`,e=>{e.pointerId===D&&(e.stopPropagation(),ae(e.clientX,e.clientY))});let e=e=>{e.pointerId===D&&P()};k.addEventListener(`pointerup`,e),k.addEventListener(`pointercancel`,e)}te.onclick=()=>{S=!S,te.setAttribute(`aria-pressed`,String(S))};function se(e){ld.future!==e&&ld.travel(),n.selectYear(e)}n.years.forEach((e,t)=>e.onclick=()=>se(t===1)),window.addEventListener(`keydown`,e=>{if(!ne.blocked(e)){switch(e.code){case`KeyT`:se(!ld.future);return;case`KeyR`:re(`home`);return;case`KeyM`:n.sound.click();return;case`KeyH`:n.toggleUI();return;case`KeyP`:i();return;case`KeyF`:Hs.value=!Hs.value;return;case`Escape`:M();return}/^Digit[1-6]$/.test(e.code)?re(Ip[Number(e.code.at(-1))-1]):/^(Key[WASDC]|Arrow(Up|Down|Left|Right))$/.test(e.code)&&(e.preventDefault(),l.add(e.code))}}),window.addEventListener(`keyup`,e=>l.delete(e.code));let le=e=>Number(l.has(e));function ue(e,n){oe(525*e*(le(`ArrowRight`)-le(`ArrowLeft`)),410*e*(le(`ArrowDown`)-le(`ArrowUp`)));let r=Np(le(`KeyD`)-le(`KeyA`)+O,-1,1),i=Np(le(`KeyW`)-le(`KeyS`)+ee,-1,1),l=Math.hypot(O,ee);p=Mp(p,g,26,e),f=Mp(f,_,25,e),x=Mp(x,Math.max(le(`KeyC`),+!!S),10,e);let w=!!(le(`KeyW`)||le(`KeyS`)||le(`KeyA`)||le(`KeyD`)),T=l>.85||w&&ne.running;(i||r)&&j.set(-1);let E=(T?Fp:Pp)*(1-x*.58),D=Math.min(1,Math.hypot(r,i)),k=Math.sin(p),A=Math.cos(p);s.set(r*A-i*k,-i*A-r*k),s.lengthSq()>0&&s.normalize().multiplyScalar(E*D),o.lerp(s,1-Math.exp(-e*(s.lengthSq()?10:14))),c.copy(a),a.addScaledVector(o,e),Bp(a);let te=a.distanceTo(c),M=te/Math.max(1e-4,e),N=ce.smoothstep(M,Pp,Fp),re=ce.lerp(Pp/2.56,Fp/3.66,N),ie=Math.floor(v/Math.PI);if(v+=te*Math.PI/re,Math.floor(v/Math.PI)!==ie){let e=ie%2?.111:-.111,t=a.x+e*A-.17*k,r=a.y-e*k-.17*A,i=ce.smoothstep(ld.age.value>.5?tc(t,r):$s(t,r),0,.21);i>0&&oc(t,r,n),u.step(M,Math.abs(a.x)>2.95,i,e)}u.position(a.x,a.y,p),y=Mp(y,Np(M/1.67,0,1.39),12,e);let P=d.matches?0:Math.min(M/Pp,1)*(1+.5*N);b=Mp(b,P,12,e),m=Mp(m,1.65-.603*x,22,e),h=Mp(h,Np((p-g)*.087,-.048,.048)-.013*r,12,e);let ae=b*C/t.zoom,se=ae*Math.cos(v),ue=-ae*Math.cos(v*2),de=.0085*b*Math.cos(v+Math.PI/6);t.rotation.set(f+.003*ue,p+.003*se,h+de,`YXZ`);let fe=.015*se,pe=3.433-hn(a.y);return t.position.set(Np(a.x+A*fe,-pe,pe),m+.016*ue,Np(a.y-k*fe,...un)),t.updateMatrixWorld(),y}return{walk:ue,frameHome:ie,customView:zp!==`home`}}function Hp(e,t){let n=Y(4338),r=2300,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n()*9-4.5,n()*3.4+.13,n()*108-54],e*3);let a=new v(1,1),o=new j;o.index=a.index,o.attributes={position:a.attributes.position,uv:a.attributes.uv},o.setAttribute(`origin`,new h(i,3)),o.instanceCount=r;let s=ct(0),c=ct(t.position.clone().normalize()),l=ct(t.shadow.matrix),u=t.shadow.map.depthTexture,d=Zt(`vec3`,`vDustShadowUV`),f=Zt(`float`,`vDustLight`),p=new Ze;p.transparent=!0,p.depthWrite=!1,p.blending=2,p.fog=!1,p.vertexNode=st(()=>{let e=ot(`origin`,`vec3`),t=R(Ke),n=s.mul(.45).add(t.mul(2.684)),r=e.add(L(St(n).mul(.22),Fe(n.mul(1.5)).mul(.092),Fe(n.mul(.57)).mul(.46))),i=r.sub(Tt),a=zt(i),o=l.mul(qt(r,1)).xyz;d.assign(L(o.x,o.y.oneMinus(),o.z));let u=R(.031).add(tt(I(0,Re(kt(i),c)),9).mul(.65));f.assign(u.mul(B(3,10,a).oneMinus()).mul(B(.15,1.15,a)).mul(R(.7).add(Fe(n.mul(5)).mul(.3))));let p=Ut(R(3.6).div(I(.15,a)),1.3,6),m=dt.mul(Ft.mul(qt(r,1))),h=lt.xy.mul(p).mul(2).div(Dt).mul(m.w);return qt(m.xy.add(h),m.z,m.w)})(),p.fragmentNode=st(()=>{let e=B(0,.5,zt(en().sub(.5))).oneMinus(),t=V(u,d.xy).compare(d.z),n=e.mul(f).mul(t);return qt(1,.821,.59,n)})();let m=new F(o,p);return m.frustumCulled=!1,e.add(m),e=>{s.value=e}}function Up(e){let t=new De;t.setAttribute(`position`,new g([0,0,-.051,-.015,.003,-.023,.015,.004,-.023,-.021,.009,.004,0,0,.004,.021,.008,.004,-.013,.01,.026,.012,.008,.026,0,.018,.042],3)),t.setIndex([0,1,4,0,4,2,1,3,4,2,4,5,3,6,4,4,7,5,6,8,4,4,8,7]),t.computeVertexNormals();let n=new T({side:2,roughness:.79});n.userData={organic:!0,finish:`windfall`};let r=Y(7884),i=Ps.flatMap(([e,t,n])=>Array.from({length:Math.ceil((n-t)*1.37)},()=>({x:e*(2.58+1.29*r()),z:t+.5+(n-t-1)*r(),phase:r(),speed:.056+r()*.116,span:.82+r()*2.67,size:.38+r()*.57}))),a=new A(t,n,i.length);a.instanceMatrix.setUsage(_),a.frustumCulled=!1,a.receiveShadow=!0;let o=[9598771,9015330,0xaa5b17,6190877,0xb4903a].map(e=>new ue(e));i.forEach((e,t)=>a.setColorAt(t,o[t%o.length])),e.add(a);let s=new y;return e=>{i.forEach(({x:t,z:n,phase:r,speed:i,span:o,size:c},l)=>{let u=(r+i*e)%1,d=u*37+r*100,f=Math.sin(1.48*e+n*.21);s.position.set(t-Math.sign(t)*o*u+.35*Math.cos(d*.76)+f*.34,(1-u)*5.2-.16+.11*Math.cos(d*1.29),n+.5*Math.sin(d*.81)-.76*u),s.rotation.set(d*1.22,.58*d,Math.sin(d)*1.37+f),s.scale.setScalar(c),s.updateMatrix(),a.setMatrixAt(l,s.matrix)}),a.instanceMatrix.needsUpdate=!0}}var{sin:Wp,cos:Gp,abs:Kp,PI:qp}=Math;function Jp(e){let t=Y(91147),n=(e,n)=>e+(n-e)*t(),r=[],i=[],a=[],o=[],s=new ue;function c(e,t,n,a,c=1,l=0,u=.95){return s.setHex(a),i.push(s.r*c,s.g*c,s.b*c),r.push(e,t,n),o.push(u,l),r.length/3-1}let l=new Map;function u(e,r,i){let o=Math.floor(r*2);for(let t=o-1;t<=o+1;t++){let n=l.get(t);if(n)for(let t of n){let n=Math.hypot(t.x-e,t.z-r)-t.r;i=Math.min(i,n*.97)}}if(i<.033)return 0;l.has(o)||l.set(o,[]),l.get(o).push({x:e,z:r,r:i});let s=6.28*t(),u=Rs+n(.004,.014),d=[6328360,7973430,3702582,6722098,3439417,0x9fac2c][Math.floor(6*t())],f=c(e,u,r,0xadc454,.86,0,1.65),p=i>.074?42:15,m=n(.015,.07),h=n(.81,.99);for(let o=0;o<=p;o++){let l=s+(m+o/p*(2-2*m))*qp,g=t()<.026,_=i*(g?.85:n(.966,1.022)),v=u+i*(.047+.025*Wp(5*l)+.047*Gp(3*l)),y=Gp(l)*_,b=Wp(l)*_*h,x=c(e+.62*y,u+i*(o%3?.004:-.021),r+.62*b,d,o%3?.64:1.06);c(e+y,v,r+b,g?9988899:d,n(.83,1.4),0,.56),o>0&&a.push(f,x,x-2,x-2,x,x-1,x-1,x,x+1)}return i}function d(e,n,r,i,o,s,l=t()>.47){let u=o?l?0xfffbec:0xff9abf:l?0xfffdf4:0xffbc16,d=o?0:.26;for(let t=0;t<s;t++){let l=t*2.4,f=t/s,p=Gp(l)*i,m=Wp(l)*i,h=o?.21:.41,g=o?1-.49*f:1,_=i*(o?.32+.67*f:.32+.14*Gp(l)),v=c(e,n,r,0xffb910,.82,d);for(let t of[-1,1])c(e+p*g*.53+m*h*t,n+_*.36,r+m*g*.53-p*h*t,u,.85,d);c(e+p*g*.67,n+_*.26,r+m*g*.67,u,.62,d),c(e+p*g,n+_,r+m*g,u,1.48,d,.36),a.push(v,v+1,v+3,v,v+3,v+2,v+1,v+4,v+3,v+3,v+4,v+2)}let f=c(e,n+i*(o?.66:.29),r,0xffdf21,1.46,d);for(let t=0;t<=7;t++){let o=t*2*qp/7,s=c(e+.31*i*Gp(o),n+.13*i,r+.31*i*Wp(o),0xf19709,.95,d);t&&a.push(f,s,s-1)}}function f(e,r,i,a){let o=u(e,r,.101);o>.065&&d(e,Rs+.019,r,o*n(.67,1.02),!0,19);let s=t()*6.28;for(let o=1;o<=i;o++){let c=Math.sqrt(o),l=s+o*2.399+n(-.3,.3),f=e+.153*Gp(l)*c*(a?1:.61),p=r+.219*Wp(l)*c,m=n(.052,.159)*(1-o/i*.57);if(Kp(f)>8.16||Kp(f)<4.29+m)continue;let h=u(f,p,m);h>.052&&o>4&&t()>.927&&d(f,Rs+.016,p,h*.65,!0,14)}}for(let e of[-1,1])for(let r=-53;r<53;r+=n(1.8,4.5))e<0&&r<-1.5||(f(e*n(7.08,7.74),r,21,!0),t()<.53&&f(e*n(4.49,4.95),r+1.36,13,!1));for(let[e,t]of[[-5.16,.2],[-6.96,1.06],[4.75,6.85],[6.94,3.33],[7.27,9.75]])f(e,t,18,!1);for(let e=0;e<1430;e++){let e=n(-4.17,4.17),r=n(-53,53),i=tc(e,r);if(i>.014||i<-.41)continue;let o=n(.47,1.32);for(let i=0;i<7;i++){let i=e+n(-.16,.16),s=r+n(-.23,.23),l=n(.084,.267)*o,u=i+n(-.045,.045),f=n(.011,.029)*o,p=t()>.47;if(Kp(i)<1.63&&yn(0,s,.06))continue;let m=c(i,0,s,3634977);c(i+.006,0,s+.003,5869840),c(u,l,s,9026337,.8,.26),c(u+.0025,l,s+.002,6657830,.8,.26),a.push(m,m+1,m+2,m+1,m+2,m+3),d(u,l,s,f,!1,6,p)}}let p=new De;p.setIndex(a),p.setAttribute(`position`,new g(r,3)),p.setAttribute(`uv`,new g(o,2)),p.setAttribute(`color`,new g(i,3)),p.computeVertexNormals();let m=new T({roughness:.56,vertexColors:!0,side:2});m.userData={organic:!0,sway:!0,finish:`pond`};let h=new F(p,m);h.castShadow=h.receiveShadow=!0,e.add(h)}var Yp=new URLSearchParams(location.search),Xp=[`2127`,`2126`].includes(Yp.get(`year`)??``),Zp=Yp.get(`perf`)===`1`,Qp=Gu(Xp);async function $p(){Qp.progress(0);let t=document.querySelector(`canvas`),n=new p,r=new _e(61,innerWidth/innerHeight,.045,420);r.coordinateSystem=se,r._reversedDepth=!0;let i;try{i=new e({canvas:t,powerPreference:`high-performance`,reversedDepthBuffer:!0,trackTimestamp:!0}),await i.init()}catch(e){throw new Ru(`webgpu`,``,e)}if(!i.backend.isWebGPUBackend)throw new Ru(`webgpu`);i.outputColorSpace=ae;let a=!1,o=()=>{a=!0,Qp.fail(new Ru(`lost`))};i.onDeviceLost=o,Rd(i);let s=i.backend.device?.limits?.maxTextureDimension2D??4096;ws(xu?Math.min(4096,s):s);let l=Hf(i);Qp.progress(2);let u=0;function d(e){return u++,Qp.progress(Math.min(38,2+2*u)),e}let f=e=>zd(e).then(d),m=async e=>{let t=await new md().loadAsync(`./`+e);return t.flipY=!1,t.wrapS=c,t.needsUpdate=!0,d(t)},[h,g,_,v,y]=await Promise.all([m(Ku),Qu?m($u):null,up().then(d),up(!0).then(d),Pu(zn(f))]);Qp.progress(39),await qi();let b=await vu();Qp.progress(45),await qi();let x=await ip(b,Yp),S=await Ms(b);x.restore(),x.update(0),Qp.progress(48),await qi();let C=await yu(b);Qp.progress(55),await qi(),Jp(C),await qi(),await op(C);let w=Up(C);w(0),Qp.progress(56),await l;let T=Gn();await qf([S,C,x.root],T instanceof be?[{texture:T,hint:`singleChannel`,colorSpace:`linear`,apply:Wn}]:[]),await qi(),vp(S,_),vp(x.root,_,!0),vp(C,v,!1,y),n.add(S);let E=new p;E.add(C),Qp.progress(58),await qi();let D=new Ie(i),O=await pd(n,i,g??h,await Ou(S),D,e=>Qp.progress(62+4*e));Qp.progress(72),await qi();let ee=await pd(E,i,h,await Ou(C),D,e=>Qp.progress(76+4*e),!0);n.add(x.root),D.dispose(),Qp.progress(86),await qi(),await Uf();let k=Hp(n,O),A=Hp(E,ee);Qp.progress(88),await qi();let te=Tp(i,r,{scene:n,sun:O},{scene:E,sun:ee},y),j=$f(i,Zp),{walk:ne,frameHome:M,customView:N}=Vp(t,r,Qp,te.cut,()=>j.toggle());Yp.get(`debug`)===`1`&&Object.assign(window,{inspectRail:{clock:x.clock,views:Cn,stairs:gn,read:()=>Dc.map(e=>[e.r.track,e.phase,e.centre,e.doors]),seek(e){x.clock.paused=!0,x.clock.time=e,x.update(0),te.cut()}}}),Xp&&(ld.travel(),ld.age.value=1);function re(){let e=window.visualViewport?.width??innerWidth,t=window.visualViewport?.height??innerHeight;r.aspect=e/t,r.fov=r.aspect<1?ce.clamp(68+(1-r.aspect)*28,67,84):ce.clamp(N?68-(r.aspect-1)*9:63-(r.aspect-1.6)*9,52,67),Yp.has(`hfov`)&&(r.fov=2*Math.atan(Math.tan(40*Math.PI/180)/r.aspect)*180/Math.PI),Number(Yp.get(`fov`))&&(r.fov=ce.clamp(Number(Yp.get(`fov`)),26,105)),r.updateProjectionMatrix(),M(),te.resize(e,t)}let ie=innerWidth,P=innerHeight,oe=devicePixelRatio;if(re(),ne(0,0),Qp.progress(90),await qi(),await te.prepare(e=>Qp.progress(91+2*e)),Jf(i,[n,E],[h,...g?[g]:[],_,v,y.erosion,y.bank,y.rain,y.waves]),i.onDeviceLost=o,a)return;(ie!==innerWidth||P!==innerHeight||oe!==devicePixelRatio)&&re(),window.addEventListener(`resize`,re),window.visualViewport?.addEventListener(`resize`,re);let le=performance.now(),ue=0,de=0;function fe(e){let t=Math.max(0,Math.min((e-le)*.001,.072));if(le=e,a)return;if(document.hidden){requestAnimationFrame(fe);return}ue+=t,ld.advance(t),ld.future||x.update(t),Nu.value=ue,Qp.display(ld.age.value,e),de+=t,ld.age.value<1&&k(de),ld.age.value>0&&(A(ue),w(ue));let n=ne(t,ue);j.setFuture(ld.age.value>=.5),j.begin(e),te.draw(ue,n),j.end(e),requestAnimationFrame(fe)}Qp.progress(98),await qi(),a||(fe(le),Qp.progress(100),Qp.ready())}Reflect.get(navigator,`gpu`)&&$p().catch(e=>{Uf(),console.error(e),Qp.fail(e)});
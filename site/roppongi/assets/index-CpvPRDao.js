import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as E,_ as D,a as O,at as k,b as A,c as ee,ct as te,d as ne,et as j,f as re,g as ie,h as ae,i as oe,it as se,j as ce,k as le,l as ue,m as de,n as fe,nt as pe,o as me,ot as he,p as ge,q as _e,r as ve,rt as ye,s as be,st as xe,t as Se,tt as Ce,u as we,v as Te,w as Ee,x as De,y as Oe,z as ke}from"./engine-DWrU0Z88.js";var M=Math.PI/180,Ae=[16,4],je=-17*M,N=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),P=(e,t,n)=>e+(t-e)*n,F=e=>N(e)**2*(3-2*N(e)),I=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),L=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,R=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],z=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],B=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],V=(e,t,n)=>R(e,B(z(t,e),n)),Me=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],H=e=>B(e,1/(Math.hypot(...e)||1)),Ne=[1466.35,207.3],Pe=[3071.13,2649.75];function Fe([e,t],[n,r],i){return(r-t)*(Ae[0]-e)-(n-e)*(Ae[1]-t)>=-28*i}var Ie=1.68,Le=7.1,U=e=>Le+Ie*e,Re=U(-11),ze=U(12),Be=10.75,W=U(-7),Ve=14.5;function G(e,t=0){let n=je+e/26;return[Ae[0]+(26-t)*Math.cos(n),Ae[1]+(26-t)*Math.sin(n)]}function K(e,t,n){let[r,i]=G(e,t);return[r,n,i]}function He([e,t]){let n=Math.atan2(t-Ae[1],e-Ae[0])-je;return[Math.atan2(Math.sin(n),Math.cos(n))*26,26-I([e,t],Ae)]}var Ue=[6.77,7.146999999999999],We=[-5,-3,-2,-1,0,1,2,5,8,9],Ge=e=>We.includes(e),Ke=We.map(e=>G(U(e+.5))),qe=[[U(.55),.75,.27],[U(2.35),.6,.31],[U(-5.25),.83,.26],[U(8.5),.7,.3]],Je=[{p:G(.22,5.73),az:110.66,pitch:.31,fov:44.1},{p:G(2.45,.52),az:102,pitch:-33,fov:61},{p:G(8.93,3.94),az:87,pitch:-3.1,fov:57},{p:G(18.96,2.52),az:130.73,pitch:-2.91,fov:23.7},{p:G(9.1,4.2),az:106,pitch:-14.5,fov:55},{p:G(W+.42,12.53),az:66,pitch:5.6,fov:66}];function Ye(e){let{p:t,az:n}=Je[0];if(e>=16/9)return n;let r=Math.atan2(Ne[0]-t[0],t[1]-Ne[1])/M;return r+Math.atan(Math.tan((n-r)*M)*Math.max(.01,e)*9/16)/M}var Xe=e=>Be-N((e-U(5))*.42,0,3.1),Ze=.47,Qe=2*Ie;function $e(e,t,n){let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.055));for(let i=0;i<r;i++){let[i,a]=He(e),[o,s]=He([e[0]+t/r,e[1]+n/r]);s=N(s,Ze,13.72);let c=.581/(1-Math.min(s,Be)/26);o=N(o,Re+c,ze-c);let l=Qe-.393/(1-s/26);if(a>10.228&&Math.abs(i-W)<3.36&&(o=N(o,W-l,W+l)),Math.abs(o-W)>l+1e-7){let t=s-Xe(o)+.523,n=U(5)+3.1/.42;if(t>0&&o>U(5)&&o<n+.086){let r=Math.min(o,n),i=.42,a=Math.max(U(5),r-t*i/((1-s/26)**2+i**2)),c=I(e,G(o,Xe(o)-.523));(o<n||I(e,G(a,Xe(a)-.523))<c)&&(o=a)}s=Math.min(s,Xe(o)-.523)}o>Ue[0]-.421&&o<qe[0][0]&&s<.924&&(a>=.923?s=.924:o=i<=Ue[0]?Ue[0]-.421:qe[0][0]),e=G(o,s);for(let[t,n,r]of qe){if(Math.abs(t-o)>.96)continue;let a=G(t,n),s=I(e,a),c=r+.218;if(s>=c)continue;if(s<1e-7){e=G(t,n+c);continue}let l=c/s,[u,d]=He([a[0]+(e[0]-a[0])*l,a[1]+(e[1]-a[1])*l]),f=t===qe[0][0],p=f&&o<t-1e-6&&i<t-1e-6,m=p?.924:Ze;if(d<m){let r=Math.acos(N(1-(c*c-(n-m)**2)/(2*(26-m)*(26-n)),-1,1))*26;e=G(t+((f?!p:i>t)?r:-r),m)}else e=G(f&&d<.924?t+Math.abs(u-t):u,d)}}return e}function et(e,t,n){if(n>-38*M)return[0,0];let[r,i]=He(e);if(i>1.46)return[0,0];let a=Math.sin(t),o=Math.cos(t),s=Math.cos(t-(90*M+je+r/26)),c=.213*F((-n-38*M)/(34*M))*F((1.46-i)/.85)*F((s-.57)/.35),l=Math.min(c,Math.max(0,i-.267));for(let[t,n,r]of qe)l=Math.min(l,Math.max(0,I(e,G(t,n))-r-.129));return[a*l,-o*l]}function tt(e){return .55+.19*Math.sin(.77*e)+.14*Math.sin(1.43*e+2)+.08*Math.cos(2.67*e)}var nt=([e,t])=>N(.5+Math.sin(.94*e+Math.sin(t*1.61))*.38+Math.sin(t*2.6+e*.5)*.22+.15*Math.cos(e*3.68+2.28*t)),rt=8,it=.117,at=.764,ot=39e3,st=Math.exp(-.117*at*rt),ct=(st-.003)/Math.log(ot/rt),lt=.909;function ut(e){if(e<=rt)return e*at;let t=st-ct*Math.log(Math.min(e,ot)/rt);return-Math.log(Math.max(.003,t))/it}var dt=`
fn rangeForTime(d:f32)->f32{
  let base=max(.003,${st}-${ct}*log(max(1.,d*.125)));
  return select(-log(base)/.117,d*${at},d<=8.);
}`,ft=`
fn glassProgress(z:f32,st:vec2f,progress:f32,t:f32,grain:texture_2d<f32>,s:sampler)->f32{
  let u=(st-.5)*vec2f(1.78,1.);
  let a=textureSampleLevel(grain,s,u*.59+vec2f(.04,.012)*t,.05).r;
  let b=textureSampleLevel(grain,s,u*2.8-vec2f(.02,.1)*t,.68).r;
  let reach=exp(-.117*rangeForTime(z))*${lt}+length(u)*.18+(a-.5)*.22+(b-.5)*.085+.045;
  return smoothstep(-.145,.145,1.59*progress-.28-reach);
}
${dt}`,pt=`fn secondGrowth(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  leaf:texture_2d<f32>,sl:sampler,awn:texture_2d<f32>,sa:sampler,
  grain:texture_2d<f32>,sg:sampler,clock:f32,plane:f32)->vec4f{
  let n=vec2f(cos(plane),sin(plane));
  let across=vec2f(-n.y,n.x);
  let delta=p-eye;
  let root=eye.xz-vec2f(16.,4.);
  let denom=dot(delta.xz,n);
  let fraction=(25.9814-dot(root,n))/max(denom,.00001);
  let hit=eye+delta*fraction;
  let radius=abs(dot(hit.xz-vec2f(16.,4.),across));
  let lighting=botany(p,eye,c,k,z,era,t,st,leaf,sl,awn,sa,grain,sg);
  let progress=glassProgress(fraction*z,st,clock,t,grain,sg);
  let fr=1.-abs(dot(normalize(delta).xz,n));
  if(fraction<=0.||fraction>=1.||radius>.804||hit.y<.22||hit.y>3.31){discard;}
  let sheen=vec3f(.79,.91,1.14)*lighting.rgb;
  return vec4f(sheen*(.55+.23*c.a),progress*(.081+.234*fr*fr));
}
`,mt=[0,0,0,0],ht=r(0),gt=r(0),_t=r(0),vt=r(.55),q=e=>[y(e),Te(y(e))];function J(e,t,n=[],r,i=[]){let a=new Se;a.name=e,a.side=2,a.fog=!1,a.toneMapped=!1;let o=me(`tint`,`vec4`),s=me(`detail`,`vec4`),c=h(t);return r&&(a.positionNode=h(r)(de,o,s,_t,vt,ht,...i)),a.fragmentNode=c(ie,be,o,s,ae.z.negate(),ht,_t,Oe,...n),a}function yt(e,t=!1){return e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0,e.blending=5,e.blendSrc=204,e.blendDst=t?201:205,e.blendSrcAlpha=200,e.blendDstAlpha=201,e}var Y=class{data=new Float32Array(22528);ix=new Uint32Array(4096);count=0;size=0;point(e,t,n=mt){let r=this.count++,i=r*11;if(i+11>this.data.length){let e=new Float32Array(this.data.length*2);e.set(this.data),this.data=e}let a=this.data;return a[i]=e[0],a[i+1]=e[1],a[i+2]=e[2],a[i+3]=t[0],a[i+4]=t[1],a[i+5]=t[2],a[i+6]=t[3],a[i+7]=n[0],a[i+8]=n[1],a[i+9]=n[2],a[i+10]=n[3],r}face(e,t,n){if(this.size+3>this.ix.length){let e=new Uint32Array(this.ix.length*2);e.set(this.ix),this.ix=e}this.ix[this.size++]=e,this.ix[this.size++]=t,this.ix[this.size++]=n}connect(e){this.face(e,e+1,e+2),this.face(e,e+2,e+3)}quad(e,t,n,r,i,a=mt){let o=this.point(e,i,a);this.point(t,i,a),this.point(n,i,a),this.point(r,i,a),this.connect(o)}panel(e,t,n,r,i,a=1,o=1,s=0,c=0){let l=this.point(e,i,[0,0,s,c]);this.point(t,i,[a,0,s,c]),this.point(n,i,[a,o,s,c]),this.point(r,i,[0,o,s,c]),this.connect(l)}tri(e,t,n,r,i=mt){this.face(this.point(e,r,i),this.point(t,r,i),this.point(n,r,i))}box(e,t,n,r,i,a=0,o=mt,s=!1){let c=t*.5,l=r*.5,u=Math.cos(a),d=Math.sin(a),f=this.count;for(let t of[-n*.5,n*.5])for(let[n,r]of[[-c,-l],[c,-l],[c,l],[-c,l]])this.point([e[0]+n*u-r*d,e[1]+t,e[2]+n*d+r*u],i,o);let p=Ae[0]-e[0],m=Ae[1]-e[2],h=p*u+m*d,g=m*u-p*d;for(let e=0;e<4;e++){if(s&&[g+l,c-h,l-g,h+c][e]>28)continue;let t=f+e,n=f+(e+1)%4;this.face(t,t+4,n),this.face(n,t+4,n+4)}(!s||e[1]-n*.5>-1)&&this.connect(f),this.face(f+4,f+7,f+5),this.face(f+5,f+7,f+6)}rod(e,t,n,r,i=5,a=n,o=mt,s=!1){let c=H(z(t,e)),l=H(Me(c,Math.abs(c[1])>.95?[0,0,1]:[0,1,0])),u=Me(c,l),d=this.count;for(let c=0;c<i;c++){let f=(c+.5)*Math.PI*2/i,p=R(B(l,Math.cos(f)),B(u,Math.sin(f)));this.point(R(e,B(p,n)),r,o),this.point(R(t,B(p,a)),r,o);let m=d+2*c,h=d+2*((c+1)%i);this.face(m,h,m+1),this.face(m+1,h,h+1),s&&c>0&&c<i-1&&(this.face(d,h,m),this.face(d+1,m+1,h+1))}}mesh(e,r,i,a=0,o=0,s){let l=s?new n:new t,u=new S(this.data.slice(0,this.count*11),11);l.setAttribute(`position`,new c(u,3,0)),l.setAttribute(`tint`,new c(u,4,3)),l.setAttribute(`detail`,s??new c(u,4,7)),l.setIndex(new le(this.count<65535?new Uint16Array(this.ix.subarray(0,this.size)):this.ix.slice(0,this.size),1));let d=new _e(l,r);return d.name=i,d.layers.set(a),d.renderOrder=o,d.matrixAutoUpdate=!1,e.add(d),d}};function bt(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=L(2618),r=(e,n,r,i,a,o)=>{t.lineWidth=a,t.strokeStyle=o,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(.62*e+.38*r,.38*n+.62*i,r,i),t.stroke()};function i(e){t.fillStyle=`#ebedc8`,t.beginPath(),t.moveTo(256,457);for(let n of[-1,1])t.moveTo(256,457),e?(t.bezierCurveTo(256+n*57,493,256+n*137,439,256+n*232,430),t.quadraticCurveTo(256+n*205,356,256+n*155,289),t.quadraticCurveTo(256+n*150,254,256+n*221,241),t.quadraticCurveTo(256+n*150,193,256+n*95,191),t.quadraticCurveTo(256+n*53,180,256,9)):t.bezierCurveTo(256+n*295,392,256+n*241,176,256,9),t.closePath();t.fill(),t.save(),t.clip();for(let n of[1,-1]){let i=t.createLinearGradient(256,0,256+n*226,0);i.addColorStop(0,`#232d2188`),i.addColorStop(.31,n===1?`#66755561`:`#52603c27`),i.addColorStop(1,`#78835112`),t.fillStyle=i,t.fillRect(256,0,n*247,512);for(let e=0;e<19;e++){let t=454-e*22,i=256+n*(50+Math.sin(e*.19)*192);r(256,t,i,t-114,1.77,`#f6edbb6e`);for(let e=1;e<7;e++){let a=256+(i-256)*e/7;r(a,t-114*e/7,a+n*41,t-114*e/7-14,.88,`#f4e9a957`)}}if(e)for(let[e,t]of[[219,429],[218,239],[145,282]])r(256,453,256+n*e,t,5,`#fafadfbb`)}for(let e=0;e<22e3;e++)t.fillStyle=n()<.56?`#1d311025`:`#fdfcb930`,t.fillRect(n()*512,n()*512,1+n()**5*8,2+n()**5*6);t.restore(),r(256,510,256,20,5,`#fffecc`),r(259,450,259,21,2,`#4a582964`)}i(!0),t.save(),t.translate(512,0),i(!1),t.restore(),t.save(),t.translate(0,512);for(let e=0;e<27;e++){let i=443-e*15.6,a=(.46+.54*Math.sin((e+1)/28*Math.PI))*(1-e/33)*234;for(let o of[-1,1]){t.save(),t.translate(256,i+n()*6),t.scale(o,1),t.rotate(-.32-e*.02);let s=a*(.84+n()*.22);for(let e=0;e<19;e++){let t=s*e/20,i=(1-e/23)*(.7+n()*.5);r(t,0,t+s*.09,-13*i,7*i,`#c9d5a3`),r(t,0,t+s*.09,12*i,6*i,`#acb483`)}r(0,0,s,0,2,`#e6e8ae`),t.restore()}}r(256,510,256,8,5,`#b4ab6d`),t.restore(),t.translate(512,512);for(let e=0;e<66;e++){let e=130+n()*252,r=17+n()**1.23*300,i=(e-256)*.64+n()*154-77,a=2+n()*6,o=t.createLinearGradient(0,r,0,510);o.addColorStop(0,n()<.22?`#fffac0`:`#e8f2cf`),o.addColorStop(.51,`#bec691`),o.addColorStop(1,`#393924`),t.fillStyle=o,t.beginPath(),t.moveTo(e,510),t.quadraticCurveTo(e+i*.18,r+44,e+i,r),t.quadraticCurveTo(e+i*.18+a,r+48,e+a,510),t.fill()}let a=new ce(e);return a.colorSpace=``,a.anisotropy=4,a}var xt=`fn evening(p:vec3f,c:vec4f,k:vec4f,t:f32,strength:f32,era:f32)->vec3f{
  // One wave travels inwards. A stem and the threads attached to it share
  // the weighted delay and stem phase. Fine leaves respond a little later.
  let q=length(p.xz-vec2f(16.,4.));
  let reach=clamp((q-13.)*.086,.06,1.);
  let u=t-.098*(26.-q)-.054*p.z-k.z*.98;
  let long=sin(u*2.32+.28*sin(u*3.61)+k.w*.51);
  let gust=sin(3.78*u+.56*p.x+.57*p.z+k.w);
  let tickle=sin(u*7.41+p.y*3.+k.w*3.);
  let v=(.36+.49*long+.21*gust+.067*tickle)*strength;
  let shift=k.z*reach;
  return p+shift*vec3f(-.65*v+.08*gust,-.31*v-.26*v*v,.98*v+.062*long);
}
`,St=`fn botany(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  leaf:texture_2d<f32>,sl:sampler,awn:texture_2d<f32>,sa:sampler,
  grain:texture_2d<f32>,sg:sampler)->vec4f{
  let dx=dpdx(p);
  let dy=dpdy(p);
  let n=normalize(cross(dx,dy));
  let v=normalize(eye-p);
  let sun=normalize(vec3f(.756,.57,.29));
  let edge=pow(max(0.,1.-abs(dot(n,v))),2.28);
  let front=abs(dot(n,sun));
  let backlight=max(.0,-dot(v,sun));
  let depth=26.-length(p.xz-vec2f(16.,4.));
  let open=1.-smoothstep(.6,9.4,depth);
  let ground=.34+.66*smoothstep(.0,.34,p.y);
  let light=(.49+.26*front+.37*max(n.y,0.)+.37*backlight)*(.28+.72*open)*ground;
  let sampleLeaf=textureSample(leaf,sl,k.xy);
  let sampleAwn=textureSample(awn,sa,k.xy);
  let wood=k.w<-.5;
  let uv=select(vec2f(dot(p.xz,vec2f(1.13,1.91)),p.y*.58),k.xy*vec2f(2.,1.72)+vec2f(.041*sin(p.y*14.+p.z*9.)+.071*p.z,p.z*.17),wood);
  let noise=textureSample(grain,sg,uv);
  let dd=abs(dpdx(k.xy))+abs(dpdy(k.xy));
  var color=c.rgb;
  var glitter=edge*front*.074;
  var irradiance=light;
  if(c.a<.5){
    // Twigs, split bark and roots
    color*=.58+noise.g*.33+noise.r*1.21;
    glitter*=.15;
    if(wood){
      let fine=textureSampleLevel(grain,sg,vec2f(k.x*6.+noise.r*.63,k.y*3.73),
        clamp(log2(max(.5,824.*max(dd.x*6.,dd.y*3.73))),0.,7.)).r;
      let vein=smoothstep(.42,.67,noise.r*.61+fine*.39);
      let ridge=1.-smoothstep(.06,.15,abs(.51-noise.r*.6-fine*.4));
      let scar=1.-smoothstep(.01,.05,abs(.77-fine));
      let lichen=smoothstep(.49,.72,.71*noise.r+.29*noise.b)*(1.-smoothstep(.21,1.2,p.y));
      color*=mix(vec3f(.61,.63,.66),vec3f(1.,1.03,1.07),vein)/(.78+noise.r*.52);
      color+=vec3f(12.,12.,14.)*(.51*ridge+.92*scar);
      color=mix(color,vec3f(52.,64.,42.),.74*lichen);
      glitter+=open*edge*.014*(.33+vein);
    }
  }else if(c.a<1.5){
    let across=abs(k.x-.5)*2.;
    let groove=1.-smoothstep(.0,.164,across);
    let rim=smoothstep(.54,1.,across);
    let tip=smoothstep(.6,1.,k.y);
    color*=.65+.27*noise.r+.56*groove+tip*.51;
    glitter+=open*(.092+backlight*.24)*(.18+front)*(.19*groove+.81*rim+.47*tip)*(.21+.79*k.y);
  }else if(c.a<2.5){
    if(sampleLeaf.a<.235){discard;}
    let copper=smoothstep(.41,.82,.67*noise.r+.45*noise.g+.18*sin(14.*k.w));
    let age=mix(vec3f(.78,.891,.93),vec3f(1.24,.79,.52),copper);
    color*=sampleLeaf.rgb*(.72+.61*sampleLeaf.a)*age*(.72+.53*noise.r);
    let tip=1.-smoothstep(.05,.48,fract(k.y*2.));
    glitter+=backlight*front*tip*(.007+.059*noise.r);
    glitter+=open*(1.-smoothstep(.22,.87,sampleLeaf.a))*(.026+backlight*.159);
  }else if(c.a<3.5){
    if(sampleAwn.a<.082){discard;}
    irradiance=(.34+.28*front+.64*backlight)*(.31+.69*open);
    color*=mix(vec3f(.69,.72,.81),sampleAwn.rgb,.38)*(.79+.43*sampleAwn.a);
    glitter=.159*open*(.38+backlight)*(.39+.61*sampleAwn.r);
  }else{
    irradiance=.38+.73*open;
    glitter+=open*.12*backlight;
  }
  let dye=pow(max(color,vec3f(.0))/255.,vec3f(2.18));
  return vec4f(dye*irradiance+vec3f(.57,.75,1.)*glitter*ground,z);
}
`,Ct=Math.PI*2,X=(e,t,n=0)=>[Math.cos(e)*t,n,Math.sin(e)*t],wt=(e,t,n,r=0)=>R(e,X(t,n,r)),Tt=[0,1,0];function Et(e,t,n,r,i,a=-1){for(let o=0;o<=t;o++){let s=o/t,[c,l,u]=i(s),d=a<0?s:((a>>1)+.996-s*.985)*.5,f=a<0?0:a%2*.5+.004,p=a<0?1:.492,m=e.point(z(c,l),n,[f,d,u,r]);e.point(R(c,l),n,[f+p,d,u,r]),o&&(e.face(m-2,m-1,m),e.face(m,m-1,m+1))}}function Dt(){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=256,e.height=512;let n=L(314159);t.lineCap=`round`;for(let e=0;e<147;e++){let r=16+n()**.88*375,i=e%2==0?1:-1,a=(9+n()**1.51*113)*(1-(r/432)**2),o=54+n()*143,s=128+i*(n()*8+r/438*9),c=Math.min(504,r+o),l=i*a;t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+l*.36,r+.65*(c-r),s+l,c),t.strokeStyle=n()<.17?`#a3968ce6`:n()<.37?`#dce5f0e3`:`#fffbf6e8`,t.lineWidth=.74+n()*2.7,t.stroke(),t.beginPath(),t.moveTo(s,r),t.lineTo(s+l*.11,r+Math.min(26,o*.23)),t.strokeStyle=n()<.4?`#b69f91e5`:`#f3ece7f3`,t.lineWidth=3.5+n()*5,t.stroke()}t.beginPath(),t.moveTo(128,5),t.lineTo(128,445),t.lineWidth=4,t.strokeStyle=`#e9d8c3`,t.stroke();let r=new ce(e);return r.flipY=!1,r.anisotropy=4,r}function Ot(e){let t=bt();t.flipY=!1;let n=[t,Dt(),e].flatMap(q),i=J(`斜光と葉脈`,St,n,xt),a=new Map;function o(e,t,i){for(let o=-11;o<12;o++){let s=U(o+.5);if(Ge(o)||Math.abs(s-t)>Math.max(2.9,1.55*i))continue;let c=je+s/26,l=a.get(o);l||(l=yt(J(`穂の虚像`,pt+St+ft,[...n,gt,r(c)],xt)),a.set(o,l));let u=Math.cos(c),d=Math.sin(c),f=2*(25.9814+16*u+4*d),p=new _e(e.geometry,l);p.matrixAutoUpdate=!1,p.renderOrder=8,p.layers.set(8),p.matrix.set(1-2*u*u,0,-2*u*d,f*u,0,1,0,0,-2*u*d,0,1-2*d*d,f*d,0,0,0,1),p.matrixWorldNeedsUpdate=!0,p.name=`ガラスに重なる穂`,e.parent.add(p)}}return{material:i,reflect:o}}function kt(e,t,n,r,i,a,o,s,c,l=1,u=0){if(l===3&&r>.07){let i=L(1723+Math.floor((t[0]+t[2])*4527)),a=12+Math.floor(10*i());for(let l=0;l<a;l++){let a=l*2.39996+c,u=wt(t,a,r*(.031+.146*i()),-.022),d=n[1]*(.43+.75*i()),f=d*(.11+.8*i()**1.3),p=.15+i()*.72,m=.0014+.0022*i(),h=.73+.74*i(),g=c+i()*.7;Et(e,4,[...B(o,h),1],g,e=>[R(wt(u,a,f*e*e,d*e*(1.62-p*e)),B(n,.27*e*e)),X(a+1.31+e,m*(1-.95*e*e)),s*.69*e*e])}return}let d=H(Me(n,Tt)),f=H(Me(d,n)),p=R(B(d,Math.cos(a)),B(f,Math.sin(a)));Et(e,l===2?7:l===3?2:3,[...o,2],c,e=>{let a=R(R(t,B(n,e)),B(f,i*4*e*(1-e))),o=l===3?.32+.68*Math.min(1,2*e):1;return l===3&&(a[1]-=.018*(1-e)*(1-e)),[a,B(p,r*.5*o),u+s*e*e]},l)}var At=.811,jt=.585,Mt=1/.999946,Nt=.169,Pt=2.05,Ft=e=>3*(e*.3618%1),It=(e,t,n,r,i)=>{let a=e*Nt+n,o=(t-Ft(e))*Pt+r;return[(At*a-jt*o)*Mt,i,(jt*a+At*o)*Mt]};function Lt(e,t){let[n,r]=G(e,t),i=Math.round((n*At+r*jt)/Nt);return He([(i*Nt*At-(r*At-n*jt)*jt)*Mt,(i*Nt*jt+(r*At-n*jt)*At)*Mt])}function Rt(){let e=L(4112),t=[];for(let n=60;n<=252;n++)for(let r=-21;r<=8;r++){let i=It(n,r,Nt/2,Pt/2,0),[a,o]=He([i[0],i[2]]);if(a<Re+.25||a>ze-.25||o<.52||o>9.8)continue;let s=(e,t)=>{let[i,,a]=It(n,r,e,t,0),[o,s]=He([i,a]);return o>Re+.26&&o<ze-.26&&s>.391&&s<9.9-Math.min(3,Math.max(0,o-U(5))*.42)},c=.009,l=2.041;for(;l>c&&(!s(0,c)||!s(.169,c));)c+=.06;for(;l>c&&(!s(0,l)||!s(.169,l));)l-=.06;if(l-c<.52)continue;let u=e(),d=nt([i[0],i[2]]);if(u>(o>7?.1:o>4?.29:.49)*(1-.62*d)&&(n!==190||r!==-11)&&(n!==194||r!==-10))continue;let f=.006+.031*e()**2*N((6-o)/4,.17,1),p=e()<.347,m=p?.036+e()*.11:.161,h=e()<.5;p&&(l-=e()*(l-c)*.48),t.push({i:n,j:r,start:c,end:l,height:f,width:m,sign:h,broken:p})}return t}var zt=Rt();function Bt(e,t,n,r){let i=new Y,a=new Y,o=new Y,s=L(7764),c=L(78044),l=new Map,u=[0,1,0,0],d=[1,0,0,0];for(let{i:e,j:t,start:n,end:r,height:o,width:f,sign:p,broken:m}of zt){let h=m?8:3,g=s()*.007,_=s()*.009,v=Array.from({length:h+1},()=>s()**2*(m?.16:.005)),y=l.get(e)??[];y.push((i,a)=>{let o=(i-.004)/f,s=a-(t-Ft(e))*Pt;if(o<0||o>1||s<n)return!1;let c=Math.min(h-1,Math.floor(o*h)),l=o*h-c;return s<=r-v[c]*(1-l)-v[c+1]*l}),l.set(e,y);let b=(i,a)=>{let s=p?a:1-a,c=.002+g+o*s*s+.004*Math.sin(a*3.1416)+_*(i-.43)**2*4,l=v[Math.round(i*h)]*a;return It(e,t,.004+i*f,n+a*(r-n)-l,c)},x=(e,t)=>i.quad(e,t,[t[0],-.002,t[2]],[e[0],-.002,e[2]],u);for(let e=0;e<4;e++){let t=e*.25,n=(e+1)*.25;for(let r=0;r<h;r++){let a=r/h,o=(r+1)/h;i.quad(b(a,t),b(o,t),b(o,n),b(a,n),d),e||x(b(a,t),b(o,t)),e===3&&x(b(a,n),b(o,n))}x(b(0,t),b(0,n)),x(b(1,t),b(1,n))}if(m){for(let e=0;e<6;e++){let t=Math.floor(c()*h)/h,n=Math.min(1,t+c()*.076),r=b(t,.994),i=b(n,.996),o=.012+.084*c(),s=[r[0]-(.585+(c()-.5)*.12)*o,r[1]+c()*.011,r[2]+At*o];a.tri(r,i,s,[98,85,61,15]),e%2&&a.rod(r,s,.0018,[97,78,62,15],3,2e-4)}let e=b(.5,.97);a.rod([e[0],0,e[2]],[e[0],e[1]+.015,e[2]],.0023,[65,58,49,1],5,.002,[0,0,0,0],!0),a.rod([e[0],e[1]+.014,e[2]],[e[0],e[1]+.017,e[2]],.0055,[80,69,62,1],7,.0055,[0,0,0,0],!0)}}for(let e=-11;e<=11;e++)if(Ge(e))for(let t=0;t<51;t++){let[t,n]=G(U(e+s()),.322+s()**2.1*3.03),r=.012+.088*s()**2,i=s()*6.28,l=(e,r,a)=>[t+Math.cos(i+e)*r,a,n+Math.sin(i+e)*r],u=.0031+r*.123*s()**2,d=.0018+c()*.0023,f=l(0,r,.0029),p=l(2.35,r*.44,.0024),m=l(3.48,r*.54,u),h=[31,53,76,9],g=[101,158,172,10],_=e=>[e[0],e[1]-d,e[2]];if(o.tri(f,p,m,h),r>.027){let e=(e,t)=>a.quad(e,t,_(t),_(e),g);e(f,p),e(p,m),e(m,f),r>.055&&a.rod(f,m,75e-5,[172,185,194,10],3,28e-5)}}return i.mesh(e,t,`浮いた床板と木口`,9,-41),o.mesh(e,r,`薄いガラス片`,9,6),a.mesh(e,n,`板の鋲と零れた破片`,2,-31),(e,t)=>{let n=e*At+t*jt,r=t*At-e*jt,i=Math.floor(n/Nt);return l.get(i)?.some(e=>e(n-i*.169,r))??!1}}var Vt=[[4.49,3.43,.83,4,89],[4.69,3.02,1.13,5,115],[5.27,3.23,1.29,7,123],[5.9,2.84,1.37,8,136],[6.21,3.53,1.18,6,88],[5.46,3.86,.99,4,94],[4.43,3.92,.62,3,87],[5.67,3.51,1.1,6,120],[5.1,3.85,.82,2,86],[.19,1.63,1,4,84],[.51,1.72,.86,4,76],[.1,2.21,.74,2,58],[11.3,1.35,1.29,8,95],[11.62,1.84,1.1,6,89],[10.89,1.73,.84,5,79],[12.1,.69,.89,4,62],[7.32,1.17,.56,2,48],[15.76,.73,.91,4,57],[16.45,1.02,1.2,5,83],[17.03,1.22,.82,4,68],[24.39,.87,1.1,6,89],[24.8,1.35,1.31,7,86],[25.3,1.26,.77,3,63],[-1.16,1.35,.73,4,61],[-2.28,1.29,.96,4,76],[-7.35,.7,.91,4,64],[-8.2,1.05,.74,4,51],[13.42,5.79,.58,3,46],[-8.85,8.76,.59,2,42]];function Ht(e,{material:t,reflect:n}){for(let[r,[i,a,o,s,c]]of Vt.entries()){let l=L(2127340+r*389),u=new Y;function d(e,t,n,r,i,a,o,s){let c=X(t,1),d=X(t+Math.PI*.5,1),f=(l()-.5)*2.5,p=(l()-.5)*4,m=l()<.23,h=.49+.88*l(),g=m?[89,75,54]:l()<.5?[49,65,53]:[63,77,53],_=(l()-.42)*.45,v=n*(l()*.6+.12);Et(u,7,[...B(g,h),1],o,t=>{let o=r*(.14*t+.86*t*t),l=n*t*(2-t)-v*t*t*t,u=R(R(R(e,B(c,o)),B(d,_*o*t)),[-.073*n*t*t,l,.116*n*t*t]),m=f+t*p;return[u,B(R(B(d,Math.cos(m)),B(c,Math.sin(m))),i*(1-t**1.45)*.5),s+a*t*t]})}for(let e=0;e<c;e++){let e=l()*Ct,t=o*(.34+l()*.56),n=o*(.063+l()**1.38*.54);d(wt(K(i,a,-.007),e,.152*l()),e,t,n,.0065+l()*.012,t*(.056+l()*.142),l()*3,0)}for(let e=0;e<s;e++){let t=Ct*(e+l()*.68)/s,n=l()*2.5,r=wt(K(i,a,-.003),t,.12*l()),c=R(X(t,(.036+l()*.359)*o),[-.087*o,0,.182*o]),f=o*(.65+l()*.224),p=e=>R(r,R([0,f*e,0],B(c,e*e))),m=e=>.174*f*e*e,h=X(t+1.23,1);for(let e=0;e<2;e++)Et(u,8,[86,89,74,1],n,n=>[p(n),B(e===0?h:X(t-.34,1),.0032-.0019*n),m(n)]);for(let e=0;e<4;e++){let r=.18+.175*e;d(p(r),t+e*2.47,o*(.493-.086*e),(.13+.23*l())*o,.012-.0014*e,o*.115,n,m(r))}let g=l()*.146+.232*N(o,.6,1.3),_=1.55+(l()-.5)*1.97,v=p(1),y=H(R(X(_,1),B(c,.89))),b=.87+l()*.57,x=e=>R(v,R(B(y,g*(.35*e+.59*e*e)),[0,g*(b*e-.458*e*e),0])),S=e=>m(1)+g*e*.21;Et(u,6,[162,164,159,4],n,e=>[x(e),B(h,.00156*(1-e)),S(e)]);let C=H(Me(Tt,y)),w=H(Me(C,z(x(.8),v))),T=.59+.51*l();for(let e=0;e<17;e++){let t=e/19+l()*.035,r=e*2.4+l()*.4,i=R(B(C,Math.cos(r)),B(w,Math.sin(r))),a=(.37+.32*l())*(1-t*.7),o=g*(.051+l()*.137)*(1-t*.81),s=B([190,201,224],T*(.78+l()*.51)),c=(.025+l()*.032)*(1-t*.41),d=l()*.9;Et(u,4,[...s,3],n,e=>{let n=t+e*a;return[R(x(n),B(i,o*(1.64*e-.64*e*e))),B(H(R(i,B(C,d))),c*.5),S(n)]})}}n(u.mesh(e,t,`薄の株 `+r,2,-25),i,a)}}var Ut=[[.47,2.29,.31,.41],[.79,2.23,.21,.32],[.6,2.59,.25,.37],[.26,2.89,.15,.24],[2.03,.54,.13,.14],[4.07,.51,.18,.21],[4.35,3.26,.23,.31],[4.49,3.69,.28,.21],[6.73,.79,.27,.4],[7.63,.47,.28,.41],[7.82,.92,.27,.31],[7.98,1.13,.19,.29],[8.4,.63,.18,.21],[10.33,.51,.16,.24],[11.81,1.01,.34,.53],[10.87,2.07,.26,.38],[12.42,.81,.31,.41],[13.19,.62,.23,.29],[13.82,5.77,.34,.39],[15.79,1.4,.33,.37],[17.37,.88,.32,.44],[18.22,.47,.17,.19],[21.53,.72,.28,.36],[24.83,1.61,.43,.55],[25.48,.62,.36,.48],[26.53,5.44,.39,.31],[-2.32,1.64,.24,.43],[-1.67,.67,.32,.37],[-7.72,.66,.33,.52],[-9.8,2.1,.28,.45],[-8.59,9.07,.23,.22],[W-2.1,11.55,.14,.16],[W-2.39,10.31,.23,.27],[W+3.63,10.35,.23,.22],[.66,10.38,.18,.21]],Wt=[[2.37,.96,.091,.122],[2.31,1.55,.061,.128],[3.56,.81,.097,.16],[3.83,1.74,.067,.135],[4.58,1.05,.074,.14],[5.01,2.62,.145,.16],[5.77,2.19,.073,.096],[6.11,1.82,.119,.135],[8.45,2.2,.082,.107],[9.52,1.88,.097,.132],[10.17,2.33,.069,.11],[10.55,1.58,.127,.166],[12.76,1.39,.127,.16],[14.46,2.3,.077,.122],[18.64,2.81,.08,.127],[21.4,2.76,.085,.131],[22.34,1.64,.083,.137],[23.57,1.46,.159,.263],[-2.54,2.14,.064,.113],[-4.54,1.8,.13,.088],[-6.7,1.49,.071,.148],[-7.81,1.77,.09,.116],[-10.01,2.51,.093,.153],[-1.35,5.32,.086,.122]].map(([e,t,n,r])=>[...Lt(e,t),n,r]),Gt=[...Ut,...Wt,...qe.map(([e,t])=>[e,t,.36,0]),...Vt.map(([e,t,n])=>[e,t,n*.33,0])];function Kt(){let e=document.createElement(`canvas`);e.width=1024,e.height=1792;let t=e.getContext(`2d`),n=L(13234);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.scale(e.width/22,e.height/38),t.translate(-22,15);function r(e,n,r,i,a=0,o=!1){t.save(),t.translate(e[0],e[2]),t.rotate(a),t.scale(n,r);let s=t.createRadialGradient(0,0,0,0,0,1),c=o?`0,150,255`:`255,218,0`;for(let[e,t]of[[0,1],[.37,.88],[.83,.16],[1,0]])s.addColorStop(e,`rgba(`+c+`,`+i*t+`)`);t.fillStyle=s,t.fillRect(-1,-1,2,2),t.restore()}t.globalCompositeOperation=`lighten`;for(let[e,t,i]of Gt){let a=K(e,t,0);r(a,2*i,2*i,.93);for(let a=0;a<13;a++){let o=a*2.4,s=i*n()*1.65;r(K(e+Math.sin(o)*s,t+Math.cos(o)*s,0),i*.85,i*.6,.24+n()*.65,o)}r(a,i*.84,i*.92,1,0,!0),r(K(e-.13,t+i,0),i*2.65,i*.66,.68,je+e/26+.28,!0)}for(let{i:e,j:t,start:n,end:i,height:a,width:o,sign:s}of zt){let c=o*.54+.056,l=Math.ceil((i-n)/.105);for(let u=0;u<l;u++){let d=(u+.5)/l,f=s?d:1-d;r(It(e,t,o*.5-.031,n+(i-n)*d,0),c,.154,(.37+a*7)*(.64+.36*f),.625,!0)}}for(let e of Ue)r(K(e,.38,0),.81,.44,1,je+e/26,!0);for(let e=-11;e<12;e++){let t=U(e);r(K(t,.31,0),.41,.29,.54);for(let e=0;e<20;e++){let e=t+1.68*n();r(K(e,.319+.063*n(),0),.06+n()*.21,.046+n()*.41,.31+n()*.6,je+e/26)}}let i=new ce(e);return i.flipY=!1,i.anisotropy=4,i}var qt=[52,48,43,0],Jt=[37,37,34,0];function Yt(e,t){let n=L(92714),r=new Map;function i(e,t=0){let n=Math.floor((e+.3)/2.41)+(t>2.14?40:0)+(t>6?40:0);return r.has(n)||r.set(n,new Y),r.get(n)}function a(){return B(n()<.19?[86,78,42]:n()<.73?[57,76,46]:[44,63,53],.63+n()*.79)}function o(e,t,r,i,a){let o=e.point(R(t,[0,i,0]),a),s=r>.08?13:6;for(let c=0;c<s;c++){let l=Ct*c/s;e.point(wt(t,l,r*(.48+n()*.4),i*(.58+.39*n())),a),e.point(wt(t,l,r*(.97+n()*.26),-.035),a);let u=o+1+c*2,d=o+1+(c+1)%s*2;e.face(o,u,d),e.face(u,u+1,d),e.face(d,u+1,d+1)}}function s(e,t,r,i){let o=i?14:5,s=n()*Ct;for(let c=0;c<o;c++){let o=s+c*2.399,l=r*(.57+.62*n()),u=l*((i?.37:.54)+.46*n());kt(e,t,X(o,l*(.57+n()*.43),u),l*(i?.41:.55),l*(.14+.32*n()),(n()-.5)*1.38,a(),l*.12,n()*4,i?2:1)}}function c(e,t,r,i,a){let o=t;for(let t=0;t<9;t++){r+=(n()-.5)*1.17;let s=wt(o,r,i/9);s[1]=Math.max(.002,o[1]*.48)+.008*n(),e.rod(o,s,a*(1-t*.104),qt,5,a*(.91-t*.104)),n()<.46&&e.rod(s,wt([s[0],0,s[2]],r+1.15,.141),a*.41,qt,4,.001),o=s}}for(let[e,t,r,l]of Gt){let u=i(e,t),d=K(e,t,.003);if(r<.16){let e=.625+Math.PI/2,t=r*(1+n()*1.6),i=[57,64,39,0];for(let a=0;a<31;a++){let c=wt(wt(d,e,t*(n()-.5)*2.6),.625,(n()-.5)*r*.9),l=.009+n()**2*.041;o(u,c,l,.003+l*.41,a%4?i:Jt),a<4&&s(u,R(c,[0,l*.36,0]),.024+n()**2*.089,!1)}if(r>.09)s(u,R(d,[0,.009,0]),l,!0);else for(let t=0;t<7;t++){let r=wt(d,e,(t-3)*.034,.014),i=n()*.082;kt(u,r,X(n()*Ct,.054+i*.45,i),.012+.013*n(),i*.48,n(),a(),.017,1.2,3)}c(u,R(d,[0,.017,0]),e,.194,.007)}else{o(u,d,r*.93,.13*r,Jt);for(let e=0;e<21;e++){let t=n()*Ct,i=wt(d,t,r*(.5+1.33*n())),l=.007+n()**3*.046;o(u,i,l,l*(.32+.53*n()),n()<.73?Jt:qt),e<5&&s(u,i,.057+n()*.094,!1),e<4&&kt(u,i,X(t,.037,.11+.19*n()),.19,.023,n()*.22,a(),.048,n()*3,3),e<3&&c(u,R(d,[0,r*.14,0]),t,r*(1.38+n()*.79),.009+n()*.011)}l>0&&s(u,R(d,[0,.135*r,0]),l,!0)}}n=L(9631);for(let e=-11;e<=11;e++){let t=U(e),r=i(t);for(let e=0;e<39;e++){let i=t+1.68*n(),c=K(i,.238+n()*.31,.001);e<11&&(kt(r,c,X(je+t/26,.047,.032+.117*n()),.14,.019,n()*.32,a(),.019,n()*3,3),e%3==0&&s(r,c,.057+n()*.079,!1)),e<9&&o(r,c,.008+n()*.056,.008+.019*n(),Jt),kt(r,K(i,.28+n()**2*3.26,.0015),X(n()*Ct,.041+n()*.079,.005),.039,.006,.061,n()<.66?[85,68,47]:a(),.001,1,1)}}function l(e,t,n,r){let i=r===2?13:r===1?8:5,a=t.length-1,o=H(z(t[1],t[0])),s=Math.abs(o[1])>.84?[1,0,0]:[0,1,0],c=t[0][0]*7.24+t[0][2]*3.36+n*70,l=[53,49,44,0],u=-1,d=0;function f(t,r,o,d,f){let p=H(Me(r,s)),m=Me(p,r);s=m;let h=e.count,g=n*(1-.78*o/a)*d;for(let n=0;n<=i;n++){let r=n/i,a=r*Ct+.223*f+c,o=1+.063*Math.sin(a*3+c+f*5)+.039*Math.sin(a*5-f*3),s=R(B(m,Math.cos(a)),B(p,Math.sin(a))),d=e.point(R(t,B(s,g*o)),l,[r,f,0,-1]);n&&u>=0&&(e.face(u+n-1,u+n,d),e.face(u+n-1,d,d-1))}u=h}let p=t.map((e,n)=>H(z(t[n===a?a:n+1],n===0?e:t[n-1])));for(let e=0;e<=a;e++){if(e>0){let n=t[e-1],i=t[e],a=Math.hypot(...z(i,n));if(r)for(let t of[.168,.61,.92]){let r=V(n,i,t),o=t===.168&&e===1?1.06:t===.61?.957:.99;f(r,H(V(p[e-1],p[e],t)),e-1+t,o,d+t*a)}d+=a}let n=e===0?r===2?1.54:1.21:e===a?.86:e<2?1.012:1.15;f(t[e],p[e],e,n,d)}for(let t=1;t<i-1;t++)e.face(u,u+t,u+t+1)}let u=L(2051);function d(e,t,n,r){let i=[t],a=t;for(let t=1;t<=4;t++){let o=n+.72*(u()-.5),s=wt(a,o,r*(.64+.73*u()),r*(t*.27+.42*u()));if(t>1&&u()>.3){let n=wt(s,o+2.3,r*.84,r*.67);e.rod(s,n,.0023,qt,5,8e-4),u()>.37&&kt(e,n,X(o+1.97,r*1.38,r*.93),r*.94,r*.53,-.37,[61,72,36],r*.47,t*.49,1)}i.push(s),a=s}l(e,i,r*.133,0);for(let t=0;t<3;t++){let i=X(n+t*2.4,r*1.41,r*(.15+u()*1.28));kt(e,a,i,r*.84,r*.57,u()-.5,t===2?[94,81,35]:[49,64,43],r*.5,t*.59,1)}}function f(e,t,r,i,o){let s=[t],c=t,p=r,m=o>0?5:4,h=Math.hypot(...r);for(let t=0;t<m;t++){p=R(p,X(n()*Ct,h*.24,h*.079));let r=R(c,B(H(p),h/m));if(s.push(r),o>0&&(t>=2||t===1&&o===1)){let t=Ct*n();f(e,r,B(H(R(B(H(p),.162),X(t,.23+n()*.34,.155+n()*.38))),h*(.21+.35*n())),i*(.29+.17*n()),o-1)}if(o===0&&t>=1&&n()>.13)for(let i=0;i<6;i++){let i=n()*Ct,o=.052+.056*n();kt(e,r,R(X(i,o,(n()-.27)*o),B(H(p),o*.28)),o*.511,.017+n()*.035,1.79*(n()-.5),a(),.047+n()*.046,t*.31+i,1)}c=r}l(e,s,i,o),o===2&&i>.025&&(d(e,s[1],u()*Ct,i*.82),i>.04&&d(e,s[2],2.81+u()*1.92,i*1.33))}n=L(531);for(let[e,[t,r]]of qe.entries()){let a=i(t),o=K(t,r,-.009),s=[1.69,1.42,2.11,1.24][e];for(let e=0;e<9;e++)c(a,R(o,[0,.091,0]),e*.714,.4+n()*.67,.037);f(a,o,[-.14,s,.75],.047,2),f(a,R(o,[0,.017,0]),[-.18,s*.72,-.36],.026,2),f(a,R(o,[0,.016,0]),[.16,s*.54,.82],.024,2)}function p(e,t,r,i,o=0){let s=t(0),c=n()*3;for(let l=1;l<=r;l++){let u=t(l/r),d=i*(1-.79*l/r);if(o===0)e.rod(s,u,d,qt,4,d*.91);else for(let t of[0,1.57])Et(e,1,qt,c,e=>[V(s,u,e),X(t,d),o*((l+e-1)/r)**1.8]);if(n()<.92)for(let t=0;t<(o?2:3);t++){let i=(.064+n()*.107)*(o?.75:1);kt(e,u,X(n()*3.2+1.69+t*2.41,i,i*(n()-.74)),.72*i,i*.2,(n()-.5)*2.34,a(),.044,c,n()<.6?0:1,o*(l/r)**1.8)}s=u}}n=L(712);for(let e of Ue){let t=i(e);for(let r of[-1,1]){let i=r===1?4.24:2.05+n()*1.78,a=n()*3;p(t,t=>K(e+r*.143+.071*Math.sin(t*i*4.6+a)+.029*Math.sin(51*t+a)+.01*Math.sin(119*t+a),.615+.026*Math.sin(t*19),.027+t*i),Math.ceil(i*11),.018),c(t,K(e+r*.151,.604,.087),2.83,.84,.046)}}for(let[e,t]of[[5.61,10],[7.1,21],[12.1,12],[16.87,7],[-2.39,9],[-7.89,6],[22.1,8],[25.4,12]]){let r=i(e),a=t=>K(e-1.61+3.22*t,.336+.212*Math.cos(7*t),4.107+.034*Math.cos(7*t));p(r,a,47,.02);for(let e=0;e<t;e++){let e=a(n()),t=.128+1.38*n()**1.76;p(r,n=>R(e,[-.037*n+.037*Math.sin(n*8),-n*t,.064*Math.sin(6*n)+.108*n]),Math.ceil(t*16),.0057,.11)}p(r,t=>K(e+.022*Math.sin(23*t),.171+.035*Math.cos(t*17),t*(.81+n()*.031)),15,.009)}for(let[n,i]of r)i.mesh(e,t,`根と葉 `+n,2,-24)}var Xt=.3774,Zt=(e,t,n=0)=>{let r=Math.cos(Xt),i=Math.sin(Xt);return[Pe[0]+r*e-i*n,t-250,Pe[1]+i*e+r*n]},Qt=[[.109,.119,.145,0],[1.04,1.24,1.49,2],[.72,.81,.96,2],[.063,.064,.079,0],[.29,.27,.24,0]];function $t(e){let t=new DataView(e),n=()=>{throw Error(`橋の立体データを読み込めません`)};(e.byteLength<12||t.getUint32(0)!==0x52423031)&&n();let r=t.getUint32(4,!0),i=t.getUint32(8,!0);(r>65535||r<3||i%3||i<3||i*2+8*r+12!==e.byteLength)&&n();let a=new Y,o=12;for(let e=0;e<r;e++,o+=8){let e=t.getUint16(o+6,!0);e>=Qt.length&&n();let r=t.getInt16(o+4,!0)/100;a.point([Pe[0]+t.getInt16(o,!0)/16,(r<3.11?-2.1:r)-250,Pe[1]+t.getInt16(o+2,!0)/16],Qt[e],[e,0,0,0])}for(;o<e.byteLength;o+=6){let e=t.getUint16(o,!0),i=t.getUint16(o+2,!0),s=t.getUint16(o+4,!0);(e>=r||i>=r||s>=r)&&n(),a.face(e,i,s)}return a}var en=[[59.9,-11.2],[71.6,-11.3],[83.5,-11.4],[96.3,-11.5],[109.5,-11.6],[123.4,-11.7],[121.7,-12],[114.1,-12.1],[107.5,-12.2],[101,-12.3],[95.4,-12.4],[90.2,-12.5],[85.5,-12.6],[81.3,-12.7],[78,-12.8],[75.2,-12.9],[72.8,-13],[71.4,-13.1],[70.2,-13.2],[69.9,-13.3],[69.7,-13.4],[70.2,-13.5],[71.2,-13.6],[72.9,-13.7],[75.4,-13.8],[78,-13.9],[81.5,-14.1],[85.6,-14.2],[90,-14.3],[95.5,-14.4],[101.2,-14.5],[107.1,-14.6],[114.1,-14.7],[121.4,-15.3],[123.7,-14.9],[110.8,-15],[97.9,-15.1],[85.5,-15.2],[73.3,-15.3],[61.1,-15.4]],tn=[[-686,-405,35],[-637,-279,41],[-590,-154,46],[-551,-72,51],[-501,-29,54],[-450,-10,55],[-400,-9,56],[-350,-9,56],[-300,-9,58],[-250,-9,60],[-200,-9.3,62],[-150,-9.6,64],[-100,-9.9,65.6],[-50,-10.1,66.5],[0,-10.4,67.2],[50,-10.7,67],[100,-10.9,66.4],[150,-11.2,65.1],[200,-11.5,63.1],[250,-11.8,61.3],[300,-11.7,59.4],[350,-12.1,57.5],[400,-11.1,55.7],[450,-11.4,53.9],[500,-15.1,52.1],[550,-24.6,50.4],[600,-43,48.6],[650,-70.4,47.2],[700,-110.2,43.9],[750,-155.5,41.9],[800,-201.2,39.3],[850,-251.7,38.3],[900,-298.7,38.8],[950,-344.9,39],[1e3,-378.8,39.2],[1050,-409.9,38.4],[1100,-435.1,36.6],[1150,-454.1,35.9],[1200,-466.9,35.6],[1250,-473.8,35.2]],nn=[[[4812.88,26.97,3112.125],[4826.755,26.6,3101.1875]],[[4827.38,19.67,3101.4375],[4839.88,19.76,3087.9375]]];function rn(){let e=new Y,t=Qt[3],n=[3,0,0,0],r=(r,i,a,o)=>e.quad(r,i,a,o,t,n);for(let[e,t]of nn){let n=Math.hypot(t[0]-e[0],t[2]-e[2]),i=(t[0]-e[0])/n,a=(t[2]-e[2])/n;function o(n,o,s,c,l){function u(n,r,o){let s=r>0?t:e;return[s[0]+r*l*i-o*a,(n===null?-2.14:s[1]+n)-250,s[2]+r*l*a+o*i]}function d(e){return[u(e,-1,s),u(e,1,s),u(e,1,c),u(e,-1,c)]}let f=d(n),p=d(o);r(...f),r(...p);for(let e=0;e<4;e++){let t=(e+1)%4;r(f[e],f[t],p[t],p[e])}}o(.16,-1.4,-1.96,1.1,-.36),o(-1.39,-3.2,-2.64,1.26,.19),o(-3.18,null,-1.82,1.64,-1.32),o(-1.74,null,1.5,5.21,-.59)}return e.box([4829.31,-250.27,3102.13],42,4.18,15.9,t,-.724,n),e.box([4841.73,-250.38,3099.41],23,3.12,21.66,t,-.724,n),e}var an={x0:-16560,z0:-2e3,unit:96,width:576,rows:[[0,374,380,388,391,407,413,576],[0,373,380,388,391,407,413,576],[0,372,381,387,391,401,405,407,415,576],[0,364,365,371,381,387,391,401,418,576],[0,363,366,370,382,386,390,401,420,576],[0,364,367,369,382,385,389,405,420,576],[0,365,383,385,389,408,420,576],[0,363,372,377,383,384,389,408,418,576],[0,362,369,378,397,408,413,576],[0,361,365,378,406,408,414,576],[0,378,414,576],[0,375,414,576],[0,372,414,576],[0,366,367,368,414,576],[0,361,414,576],[0,360,414,425,430,576],[0,359,415,418,430,576],[0,357,430,576],[0,356,409,410,430,576],[0,355,430,576],[0,354,420,423,431,576],[0,353,415,424,431,576],[0,352,415,576],[0,352,415,435,438,576],[0,207,209,352,416,433,441,576],[0,206,210,351,410,411,416,432,442,576],[0,206,211,228,231,351,416,425,443,576],[0,205,208,210,211,226,231,352,416,418,444,576],[0,205,208,225,231,353,445,576],[0,204,209,224,232,354,446,576],[0,204,209,212,213,223,231,355,447,576],[0,202,209,211,213,221,230,357,447,576],[0,202,212,220,228,233,234,358,448,576],[0,202,211,218,227,233,235,359,449,576],[0,202,211,217,225,234,236,360,451,576],[0,201,212,216,224,234,237,362,452,576],[0,201,213,215,223,234,237,363,453,576],[0,201,222,232,234,235,237,364,454,576],[0,201,221,231,237,245,248,365,455,576],[0,202,219,229,231,232,233,234,237,245,247,367,455,576],[0,202,218,228,231,235,236,245,247,266,272,368,456,576],[0,202,217,226,228,229,230,245,247,259,263,264,272,278,286,369,457,576],[0,202,217,225,229,245,247,259,261,264,272,278,289,370,458,576],[0,202,218,223,225,226,227,245,247,251,260,263,267,268,271,278,290,371,459,576],[0,202,219,222,225,245,259,263,267,270,271,278,287,289,292,370,460,576],[0,202,222,223,224,246,252,253,259,270,271,278,286,291,295,304,305,368,461,576],[0,196,199,202,221,222,224,246,259,270,271,278,291,294,308,367,462,576],[0,196,200,202,219,246,259,263,271,277,294,295,310,365,463,576],[0,196,220,242,259,263,271,277,297,301,310,364,463,576],[0,195,216,218,220,241,259,263,271,277,301,303,309,362,465,576],[0,195,216,219,221,241,248,249,254,255,259,263,271,277,294,295,302,303,309,361,466,576],[0,195,207,209,212,214,217,219,222,241,264,277,302,303,308,359,467,576],[0,194,197,201,207,208,212,214,217,220,222,241,259,271,308,358,468,576],[0,194,196,201,218,221,223,240,259,262,308,338,339,356,469,576],[0,194,196,201,210,211,218,221,224,240,270,274,276,277,308,333,334,337,340,355,470,576],[0,194,196,201,209,210,216,222,224,240,264,277,308,332,334,336,339,353,470,576],[0,194,196,201,215,223,226,231,232,240,264,277,308,331,338,352,470,576],[0,194,196,201,208,209,214,223,226,230,233,240,264,277,308,332,338,350,473,576],[0,194,196,201,207,208,212,224,227,228,233,241,264,277,308,334,339,349,474,576],[0,194,196,201,211,225,229,230,234,241,264,277,308,335,340,347,474,576],[0,193,196,201,209,225,227,231,235,241,264,277,308,336,341,346,476,576],[0,192,195,201,209,224,226,231,235,241,264,277,309,326,327,337,342,344,477,576],[0,194,195,201,209,222,226,232,236,240,264,276,312,325,328,339,478,576],[0,194,195,201,209,222,227,233,237,239,265,276,316,324,328,340,478,576],[0,194,195,201,209,222,227,233,237,239,265,276,319,323,328,339,478,576],[0,194,195,201,209,223,228,234,265,276,329,339,481,576],[0,194,195,201,210,224,229,235,265,276,329,338,482,576],[0,194,195,201,210,224,229,235,265,267,270,276,329,337,483,576],[0,194,195,201,211,212,215,225,230,236,269,276,329,335,483,576],[0,193,214,226,231,237,268,276,330,334,484,576],[0,193,195,198,199,200,215,226,231,237,269,276,330,333,485,576],[0,193,195,201,215,227,232,236,270,276,486,576],[0,193,195,202,216,228,233,236,270,276,487,576],[0,193,195,203,213,214,217,228,233,235,271,276,488,576],[0,193,195,204,217,229,234,235,272,275,489,576],[0,193,195,204,218,230,272,274,490,505,506,576],[0,193,194,204,219,230,248,251,491,504,508,576],[0,193,194,204,219,231,246,252,493,503,509,576],[0,193,194,205,220,232,245,254,494,502,509,576],[0,193,194,205,221,232,243,256,495,502,510,576],[0,193,194,205,221,232,242,257,495,503,511,576],[0,193,194,205,222,231,240,256,496,504,512,576],[0,193,194,206,223,230,239,254,258,259,497,505,513,576],[0,193,194,207,223,230,237,253,256,259,498,505,514,520,521,576],[0,192,194,207,224,229,237,251,255,260,499,506,514,519,521,576],[0,192,194,208,225,229,236,250,253,260,500,507,515,518,522,576],[0,191,193,208,225,228,235,248,252,261,500,508,521,576],[0,191,192,209,226,227,235,247,250,261,501,509,520,576],[0,190,192,210,235,245,249,262,502,510,519,527,529,576],[0,190,191,210,234,244,247,262,503,509,518,526,529,576],[0,190,191,211,233,242,246,263,504,509,519,527,530,576],[0,190,191,211,232,241,245,263,505,508,519,528,530,576],[0,190,191,212,232,239,245,264,505,508,519,527,530,576],[0,190,191,213,231,238,241,243,246,264,506,507,514,515,516,527,529,576],[0,189,191,213,231,236,240,244,246,265,513,526,529,536,539,576],[0,189,191,214,230,235,238,265,512,525,529,535,539,576],[0,189,191,214,230,233,237,266,512,525,528,535,539,576],[0,189,191,215,231,232,235,266,520,524,528,536,538,576],[0,189,191,215,234,267,528,532,538,576],[0,189,191,216,234,268,529,530,536,537,539,576],[0,189,192,216,235,268,536,538,539,576],[0,189,192,217,236,269,534,576],[0,189,192,217,238,269,533,576],[0,190,192,216,239,270,532,576],[0,190,192,215,241,268,505,509,515,517,533,576],[0,191,192,214,242,267,505,525,533,576],[0,191,193,215,243,265,505,525,533,576],[0,191,193,217,218,220,223,224,245,264,505,525,533,576],[0,192,193,222,246,262,506,525,533,576],[0,192,194,223,247,261,506,526,534,576],[0,192,194,224,248,259,506,526,534,576],[0,193,194,225,249,258,506,526,534,576],[0,193,195,208,209,226,250,256,506,527,534,576],[0,194,195,207,211,227,250,255,507,527,534,576],[0,194,195,206,210,226,251,253,507,527,534,576],[0,194,196,206,208,226,507,527,535,576],[0,194,197,204,208,225,507,527,535,576],[0,193,507,530,535,576],[0,192,508,531,535,576],[0,195,508,532,535,576],[0,196,199,214,508,532,535,576],[0,196,199,214,508,532,535,576],[0,197,199,213,508,532,536,576],[0,197,199,212,509,576],[0,197,199,211,509,533,534,576],[0,198,199,211,220,227,509,520,536,576],[0,198,200,210,212,226,548,576],[0,196,201,209,211,227,548,576],[0,192,202,209,211,228,544,576],[0,192,204,208,210,228,520,576],[0,193,206,207,209,229,516,576],[0,194,209,229,514,576],[0,194,199,201,208,230,514,576],[0,195,198,203,207,231,514,576],[0,196,197,203,206,231,514,576],[0,204,206,232,500,501,514,576],[0,232,516,576],[0,233,519,576],[0,233,521,576],[0,234,523,576],[0,235,526,576],[0,235,528,576],[0,236,531,576],[0,236,515,522,532,576],[0,237,513,524,534,576],[0,237,512,528,536,576],[0,238,511,529,537,576],[0,239,492,493,512,531,537,576],[0,239,496,498,511,534,537,576],[0,240,495,499,509,534,536,576],[0,240,494,500,510,576],[0,241,493,501,510,513,515,576],[0,242,492,502,510,512,516,576],[0,243,491,503,517,576],[0,244,490,504,516,576],[0,244,484,485,490,505,514,576],[0,245,259,262,485,486,489,506,513,576],[0,246,258,263,484,507,514,576],[0,246,257,264,484,508,515,520,521,576],[0,247,256,263,483,509,517,519,521,576],[0,248,255,262,482,511,522,576],[0,248,254,261,482,511,523,576],[0,221,223,247,253,260,481,514,522,576],[0,219,223,244,252,259,480,515,521,576],[0,219,224,242,251,258,480,517,520,576],[0,218,225,226,227,241,250,257,479,576],[0,217,228,239,249,256,480,576],[0,216,230,237,249,255,481,576],[0,194,195,216,233,236,248,254,483,576],[0,193,196,216,247,253,483,576],[0,193,195,196,197,217,246,253,484,576],[0,197,202,219,247,252,474,477,485,576],[0,198,203,220,248,251,474,478,484,576],[0,198,203,221,249,250,473,479,484,576],[0,197,204,223,472,481,483,576],[0,196,204,224,472,576],[0,195,198,201,205,225,471,576],[0,195,197,201,205,227,470,576],[0,195,196,202,206,228,470,576],[0,193,194,202,206,208,210,228,469,576],[0,192,194,203,209,229,468,576],[0,191,194,203,208,229,468,576],[0,186,187,190,192,204,208,229,467,576],[0,189,191,204,208,232,466,576],[0,188,191,204,208,235,465,576],[0,187,191,205,209,235,465,576],[0,186,191,205,209,234,464,576],[0,184,191,206,210,234,464,576],[0,174,175,182,186,189,192,206,210,214,215,233,465,576],[0,174,175,181,184,189,192,207,211,213,215,232,466,576],[0,174,175,181,182,189,192,207,211,212,214,231,468,576],[0,174,176,190,193,207,214,220,221,232,239,240,469,576],[0,174,176,190,193,206,214,219,223,234,460,461,471,576],[0,173,176,190,193,204,215,218,224,233,459,461,471,576],[0,173,176,191,193,201,216,217,226,232,458,463,470,576],[0,173,176,191,194,199,217,218,228,232,458,465,470,576],[0,174,176,191,229,231,457,466,469,576],[0,174,176,191,456,467,468,576],[0,174,176,191,235,236,456,576],[0,160,163,174,176,189,205,213,455,576],[0,158,161,174,176,187,202,218,454,576],[0,156,159,174,176,184,199,201,202,218,454,576],[0,156,158,174,176,183,197,217,453,576],[0,156,158,174,176,181,196,217,452,576],[0,157,159,174,176,179,194,218,452,576],[0,158,160,174,192,218,453,576],[0,158,160,174,191,219,454,576],[0,159,161,174,189,218,456,576],[0,159,161,171,187,216,457,576],[0,160,162,170,185,214,459,576],[0,160,162,168,183,212,448,449,455,456,460,576],[0,161,163,166,181,211,448,451,462,576],[0,161,163,165,177,178,180,199,201,209,447,454,462,576],[0,162,175,179,180,198,201,207,446,456,461,576],[0,160,173,179,180,199,202,205,445,457,460,576],[0,134,135,137,139,158,172,180,181,199,216,217,271,273,445,458,459,576],[0,134,135,136,139,157,170,180,181,200,271,273,444,576],[0,133,135,136,139,142,143,155,168,181,182,199,443,576],[0,134,143,153,166,181,182,198,443,576],[0,134,136,137,141,152,163,181,183,196,442,444,445,576],[0,135,140,150,161,179,185,194,441,445,446,576],[0,135,140,147,160,178,186,192,441,576],[0,135,141,146,159,179,187,190,203,204,440,576],[0,136,141,144,156,180,439,576],[0,137,141,142,155,180,440,576],[0,114,115,118,121,137,153,181,440,576],[0,113,115,116,119,138,151,182,441,576],[0,113,117,138,149,182,443,576],[0,97,100,114,116,137,147,183,444,576],[0,96,100,115,117,136,146,183,444,576],[0,98,100,115,117,131,133,135,146,184,444,576],[0,99,101,115,118,128,146,184,432,436,444,576],[0,99,101,112,119,128,146,184,431,438,444,576],[0,99,119,128,147,183,429,439,445,576],[0,92,120,128,148,181,425,426,428,440,446,576],[0,92,118,128,150,179,426,441,446,576],[0,89,90,91,93,99,115,128,151,178,409,411,427,441,446,576],[0,90,92,100,115,128,151,176,407,412,427,442,445,576],[0,89,90,101,115,125,152,174,404,405,406,412,421,422,428,442,446,576],[0,88,90,102,115,122,136,138,153,172,402,413,420,423,429,443,446,576],[0,89,91,103,115,122,133,139,153,170,400,413,418,424,429,444,447,576],[0,88,91,103,115,121,130,139,154,168,398,414,418,425,430,445,448,576],[0,88,90,91,94,102,115,118,128,140,154,166,396,415,418,425,431,446,449,576],[0,87,95,101,125,140,155,165,396,415,419,426,430,447,449,576],[0,87,96,99,123,140,155,163,396,415,419,427,429,576],[0,87,97,100,121,140,156,161,396,416,420,576],[0,82,84,87,99,101,119,140,156,159,308,309,397,416,420,576],[0,82,100,101,119,140,309,310,397,417,420,576],[0,82,83,87,120,139,310,311,397,417,421,576],[0,87,120,138,311,313,398,418,421,576],[0,87,120,136,312,314,398,418,422,576],[0,86,120,134,142,143,399,419,422,576],[0,86,120,133,140,144,399,419,423,576],[0,87,122,131,138,144,400,420,425,576],[0,86,123,131,137,145,391,392,400,420,426,576],[0,87,90,91,93,94,125,133,135,145,387,393,400,421,426,576],[0,85,86,87,90,91,127,146,384,393,400,420,424,576],[0,84,85,91,92,93,129,147,382,393,401,419,423,576],[0,93,130,146,382,393,401,418,422,576],[0,92,132,145,323,324,381,394,401,418,421,576],[0,92,96,97,134,144,381,383,385,394,402,418,421,576],[0,93,95,97,136,143,381,383,385,394,402,576],[0,93,95,96,137,142,381,383,385,395,402,576],[0,92,94,95,104,106,116,119,139,142,381,384,386,395,403,576],[0,92,93,95,103,105,107,108,111,112,116,121,140,141,381,384,386,393,403,576],[0,92,93,94,103,105,106,108,110,112,116,120,381,384,386,390,404,576],[0,95,102,108,110,111,115,120,380,384,396,397,402,576],[0,96,101,111,114,119,380,385,393,398,400,576],[0,98,100,109,114,119,380,385,390,576],[0,99,100,107,113,118,121,123,380,385,387,576],[0,105,112,118,121,123,380,385,387,576],[0,105,112,117,120,123,371,374,380,576],[0,106,109,117,120,125,369,371,372,376,380,576],[0,107,108,116,119,127,131,132,366,576],[0,116,119,127,131,133,362,576],[0,115,118,127,130,135,350,351,353,357,360,576],[0,116,118,126,130,136,354,355,356,576],[0,126,129,136,353,576],[0,125,129,135,350,576],[0,125,128,135,347,576],[0,124,128,135,346,576],[0,124,127,134,344,576],[0,123,127,134,343,576],[0,123,126,134,342,576],[0,122,126,133,340,576],[0,122,125,133,337,576],[0,124,125,133,337,576],[0,132,337,576],[0,132,336,576],[0,132,336,576],[0,125,126,131,334,576],[0,126,335,576],[0,126,335,576],[0,127,335,576],[0,123,124,127,334,576],[0,122,125,127,331,576],[0,123,331,576],[0,124,331,576],[0,125,331,576],[0,125,331,576],[0,126,127,128,333,576],[0,125,127,128,332,576],[0,125,332,333,334,576],[0,125,126,127,128,129,331,333,335,576],[0,128,331,336,337,576],[0,127,331,576],[0,78,79,127,332,576],[0,96,101,126,134,135,331,576],[0,90,102,126,133,136,331,576],[0,80,81,88,104,125,132,137,332,576],[0,78,81,86,105,124,126,127,131,138,332,576],[0,77,82,84,107,123,125,139,332,576],[0,77,108,112,113,122,124,140,332,576],[0,78,109,111,115,121,123,140,333,576],[0,79,88,91,115,120,122,140,335,576],[0,79,84,93,114,119,121,139,335,576],[0,93,114,118,120,139,335,576],[0,93,115,117,119,127,129,138,335,576],[0,93,118,126,130,138,336,576],[0,89,90,92,118,125,131,137,335,576],[0,75,79,85,119,124,130,137,335,576],[0,74,120,123,129,136,337,576],[0,74,128,136,336,576],[0,73,127,135,336,576],[0,73,126,134,336,576],[0,72,125,133,337,576],[0,72,124,132,337,576],[0,72,125,131,337,576],[0,72,79,80,127,130,338,576],[0,73,78,83,128,129,338,576],[0,73,76,84,338,576],[0,84,339,576],[0,85,339,344,346,576],[0,85,93,95,340,341,347,576],[0,83,92,97,347,350,351,576],[0,81,91,99,351,576],[0,79,91,101,349,350,351,576],[0,77,89,100,348,350,351,576],[0,77,88,99,343,346,350,576],[0,77,87,98,103,104,344,345,350,576],[0,79,85,97,350,576],[0,81,83,98,346,347,350,576],[0,98,346,348,350,576],[0,95,346,576],[0,96,343,344,347,576],[0,96,341,346,347,576],[0,92,93,95,339,576],[0,93,337,576],[0,94,336,576],[0,95,334,576],[0,96,282,283,332,576],[0,97,101,102,282,285,332,336,338,576],[0,98,100,103,281,286,332,334,339,576],[0,104,280,288,326,327,339,576],[0,104,280,290,324,327,333,334,340,576],[0,104,279,291,322,328,331,334,340,576],[0,104,278,293,323,328,329,335,340,576],[0,104,278,295,323,335,338,576],[0,104,277,297,324,576],[0,104,276,298,324,576],[0,104,277,302,325,576],[0,99,277,304,325,576],[0,99,278,307,326,576],[0,99,279,310,327,576],[0,99,280,312,329,576],[0,99,282,314,328,576],[0,99,283,317,318,325,329,576],[0,99,284,326,329,576],[0,99,286,326,330,576],[0,99,287,327,331,576],[0,100,274,276,288,328,330,576],[0,100,273,276,289,576],[0,101,272,277,289,576],[0,101,271,277,290,576],[0,102,271,278,291,576],[0,104,270,279,291,576],[0,104,269,279,292,576],[0,104,268,280,292,576],[0,104,267,281,293,576],[0,104,266,281,290,291,294,576],[0,104,266,282,288,292,295,576],[0,104,265,282,287,290,295,576],[0,104,264,283,285,290,293,576],[0,104,263,576],[0,104,262,576],[0,104,261,576],[0,104,261,576],[0,104,262,576],[0,104,262,576],[0,103,263,576],[0,98,264,576],[0,85,89,94,264,576],[0,84,265,576],[0,84,90,96,265,576],[0,83,91,96,266,269,275,576],[0,83,90,94,275,576],[0,84,90,94,276,576],[0,84,91,96,277,576],[0,84,276,576],[0,84,275,576],[0,72,73,82,273,576],[0,72,75,81,272,576],[0,73,77,80,81,83,270,576],[0,74,79,84,89,92,268,576],[0,75,79,85,88,94,266,576],[0,76,79,86,88,96,99,108,265,576],[0,77,80,86,87,108,263,576],[0,78,81,85,86,108,258,260,262,576],[0,80,81,85,86,108,257,259,261,576],[0,80,81,84,85,108,255,259,261,576],[0,80,82,83,84,108,255,576],[0,81,84,106,107,108,256,576],[0,103,257,576],[0,103,257,576],[0,103,254,576],[0,98,99,103,257,576],[0,97,100,103,252,254,255,576],[0,98,251,253,258,576],[0,98,256,576],[0,99,208,210,250,252,254,576],[0,98,208,212,244,576],[0,97,232,576],[0,94,186,187,225,576],[0,93,182,186,227,576]]};function on(e,t){let{x0:n,z0:r,unit:i,width:a,rows:o}=an,s=(e-n)/i,c=o[Math.floor((t-r)/i)];if(!c||s<0||s>=a||t<-1850||e<-14e3&&t<13800)return!1;for(let e=0;e<c.length;e+=2)if(s>=c[e]&&s<c[e+1])return!1;return!0}var sn=(e,t)=>Math.max(0,(e*e+t*t-81e6)/12742e3);function cn(e){let{x0:t,z0:n,unit:r,rows:i}=an,a=(e,t,n)=>[e,n-sn(e,t),t];function o(t,n,r,i,o,s){e.quad(a(t,n,o),a(r,n,o),a(r,i,o),a(t,i,o),[0,0,0,s])}for(let e=-39600;e<39600;e+=1800)for(let t=-39600;t<39600;t+=1800)Math.hypot(e+900,t+900)<38800&&o(e,t,e+1800,t+1800,-251.4,3);for(let e=0;e<i.length;e++){let a=n+e*r;for(let n=0;n<i[e].length;n+=2){let s=t+i[e][n]*r,c=t+i[e][n+1]*r;function l(e,t){for(let n=e;n<t;n+=2880)Math.hypot(n,a)<38400&&o(n,a,Math.min(n+2880,t),a+r,-250.82,2)}e>=160?l(s,c):(l(s,Math.min(-1200,c)),l(Math.max(s,14160),c),a<6200&&l(Math.max(11568,s),Math.min(14160,c)))}}for(let e=-24120;e<26100;e+=1400)for(let n=-24400;n<21100;n+=1400){if(n>=-2e3&&e>=t)continue;let r=Math.max(e,-24120),i=n<-2e3?Math.min(-2e3,n+1400):n+1400,a=n<-2e3?e+1400:Math.min(t,e+1400);a>r&&o(r,n,a,i,-251.03,2)}}var ln=.6269,un=Math.cos(ln),dn=Math.sin(ln),fn=6059,pn=7748;function mn(e,t,n){let r=fn+un*e+dn*t,i=pn+dn*e-un*t;return[r,n-250-sn(r,i),i]}function hn(e,t){let n=e-fn,r=t-pn,i=n*un+r*dn,a=n*dn-r*un;return i>-93&&i<757&&a>-20&&a<535}function gn(e,t){return t>5200&&e>3630&&e<11980&&t<13300&&(t>6230||e>6380||t>5660&&e>4930)}var _n=[66,116,166,374,486,587];function vn(e,t){let n=L(11843),r=[.46,.72,1,2],i=[1.26,1.31,1.36,2],a=[.69,.77,.9,1.3],o=[.43,.46,.51,1.4];function s(t,n,r,i,a,o,s){e.box(mn(t,n,r),i,o,a,s,ln,[0,0,0,0],!0)}function c(e,n,r,i,a=4.2){let[o,,s]=mn(e,n,r);t(o,s,r,a,2.81,i)}let l=[.91,.59,.23],u=[.66,.87,1.14];s(315,48,-1,630,96,9.3,o);for(let[e,t,r]of[[115,230,7],[430,400,10]]){s(e,243,-2,t,367,9,o),s(e,441,7,t*.65,51,13,a);for(let i=0;i<r;i++){let r=94+i*23;for(let i=0;i<7;i++){let a=e+t*(i-3)*.133,o=3+Math.floor(n()*4)*3;if(n()<.21)continue;let d=.27+.36*n();s(a,r,2.5+o/2,t*.116,16,o,[d,.434,.586,1.4]),(i===0||i===6)&&c(a,r,o+4,n()<.56?l:u,3.1)}}}for(let[t,n]of _n.entries()){let o=t<3,d=o?38:47.5,f=d+20,p=o?46:63,m=o||t===4?-p*.68:-p,h=d+(o&&t!==2?11:0),g=(t,n,r,i)=>e.rod(mn(...t),mn(...n),r,i,5);for(let e of[-1,1]){let t=n+e*9;for(let e of[7,35])s(t,e,5.1,7.8,11,4.3,a),g([t,e,6],[t,e===7?10:31,d+1],1.62,r);g([t,10,20],[t,30,d],1.12,r),g([t,10,d],[t,13,f],1.23,i),g([t,13,f],[t,32,d],1.1,i),g([t,13,f],[t,49,d],.69,a),g([t,13,f],[n+e*2,m+6,h],.64,i)}s(n,13,f,21,3,2.6,i),s(n,31,d,24,51,4.5,r),s(n,42,d+5,13,19,7.3,i),g([n,7,d],[n,m,h],1.9,i),s(n,m+7,h-1,5,7,6,r),c(n,13,f+2,[1,.041,.019],4.1),c(n,m,h,u),c(n,31,d+2,l)}}var yn=class{sets=new Map;divisions;limits;constructor(e=28,t=[280,550,820,1270,1960,3210,6860,12800]){this.divisions=e,this.limits=t}at(e,t){let n=e-34,r=t-4,i=n*n+r*r,a=0;for(;a<this.limits.length&&i>this.limits[a]**2;)a++;let o=a*this.divisions+Math.floor((Math.atan2(r,n)/(2*Math.PI)+.5)*this.divisions)%this.divisions,s=this.sets.get(o);return s||(s=new Y,this.sets.set(o,s)),s}mesh(e,t,n,r,i,a=!1,o){for(let[s,c]of this.sets){if(!c.count)continue;let l=c.mesh(e,t,n+` `+s,r,i),u=l.geometry;u.computeBoundingBox();let d=u.boundingBox;if(a){let e=u.getAttribute(`tint`),t=d.min.y;for(let n=0;n<e.count;n++)t=Math.min(t,e.getY(n));d.min.y=t}if(d.expandByScalar(.35),l.userData.bounds=d,l.frustumCulled=!1,o){let t=new _e(u,o);t.name=l.name,t.layers.set(5),t.renderOrder=i,t.matrixAutoUpdate=t.frustumCulled=!1,t.userData.bounds=d,e.add(t)}}this.sets.clear()}};function bn(e,t){let n=[];e.traverse(e=>{e instanceof _e&&e.userData.bounds&&n.push(e)});let r=new f,i=new d;return()=>{t.updateMatrixWorld(),i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(i,t.coordinateSystem,t.reversedDepth);for(let e of n)e.visible=r.intersectsBox(e.userData.bounds);return r}}function xn(e){let t=[];e.updateMatrixWorld(!0),e.traverse(e=>{if(!(e instanceof _e)||!(e.layers.mask&391)||e.material.name===`Night sky`)return;let n=e.geometry;n.boundingBox||n.computeBoundingBox();let r=n.boundingBox.clone();if(e.material.positionNode){let e=n.getAttribute(`detail`),t=0;for(let n=0;n<e.count;n++)t=Math.max(t,Math.abs(e.getZ(n)));r.expandByVector(new xe(.91,.79,1.19).multiplyScalar(t))}r.expandByScalar(.041).applyMatrix4(e.matrixWorld),e.frustumCulled=!1,t.push({object:e,box:r})});let n=new f,r=new d;return(e,i)=>{if(r.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i<1){let e=r.elements,t=1/Math.max(.01,i);for(let n=1;n<16;n+=4)e[n]=t*e[n]+(1-t)*e[n+2]}n.setFromProjectionMatrix(r,e.coordinateSystem,e.reversedDepth);for(let{object:e,box:r}of t)e.visible=n.intersectsBox(r)}}var Sn={x0:-1200,z0:-2e3,unit:12,size:1280,rows:[[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1279],[0,1279],[0,1279],[0,1279],[0,1279],[0,1279],[0,1279],[0,1279],[0,1279],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,1280],[0,385,387,1280],[0,384,388,1280],[0,383,389,1280],[0,382,390,1280],[0,381,391,1280],[0,380,392,1280],[0,378,393,1280],[0,377,394,1280],[0,376,394,1280],[0,375,395,1280],[0,374,396,1280],[0,372,397,1280],[0,371,398,1280],[0,370,399,1280],[0,369,400,1280],[0,368,400,1280],[0,367,401,555,564,1280],[0,366,403,547,564,1280],[0,366,404,546,564,1280],[0,365,405,545,564,1280],[0,365,406,543,564,1280],[0,366,392,394,406,542,564,1280],[0,366,391,394,407,541,565,1280],[0,365,390,395,408,540,564,1280],[0,365,389,396,409,539,565,1280],[0,365,388,397,410,537,565,1280],[0,364,387,398,411,536,566,569,572,1280],[0,364,387,399,411,535,565,567,572,1280],[0,363,387,399,412,534,565,566,570,1280],[0,363,387,400,411,533,569,1280],[0,362,387,401,410,531,567,1280],[0,362,387,402,409,530,565,1280],[0,362,387,403,408,529,565,1280],[0,361,387,404,407,528,566,1280],[0,361,387,527,566,1280],[0,360,387,525,567,1280],[0,360,387,524,568,1280],[0,359,388,523,569,1280],[0,359,388,522,569,1280],[0,358,388,521,570,1280],[0,358,388,519,571,1280],[0,358,388,518,572,1280],[0,357,388,517,573,1280],[0,357,388,516,574,1280],[0,356,388,514,574,1280],[0,356,388,513,575,1280],[0,355,388,512,576,1280],[0,355,388,511,576,1280],[0,355,388,510,575,1280],[0,354,388,508,574,1280],[0,354,389,507,573,1280],[0,353,389,419,421,506,572,1280],[0,341,344,353,389,417,421,505,570,1280],[0,341,345,352,389,416,422,503,569,1280],[0,341,346,352,389,415,423,502,568,1280],[0,340,348,352,389,414,424,501,567,1280],[0,340,350,351,389,413,424,500,565,1280],[0,339,389,411,425,499,564,1280],[0,339,389,410,426,497,563,1280],[0,339,389,409,427,496,562,1280],[0,339,389,408,428,495,561,1280],[0,338,389,406,427,494,559,1280],[0,338,390,405,426,493,558,1280],[0,338,390,404,425,491,557,1280],[0,337,390,403,424,490,553,1280],[0,337,391,402,423,489,552,1280],[0,338,391,400,421,488,551,1280],[0,338,392,399,420,487,549,1280],[0,337,393,398,419,485,548,586,590,1280],[0,337,394,397,418,479,547,585,591,1279],[0,337,395,396,416,477,546,582,592,1279],[0,337,415,476,545,581,592,593,596,1279],[0,336,414,475,543,583,597,1278],[0,336,413,474,542,583,597,1278],[0,336,412,473,541,584,598,1278],[0,335,410,471,540,585,599,1277],[0,335,411,470,539,586,600,1277],[0,335,409,469,537,587,600,1277],[0,335,408,468,536,588,601,1276],[0,334,407,467,532,588,602,1276],[0,334,404,465,531,589,602,1276],[0,334,404,464,530,590,603,1276],[0,333,404,463,529,591,604,1275],[0,333,405,462,527,592,605,1275],[0,333,406,461,526,593,606,1275],[0,333,407,459,525,593,607,1274],[0,332,408,458,524,594,607,1274],[0,332,409,457,523,595,608,1274],[0,332,409,456,521,596,609,1273],[0,331,410,454,520,597,610,1273],[0,331,411,453,519,597,612,1273],[0,331,412,452,518,596,613,1272],[0,331,413,451,517,596,614,1272],[0,330,413,450,515,596,616,1272],[0,330,415,448,514,595,616,1272],[0,330,415,447,513,595,616,1271],[0,330,416,446,512,595,616,1271],[0,329,417,445,510,594,617,1271],[0,329,418,444,509,594,617,1270],[0,329,418,442,508,594,617,1270],[0,329,419,441,507,593,617,1270],[0,329,420,440,506,592,607,610,617,1269],[0,328,421,439,504,590,606,610,617,1269],[0,328,422,438,503,589,604,610,617,1269],[0,328,423,436,502,587,602,609,617,1268],[0,328,424,435,501,586,601,608,617,1268],[0,328,425,434,500,584,599,606,618,1268],[0,327,425,433,498,583,598,605,618,1268],[0,327,426,432,497,581,596,603,618,1267],[0,327,427,430,496,580,595,602,618,1267],[0,327,428,429,495,578,593,600,618,1267],[0,327,494,577,592,599,618,1267],[0,326,492,575,590,597,618,1267],[0,326,491,574,589,596,618,1266],[0,326,490,572,587,594,618,1266],[0,325,489,571,586,593,619,692,698,701,703,1266],[0,325,488,569,584,591,619,689,698,701,703,1265],[0,325,486,568,583,590,619,688,703,1265],[0,325,485,566,581,589,619,683,703,1264],[0,325,484,565,580,587,619,681,702,1264],[0,325,483,563,578,586,619,680,699,1263],[0,335,482,562,577,584,619,680,699,1262],[0,335,480,560,575,583,590,593,619,679,699,1262],[0,335,479,559,574,581,590,593,619,680,699,1261],[0,335,478,557,572,580,587,594,618,679,699,1259],[0,335,477,556,571,578,586,595,618,680,699,1258],[0,335,476,554,569,577,584,595,617,680,699,1257],[0,335,474,553,568,575,583,596,617,680,700,1256],[0,335,473,551,566,574,583,596,616,680,700,1254],[0,335,472,550,565,572,580,596,615,680,700,892,894,1253],[0,335,471,548,565,571,578,598,614,680,700,883,894,1251],[0,335,469,546,565,569,577,598,613,680,700,875,894,1250],[0,335,468,545,566,567,575,599,611,681,700,867,894,1248],[0,335,467,543,574,600,610,681,698,858,894,1247],[0,335,466,542,557,559,572,600,608,681,696,849,894,1245],[0,335,465,540,556,560,571,601,607,681,693,841,894,1244],[0,335,463,539,554,560,569,602,605,681,692,832,894,1242],[0,335,462,537,553,560,568,602,604,681,692,824,830,831,893,1240],[0,335,461,536,551,559,566,681,692,815,893,1239],[0,335,460,534,550,557,565,681,692,806,877,879,893,943,950,1237],[0,335,459,533,548,556,563,682,693,797,869,870,893,943,981,1236],[0,335,457,531,547,554,562,680,693,796,861,862,893,943,1007,1234],[0,335,456,530,545,553,560,680,693,795,893,943,1007,1233],[0,335,455,528,544,551,560,680,693,794,823,831,843,844,893,943,1008,1231],[0,335,454,527,542,550,557,681,693,794,814,831,884,885,893,943,1010,1229],[0,335,454,525,541,548,556,681,693,793,806,830,884,885,893,943,1015,1228],[0,335,454,524,539,547,554,681,693,792,807,830,893,943,1021,1226],[0,335,453,522,538,545,553,681,693,791,807,829,836,837,893,943,1026,1225],[0,335,454,521,536,544,551,681,694,790,807,829,893,942,1028,1223],[0,335,455,519,535,542,550,681,694,790,807,829,893,942,1029,1221],[0,335,455,518,533,541,548,681,694,789,807,828,893,942,1030,1220],[0,335,456,516,532,539,548,681,694,788,807,828,893,942,1031,1218],[0,335,457,515,530,538,545,681,694,781,806,828,892,942,1033,1216],[0,335,458,513,529,536,544,682,694,773,805,827,892,942,1034,1215],[0,335,459,512,527,534,542,682,694,764,805,827,892,942,1035,1213],[0,335,460,510,526,533,541,682,694,756,804,826,833,834,883,884,892,942,1037,1211],[0,335,460,509,524,531,539,682,694,747,803,826,880,881,892,942,1038,1210],[0,335,461,507,523,530,538,682,695,739,802,826,872,873,892,942,1040,1208],[0,335,462,506,521,528,537,683,695,730,801,825,863,864,892,942,1041,1206],[0,335,463,504,520,527,535,683,695,721,801,825,892,942,1043,1205],[0,335,464,503,518,525,533,683,695,713,800,825,846,847,892,942,1044,1203],[0,335,465,501,517,524,532,683,695,704,799,824,837,839,892,942,1046,1202],[0,335,465,500,515,522,530,683,695,696,798,824,892,942,1048,1200],[0,335,466,498,514,521,529,683,797,823,892,941,1020,1027,1049,1198],[0,335,467,497,512,519,527,683,797,823,874,882,892,941,1017,1029,1051,1197],[0,335,468,495,511,518,526,683,796,823,866,882,892,941,1015,1032,1053,1195],[0,335,469,494,509,516,524,683,795,822,857,882,891,941,1014,1034,1055,1194],[0,335,469,492,508,515,523,684,794,822,848,882,891,941,1013,1036,1057,1192],[0,335,470,491,506,513,521,684,793,822,840,882,891,941,1012,1038,1059,1190],[0,335,471,489,505,512,522,684,793,821,832,882,891,941,1011,1040,1061,1189],[0,335,472,488,503,510,518,684,792,821,823,882,891,941,1011,1042,1064,1187],[0,335,473,486,502,509,517,684,768,770,773,774,791,882,891,941,1010,1044,1066,1186],[0,335,474,485,500,507,516,684,760,762,790,882,891,941,1010,1046,1069,1184],[0,335,499,506,516,684,751,753,789,882,891,941,1010,1048,1072,1182],[0,335,499,504,515,684,743,745,789,882,891,941,1009,1049,1075,1154,1156,1181],[0,335,500,503,515,685,734,736,787,882,891,941,1009,1050,1078,1150,1161,1179],[0,295,300,335,515,685,726,727,788,882,891,941,1009,1051,1082,1146,1165,1178],[0,293,301,335,515,685,717,719,788,882,891,941,1009,1052,1086,1142,1169,1176],[0,293,303,335,491,494,515,685,708,710,788,881,891,941,1009,1052,1091,1137,1171,1175],[0,292,304,335,490,495,514,685,789,881,891,940,1009,1020,1025,1053,1099,1130],[0,292,306,335,488,497,514,685,789,881,890,940,1009,1013,1037,1061],[0,292,307,335,487,498,513,685,789,881,890,940,1009,1011,1042,1064],[0,291,309,335,485,499,511,685,789,881,890,940,1009,1011,1047,1067],[0,291,310,335,484,500,510,686,789,881,890,940,1009,1010,1051,1070],[0,290,306,307,312,335,482,500,508,686,704,705,789,872,890,940,1009,1010,1055,1073],[0,290,313,335,481,501,507,686,789,864,890,940,1009,1010,1058,1075],[0,289,315,335,478,502,505,686,706,707,789,855,890,940,1009,1010,1060,1076],[0,289,305,306,316,335,477,502,504,686,706,707,790,847,890,940,1008,1010,1063,1077],[0,289,305,306,318,335,476,686,790,838,890,940,1008,1010,1065,1078],[0,288,319,335,474,686,790,830,890,940,1008,1010,1067,1078],[0,288,321,335,473,686,790,823,878,881,890,940,1008,1010,1069,1079],[0,287,304,305,322,335,473,686,777,778,790,824,870,871,890,940,1008,1010,1070,1079,1103,1110],[0,287,322,335,473,686,768,770,790,824,890,940,1008,1010,1071,1079,1098,1115],[0,286,321,322,325,335,473,686,705,706,760,761,790,824,852,854,890,940,1008,1010,1072,1080,1095,1118],[0,286,303,304,326,335,474,686,751,753,790,824,844,845,889,939,1008,1010,1073,1080,1093,1121],[0,285,303,304,320,321,328,335,475,687,707,708,743,744,790,824,835,837,889,939,1008,1010,1074,1080,1091,1094,1096,1123],[0,285,319,320,329,335,475,678,707,708,734,736,791,824,831,832,889,939,1008,1010,1075,1079,1090,1093,1098,1125],[0,285,328,329,476,670,726,727,791,824,889,939,1008,1010,1076,1079,1088,1091,1100,1127],[0,284,318,319,327,328,477,661,717,718,791,824,889,939,1008,1010,1077,1079,1087,1090,1100,1129],[0,284,317,318,477,653,791,825,889,939,1008,1010,1077,1078,1086,1088,1100,1130],[0,283,326,327,478,644,791,825,889,939,1008,1010,1076,1078,1085,1087,1100,1118,1121,1132],[0,283,325,326,479,644,706,707,791,825,889,939,1008,1010,1075,1077,1084,1086,1100,1116,1122,1133],[0,283,455,457,479,644,791,825,831,832,889,939,1008,1009,1074,1076,1083,1085,1100,1116,1123,1135],[0,282,454,461,480,644,791,825,880,881,889,939,1008,1009,1074,1076,1082,1084,1102,1115,1125,1136],[0,282,323,324,452,461,481,644,708,709,792,825,880,881,889,939,1008,1009,1073,1075,1082,1084,1107,1115,1127,1138],[0,281,321,322,451,462,481,644,792,825,880,881,889,939,1008,1009,1072,1074,1081,1083,1108,1113,1127,1129,1131,1139],[0,281,449,463,482,644,792,825,889,939,1071,1074,1080,1082,1110,1111,1130,1140],[0,281,448,463,483,644,792,825,889,939,1071,1073,1080,1082,1106,1109,1130,1141],[0,280,446,464,483,644,792,826,889,939,1070,1072,1079,1081,1106,1109,1131,1142],[0,280,445,465,484,644,792,826,876,877,888,939,1069,1071,1078,1080,1104,1109,1133,1142],[0,279,282,283,443,465,485,644,792,826,832,833,867,869,888,938,1068,1071,1077,1079,1104,1114,1133,1143],[0,279,442,466,485,644,792,826,859,860,888,938,1067,1070,1077,1079,1105,1114,1134,1143],[0,279,440,467,486,644,709,710,776,778,792,826,850,852,888,938,1067,1069,1076,1078,1106,1114,1135,1143],[0,278,439,467,487,645,709,710,768,770,793,826,888,938,1075,1077,1108,1112,1136,1144],[0,278,437,468,487,645,760,761,793,826,834,835,888,938,1074,1076,1137,1144],[0,277,436,442,445,469,488,645,751,753,793,826,888,938,1074,1076,1138,1144],[0,277,434,441,447,469,489,645,743,744,793,826,888,938,1073,1075,1142,1144],[0,277,418,419,433,439,448,470,489,645,734,736,793,827,880,938,1142,1143],[0,276,419,422,426,438,449,471,490,645,708,709,725,727,793,821,826,827,871,938,1142,1143],[0,276,379,380,418,437,450,471,491,645,717,718,793,813,826,827,863,938,1141,1143],[0,276,377,383,417,435,451,472,491,645,793,804,854,938,1141,1142],[0,276,377,388,417,434,451,473,492,645,710,711,793,796,845,938,1140,1141],[0,276,377,389,417,432,452,473,493,645,710,711,837,938,1140,1141],[0,276,376,389,416,432,453,474,493,645,828,936,1139,1140],[0,276,316,317,320,321,376,389,416,431,453,475,494,645,820,928],[0,276,299,306,309,311,316,317,376,388,416,431,454,475,495,645,811,919,1138,1139],[0,276,296,326,375,388,415,431,455,476,495,645,803,911,1137,1138],[0,276,295,326,375,387,415,430,455,477,496,645,709,710,794,910,1137,1138],[0,276,295,326,375,387,415,430,456,477,497,645,794,906,1136,1137],[0,276,295,326,374,387,414,430,457,478,498,645,794,899,1136,1137],[0,276,294,326,376,385,414,429,457,479,499,645,795,891,1135,1136],[0,276,294,326,379,383,416,429,458,479,499,645,795,880],[0,275,294,326,419,429,458,480,500,645,785,786,795,872,1134,1135],[0,276,293,326,422,428,459,481,501,645,777,778,795,863,1132,1134],[0,275,293,326,425,428,459,481,501,644,795,854],[0,275,293,327,460,482,502,644,710,711,760,761,795,845],[0,275,292,327,460,483,503,643,751,752,795,838],[0,275,292,327,406,408,461,483,503,643,743,744,795,827],[0,275,291,327,405,409,461,484,504,642,712,713,734,735,796,818],[0,275,291,327,404,409,461,485,505,642,726,727,796,809],[0,275,291,327,404,409,462,485,505,641,796,801,934,937],[0,275,290,327,403,410,462,486,506,641,796,797,929,936],[0,275,290,327,403,410,462,487,507,640,796,797,929,936],[0,275,290,327,402,407,462,487,507,640,796,797,908,913,929,936],[0,275,289,327,401,406,462,488,508,639,711,712,796,797,900,913,929,936],[0,275,289,327,401,406,462,489,509,639,891,913,930,936],[0,274,288,327,400,405,461,489,509,638,713,714,796,797,883,914,930,936],[0,274,288,327,399,404,460,490,510,637,713,714,874,914,930,936],[0,274,288,327,399,404,458,491,511,637,866,914,927,936],[0,274,287,327,398,403,455,491,511,636,857,936],[0,274,287,327,397,402,454,492,512,637,849,936],[0,274,287,327,397,402,453,493,513,637,840,936],[0,274,287,327,396,401,451,493,513,637,712,713,832,936],[0,274,287,327,396,400,449,494,514,638,712,713,829,936],[0,274,287,327,395,400,448,495,515,638,776,778,829,936],[0,274,287,327,394,399,447,495,515,638,714,715,768,769,829,935],[0,274,286,327,394,398,446,496,516,639,714,715,759,761,794,796,829,935],[0,274,286,327,393,398,444,497,517,639,751,752,789,790,829,935],[0,274,286,327,394,397,443,497,517,639,742,744,830,935],[0,274,286,327,442,498,518,640,734,735,830,935],[0,274,286,327,437,438,441,499,519,640,725,727,830,935],[0,274,286,327,439,499,519,572,574,640,713,714,830,935],[0,274,286,327,390,392,438,500,520,521,524,571,575,640,830,935],[0,274,286,327,389,393,438,501,525,569,576,641,715,716,830,935],[0,273,286,327,389,394,438,501,525,568,576,641,715,716,830,935],[0,273,286,327,388,393,437,502,526,566,577,641,830,935],[0,273,286,327,387,392,436,503,527,565,578,642,790,791,831,935],[0,273,286,327,387,391,434,503,527,563,578,642,831,935],[0,273,285,327,386,391,433,504,528,562,579,642,790,791,831,935],[0,273,285,327,385,390,431,505,529,560,580,643,831,935],[0,273,286,327,385,389,430,505,529,559,580,643,831,934],[0,273,285,327,384,389,429,506,530,557,581,643,831,934],[0,273,285,327,383,388,428,507,530,556,582,644,831,934],[0,273,285,327,383,388,416,417,426,507,531,554,582,644,716,717,793,794,831,934],[0,273,285,327,382,387,425,508,532,552,583,644,784,786,831,934],[0,273,285,328,382,386,418,419,424,509,533,551,584,645,776,777,832,934],[0,273,285,328,381,386,417,509,533,550,584,645,767,769,832,934],[0,273,285,328,380,385,417,510,534,548,585,645,759,760,832,934],[0,273,285,328,380,384,416,511,535,547,586,645,750,752,832,934],[0,273,285,328,379,384,415,511,535,545,586,646,742,743,832,934],[0,272,285,328,378,383,414,512,536,544,587,646,733,735,832,934],[0,272,285,328,378,382,414,513,537,542,557,558,588,646,717,718,724,726,832,934],[0,272,285,328,377,382,413,513,537,541,556,558,588,647,716,718,832,934],[0,272,285,328,378,381,412,514,538,539,554,559,589,647,707,709,833,934],[0,272,285,328,378,380,409,515,553,560,590,647,699,701,833,933],[0,272,285,328,408,515,551,560,590,648,690,692,833,933],[0,272,285,328,407,516,550,561,591,648,833,933],[0,272,285,328,400,401,404,517,548,562,592,648,833,933],[0,272,284,328,400,401,403,517,547,562,592,649,833,933],[0,272,284,328,400,518,545,563,593,649,833,933],[0,272,284,328,400,519,544,564,594,649,833,933],[0,272,284,328,399,519,542,564,594,650,833,933],[0,272,284,328,398,520,541,565,595,650,834,933],[0,271,284,328,396,520,539,566,596,650,834,933],[0,264,269,271,284,328,395,520,538,566,596,650,834,933],[0,263,269,271,283,328,393,519,536,567,597,650,834,933],[0,263,284,328,391,519,535,568,598,649,834,933],[0,264,284,328,390,518,533,568,598,648,834,933],[0,266,284,328,389,517,532,569,599,648,834,933],[0,264,284,328,389,515,530,570,600,647,834,932],[0,262,283,328,389,514,529,570,600,647,835,932],[0,260,284,328,389,512,527,571,601,646,835,932],[0,259,284,328,389,511,526,572,602,645,835,932],[0,259,284,328,389,509,524,572,602,645,835,932],[0,259,284,328,389,508,523,573,603,644,835,932],[0,259,284,328,389,506,524,574,604,644,835,932],[0,259,284,329,389,505,524,574,604,643,835,932],[0,258,283,329,389,503,525,575,605,642,835,932],[0,258,266,271,283,329,389,502,526,576,606,642,835,932],[0,271,283,329,389,500,526,576,606,641,836,932],[0,270,283,329,389,499,527,577,607,640,836,932],[0,270,283,329,389,497,528,578,608,640,836,932],[0,270,283,329,389,496,528,578,608,639,836,932],[0,270,283,329,390,494,529,579,609,639,836,931],[0,270,283,329,390,492,530,580,610,638,836,931],[0,270,283,329,390,491,530,580,610,637,836,931],[0,270,283,329,390,491,531,581,611,637,836,931],[0,270,283,329,390,492,532,582,612,636,836,931],[0,270,283,329,390,492,532,582,612,636,837,931],[0,270,283,329,390,493,533,583,613,635,837,931],[0,270,283,329,390,494,534,584,614,634,837,931],[0,270,283,329,390,494,534,584,614,634,837,931],[0,270,283,329,390,495,535,585,615,633,837,931],[0,270,282,329,390,495,536,586,615,633,837,931],[0,269,282,329,390,496,536,586,616,632,837,931],[0,269,282,329,390,497,537,587,617,631,837,931],[0,269,282,329,390,497,538,588,617,631,838,931],[0,269,282,329,390,498,538,588,618,630,838,931],[0,269,282,329,390,499,539,589,619,629,838,930],[0,269,282,329,390,499,540,590,619,629,838,930],[0,269,282,329,390,500,540,590,620,628,838,930],[0,269,282,329,390,501,541,591,621,628,838,930],[0,273,279,329,390,501,542,592,621,627,838,930],[0,273,279,329,390,502,542,592,622,626,838,930],[0,273,278,329,391,503,543,593,623,626,838,930],[0,273,278,329,392,503,544,594,839,930],[0,273,278,329,393,395,397,504,544,594,839,930],[0,273,278,329,393,394,398,505,545,595,839,930],[0,270,278,330,398,505,545,596,839,930],[0,269,281,330,397,506,546,596,839,930],[0,269,281,330,396,507,547,597,839,930],[0,269,281,330,396,507,547,597,839,871,874,930],[0,269,281,330,397,508,548,598,839,870,875,929],[0,269,281,330,398,509,549,599,840,868,875,929],[0,269,281,330,398,509,549,599,840,867,876,929],[0,269,281,330,399,510,550,600,840,865,877,929],[0,268,281,330,400,511,551,601,840,864,877,929],[0,268,281,330,401,511,551,601,840,862,878,929],[0,268,281,330,401,512,552,601,840,861,879,929],[0,268,281,330,402,513,553,600,840,859,879,929],[0,268,281,330,403,432,434,513,553,601,840,858,880,929],[0,268,281,330,404,430,435,514,554,602,840,856,881,929],[0,268,281,330,404,429,436,515,555,603,841,850,881,929],[0,268,281,330,405,427,436,515,555,604,841,842,882,929],[0,268,281,330,406,426,437,516,556,605,882,929],[0,268,281,330,406,424,438,517,557,606,880,929],[0,268,281,330,407,423,438,517,557,607,879,929],[0,268,281,330,408,421,439,518,558,608,877,928],[0,268,281,327,409,420,440,519,559,608,876,928],[0,268,281,328,409,418,438,519,559,609,797,798,874,928],[0,268,281,328,410,417,437,520,560,608,795,796,873,928],[0,268,285,287,411,415,435,521,561,608,792,794,871,928],[0,268,412,414,434,521,561,609,790,792,870,928],[0,268,432,522,562,610,788,790,868,928],[0,268,431,523,563,611,786,788,867,928],[0,268,429,523,563,612,784,786,865,928],[0,268,432,524,564,613,782,784,865,928],[0,268,433,525,565,613,780,782,866,928],[0,268,433,525,565,614,778,780,867,928],[0,268,434,526,566,615,776,778,867,928],[0,268,435,527,567,616,774,776,868,928],[0,268,435,527,567,617,772,773,869,927],[0,268,436,528,568,618,770,771,869,927],[0,268,286,305,309,317,437,529,569,618,768,769,870,927],[0,268,279,305,313,318,437,529,569,617,871,927],[0,268,279,305,313,319,438,530,570,616,871,927],[0,268,279,305,313,320,439,531,571,616,872,927],[0,268,279,305,313,321,439,531,571,615,873,927],[0,268,279,305,313,322,440,532,572,611,613,615,874,927],[0,267,279,309,313,323,441,533,573,611,874,927],[0,267,278,324,441,533,573,610,875,927],[0,267,278,325,442,534,574,610,876,927],[0,267,278,326,441,535,575,609,876,927],[0,267,278,327,443,535,575,609,877,927],[0,267,278,328,438,439,444,536,576,609,878,927],[0,267,278,329,445,537,577,608,878,927],[0,267,278,330,435,436,445,537,577,608,879,926],[0,267,278,331,445,538,578,607,880,926],[0,267,278,332,444,445,447,539,579,607,881,926],[0,267,278,333,442,443,447,539,579,606,876,877,881,926],[0,267,278,334,441,442,448,540,580,606,875,876,882,926],[0,266,278,333,439,440,449,541,581,606,874,875,883,926],[0,266,278,332,438,439,449,541,581,605,883,926],[0,266,278,331,450,542,582,605,884,926],[0,266,278,330,451,543,583,604,885,926],[0,266,278,334,425,426,451,543,583,601,871,872,885,926],[0,266,278,335,452,544,584,601,870,871,886,926],[0,266,277,336,339,340,453,545,585,600,869,870,887,926],[0,266,277,335,338,340,427,428,453,545,585,600,868,869,887,926],[0,266,277,334,337,341,454,546,586,599,888,926],[0,266,277,342,455,547,587,599,889,925],[0,266,277,343,346,347,455,547,587,598,866,867,889,925],[0,266,277,347,456,548,588,598,865,866,890,925],[0,266,277,347,457,549,589,598,864,865,891,925],[0,265,277,348,457,549,589,597,863,864,891,925],[0,265,277,348,458,550,590,597,892,925],[0,265,277,348,458,551,591,596,893,924],[0,265,277,348,456,457,459,551,591,596,861,862,893,923],[0,265,277,349,455,456,460,552,593,596,860,861,894,921],[0,265,276,349,453,454,463,553,859,860,895,920],[0,265,276,349,452,453,462,553,858,859,895,918],[0,265,276,350,450,451,462,554,896,917],[0,265,276,350,449,450,462,555,897,915],[0,265,276,350,463,555,856,857,897,914],[0,265,276,350,464,556,855,856,898,912],[0,265,276,351,464,557,713,715,854,855,899,911],[0,264,276,351,465,557,711,717,853,854,899,909],[0,264,275,351,466,558,710,718,900,908],[0,264,276,352,466,559,708,720,901,906],[0,264,276,352,467,559,707,721,851,852,901,905],[0,264,276,352,468,560,705,723,850,851,901,903],[0,264,276,352,468,561,704,724,849,850],[0,264,275,353,469,561,702,726,848,849],[0,264,275,353,470,562,701,728],[0,264,275,353,470,563,699,729],[0,264,275,353,471,563,698,731,846,847],[0,264,275,354,472,564,696,732],[0,264,275,354,472,565,695,734],[0,263,275,354,473,565,693,735],[0,263,275,355,474,566,692,737],[0,263,275,355,474,567,690,739],[0,263,275,355,475,567,689,740],[0,263,275,355,476,568,687,742],[0,263,275,356,476,569,686,743],[0,263,274,356,477,569,684,745],[0,263,274,356,478,570,683,747],[0,263,274,356,478,571,681,748],[0,263,274,357,479,571,680,750],[0,263,274,357,480,572,678,751],[0,263,274,357,480,573,676,753],[0,262,274,358,481,573,675,755],[0,262,274,358,482,574,673,756],[0,262,274,358,482,575,672,758],[0,262,274,358,483,575,670,759],[0,262,274,359,484,576,669,761,816,818],[0,262,274,359,484,576,667,762,812,814],[0,262,274,359,485,577,666,764,807,810],[0,262,273,359,486,578,664,766,803,806],[0,262,273,360,486,578,663,767,799,802],[0,262,273,360,487,577,661,769,795,797],[0,262,273,360,488,577,660,770,790,793],[0,262,273,361,488,576,658,772,786,789],[0,262,273,361,489,576,657,774,782,785],[0,261,273,361,490,575,655,775,779,780],[0,261,273,361,490,574,654,777],[0,261,273,359,491,574,652,776],[0,261,273,359,492,573,651,775],[0,261,273,359,492,572,649,774],[0,261,273,360,493,572,648,772],[0,261,273,360,494,571,646,771],[0,261,272,361,494,571,645,769],[0,261,272,362,495,570,643,768],[0,261,272,362,496,569,642,766],[0,261,272,363,496,569,640,765],[0,261,272,363,497,568,639,763],[0,260,272,364,498,568,637,762],[0,260,272,365,498,567,636,760],[0,260,272,365,499,566,634,759],[0,260,272,366,500,566,633,757,786,787],[0,263,272,366,500,565,632,756,785,788],[0,263,272,367,501,564,632,754,784,788],[0,262,272,368,502,563,629,753,782,789],[0,262,271,368,502,562,622,625,627,751,781,789],[0,262,271,369,503,560,622,750,779,790],[0,262,271,369,504,560,621,748,778,790],[0,262,271,370,504,560,620,747,776,791],[0,262,271,371,505,561,620,745,775,792],[0,262,271,371,506,560,619,744,773,792],[0,262,271,372,506,560,619,742,772,793],[0,262,271,372,507,559,618,741,770,793],[0,261,271,373,508,558,617,739,769,794],[0,261,271,374,508,558,617,738,767,794],[0,261,271,374,509,557,616,736,766,795],[0,260,271,375,510,557,615,734,764,795],[0,259,270,376,510,556,615,733,763,796],[0,259,270,376,511,555,614,731,761,796],[0,258,270,377,512,555,614,730,760,797],[0,258,270,377,512,554,613,728,758,797],[0,257,270,378,513,554,612,727,757,798],[0,257,270,379,514,553,612,725,755,798],[0,256,269,379,514,552,611,724,754,799],[0,256,269,380,515,552,611,722,752,799],[0,255,269,380,516,551,610,721,751,800],[0,255,269,381,516,551,609,719,749,800],[0,254,269,382,517,550,609,718,748,801],[0,253,268,382,518,549,608,716,746,802],[0,253,267,383,518,549,608,715,745,802],[0,252,267,383,519,548,607,713,743,803],[0,252,266,384,520,548,606,712,742,803],[0,251,266,385,520,547,606,710,740,804],[0,251,265,385,521,546,605,709,739,804],[0,250,265,386,522,546,605,707,737,805],[0,250,264,387,522,545,604,706,736,805],[0,249,264,387,523,545,603,704,734,806],[0,248,263,388,524,544,604,703,733,806],[0,248,263,388,524,543,605,701,731,807],[0,247,262,389,525,543,604,700,730,807],[0,247,261,390,526,542,604,698,728,808],[0,246,261,390,526,541,603,697,727,808],[0,246,260,391,527,541,603,695,725,809],[0,245,260,391,528,540,602,694,724,809],[0,241,243,244,259,392,528,540,601,692,722,810],[0,239,259,393,529,539,601,691,721,810],[0,239,258,393,530,538,600,689,719,811],[0,239,258,394,530,538,600,688,718,811],[0,239,257,394,531,537,599,686,716,812],[0,239,257,395,532,537,598,685,715,813],[0,239,256,396,532,536,598,683,713,813],[0,239,255,396,533,535,597,682,712,814],[0,239,255,397,597,680,710,814],[0,240,254,398,596,679,709,815],[0,240,254,398,597,677,707,815],[0,239,253,399,598,676,706,816],[0,239,253,399,596,674,704,816],[0,239,252,400,594,673,703,817],[0,238,252,401,594,671,701,817],[0,238,251,401,589,590,592,670,700,818],[0,238,250,402,589,668,698,818],[0,238,250,402,588,667,697,819],[0,238,249,403,588,665,695,819],[0,238,249,404,587,664,694,820],[0,238,249,404,586,662,692,820],[0,238,249,405,586,661,691,821],[0,238,250,405,585,659,689,821],[0,238,250,406,584,658,688,822],[0,238,249,407,584,656,686,823],[0,238,249,407,583,655,685,823],[0,238,249,408,583,653,683,824],[0,238,249,408,582,652,682,824],[0,238,249,409,581,650,680,825],[0,237,249,410,581,649,679,825],[0,237,248,410,580,647,677,826],[0,237,248,411,580,646,676,826],[0,237,248,412,579,644,677,827],[0,237,248,412,578,643,678,827],[0,237,248,413,578,641,678,828],[0,237,248,413,577,640,679,828],[0,237,248,414,577,638,680,829],[0,237,248,415,576,637,680,829],[0,237,248,415,575,635,681,830],[0,237,248,416,575,634,682,830],[0,237,248,416,574,632,662,663,682,831],[0,237,248,417,574,631,661,663,683,831],[0,237,248,418,573,629,659,664,684,832],[0,237,247,418,572,628,658,665,684,833],[0,237,247,419,572,626,656,665,685,833],[0,236,247,419,571,625,655,666,686,834],[0,236,247,420,570,623,653,667,686,834],[0,236,247,421,570,622,652,667,687,835],[0,236,247,421,569,620,650,668,688,835],[0,236,247,422,569,619,649,669,688,836],[0,236,247,422,568,617,647,669,689,836],[0,236,247,423,567,616,645,670,690,837],[0,236,247,424,568,614,644,671,689,837],[0,236,247,424,569,613,642,671,688,838],[0,236,247,425,568,611,641,672,686,838],[0,236,247,426,568,610,639,673,685,839],[0,236,247,426,567,608,638,673,683,839],[0,236,247,427,567,607,636,674,682,840],[0,236,247,427,566,605,635,674,680,840],[0,236,247,428,565,604,633,675,679,841],[0,236,247,429,565,602,632,841],[0,236,246,429,564,601,630,842],[0,235,246,430,564,599,629,842],[0,234,246,430,563,598,627,843],[0,235,247,431,562,596,626,844],[0,235,247,432,562,595,624,844],[0,235,247,430,561,593,623,845],[0,236,247,429,561,592,621,845],[0,235,247,430,561,590,620,846],[0,235,246,431,562,589,618,846],[0,235,246,431,562,587,617,847],[0,235,246,432,563,586,615,847],[0,235,246,432,564,584,614,848],[0,235,246,433,564,583,612,848],[0,235,246,434,565,581,611,849],[0,235,246,434,566,580,609,849],[0,235,246,435,566,578,608,850],[0,235,246,435,567,577,606,850],[0,235,246,436,568,575,605,851],[0,235,246,437,568,574,603,851],[0,235,246,437,569,572,602,852],[0,235,246,438,570,571,600,852],[0,235,246,439,569,570,599,853],[0,235,246,439,597,853],[0,235,247,440,568,569,596,854],[0,234,247,440,594,855],[0,234,246,441,567,568,593,855],[0,234,246,442,591,856],[0,234,246,442,566,567,590,856],[0,234,246,443,588,857],[0,234,246,443,565,566,587,857],[0,234,246,444,585,858],[0,234,245,445,564,565,585,858],[0,234,245,445,586,859],[0,234,245,446,563,564,587,859],[0,234,245,446,562,563,589,860],[0,234,245,447,590,860],[0,234,244,448,592,861],[0,232,244,247,252,448,593,861],[0,232,244,247,254,449,594,862],[0,232,254,450,596,862],[0,232,255,450,597,863],[0,231,256,451,598,864],[0,231,256,451,600,864],[0,231,253,254,257,452,601,865],[0,231,253,254,258,453,603,865],[0,231,258,453,604,866],[0,231,258,454,605,866],[0,231,257,454,607,867],[0,230,256,455,608,867],[0,230,257,456,609,868],[0,229,258,456,611,868],[0,229,258,457,612,869],[0,229,257,457,614,869],[0,230,257,458,615,870],[0,230,257,459,616,870],[0,230,257,458,618,871],[0,231,257,457,619,871],[0,231,257,456,620,872],[0,232,258,455,622,872],[0,233,258,454,623,873],[0,235,257,453,625,874],[0,237,257,452,626,874],[0,237,256,451,627,875],[0,238,255,451,629,875],[0,238,252,450,630,876],[0,238,252,449,631,876],[0,239,252,448,633,877],[0,239,253,447,634,876],[0,239,253,446,636,875],[0,240,253,445,637,873],[0,241,254,444,638,872],[0,241,254,444,640,870],[0,241,254,443,641,869],[0,242,255,442,642,867],[0,242,255,441,644,866],[0,243,256,440,645,864],[0,243,256,439,647,863],[0,243,256,438,648,861],[0,244,257,437,649,860],[0,244,257,436,651,858],[0,244,258,433,652,857],[0,245,258,432,653,855],[0,245,258,431,655,853],[0,245,258,432,656,852],[0,246,259,432,466,468,658,850],[0,246,259,432,467,469,659,849],[0,246,259,432,468,470,660,847],[0,247,260,433,469,471,662,846],[0,247,260,434,471,472,663,844],[0,248,260,435,472,473,664,843],[0,248,261,436,471,474,666,841],[0,248,261,437,470,475,667,840],[0,249,261,438,469,477,669,838],[0,249,262,439,464,465,468,478,670,837],[0,249,262,440,465,466,468,479,512,513,671,835],[0,249,262,441,467,480,511,512,673,834],[0,249,263,443,455,456,466,481,510,511,674,832],[0,250,263,444,452,457,465,482,509,510,675,831],[0,251,264,445,451,458,464,483,508,509,677,829],[0,251,264,446,450,460,463,485,506,507,678,828],[0,252,264,447,450,486,505,506,680,826],[0,252,265,487,504,505,681,825],[0,252,265,488,503,504,682,823],[0,253,265,489,502,503,684,822],[0,253,266,490,501,502,685,820],[0,253,266,491,499,500,686,819],[0,254,266,492,498,499,688,817],[0,254,267,498,689,816],[0,254,267,497,690,814],[0,255,267,498,692,813],[0,255,268,499,693,811],[0,255,268,499,695,810],[0,256,268,500,696,808],[0,256,269,501,504,506,697,807],[0,256,269,507,698,805],[0,257,270,508,699,804],[0,257,271,507,700,802],[0,258,271,506,701,801],[0,258,271,507,702,799],[0,258,272,508,702,798],[0,258,272,509,703,796],[0,258,272,510,704,795],[0,259,273,511,705,793,867,869],[0,259,273,512,705,792,866,867],[0,260,274,513,706,790,864,866],[0,261,274,514,707,789,863,864],[0,261,274,515,708,787,861,863],[0,262,274,516,709,786,860,861],[0,262,275,517,709,784,858,860],[0,262,275,518,710,783,857,858],[0,263,275,519,711,781,783,784,855,857],[0,263,276,520,712,780,783,784],[0,263,276,522,713,778,784,785],[0,264,276,523,713,777,785,786],[0,264,277,524,714,775,785,786],[0,264,277,525,715,774,786,787],[0,265,277,389,391,526,716,772,787,788,846,847],[0,265,278,388,390,527,716,771,787,788,845,846],[0,265,278,387,391,528,717,769,788,789,843,844],[0,266,278,386,392,529,718,768,789,790,842,843],[0,266,279,385,393,531,719,766,789,790,840,841],[0,267,279,384,395,532,720,765,790,791,838,840],[0,267,280,383,396,533,720,763,791,792,837,838],[0,267,280,383,397,534,721,762,791,792,835,837],[0,268,280,381,398,535,722,760,792,793,834,835],[0,268,280,381,399,536,723,759,793,794,832,834],[0,268,281,380,400,536,723,757,793,794,831,832],[0,269,281,379,401,537,724,756,794,795,829,831],[0,269,282,378,401,538,725,754,828,829],[0,269,282,377,402,539,726,753,795,796,826,828],[0,270,282,376,401,539,727,751,796,797,825,826],[0,270,283,375,400,539,727,750,823,825],[0,270,283,374,399,533,728,748,797,798,822,823],[0,271,283,373,398,532,729,747,798,799,820,822],[0,271,284,371,398,531,730,745,819,820],[0,271,284,372,397,530,731,744,799,800,817,819],[0,271,284,371,396,529,731,742,800,801,816,817],[0,272,285,371,395,529,732,741,814,816],[0,272,285,370,394,528,733,739,801,802,813,814],[0,272,285,369,393,527,734,738,802,803,811,813],[0,272,286,368,392,527,734,736,810,811],[0,272,286,367,383,526,803,804,808,810],[0,272,287,366,382,525,804,805,807,808],[0,272,287,365,381,525,805,807],[0,272,287,365,381,524],[0,272,288,364,380,524],[0,271,289,364,382,523],[0,271,289,363,382,523],[0,271,290,361,382,522],[0,271,292,357,382,522],[0,271,293,356,382,521],[0,270,294,355,382,520],[0,270,296,354,382,520],[0,270,296,354,382,522],[0,270,297,352,382,522],[0,269,300,351,382,515],[0,268,300,308,438,452,454,477,506,509],[0,264],[0,262],[0,259],[0,257],[0,257],[0,257],[0,257],[0,256],[0,256],[0,256],[0,257],[0,257],[0,258],[0,258,272,275],[0,259,269,277],[0,260,267,278],[0,260,264,279],[0,280,363,364],[0,281,363,364,366,381],[0,283,363,364,366,381],[0,284,363,435],[0,285,361,435],[0,286,344,345,357,358,361,436],[0,287,344,345,355,359,361,436],[0,288,314,436],[0,288,314,435],[0,289,314,435],[0,289,314,434],[0,289,313,433],[0,289,313,433],[0,290,313,432],[0,290,313,431],[0,291,313,431],[0,291,313,430],[0,292,313,429],[0,292,312,429],[0,291,312,428],[0,292,312,427],[0,292,310,427],[0,292,312,426],[0,293,312,425],[0,293,312,422],[0,293,312,422],[0,294,311,421],[0,294,311,420],[0,294,311,420],[0,295,311,419],[0,295,311,418],[0,295,311,418],[0,296,311,417],[0,296,311,416],[0,297,311,416],[0,297,311,415],[0,298,311,414],[0,298,312,414],[0,299,312,413],[0,299,312,412],[0,299,313,412],[0,300,313,411],[0,300,313,410],[0,300,314,410,520,524],[0,300,314,409,512,525],[0,301,315,408,505,525],[0,301,315,407,498,526],[0,301,315,407,490,527],[0,302,316,406,483,527,531,532],[0,302,316,405,475,528,530,531],[0,302,316,405,468,530],[0,303,317,404,462,530],[0,303,317,403,454,530],[0,303,317,403,447,530],[0,304,318,402,438,530],[0,304,318,401,430,531],[0,304,318,401,423,531],[0,304,319,400,415,531],[0,304,319,399,414,532],[0,303,320,399,414,533],[0,302,320,398,413,533],[0,302,320,397,413,534],[0,298,321,397,413,534],[0,294,322,396,412,535],[0,290,324,395,411,535],[0,286,326,395,411,536],[0,282,327,394,410,537],[0,280,329,393,409,537],[0,275,330,393,408,538],[0,270,332,392,408,538,542,543],[0,266,334,391,407,542],[0,262,335,391,406,542],[0,258,337,390,406,542],[0,258,339,389,405,542],[0,257,340,388,404,542],[0,257,342,388,403,543],[0,256,344,387,403,543],[0,256,345,386,402,543],[0,255,347,386,401,544],[0,255,348,385,401,544],[0,256,350,384,400,545],[0,257,352,384,399,545],[0,257,353,383,399,546],[0,258,355,382,398,546],[0,259,357,382,397,547],[0,260,358,381,396,548],[0,261,360,380,396,548],[0,261,362,380,395,549],[0,262,363,379,394,549],[0,263,365,378,394,550],[0,264,367,378,393,551],[0,265,368,377,392,551],[0,265,370,376,392,552],[0,268,371,376,391,555],[0,268,373,375,390,555],[0,269,389,555],[0,270,389,556],[0,271,388,556],[0,271,387,556],[0,272,387,557],[0,273,321,322,386,557],[0,273,319,324,385,557],[0,274,318,325,385,558],[0,275,317,327,384,559],[0,276,315,329,383,560],[0,276,314,330,382,560],[0,277,312,332,382,561],[0,278,311,334,381,561],[0,278,309,335,380,562],[0,279,308,337,380,563],[0,277,306,338,379,563],[0,277,305,340,378,564],[0,278,304,341,378,564],[0,279,302,341,376,565,569,570],[0,279,301,342,376,569],[0,282,299,343,375,569],[0,283,299,343,374,569],[0,281,299,344,373,570],[0,282,299,345,373,570],[0,282,298,345,372,570],[0,284,298,346,371,571],[0,287,298,347,371,571],[0,289,297,347,370,571],[0,292,297,348,369,572],[0,293,297,349,369,572],[0,293,296,350,368,573],[0,350,367,573],[0,351,366,573],[0,352,366,574],[0,352,365,575],[0,353,364,575],[0,354,364,575],[0,354,363,576],[0,355,362,576],[0,356,361,577],[0,359,361,578],[0,581],[0,580],[0,580],[0,581],[0,581],[0,581],[0,582],[0,583],[0,583],[0,583],[0,584],[0,585],[0,585],[0,586],[0,586],[0,587],[0,587],[0,588],[0,589],[0,589],[0,590],[0,590,593,594],[0,593],[0,593],[0,593],[0,594],[0,594],[0,594],[0,595],[0,595],[0,596],[0,596],[0,597],[0,597],[0,598],[0,598],[0,599],[0,600],[0,600],[0,601],[0,601],[0,602],[0,602],[0,606],[0,605],[0,605],[0,605],[0,605],[0,606],[0,606],[0,607],[0,607],[0,608],[0,609],[0,609],[0,610],[0,610],[0,611],[0,611],[0,612],[0,613],[0,613],[0,614],[0,614],[0,615,618,619],[0,618],[0,617],[0,617],[0,618],[0,618],[0,618],[0,619],[0,620],[0,620],[0,621],[0,621],[0,622],[0,623],[0,623],[0,624],[0,624],[0,625],[0,626],[0,626],[0,627],[0,627],[0,628,630,631],[0,630],[0,630],[0,630],[0,630],[0,631],[0,631],[0,632],[0,633],[0,633],[0,634],[0,634],[0,635],[0,635],[0,636],[0,637],[0,637],[0,638],[0,638],[0,639],[0,639],[0,640],[0,643],[0,642],[0,642],[0,643],[0,643],[0,644],[0,645],[0,646],[0,647],[0,648],[0,649],[0,650],[0,651],[0,652],[0,653],[0,654],[0,655],[0,656],[0,657],[0,658],[0,659],[0,660],[0,661],[0,662],[0,663],[0,664],[0,664],[0,665],[0,665],[0,666],[0,666],[0,667],[0,668],[0,668],[0,176,182,669],[0,174,187,669],[0,172,196,670],[0,170,199,671],[0,168,201,671],[0,166,203,254,271,303,306,672],[0,164,205,250,310,672],[0,163,207,248,311,673],[0,162,210,246,313,673],[0,161,214,243,315,674],[0,160,217,241,317,675],[0,160,225,235,318,675],[0,159,320,676,807,809],[0,159,322,676,805,810],[0,79,88,158,323,677,803,811],[0,76,92,158,325,677,801,812],[0,74,96,157,327,678,800,813],[0,72,100,156,328,679,798,814],[0,70,103,156,330,679,796,815],[0,69,105,155,332,680,794,816],[0,67,108,154,333,680,792,817],[0,65,110,154,335,681,790,818],[0,64,112,153,336,682,789,819],[0,62,113,152,338,682,787,820],[0,61,114,152,340,683,785,821],[0,59,115,151,341,683,783,822],[0,58,116,150,343,684,782,823],[0,56,117,149,344,684,781,825],[0,55,118,149,346,685,780,826],[0,53,119,148,348,686,780,827],[0,52,120,147,350,686,779,828],[0,51,121,146,351,687,778,829],[0,49,122,146,353,687,777,830],[0,48,123,145,355,688,776,830],[0,47,124,144,357,689,775,829],[0,46,125,144,359,689,774,828],[0,45,127,143,361,690,773,827],[0,44,128,142,362,690,772,826],[0,43,130,140,364,691,771,825],[0,42,366,692,770,824],[0,41,368,692,769,823],[0,40,370,693,768,822],[0,39,371,696,768,821],[0,38,373,697,767,821],[0,37,375,698,766,820],[0,36,377,698,765,819],[0,35,379,699,764,818]]};function Cn(e){let t=new DataView(e),n=0;function r(){let e=t.getInt16(n,!0);return n+=2,e}function i(){let e=t.getUint16(n,!0);return n+=2,e}function a(){let e=t.getInt32(n,!0);return n+=4,e}let o=a(),s=[],c=[];if(o<1||o>1e5)throw Error(`街区データの形式が異なります`);for(let e=0;e<o;e++){let e=a()/10,t=a()/10,n=r()/10,o=r()/10,c=i()/10,l=i()/10,u=r()/1e4,d=i(),f=i(),p=i(),m=[];for(let n=0;n<p;n++)m.push([e+r()/10,t+r()/10]);s.push({x:e,z:t,base:n,top:o,w:c,d:l,yaw:u,seed:d,usage:f,poly:m})}let l=a();for(let e=0;e<l;e++){let e=i(),t=i(),n=[];for(let e=0;e<t;e++)n.push([r()/8,r()/8]);c.push({seed:e,p:n})}if(n!==e.byteLength)throw Error(`街区の読み取りが完了しませんでした`);return{blocks:s,roads:c}}function wn(e,t,n,r,i,a=0){let o=n*.5,s=r*.5,c=Math.cos(i),l=Math.sin(i);return(a?[[-o+a,-s],[o-a,-s],[o,-s+a],[o,s-a],[o-a,s],[-o+a,s],[-o,s-a],[-o,-s+a]]:[[-o,-s],[o,-s],[o,s],[-o,s]]).map(([n,r])=>[e+n*c-r*l,t+n*l+r*c])}var Tn=(e,t)=>{if(e<Sn.x0||t<Sn.z0)return!1;let n=Math.floor((t-Sn.z0)/Sn.unit),r=(e-Sn.x0)/Sn.unit;if(n>=Sn.size||r>=Sn.size)return t>1700&&e>5840;let i=Sn.rows[n];for(let e=0;e<i.length;e+=2)if(r>=i[e]&&r<i[e+1])return!1;return!0},En=`fn humidity(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f)->vec4f{
  let h=c.w;
  let r=normalize(p-eye);
  let az=atan2(r.z,r.x);
  let band=clamp(.59+.251*sin(az*12.)+.19*cos(az*41.)+.083*sin(az*191.),.11,1.);
  let low=smoothstep(.0,.017,-r.y);
  let a=mix(vec3f(.097,.101,.156),vec3f(.131,.194,.337),era);
  let haze=vec3f(.097,.047,.012)*band*(1.-era)*low;
  let valley=1.-smoothstep(.003,.026,abs(r.y+.009));
  let shade=vec3f(.016,.024,.032)*era*valley*(band-.21);
  let dark=vec3f(.046,.059,.102);
  let mist=vec3f(.13,.147,.212);
  let distance=length(eye-p);
  let off=smoothstep(18000.,37200.,distance);
  let moon=mix(vec3f(.072,.112,.192),vec3f(.116,.176,.294),off);
  let elevation=p.y+250.+max(0.,(distance*distance-81000000.)/12742000.);
  let basis=abs(normalize(cross(dpdx(p),dpdy(p))));
  let shelter=1.-smoothstep(1.,16.,elevation);
  let wash=vec3f(.018,.031,.053)*shelter*era;
  let metalTint=(.93+.14*basis.x+.37*basis.y+.051*cos(elevation*.95))*(1.-.09*shelter);
  let variation=.97+.075*cos(az*98.+h*4.)+.034*sin(az*431.);
  let harbor=mix(dark,mist,off*.82)+haze*.43;
  let metal=step(1.99,h);
  let light=vec3f(.034,.062,.115)*variation*metal;
  let industrial=mix(harbor,moon,era)*mix(c.rgb,vec3f(1.),.24*off)*variation*metalTint+light*(1.-era)+wash;
  let rural=a*(.64+.38*h)*c.rgb+haze*.39+shade;
  return vec4f(select(rural,industrial,h>=.97),z);
}`,Dn=`fn lamps(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f)->vec4f{
  let v=k.xy*2.-1.;
  let imageSize=clamp(2.65*max(fwidth(k.x),fwidth(k.y)),.14,1.);
  let r=dot(v,v)/(imageSize*imageSize);
  let fade=exp(-3.2*r);
  let d=length(p-eye);
  let color=c.rgb*(.056+fade*1.81);
  let fog=vec3f(.066,.081,.117)*(.79-exp(-d*.000189));
  if(r>.839){discard;}
  return vec4f(color+max(vec3f(0.),fog),z);
}`,On=`fn beacon(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f)->vec4f{
 let q=k.xy-.5;
 let scale=clamp(length(fwidth(q))*2.74,.22,1.24);
 let rr=length(q)/scale;
 let core=exp(-rr*rr*107.);
 let skirt=exp(-length(q)*10.1);
 let scatter=exp(-22.*abs(q.x)-171.*abs(q.y));
 let pulse=select(1.,.53+.48*smoothstep(-.47,.53,sin(t*1.76+c.a)),c.a>.01);
 return vec4f(c.rgb*(.66*core+.069*skirt+.073*scatter)*pulse,1.);
}`;function kn(e,t,n){let r=new Y,i=new yn(24,[1960,5810,10900]),a=new Y,o=L(461010);for(let[e,t]of[14800,22400,37e3].entries()){let n=n=>{let r=n*.0023-2.55,i=.51+.43*Math.cos(r*4.6+.2),a=t+517*Math.sin(r*16.3+e),s=10+32*e+o()**2*6+i*(19*Math.sin(r*13+e)+21+9*Math.sin(r*42.3+e)+12*Math.cos(r*7))+6*Math.sin(r*73)+3*Math.cos(201*r)+2*Math.sin(415*r),c=a*Math.cos(r),l=a*Math.sin(r),u=e===2?s*1.54:s,d=[c,(on(c,l)&&e<2?-5:u)-sn(c,l)-250,l],f=[d[0],-385,d[2]],p=.91+.016*o();return{upper:d,lower:f,type:[p,p,p,.27*e+.16]}},i=n(0);for(let e=1;e<2262;e++){let t=n(e);r.quad(i.lower,i.upper,t.upper,t.lower,i.type),i=t}}r.mesh(e,J(`Kanto horizon`,En),`湾の彼方の陸地`,6,38);let s=[[1,.864,.64],[.71,.91,1.26],[1,.59,.23],[1.19,.303,.062],[.37,.57,1.39]];function c(e,t,n,r,a,o,s=!1){if(!s&&e*e+t*t>9400**2&&(on(e,t)||hn(e,t)))return;n-=sn(e,t);let c=B(H(Me([0,1,0],[e,0,t])),r*.5),l=[e,n-250,t],u=R(l,B(c,-1)),d=R(l,c);i.at(e,t).panel(u,d,R(d,[0,r,0]),R(u,[0,r,0]),[...B(o,a),0])}function l(e,t,n,r,i,o=0){if(e*e+t*t>9400**2&&on(e,t))return;let s=[e,n-250-sn(e,t),t],c=B(H(Me([0,1,0],s)),r*.5),l=R(s,B(c,-1)),u=R(s,c);a.panel(R(l,[0,-r*.5,0]),R(u,[0,-r*.5,0]),R(u,[0,r*.5,0]),R(l,[0,r*.5,0]),[...i,o])}for(let e=0;e<3280;e++){let e=o()*4.65-2.31,t=3870+o()*12940,n=Math.cos(e)*t,r=Math.sin(e)*t;if(Tn(n,r)||n<-1050&&r>4600)continue;let i=o()<.72?0:o()<.59?2:1,a=.24+o()**2*2.68,l=3+o()**1.82*24,u=4+o()*35;for(let n=0;n<u;n++){let n=t+o()*435-216,r=e+(o()-.5)*.064,u=Math.cos(r)*n,d=Math.sin(r)*n;if(Tn(u,d))continue;let f=o()<.67?i:Math.floor(o()*5),p=(.49+o()*.77)*n*.00116;c(u,d,l+o()**2*18,p,a*(.17+2.7*o()**3),s[f])}}let{size:u,unit:d,x0:f,z0:p,rows:m}=Sn;for(let e=100;e<u-90;e++){let t=p+d*e;for(let r of m[e]){let e=f+r*d;if(e>1e4||e<1910||Math.sin(e*.0037-t*.0034)<-.27||o()<.29)continue;let i=5+o()*5,a=3+o()*3,l=.22+o()**2*2.89,u=s[o()<.38?1:2];c(e,t,i,a,l,u),n(e,t,i,l,u)}}for(let e of t){let{x:t,z:n,w:r,d:i,base:a,top:u,seed:d}=e,f=I([0,0],[t,n]);if(f<437||f>6630||u<29||Math.min(r,i)<6)continue;let p=u-a>67,m=F((f-600)/3700),h=e.poly,g=(r,i)=>[t+Math.cos(e.yaw)*r-Math.sin(e.yaw)*i,n+Math.sin(e.yaw)*r+Math.cos(e.yaw)*i],_=d===57805&&Math.abs(t-1035)<90?[-1,1].map(e=>g(.36*r*e,.284*i*e)):h.length?h:wn(t,n,r,i,e.yaw),v=_[d%_.length],y=d%11!=3;if(p&&y){let e=_,t=d%e.length;c(v[0],v[1],u+1.44,1.32+f*57e-5,2.6+o()*6.5,[1,.019,.005]);for(let n of u>113?[t,(t+Math.floor(e.length/2))%e.length]:[t]){let[t,r]=e[n];l(t,r,u+2.15,Math.max(6.1,f*.0104),[5.4,.1,.027],d%3==0?d*.024:0)}}let b=d%6,x=.93+4*o()**2;if(b===1||b===4||p){let a=e.yaw+d%2*Math.PI*.5,l=Math.cos(a),f=Math.sin(a),h=(d%2?i:r)*.48,g=s[d%5],_=p?6:3;for(let e=0;e<_;e++){let r=(2*(e+.5)/_-1)*h;c(t+l*r,n+f*r,u+.19,1.01+m*2.91,x*(.37+.53*o()),g)}}}for(let e=0;e<328;e++){let t=o()*3.53-1.51,n=12700+o()*7790,r=.54+.29*Math.sin(t*13)+.17*Math.sin(t*58)+.173*Math.cos(t*107),i=o()**2*89+11+25*r,a=(.41+o()**1.5*3.71)*F((r-.143)/.69),u=s[Math.floor(o()*5)];for(let d=0;d<63;d++){let f=t+(o()-.5)*.074,p=n+o()*922,m=p*Math.cos(f),h=p*Math.sin(f),g=i+o()*26+11*Math.cos(f*139)+Math.sin(f*13)*17,_=o()<.34?u:s[Math.floor(o()*3)];d%9==0&&a>2.45?l(m,h,g,65,B(_,a*.42)):a>.121&&d%3&&c(m,h,g,5.64+o()*11.2,a*(.016+.74*o()**3),_),d===2&&r>.46&&i>67&&l(m,h,g+12,117,[4.46,.053,.014],e%4==2?e*.17:0)}}let h=new yn(28,[18e3,29600]),g=L(75193),{unit:_}=an;for(let[e,t]of an.rows.entries()){let n=an.z0+(e+.5)*_;for(let[e,r]of t.entries()){let t=e%2==0?1:-1,i=an.x0+(r+.5*t)*_,a=Math.hypot(i,n);if(i<-13600||a<10800||a>37100||n<-1500||!on(i-t*_,n))continue;let o=.48+.29*Math.sin(i*.003+n*.0012)+.26*Math.cos(n*.0072-i*.002);if(g()<.19)continue;let u=g()>.74,d=F((a-12500)/23900),f=.53+.64*g();for(let e=0;e<(o>.26?6:2);e++){let e=i+t*(39+g()**2*1180),r=n+(g()-.5)*106;if(on(e,r)||e*e+r*r>37500**2||hn(e,r))continue;let p=g(),m=a>21e3&&p>.964&&o>.34,_=m?4+g()*9:26+g()*69,v=m?46+g()*106:5+g()**2*(21+19*o),y=sn(e,r),b=(.87+g()*.17)*(.81+.19*d),x=h.at(e,r),S=[b,b,b,1+o];x.box([e,v*.5-254-y,r],_,v+8,m?_:_*.87,S,.19,[0,0,0,0],!0),m&&(c(e,r,v+1,a*39e-5,2.96,[1,.02,.006]),l(e,r,v+4,a*.005,[2.95,.046,.021]));let C=a*45e-5;if(g()<.58+o*.53){let t=s[g()<.31?g()<.7?1:3:u?0:2],n=C*(.58+.87*g()),i=(.21+1.93*g()**1.71)*f*(1-.39*d);c(e,r,v+.1,n,i,t),g()<.46&&l(e,r,v+n/2,a*.0038,B(t,i*.54))}}}}vn(h.at(6260,7990),(...e)=>c(...e,!0));for(let e=0;e<49;e++){let t=5200+g()*3930,r=5650+g()*3660,i=t<7960?.627:-.49,a=s[g()<.51?1:2],o=28+g()*44;for(let s=-4;s<5;s++){let u=t+Math.cos(i)*o*s,d=r+Math.sin(i)*o*s;if(Tn(u,d)||hn(u,d))continue;let f=(e%3?6:17)+.47*g(),p=.42+2.75*g();c(u,d,f,5.1,p,a),s%2==0&&l(u,d,f+2.5,42,B(a,p*.52)),n(u,d,f,p*.76,a)}}h.mesh(e,J(`Outer harbour`,En),`遠い埠頭`,6,34);for(let[e,[t,n]]of en.entries()){let[r,,i]=Zt(e*20-390,t,n);l(r,i,t,22,[2.38,2.14,1.66])}for(let e of[-285,285])for(let t of[-15,15]){let[n,,r]=Zt(e,125,t);l(n,r,120,49,[1.31,1.75,2.36]),l(n,r,72,36,[2.15,1.91,1.78])}i.mesh(e,J(`Quays at night`,Dn),`沖の灯と屋上灯`,4,8),a.mesh(e,yt(J(`Far halo`,On),!0),`屋上の赤い灯と遠い工業地帯`,4,3)}function An(e,t,n){if(e<311||t<112||e>453||t>242)return n;let r=Math.max(0,Math.abs(e-390)-36,Math.abs(t-184)-23);return P(21.64+.014*(e-385),n,F(r/19))}var jn=[0,0,0,6],Mn=[0,0,0,10],Nn=[0,0,0,8],Pn=[0,0,0,11],Fn=[0,0,0,9],In=[0,0,0,5],Ln=[[375,160],[394,168],[417,186],[425,146],[368,176],[379,197],[400,196],[436,175],[420,219],[394,247]];function Rn(e,t){let n=(e,n,r)=>[e,t(e,n)-251.1+r,n],r=L(25759),i=(e,t,r)=>{let i=389+23.4*Math.cos(e)*t,a=180+14*Math.sin(e)*t+.055*(i-389);return n(i,a,r)},a=(e,t,r)=>{let i=t*(.87+.228*Math.sin(3*e-.57)+.112*Math.sin(5*e));return n(376.6+12*i*Math.cos(e),194+6.3*i*Math.sin(e),r)};for(let t=0;t<82;t++){let n=t*Math.PI/41,o=(t+1)*Math.PI/41,s=e=>.99+.055*Math.sin(5*e)+.144*Math.cos(e*2+.9);e.tri(i(0,0,.18),i(n,s(n),.18),i(o,s(o),.18),Nn),e.tri(a(0,0,.29),a(n,1,.29),a(o,1,.29),Pn),e.quad(a(n,1,.29),a(o,1,.29),a(o,1.081,.61),a(n,1.081,.61),Mn);let c=.28+r()*.66,l=a(n,1.031,.42);e.rod([l[0],l[1]-.39,l[2]],[l[0],l[1]+c*.37,l[2]],c,Mn,5,c*.56,void 0,!0)}function o(t,r,i=!1){let a=[];for(let o=0;o<t.length;o++){let[s,c]=t[o],l=t[Math.max(0,o-1)],u=t[Math.min(t.length-1,o+1)],d=Math.atan2(u[1]-l[1],u[0]-l[0]),f=[-r/2,r/2].map(e=>n(s-Math.sin(d)*e,c+Math.cos(d)*e,.37));if(o){let[t,n]=a,[r,o]=f;e.quad(t,r,o,n,Fn);for(let[i,a]of[[t,r],[n,o]])e.quad(i,a,[a[0],a[1]-1,a[2]],[i[0],i[1]-1,i[2]],Mn);if(i)for(let n of[.085,.21])e.rod([t[0],t[1]+n,t[2]],[r[0],r[1]+n,r[2]],.092,Mn,4)}a=f}}o([[448,177],[443,179],[438,179],[432,178],[427,176],[421,173],[415,172],[412,173],[411,178],[412,184],[413,189],[410,195],[407,201],[407,205]],4,!0),o([[399,202],[400,197],[405,193],[407,188],[409,181],[407,176],[400,171],[391,167],[384,165],[375,163],[370,164],[367,168],[364,174],[363,180]],1.44),o([[397,200],[392,195],[383,189],[376,188],[369,191],[364,195]],1.36),o([[419,212],[425,218],[420,227],[412,234],[398,238],[394,245],[381,249],[368,247],[355,237],[339,235]],1.7);for(let t=0;t<3;t++)e.box(n(379,201.1+t*.52,.45+t*.27),24,.33,1.49,Mn,-.019);for(let[t,r]of Ln)e.box(n(t,r,.44),.44,1.12,.44,In),e.box(n(t,r,1.16),.415,.34,.415,jn),e.box(n(t,r,1.4),.64,.142,.64,Mn)}function zn(e){let t=L(3379612);for(let[n,r,i,a,o,s]of[[349,126,58,27,110,7],[412,147,29,20,52,7],[343,157,27,19,34,7],[433,195,9,26,42,5],[404,159,21,12,23,4],[403,250,30,17,49,7],[366,247,36,15,32,6],[376,192,13,7,38,2.18],[393,190,9,4,16,1.97],[318,149,16,16,22,4],[302,97,12,29,23,6],[369,168,15,10,29,3.31]]){let c=t()>.68;for(let l=0;l<o;l++){let o=t()*6.2832,l=Math.sqrt(t()),u=n+Math.cos(o)*l*i,d=r+Math.sin(o)*l*a;u>487-d*.243||u<245+d*.348||Math.hypot((u-389)/21,(d-180)/10)<1||e(u,d,s*(.37+.81*t()),c?.89:.24+.58*t(),.56+t()*.9)}}}var Bn=2048,Vn=2,Hn=new Uint8Array(Bn*Bn*2),Un=new g(Hn,Bn,Bn,E,k);Un.generateMipmaps=!0,Un.minFilter=C,Un.magFilter=x,Un.needsUpdate=!0;function Wn(e,t,n,r){let i=(e+810)/Vn-.5,a=(t+1310)/Vn-.5,o=Math.max(1,n/Vn),s=Math.max(0,Math.ceil(i-o)),c=Math.min(2047,Math.floor(i+o)),l=Math.max(0,Math.ceil(a-o)),u=Math.min(2047,Math.floor(a+o));for(let e=l;e<=u;e++)for(let t=s;t<=c;t++){let s=1-((t-i)**2+(e-a)**2)/(o*o);if(s<=0)continue;let c=Math.min(255,Math.round((r+Math.sqrt(s)*n)/1.5)),l=(t+e*Bn)*2;Hn[l]=Math.max(Hn[l],c),Hn[l+1]=Math.max(Hn[l+1],Math.round(255*Math.min(1,s*1.79)))}}var Gn=`fn earthwork(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,
    grain:texture_2d<f32>,s:sampler,trees:texture_2d<f32>,sc:sampler)->vec4f{
  let n=normalize(cross(dpdx(p),dpdy(p)));
  let r=normalize(eye-p);
  let near=textureSample(grain,s,p.xz*.091);
  let stain=textureSample(grain,s,p.xz*.023);
  let rake=textureSample(grain,s,p.xz*.0047);
  let reeds=smoothstep(.38,.77,stain.r+near.g*.41);
  let direct=clamp(.43+.57*abs(dot(n,normalize(vec3f(.61,.65,.33)))),.0,1.);
  let low=vec3f(.006,.018,.016)*(.49+.91*near.r);
  let ochre=vec3f(.041,.036,.042)*(.32+.82*near.r+.63*stain.r);
  var lit=ochre;
  let pale=vec3f(.09,.104,.113);
  if(c.a==1.){
    let uv=abs(k.xy);
    let dist=length(vec2f(uv.x,max(0.,uv.y-15.5)));
    let band=1.-smoothstep(.087,.27,min(abs(dist-15.71),abs(dist-16.63)));
    let d=abs(uv-vec2f(12.4,24.6));
    let edge=select(10.,d.x,uv.y<24.74);
    let end=select(10.,d.y,uv.x<12.53);
    let goal=abs(uv-vec2f(6.41,18.53));
    let line=min(min(edge,end),select(10.,uv.y,uv.x<12.52));
    let box=min(select(10.,goal.x,uv.y>18.53&&uv.y<24.6),select(10.,goal.y,uv.x<6.55));
    let field=1.-smoothstep(.052,.211,min(min(line,box),abs(length(uv)-4.17)));
    let gravel=vec3f(.029,.04,.033)*(.74+.31*near.r+.46*stain.r);
    let stripes=.88+.12*sin(1.07*k.y);
    let wash=exp(-abs(uv.x-19.)*.146-abs(fract((k.y+16.)/19.)-.19)*2.33);
    let markings=(.39*band+field)*smoothstep(.18,.64,near.r+.13);
    lit=mix(gravel*stripes,pale*1.94,markings);
    lit*=.28+.61*rake.r+.37*near.r;
    lit+=vec3f(.125,.077,.033)*wash*(.81+.56*near.r);
  }
  if(c.a==2.){lit=ochre*.65;}
  if(c.a==4.){lit=ochre*1.95;}
  if(c.a==5.){lit=vec3f(.023,.022,.026);}
  if(c.a==6.){lit=vec3f(2.5,.89,.154);}
  if(c.a==7.){lit=pale*1.61;}
  if(c.a>=8.){
    let course=fract(vec2f(p.x*.71,p.z*1.16))-.5;
    let edging=smoothstep(.44,.499,max(abs(course.x),abs(course.y)));
    let spots=exp(-.046*dot(p.xz-vec2f(394.,168.),p.xz-vec2f(394.,168.)))+exp(-.039*dot(p.xz-vec2f(400.,196.),p.xz-vec2f(400.,196.)));
    let light=vec3f(.081,.042,.012)*spots;
    lit=vec3f(.016,.032,.019)*(.31+.69*stain.r+.68*near.r)+light;
    if(c.a==9.){lit=ochre*1.68*(1.-edging*.36)+light;}
    if(c.a==10.){lit=vec3f(.064,.063,.063)*(.47+.89*near.r)+light;}
    if(c.a==11.){
      let glint=textureSampleLevel(grain,s,p.xz*vec2f(.061,.018)+t*vec2f(.0027,-.0011),.77).r;
      let line=exp(-abs(p.z-196.-1.41*glint)*.78);
      lit=vec3f(.003,.013,.028)+glint*glint*(.22+line)*vec3f(.063,.094,.152);
    }
  }
  let d=vec2f(p.x-126.,p.z-10.+.18*(p.x-126.));
  let q=atan2(d.y*1.89,d.x);
  let u=length(d/vec2f(22.1,11.7));
  let rim=1.341+.075*cos(q*3.)+.12*sin(q*2.+.47);
  let wash=exp(-8.47*abs(fract(8.*q/3.14159+.5)-.5)-abs(u-rim)*6.4);
  if(c.a==3.){
    // Broken lamp streaks follow the actual bank. The two families
    // of wavelets share the basin but move at different speeds.
    let w=vec2f(p.z-.218*p.x,p.x+.18*p.z);
    let wind=textureSampleLevel(grain,s,w*vec2f(.0043,.031)+vec2f(.00049,-.0027)*t,.81);
    let fine=textureSampleLevel(grain,s,vec2f(w.x-.36*w.y,w.y+.33*w.x)*vec2f(.017,.071)+vec2f(-.001,.0043)*t,1.17);
    let curl=wind.r-.51+.53*(fine.b-.5);
    let crest=clamp(.47+1.61*curl+.89*(fine.r-.5),.019,1.22);
    let sheen=exp(-abs(r.z+.091+.19*curl)*12.3);
    let fringe=1.-smoothstep(.51,1.06,u+stain.r*.13);
    let muted=vec3f(.002,.008,.013)+vec3f(.029,.052,.102)*sheen*(.23+.74*crest)*(.27+.73*fringe);
    let bankAngle=round(8.*q/3.14159)*.39269908;
    let radius=1.341+.075*cos(bankAngle*3.)+.12*sin(bankAngle*2.+.47);
    let offset=radius*vec2f(22.1*cos(bankAngle),11.7*sin(bankAngle));
    let source=vec2f(126.,10.)+vec2f(offset.x,offset.y-.18*offset.x);
    let heading=normalize(source-eye.xz);
    let shadow=p.xz-source;
    let along=-dot(heading,shadow)+curl*4.;
    let across=dot(vec2f(heading.y,-heading.x),shadow)+curl*.89;
    let lights=exp(-1.87*abs(across)-.21*abs(along))*(.041+crest*crest*crest)*smoothstep(-.2,1.1,along);
    let eddy=textureSampleLevel(grain,s,w*vec2f(.0067,.197)+curl*.017-vec2f(-.0031,.0087)*t,1.61);
    let fringeLight=smoothstep(.21,.74,eddy.r+curl*.27);
    let gleam=exp(-abs(.77*r.z+.026+.034*wind.r+curl*.04)*71.)*fringe;
    let amber=vec3f(.63,.224,.041)*lights*fringeLight+vec3f(.094,.124,.159)*gleam*crest*crest*fringeLight+vec3f(.002,.003,.004)*eddy.r;
    let moon=muted*(.46+.8*sheen)+vec3f(.024,.047,.073)*gleam*crest;
    return vec4f(mix(muted+amber,moon*occluded(trees,sc,p),era),z);
  }
  let power=vec3f(.46,.19,.049)*wash*(1.-smoothstep(1.44,1.97,u));
  let cold=mix(lit*.28,low,.29+.68*reeds);
  let weathered=select(cold,low*.35,c.a==6.);
  let wild=weathered*(.71+.61*stain.r)*occluded(trees,sc,p);
  return vec4f(mix(lit*direct+power,stratum(p,eye,wild,grain,s),era),z);
}
`,Kn=`// Occlusion by trees between the receiver and the broad eastern sky.
fn occluded(trees:texture_2d<f32>,s:sampler,p:vec3f)->f32{
  let uv=(p.xz+vec2f(810.,1310.))/4096.;
  if(min(uv.x,uv.y)<.0||max(uv.x,uv.y)>.996){return 1.;}
  let fall=vec2f(.91,.324)/4096.;
  let altitude=p.y+250.;
  let a=textureSampleLevel(trees,s,uv,.48).rg;
  let b=textureSampleLevel(trees,s,uv+fall*6.,.8).rg;
  let c=textureSampleLevel(trees,s,uv+fall*15.,1.24).rg;
  let d=textureSampleLevel(trees,s,uv+fall*25.,1.69).rg;
  let vis=smoothstep(vec4f(2.,4.,9.,13.),vec4f(6.,9.,17.,25.),vec4f(a.r,b.r,c.r,d.r)*382.5-altitude);
  let density=vis*vec4f(a.g,b.g,c.g,d.g);
  let shade=dot(density,vec4f(.61,.49,.24,.27));
  return max(.19,1.-shade);
}
// Low fog clings to the former parks and streets. At a ray's crossing of
// the humid layer sample the same patch, whichever surface it terminates on.
fn stratum(p:vec3f,eye:vec3f,radiance:vec3f,grain:texture_2d<f32>,s:sampler)->vec3f{
  let ray=p-eye;
  let d=length(ray);
  let range=smoothstep(270.,1370.,d);
  let h=p.y+250.;
  let air=1.-exp(-max(1.,d-252.)*.000097);
  let straight=mix(vec3f(.029,.051,.104),vec3f(.082,.118,.209),smoothstep(1710.,13510.,d));
  let x=eye.xz+ray.xz*min(1.,(eye.y+188.)/max(1.,-ray.y));
  let n=textureSampleLevel(grain,s,x*vec2f(.00051,.00079),1.27).r-.5;
  let l=textureSampleLevel(grain,s,x*vec2f(.0021,.0012)+n*.04,2.12).r-.5;
  let mistCell=textureSampleLevel(grain,s,p.xz*vec2f(.0027,.0041)+n*.47,2.).r-.5;
  let bank=clamp(.287+1.35*n+.67*l+.43*mistCell,.0,.79);
  let head=exp(-abs(h-24.-n*38.-l*14.)*.067);
  let contact=1.-smoothstep(19.+n*41.,56.+n*41.,h);
  let offshore=1.-.79*smoothstep(1900.,3900.,d);
  let water=range*bank*(.62*head+.69*contact)*(.37+.63*smoothstep(470.,1720.,d))*offshore;
  let blue=mix(vec3f(.043,.084,.158),vec3f(.098,.173,.321),clamp(.47+2.3*l+.46*n,0.,1.));
  // Low crowns stand in front of a cooler, more distant layer. Its
  // position varies along the shore and remains independent of the lens.
  let east=smoothstep(1310.,2890.,d);
  let depth=(.88-.76*smoothstep(33.+n*27.,135.+l*49.,h))*(.58+.46*east);
  let crest=smoothstep(1110.,2340.,d)*(1.-smoothstep(3150.,6530.,d));
  let layer=(.53+depth)*(.83+.47*mistCell+.29*l);
  let inScatter=vec3f(.008,.014,.026)*crest*layer;
  // A cool stratum over the low roofs. The upper silhouette keeps a
  // darker value than the same mass seen through the air at its base.
  let cap=1.-smoothstep(44.+83.*n,131.+55.*l,h);
  let ground=cap*smoothstep(1280.,2450.,d)*(.46+.49*east);
  let field=clamp(.57+n*1.19+l*.52+mistCell*.73,.12,1.2);
  let lift=ground*field*(1.-smoothstep(2880.,5730.,d));
  let inshore=smoothstep(2650.,6210.,d);
  let haze=mix(straight,vec3f(.088,.128,.231),.18*east+.57*inshore);
  let glow=vec3f(.041,.064,.102)*lift;
  let ext=air*(.82+.32*inshore);
  return mix(mix(radiance,haze,ext)+inScatter+glow,blue,water*.56);
}
`,qn=.405,Jn=Math.cos(qn),Yn=Math.sin(qn),Xn=218.3,Zn=-55.1,Qn=(e,t)=>[(e-Xn)*Jn+(t-Zn)*Yn,(t-Zn)*Jn-(e-Xn)*Yn],$n=(e,t)=>Math.hypot((e-126)/22.1,(t-10+.18*(e-126))/11.7),er=e=>.86+.115*Math.sin(3*e+.39)+.092*Math.sin(5*e)+.05*Math.cos(9*e),tr=e=>1.341+.075*Math.cos(e*3)+.12*Math.sin(e*2+.47);function nr(e,t,n,r){if(e<65||e>273||t<-114||t>46)return!1;let[i,a]=Qn(e,t);return!r&&Math.abs(i)<18+.27*n&&Math.abs(a)<33+.27*n||$n(e,t)<(r?.75:1.26)+.038*n}function rr(e,t,n){if(e<69||e>278||t<-139||t>58)return An(e,t,n);let[r,i]=Qn(e,t);return P(18.96,P(22.38,n,F(Math.max(Math.abs(r)-20.2,Math.abs(i)-34.3,0)/11.75)),F(($n(e,t)-1.45)/.87))}function ir(e,t,n){let r=new Y,i=L(8612),a=e=>[0,0,0,e],o=a(1),s=a(2),c=a(3),l=a(4),u=a(5),d=a(6),f=a(7),p=(e,t,n=0)=>[Xn+Jn*e-Yn*t,-228.28+n,Zn+Yn*e+Jn*t],m=18.42,h=33.1,g=r.count;for(let[e,t]of[[-18.42,-33.1],[m,-33.1],[m,h],[-18.42,h]])r.point(p(e,t),o,[e,t,0,0]);r.connect(g);let _=(e,t,n)=>{r.rod(e,[e[0],e[1]+t,e[2]],.079,n,4,.057)};for(let e of[-1,1]){r.box(p(e*m,0,-.94),.45,2,66.43,s,qn),r.box(p(0,e*h,-.94),37.14,2,.42,s,qn);for(let t=-6;t<=6;t++)_(p(e*m,t*h/6),4.65,u);for(let t=-4;t<=4;t++)_(p(m*t/4,e*h),4.65,u);for(let t of[.72,2.68,4.65])r.rod(p(e*m,-33.1,t),p(e*m,h,t),.047,u,3),r.rod(p(-18.42,e*h,t),p(m,e*h,t),.047,u,3);for(let t of[-1,1]){let n=p(2.66*t,e*24.6),i=p(2.66*t,e*24.6,1.94);r.rod(n,i,.064,f,4),r.rod(i,p(2.66*t,e*26.2),.042,u,3)}r.rod(p(-2.66,e*24.6,1.94),p(2.66,e*24.6,1.94),.064,f,4);for(let t=0;t<3;t++)r.box(p(e*17.6,e*16+t*3,.31),.61,.53,2.77,l,qn);for(let t of[-31,-14,9,27])_(p(e*18.83,t,-.12),4.26,u),r.box(p(e*18.83,t,4.17),.479,.24,.57,d,qn)}function v(e,t,r){let i=126+22.1*t*Math.cos(e),a=10+11.7*t*Math.sin(e)-.18*(i-126);return[i,n(i,a)-250-.71+r,a]}let y=er,b=tr;for(let e=0;e<112;e++){let t=e/112*Math.PI*2,n=(e+1)/112*Math.PI*2,a=y(t),o=y(n);r.tri(v(0,0,0),v(t,a,0),v(n,o,0),c),r.quad(v(t,a,0),v(t,a+.085,.26),v(n,o+.085,.26),v(n,o,0),s),r.quad(v(t,b(t),.16),v(n,b(n),.16),v(n,b(n)+.115,.16),v(t,b(t)+.115,.16),l);for(let e=0;e<3;e++){let e=v(t+i()*.06,a+.074*i(),.19),n=.22+.64*i();r.rod([e[0],e[1]-.42,e[2]],e,n,s,6,n*.79,void 0,!0)}if(e%7==0){let e=v(t,b(t),.11);_(e,.88,u),r.box([e[0],e[1]+.86,e[2]],.26,.37,.26,d,t)}}for(let e=0;e<2;e++){let t=e===0?.389:.734,i=e===0?119:174,a=e===0?-23:5,o=e===0?61:45;for(let e=-o/2;e<o/2;e+=2){let o=(e,r,o=.17)=>{let s=i+e*Math.cos(t)-r*Math.sin(t),c=a+e*Math.sin(t)+r*Math.cos(t);return[s,n(s,c)-250-.53+o,c]};r.quad(o(e,-2),o(e+2,-2),o(e+2,1),o(e,1),l),r.rod(o(e,-2,.96),o(e+2,-2,.96),.078,u,3),_(o(e,-2),.82,u),(e+.5)%8==0&&r.box(o(e,-2,.84),.24,.22,.29,d)}}Rn(r,n),r.mesh(e,J(`毛利池と運動場`,Gn+Kn,q(t).concat(q(Un))),`谷あいの庭と運動場`,6,5)}var ar=1536,or=.625,sr=240,cr=465,lr=new Uint8Array(ar*ar*2),ur=new g(lr,ar,ar,E);ur.generateMipmaps=!0,ur.minFilter=C,ur.magFilter=x;function dr(e,t,n){let r=Math.floor((e+sr)/or),i=Math.floor((t+cr)/or);return r<0||r>=ar||i<0||i>=ar?0:lr[(r+i*ar)*2+Number(n)]*.625}function fr(e){lr.fill(0),e.traverse(e=>{if(!(e instanceof _e)||e.material.name!==`Façades`)return;let t=e.geometry,n=t.boundingBox;if(!n||n.min.x>ar*or-sr||n.max.x<-240||n.min.z>ar*or-cr||n.max.z<-465)return;let r=t.getAttribute(`position`),i=t.getAttribute(`tint`),a=t.getAttribute(`detail`),o=t.getIndex().array;for(let e=0;e<o.length;e+=3){let t=o[e],n=o[e+1],s=o[e+2],c=r.getY(t),l=a.getZ(t);if(l>-.5||l<-9||l===-3||c!==r.getY(n)||c!==r.getY(s))continue;let u=(r.getX(t)+sr)/or-.5,d=(r.getZ(t)+cr)/or-.5,f=(r.getX(n)+sr)/or-.5,p=(r.getZ(n)+cr)/or-.5,m=(r.getX(s)+sr)/or-.5,h=(r.getZ(s)+cr)/or-.5,g=Math.max(0,Math.ceil(Math.min(u,f,m))),_=Math.min(1535,Math.floor(Math.max(u,f,m))),v=Math.max(0,Math.ceil(Math.min(d,p,h))),y=Math.min(1535,Math.floor(Math.max(d,p,h)));if(g>_||v>y)continue;let b=(f-u)*(h-d)-(m-u)*(p-d);if(Math.abs(b)<1e-6)continue;let x=(h-d)/b,S=(u-m)/b,C=(d-p)/b,w=(f-u)/b,T=i.getY(t),E=Math.min(1,4*(i.getW(t)%1)),D=Math.min(255,Math.ceil((c+250)/or)),O=Math.min(255,Math.ceil((T+(c-T)*E+250)/or));for(let e=v;e<=y;e++){let t=(g-u)*x+(e-d)*S,n=(g-u)*C+(e-d)*w,r=(e*ar+g)*2;for(let e=g;e<=_;e++,t+=x,n+=C,r+=2)t<-1e-7||n<-1e-7||t+n>1.0000001||(lr[r]=Math.max(lr[r],D),lr[r+1]=Math.max(lr[r+1],O))}}}),ur.needsUpdate=!0}function pr(e,t,n){let{x:r,z:i,yaw:a,base:o,top:s,w:c,d:l}=t,u=Math.cos(a),d=Math.sin(a),f=Math.sqrt(c*l),p=s-o,m=L(823),h=f*3.59;function g(e,t,n=0){let a=e*Math.PI*2/112,s=1-N(t/p)**3.8,c=(f*.498+4.65*s+n)/(Math.abs(Math.cos(a))**5.6+Math.abs(Math.sin(a))**5.6)**(1/5.6),l=c*Math.cos(a),m=c*Math.sin(a);return[r+u*l-d*m,o-250+t,i+d*l+u*m]}let _=(e,t=p)=>[0,t,e,0],v=e=>p-.85-6.25*Math.sin(e*4*Math.PI/112)**6,y=[-1,6,74,152,214,p-26,p-12,p];for(let t=0;t<112;t++){let a=h*t/112,o=h*(t+1)/112,c=v(t),l=v(t+1);for(let r=1;r<y.length;r++){let i=y[r-1],s=y[r],u=Math.min(s,c),d=Math.min(s,l),f=e.point(g(t,i),n,[a,i,h,t]);e.point(g(t+1,i),n,[o,i,h,t]),e.point(g(t+1,d),n,[o,d,h,t]),e.point(g(t,u),n,[a,u,h,t]),e.connect(f);let p=t%7==0&&r>=4&&t%28!=14;e.rod(g(t,i,.056),g(t,u,.056),.129,n,4,.129,_(p?-11:-5,i))}let u=g(t,c),d=g(t+1,l);e.rod(u,d,.58,n,5,.58,_(-10)),e.rod(g(t,c-1.27),g(t+1,l-1.27),.21,n,4,.21,_(-10));let f=g(t,c,-1.1),m=g(t+1,l,-1.1);e.quad(u,d,m,f,n,_(-5)),e.quad(f,m,g(t+1,p-11.95,-1.1),g(t,p-11.95,-1.1),n,_(-8)),e.tri(g(t,p-11),g(t+1,p-11),[r,s-261,i],n,_(-1));for(let r of[8,9,85,155,204,205,206,p-60,p-59,p-58,p-17])e.rod(g(t,r,.14),g(t+1,r,.14),r===8?.44:.19,n,4,r===8?.44:.19,_(-5,r));t%28==0&&(e.rod(g(t,c),g(t,c+1.43),.097,n,4,.097,_(-6)),e.box(g(t,c+1.55),.86,.74,.86,n,0,_(-3)))}for(let t=0;t<7;t++){let t=g(Math.floor(m()*112),p-11,-21);e.rod(t,V(t,[t[0],s-251,t[2]],.68+m()*.12),.11,n,4,.11,_(-5))}}function mr(e,t,n,r){let{x:i,z:a,base:o,top:s,w:c,d:l,seed:u,yaw:d}=t,f=s-250,p=Math.hypot(i,a),m=4*(r[3]%1),h=s-o,g=(e,t=h)=>[0,t,e,0],_=Math.max(2,Math.round(m*h/(Math.floor(r[3])%8==1?3.28:4.14))),v=L(7718+u),y=p<760||p<1760&&h>69,b=N(.41/m,.34,.89),x=N(Math.min(c,l)*.031,.22,.7);if(c<6.8||l<6.8)return;let S=(e,t)=>[e[0],f+t,e[1]],C=g(-13),w=g(-14),T=g(-15),E=g(-16),D=[i,f,a],O=.73+.16*v();e.box([i,f-h*(1-O*.5),a],c*.36,h*O,l*.33,r,d,C);for(let t=0;t<n.length;t++){let o=S(n[t],0),s=S(n[(t+1)%n.length],0),c=I(n[t],n[(t+1)%n.length]);if(c<2.4)continue;let l=H(z(s,o)),d=Math.atan2(l[2],l[0]),p=B(H(z(D,V(o,s,.5))),x),m=R(o,p),g=R(s,p),O=y?1:Math.max(1,_-11);for(let t=O;t<_;t++){let n=(t-_)*h/_,o=v();if(o<(u%4==0?.28:.105))continue;let s=R(m,[0,n,0]),c=R(g,[0,n,0]),l=V(s,c,o<.41?v()*.58:0),d=V(s,c,o<.46?1-v()*.29:1),p=[0,-b,0],y=[i,f+n,a];e.tri(l,d,y,r,w),e.tri(R(l,p),R(d,p),R(y,p),r,C),e.quad(l,d,R(d,p),R(l,p),r,w)}let k=Math.ceil(c/(y?7.4:13));for(let t=0;t<k;t++){let n=V(m,g,(t+.05)/k),i=v()>.48?0:Math.min(h*.21,h/_*3*v()),a=v()<.26?-.64:v()*2.37,o=v()>.53?C:w;e.box(R(n,[0,(a-i-h)/2,0]),.48,h+a-i,.47,r,d,o),a>0&&i===0&&y&&e.rod(R(n,[0,a,0]),R(n,[v()*.53,a+v()*3.2,v()*.42]),.117,r,3,.062,T)}if(c>8&&v()<.47){let t=V(o,s,v());e.rod(R(t,[0,.37,0]),R(t,[1.2,1.3+v()*2.4,-.44]),.23,r,4,.088,T)}if(y&&v()>.43){let t=V(o,s,v()),n=B(H(z(t,D)),1.02),i=N(h*.26,3,19)*(.53+.78*v());for(let a=0;a<5;a++){let o=R(R(t,n),B(l,a*.62)),s=R(o,[0,.64,0]),c=R(o,[(v()-.5)*1.98,-i*v(),(v()-.5)*1.39]);e.rod(s,c,.33+v()*.36,r,3,.075,E)}}}}function hr(e,t,n,r,i){let{x:a,z:o,top:s,base:c,seed:l}=t,u=s-c,d=Math.hypot(a,o);if(u<28||d>2870||u<71&&d>860||u<39&&d>520)return;let f=n.reduce((e,[t,r],i)=>{let a=n[(i+1)%n.length];return e+t*a[1]-r*a[0]},0)>0?1:-1,p=i===1,m=u>121,h=m||d<688,g=l%6,_=Math.max(1,Math.round(u/(p?3.28:4.14))),v=u/_;for(let t=0;t<n.length;t++){let i=n[t],a=n[(t+1)%n.length],o=I(i,a);if(o<4.9||o<10&&d>1050)continue;let s=Math.atan2(a[1]-i[1],a[0]-i[0]),y=Math.cos(s),b=Math.sin(s),x=b*f,S=-y*f;if((i[0]-35)*x+i[1]*S>89&&d>440)continue;let C=(e,t,n)=>[i[0]+y*e+x*n,c-250+t,i[1]+b*e+S*n],w=(n,i,a,o,c,l,u)=>{let d=[n,i,u,t];e.box(C(n,i,a),o,c,l,r,s,d)};function T(n,i,a,s){let c=[0,n,s,t];e.quad(C(.06,n,.036),C(o-.06,n,.036),C(o-.06,n,a),C(.06,n,a),r,c),e.quad(C(.06,n,a),C(o-.06,n,a),C(o-.06,n-i,a),C(.06,n-i,a),r,[0,n,s-1,t]),h&&e.quad(C(.06,n-i,a),C(o-.06,n-i,a),C(o-.06,n-i,.036),C(.06,n-i,.036),r,[0,n,-19,t])}let E=g===1||g===3||m;if(T(u-.26,.82,.52,-17),E){let e=.34+l%5*.086;if(w(o*.5,u-2.21,e*.48,o-.12,2.57,e,-19),h)for(let t=0;t<3;t++)T(u-1.37-t*.72,.168,e+.164,-17);(g===1||g===5)&&w(o*.5,u-3.51,e,o-.28,.28,.28,-21)}if(p||g===4){let n=p?1.146:.714,i=h?1:2;for(let a=2;a<_-+!!E;a+=i)if(T(a*v,.298,n,-17),p&&h){let i=a*v+.977;e.quad(C(.13,i,n),C(o-.13,i,n),C(o-.13,i-.859,n),C(.13,i-.859,n),r,[0,i,-20,t])}}else if(u>80)for(let e=12+l%6;e<_-4;e+=14+l%5){w(o*.5,e*v,.232,o-.064,1.56,.513,-19);for(let t of[-.67,.05,.75])T(e*v+t,.144,.626,-17)}let D=Math.max(2,Math.round(o/(p?7.26:g===5?10.47:5.76)));if(h||o>20)for(let e=0;e<=D;e++){let t=e%4==0||e===D;if(!h&&!t)continue;let n=o*e/D,r=p?1.23:t?.81:.431,i=p?.34:t?.668:.258;w(n,u*.51,.44*r,i,u*.98,r,t?-18:-17),t&&m&&g%2==1&&w(n-.057,u*.55,r,i*.33,u*.79,.13,-22)}if(m&&o>26&&g!==3){let e=o*(l%2?.14:.75);w(e,u*.5,.57,2.93,u,1.27,-18),w(e,u*.49,1.21,1.42,u*.964,.12,-19);for(let t=1;t<_-2;t++)w(e,t*v,1.29,1.49,.133,.21,-17)}}}function gr(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function _r(e,t,n,r){let{x:i,z:a,w:o,d:s,base:c,top:l,yaw:u,seed:d}=t,f=l-250,p=l-c,m=Math.hypot(i,a),h=L(4412+d),g=Math.cos(u),_=Math.sin(u),v=(e,t,n)=>[i+g*e-_*t,f+n,a+g*t+_*e],y=(e,t)=>{let[r,,i]=v(e,t,0);return gr(r,i,n)},b=(e,t=0,n=0)=>[t,p,e,n];function x(t,n,i,a,o,s,c){e.box(v(t,n,i+s/2),a,s,o,r,u,b(c),r[3]<8)}let S=m<510||p>109,C=d===23074;if(S)for(let t=0;t<n.length;t++){let i=n[t],a=n[(t+1)%n.length],o=I(i,a);if(o<.41)continue;let s=(i[0]+a[0])/2,c=(i[1]+a[1])/2,l=Math.atan2(a[1]-i[1],a[0]-i[0]);e.box([s,f+.41,c],o+.094,.93,.26,r,l,b(-5),r[3]<8),m<335&&e.box([s,f+.91,c],o+.068,.085,.39,r,l,b(-6),r[3]<8)}if(o<5||s<5||p<7)return;function w(e,t,n,r,i){if(y(e,t)&&y(e-n*.52,t-r*.52)&&y(e+n*.52,t+r*.52)&&y(e+n*.52,t-r*.52)&&y(e-n*.52,t+r*.52)&&(x(e,t,0,n+.33,r+.33,i*.15,-4),x(e,t,.07,n,r,i,-5),x(e,t,i+.07,n+.27,r+.27,.17,-6),S)){x(e,t+r*.5+.025,.14,n*.67,.093,i*.7,-9);let a=C?1:Math.floor(h()*4);if(a===0&&x(e,t+.14,i+.25,n*.45,r*.51,.61,-5),a===1){x(e,t+.14,i+.24,n*.68,r*.47,.23,-9);let a=Math.ceil(n*.86);for(let o=0;o<a;o++)x(e+n*.66*((o+.5)/a-.5),t+.14,i+.45,.17,r*.49,.11,-5)}if(a===2)for(let a=0;a<3;a++)x(e+n*.22*(a-1),t-.16,i+.25,n*.11,r*.56,.21,-5);if(a===3&&x(e-.21*n,t+.11*r,i+.25,n*.24,r*.62,.37,-7),m<344)for(let a=0;a<4;a++)x(e-n*.31+a*.206*n,t+r*.5+.08,.11,.07,.14,i*.81,-6)}}function T(t,n,i){y(t-i,n-i)&&y(t+i,n+i)&&y(t-i,n+i)&&y(t+i,n-i)&&(x(t,n,.018,i*1.99,i*1.74,.07,-4),x(t,n,.083,i*1.54,i*1.51,1.17*i,-5),x(t,n,.083+1.17*i,i*1.59,i*1.54,.108,-6),(m<421||C)&&(e.rod(v(t,n,.163+1.17*i),v(t,n,.223+1.17*i),i*.62,r,10,i*.62,b(-9),!0),e.rod(v(t,n,.217+1.17*i),v(t,n,.272+1.17*i),i*.45,r,8,i*.46,b(-4),!0),x(t+i*.77,n,.26,.087,i*1.28,.74*i,-9)))}let E=Math.min(o*.422,19),D=Math.min(s*.392,16),O=N(p*.069,1.23,5.4);if(C){w(13,-17,36,19,5.6),w(-27,-18,23,17,4.1),w(-.5,6.2,29,13.7,3.4);for(let e=0;e<3;e++)for(let t=0;t<12;t++)T(-38+t*5.88,-36.2+e*2.74,1.3);for(let e=0;e<11;e++)T(27+e%4*3.64,3+Math.floor(e/4)*3.57,1.4),T(-37+e%5*3.36,2+Math.floor(e/5)*3.39,1.37);for(let e of[-6.4,-28.72,17.5]){x(0,e,.02,77,2.3,.14,-7);for(let t of[-1,1])x(0,e+t,.15,77,.12,.1,-6);for(let t=0;t<=9;t++)x(-38.5+t*8.31,e,.16,.12,2,.057,-6)}for(let e of[-14,-11,36.6,38.1,-45,-43.2])x(e,-12,.17,.74,44,.57,-5),x(e,-12,.75,.72,44,.094,-6);for(let t=0;t<18;t++){let n=(t-8.5)*.137,i=(e,t,n)=>v(t*Math.sin(e),t*Math.cos(e)-11,n),a=n-.069,o=n+.069,s=[i(a,49,.25),i(a,56,.92),i(o,56,.92),i(o,49,.25)];e.quad(...s,r,b(-8)),e.rod(s[0],s[1],.19,r,4,.19,b(-6)),e.rod(s[1],s[2],.17,r,4,.17,b(-5));for(let t=1;t<4;t++)e.rod(i(a,49+1.75*t,.24+t*.17),i(o,49+1.75*t,.24+t*.17),.075,r,4,.075,b(-6))}return}if(w((h()-.5)*o*.31,(h()-.5)*s*.21,E,D,O),!S)return;let k=h()>.5?1:-1,A=Math.min(7,Math.floor(s*.295));for(let e=0;e<A;e++)T(o*.34*k,(e-(A-1)*.5)*2.17,Math.min(1.07,o*.089));if(y(-o*.31*k,0)&&s>10&&y(-o*.31*k,-s*.31)&&y(-o*.31*k,s*.31)&&(x(-o*.31*k,0,0,1.42,s*.69,.13,-7),x(-o*.34*k,0,.14,.29,s*.55,.36,-6),d%4!=0)){let e=-o*.24*k;if(x(e,0,0,.22,.22,5.76,-5),m<450)for(let t of[4.7,5.5])x(e,0,t,1.23,.15,.117,-6)}}function vr(){let e=2048,t=1024,n=new Uint8Array(e*t*4),r=L(31529);for(let i=0;i<t/16;i++){let t=r(),a=r(),o=2+Math.floor(r()*12),s=0,c=0,l=0;for(let u=0;u<e/16;u++){(!u||u%o===0||r()<.21)&&(s=r()<.065+.83*t**1.72?.32+.62*r()**2:0,c=.68*a+.32*r(),l=r()*.077);let d=r()>.115?s:0,f=r()<.28?1+Math.floor(r()*8):0,p=r(),m=1+Math.floor(r()*13);for(let t=0;t<16;t++)for(let a=0;a<16;a++){let o=4*((i*16+t)*e+u*16+a),s=a===0||a===15||t<2||t>=13,h=d*(.32+.47*t/13+.059*r());(t===10||t===11&&a>m)&&(h=d*1.5),t>12-f&&(h*=.38+t%2*.27),(a===m||a===m+1)&&(h*=.31),t<3+p*3&&a>3&&(h*=.19),d||(h=l*.033),s&&(h*=.007),n[o]=Math.min(255,h*255*(.67+.55*c)),n[o+1]=Math.min(255,h*255*(.92-.1*c)),n[o+2]=Math.min(255,h*255*(1.21-.75*c)),n[o+3]=s?17:Math.floor((.29+.62*p)*255)}}}let i=new g(n,e,t);return i.wrapS=i.wrapT=j,i.generateMipmaps=!0,i.minFilter=C,i.magFilter=x,i.anisotropy=4,i.needsUpdate=!0,i}var yr=[[42121,350.5,1466.35,207.3,15.22,14.59,1.92],[57805,349.6,1034.84,-44.92,75.89,76.79,-1.11],[28524,274.7,.42,6.91,84.29,82.88,2.75],[43251,273.8,182.96,-628.67,70.82,58.95,-2.39],[57889,271.8,1598.5,-789.68,72.85,125.14,-1.15],[56019,264.3,782.58,-463.58,91.87,24.5,1.9],[7890,262,1834.44,-700.31,85.83,63.28,-2.58],[43647,256,1001.64,-190.92,57.16,41.19,.63],[10652,236.1,1137.33,-350.49,52.46,52.45,-2.54],[1536,228.2,1745.96,-616.26,67.24,56.64,-1.15],[21260,223.3,939.16,-437.41,29.06,47.24,1.75],[64476,219.2,2875.51,-544.96,46.04,98.26,-1],[62944,218.4,1207,-1047.87,98.05,47.97,2.42],[13871,215.8,2760.63,-434.57,82.51,14.08,-1.08],[2529,215.7,1257.99,1694.72,72.36,66.52,.64],[60795,215.1,2990.89,-426.35,119.5,43.45,-.44],[29328,210.6,2841.58,589.03,80.13,67.29,2.18],[47595,207.1,1361.12,-706.46,80.01,74.74,2.05],[4243,204.1,2650.25,-1091.25,9.49,9.42,2.24],[32278,200.1,2447.91,631.1,44.45,68.07,1.68],[34662,197.4,1777.36,-186.13,33.78,34.8,1.73],[49105,196,999.85,-1038.1,82.84,81.07,3.04],[55348,195.7,4012.63,533.12,61.36,62.75,-.69],[24850,192.4,2680.58,258.82,36.53,58.96,-3.09],[30221,191.4,1878.57,-808.95,81.82,98.08,.35],[2161,188.1,55.14,-839.13,34.79,32.93,.66],[27485,186.2,1698.43,1225.73,68.2,39.2,-3],[46532,184.3,1201.02,1817.77,56.87,32.61,-1],[12692,183,1865.92,1629.75,74.82,64.03,2.66],[20710,182.8,844.99,-1035.12,53.72,30.81,2.87],[43163,181.6,3910.77,425.97,79.66,87.76,.28],[38790,180.8,2582.22,976.87,58.41,67.55,-1.18],[54058,179.4,1481.4,-1023.5,39.19,38.62,.76],[22119,179.1,2833.14,-420.33,69.41,26.78,-.98],[18979,176.6,2896.95,-285.8,132.61,19.57,3],[55403,175.7,2737.84,-307.88,55.01,48.95,-.86],[52961,175.3,232.65,2691.44,62.83,23.45,-1.43],[41924,174.4,1255.1,-464.95,54.7,54.41,-2.5],[54461,172.5,1998.75,2199.59,53.77,53.97,-1.18],[2353,172.3,2077.51,2124.05,61.43,54.16,2.86],[29143,170.8,2047.87,2283.31,43.55,53.83,.39],[19490,170.6,1558.7,2157.36,89.47,77.17,.24],[32083,170.6,1427.28,1732.63,28.42,28.61,-2.23],[56014,170.1,1812.28,1725.41,50.08,68.91,-2.22],[35405,170,979.6,-737.45,52.41,88.55,-2.55],[20452,169.8,1366.77,-561.45,47.99,20.62,2.03],[7592,168.5,504.1,-386.54,60.82,43.74,1],[54428,168.3,2757.39,-36.49,130.54,62.62,-1.29],[16277,168,1785.25,-332.46,38.58,39.03,-1.37],[47112,163.9,1912.98,2567.4,90.48,123.89,-1.18],[59603,161,2393.03,499.55,51.89,102.15,.13],[57729,159.2,1747.66,1511.77,80.62,59.38,1.07],[45586,156.5,1477.03,1862.21,73.9,39.4,2.66],[12656,155.9,1633.04,899.39,48.81,42.64,-1.46],[26847,155.5,808.08,-566.95,63.99,38.1,-2.57],[43378,155,98.28,176.9,80.03,40.89,-3.14],[19039,152.9,2640.1,778.61,6.15,6.13,-1.94],[23346,149.5,1198.48,-935.68,47.29,31.44,-1.4],[12159,148.3,2139.15,-1162.21,66.62,80.22,-2.68],[54922,145.8,2139.62,-1072.64,108.73,39.95,-2.75],[22900,144.5,136.47,2910.76,32.52,23.7,1.67],[49502,143,261.65,2506.65,64.05,41.3,1.71],[25809,142.2,2541.48,98.87,40.16,48.12,-1.31],[10160,141.1,172.94,-513.21,37.24,65.42,.77],[53238,140.8,1000.76,-539.07,56.05,44.13,1.78],[14471,140.4,2455.75,-952.74,68.93,22.14,-2.75],[18284,138.9,2838.42,-131.63,60.03,41.02,2.15],[49261,138.6,2386.97,863.08,59.6,30.14,-3.03],[36040,137.2,3.17,186.49,36.99,34.51,.25],[172,135.6,775.72,-388.55,35.01,34.73,-.38],[8955,133.4,992.43,-370.18,44.75,26.75,2.17],[2987,133.4,1316.33,-611.44,73.68,37.91,2.01],[21842,131.8,772.45,-416.84,20.15,8.52,-1.95],[2600,131.8,2271.02,-1094.16,64.08,33.85,.46],[18620,131.7,2734.66,400.27,109.68,47.54,1.79],[59851,131.3,2785.56,-197.79,117.76,53.09,-.94],[35782,131.2,2026.42,697.48,74.92,35.95,.04],[47609,130.2,2052.82,-6.69,36.76,52.06,1.94],[61704,128.1,919.82,646.53,56.24,38.92,-2.87],[12476,128.1,1970.54,1414.99,31.9,33.86,1.23],[57071,126.5,2349.28,-1126.24,58.35,34.88,.52],[4039,126,-59.7,-492.89,21.61,22.88,.84],[52457,126,1851.11,-1052.71,61.1,34.87,-2.75],[216,125.7,272.12,-589.71,49.35,34.15,-2.59],[51537,125.1,3037.32,486.9,86.07,73.08,-.95],[22918,124.1,2953.07,-598.31,86.07,30.8,2],[23445,123.6,257.81,749.4,40.71,39.51,2.2],[15012,123.5,1113.8,-366.43,32.84,7.21,2.14],[44422,123.2,-115.73,-448.75,21.07,15.7,2.47],[16017,123.1,1689.65,2387.94,34.37,43.7,-2.9],[18888,123.1,1124.31,-803.92,25.4,31.05,-.98],[52143,123,1733.02,-1005.68,29.92,36.98,-1.11],[3302,122.2,3147.78,-418.06,59.83,51.11,-.06],[56731,121.9,2364.71,1442.22,84.9,55.36,.36],[41183,121,2466.5,2234.47,37.35,20.41,-.01],[23746,120.8,116.8,2223.93,26.44,34.73,1.43],[46233,119.6,932.62,-1091.15,65.85,33.69,-1.84],[12123,119.4,533.71,1852.92,28.5,28.18,1.13],[6307,119.4,928.39,20.7,28.3,24.64,-2.68],[41749,119.4,2287.8,-965.2,38.24,61.17,1.94],[3174,118.7,2844.16,709.79,38.63,29.27,-.95],[27585,118.6,2152.55,1891.1,56.93,31.59,1.95],[15514,118.3,2951.99,510.22,65.75,28.8,-2.42],[7855,118.2,926.85,-849.4,43.72,27.42,2.2],[10141,118,925.11,-573.19,78.85,32.58,-1.65],[25023,118,1338.92,-98.47,25.28,62.91,-2.6],[57243,117.7,3131.31,518.73,39.6,26.87,-2.53],[55520,116.6,1614.57,557.49,50.1,49.69,1.86],[18673,116.6,2468.36,1200.42,151.14,61.43,2.37],[16042,115.6,1702.62,957.13,40.07,18.94,.11],[30165,115.5,1942.75,510.55,28.81,28.33,-1.56],[26179,115.1,1702.57,2928.18,30.08,76.05,-2.76],[50872,114.3,-189.11,-87.23,25.43,23.24,1.15],[7534,114,2658.45,381.55,35.32,41.97,1.8],[2916,113.4,179.87,-362.67,43.19,29.06,-.72],[51390,113.1,3524.84,-556.44,73.8,58.14,2.32],[58809,111.9,1482.58,-939.1,130.67,164.82,-2.37],[8306,111.4,2547.74,-915.94,72,20.34,.39],[4822,111.2,2291.36,-1020.64,70.13,17.43,.35],[11368,110.7,1830.18,1269.03,57.9,30.69,1.71],[7505,110.5,2014.94,-1112.55,44.13,26.58,-2.73],[50594,109.9,1.2,-518.04,75.95,48.63,-1.9],[38498,109.2,1011.8,-306.25,25.25,20.34,2.18],[53091,109.1,1863.56,-381.25,27.83,19.5,-1.22],[36920,107.2,910.03,-202.22,2.22,2.3,-2.52],[22876,106.8,1003.99,-955.26,9.49,9.48,.65],[32953,105.8,2550.24,-982.61,30.32,52.97,-2.74],[19888,105.6,2180.75,1815,24.09,23.74,-2.75],[18057,105.5,1303.04,366.98,16.59,33.78,-1.98],[42459,105.5,1669.24,-368.45,28.74,40.61,.55],[62371,105.4,1301.34,-543.15,28.47,36.6,2.34],[35126,105.4,2703.29,-264.2,21.92,59.37,-.15],[36337,105,2235,1837.56,24,24.98,1.96],[27832,104.2,1891.61,-242.12,59.69,40.89,.33],[53996,104.2,1593.77,-894.47,75.16,48.5,-.94],[4798,103.9,85.59,-152.67,46.18,25.18,-.49],[6928,103.7,1761.59,1119.15,41.18,59.01,-1.45],[60644,103.5,1675.14,1548.45,78.8,41.75,1.42],[44619,103.5,4102.36,-363.68,28.93,56.66,-2.32],[40846,103.1,473.21,1757.63,45.8,53,-2.71],[6102,102.8,1745.27,2540.67,26.72,21.96,-2.85],[65060,102.6,1627.12,2551.89,26.02,33.5,-2.89],[14542,102.5,1070.15,-646.95,34.49,33.32,.54],[6340,102,1901.84,1443.16,97.38,19.62,-.53],[6582,101.8,2990.51,795.24,145.14,80.8,-1.13],[10775,101.6,1551.44,1883.96,29.57,29.16,-2.05],[11528,101.5,2611.03,-201.38,66.69,43.99,-1.56],[54257,100.8,554.18,1924.03,25.05,33.04,1.04],[53756,99.5,1386.66,-340.74,31.78,52.34,.59],[39086,99.5,1636.66,-861.94,56.27,34.22,2.04],[16546,99.2,3079.58,574.93,44.67,26.74,2.19],[56130,98.8,2014.11,-382.17,26.18,35.93,1.92],[20863,98.5,2609.54,-1002.11,42.22,18.78,2.03],[1541,98.2,1513.3,2267.61,43.29,48.14,1.82],[16141,98.2,106.64,-564.26,74.94,49.34,2.34],[62535,97.2,379.29,1761.63,56.49,53.15,1.74],[9516,96.2,2953.95,-306.55,8.99,4.16,-.18],[63855,95.9,1909.81,1863.38,31.92,47.19,1.09],[3359,95.7,2716.25,-280.91,31.88,5.97,-1.72],[20544,95.5,1126.43,1975.74,28.8,33.41,.46],[20782,95.4,2388.9,988.41,15.6,54.24,-2.78],[53532,95.2,2088.39,-354.93,34.34,26.98,-1.21],[26916,95,3416.92,-435.4,3.4,7.04,-2.43]],br=`fn district(p:vec3f,eye:vec3f,prop:vec4f,k:vec4f,z:f32,epoch:f32,t:f32,st:vec2f,rooms:texture_2d<f32>,s:sampler,field:texture_2d<f32>,sf:sampler,trees:texture_2d<f32>,sc:sampler,tops:texture_2d<f32>,sr:sampler)->vec4f{
  const ruin:f32=EPOCH;
  let d=length(p-eye);
  let n=normalize(cross(dpdx(p),dpdy(p)));
  let seed=prop.x;
  let typ=floor(prop.w+.0001)%8.;
  let intact=select(fract(prop.w)*4.,1.,typ==6.||typ==7.);
  let data=fract(vec4f(seed)*vec4f(.137662,.03419,.1041,.1038));
  let floors=prop.z;
  let h=clamp(k.y/floors,0.,1.);
  let wall=k.z>0.;
  let low=typ==2.;
  let home=typ==1.;
  let business=typ==0.||typ==3.;
  let azabu=typ==3.;
  let freight=typ==7.;
  let far=typ==6.||freight;
  let cell=vec2f(select(select(1.94,3.81,home),2.87,low),select(3.28,4.14,business));
  let scale=vec2f(max(1.,round(k.z/cell.x)),max(1.,round(floors*mix(1.,intact,ruin)/cell.y)));
  let uv=vec2f(k.x/max(1.,k.z),h)*scale;
  let pixel=fwidth(uv);
  let at=fract(uv);
  let level=floor(uv.y);
  let floorNum=scale.y;
  let vertical=clamp(1.-pixel.x*.91,0.,1.);
  let across=clamp(1.-pixel.y*.92,0.,1.);
  let floorEdge=1.-smoothstep(.08,.13+pixel.y*.35,abs(at.y-.5));
  let pier=smoothstep(.075,.158,abs(at.x-.5));
  let room=textureSampleBias(rooms,s,(uv+floor(data.xy*51.))/vec2f(128.,64.),-.39);
  let rot=textureSampleLevel(field,s,vec2f(p.x+p.z,p.y)*.013+data.yz,2.).r;
  let roofNoise=textureSample(field,sf,p.xz*.018+data.xy);
  let detail=textureSample(field,sf,vec2f(p.x+p.y*.57,p.z-p.y*.45)*.078);
  let crimp=abs(dot(n,normalize(vec3f(-.84,.75,-.52))));
  let weather=clamp(.28+rot,0.,1.);
  let deep=select(vec3f(.0023,.0031,.0059),vec3f(.0043,.0069,.0124),ruin>.5);
  var base=mix(vec3f(.023,.032,.056),vec3f(.058,.047,.048),data.z*.66);
  base*=.36+.79*data.x+.28*data.w;
  // Cell-centred noise removes cladding in connected patches across
  // floor boundaries. Keep the slab edge out of the same discard mask.
  let banding=vec2f((p.x*.814+p.z*.457),p.y);
  let fractureNoise=textureSampleLevel(field,sf,floor(banding/vec2f(3.4,3.55))*vec2f(.017,.021)+data.xw,2.);
  let section=textureSampleLevel(field,sf,p.xz*.0074+data.zx,1.1);
  let cut=(.52*section.r+.28*rot+.2*fractureNoise.r);
  let shell=prop.w>=8.;
  let loss=clamp((1.-intact)*.16+.62*(.41-data.z)*.19+.79, .65,.89);
  if(ruin>.5&&shell&&k.z> -12.&&h>.76){
    if(cut>.755&&h>1.-(cut-.71)*1.13){discard;}
  }
  var radiance=vec3f(0.);
  var fracture=0.;
  if(wall){
    let division=select(.12,.24,home);
    let bal=(1.-smoothstep(division*.78,division+.15,at.y))*across;
    let footprint=clamp(min(k.x,k.z-k.x),0.,1.);
    let edge=1.-smoothstep(.05,.65,footprint);
    let stripe=select(.075,.29,home);
    let fin=(1.-smoothstep(stripe*.5,stripe,at.x))*vertical;
    let course=clamp(fin+bal+.52*edge,0.,1.);
    let occupied=mix(1.,smoothstep(.45,.92,room.a),.38);
    let l=fract((level+floor(data.x*61.))*.618);
    let unlit=select(1.,.042,l<.088||(level<2.&&business&&data.x<.4));
    let strip=select(.0,.84,abs(at.y-.82)<.064&&room.r>.08)*across;
    let light=select(vec3f(.93,1.,1.13),vec3f(1.,.735,.405),home||(low&&data.y>.6));
    let roomRate=select(select(.89,1.28,business),1.47,azabu);
    let floorPlan=fract(.914*data.w+floor((uv.y+.13)*.239)*.452+data.z*.437);
    let shut=mix(.383,1.17,smoothstep(.081,.43,floorPlan));
    let warmth=mix(.69,6.16,data.w);
    let floorLight=fract(.618*floor((uv.x+.39)*.251)+seed*.139+floor(uv.y*.332)*.315);
    let grid=mix(.54,1.,smoothstep(.06,.48,h))*unlit*mix(1.,(.42+1.08*floorLight),vertical*.62);
    let coolWing=fract(seed*.643+floor((uv.x+.35)*.173)*.273+floor(uv.y*.25)*.387);
    let office=mix(vec3f(1.21,.872,.48),vec3f(.55,.826,1.24),clamp(.69*coolWing+.55*data.x-.11,.0,1.));
    radiance=mix(light,office,.49)*room.rgb*(roomRate+strip)*warmth*grid*(1.-course*.78);
    if(low&&k.y<4.){radiance+=vec3f(.81,.40,.155)*data.x*data.x*(1.-fin)*floorEdge;}
    if(azabu){
      let serviced=1.-smoothstep(1.3,2.1,min(abs(k.y-205.),abs(k.y-floors+59.)));
      let upper=smoothstep(.75,.818,h);
      radiance*=mix(vec3f(1.07,1.12,1.23),vec3f(.76,.54,.366),upper)*(1.-.974*serviced);
      radiance*=.17+.83*smoothstep(8.6,12.,floors-k.y);
      radiance+=vec3f(.15,.27,.49)*((1.-across)*.12+fin*.38)*h;
    }
    if(home){
      let stack=1.-smoothstep(.03,.11,abs(k.x/k.z-.48));
      radiance=mix(radiance,vec3f(.54,.37,.17)*occupied*(1.-bal),stack*.7*data.y);
    }
    if(far){
      radiance=room.rgb*warmth*(.63+1.74*data.z);
      radiance+=vec3f(.092,.075,.054)*data.z*data.z;
      radiance*=mix(.31,1.13,smoothstep(.096,.66,data.z));
      radiance*=mix(vec3f(.71,.85,1.15),vec3f(1.31,.99,.61),smoothstep(.076,.812,data.y));
    }
    if(freight){
      let ports=1.-smoothstep(.06,.15+pixel.x*.064,abs(fract(k.x*.087)-.47));
      let bays=exp(-abs(k.y-4.31)*1.36)*ports;
      let roof=exp(-abs(k.y-floors+1.37)*1.14)*(.23+ports);
      let warm=mix(vec3f(1.,.47,.12),vec3f(.53,.84,1.),data.x);
      radiance=warm*(bays*3.44+roof*1.92)*(.053+data.w*data.w*2.67);
    }
    if(!far){
      // A lease spans several floors. Some continuous strips are masked
      // by blinds, others carry warm tungsten or much cooler office light.
      let warm=vec3f(1.37,.853,.52);
      let cool=vec3f(.529,.792,1.311);
      let palette=mix(warm,cool,smoothstep(.14,.76,.54*coolWing+.22*floorPlan+.41*data.y));
      radiance*=mix(vec3f(1.),palette,select(.83,.31,home))*shut;
      let line=1.-smoothstep(.06,.097+pixel.x*.39,abs(at.x-.144));
      let riser=step(.64,data.y)*step(.88,fract(seed*.017+floor(uv.x)*.618));
      radiance+=vec3f(.108,.16,.242)*line*riser*(.24+weather)*vertical;
      let band=step(.79,data.y)*step(.43,fract(level*.318+.171*data.x));
      let topFloor=1.-smoothstep(.018,.046,abs(h-.83));
      let coolFloor=(.8+.2*fract(seed*.1613+level*.137));
      let typeLight=mix(vec3f(.51,.85,1.36),vec3f(1.19,.84,.59),data.z);
      radiance+=typeLight*band*topFloor*floorEdge*.46*coolFloor;
      let fade=smoothstep(.0,.92,pixel.x);
      let faceTint=vec3f(.041,.064,.13)*pow(.66+.33*abs(n.z),5.)*h;
      let mullion=1.-smoothstep(.027,.093+pixel.x*.211,abs(at.x-.052));
      base+=faceTint*(.36+.66*weather)*(.61+.54*mullion);
      radiance*=mix(1.,.78+.51*coolWing,1.-fade);
      if(home){radiance*=vec3f(1.12,.972,.798);}
      if(azabu){radiance*=vec3f(1.37,1.29,1.037)*mix(.847,1.165,fract(floor(uv.x/7.)*.352));}
      radiance*=mix(1.11,1.57,smoothstep(540.,1880.,d))*(.77+.39*weather);
      // Cool fluorescent floors sit beside warmer occupied suites. Keep
      // the energy of subpixel windows in the filtered atlas.
      let key=mix(.39*data.y+.32*floorPlan+.29*coolWing,.24+.56*coolWing,select(.31,.78,azabu));
      let groups=mix(vec3f(.62,.82,1.26),vec3f(1.39,1.06,.66),smoothstep(.18,.68,key));
      let energy=dot(radiance,vec3f(.266,.614,.12));
      let bulb=mix(groups,vec3f(1.53,.99,.477),select(.14,.58,home||low));
      radiance=mix(radiance,energy*bulb,.45);
      let windowSide=.73+.67*data.z;
      let darkLot=select(.71,1.29,fract(.79*data.y+.773*data.x+.241*floorPlan)>.31);
      let contrast=mix(.73,1.22,smoothstep(.19,.82,energy));
      radiance*=contrast*mix(darkLot,windowSide,.44);
      if(ruin<.5){
        // Unoccupied upper windows reflect the blue sky. Ground floors
        // and recessed portions away from the reflections stay very dark.
        let glancing=pow(1.-abs(dot(n,normalize(eye-p))),2.);
        let panes=1.-course*.59;
        let glimmer=vec3f(.014,.026,.052)*panes*glancing*(.29+h);
        base=base*mix(.49,.929,smoothstep(.02,.77,h))+glimmer;
      }
      if(azabu){
        let upper=1.-smoothstep(.02,.183,abs(h-.632));
        let zone=1.-smoothstep(.009,.042,abs(h-.352));
        let suitePlan=fract(floor(uv.x*.11)*.212+floor(uv.y*.21)*.463);
        let warmSuite=vec3f(1.46,1.08,.619);
        let lounge=unlit*upper*step(.34,suitePlan)*(.29+.79*floorEdge)*(1.-.61*course);
        radiance=radiance*mix(vec3f(1.33,1.26,1.17),vec3f(1.08,1.,.79),h)
          +warmSuite*(.214*lounge+.121*floorEdge*zone*(1.-fin));
      }
    }
    let missing=max(0.,(rot-.46)*2.+(h-.85)*1.2);
    fracture=clamp(missing,0.,1.);
    let raw=mix(base*.32,base*1.29,course);
    let dark=mix(deep,raw,(.15+.76*occupied)*(.65+.26*crimp));
    base=mix(dark, mix(deep*.49,vec3f(.032,.044,.068)*(.42+crimp),course*.79+.083*occupied)*(1.12-.62*fracture),ruin);
    if(ruin>.5&&!far){
      let dislocation=.46*fractureNoise.r+.28*rot+.17*h+.22*section.r;
      let breach=dislocation+fractureNoise.g*.19;
      let damp=smoothstep(.52,.74,.59*section.r+.41*rot+.21*h);
      let growth=vec3f(.012,.035,.023)*(.76+detail.r)*(.58+.67*crimp);
      let repaired=mix(vec3f(.007,.014,.026),vec3f(.061,.075,.087),step(.69,fractureNoise.r));
      let cladding=mix(repaired,growth,damp)*(.22+.89*weather);
      base=mix(base,cladding,.07+.53*fractureNoise.r*fractureNoise.r+.19*damp);
      base*=.32+.91*weather+.27*section.r;
      if(shell&&breach>loss-.169&&course<.37){discard;}
      if(shell&&breach>loss-.069){discard;}
      if(!shell&&fracture>.67&&course<.29&&data.y>.1){discard;}
    }
  }else{
    let asphalt=k.z> -1.5;
    let moss=mix(vec3f(.008,.018,.014),vec3f(.041,.056,.067),roofNoise.g)*(.9+.21*crimp);
    let flags=vec2f(p.x*.47+p.z*.23,p.x*.23-p.z*.47);
    let tile=abs(fract(flags)-.5);
    let coping=1.-smoothstep(.012,.044,min(tile.x,tile.y));
    let mineral=(.53+.54*data.y+.59*roofNoise.r)*(.87+.12*detail.r);
    base=mix(vec3f(.019,.023,.036)*mineral,moss*(.53+detail.r),ruin);
    base*=1.-coping*.37*clamp(2.-d/385.,0.,1.);
    if(!asphalt){
      let diffuse=.49+max(n.y,.0)*.46+.31*crimp;
      var oxide=vec3f(.082,.085,.104);
      if(k.z== -4.){oxide=vec3f(.006,.008,.014);}
      if(k.z== -5.){oxide=vec3f(.053,.049,.057);}
      if(k.z== -6.){oxide=vec3f(.131,.144,.168);}
      if(k.z== -7.){oxide=vec3f(.071,.077,.084)*(.73+.38*coping);}
      if(k.z== -8.){oxide=vec3f(.041,.057,.091);radiance=vec3f(.195,.101,.043)*data.x;}
      if(k.z== -9.){oxide=vec3f(.019,.024,.032)*(.69+.31*sin(22.*p.y));}
      base=mix(oxide,oxide*.45+moss*.39,ruin)*diffuse*(.63+.59*detail.r);
      if(k.z== -13.){base=vec3f(.0014,.003,.006)*(.57+detail.r);}
      if(k.z== -14.){base=vec3f(.046,.053,.062)*mineral*(.44+.83*crimp);}
      if(k.z== -15.){base=vec3f(.041,.026,.023)*(.33+rot);}
      if(k.z== -16.){base=vec3f(.011,.029,.018)*(.52+1.08*detail.r);}
      if(k.z< -16.5){
        if(ruin>.5&&((breachMask(section.r,fractureNoise.r,rot,h)>.66)||(k.z< -19.5&&section.r<.64))){discard;}
        let steel=vec3f(.071,.084,.111)*(.59+.42*data.z)*(.57+crimp*.68);
        base=steel*mix(1.,.41,ruin)*(.58+weather*.7);
        if(k.z== -18.){base*=.41;}
        if(k.z== -19.){base*=.076;}
        if(k.z== -20.){base*=.205;}
        if(k.z== -21.){radiance=mix(vec3f(.68,.88,1.2),vec3f(1.29,.72,.29),data.y);}
        if(k.z== -22.){radiance=vec3f(.67,.503,.31)*(.34+data.y);}
      }
      if(k.z== -10.){radiance=vec3f(1.21,.96,.692);}
      if(k.z== -11.){radiance=vec3f(.49,.426,.334);}
      if(k.z== -3.){radiance=vec3f(4.9,.021,.008)*(.72+.28*sin(t*2.+seed));}
    }
  }
  if(!wall&&d<882.&&p.y< -95.){
    let q=(p.xz+vec2f(240.,465.))/960.;
    if(all(q>vec2f(.01))&&all(q<vec2f(.99))){
      let beam=vec2f(.91,.324)/960.;
      let l=vec2f(1.-ruin,ruin)*159.375;
      let a=dot(textureSampleLevel(tops,sr,q+beam*1.12,.22).rg,l);
      let b=dot(textureSampleLevel(tops,sr,q+beam*3.33,.74).rg,l);
      let c=dot(textureSampleLevel(tops,sr,q+beam*8.6,1.6).rg,l);
      let relief=vec3f(a,b,c)-p.y-250.;
      let dim=smoothstep(vec3f(.61,1.41,3.2),vec3f(1.73,3.1,7.6),relief);
      let shade=dot(dim,vec3f(.395,.32,.215));
      base*=1.-(.76+.19*ruin)*shade*(1.-smoothstep(603.,800.,d));
    }
  }
  let occlusion=.48+.52*smoothstep(0.,.69,h);
  let lit=base*occlusion*(.71+.61*crimp)*(.72+.44*weather);
  if(ruin>.5){
    let facing=dot(n,normalize(vec3f(-.386,.49,-.71)));
    let cold=pow(max(.0,facing),4.)*(.27+.73*data.y);
    let side=.135+.76*crimp+.58*cold;
    let glint=vec3f(.018,.025,.039)*pow(abs(facing),8.)*(.28+1.36*detail.r);
    let shelter=occluded(trees,sc,p);
    let slant=abs(dot(n,normalize(eye-p)));
    let silver=vec3f(.032,.052,.097)*pow(max(0.,1.-slant),2.)*(.37+rot)*h*h;
    let scar=smoothstep(.61,.79,.53*fractureNoise.r+.41*rot+.15*h);
    let returnLight=select(vec3f(0.),silver*(.17+.72*scar),wall&&floors>49.);
    let bevel=smoothstep(.43,.94,h)*smoothstep(13.,74.,floors);
    let beam=max(0.,dot(n,normalize(vec3f(.168,-.706,.82))));
    let catchLight=vec3f(.024,.039,.068)*beam*beam*(.28+1.19*scar)*bevel;
    let derelict=(lit*side*.74+glint*h*h+returnLight+catchLight)*mix(.19,1.,shelter);
    return vec4f(stratum(p,eye,derelict,field,sf),z);
  }
  let drift=exp(-abs(p.y+223.)*.012);
  let extinction=exp(-d*mix(.000079,.000133,ruin));
  let shore=exp(-d*.00061);
  let mist=vec3f(.062,.075,.121);
  let fog=(1.-extinction)*(.65+.3*drift)*mix(.94,.62,ruin);
  let trail=vec3f(.011,.023,.047)*ruin*drift*smoothstep(650.,2950.,d)*(.34+rot*.95);
  let light=radiance*(.69+.31*shore)*exp(-d*.000101);
  let excess=max(0.,dot(light,vec3f(.223,.703,.074))-.64);
  let diffuse=mix(light,light/(1.+.482*excess),select(.0,.813,wall));
  let city=lit*extinction*(1.-.24*ruin)+mist*fog+trail+diffuse*(1.-ruin);
  return vec4f(city,z);
}
fn breachMask(section:f32,fracture:f32,rust:f32,h:f32)->f32{
  return .34*section+.23*fracture+.326*rust+.19*h;
}
`,xr=new Map(yr.map(e=>[e[0],e]));function Sr(e){let{x:t,z:n,seed:r}=e;if(r===57805&&Math.hypot(t-1035,n+45)<130)return .955;let i=t>1480&&n>1040&&r%5<3;return r%11==1?.32:r%7==2||i?.64:r%3==0?.85:1}var Cr=`fn recede(p:vec3f,c:vec4f,k:vec4f,t:f32,w:f32,era:f32)->vec3f{
  let id=u32(c.x);
  let r=select(select(select(1.,.85,id%3u==0u),.64,id%7u==2u),.32,id%11u==1u);
  let drop=select(min(1.,fract(c.w)*4.),r,c.w==6.||c.w==7.);
  return vec3f(p.x,mix(p.y,c.y+(p.y-c.y)*drop,era),p.z);
}`;function wr(e,t,n,r,i){let a=r-n,o=t.length,s=[],c=(e,t)=>[e[0],t,e[1]];for(let l=0;l<o;l++){let u=t[l],d=t[(l+1)%o],f=I(u,d);f>.05&&(i[3]!==6&&i[3]!==7||Fe(u,d,f))&&e.panel(c(u,n),c(d,n),c(d,r),c(u,r),i,f,a,f,l),s.push(e.point(c(u,r),i,[0,a,-1,0]))}if(o===4)e.face(s[0],s[1],s[2]),e.face(s[0],s[2],s[3]);else for(let[n,r,i]of pe.triangulateShape(t.map(e=>new he(...e)),[]))e.face(s[n],s[r],s[i])}function Tr(e,t,n){let r=q(vr()).concat(q(n),q(Un),q(ur)),i=J(`Façades`,br.replace(`EPOCH`,`0.`).replaceAll(`discard;`,``)+Kn,r),a=J(`Ruins`,br.replace(`EPOCH`,`1.`)+Kn,r,Cr),o=new yn(24,[5e3,9500,15100]),s=J(`Weathered skyline`,br.replace(`EPOCH`,`1.`).replaceAll(`discard;`,``)+Kn,r,Cr),c=new yn(22,[410,784,1270,2170]),l=new yn,u=L(112224),d=[];function f(e,t){let{x:n,z:r,w:i,d:a,base:o,top:s,seed:u,poly:f,yaw:p}=e,m=s-o,h=[u,(e.ground??o)-250,m,t+Sr(e)*.25],g=l.at(n,r),_=s-250,v=Math.hypot(n,r),y=f.length>2?f:wn(n,r,i,a,p,t===3?10:m>109&&u%2?.081*Math.min(i,a):0);if((m>20&&v<574||m>43&&v<1255||m>66&&v<2580)&&(h[3]+=8,mr(c.at(n,r),e,y,h)),t===3){pr(g,e,h),d.push(e);return}wr(g,y,o-253,_,h),hr(g,e,y,h,t);let b=[0,m,-5,0];if((v<1070&&i>5&&a>5||m>56)&&_r(g,e,y,h),m>72){let e=m>168?1:2+u%3;y.forEach(([t,n],r)=>{r%e||r&&I(y[r-1],y[r])<4||(g.box([t,_+1.03,n],.31,1.74,.31,h,0,b),g.box([t,_+2.14,n],1.01+v*25e-5,.89+v*18e-5,1.01+v*25e-5,h,0,[0,m,-3,0]))})}d.push(e)}function p(e,t){f(e,t)}for(let e of t){let{x:t,z:n,seed:r,top:i,base:a,usage:o}=e;if(r===42121&&I([t,n],[1466,207])<100)continue;if(r===28524&&Math.hypot(t,n)<100){p({...e,top:43},1);continue}let s=xr.get(r),c=o===412||o===414||r%7==3?1:i-a<23?2:0;if(s&&I([s[2],s[3]],[t,n])<120){let[,t,n,o,l,u,d]=s;if(r===57805||r===43647){p({...e,top:a+33},2),p({...e,ground:a,x:n,z:o,poly:[],yaw:d,base:a+32,w:l,d:u,top:t},r===57805?3:1);continue}if(t-i>15&&l>13&&u>13){let r=a+Math.min(35,(i-a)*.59);p({...e,top:r},c),p({...e,ground:a,x:n,z:o,top:t-3,base:r-1,w:l,d:u,poly:[],yaw:d},c);continue}}e.w*e.d>12e3&&!e.poly.length&&i-a<12||p(e,c)}for(let[e,t,n,r,i,a]of[[788,-158,52,68,286,.52],[2360,425,56,71,195,.22],[2717,580,71,51,205,.6],[2280,1550,44,59,165,.77],[3e3,1140,45,45,116,.17]])p({x:e,z:t,w:n,d:r,top:i,yaw:a,poly:[],base:9,usage:412,seed:Math.floor(u()*62e3)},1);for(let e=0;e<34500;e++){let e=-2.13+u()*4.51,t=900+u()**1.32*20200,n=Math.cos(e)*t,r=Math.sin(e)*t;if(n>-420&&r>Math.max(-1090,-n*.6-710)&&n<3100&&r<3630||Tn(n,r)||Math.hypot(n,r)<1300)continue;let i=u(),a=12+u()*33,s=13+u()*33,c=n>=2930&&n<=7180&&r>-700&&r<3850,l=Math.sin(n*.0016+r*57e-5)*Math.cos(r*.0031-n*88e-5),d=9+i**4*38+16*u()+Math.min(26,t/630),f=c?7+i*16:d+(l>.4&&u()<.064&&t<1e4?74:0),p=[Math.floor(u()*65535),-252,f,6],m=wn(n,r,a,s,Math.sin(r*.002)*.44+.18*u());if(t>9400&&(on(n,r)||hn(n,r)))continue;let h=sn(n,r);if(p[1]-=h,gn(n,r)){let e=7+p[0]%174*.1,t=wn(n,r,a*1.46,s*.81,n<7960?.627:-.49);if(t.some(([e,t])=>Tn(e,t)||hn(e,t)))continue;wr(o.at(n,r),t,p[1],p[1]+e,[p[0],p[1],e,7])}else wr(o.at(n,r),m,p[1],f-252-h,p)}return l.mesh(e,i,`街区`,4,2,!0,a),o.mesh(e,i,`遠郊の街区`,4,4,!0,s),c.mesh(e,a,`床版とコア`,5,3,!0),fr(e),d}function Er(){let e=1024,t=new Uint8Array(e*e*4),n=L(11311),r=new Float32Array(e*e);function i(i,a,o,s,c,l,u){for(let d=Math.max(l,Math.floor(a-s));d<Math.min(l+256,a+s);d++)for(let l=Math.max(c,Math.floor(i-s));l<Math.min(c+256,i+s);l++){let c=d*e+l,f=(l-i)/s,p=(d-a)/s;if(f*f+p*p>1)continue;let m=Math.sqrt(1-f*f-p*p),h=o+m*s;if(h<r[c])continue;r[c]=h;let g=Math.max(0,-.53*p+.52*f+.24*m),_=u*(.17+.81*g+.412*n())*(.33+.67*m);t[c*4]=Math.min(255,255*_),t[c*4+1]=Math.min(255,h*1.52),t[c*4+2]=Math.min(255,198*Math.max(0,g-.25)**2),t[c*4+3]=255}}for(let e=0;e<16;e++){let t=e%4*256,r=(e>>2)*256,a=.68+n()*.35,o=6.28*n(),s=4+e%6,c=e%4,l=[.62,1.08,.92,1.03][c],u=Array.from({length:s},(e,t)=>[o+(t+n()*.64)*Math.PI*2/s,55+n()*46,.56+.49*n(),n()*.42+.71]);for(let e=0;e<85;e++){let[o,d,f,p]=u[e%s],m=e<s?1:Math.sqrt(n()),h=Math.sqrt(1-m*m)*.74+f*.27,g=o+(n()-.5)*(.29+.61*(1-m)),_=t+128+Math.cos(g)*d*m*l+(n()-.5)*13,v=r+128+Math.sin(g)*d*m*a+(n()-.5)*16,y=(6.4+n()*(c===0?13:21))*(1.26-.43*m),b=(.99+.41*n())*(.39+.44*h+.25*(_-t-v+r)/100)*p;i(_,v,h*76,y*.75,t,r,b*.57);for(let e=0;e<25;e++){let e=n()*6.28,a=Math.sqrt(n()),o=Math.sqrt(1-a*a),s=_+Math.cos(e)*a*y,c=v+Math.sin(e)*a*y,l=b*(.55+.41*o+.44*Math.cos(e+1.35)),u=h*76+y*o;i(s,c,u,y*(.18+n()*.22),t,r,l);for(let e=0;e<10;e++){let e=15*n()-7,a=(n()-.5)*14,o=l*(.61+n());i(s+a,c+e,u+4,1+n()*2.41,t,r,o),i(s+a*1.35,c+e*1.29,u+5,1.25,t,r,o*1.51)}}}}let a=new g(t,e,e);return a.generateMipmaps=!0,a.minFilter=C,a.magFilter=x,a.needsUpdate=!0,a}var Dr=`fn branch(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,field:texture_2d<f32>,s:sampler)->vec4f{
  let n=normalize(cross(dpdx(p),dpdy(p)));
  let bark=c.rgb*(.34+.98*abs(dot(n,normalize(vec3f(.48,.81,.36)))));
  return vec4f(stratum(p,eye,bark,field,s),z);
}`,Or=`fn leaves(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,atlas:texture_2d<f32>,s:sampler,grain:texture_2d<f32>,sf:sampler,trees:texture_2d<f32>,sc:sampler)->vec4f{
  let tile=vec2f(c.r,c.g);
  let leaf=textureSampleBias(atlas,s,(k.xy+tile)*.25,-.37);
  if(leaf.a<.42){discard;}
  let dist=length(p-eye);
  let vitality=c.b;
  let d=max(0.,1.-dist*.00032);
  let shadow=pow(leaf.g,1.41);
  let shade=vec3f(.0034,.0064,.0101)+vec3f(.006,.009,.008)*leaf.r;
  let bright=mix(vec3f(.047,.078,.054),vec3f(.125,.112,.043),vitality);
  let moon=vec3f(.006,.021,.027)*leaf.g+bright*leaf.r*leaf.r*shadow*1.31+vec3f(.19,.31,.34)*leaf.b*leaf.r;
  let dark=shade+bright*(.21+vitality)*.41*leaf.r*leaf.g;
  let hazy=mix(vec3f(.089,.115,.164),vec3f(.101,.153,.244),era);
  let bank=1.-exp(-dist*mix(.000089,.000141,era));
  if(era>.5){
    let peak=textureSampleLevel(grain,sf,p.xz*.21,clamp(log2(.0016*dist),0.,4.)).r;
    let side=clamp(.42+k.x*.57-k.y*.63,.14,1.);
    let cold=vec3f(.002,.009,.015)*leaf.g+vec3f(.036,.086,.055)*leaf.r*leaf.r*shadow;
    let species=mix(vec3f(.92,1.,1.23),vec3f(1.1,1.,.88),vitality*vitality);
    let pool=textureSampleLevel(grain,sf,p.xz*vec2f(.0023,.0041),1.4).r;
    let crest=smoothstep(.438,1.19,leaf.r*.569+leaf.b*1.12+peak*.44);
    let rim=vec3f(.102,.158,.174)*crest*(.31+1.07*peak)*(.26+.74*leaf.g);
    let frost=textureSampleLevel(grain,sf,p.xz*vec2f(.013,.017),1.32).r;
    let litter=mix(vec3f(.68,.932,1.04),vec3f(1.02,1.11,.94),smoothstep(.32,.79,.66*frost+.44*vitality));
    let stone=clamp(.52+1.49*(frost-.51)+.31*peak,.21,1.18);
    let canopy=mix(cold,moon*.47,vitality*vitality)*1.18+shade*.56+rim*stone;
    let upper=smoothstep(410.,940.,dist);
    let mantle=canopy*c.a*species*litter*(.43+.76*side)*(.31+1.37*pool)*(1.+upper*.31);
    let shelter=occluded(trees,sc,p+vec3f(0.,.91+leaf.g*5.2,0.));
    let under=1.-smoothstep(.05,.73,k.y);
    let reach=smoothstep(511.,927.,dist)*(1.-smoothstep(1780.,2590.,dist));
    let crown=leaf.r*(.36+leaf.g*.33+leaf.b*.49);
    let lagoon=vec3f(.041,.069,.031)*crown*(.19+1.4*under)*reach;
    let tip=(.17+1.07*leaf.g)*smoothstep(.21,.64,leaf.r+.18*peak)*smoothstep(.23,.93,side);
    let silver=vec3f(.086,.092,.061)*tip*reach*(.16+.84*under)*(.39+.69*pool);
    let transmitted=(mantle*(.64+.53*under+.18*leaf.g)+lagoon+silver)*mix(.32,1.,shelter);
    return vec4f(stratum(p,eye,transmitted,grain,sf),z);
  }
  let l=dark*c.a;
  let h=exp(-pow((p.y+213.)*.041,2.));
  let channel=sin(p.x*.036+p.z*.013)+cos(p.z*.017+p.x*.008);
  let fog=era*max(.0,.53+.41*channel)*h*(.019+.24*(1.-d));
  return vec4f(l+hazy*(bank*.61+fog),z);
}`;function kr(e,t,n,r,i,a){let o=new Y,s=new yn(22,[417,765,1290,2270,3690]),c=J(`Forest canopy`,Or+Kn,q(Er()).concat(q(i),q(Un))),l=L(172903),u=L(16211),d=new yn(18,[643,1190,2100]);function f(e,t,n,r,i,a){let o=d.at(e,t),c=[e,n-251,t],l=[.013,.014,.016,0],f=u()*6.28,m=r*(u()-.48),h=[e+m*Math.cos(f),n-250+i,t+m*Math.sin(f)],g=R(c,B(z(h,c),.43+u()*.24));o.rod(c,g,r*.087,l,4,r*.054),o.rod(g,h,r*.053,l,3,r*.014);for(let e=0;e<4;e++){let t=f+e*2.399,n=r*(.67+u()*.69),i=R(h,[Math.cos(t)*n,r*(u()-.71)*1.26,Math.sin(t)*n]),c=R(g,B(z(i,g),.51));c[1]-=.27*r,o.rod(g,c,r*.038,l,3,r*.024),o.rod(c,i,r*.024,l,3,r*.009),p(s,i[0],i[2],r*(.47+.36*u()),i[1]+250,a,.53+u()*.51)}p(s,h[0],h[2],1.07*r,n+i,a,.69+.48*u())}function p(e,t,i,a,c,u,f,p=!1){if(r(t,i)&&c<61&&a>4.25&&Math.sin(t*.016-i*.007)>.67)return;let m=e===s,h=(l()-.5)*.84,g=Math.cos(h),_=Math.sin(h),v=[Math.floor(l()*4),Math.floor(l()*4),u,f];if(!p&&nr(t,i,a,m))return;m&&(a*=1+.142*N((Math.hypot(t,i)-275)/612));let y=dr(t,i,m);if(y>0){if(!m||c<y-.51*a)return;c=Math.max(c,y+1.085*a+.23)}m&&Wn(t,i,a*.928,c);let b=[t,c-250,i],x=H(z([37,1.6,1.9],b)),S=H(Me([0,1,0],x)),C=Me(x,S),w=R(B(S,a*g),B(C,a*_)),T=B(R(B(S,-a*_),B(C,a*g)),e===o?1:.79+.5*u),E=(e,t)=>R(b,R(B(w,e),B(T,t))),D=e instanceof Y?e:e.at(t,i);if(m&&t*t+i*i<278784&&a>1.83){let e=R(b,B(x,a*.48)),r=D.point(e,v,[.5,.5,0,0]);for(let[e,t]of[[-1,1],[1,1],[1,-1],[-1,-1]])D.point(E(e,t),v,[.5+.5*e,.5-.5*t,0,0]);for(let e=0;e<4;e++)D.face(r,r+1+e,r+1+(e+1)%4);let o=y||n(t,i);if(c-o>a*.45&&c-o<a*2.7+2){let e=d.at(t,i),n=[.012,.014,.017,0],r=[t+a*.1*_,o-250.88,i+a*.1*g];if(e.rod(r,b,a*.047,n,3,a*.023),a>3.6&&t*t+i*i<115600){let t=R(r,B(z(b,r),.34));for(let r of[-1,1])e.rod(t,E(r*.61,.22),a*.029,n,3,a*.009)}}}else D.panel(E(-1,1),E(1,1),E(1,-1),E(-1,-1),v)}function m(e,t,r,i,a,o,s){for(let c=0;c<o;c++){let o=l()*6.28,c=Math.sqrt(l()),u=t+Math.cos(o)*i*c,d=r+Math.sin(o)*a*c,f=s*(.31+.9*l()**1.4);p(e,u,d,f,n(u,d)+f*.98,l(),.55+.64*l())}}for(let[e,t,n,r,i,a]of[[1585,420,228,237,600,12],[1332,206,64,118,202,9],[1764,248,117,155,345,12],[533,132,119,84,270,10],[381,71,90,56,95,10],[116,18,76,53,206,8],[481,861,181,215,375,12],[740,-112,135,111,230,14],[119,323,66,79,150,8],[1376,922,163,89,215,12]])m(o,e,t,n,r,i,a),m(s,e,t,n*1.21,r*1.19,i*1.03,a*(e<800?1.12:1.51));for(let e of t){let{x:t,z:n,w:r,d:i,base:a,top:c}=e,u=I([t,n],[0,0]);if(u>2650||u<58||Math.min(r,i)<6.2)continue;if(l()<.28){let e=l()*Math.PI*2;p(o,t+Math.cos(e)*r*.67,n+Math.sin(e)*i*.72,3+l()*4.9,a+5.6,l(),.53)}let d=c-a>=75;if(d&&l()<.23||!d&&l()<(u<675?.5:.23))continue;let f=e.ground??a,m=f+(c-f)*Sr(e),h=N(Math.min(r,i)*.325,2,d?6.1:8.2),g=d?8:2+Math.floor((r+i)*.032);for(let e=0;e<g;e++){let e=l()*6.28,a=.42*l(),o=h*(.31+.81*l());p(s,t+Math.cos(e)*r*a,n+Math.sin(e)*i*a,o,m+o*.51,l(),.52+.58*l())}}for(let e=0;e<39400;e++){let e=l()*3.11-1.29,t=83+2850*l()**.78,i=t*Math.cos(e),a=t*Math.sin(e);if(Tn(i,a)||a<-1100)continue;let o=Math.sin(i*.009+Math.sin(a*.016))+Math.cos(a*.0061+i*.0016),c=Math.sin(a*.027+i*.041+o)+Math.sin(i*.021-.036*a);if(o+c<-.37&&l()<.76)continue;let u=(3.56+l()**1.52*10.58)*(.91+o*.16+c*.087)*(.68+.5*N(t/850));if(r(i,a)&&(c<.58||l()<.8)||Math.hypot(i-1466,a-207)<59&&u>14)continue;let d=n(i,a)+u*(.94+.93*l())*(1+.21*c-.12*o)+3.1,f=.52+o*.186+.67*l();if(p(s,i,a,u,d,l(),f),l()<.63)for(let e=0;e<3;e++){let e=l()*6.28;p(s,i+Math.cos(e)*u,a+Math.sin(e)*u,u*(.43+.27*l()),d-u*l()*.66,l(),f*(.58+.31*l()))}}for(let e of t){let{x:t,z:n,w:r,d:i,top:a,base:o,seed:c,yaw:l}=e,d=Math.hypot(t,n),m=a-o;if(d>3500||d<76||Math.min(r,i)<8)continue;let h=e.ground??o,g=h+(a-h)*Sr(e);if(m>64&&c%5!=1){let e=Math.min(9,Math.round((r+i)*.057));for(let a=0;a<e;a++){let e=r*(u()-.5)*.79,o=i*(u()-.5)*.66,m=t+e*Math.cos(l)-o*Math.sin(l),h=n+o*Math.cos(l)+e*Math.sin(l),_=2.2+u()*Math.min(4.6,.117*i);a===0&&d<1760&&c%3!=0?f(m,h,g-1.4,_*.72,_*1.81,.36):p(s,m,h,_,g+.34*_,u()*.86,.58+u()*.53)}}else if(m<36&&d<1430&&c%17==3&&Math.min(r,i)>12){let e=3+u()*4.26;f(t,n,g-.9,e,e*(1.2+u()*1.35),u())}}for(let{axes:e,samples:t,w:n,elevated:r}of a){let i=r?.83:1.34;for(let r=1;r<t.length;r+=4){let[a,o,c]=t[r];if(Math.sin(.031*a+.027*c)+Math.cos(c*.082-a*.023)<.33||Math.hypot(a,c)>2470)continue;let l=e[r],d=u()>.5?1:-1,f=.17+u()*.43,m=i*(1.46+3.4*u()**2);for(let e=0;e<4;e++){let e=R(t[r],B(l,(.29+u()*.21)*d*n)),i=m*(.36+u()*.81);p(s,e[0]+u()*6-3,e[2]+u()*6-3,i,o+250+i*.64,f,.54+.68*u())}}}let h=L(378401);for(let e=0;e<51;e++){let t=(e+.52*h())*2*Math.PI/51;if(Math.sin(t*3+.6)+Math.cos(t*5.2)<-.79)continue;let r=h()>.71,i=Math.max(0,.7*Math.cos(t*5+.19)+.43*Math.sin(t*7-.61));for(let e=0;e<6;e++){let e=t+(h()-.5)*.22,a=er(e)+.052+h()*(tr(e)-er(e)-.092),s=126+22.1*a*Math.cos(e),c=10+11.7*a*Math.sin(e)-.18*(s-126),l=.48+h()*(.91+i)*(.61+.51*h());p(o,s,c,l,n(s,c)+l*.73-.61,r?.95:.31+h()*.23,.84+h()*.82+i,!0)}}zn((e,t,r,i,a)=>p(o,e,t,r,n(e,t)+r*1.06-.35,i,a));let g=new Uint8Array(495616),_=L(974832),v=(e,t)=>Math.floor(e/4)+Math.floor((t+1100)/4)*704;for(let e of t){let{x:t,z:n,w:r,d:i,top:a,base:o,yaw:s}=e;if(t<335||t>2580||n<-825||n>1560)continue;let c=e.ground??o,l=Math.hypot(r,i)*.5+3,u=Math.min(255,Math.ceil(c+(a-c)*Sr(e))),d=Math.cos(s),f=Math.sin(s);for(let e=Math.floor((t-l)/4);e*4<t+l;e++)for(let a=Math.floor((n-l)/4);a*4<n+l;a++){let o=e*4+2-t,s=a*4+2-n;if(Math.abs(o*d+s*f)>r*.5+2.49||Math.abs(s*d-o*f)>i*.5+2.49)continue;let c=v(e*4,a*4);g[c]=Math.max(g[c],u)}}for(let[e,t,i,a,o]of[[1236,97,175,91,34],[1309,315,131,142,44],[1503,263,129,197,46],[1081,201,72,106,18],[942,157,142,95,22],[1100,427,117,113,47],[898,574,175,76,24],[796,319,142,147,32],[632,723,84,113,21],[1159,-371,196,84,18],[1469,576,271,96,37],[1302,972,241,105,27],[995,846,88,81,11],[1691,249,85,142,24],[1672,633,126,160,23]])for(let c=0;c<o;c++){let o=_()*6.283,l=Math.sqrt(_()),u=e+Math.cos(o)*i*l,d=t+Math.sin(o)*a*l,m=.17+.72*_(),h=_()*.71;for(let e=0;e<7;e++){let t=_()*6.283,i=25*_(),a=u+Math.cos(t)*i,l=d+Math.sin(t)*i;if(r(a,l)||Math.hypot(a-1466,l-207)<55||g[v(a,l)]>0)continue;let y=5+3.74*h+6.81*_(),b=n(a,l),x=b+y*(1.4+_()*.69),S=.77+.73*_()+h*.34;e===0&&c%5==1?f(a,l,b,y*.63,x-b,m):p(s,a,l,y,x,m,S);for(let e=0;e<3;e++){let t=o+e*2.09,n=y*(.28+.54*_());p(s,a+Math.cos(t)*n,l+Math.sin(t)*n,n*.83,x+(.74-_())*y,m,S*(.71+.46*_()))}}}let y=J(`Branch shadows`,Dr+Kn,q(i));d.mesh(e,y,`屋上の木立の幹`,5,4),o.mesh(e,c,`芝公園・大使館・並木`,4,7),s.mesh(e,c,`樹海・屋上林`,5,7)}var Ar=[[-53,1],[-37,2.9],[5,2.5],[52,1],[103,1.8],[176,4],[262,4.25],[319,4.1],[367,3.8],[396,2.9],[443,2.6],[492,-.7],[525,-2.5],[600,-5.4],[644,-6.04],[670,-8.3],[751,-10.5]],jr=Math.sqrt(.75);function Mr(e){let t=1;for(;t<Ar.length-1&&Ar[t][0]<e;)t++;let[n,r]=Ar[t-1],[i,a]=Ar[t],o=Ar[Math.max(0,t-2)],s=Ar[Math.min(t+1,Ar.length-1)],c=(e-n)/(i-n),l=1-c;return P(r,a,c*c*(3-2*c))+(i-n)*l*c*(l*(a-o[1])/(i-o[0])-c*(s[1]-r)/(s[0]-n))}function Nr(e){let t=Mr(e);return[jr*e+.5*t,-155-.5*e+jr*t]}var Pr=[2.37,5.99,9.61,13.23],Fr=15.04,Ir=15.92;function Lr([e,t]){let n=jr*e-.5*(t+155);if(n<-53||n>751)return;let r=.5*e+jr*(t+155)-Mr(n);if(Math.abs(r)>=Ir)return;let i=Rr.find(([e,t])=>n>=e-1.4&&n<=t+1.4),a=i?Math.abs(n-i[0])<Math.abs(n-i[1])&&i[0]>-53?i[0]-1.4:i[1]+1.4:n,o=Mr(a)+Math.sign(r||1)*16.83;return[jr*a+.5*o,-155-.5*a+jr*o]}var Rr=[[-53,-28],[22,40],[169,178],[222,233],[289,302],[313,326],[340,351],[380,399],[436,446],[475,489],[503,511],[515,526],[615,626],[645,652]];function zr(e,t){let{samples:n,axes:r,streetY:i}=e;if(!i)return;let a=(e,t)=>{let a=n[e][0]+t*r[e][0],o=n[e][2]+t*r[e][2];return[a,i(a,o)+.036,o]},o=(e,n,r,i)=>{t.quad(a(e,n-r),a(e+1,n-r),a(e+1,n+r),a(e,n+r),i)},s=[.28,.271,.253,2],c=[.331,.176,.063,2],l=[.175,.164,.152,2];for(let e=0;e<n.length-1;e++){let t=e-53;if(!Rr.some(([e,n])=>t>=e&&t<n)){for(let t of[-1,1])if(o(e,t*.44,.086,c),o(e,t*Fr,.09,l),(e+2)%12<6)for(let n=1;n<4;n++)o(e,t*(Pr[n]+Pr[n-1])*.5,.088,s)}}}function Br(e,t){let n=jr*e[0]-.5*(e[2]+155),r=jr*t[0]-.5*(t[2]+155);if(Math.max(n,r)<-53||Math.min(n,r)>751)return;let i=.5*e[0]+jr*(e[2]+155)-Mr(n),a=.5*t[0]+jr*(t[2]+155)-Mr(r),o=Ir;if(Math.min(i,a)>=o||Math.max(i,a)<=-15.92)return;if(Math.abs(a-i)<1e-6)return[0,1];let s=(-15.92-i)/(a-i),c=(o-i)/(a-i);return[Math.max(0,Math.min(s,c)),Math.min(1,Math.max(s,c))]}function Vr(e){let t=[],n=[],r=0;for(let i=0;i<=804;i++){let a=i-53,[o,s]=Nr(a),c=Nr(a-.5),l=Nr(a+.5);n.push(H([l[1]-c[1],0,c[0]-l[0]])),i&&(r+=Math.hypot(o-t[i-1][0],s-t[i-1][2])),t.push([o,e(o,s),s])}return{samples:t,axes:n,length:r,w:Fr*2,elevated:!1,streetY:e,avenue:!0}}function Hr(e,t,n){let{axes:r,samples:i,w:a}=e,o=e.length/(i.length-1),s=[-r[0][2],0,r[0][0]],c=[],l=[];for(let e=-12;e<i.length;e++){let n=e<0?R(i[0],B(s,e*o)):i[e],a=r[Math.max(0,e)];if(e>=10){c.push(n),l.push(a);continue}let[u,,d]=R(n,B(a,-2.52*F((10-e)/11))),f=6.1*F((-e-7)/4);c.push([u,t(u,d)-250+.61-f,d]),l.push(a)}for(let e=6;e<24;e+=3)for(let t=1;t<3;t++)c[e+t][1]=P(c[e][1],c[e+3][1],t/3);for(let e=11;e<=22;e++){let t=c[e-1],n=c[e+1];l[e]=H([n[2]-t[2],0,t[0]-n[0]])}let u=(e,t,n)=>R(R(c[e],B(l[e],t)),[0,n,0]),d=a*.5,f=[.205,.081,.034,1],p=[.045,.043,.054,0],m=[.024,.028,.041,0],h=[.756,.687,.566,4],g=[2.86,1.05,.21,4];for(let e=0;e<24;){let t=e+(e<6?1:3),r=n.count;for(let[r,i]of[[e,-d],[t,-d],[t,d],[e,d]])n.point(u(r,i,0),f,[(r-12)/3,i,a,10]);n.connect(r),n.quad(u(e,-.27,.06),u(t,-.27,.06),u(t,.27,.069),u(e,.27,.069),m),n.rod(u(e,0,.22),u(t,0,.22),.14,[.61,.29,.11,4],3);for(let r of[-1,1]){let i=r*d;if(n.quad(u(e,i,-2.9),u(t,i,-2.9),u(t,i,.62),u(e,i,.62),p),n.rod(u(e,i,.53),u(t,i,.53),.211,g,3),t-e>1&&n.rod(u(e,i*.5,.064),u(t-1,i*.5,.064),.081,h,3),t===12||t===21){n.rod(u(t,i,.51),u(t,i,5.3),.112,m,3),n.rod(u(t,i,5.3),u(t,i-r*1.96,5.3),.115,m,3);let e=Math.atan2(l[t][2],l[t][0]);n.box(u(t,i-r*1.96,5.3),.491,.35,1.04,[4.16,1.15,.209,3],e),n.box(u(t,i-r*1.96,5.54),.564,.138,1.125,p,e),n.box(u(t,i,.51),.3,.62,.386,m,e)}}e=t}return{...e,axes:l,samples:c,length:e.length+12*o,seedLength:e.length,gradedUntil:28}}var Ur=`fn sidewalk(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  grain:texture_2d<f32>,s:sampler,trees:texture_2d<f32>,sc:sampler)->vec4f{
  let layer=textureSampleLevel(grain,s,p.xz*.044,1.7);
  let lamp=c.a>1.5;
  let oxide=vec3f(.011,.018,.014)*(.57+1.21*layer.r);
  let dark=oxide*occluded(trees,sc,p);
  let dry=select(c.rgb*(.27+.96*layer.r),c.rgb,lamp);
  return vec4f(mix(dry,stratum(p,eye,dark,grain,s),era),z);
}`;function Wr(e,t,n,r,i){let a=new yn(16,[366,690]),o=L(82811),s=new Set,c=new Y,l=new Y,u=[.072,.061,.063,0],d=[.021,.019,.021,0],f=([e,t],n)=>[e,r(e,t)-251.1+n,t],p=document.createElement(`canvas`);p.width=p.height=48;let m=p.getContext(`2d`),h=m.createRadialGradient(24,24,0,24,24,24);h.addColorStop(0,`#0000ef`),h.addColorStop(.23,`#0000a3`),h.addColorStop(.59,`#000034`),h.addColorStop(1,`#000000`),m.fillStyle=h,m.fillRect(0,0,48,48);let g=[],_=[];for(let{p:e,seed:r}of t.roads){if(Math.hypot(...e[0])>1080)continue;let t=r%5==0?[.724,.863,1.16,2]:[1.57,.61,.18,2];for(let r=0;r<e.length;r++){let i=e[r],m=e[(r+1)%e.length],h=I(i,m);if(h<4||h>205)continue;let v=Math.ceil(h/6.4),y=a.at(i[0],i[1]),b=e=>[P(i[0],m[0],e),P(i[1],m[1],e)];if(Math.hypot(...i)<470&&h>7)for(let e=0;e<v;e++){let t=f(b(e/v),.19),n=f(b((e+1)/v),.19),r=Br(t,n);r?(c.rod(t,n,.16,u,3),r[0]>.001&&l.rod(t,V(t,n,r[0]),.16,u,3),r[1]<.999&&l.rod(V(t,n,r[1]),n,.16,u,3)):y.rod(t,n,.16,u,3)}if(!(h<9||o()<.26))for(let e=9*o()+3;e<h;e+=19+11*o()){let r=b(e/h),[i,a]=r,l=Math.floor(i/14)+Math.floor(a/14)*2048;if(s.has(l))continue;s.add(l);let u=7.1+7*o(),m=4.31+o()*1.63;n.drawImage(p,i-u,a-u,2*u,2*u);let v=Lr(r),x=(e,n)=>{Math.hypot(...e)<570&&n.rod(f(e,-.61),f(e,m),.073,d,3,.047);let r=f(e,m),i=.37+Math.hypot(...e)*34e-5;n.box(r,i,.25,i,t)};v?(x(r,c),_.push({p:v,post:x})):(x(r,y),g.push(r))}}}for(let{p:e,post:t}of _)g.some(t=>I(e,t)<6.5)||(t(e,l),g.push(e));for(let[e,t]of Ln)n.drawImage(p,e-9,t-9,18,18);let v=J(`Low street lamps`,Ur+Kn,q(i).concat(q(Un)));a.mesh(e,v,`足元の路地`,6,11),l.count&&l.mesh(e,v,`大通りの路肩`,4,11),c.count&&c.mesh(e,v,`大通りの旧境界`,5,11)}function Gr(){let e=document.createElement(`canvas`),t=2048;e.width=t,e.height=t;let n=e.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,t,t),n.scale(t/9600,t/9600),n.translate(-1630,1330),n.globalCompositeOperation=`lighter`;function r(e,t,r,i,a){let o=e-35,s=t-4,c=Math.hypot(o,s);if(c<1880||c>10400||t<-1400||i<.29)return;let l=c*(r+1.4)/(254.4+r),u=1/(1+c*81e-6),d=N(i*.28,.06,1)*u,f=a.map(e=>Math.round(255*N(d*e))),p=c*.041+r*2.56;n.save(),n.translate(e-o*l/c,t-s*l/c),n.rotate(Math.atan2(s,o)),n.scale(p,6.7+c*93e-5+r*.12);let m=n.createRadialGradient(0,0,0,0,0,1);for(let[e,t]of[[0,.97],[.28,.49],[.56,.185],[1,0]])m.addColorStop(e,`rgba(`+f.join(`,`)+`,`+t+`)`);n.fillStyle=m,n.fillRect(-1,-1,2,2),n.restore()}let i=new ce(e);return i.flipY=!1,i.anisotropy=4,{cast:r,texture:i}}var Kr=`fn shore(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,noise:texture_2d<f32>,s:sampler,blocks:texture_2d<f32>,b:sampler,jetties:texture_2d<f32>,sj:sampler,trees:texture_2d<f32>,sc:sampler)->vec4f{
  let a=normalize(p-eye);
  let r=length(p-eye);
  let q=p.xz;
  let f=textureSample(noise,s,q*.0039);
  let g=textureSample(noise,s,q*.00093);
  let plan=textureSample(blocks,b,(q+vec2f(1100.,1300.))/4750.);
  let water=vec2f(q.x*.653+q.y*.757,-q.y*.653+q.x*.757);
  let spec=textureSampleBias(noise,s,water*vec2f(.0031,.00051)+vec2f(t*.008,.0),-.43);
  let ripple=textureSampleBias(noise,s,water*vec2f(.00065,.00017)-vec2f(t*.003,.0),-.27);
  let reach=length(fwidth(q));
  let L=textureSample(noise,s,q*.00015);
  let tidalUV=vec2f(water.x*.00021,water.y*.000073);
  let chops=textureSampleLevel(noise,s,tidalUV+vec2f(.00026,-.00029)*t,0.);
  let swell=textureSampleLevel(noise,s,tidalUV*vec2f(.39,1.47)+vec2f(-.00009,.00051)*t,0.);
  let signal=textureSampleBias(jetties,sj,(q-vec2f(1630.,-1330.)+vec2f(swell.b-.5,chops.b-.5)*vec2f(19.,33.))/9600.,-.36);
  let coverage=1.-smoothstep(27.,406.,reach);
  if(c.a==3.){
    let crests=clamp(.49+(chops.b-.5)*1.62+(swell.b-.5)*1.71+(spec.r-.5)*1.54,.0,1.);
    let short=mix(.74,.29+.941*crests*crests,coverage);
    let off=(a.z*.767-a.x*.641)+coverage*(.047*(swell.b-.5)+.022*(chops.b-.5));
    let shadow=exp(-abs(off+spec.r*.064-.032)*7.);
    let reflection=exp(-abs(off+spec.r*.035-.017)*27.);
    let broken=clamp((.76*spec.r+.51*ripple.r-.28)*1.82,.006,1.46);
    let moon=vec3f(.254,.344,.51)*(.017+.11*shadow+reflection*.65)*(.36+broken)*(.97-.61*smoothstep(5500.,13200.,r));
    let surface=vec3f(.006,.013,.031)+.012*spec.r+mix(vec3f(.013,.014,.023)*shadow,moon*1.44,era);
    var pilon=vec3f(0.);
    for(var i=0;i<2;i++){
      let point=vec2f(2805.44,2546.4)+f32(i)*vec2f(531.,209.);
      let delta=q-point;
      let ray=normalize(point-eye.xz);
      let adj=dot(delta,-ray);
      let along=abs(dot(delta,vec2f(ray.y,-ray.x))+spec.g*21.);
      pilon+=vec3f(.72,.61,.46)*(exp(-along*.083-abs(adj)*.0052)*max(0.,spec.r*2.2-.63));
    }
    let farSea=smoothstep(3900.,16000.,r);
    let wavelet=.78+.66*smoothstep(.36,.73,2.7*abs(spec.r-.5)+ripple.r*.31);
    let harbor=signal.rgb*(.032+1.24*short*short)*(.61+spec.r);
    let flicker=mix(.77,short,.37+.31*era);
    let passage=smoothstep(2490.,4300.,r)*(1.-smoothstep(5300.,10500.,r));
    let scattered=vec3f(.011,.021,.034)*(.68+.46*passage);
    let depth=exp(-abs(off)*16.);
    let sheen=vec3f(.043,.064,.091)*(.31+1.54*short*short)*depth*passage;
    let reflected=surface*wavelet*flicker+(pilon*short+harbor)*(1.-era)+era*(sheen+scattered);
    let ocean=vec3f(.082,.127,.216)+vec3f(.011,.015,.024)*wavelet*depth;
    let fog=vec3f(.024,.036,.059)*era*smoothstep(5450.,10520.,r);
    let sea=mix(reflected+fog,mix(vec3f(.048,.063,.111),ocean,era),farSea*.74);
    let reachOuter=smoothstep(12900.,36500.,r);
    let wash=vec3f(.128,.132,.199)+vec3f(.039,.016,.0)*exp(-abs(off-.071)*7.);
    let strip=mix(wash,vec3f(.128,.189,.324),era);
    return vec4f(mix(sea,strip*(.94+.14*spec.r),reachOuter),z);
  }
  let dist=length(q);
  let road=select(0.,plan.r,c.a<1.5);
  let dark=1.-.78*plan.g;
  let lamp=pow(clamp(.13+f.r*g.r*2.,0.,1.),4.)*.22;
  let soil=textureSampleLevel(noise,s,q*.023,clamp(log2(max(.1,reach*22.)),.0,5.));
  let grassTint=smoothstep(.241,.79,soil.r*.53+.68*f.r);
  let yard=mix(vec3f(.008,.019,.014),vec3f(.031,.029,.032),grassTint)*(.17+.83*dark)*(.42+.94*soil.r);
  let splay=exp(-abs(f.r-.61)*3.78);
  let detail=1.-smoothstep(510.,1190.,r);
  let ground=mix(vec3f(.012,.014,.018)*f.r*dark,yard,detail);
  let paving=vec3f(.036,.033,.038)*soil.r+vec3f(.112,.059,.02)*lamp*splay;
  let asphalt=mix(mix(vec3f(.021,.028,.039),vec3f(.45,.221,.064),lamp*4.),paving,detail);
  let clear=ground+asphalt*road*dark+vec3f(.314,.138,.044)*plan.b*(.29+.76*road)*(.43+.95*soil.r)*dark;
  let after=vec3f(.011,.021,.022)*(.68+g.r)*(.19+dark)*(.46+f.r)+vec3f(.023,.032,.054)*road*(.37+g.r);
  var out=mix(clear,after,era);
  if(era>.5){
    let under=occluded(trees,sc,p);
    let grass=mix(vec3f(.61,.65,.81),vec3f(.74,.96,.67),smoothstep(.31,.72,f.r+g.g*.28));
    let dock=after*grass*(.58+1.29*g.r)*under;
    let albedo=mix(dock,vec3f(.028,.037,.048)*(.41+f.r+.41*soil.r),smoothstep(4590.,8460.,r));
    return vec4f(stratum(p,eye,albedo,noise,s),z);
  }
  let farLight=vec3f(.39,.275,.155)*L.r*pow(g.r,3.);
  out+=farLight*smoothstep(1700.,4300.,dist)*(1.-era);
  return vec4f(mix(out,vec3f(.092,.102,.129),1.-exp(-.000124*r)),z);
}
`;function qr(e,t,n){let r=10816,i=new Float32Array(r),a=new Float32Array(r),o=(e,t)=>[(e+1100)/45,(t+1300)/45],s=Gr(),c=new Y,l=new yn(12,[347,918,2150]),u=L(5047),d=3072,f=document.createElement(`canvas`);f.width=f.height=d;let p=f.getContext(`2d`,{willReadFrequently:!0});p.fillStyle=`black`,p.fillRect(0,0,d,d),p.scale(d/4750,d/4750),p.translate(1100,1300);function m(e,t=0,n=0){p.beginPath();for(let r=0;r<e.length;r++)p.lineTo(e[r][0]+t,e[r][1]+n);p.closePath(),p.fill()}for(let e of t.blocks){let[t,n]=o(e.x,e.z);for(let r=Math.floor(t)-3;r<=Math.floor(t)+3;r++)for(let o=Math.floor(n)-3;o<=Math.floor(n)+3;o++){if(r<0||o<0||r>=104||o>=104)continue;let s=1/(.06+(t-r)**2+(n-o)**2)**1.5;a[r+o*104]+=s,i[r+o*104]+=N(e.base,1,41)*s}}for(let e=0;e<r;e++)i[e]=a[e]>0?i[e]/a[e]:3;let h=(e,t)=>{let[n,r]=o(e,t),a=N(n,0,102.99),s=N(r,0,102.99),c=Math.floor(a)+Math.floor(s)*104;return P(P(i[c],i[c+1],a%1),P(i[c+104],i[c+104+1],a%1),s%1)},g=(e,t)=>rr(e,t,h(e,t));ir(e,n,g),p.globalCompositeOperation=`lighter`;for(let e of t.blocks){let{x:t,z:n,w:r,d:i,poly:a,yaw:o,top:s,base:c}=e,l=a.length?a:wn(t,n,r,i,o);p.fillStyle=`#003600`,m(l,-(s-c)*.16,(s-c)*.09),p.fillStyle=`#008500`,m(l,-2.1,1.1),p.fillStyle=`#005b00`,m(l,1.7,-1.4)}for(let e of t.roads)p.fillStyle=`rgb(`+Math.floor(145+110*u())+`,0,0)`,m(e.p);Wr(e,t,p,g,n);let _=new ce(f);_.flipY=!1,_.anisotropy=4;let v=(e,t)=>[e,g(e,t)-251.1,t],y=(e,t)=>e>8&&e<324&&t>-183&&t<89||e>190&&e<490&&t>75&&t<269;for(let e=-1100;e<3600;e+=36)for(let t=-1300;t<3350;t+=36){if(Tn(e,t))continue;let n=l.at(e+18,t+18),r=y(e,t)?12:1,i=36/r;if(r===1&&e>-35&&e<536&&t>-225&&t<310){let r=[y(e,t-36),y(e+36,t),y(e,t+36),y(e-36,t)];if(r.some(Boolean)){let i=v(e+18,t+18),a=[[e,t],[e+36,t],[e+36,t+36],[e,t+36]];for(let e=0;e<4;e++){let[t,o]=a[e],[s,c]=a[(e+1)%4],l=r[e]?12:1,u=e=>v(t+(s-t)*e/l,o+(c-o)*e/l);for(let e=0;e<l;e++)n.tri(i,u(e),u(e+1),[0,0,0,1])}continue}}for(let a=0;a<r;a++)for(let o=0;o<r;o++){let r=e+a*i,s=t+o*i;n.quad(v(r,s),v(r+i,s),v(r+i,s+i),v(r,s+i),[0,0,0,1])}}let{x0:b,z0:x,unit:S,rows:C,size:w}=Sn;for(let e=0;e<w;e++){let t=x+e*S;for(let n=0;n<C[e].length;n+=2){let r=b+C[e][n]*S,i=b+C[e][n+1]*S;c.quad([r,-250.6,t],[i,-250.6,t],[i,-250.6,t+S],[r,-250.6,t+S],[0,0,0,2])}}cn(c);let T=J(`Land and sea`,Kr+Kn,q(n).concat(q(_),q(s.texture),q(Un)));c.mesh(e,T,`東京湾`,6,30),l.mesh(e,T,`芝公園と街路`,6,30);function E(e,t){let n=-1100+36*Math.floor((e+1100)/36),r=-1300+36*Math.floor((t+1300)/36),i=y(n,r),a=36/(i?12:1),o=n+a*Math.floor((e-n)/a),s=r+a*Math.floor((t-r)/a),c=(e-o)/a,l=(t-s)/a,u=(e,t)=>g(o+e*a,s+t*a)-251.1;if(!i&&n>-35&&n<536&&r>-225&&r<310){let e=[y(n,r-36),y(n+36,r),y(n,r+36),y(n-36,r)];if(e.some(Boolean)){let t=2*c-1,n=2*l-1,r=Math.max(Math.abs(t),Math.abs(n));if(r<1e-9)return u(.5,.5);let i=Math.abs(t)>Math.abs(n)?t>0?1:3:n>0?2:0,a=e[i]?12:1,o=N(.5+.5*(i%2?n:t)/r)*a,s=Math.min(a-1,Math.floor(o)),d=e=>i%2?u(+(i===1),e/a):u(e/a,+(i===2));return P(u(.5,.5),P(d(s),d(s+1),o-s),r)}}return(1-Math.max(c,l))*u(0,0)+Math.min(c,l)*u(1,1)+(c>l?(c-l)*u(1,0):(l-c)*u(0,1))}return Object.assign(g,{cast:s.cast,streetY:E})}var Jr=[[[[84.6,-61.1],[91.2,-59],[97.8,-56.6],[104.3,-54],[110.8,-51.3],[117.4,-48.5],[123.9,-45.7],[130.3,-42.9],[136.7,-39.9],[143,-36.7],[149.2,-33.5],[155.3,-30],[161.2,-26.4],[167.1,-22.8],[173.1,-19.3],[178.9,-15.8],[184.7,-12.3],[190.2,-8.5],[195.4,-4.3],[200.3,.1],[204.8,4.9],[209.1,9.9],[213.3,15.2],[217.3,20.6],[221.3,26.2],[225.2,32],[228.9,37.9],[232.4,44],[235.9,50.2],[239.1,56.4],[242,62.9],[244.6,69.4],[247,76],[249.2,82.6],[251.5,89.2],[253.7,95.8],[255.9,102.5],[258.1,109.2],[260.1,116],[262.1,122.7],[263.9,129.5],[265.7,136.3],[267.4,143.1],[269.1,149.9],[270.7,156.7],[272.4,163.5],[274.1,170.3],[275.8,177.1],[277.6,183.8],[279.5,190.5],[281.5,197.2],[283.5,203.8],[285.7,210.3],[288.1,216.9],[290.6,223.3],[293.3,229.7],[296,236.1],[298.8,242.5],[301.6,248.9],[304.5,255.3],[307.4,261.6],[310.3,268],[313.4,274.2],[316.5,280.5],[319.6,286.6],[322.9,292.8],[326.3,298.8],[329.9,304.8],[333.5,310.6],[337.3,316.4],[341.3,322],[345.5,327.5],[349.9,332.8],[354.4,337.9],[359.2,342.8],[364.2,347.5],[369.4,352],[374.8,356.2],[380.4,360.2],[386.2,363.9],[392.1,367.5],[398.1,370.8],[404.2,374],[410.5,377],[416.8,379.8],[423.2,382.5],[429.6,385.1],[436.1,387.6],[442.6,389.9],[449.2,392.2],[455.8,394.4],[462.5,396.6],[469.1,398.7],[475.8,400.8],[482.4,402.9],[489.1,404.9],[495.8,406.9],[502.5,408.8],[509.2,410.5],[516,412.2],[522.7,413.8],[529.5,415.6],[536.2,417.6],[542.9,419.7],[549.6,421.8],[556.4,423.9],[563.2,426],[570,428],[576.8,429.8],[583.6,431.5],[590.5,432.8],[597.4,433.8],[604.4,434.8],[611.3,435.7],[618.3,436.6],[625.2,437.6],[632.1,438.5],[639,439.5],[645.9,440.5],[652.8,441.6],[659.6,442.7],[666.5,443.9],[673.3,445.2],[680.1,446.5],[686.9,448],[693.7,449.5],[700.4,451.1],[707.2,452.7],[713.9,454.4],[720.7,456.2],[727.4,458],[734.1,459.9],[740.8,461.8],[747.5,463.7],[754.3,465.6],[761,467.6],[767.7,469.5],[774.4,471.5],[781.2,473.4],[787.9,475.4],[794.7,477.3],[801.4,479.2],[808.2,481],[815,482.8],[821.8,484.6],[828.6,486.3],[835.5,487.9],[842.3,489.5],[849.2,491.1],[856,492.6],[862.9,494.1],[869.7,495.6],[876.6,497.1],[883.4,498.5],[890.3,500],[897.1,501.5],[903.9,503],[910.7,504.5],[917.5,506],[924.3,507.6],[931.1,509.2],[937.9,510.9],[944.6,512.6],[951.4,514.4],[958.1,516.2],[964.7,518.1],[971.4,520.1],[978,522.1],[984.6,524.3],[991.1,526.5],[997.6,528.9],[1004,531.4],[1010.4,534],[1016.8,536.7],[1023.1,539.6],[1029.4,542.5],[1035.7,545.4],[1042,548.5],[1048.2,551.5],[1054.5,554.6],[1060.8,557.8],[1067,560.9],[1073.3,564],[1079.6,567.1],[1085.9,570.2],[1092.3,573.2],[1098.6,576.2],[1105.1,579.1],[1111.5,582],[1118.1,584.7],[1124.7,587.4],[1131.3,589.9],[1138,592.3],[1144.8,594.5],[1151.6,596.5],[1158.5,598.2],[1165.5,599.6],[1172.5,600.5],[1179.6,601],[1186.7,601.3],[1193.8,601.5],[1200.9,601.5],[1208,601.4],[1215,601.3],[1222,601.2],[1229,601.2],[1236,601.5],[1243,601.9],[1249.9,602.4],[1256.9,602.9],[1263.9,603.4],[1270.9,603.8],[1277.8,604.3],[1284.8,604.7],[1291.8,605.2],[1298.8,605.6],[1305.8,606.1],[1312.8,606.7],[1319.8,607.2],[1326.8,607.9],[1333.8,608.5],[1340.7,609],[1347.6,609.5],[1354.6,609.8],[1361.5,610.2],[1368.5,610.4],[1375.5,610.7],[1382.5,611],[1389.6,611.4],[1396.6,611.8],[1403.7,612.4],[1410.7,613.1],[1417.7,614],[1424.8,615],[1431.8,616.3],[1438.7,617.8],[1445.6,619.5],[1452.5,621.4],[1459.5,623.3],[1466.4,625.2],[1473.4,627.1],[1480.3,629],[1487.2,631.1],[1494.1,633.3],[1500.9,635.6],[1507.6,637.9],[1514.4,640.3],[1521,642.8],[1527.5,645.6],[1533.8,648.5],[1540,651.6],[1546.1,654.8],[1552.3,657.9],[1558.4,660.9],[1564.5,663.8],[1570.7,666.7],[1576.9,669.4],[1583,671.9],[1589.2,674.4],[1595.5,676.6],[1601.7,678.7],[1608,680.6],[1614.4,682.4],[1620.8,684.3],[1627.2,686.2],[1633.6,688.3],[1640.1,690.3],[1646.7,692.3],[1653.4,694.1],[1660.1,695.8],[1666.9,697.4],[1673.7,698.9],[1680.5,700.3],[1687.4,701.5],[1694.4,702.5],[1701.3,703.1],[1708.3,703.4],[1715.3,703.6],[1722.3,703.7],[1729.3,703.8],[1736.3,703.9],[1743.3,704],[1750.3,704.1],[1757.3,704.2],[1764.3,704.4],[1771.3,704.5],[1778.3,704.7],[1785.3,704.9],[1792.3,705.2],[1799.3,705.5],[1806.4,705.9],[1813.4,706.3],[1820.4,706.9],[1827.4,707.4],[1834.4,708.1],[1841.3,708.9],[1848.3,709.7],[1855.3,710.5],[1862.3,711.4],[1869.2,712.4],[1876.1,713.5],[1883,715],[1889.7,717.3],[1896.3,720.7],[1902.7,725.2],[1908.9,730.6],[1915,736.3],[1921.2,742.1],[1927.4,747.3],[1933.7,751.6],[1940.2,754.8],[1946.8,757.1],[1953.6,758.7],[1960.5,759.7],[1967.5,760.3],[1974.5,760.7],[1981.5,761],[1988.5,761.3],[1995.6,761.6],[2002.5,762.3],[2009.5,763.2],[2016.4,764.3],[2023.3,765.5],[2030.1,766.8],[2037,768],[2043.9,769.3],[2050.8,770.6],[2057.7,771.8],[2064.6,773.1],[2071.5,774.3],[2078.4,775.6],[2085.3,776.8],[2092.3,778.1],[2099.2,779.3],[2106.1,780.5],[2113,781.7],[2120,782.9],[2126.9,784.1],[2133.9,785.3],[2140.8,786.6],[2147.7,788.1],[2154.5,789.9],[2161.3,791.9],[2168,793.9],[2174.8,795.9],[2181.6,797.7],[2188.5,799.2],[2195.4,800.4],[2202.3,801.5],[2209.2,802.7],[2216.2,803.8],[2223.1,804.9],[2230,806],[2236.9,807.1],[2243.8,808.2],[2250.7,809.3],[2257.7,810.4],[2264.6,811.5],[2271.5,812.6],[2278.4,813.7],[2285.3,814.8],[2292.3,815.9],[2299.2,817],[2306.1,818.1],[2313,819.2],[2319.9,820.3],[2326.8,821.4],[2333.7,822.4],[2340.7,823.4],[2347.7,824.1],[2354.7,824.6],[2361.7,824.8],[2368.8,825],[2375.8,825.1],[2382.9,825.2],[2390,825.5],[2397,825.9],[2403.9,826.7],[2410.9,827.6],[2417.8,828.7],[2424.7,829.8],[2431.6,830.9],[2438.5,832],[2445.4,833.1],[2452.3,834.2],[2459.2,835.3],[2466.1,836.4],[2473.1,837.4],[2480.1,838.2],[2487.1,838.6],[2494.1,838.9],[2501.2,839.1],[2508.2,839.2],[2515.3,839.3],[2522.3,839.5],[2529.4,839.6],[2536.5,839.8],[2543.5,839.9],[2550.6,840.1],[2557.6,840.4],[2564.6,840.9],[2571.6,841.6],[2578.6,842.5],[2585.5,843.3],[2592.5,843.9],[2599.5,844.5],[2606.5,845.4],[2613.4,846.4],[2620.3,847.5],[2627.2,848.8],[2634,850.3],[2640.8,852],[2647.6,853.9],[2654.4,855.6],[2661.3,857.1],[2668.2,858.4],[2675.1,859.4],[2682.1,860.1],[2689.1,860.2],[2696.3,859.9],[2703.5,859.2],[2710.7,858.4],[2718,857.4],[2725.3,856.2],[2732.6,854.7],[2740,853.1]],17,10],[[[641.6,-140],[647.8,-136.8],[654.4,-134],[661,-131.3],[667.6,-128.5],[674.2,-125.6],[680.8,-122.7],[687.6,-120],[694.4,-117.2],[701.2,-114.5],[708.1,-111.9],[715,-109.2],[722,-106.5],[728.9,-103.9],[735.9,-101.3],[742.9,-98.7],[749.9,-96.1],[756.8,-93.3],[763.5,-90.4],[770.1,-87.4],[776.7,-84.3],[783.3,-81.3],[789.9,-78.3],[796.5,-75.4],[803.1,-72.6],[809.8,-69.8],[816.5,-67.1],[823.2,-64.4],[829.9,-61.9],[836.5,-59.2],[843,-56.5],[849.4,-53.5],[855.7,-50.3],[862,-47.1],[868.3,-43.9],[874.5,-40.8],[880.8,-37.6],[887.1,-34.5],[893.4,-31.4],[899.6,-28.3],[905.9,-25.2],[912.2,-22.1],[918.4,-19],[924.7,-15.9],[930.9,-12.8],[937.2,-9.7],[943.4,-6.6],[949.6,-3.5],[955.8,-.4],[962,2.8],[968.2,5.9],[974.3,9.1],[980.4,12.4],[986.4,15.6],[992.4,18.9],[998.4,22.3],[1004.3,25.8],[1010.2,29.3],[1016.1,32.8],[1022,36.4],[1028,39.8],[1034.2,42.9],[1040.5,46],[1046.9,49],[1053.3,51.9],[1059.7,54.9],[1066.1,57.8],[1072.5,60.8],[1078.9,63.9],[1085.2,67.1],[1091.3,70.5],[1097.3,74.1],[1103.2,78],[1109.1,81.9],[1115.1,85.6],[1121.4,88.8],[1128,91.2],[1134.9,93.3],[1141.8,95.2],[1148.6,97.2],[1155.4,99.2],[1162.3,101.1],[1169.3,102.4],[1176.4,102.9],[1183.5,102.7],[1190.6,101.8],[1197.6,100.6],[1204.5,99],[1211.3,97.3],[1218.1,95.3],[1224.9,93.1],[1231.5,90.5],[1238,87.5],[1244.2,84.3],[1250.4,81],[1256.4,77.7],[1262.5,74.6],[1268.8,72],[1275.4,69.9],[1282.3,68.7],[1289.4,68.2],[1296.6,68.4],[1303.7,69.1],[1310.8,70.3],[1317.8,72],[1324.6,74.1],[1331.3,76.5],[1338,79],[1344.7,81.4],[1351.3,83.9],[1357.8,86.7],[1364.2,89.8],[1370.5,93],[1376.7,96.3],[1382.9,99.6],[1389.1,103],[1395.3,106.4],[1401.4,109.8],[1407.5,113.3],[1413.6,116.8],[1419.7,120.2],[1425.9,123.4],[1432.2,126.5],[1438.5,129.7],[1444.7,133],[1450.8,136.5],[1456.8,140],[1462.7,143.7],[1468.6,147.5],[1474.4,151.3],[1480.3,155.1],[1486.2,158.9],[1492,162.7],[1497.7,166.6],[1503.5,170.5],[1509.4,174.2],[1515.4,177.8],[1521.5,181.3],[1527.5,184.9],[1533.6,188.5],[1539.6,192.1],[1545.6,195.8],[1551.6,199.4],[1557.6,203.1],[1563.7,206.5],[1570,209.7],[1576.3,212.8],[1582.6,215.8],[1588.9,219],[1594.9,222.4],[1600.9,226],[1606.8,229.6]],18,1],[[[792.5,-234.6],[797.4,-233.9],[801.6,-232.3],[805,-229.8],[807.7,-226.5],[810,-222.3],[811.8,-217.5],[813.1,-212.1],[814.1,-206.3],[814.6,-200.2],[814.7,-193.8],[814.5,-187.2],[814,-180.6],[813.3,-173.9],[812.4,-167.1],[811.3,-160.3],[810,-153.5],[808.6,-146.6],[807.1,-139.8],[805.5,-132.9],[803.8,-126.1],[802,-119.3],[799.8,-112.6],[797.4,-106.1],[794.8,-99.6],[792,-93.1],[789.3,-86.7],[786.5,-80.3],[783.7,-73.9],[781,-67.4],[778.1,-61],[775.2,-54.7],[772.1,-48.4],[768.9,-42.2],[765.5,-36.1],[762,-30],[758.4,-24],[754.6,-18.1],[750.9,-12.2],[747,-6.4],[743.1,-.6],[739.2,5.2],[735.2,11],[731.2,16.7],[727.1,22.4],[723.1,28.1],[719,33.8],[714.9,39.5],[710.9,45.2],[706.8,50.9],[702.8,56.7],[698.8,62.4],[694.8,68.2],[690.9,74],[687.1,79.9],[683.6,85.9],[680.4,92.1],[677.5,98.5],[674.8,105],[672.3,111.5],[670,118.1],[667.8,124.6],[665.9,131.2],[664.2,137.7],[662.7,144.3],[661.3,150.8],[659.9,157.3],[658.5,163.8],[657.2,170.3],[656.2,176.8],[655.3,183.4],[654.7,190],[654.3,196.7],[654.2,203.4],[654.2,210.1],[654.4,216.8],[654.7,223.6],[655.2,230.4],[655.8,237.2],[656.5,244.1],[657.3,251],[658.1,257.9],[658.9,264.8],[659.7,271.7],[660.7,278.4],[661.7,285.1],[662.9,291.8],[664.3,298.4],[665.8,305.1],[667.4,311.7],[669.2,318.3],[671,324.9],[672.9,331.6],[674.9,338.2],[676.9,344.8],[679,351.5],[681.1,358.1],[683.2,364.8],[685.4,371.4],[687.5,378.1],[689.6,384.8],[691.7,391.5],[693.8,398.3],[695.8,405.1],[697.8,411.8],[699.7,418.7],[701.6,425.5],[703.4,432.4],[705.1,439.3],[706.7,446.3],[708.3,453.2],[709.7,460.2],[711,467.3],[712.2,474.4],[713.3,481.5],[714.2,488.6],[714.9,495.7],[715.2,502.9],[715.1,510],[714.8,517.1],[714.2,524.2],[713.6,531.3],[712.9,538.4],[712.2,545.5],[711.4,552.5],[710.5,559.6],[709.6,566.6],[708.7,573.6],[707.7,580.6],[706.7,587.6],[705.6,594.6],[704.6,601.6],[703.6,608.5],[702.8,615.5],[702.2,622.4],[701.8,629.4],[701.6,636.4],[701.3,643.4],[701,650.3],[700.6,657.3],[700.3,664.3],[699.9,671.2],[699.5,678.2],[699,685.2],[698.5,692.1],[698,699.1],[697.5,706],[697,713],[696.4,719.9],[695.8,726.9],[695.2,733.9],[694.6,740.8],[693.9,747.7],[693.2,754.7],[692.5,761.6],[691.7,768.6],[691,775.5],[690.2,782.4],[689.3,789.3],[688.5,796.3],[687.5,803.1],[686.6,810],[685.5,816.8],[684.3,823.6],[682.9,830.2],[681.4,836.9],[679.6,843.5],[677.7,850.1],[675.6,856.6],[673.4,863.2],[671.2,869.9],[669,876.6],[666.9,883.3],[665,890.2],[663.6,897.3],[662.7,904.4],[662.2,911.5],[662.1,918.7],[662.3,925.9],[662.7,933],[663.4,940],[664.2,947],[665.1,954],[666.2,961],[667.4,967.9],[668.6,974.8],[670,981.7],[671.4,988.6],[672.9,995.4],[674.4,1002.3],[675.9,1009.1],[677.5,1016],[679.1,1022.8],[680.7,1029.6],[682,1036.5],[683.1,1043.4],[683.9,1050.3],[684.7,1057.2],[685.5,1064.2],[686.2,1071.1],[687,1078.1],[687.8,1085],[688.6,1092],[689.3,1098.9],[690.1,1105.9],[690.7,1112.9],[691.1,1120],[691.1,1127],[691,1134.1],[690.7,1141.2],[690.3,1148.4],[689.9,1155.5],[689.6,1162.6],[689.4,1169.7],[689.4,1176.8],[689.6,1183.9],[689.8,1191],[689.9,1198.1],[689.9,1205.2],[689.8,1212.2],[689.7,1219.3],[689.6,1226.3],[689.3,1233.4],[689,1240.4],[688.7,1247.5],[688.2,1254.6],[687.7,1261.6],[687.1,1268.7],[686.4,1275.7],[685.6,1282.8],[684.8,1289.8],[683.8,1296.8],[682.8,1303.8],[681.7,1310.8],[680.6,1317.7],[679.4,1324.7],[678.2,1331.6],[677,1338.5],[675.8,1345.4],[674.5,1352.3],[673.2,1359.3],[671.8,1366.2],[670.5,1373.1],[669,1380],[667.5,1386.9],[666,1393.7],[664.4,1400.6],[662.8,1407.5],[661.1,1414.3],[659.4,1421.2],[657.6,1428],[655.7,1434.8],[653.7,1441.6],[651.7,1448.4],[649.7,1455.1],[647.5,1461.9],[645.3,1468.6],[643,1475.3],[640.7,1482],[638.4,1488.7],[636.2,1495.4],[634.2,1502.3],[632.3,1509.2],[630.4,1516.1],[628.3,1523],[625.9,1529.7],[623.2,1536.3],[620.2,1542.8],[617.1,1549.2],[613.9,1555.5],[610.8,1561.9],[607.8,1568.3],[605.1,1574.9],[602.5,1581.5],[599.9,1588.2],[597.3,1594.9],[594.8,1601.5],[592.1,1608.2],[589.5,1614.8],[586.8,1621.4],[584.1,1628],[581.4,1634.6],[578.7,1641.2],[575.8,1647.7],[572.8,1654.1],[569.5,1660.3],[566,1666.4],[562.4,1672.5],[558.8,1678.5],[555.3,1684.6],[551.9,1690.8],[548.8,1697.1],[546,1703.5],[543.2,1710],[540.3,1716.4],[537.2,1722.7],[534,1728.8],[530.5,1734.9],[527,1740.8],[523.5,1746.8],[520,1752.7],[516.6,1758.7],[513.5,1764.9],[510.7,1771.1],[508.1,1777.5],[505.6,1783.9],[503,1790.3],[500.3,1796.7],[497.3,1803],[494.1,1809.1],[490.8,1815.3],[487.6,1821.4],[484.4,1827.6],[481.4,1833.9],[478.7,1840.4],[476.2,1846.9],[473.8,1853.5],[471.4,1860.2],[469.1,1866.8],[466.7,1873.4],[464.3,1880.1],[461.9,1886.7],[459.6,1893.4],[457.3,1900.1],[455.2,1907],[453.3,1913.9],[451.3,1920.8],[449.2,1927.7],[446.9,1934.4]],22,12],[[[1211.8,21.3],[1214.6,28.1],[1217.6,34.8],[1220.6,41.5],[1223.9,48],[1227.3,54.5],[1230.7,61],[1234,67.5],[1237.2,74.1],[1240.3,80.8],[1243.3,87.5],[1246.1,94.3],[1248.7,101.2],[1251.1,108],[1253.5,114.8],[1255.7,121.6],[1257.8,128.4],[1259.9,135.2],[1262,142],[1264,148.8],[1266,155.6],[1268.2,162.2],[1270.6,168.8],[1273.2,175.3],[1275.9,181.8],[1278.5,188.3],[1281.2,194.8],[1283.8,201.3],[1286.4,207.8],[1289,214.3],[1291.8,220.7],[1294.6,227.1],[1297.3,233.5],[1300,240],[1302.5,246.5],[1305,253.1],[1307.5,259.6],[1310.1,266.1],[1312.6,272.6],[1315.2,279.1],[1317.7,285.6],[1320.3,292.1],[1322.9,298.6],[1325.5,305],[1328.2,311.5],[1330.9,317.9],[1333.6,324.4],[1336.3,330.8],[1339,337.2],[1341.8,343.7],[1344.5,350.1],[1347.2,356.6],[1349.9,363],[1352.6,369.5],[1355.3,375.9],[1358,382.4],[1360.7,388.8],[1363.4,395.3],[1366.1,401.7],[1368.8,408.2],[1371.5,414.6],[1374.2,421.1],[1377,427.5],[1379.7,433.9],[1382.4,440.4],[1385.1,446.8],[1387.9,453.2],[1390.6,459.7],[1393.4,466.1],[1396.1,472.5],[1398.9,478.9],[1401.7,485.3],[1404.5,491.7],[1407.4,498.1],[1410.2,504.5],[1413.1,510.8],[1415.9,517.2],[1418.8,523.6],[1421.6,529.9],[1424.3,536.4],[1426.7,543],[1429,549.7],[1431.2,556.4],[1433.3,563.1],[1435.5,569.8],[1437.6,576.5],[1439.8,583.3],[1442,590],[1444.6,596.6],[1447.5,603],[1450.8,609.4],[1454.3,615.6],[1458.1,621.7],[1462,627.7],[1466.1,633.5],[1470.5,639.2],[1475.2,644.5],[1480.1,649.6],[1485.3,654.5],[1490.6,659.2],[1495.8,663.9],[1501,668.8],[1505.9,673.7],[1510.7,678.8],[1515.5,683.9],[1520.3,689],[1525.1,694.1],[1530,699.1],[1534.9,704.1],[1539.9,709.1],[1544.8,714],[1549.8,719],[1554.6,724.1],[1559.3,729.3],[1563.9,734.7],[1568.4,740.1],[1573,745.5],[1577.8,750.8],[1582.8,755.9],[1588,760.6],[1593.4,765.2],[1599,769.6],[1604.6,773.9],[1610.3,778.1],[1616.1,782.2],[1622,786.2],[1628,790.1],[1634.2,793.8],[1640.5,797.1],[1647.1,799.9],[1653.9,802.4],[1660.8,804.5],[1667.7,806.3],[1674.7,807.9],[1681.6,809.3],[1688.6,810.5],[1695.6,811.6],[1702.5,812.7],[1709.3,813.9],[1716.2,815.1],[1723,816.2],[1729.9,817.2],[1736.8,817.9],[1743.7,818.6],[1750.6,819],[1757.5,819.3],[1764.5,819.4],[1771.4,819.4],[1778.4,819.3],[1785.3,819],[1792.3,818.6],[1799.2,818],[1806.1,817.4],[1813,816.8],[1820,816.1],[1826.9,815.3],[1833.9,814.1],[1840.7,812.3],[1847.3,810.1],[1853.8,807.4],[1860.2,804.4],[1866.5,801.4],[1872.8,798.2],[1879,795],[1885.2,791.8],[1891.4,788.6],[1897.6,785.5],[1903.9,782.4],[1910.2,779.5],[1916.6,776.8],[1923,774.3],[1929.5,772],[1936.1,770],[1942.8,768.2],[1949.5,766.8],[1956.3,765.7],[1963.2,765],[1970.1,764.5],[1977,764.3],[1983.9,764.3],[1990.8,764.6],[1997.7,765],[2004.7,765.5],[2011.6,766.2],[2018.5,767.1],[2025.4,768.1],[2032.2,769.2],[2039.1,770.4],[2046,771.6],[2052.8,773],[2059.6,774.4],[2066.4,775.9],[2073.3,777.4],[2080.1,778.9],[2086.9,780.5],[2093.7,782.1],[2100.5,783.7],[2107.3,785.4],[2114.1,787],[2120.9,788.6],[2127.7,790.3],[2134.5,791.9],[2141.3,793.5],[2148.1,795],[2155,796.5],[2161.8,798],[2168.6,799.5],[2175.5,800.9],[2182.4,802.2],[2189.3,803.5],[2196.2,804.7],[2203.1,805.9],[2210,807],[2216.9,808.1],[2223.8,809.1],[2230.7,810.2],[2237.7,811.2],[2244.6,812.3],[2251.5,813.4],[2258.4,814.5],[2265.3,815.5],[2272.2,816.6],[2279.1,817.7],[2286,818.8],[2292.9,819.8],[2299.8,820.9],[2306.8,822],[2313.7,823.1],[2320.6,824.1],[2327.5,825.2],[2334.4,826.3],[2341.3,827.3],[2348.2,828.4],[2355.1,829.4],[2362.1,830.4],[2369,831.3],[2376,832],[2383,832.4],[2390,832.6],[2397.1,832.7],[2404.1,832.8],[2411.1,833.2],[2418.1,833.8],[2425,834.7],[2432,835.6],[2438.9,836.6],[2445.8,837.5],[2452.7,838.4],[2459.7,839.4],[2466.6,840.3],[2473.5,841.2],[2480.4,842],[2487.4,842.9],[2494.3,843.7],[2501.2,844.6],[2508.2,845.5],[2515.1,846.5],[2522,847.5],[2528.9,848.5],[2535.8,849.3],[2542.8,850],[2549.7,850.7],[2556.7,851.3],[2563.7,851.9],[2570.6,852.4],[2577.6,852.9],[2584.6,853.4],[2591.5,853.8],[2598.5,854.3],[2605.4,855],[2612.4,855.8],[2619.3,856.7],[2626.3,857.5],[2633.3,857.9],[2640.3,858],[2647.3,858],[2654.3,858.1],[2661.3,858.2],[2668.3,858.7],[2675.4,859.3],[2682.4,859.8],[2689.4,860.1],[2696.5,859.9],[2703.4,859.3],[2710.4,858.3],[2717.3,857],[2724.2,855.5],[2731.1,853.7],[2738,851.7],[2744.9,849.5],[2751.8,847.2],[2758.8,845],[2765.7,843],[2772.7,841.4],[2779.7,840]],13,5],[[[-133.8,116.6],[-126.8,116.2],[-119.9,116.1],[-113.1,116.2],[-106.4,116.4],[-99.7,116.8],[-93.1,117.5],[-86.7,118.4],[-80.5,119.8],[-74.6,121.7],[-68.8,123.8],[-63,126.2],[-57,128.6],[-50.8,131.1],[-44.4,133.5],[-37.7,135.9],[-30.9,138.2],[-24,140.4],[-16.9,142.4],[-9.7,144.1],[-2.4,145.5],[4.9,146.4],[12.2,147],[19.4,147.3],[26.6,147.2],[33.7,147],[40.7,146.5],[47.7,146],[54.7,145.7],[61.6,145.5],[68.6,145.4],[75.5,145.3],[82.4,145.3],[89.3,145.1],[96.2,144.9],[103.2,144.6],[110.1,144.4],[117,144],[123.9,143.7],[130.8,143.3],[137.7,142.9],[144.7,142.5],[151.6,142.1],[158.5,141.7],[165.4,141.3],[172.3,141],[179.2,140.6],[186.1,140.3],[193.1,140],[200,139.8],[206.9,139.6],[213.8,139.4],[220.7,139.2],[227.7,139],[234.6,138.7],[241.5,138.3],[248.4,137.9],[255.3,137.5],[262.2,136.9],[269.1,136.3],[276,135.8],[282.9,135.2],[289.8,134.4],[296.7,133.4],[303.5,132.3],[310.4,131.1],[317.2,129.7],[324,128.4],[330.7,127],[337.5,125.6],[344.3,124.1],[351.1,122.6],[357.8,121.2],[364.6,119.7],[371.4,118.2],[378.1,116.7],[384.9,115.2],[391.6,113.8],[398.4,112.4],[405.2,111]],9,1],[[[584,1155.5],[590.9,1154],[597.7,1152.2],[604.5,1150.5],[611.3,1149.1],[618.2,1147.9],[625.1,1147.1],[632.1,1146.7],[639.1,1146.7],[646.2,1147],[653.2,1146.9],[660.1,1145.9],[666.9,1143.4],[673.6,1139.4],[680.1,1134.4],[686.7,1128.9],[693.3,1123.3],[699.9,1117.6],[706.7,1112.1],[713.5,1107.2],[720.6,1103.6],[727.8,1101.4],[735.1,1100.7],[742.6,1101.3],[750.1,1103.3],[757.6,1106.3],[765.1,1109.9],[772.6,1113.8],[780,1117.8],[787.3,1121.9],[794.5,1126.2],[801.6,1130.5],[808.6,1134.9],[815.5,1139.4],[822.2,1144.1],[828.8,1148.8],[835.3,1153.6],[841.7,1158.5],[847.9,1163.5],[854.1,1168.7],[860.1,1174.3],[865.9,1180.4],[871.5,1187],[877,1193.5],[882.7,1199.2],[888.5,1203.8],[894.5,1207.3],[900.8,1209.5],[907.4,1210.6],[914.1,1210.9],[921,1210.9],[927.9,1211],[934.8,1211.4],[941.6,1212],[948.4,1212.7],[955.2,1213.5],[962,1214.4],[968.7,1215.6],[975.4,1216.8],[982.2,1217.8],[989.3,1218],[996.8,1217.4],[1004.6,1216],[1012.7,1213.8],[1021.1,1211.1],[1029.6,1208.2],[1038.3,1205.2],[1047.1,1202.2],[1056,1199.2],[1065,1196]],18,6],[[[1422.2,1469.7],[1429.9,1469.8],[1437.6,1469.8],[1445.3,1469.9],[1452.8,1470.1],[1460.3,1470.4],[1467.8,1470.5],[1475.3,1470.4],[1482.9,1469.9],[1490.6,1469.4],[1498.1,1469],[1505.6,1468.7],[1513,1468.4],[1520.3,1468.3],[1527.6,1468.3],[1534.7,1468.5],[1541.8,1468.9],[1548.9,1469.3],[1556,1469.4],[1563,1469.4],[1570.1,1469.3],[1577.1,1469.1],[1584,1469.2],[1590.8,1469.7],[1597.4,1471.3],[1603.8,1474.2],[1610.2,1478],[1616.6,1482.2],[1623.1,1486.1],[1629.8,1489],[1636.6,1490.8],[1643.6,1491.3],[1650.5,1490.9],[1657.5,1489.9],[1664.4,1488.7],[1671.2,1487.2],[1678,1485.5],[1684.6,1483.6],[1691.3,1481.6],[1697.8,1479.4],[1704.3,1477],[1710.7,1474.2],[1717,1471],[1723.1,1467.6],[1729.2,1464],[1735.1,1460.3],[1741,1456.8],[1746.9,1453.5],[1752.8,1450.3],[1758.7,1447],[1764.6,1443.7],[1770.4,1440.3],[1776.3,1436.8],[1782.1,1433.3],[1787.9,1429.7],[1793.6,1426],[1799.4,1422.3],[1805.1,1418.5],[1810.9,1414.8],[1816.6,1411],[1822.5,1407.5],[1828.5,1404.2],[1834.5,1401],[1840.6,1397.9],[1846.7,1394.6],[1852.7,1391.3],[1858.7,1387.9],[1864.7,1384.5],[1870.8,1381.3],[1877,1378.1],[1883.3,1375.2],[1889.7,1372.5],[1896.3,1370],[1902.9,1367.6],[1909.5,1365.2],[1916.2,1362.8],[1922.8,1360.4],[1929.5,1358],[1936.1,1355.6],[1942.8,1353.2],[1949.5,1350.8],[1956.2,1348.4],[1963.1,1346],[1970,1343.6],[1977,1341.3],[1984,1339.1],[1991.1,1337.1],[1998,1335],[2004.9,1332.8],[2011.6,1330.5],[2018.3,1328],[2024.9,1325.5],[2031.4,1322.9],[2037.9,1320.4],[2044.4,1317.9],[2050.9,1315.4],[2057.3,1312.8],[2063.6,1310.2],[2069.9,1307.6],[2076.1,1304.9],[2082.2,1302.1],[2088.2,1299.3],[2094.2,1296.3],[2100,1293.2],[2105.7,1290],[2111.3,1286.7],[2116.7,1283.2],[2121.9,1279.5],[2127,1275.7],[2131.8,1271.7],[2136.5,1267.5],[2140.9,1263.2],[2145.1,1258.6],[2149,1253.9],[2152.7,1249],[2156.2,1243.8],[2159.4,1238.5],[2162.6,1233.1],[2165.7,1227.5],[2168.8,1221.9],[2172,1216.2],[2175.1,1210.4],[2178.1,1204.4],[2180.9,1198.3],[2183.5,1192],[2186,1185.7],[2188.3,1179.2],[2190.6,1172.7],[2192.7,1166.1],[2194.7,1159.4],[2196.6,1152.7],[2198.4,1145.9],[2200.1,1139.1],[2201.7,1132.2],[2203.2,1125.4],[2204.7,1118.5],[2206.1,1111.5],[2207.4,1104.6],[2208.7,1097.6],[2210,1090.6],[2211.2,1083.6],[2212.3,1076.6],[2213.5,1069.6],[2214.6,1062.6],[2215.6,1055.6],[2216.7,1048.6],[2217.7,1041.6],[2218.7,1034.6],[2219.7,1027.6],[2220.7,1020.6],[2221.7,1013.6],[2222.7,1006.6],[2223.7,999.6],[2224.7,992.6],[2225.7,985.6],[2226.7,978.7],[2227.7,971.7],[2228.7,964.8],[2229.7,957.9],[2230.8,951],[2231.9,944.1],[2233,937.2],[2234.1,930.3],[2235.3,923.5],[2236.5,916.7],[2237.6,909.9],[2238.8,903.1],[2239.7,896.3],[2240.4,889.5],[2240.9,882.8],[2241.3,876],[2241.8,869.3],[2242.3,862.6],[2242.8,855.7],[2243.4,848.8],[2244,841.7],[2244.5,834.6],[2245,827.5],[2245.5,820.4],[2246,813.3],[2246.6,806.3],[2247.4,799.2],[2248.5,792.2],[2249.7,785.2],[2251.1,778.2],[2252.5,771.2],[2253.8,764.2],[2255.1,757.2],[2256.3,750.1],[2257.3,743.1],[2257.9,736.1],[2258.3,729.1],[2258.6,722],[2259,715],[2259.3,708],[2260,700.9],[2260.8,693.9],[2262,686.9],[2263.2,679.9],[2264.4,673],[2265.6,666],[2266.8,659],[2267.9,652],[2268.7,645],[2269.3,638],[2269.6,631],[2269.8,624],[2270.1,617],[2270.3,610],[2270.5,603],[2270.8,596],[2271.4,589.1],[2272.2,582.1],[2273.3,575.1],[2274.4,568.2],[2275.6,561.2],[2276.8,554.3],[2278,547.3],[2279.2,540.4],[2280.2,533.5],[2281.1,526.5],[2281.7,519.6],[2282.2,512.6],[2282.8,505.7],[2283.6,498.7],[2284.7,491.8],[2285.8,484.9],[2286.6,478],[2287.2,471.1],[2287.6,464.1],[2287.9,457.2],[2288.1,450.3],[2288.4,443.4]],18,6],[[[952.2,2045.9],[955.7,2040.2],[960.2,2034.9],[966,2030.2],[972.8,2026],[980.1,2022],[987.6,2018.1],[995.1,2014.1],[1002.6,2010.1],[1009.7,2005.8],[1016,2001.2],[1021.2,1995.9],[1025.2,1990.1],[1028.5,1984],[1031.6,1977.7],[1034.6,1971.4],[1037.7,1965.1],[1040.7,1958.8],[1043.7,1952.5],[1046.8,1946.2],[1049.8,1939.9],[1052.7,1933.6],[1055.5,1927.1],[1058,1920.5],[1060.4,1913.8],[1062.6,1907.1],[1064.9,1900.4],[1067.2,1893.6],[1069.5,1886.9],[1071.9,1880.1],[1074.3,1873.4],[1076.7,1866.6],[1079.3,1859.9],[1081.9,1853.2],[1084.8,1846.7],[1088.1,1840.3],[1091.6,1834],[1095.3,1827.8],[1099.3,1821.8],[1103.7,1816],[1108.3,1810.3],[1113.1,1804.8],[1118,1799.4],[1123.1,1794.2],[1128.4,1789.2],[1133.6,1784.3],[1138.7,1779.3],[1143.6,1774.2],[1148.4,1769.1],[1153.3,1763.9],[1158.1,1758.7],[1163,1753.5],[1167.8,1748.3],[1172.5,1743],[1176.9,1737.5],[1181.1,1731.7],[1184.7,1725.6],[1187.8,1718.8],[1190.4,1711.7],[1193.1,1704.4],[1196.2,1697.3],[1199.7,1690.4],[1203.4,1683.7],[1207.5,1676.9],[1211.7,1670.2],[1216.2,1663.5],[1220.9,1656.8]],22,12],[[[1621.2,1500.1],[1627.7,1497.2],[1634.5,1494.7],[1641.5,1492.4],[1648.6,1490],[1655.4,1487.5],[1662.1,1484.6],[1668.7,1481.6],[1675.2,1478.5],[1681.7,1475.4],[1688.3,1472.4],[1694.9,1469.4],[1701.6,1466.4],[1708.2,1463.5],[1715,1460.7],[1721.7,1457.9],[1728.3,1455.1],[1734.9,1452.2],[1741.3,1449.1],[1747.6,1445.8],[1753.8,1442.5],[1760.1,1439.2],[1766.3,1435.9],[1772.5,1432.6],[1778.7,1429.4],[1785,1426.1],[1791.2,1422.9],[1797.4,1419.7],[1803.7,1416.5],[1809.9,1413.3],[1816.2,1410.1],[1822.4,1406.8],[1828.5,1403.3],[1834.5,1399.6],[1840.4,1395.7],[1846.3,1391.9],[1852.3,1388.2],[1858.4,1384.7],[1864.7,1381.5],[1871,1378.4],[1877.3,1375.4],[1883.7,1372.4],[1890.1,1369.7],[1896.7,1367.2],[1903.4,1364.9],[1910.2,1362.8],[1916.9,1360.6],[1923.7,1358.5],[1930.4,1356.4],[1937.2,1354.3],[1943.9,1352.1],[1950.5,1349.7],[1957,1347],[1963.4,1344.2],[1969.8,1341.3],[1976.1,1338.3],[1982.5,1335.4],[1988.9,1332.5],[1995.3,1329.6],[2001.6,1326.7],[2008,1323.8],[2014.4,1320.9],[2020.8,1318],[2027.3,1315.2],[2033.7,1312.5],[2040.2,1309.9],[2046.8,1307.3],[2053.4,1304.7],[2060,1302.1],[2066.7,1299.4],[2073.6,1296.8],[2080.6,1294.4],[2087.6,1292.2],[2094.7,1290.2],[2101.7,1288.4],[2108.6,1286.7],[2115.4,1285.1],[2122,1283.5],[2128.4,1281.8],[2134.4,1279.9],[2140,1277.9],[2145.3,1275.5],[2150.2,1272.7],[2154.7,1269.5],[2158.9,1265.7],[2162.8,1261.5],[2166.2,1256.7],[2169.2,1251.5],[2171.6,1246],[2173.6,1240.2],[2175.4,1234.2],[2177,1228.1],[2178.6,1222],[2180.4,1215.7],[2182.3,1209.4],[2184.1,1203],[2186,1196.6],[2187.7,1190],[2189.5,1183.4],[2191.3,1176.8],[2193.3,1170.3],[2195.4,1163.9],[2197.7,1157.5],[2200,1151.1],[2202.3,1144.6],[2204.4,1138.1],[2206.5,1131.5],[2208.5,1124.9],[2210.5,1118.2],[2212.5,1111.5],[2214.3,1104.8],[2216.2,1098.1],[2218,1091.3],[2219.7,1084.5],[2221.5,1077.7],[2223.2,1070.9],[2224.8,1064],[2226.5,1057.2],[2228.1,1050.3],[2229.7,1043.5],[2231.3,1036.6],[2232.8,1029.7],[2234.4,1022.8],[2235.8,1015.9],[2237.2,1009],[2238.3,1002.1],[2239.2,995.1],[2239.7,988.2],[2240.2,981.2],[2240.7,974.2],[2241.1,967.2],[2241.5,960.2],[2241.9,953.3],[2242.3,946.3],[2242.7,939.3],[2243,932.3],[2243.4,925.4],[2243.8,918.4],[2244.1,911.4],[2244.5,904.4],[2244.8,897.4],[2245.2,890.5],[2245.5,883.5],[2245.9,876.5],[2246.2,869.5],[2246.5,862.5],[2246.9,855.6],[2247.2,848.6],[2247.5,841.6],[2247.9,834.6],[2248.2,827.7],[2248.6,820.7],[2248.9,813.7],[2249.3,806.7],[2249.7,799.8],[2250.4,792.8],[2251.4,785.9],[2252.6,779],[2254,772],[2255.3,765.1],[2256.7,758.2],[2258,751.3],[2259.4,744.4],[2260.8,737.5],[2262.1,730.6],[2263.4,723.7],[2264.4,716.7],[2265.2,709.8],[2265.8,702.9],[2266.2,695.9],[2266.7,689],[2267.1,682],[2267.6,675.1],[2268,668.1],[2268.5,661.2],[2269,654.3],[2269.5,647.4],[2270,640.4],[2270.5,633.5],[2271.1,626.5],[2271.6,619.5],[2272.1,612.5],[2272.7,605.6],[2273.2,598.6],[2273.7,591.6],[2274.3,584.7],[2274.9,577.7],[2275.8,570.8],[2277,563.9],[2278.3,557],[2279.8,550.1],[2281.3,543.2],[2282.7,536.3],[2283.9,529.4],[2284.7,522.4],[2285.4,515.5],[2285.9,508.5],[2286.5,501.5],[2287,494.6],[2287.5,487.6],[2288.1,480.6],[2288.7,473.7],[2289.5,466.7],[2290.6,459.8],[2291.6,452.9],[2292.4,445.9],[2293.1,439],[2293.6,432],[2294.1,425.1],[2294.7,418.1],[2295.2,411.1],[2295.8,404.2],[2296.7,397.2],[2297.9,390.3],[2299.2,383.4],[2300.6,376.5],[2301.7,369.6],[2302.6,362.6],[2303.2,355.7],[2303.8,348.7],[2304.3,341.8],[2304.8,334.8],[2305.3,327.8],[2305.8,320.9],[2306.4,313.9],[2307,306.9],[2307.9,300],[2309,293.1],[2310.4,286.2],[2311.8,279.3],[2313.2,272.4],[2314.4,265.5],[2315.2,258.5],[2315.9,251.6],[2316.4,244.6],[2316.9,237.6],[2317.4,230.7],[2317.9,223.7],[2318.5,216.7],[2319.1,209.8],[2320,202.8],[2321,195.9],[2322,189],[2322.8,182],[2323.5,175.1],[2324,168.1],[2324.5,161.2],[2325.1,154.2],[2325.7,147.2],[2326.6,140.3],[2327.7,133.4],[2329,126.5],[2330.4,119.6],[2331.5,112.7],[2332.4,105.7],[2333,98.8],[2333.6,91.8],[2334.1,84.8],[2334.8,77.9],[2335.6,70.9],[2336.8,64],[2338.2,57.1],[2339.6,50.2],[2341.1,43.3],[2342.7,36.4],[2344.3,29.6],[2346.2,22.7],[2348.3,15.9],[2350.7,9],[2353.2,2.2],[2355.8,-4.6],[2358.5,-11.4],[2361.1,-18.2],[2363.4,-25.1]],22,12],[[[2233.8,2217.5],[2236.8,2211.2],[2239.8,2204.9],[2242.8,2198.6],[2245.9,2192.3],[2248.8,2186],[2251.7,2179.6],[2254.4,2173.1],[2256.9,2166.6],[2259.1,2159.9],[2261.3,2153.2],[2263.5,2146.5],[2265.8,2139.9],[2268.3,2133.3],[2271,2126.8],[2273.8,2120.4],[2276.9,2114.1],[2280.2,2108],[2283.8,2102],[2287.7,2096.1],[2291.9,2090.4],[2296.2,2084.7],[2300.5,2079],[2304.4,2073.2],[2307.8,2067.1],[2311,2060.8],[2314,2054.6],[2317,2048.3],[2320,2042],[2323,2035.7],[2326,2029.4],[2329,2023.1],[2332,2016.8],[2335,2010.5],[2338,2004.2],[2341,1997.9],[2343.9,1991.6],[2346.9,1985.3],[2349.9,1979],[2352.8,1972.6],[2355.8,1966.3],[2358.8,1960],[2361.7,1953.7],[2364.7,1947.4],[2367.7,1941],[2370.6,1934.7],[2373.5,1928.3],[2376.2,1921.8],[2378.6,1915.1],[2380.9,1908.4],[2383.1,1901.7],[2385.2,1894.9],[2387.3,1888.2],[2389.5,1881.4],[2391.8,1874.7],[2394.3,1868.2],[2397,1861.7],[2399.9,1855.4],[2403,1849.1],[2406,1842.8],[2409.1,1836.5],[2412.1,1830.2],[2415.2,1824],[2418.2,1817.7],[2421.3,1811.4],[2424.3,1805.1],[2427.3,1798.9],[2430.2,1792.5],[2432.9,1786.1],[2435.3,1779.6],[2437.5,1773],[2439.8,1766.3],[2442.2,1759.8],[2444.8,1753.4],[2447.6,1747.1],[2450.4,1740.7],[2453,1734.3],[2455.3,1727.8],[2457.5,1721.2],[2459.5,1714.5],[2461.6,1707.9],[2463.8,1701.3],[2466.3,1694.9],[2469,1688.6],[2471.8,1682.3],[2474.6,1676],[2477.4,1669.7],[2480.1,1663.5],[2482.8,1657.2],[2485.5,1650.9],[2488.2,1644.6],[2490.8,1638.3],[2493.5,1632],[2496.1,1625.7],[2498.7,1619.4],[2501.2,1613],[2503.8,1606.7],[2506.3,1600.4],[2508.8,1594.1],[2511.3,1587.8],[2514.1,1581.5],[2517.1,1575.4],[2520.3,1569.3],[2523.5,1563.3],[2526.6,1557.2],[2529.5,1550.9],[2532.1,1544.6],[2534.5,1538.2],[2536.7,1531.7],[2538.9,1525.3],[2541.1,1518.8],[2543.3,1512.2],[2545.4,1505.7],[2547.6,1499.2],[2549.8,1492.7],[2552.3,1486.3],[2554.9,1479.9],[2557.8,1473.6],[2560.8,1467.3],[2563.8,1461],[2566.8,1454.6],[2569.8,1448.3],[2572.7,1442],[2575.6,1435.6],[2578.4,1429.2],[2581,1422.8],[2583.4,1416.2],[2585.6,1409.6],[2587.9,1403],[2590.4,1396.6],[2593.2,1390.1],[2596.1,1383.7],[2598.9,1377.3],[2601.8,1370.8],[2604.7,1364.4],[2607.6,1358],[2610.4,1351.5],[2613.1,1345.1],[2615.7,1338.5],[2617.9,1331.9],[2620.1,1325.3],[2622.4,1318.7],[2624.9,1312.1],[2627.6,1305.6],[2630.5,1299.2],[2633.4,1292.7],[2636.2,1286.3],[2639.1,1279.8],[2642,1273.4],[2644.9,1266.9],[2647.8,1260.5],[2650.7,1254],[2653.6,1247.6],[2656.5,1241.2],[2659.5,1234.7],[2662.4,1228.3],[2665.2,1221.8],[2667.8,1215.3],[2670.2,1208.7],[2672.3,1202.1],[2674.4,1195.4],[2676.5,1188.7],[2678.5,1182],[2680.6,1175.4],[2682.7,1168.7],[2684.8,1162],[2686.9,1155.4],[2689,1148.7],[2691.1,1142.1],[2693.3,1135.4],[2695.4,1128.7],[2697.5,1122.1],[2699.6,1115.4],[2701.8,1108.8],[2703.9,1102.1],[2706,1095.5],[2708.2,1088.8],[2710.3,1082.2],[2712.4,1075.5],[2714.6,1068.9],[2716.7,1062.2],[2718.9,1055.6],[2721,1048.9],[2723.2,1042.3],[2725.3,1035.6],[2727.5,1029],[2729.7,1022.4],[2731.8,1015.7],[2734,1009.1],[2736.1,1002.4],[2738.3,995.8],[2740.4,989.1],[2742.6,982.5],[2744.7,975.8],[2746.9,969.2],[2749,962.6],[2751.2,955.9],[2753.4,949.3],[2755.5,942.6],[2757.7,936],[2759.8,929.3],[2762.1,922.7],[2764.6,916.2],[2767.3,909.7],[2770.3,903.4],[2773.3,897],[2776.4,890.7],[2779.5,884.3],[2782.6,878],[2785.6,871.6],[2788.7,865.2],[2791.8,858.9],[2794.8,852.5],[2797.9,846.2],[2800.9,839.8],[2803.8,833.4],[2806.6,826.9],[2809.1,820.4],[2811.7,813.9],[2814.4,807.5],[2817.4,801.2],[2820.5,794.9],[2823.8,788.7],[2827.3,782.5],[2831,776.5],[2835.1,770.5],[2839.2,764.6],[2843.3,758.7],[2847.5,752.7],[2851.7,746.8],[2855.9,740.9],[2860,734.9],[2864.2,729],[2868.4,723],[2872.6,716.9],[2876.8,710.9],[2881,704.8],[2885.1,698.7],[2889.3,692.5],[2893.4,686.3],[2897.5,680],[2901.6,673.7],[2905.7,667.3],[2909.7,660.8],[2913.6,654.2],[2917.2,647.4],[2920.4,640.4],[2923.1,633.2]],20,14],[[[2923.6,593.4],[2919.9,584.8],[2915,576.2],[2909.3,567.8],[2902.8,559.5],[2896.4,551.5],[2890.9,543.8],[2887.2,536.2],[2885.6,528.9],[2885.2,521.8],[2885.4,514.6],[2885.6,507.5],[2885.9,500.3],[2886.3,493.1],[2886.7,485.8],[2887.1,478.5],[2887.2,471.2],[2887.2,463.8],[2886.9,456.5],[2886.5,449.1],[2885.8,441.7],[2884.9,434.3],[2883.5,426.9],[2881.3,419.5],[2877.9,412.6],[2873.7,406.2],[2868.8,400.2],[2863.5,394.7],[2857.9,389.5],[2851.9,384.7],[2845.8,380.2],[2839.6,375.8],[2833.6,371.4],[2828.1,366.8],[2823,361.8],[2818.4,356.6],[2814.4,350.9],[2810.7,345],[2807.3,338.8],[2804,332.6],[2800.7,326.3],[2797.4,320.1],[2794.2,313.8],[2791,307.5],[2787.9,301.2],[2784.9,294.8],[2781.9,288.5],[2779.1,282.1],[2776.4,275.7],[2773.8,269.2],[2771.4,262.8],[2769.3,256.3],[2767.5,249.7],[2765.9,243.3],[2764,237],[2761.8,230.8],[2759.5,224.8],[2757.3,218.8],[2755.5,212.5],[2754,206.1],[2752.8,199.5],[2751.9,192.8],[2751.1,185.9],[2750.4,178.9],[2749.9,171.8],[2749.8,164.6],[2750.2,157.5],[2751.2,150.4],[2752.6,143.4],[2754.4,136.5],[2756.7,129.7],[2759.3,123.1],[2762.2,116.7],[2765.2,110.2],[2768.3,103.9],[2771.4,97.6],[2774.6,91.3],[2777.8,85.1],[2781.1,78.9],[2784.3,72.7],[2787.6,66.5],[2790.8,60.3],[2794,54.2],[2797.2,48],[2800.4,41.8],[2803.5,35.6],[2806.6,29.3],[2809.7,23.1],[2812.9,16.8],[2816,10.6],[2819.3,4.3],[2822.5,-1.9],[2825.8,-8.1],[2829.2,-14.3],[2832.5,-20.5],[2835.9,-26.6],[2839.4,-32.7],[2842.8,-38.8],[2846.3,-44.9],[2849.8,-50.9],[2853.4,-57],[2856.9,-63],[2860.5,-69],[2864.1,-75.1],[2867.7,-81.1],[2871.3,-87],[2875,-93],[2878.7,-99],[2882.3,-104.9],[2886,-110.9],[2889.7,-116.8],[2893.4,-122.8],[2897.1,-128.7],[2900.9,-134.6],[2904.7,-140.4],[2908.8,-146.1],[2913.4,-151.5],[2918.6,-156.5],[2924.6,-160.9],[2931.2,-165],[2938.1,-168.8],[2945.2,-172.5],[2952.3,-176.3],[2959.1,-180.2],[2965.1,-184.6],[2969.9,-189.8],[2973.6,-195.7],[2976.7,-202.1],[2979.6,-208.5],[2982.8,-214.7],[2986.3,-220.8],[2990,-226.7],[2993.8,-232.6],[2997.6,-238.4],[3001.4,-244.3],[3005.2,-250.2],[3009,-256],[3012.8,-261.9],[3016.6,-267.7],[3020.4,-273.6],[3024.2,-279.5],[3028,-285.3],[3031.8,-291.2],[3035.6,-297.1],[3039.4,-303],[3043.2,-308.9],[3047,-314.8],[3050.8,-320.7],[3054.5,-326.6],[3058.3,-332.5],[3062.1,-338.4],[3065.8,-344.3],[3069.6,-350.2],[3073.3,-356.2],[3077,-362.1],[3080.8,-368.1],[3084.5,-374.1],[3088.2,-380]],20,14],[[[878.9,1661.4],[885.6,1656.6],[892.1,1651.5],[898.6,1646.1],[905,1640.5],[911.2,1634.7],[917,1628.6],[922.4,1622.2],[927.4,1615.6],[932.1,1608.9],[936.5,1602.1],[940.8,1595.4],[944.8,1588.6],[948.8,1581.9],[952.5,1575.2],[956.2,1568.4],[959.7,1561.7],[963.1,1555],[966.6,1548.4],[970.1,1541.9],[973.7,1535.6],[977.5,1529.5],[981.4,1523.5],[985.2,1517.4],[988.9,1511.4],[992.7,1505.4],[996.4,1499.4],[1000.2,1493.5],[1003.9,1487.5],[1007.6,1481.6],[1011.4,1475.7],[1015.1,1469.8],[1018.9,1464],[1022.8,1458.2],[1026.7,1452.4],[1030.6,1446.7],[1034.6,1441.1],[1038.7,1435.5],[1042.9,1430],[1047.2,1424.6],[1051.7,1419.3],[1056.4,1414.2],[1061.4,1409.5],[1066.7,1405.2],[1072.3,1401.4],[1078.2,1398],[1084.2,1395],[1090.4,1392.3],[1096.8,1390.1],[1103.4,1388.4],[1110,1387],[1116.7,1386.1],[1123.5,1385.6],[1130.3,1385.5],[1137.1,1385.7],[1144,1386.2],[1150.9,1386.8],[1157.8,1387.7],[1164.7,1388.6],[1171.6,1389.5],[1178.5,1390.4],[1185.5,1391.2],[1192.6,1391.7],[1199.6,1391.9],[1206.7,1391.7],[1213.7,1391.2],[1220.7,1390.6],[1227.8,1390.3],[1234.9,1390.1],[1242,1390.1],[1249.1,1390.2],[1256.2,1390.5],[1263.3,1390.8],[1270.4,1391.1],[1277.4,1391.5],[1284.4,1391.9],[1291.4,1392.2],[1298.4,1392.4],[1305.3,1392.6],[1312.2,1392.7],[1319,1392.7],[1325.7,1392.5],[1332.3,1392.2],[1338.8,1391.8],[1345.1,1391.3],[1351.3,1390.9],[1357.3,1390.4],[1363,1389.7],[1368.5,1388.7],[1373.7,1387.2],[1378.4,1385.4],[1382.7,1383.1],[1386.5,1380.1],[1389.7,1376.6],[1392.4,1372.4],[1394.7,1367.8],[1396.7,1362.8],[1398.5,1357.4],[1400,1351.8],[1401.3,1346],[1402.4,1340.1],[1403.3,1334],[1404.1,1327.8],[1404.7,1321.5],[1405.2,1315.1],[1405.6,1308.7],[1406.2,1302.2],[1406.9,1295.8],[1407.8,1289.3],[1408.7,1282.8],[1409.5,1276.3],[1410.3,1269.7],[1411,1263.1],[1411.6,1256.4],[1412.2,1249.8],[1412.7,1243],[1413.1,1236.3],[1413.5,1229.6],[1413.9,1222.8],[1414.2,1216],[1414.6,1209.2],[1414.9,1202.4],[1415.5,1195.6],[1416.3,1188.8],[1417.4,1181.9],[1418.5,1175.1],[1419.6,1168.2],[1420.6,1161.3],[1421.6,1154.4],[1422.5,1147.5],[1423.2,1140.6],[1423.5,1133.7],[1423.6,1126.7],[1423.6,1119.8],[1423.7,1112.9],[1424,1105.9],[1424.6,1099],[1425.3,1092],[1426.2,1085],[1427.1,1078],[1427.9,1071.1],[1428.8,1064.1],[1429.7,1057.1],[1430.5,1050.1],[1431.4,1043.1],[1432.2,1036.1],[1433,1029.1],[1433.9,1022.1],[1434.7,1015],[1435.4,1008],[1435.9,1001],[1436.1,994],[1436.1,987],[1436,980],[1435.9,973],[1435.8,966],[1435.6,959],[1435.5,952],[1435.5,945],[1435.4,938],[1435.4,931],[1435.3,924],[1435.3,916.9],[1435.3,909.9],[1435.4,902.9],[1435.5,895.9],[1435.6,888.8],[1435.7,881.8],[1435.9,874.7],[1436.2,867.7],[1436.5,860.7],[1436.8,853.6],[1437.2,846.6],[1437.5,839.7],[1437.9,832.8],[1438.1,825.8],[1438.4,818.9],[1438.6,811.9],[1438.8,805],[1438.9,798.1],[1439.1,791.1],[1439.3,784.2],[1439.7,777.2],[1440.4,770.2],[1441.3,763.3],[1442.2,756.3],[1443.2,749.3],[1444.1,742.3],[1445.1,735.4],[1446,728.4],[1446.9,721.4],[1447.8,714.4],[1448.7,707.4],[1449.6,700.4],[1450.5,693.4],[1451.4,686.4],[1452.4,679.4],[1453.3,672.4],[1454.2,665.4],[1455.2,658.4],[1456.2,651.5],[1457.2,644.5],[1458.2,637.6],[1459.2,630.6],[1460.3,623.7],[1461.4,616.8],[1462.6,610],[1464,603.1],[1465.6,596.3],[1467.5,589.5],[1469.8,582.8],[1472.1,576.2],[1474.6,569.6],[1477.2,563.1],[1479.8,556.6],[1482.4,550.3],[1485.2,544],[1488,537.8],[1490.9,531.7]],12,1],[[[1498.6,494.4],[1498.4,487.7],[1498.3,481.1],[1498.4,474.4],[1498.9,467.8],[1499.8,461.2],[1501,454.7],[1502.5,448.2],[1504,441.6],[1505.7,435.1],[1507.5,428.6],[1509.4,422.1],[1511.7,415.7],[1514.3,409.4],[1517.1,403.2],[1520.2,397.1],[1523.2,390.9],[1526.4,384.8],[1529.5,378.7],[1532.7,372.5],[1535.9,366.3],[1539.2,360.1],[1542.4,353.9],[1545.7,347.7],[1548.9,341.4],[1552.1,335.1],[1555.3,328.7],[1558.5,322.3],[1561.7,315.9],[1564.9,309.4],[1568.2,303],[1571.7,296.6],[1575.4,290.3],[1578.9,284],[1582.3,277.7],[1585.3,271.2],[1588,264.7],[1590.7,258.1],[1593.3,251.6],[1595.8,245],[1598.4,238.4],[1600.9,231.9],[1603.4,225.3],[1605.9,218.8],[1608.4,212.2],[1610.9,205.7],[1613.4,199.2],[1615.9,192.7],[1618.4,186.2],[1620.9,179.7],[1623.4,173.3],[1625.9,166.9],[1628.4,160.4],[1630.9,154],[1633.1,147.6],[1635.1,141.1],[1637,134.5],[1638.8,128.1],[1640.7,121.6],[1642.7,115.2],[1644.9,108.6],[1647,102],[1649,96],[1650.6,91.1],[1652.4,87.5],[1654.6,84.7],[1657.9,82.6],[1662.2,81.1],[1667.6,80.1],[1673.7,79.5],[1680.3,79],[1687.2,78.5],[1694.2,78.1],[1701.4,77.6],[1708.6,77.3],[1715.9,77],[1723.1,76.7],[1730.4,76.5],[1737.6,76.4],[1744.7,76.5],[1751.8,76.8],[1758.8,77.3],[1765.7,77.8],[1772.6,78.2],[1779.5,78.6],[1786.3,79],[1793,79.5],[1799.6,80.2],[1806.1,81.3],[1812.6,82.5],[1819.1,83.8],[1825.5,85.1],[1832,86.4],[1838.6,87.8],[1845.4,89.2],[1852.4,90.6],[1859.7,91.8],[1867.4,92.6],[1875.5,92.8],[1884,92.4],[1892.6,91.3],[1901.3,89.3],[1909.8,86.7],[1918,83.3],[1925.8,79.2],[1933,74.5],[1939.6,69.3],[1945.5,63.5],[1950.6,57.2],[1955,50.6],[1959,43.8],[1962.6,36.9],[1966,30],[1969.3,23],[1972.4,16.1],[1975.3,9.2],[1978.2,2.2],[1980.9,-4.7],[1983.6,-11.7],[1986.1,-18.6],[1988.6,-25.5],[1990.9,-32.5],[1993.3,-39.4],[1995.5,-46.4],[1997.7,-53.3],[1999.8,-60.2],[2001.9,-67.1],[2004,-74],[2006.4,-80.9],[2008.9,-87.6],[2011.6,-94.3],[2014.4,-101],[2017.2,-107.6],[2020,-114.3],[2022.7,-121],[2025.4,-127.7],[2028.1,-134.4],[2030.8,-141],[2033.4,-147.7],[2036,-154.4],[2038.6,-161.1],[2041.2,-167.7],[2043.8,-174.4],[2046.3,-181.1],[2048.9,-187.7],[2051.4,-194.4],[2053.9,-201],[2056.5,-207.7],[2059,-214.3],[2061.5,-220.9],[2064,-227.6],[2066.5,-234.2],[2069,-240.8],[2071.3,-247.4]],12,1]];function Yr(e,t){let n=t?31:21,r=e%n,i=Math.floor(e/n);if(t)return e-.87*Math.sin(e*.319);let a=r<2?r*r*.25:r<14?r-1:r<16?14-(16-r)**2*.25:14;return i*14+a}var Xr=`fn follow(p:vec3f,c:vec4f,k:vec4f,t:f32,gust:f32,era:f32,poses:texture_2d<f32>)->vec3f{
  let j=i32(round(k.x));
  let q=textureLoad(poses,vec2i(j%256,j/256),0);
  let x=vec3f(cos(q.w),0.,sin(q.w));
  let z=vec3f(-x.z,0.,x.x);
  let model=textureLoad(poses,vec2i(j%256,j/256+i32(textureDimensions(poses).y)/2),0).w;
  let hatch=1.-smoothstep(.01,.46,model);
  let wagon=smoothstep(.71,.97,model);
  let body=1.-.14*hatch+.18*wagon;
  let rear=step(p.x,-.46)*step(.96,p.y);
  let roof=p.y*(1.+(.17*hatch+.27*wagon)*smoothstep(.84,1.27,p.y));
  let along=p.x*body-rear*(.52*wagon+.26*hatch);
  let pool=select(0.,max(0.,abs(along)-2.)*select(k.w,k.z,along>0.),c.w>2.5);
  return q.xyz+x*along+z*(p.z*(.94+.09*model))+vec3f(0.,roof+k.y*along+pool,0.);
}`,Zr=`fn engines(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  poses:texture_2d<f32>)->vec4f{
  let j=i32(round(k.x));
  let q=textureLoad(poses,vec2i(j%256,j/256),0);
  let heading=vec2f(cos(q.w),sin(q.w));
  let viewer=normalize(eye.xz-q.xz);
  let facing=dot(heading,viewer);
  let range=length(eye-p);
  let far=smoothstep(275.,1620.,range);
  let hot=1.06+5.27*far;
  let model=textureLoad(poses,vec2i(j%256,j/256+i32(textureDimensions(poses).y)/2),0);
  let along=dot(p.xz-q.xz,heading)/(1.-.14*(1.-smoothstep(.01,.46,model.w))+.18*smoothstep(.71,.97,model.w));
  let across=abs(dot(p.xz-q.xz,vec2f(heading.y,-heading.x)));
  var tint=c.rgb;
  if(c.w<.5){
    let n=normalize(cross(dpdx(p),dpdy(p)));
    if(c.w<-.5){
      let warm=.5+.5*sin(4.52*p.z+.12*p.x);
      tint=model.rgb*vec3f(1.06,.89,.82)*(.77+.24*warm);
      let edge=exp(-12.*abs(across-.66));
      tint+=vec3f(.089,.061,.033)*edge*warm;
      let sunRoof=1.-smoothstep(.33,.43,max(abs(along+.2)*.84,across*.75));
      tint*=1.-.84*sunRoof*step(.85,model.w)*step(1.13,p.y);
    }else if(c.w==0.){
      let light=pow(max(0.,dot(reflect(normalize(p-eye),n),normalize(vec3f(.71,.51,.36)))),3.);
      let trim=1.-smoothstep(.045,.117,abs(along+.1));
      tint*=.57+1.61*light+1.2*trim;
    }
    tint*=.44+.64*abs(n.y)+.11*abs(n.z);
  }else if(c.w<1.5){
    tint*=hot*(.126+2.11*smoothstep(-.49,.67,facing));
  }else if(c.w<2.5){
    tint*=hot*(.097+1.31*smoothstep(-.41,.43,-facing));
  }else{
    let delta=p.xz-q.xz;
    let off=abs(dot(delta,vec2f(heading.y,-heading.x)));
    let offset=abs(along)-1.955;
    let front=c.w<3.5;
    let beams=exp(-abs(off-.57)*mix(5.3,2.73,smoothstep(0.,2.9,offset)));
    let visible=select(-facing,facing,front);
    let spread=select(2.1,.837,front);
    let lamp=clamp(1.-smoothstep(.14,1.15,off)*.41,0.,1.);
    tint*=exp(-max(0.,offset)*spread)*(.17+.83*smoothstep(-.19,.65,visible))*(.14+1.27*beams)*lamp*(1.-smoothstep(.82,1.31,off));
  }
  return vec4f(tint,select(z,1.,c.w>2.5));
}`;function Qr(e,t){let n=[],r=new Y,i=new Y,a=L(2727),s=[],c=0,d=[6.41,6.63,7.09,1],f=[8.38,.14,.031,2],p=[2.77,2.5,2.02,3];for(let e of t){let{w:t,elevated:r,streetY:i}=e,o=e.seedLength??e.length,l=e.avenue?Pr.length:t>12?2:1;for(let u of[-1,1])for(let d=0;d<l;d++){let l=[],f=u*(e.avenue?Pr[d]:t*(t>12?d===1?.339:.129:.249)),p=a()*21,m=e.avenue?13.18+a()*1.28-d*.76:(r?14.1:9.8)+a()*1.91-d*3,h=i?{...e,samples:e.samples.map(([t,,n],r)=>{let a=e.axes[r];return[t,i(t+f*a[0],n+f*a[2])+.033,n]})}:e,g=i||e.gradedUntil?h.samples.map((t,n,r)=>{if(!i&&n>=e.gradedUntil)return 0;let a=i?2:1,o=r[Math.max(0,n-a)],s=r[Math.min(r.length-1,n+a)];return u*(s[1]-o[1])/Math.max(.1,Math.hypot(s[0]-o[0],s[2]-o[2]))}):void 0,_=e=>i&&g?h.samples.map((t,n,r)=>{let i=n+e*u*(r.length-1)/h.length;if(i<0||i>r.length-1)return 0;let a=Math.min(r.length-2,Math.floor(i));return(P(r[a][1],r[a+1][1],i-a)-t[1]-g[n]*e)/(Math.abs(e)-2)}):void 0;n.push({path:h,rise:g,front:_(7.25),rear:_(-4),offset:f,positions:l,side:u,speed:m,phase:p,queues:Math.max(2,Math.round(o/469))});let v=5+a()*8;for(;v<o-5;){l.push(e.seedLength?v*e.length/o:v),c++;let t=a(),n=t<.26?[.234,.193,.154,0]:t<.65?[.031,.032,.044,0]:[.072,.057,.069,0];s.push([n[0],n[1],n[2],c*.61803398875%1]),v+=e.avenue?13.55+a()**1.29*32.1:9.55+a()**1.7*(r?15:22)}}}let m=[0,0,0,-1],h=[0,0,0,0],_=[.021,.028,.049,0],v=[[-2.03,-.7],[-1.82,-.891],[1.77,-.891],[2.03,-.65],[2.03,.65],[1.77,.891],[-1.82,.891],[-2.03,.7]],b=(e,t)=>{let n=r.count;for(let[n,i]of v)r.point([n*t,e,i*t],m,h);return n},x=b(.15,.96),S=b(.83,1);for(let e=0;e<8;e++){let t=(e+1)%8;r.face(x+e,x+t,S+t),r.face(x+e,S+t,S+e),e>0&&e<7&&r.face(S,S+e,S+e+1)}let C=[[-1.74,.835,-.813],[1.284,.835,-.813],[1.284,.835,.813],[-1.74,.835,.813]],T=[[-1.12,1.36,-.71],[.57,1.36,-.71],[.57,1.36,.71],[-1.12,1.36,.71]];for(let e=0;e<4;e++){let t=(e+1)%4;r.quad(C[e],C[t],T[t],T[e],_,h)}r.quad(T[0],T[1],T[2],T[3],m,h);for(let e of[1,-1])for(let t of[-1,1]){let n=2.042*e,i=t*.377,a=e>0?d:f;r.quad([n,.52,i],[n,.52,i+.308*t],[n,.848,i+.308*t],[n,.848,i],a,h),r.quad([n,.848,i],[n,.848,i+.315*t],[1.776*e,.85,.837*t],[1.764*e,.85,i+.024*t],a,h)}i.quad([2.08,.22,-.84],[2.08,.22,.84],[6.67,.2,1.41],[6.67,.2,-1.41],p,h),i.quad([-2.04,.17,-.89],[-2.04,.17,.89],[-3.9,.165,.99],[-3.9,.165,-.99],[1.35,.049,.011,4],h);let E=new Float32Array(c*4);for(let e=0;e<c;e++)E[e*4]=e;let D=new ke(E,4);D.setUsage(o);let O=Math.ceil(c/256),k=new Float32Array(256*O*8),A=new g(k,256,O*2,w,l);A.minFilter=A.magFilter=u,A.generateMipmaps=!1;let ee=J(`流れる灯`,Zr,[y(A)],Xr,[y(A)]),te=r.mesh(e,ee,`車両`,4,-4,D),ne=yt(J(`灯の照り返し`,Zr,[y(A)],Xr,[y(A)]),!0),j=i.mesh(e,ne,`車の投光`,4,1,D);te.frustumCulled=j.frustumCulled=!1;let re=new ye(new xe,8.28);function ie(e,t){let r=0,i=0;for(let{path:a,rise:o,front:c,rear:l,side:u,offset:d,speed:f,phase:p,queues:m,positions:h}of n){let{samples:n,axes:g,length:_,elevated:v}=a,y=(a.streetY?e+p-.67*Math.sin(.28*(e+p)):Yr(e+p,v))*f*u;for(let e of h){let f=((e+y)%_+_)%_/_,h=(f+(a.streetY?.185:v?.265:.45)*Math.sin(Math.PI*2*m*f+p)/(Math.PI*2*m)+1)%1*(n.length-1),b=N(Math.floor(h),0,n.length-2),x=h-b,S=n[b],C=n[b+1],w=g[b],T=g[b+1],D=P(w[0],T[0],x),A=P(w[2],T[2],x),ee=re.center.set(P(S[0],C[0],x)+D*d,P(S[1],C[1],x),P(S[2],C[2],x)+A*d),te=s[i++];(!t||t.intersectsSphere(re))&&(E[r+1]=o?P(o[b],o[b+1],x):0,E[r+2]=c?P(c[b],c[b+1],x):0,E[r+3]=l?P(l[b],l[b+1],x):0,k.set(te,256*O*4+r),k[r++]=ee.x,k[r++]=ee.y,k[r++]=ee.z,k[r++]=Math.atan2(D*u,-A*u))}}te.visible=j.visible=r!==0;let a=r/4;for(let e of[te,j]){let t=e.geometry;t.instanceCount=a}D.needsUpdate=!0,A.needsUpdate=!0}return ie}var $r=(e=!1)=>`fn publicWorks(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,grain:texture_2d<f32>,s:sampler,trees:texture_2d<f32>,sc:sampler)->vec4f{
  let n=normalize(cross(dpdx(p),dpdy(p)));
  let sh=.55+.38*max(0.,dot(n,vec3f(.21,.84,-.5)));
  let d=length(p-eye);
  let dir=normalize(p-eye);
  let haze=vec3f(.051,.071,.119)*min(.85,d*.000079);
  let oxidized=select(vec3f(.012,.021,.029),vec3f(.006,.013,.025),c.a>1.5);
  var lit=c.rgb*sh;
  if(c.a==1.){
    let bank=.52+.25*sin(p.x*.201+p.z*.184)+.21*sin(p.x*.071-p.z*.063);
    let sub=textureSampleLevel(grain,s,p.xz*.113,clamp(log2(d*.008),.0,3.6));
    let mid=abs(k.y);
    let edge=abs(mid-k.z*.5);
    let lights=abs(fract(k.x/9.+.5)-.5)*27.;
    let puddle=exp(-.033*(lights*lights+(edge-1.7)*(edge-1.7)));
    let path=abs(fract(mid/(k.z*.25))-.49);
    let wear=.63+.37*smoothstep(.079,.26,abs(path-.178));
    let joint=1.-smoothstep(.043,.16,abs(fract(k.x/3.+.5)-.5)*9.);
    let drain=1.-smoothstep(.22,.41,edge);
    let near=(.76+.44*sub.r)*(.81+.37*bank)*wear*(1.-.091*joint-.62*drain);
    let bounce=vec3f(.038,.051,.075)*smoothstep(.241,.684,sub.r);
    let settled=(c.rgb*.61+bounce)*near+vec3f(.217,.117,.04)*puddle;
    lit=mix(settled,c.rgb*(.42+1.21*bank)*4.38,smoothstep(324.,1550.,d));
  }
  if(${e?`true`:`false`}){
    let h=p.y+250.;
    let highlight=exp(-abs(h-66.)*.12)+.74*exp(-abs(h-117.)*.17);
    let mark=textureSampleLevel(grain,s,p.xz*.019,1.92).r;
    let weathering=.51+.51*mark;
    let flood=(.58+.66*highlight)*(.72+.38*max(0.,n.z));
    let concrete=.62+.39*abs(n.y)+.12*sin(h*.78);
    let spot=clamp(.63+.43*highlight+.28*cos(h*.16),.42,1.47);
    let kind=round(k.x);
    lit*=weathering*select(concrete,flood,kind==2.);
    if(kind==1.){lit=vec3f(1.43,1.96,2.41)*sh*spot*weathering;}
    if(kind==2.){lit*=vec3f(1.57,1.73,2.14);}
    if(kind==3.){lit+=vec3f(.022,.013,.007)*exp(-abs(h-5.)*.21);}
  }
  if(c.a>2.5){lit=c.rgb;}
  if(c.a==4.){lit=c.rgb*(.25+.82*smoothstep(347.,1500.,d));}
  if(era>.5){
    let asphalt=textureSampleLevel(grain,s,vec2f(p.x+p.z*.52,p.z-p.x*.63)*.011,1.67);
    let shoots=smoothstep(.35,.78,asphalt.r+asphalt.g*.14);
    var low=oxidized*sh*select(.85,1.68,c.a==1.);
    if(c.a==1.){
      low=mix(low,vec3f(.009,.022,.012),.79*shoots)*(.47+.8*asphalt.r)*(1.-asphalt.g*.56);
    }
    if(${e?`true`:`false`}){
      // Use the same column of air as the adjoining quays. No residual
      // flood lighting or second veil. Preserve the fragment's view depth.
      let part=round(k.x);
      let steel=vec3f(.009,.014,.022);
      let zinc=vec3f(.014,.02,.031);
      let cement=vec3f(.016,.022,.026);
      var body=select(steel,zinc,part==1.);
      if(part==2.){body=vec3f(.006,.009,.014);}
      if(part==3.){body=cement;}
      if(part==4.){body=vec3f(.008,.011,.016);}
      let high=smoothstep(64.,126.,p.y+250.);
      let flank=pow(abs(dot(n,normalize(vec3f(.13,.39,-.69)))),3.);
      let rim=vec3f(.011,.018,.026)*flank*high*select(.21,1.,part==1.);
      let unlit=body*sh*(.61+.67*asphalt.r)+rim;
      return vec4f(stratum(p,eye,unlit,grain,s),z);
    }
    return vec4f(stratum(p,eye,low*occluded(trees,sc,p),grain,s),z);
  }
  return vec4f(lit+haze,z);
}`,ei=[.045,.043,.054,0],ti=[.024,.028,.041,0],ni=[4.16,1.15,.209,3],ri=[8.19,7.52,5.61,3],ii=[4.48,.095,.026,3];function ai(e,t,n,r){let i=$t(r);for(let e of[-1,1]){let t=e*285;for(let n of[-1,1]){let r=n*15.28+.84-e*1.58;i.box(Zt(t,127.8,r),2.65,1.83,2.65,ii,Xt),i.box(Zt(t,71,r),4.7,3.3,4.7,ri,Xt)}}for(let[e,[t,n]]of en.entries())i.box(Zt(e*20-390,t-.31,n),1.71,1.73,1.74,ri,Xt);for(let e=1;e<tn.length;e++){let[t,r,a]=tn[e-1],[o,s,c]=tn[e],l=Xt+Math.atan2(s-r,o-t),u=Math.hypot(o-t,s-r),d=Math.ceil(u/22);for(let e=0;e<d;e++){let f=(e+.5)/d,p=P(t,o,f),m=P(r,s,f)-.86,h=P(a,c,f),g=Math.abs(p)<402,_=Zt(p,h+3.1,m);n(_[0],_[2],h+3.1,g?1.7:.83,[1,.72,.47]),i.rod(Zt(p,h-3.81,m+1.62),Zt(p,h+3.11,m+1.62),.19,ti,4),i.box(_,g?2.71:1.94,g?1.49:1.16,3.47,g?ri:ni,l),i.box(Zt(p,h-.05,m),.93*u/d,.57,1.45,ni,l)}}let a=J(`Tokyo Port Link`,$r(!0)+Kn,q(t).concat(q(Un)));i.mesh(e,a,`レインボーブリッジ`,6,-3),rn().mesh(e,a,`台場側・取付部の橋台`,5,-3);let o=new Y;for(let[e,t,r]of[[3200,1630,.2],[3540,1950,.74],[3650,2890,-1],[3340,3301,.55],[3880,1650,1.76]])n(e,t,9,3.4,[1.2,.61,.219]),o.box([e,-249,t],48,5,12,ei,r),o.box([e,-245,t],24,5,8,ti,r),o.box([e,-241,t],16,2,8,ni,r),o.box([e+20*Math.cos(r),-244,t+20*Math.sin(r)],3,3,3,ii,r);o.mesh(e,J(`Anchorage`,$r()+Kn,q(t).concat(q(Un))),`停泊灯`,4)}var oi=[0,1,0];function si(e,t,n){let r=new Y,i=new Y,a=[],o=new yn(18,[390,760,1450,2600]),s=[],c=new Uint8Array(1048576),l=(e,t)=>Math.floor((e+800)*.25)+1024*Math.floor((t+1120)*.25);for(let[e,n,u]of Jr){let[d,f]=e[0],m=Math.hypot(d-85,f+61)<4,h=Math.hypot(d+134,f-117)<4,g=new p(e.map(([e,n])=>new xe(e,t(e,n)-250+u,n)));g.arcLengthDivisions=Math.max(650,e.length*6);let _=g.getLength(),v=3*Math.ceil(_/9),y=[],b=[];s.push({samples:y,axes:b,length:_,w:n,elevated:u>4});let x=(e,t,n)=>R(R(y[e],B(b[e],t)),[0,n,0]),S=u>5?[.205,.081,.034,1]:[.084,.063,.061,1];for(let e=0;e<=v;e++){let i=g.getPointAt(e/v),a=F(Math.min(e,v-e)/47)*(m?F((i.z-18)/153):1),s=h?F((i.x-210)/68):m?1-F(e/10):0;if(i.y=t(i.x,i.z)-250+.61+(u-.61)*a-9.75*s,y.push(i.toArray()),e%2==0&&s<.41){let e=Math.ceil(n*.1875);for(let t=-e;t<=e;t++)for(let n=-e;n<=e;n++)t*t+n*n<=e*e&&(c[l(i.x,i.z)+t+1024*n]=1)}if(b.push(H(Me(oi,g.getTangentAt(e/v).toArray()))),!e||e%3!=0||s>.88)continue;let d=e-3,f=m&&e<=12?r:o.at(i.x,i.z),p=f.count;for(let[t,r]of[[d,-n/2],[e,-n/2],[e,n/2],[d,n/2]])f.point(x(t,r,0),S,[t/3,r,n,u]);if(f.connect(p),u>5&&(f.quad(x(d,-.27,.06),x(e,-.27,.06),x(e,.27,.069),x(d,.27,.069),ti),f.rod(x(d,0,.22),x(e,0,.22),.14,[.61,.29,.11,4],3)),u>5&&e%15==0&&a>.08){let t=u*a+1.74;f.box(x(e,0,-t*.5-.23),3.5,t,3.5,ti)}for(let t of[-1,1]){let r=n*.5*t;if(f.quad(x(d,r,-2),x(e,r,-2),x(e,r,.62),x(d,r,.62),ei),n>12&&(f.rod(x(d,r,.53),x(e,r,.53),.211,[2.86,1.05,.21,4],3),f.rod(x(d,t*n*.25,.064),x(e-1,t*n*.25,.064),.081,[.756,.687,.566,4],3)),e%9==0&&s<.25){f.rod(x(e,r,.51),x(e,r,5.3),.112,ti,3),f.rod(x(e,r,5.3),x(e,r-t*1.96,5.3),.115,ti,3);let n=Math.atan2(b[e][2],b[e][0]);f.box(x(e,r-t*1.96,5.3),.491,.35,1.04,ni,n),Math.hypot(i.x,i.z)<735&&(f.box(x(e,r-t*1.96,5.54),.564,.138,1.125,ei,n),f.box(x(e,r,.51),.3,.62,.386,ti,n))}}}let C=s[s.length-1];a.push(m?Hr(C,t,i):C)}let u=J(`Road lighting`,$r()+Kn,q(n).concat(q(Un)));o.mesh(e,u,`主要街路と高架`,6,-2),r.count&&r.mesh(e,u,`旧道の下り口`,5,-2),i.count&&i.mesh(e,u,`庭園脇のカーブ`,4,-2);let d=Vr(t.streetY),f=new Y;return zr(d,f),f.mesh(e,u,`大通りの区画線`,4,-1),a.push(d),Object.assign(Qr(e,a),{paths:s,lane:(e,t)=>c[l(e,t)]===1})}var ci=`fn illuminated(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,uv:vec2f,grain:texture_2d<f32>,s:sampler)->vec4f{
  let h=p.y+232.5;
  let kind=round(c.a);
  let n=normalize(cross(dpdx(p),dpdy(p)));
  let q=p.xz-vec2f(1466.35,207.3);
  let side=max(0.,dot(n,normalize(vec3f(-.27,.44,.85))));
  let edge=pow(1.-abs(dot(n,normalize(eye-p))),3.);
  let metal=textureSampleLevel(grain,s,vec2f(p.x+p.z,p.y)*.032,1.).r;
  let weather=textureSampleLevel(grain,s,vec2f(q.x+q.y,p.y)*.146,.91).r;
  let shadow=(.57+.28*abs(n.x)+.23*metal);
  let y=fract((h+2.)/25.1);
  let hot=pow(1.-y,3.);
  let field=1.26*exp(-abs(h-47.)*.087)+.97*exp(-abs(h-104.)*.104)+.95*exp(-abs(h-163.)*.096)+1.4*exp(-abs(h-209.)*.112);
  let corner=smoothstep(1.24,6.,length(q))*(.43+.57*abs(n.z));
  var lit=c.rgb*shadow;
  if(kind<2.5||kind==8.){
    let white=fract(max(0.,h-150.)*(3.5/183.))>=.5;
    let paint=select(c.rgb,vec3f(1.23,.876,.582),white);
    let beam=.72+.57*max(0.,n.y)+.37*corner;
    let lum=(.47+hot*1.79+field*2.12)*select(.56,1.,kind==1.);
    lit=paint*lum*shadow*beam*(.72+.43*weather);
    lit+=vec3f(.69,.247,.041)*pow(max(0.,lum-1.34),1.78)*(.24+.24*corner);
    if(kind==8.){lit=paint*(.62+.41*abs(n.x)+.24*n.z)*(1.42-.5*smoothstep(285.,332.,h));}
  }
  if(kind==6.){lit*=.97+.57*sin(t*2.44);}
  if(kind==3.||kind==7.){lit*=.321+.84*side+.53*weather;}
  let rim=side*side*side*.097+.12*edge;
  let cold=vec3f(.47,.681,1.)*rim;
  let steel=(vec3f(.002,.005,.011)+vec3f(.012,.017,.025)*metal*metal+cold)*(.31+.68*weather);
  let slab=vec3f(.024,.031,.054)*(.63+metal)*(abs(n.y)*.46+.38);
  let baffle=select(1.,.46,kind==5.||kind==7.);
  let deck=(h>133.&&h<151.8)||(h>236.&&h<252.);
  let oxidized=select(steel,(steel*.47+slab)*baffle,deck)+select(vec3f(.0),vec3f(.084,.105,.142)*(.29+side),kind==9.);
  // Cold light grazes one flank of the primary chords and the folded
  // rims of the platforms. Thin infill diagonals stay in their shade.
  let width=select(6.31+28.*exp(-h*.026),8.+exp(-h*.02)*39.,h<110.);
  let flank=smoothstep(-.55,.71,(q.y-q.x*.13)/width);
  let ledge=exp(-abs(h-149.37)*2.4)+exp(-abs(h-250.29)*2.47);
  let polished=pow(max(0.,dot(n,normalize(vec3f(.534,-.663,.52)))),7.);
  let grease=select(.18,1.,kind==1.||kind==8.||kind==9.);
  let ribbon=(.59*polished+.46*edge+.27*side)*grease+.47*ledge;
  let weathered=oxidized+vec3f(.143,.208,.32)*ribbon*flank*(.62+.66*metal);
  let fog=vec3f(.002,.004,.007)*exp(-abs(h-40.)*.024);
  return vec4f(mix(lit+vec3f(.003,.005,.009),weathered*mix(.66,.92,smoothstep(97.,287.,h))+fog,era),z);
}
`;function li(e,t){let n=new Y,r=L(333),i=20*M,a=Math.cos(i),o=Math.sin(i),s=(e,t,n)=>[Ne[0]+a*e-o*n,t-232.5,Ne[1]+o*e+a*n],c=(e,t,n)=>s(e%4==0||e%4==3?-n:n,t,e%4<2?-n:n),l=[1,.238,.012,1],u=[.82,.169,.008,2],d=[.19,.07,.042,3],f=[3.9,1.59,.34,4],p=[4.2,3.55,2.4,5],m=[4.5,.006,.002,6],h=[.029,.021,.019,7],g=(e,t,r,i=l,a=r)=>n.rod(e,t,r,i,5,a),_=(e,t,r)=>n.box(e,t,t*.86,t,r,i);function v(e,t,n,r){for(let i=0;i<4;i++)g(c(i,e,t),c(i+1,e,t),n,r)}function y(e,t,r,i,a=t,o=16){n.rod(s(0,e,0),s(0,e+r,0),t,i,o,a,[0,0,0,0],!0)}let b=[[0,47.5],[13,39.4],[25.6,33.6],[38,28.55],[50.6,24.41],[63.4,21.02],[76,18.2],[88.5,15.86],[100.9,13.93],[113.4,12.29],[126.1,11.03],[139,10.2],[151,9.58],[163,8.74],[175,7.9],[187,7.21],[199,6.56],[211,5.99],[223,5.41],[235,4.8],[247,4.16],[258,3.72],[266,3.24],[274,2.67]];for(let e=1;e<b.length;e++){let[t,n]=b[e-1],[r,i]=b[e],a=.435+n*.027,o=l,s=u;v(t,n,a*.62,s),(e%3==0||e===1)&&v(t+.93,n,a*.37,o);for(let l=0;l<4;l++){let d=c(l,t,n),p=c(l+1,t,n),h=c(l+1,r,i),v=c(l,r,i);g(d,v,a,o,.48+i*.028);let y=V(d,v,.5),b=V(p,h,.5);if(e>2){let n=t<65?4:t<102?2:1;for(let t=0;t<n;t++){let r=V(d,p,t/n),i=V(d,p,(t+1)/n),c=V(v,h,t/n),l=V(v,h,(t+1)/n);g(r,l,a*.44,s),g(i,c,a*.44,s),t!==0&&g(r,c,a*.46,o),(e<=11||e%2==1)&&(g(V(r,i,.5),V(c,l,.5),a*.21,u),g(V(r,c,.5),V(i,l,.5),a*.21,u))}}else for(let t of[!1,!0]){let n=t?p:d,r=t?h:v;g(V(n,t?d:p,e===1?.09:.16),r,a*.56,u),g(n,V(r,t?v:h,e===1?.16:.24),a*.6,u)}(e===3||e===7||e===12||e===16||e===18||e===20)&&(_(d,t>130?1.81:2.8,f),(e===7||e===16)&&g(y,b,.31,f)),(e===12||e===18)&&_(c(l,t+2,n+1),1.18,m)}}for(let e=0;e<4;e++){let t=(t,n)=>V(c(e,n,44-n*.418),c(e+1,n,44-n*.418),t);for(let e=0;e<20;e++){let n=e/20,r=(e+1)/20,i=e=>11+22*Math.sin(e*Math.PI)**.57;g(t(n,i(n)),t(r,i(r)),.94),e%2==1&&g(t(n,i(n)),t(n,38),.32,u)}g(c(e,7,3.4),c(e,245,2.6),.38,d)}let x=[.099,.051,.032,10],S=[.48,.118,.034,9],C=[1.61,.538,.107,4],w=(e,t)=>{v(e,t,.274,d),v(e+.38,t,.104,S),v(e+1.23,t,.092,x);for(let n=0;n<4;n++){let r=Math.ceil(t*.59);for(let i=0;i<r;i++){let a=i/r,o=(r,i)=>V(c(n,e+r,t+i),c(n+1,e+r,t+i),a);g(o(0,0),o(1.23,0),.096,x),g(o(0,0),o(-1.67,-1.21),.097,S),i%4==0&&_(o(.28,.13),.48,C)}}};for(let[e,t]of[[38,29.2],[63.4,21.78],[88.5,16.48],[126.1,11.77],[135.23,18.82],[150.61,16.77],[175.2,9.21],[211,6.82],[235.4,5.98],[258.13,4.461]])w(e,t);for(let e=0;e<4;e++)for(let t of[-1,1]){let n=(n,r,i)=>V(c(e,n,r),c(e+1,n,r),.5+t*i);g(n(123.6,11.32,.46),n(136,17.95,.482),.33,l),g(n(131,10.51,.47),n(136,17.95,.354),.34,d),g(n(134.1,16.63,.42),n(137.6,19.07,.278),.24,S),g(n(149.4,14.3,.46),n(157.4,8.24,.41),.31,d)}n.box(s(0,77,0),4.7,132,4.7,d,i);for(let e=0;e<30;e++){let t=20+e*3.86,r=e%2?1:-1,a=-3.76-e%2*1.43,o=r*2.83;for(let e of[-.72,.72])g(s(a+e,t,o),s(a+e,t+3.86,-o),.139,x),g(s(a+e,t+1,o),s(a+e,t+4.86,-o),.069,S);n.box(s(-4.46,t,o),3.13,.185,1.14,d,i);for(let e=0;e<6;e++)g(s(a-.68,t+3.86*e/6,o*(1-e/3)),s(a+.68,t+3.86*e/6,o*(1-e/3)),.071,S)}for(let e of[-2.91,2.91])g(s(e,119,.43),s(e*.63,234,.43),.416,x),g(s(e,119,1.04),s(e*.63,234,1.04),.25,S);n.box(s(0,10,0),63,20,62,[.13,.084,.048,3],i);for(let[e,t,r,a]of[[133,26,3,d],[135.2,33,1.4,l],[137.3,38,2.7,h],[139.1,39.4,1.2,l],[141,39.5,2.65,d],[142.7,39.5,.73,f],[145,39.7,3.65,d],[147.2,40,1.45,h],[148.45,39.4,.76,p],[149.35,37.3,.98,d],[150.4,32,.86,l]])n.box(s(0,e,0),t,r,t,a,i);for(let e of[141,145.24])for(let t=0;t<4;t++){let a=c(t,e,19.92),o=c(t+1,e,19.92);for(let s=0;s<21;s++){let c=r()>.21?[2.19,.98+r()*.98,.46+r()*.53,5]:d;n.box(V(a,o,(s+.5)/21),t%2?.42:1.52,e===141?1.72:2.48,t%2?1.52:.42,c,i)}}for(let e=0;e<4;e++){let t=(t,n,r)=>V(c(e,n,r),c(e+1,n,r),t);for(let e=0;e<=21;e++)g(t(e/21,139.41,20.22),t(e/21,147.4,20.22),e%7==0?.21:.102,x);for(let e=0;e<10;e++)g(t(e*.1,134.9,17.04),t((e+1)*.1,137.49,19.1),.136,S),g(t(e*.1,137.49,19.1),t((e+1)*.1,134.9,17.04),.134,S),e%2==0&&_(t(.05+e*.1,139.62,20.21),.76,f);for(let t of[140.03,142.39,143.82,146.59])g(c(e,t,20.26),c(e+1,t,20.26),.115,x)}for(let e of[137.89,147.74])v(e,20.12,.213,C);y(236,6,4,d,8),y(240,8,2,f,8.5),y(242,8.7,5,h,8.7),y(247,8.8,2.25,p,8.6),y(249.25,8.9,1,d),y(250.25,8.1,2,l,6.75);for(let e=0;e<14;e++){let t=e*2*Math.PI/14;g(s(Math.cos(t)*8.8,241,Math.sin(t)*8.8),s(Math.cos(t)*8.8,250,Math.sin(t)*8.8),.25,d)}let T=[.931,.214,.024,8];for(let[e,t,n]of[[256,270,1.18],[270,278,1.72],[278,283,1.55],[283,296,1.44],[296,307,1.21],[307,318,.96],[318,325,.73],[325,333,.36]]){y(e,n,t-e,T,n*.94,12),y(e,n+.55,.55,x);for(let r of[2,4,6,8,10])e+r+.3<t&&y(e+r,n+.12,.19,d);if(t<=325)for(let r=0;r<6;r++){let i=r*Math.PI/3,a=(e,t)=>s(e*Math.cos(i),t,e*Math.sin(i));g(a(n+.38,e+.89),a(n+.38,t-.48),.153,T);for(let r of[.19,.81])g(a(n*.84,e+(t-e)*r),a(n+.44,e+(t-e)*r),.122,x)}}for(let[e,t]of[[240.18,8.83],[242.24,8.87],[245.7,8.85],[247.23,9.03],[250.32,8.93],[252.12,7.12],[266.38,4.52],[271.36,3.52],[281.7,2.49],[300.3,1.97],[314.1,1.71]]){let n=(e,n)=>s(Math.cos(e*Math.PI/12)*t,n,Math.sin(e*Math.PI/12)*t);for(let t=0;t<24;t++)g(n(t,e),n(t+1,e),.138,S),(e===252.12||e===266.38)&&(g(n(t,e),n(t,e+.98),.063,x),g(n(t,e+.98),n(t+1,e+.98),.066,x))}_(s(0,333,0),2.36,m),n.mesh(e,J(`Sodium / oxide`,ci,q(t)),`日本電波塔`,6,-6)}function ui(e,t){let n=document.querySelector(`.view-picker`),r=n.querySelector(`#view`),i=n.querySelector(`#view-label`),a=i.textContent,o=n.querySelector(`#view-menu`),s=Array.from(o.querySelectorAll(`[role=menuitemradio]`));function c(e){let t=String(e);if(r.value===t)return;r.value=t;let n=s.find(e=>e.value===t);r.querySelector(`.view-symbol`)?.remove();let o=n?.querySelector(`svg`)?.cloneNode(!0);o&&(o.classList.add(`view-symbol`),i.before(o)),i.textContent=n?.textContent?.trim()||a,r.setAttribute(`aria-label`,`視点を移動、`+i.textContent);for(let e of s)e.setAttribute(`aria-checked`,String(e===n))}function l(e){e.focus({preventScroll:!0}),e.scrollIntoView({block:`nearest`})}function u(e=0){t(),o.hidden=!1,r.setAttribute(`aria-expanded`,`true`),l(s.find(e=>e.value===r.value)??s[e])}function d(e=!1){o.hidden||(o.hidden=!0,r.setAttribute(`aria-expanded`,`false`),e&&r.focus({preventScroll:!0}))}for(let t of s)t.setAttribute(`aria-keyshortcuts`,String(s.indexOf(t)+1)),t.tabIndex=-1,t.onclick=n=>{e(Number(t.value)),d(n.detail===0),n.detail!==0&&document.querySelector(`canvas`)?.focus({preventScroll:!0})};r.onpointerdown=t,r.onclick=()=>o.hidden?u():d(),n.onkeydown=e=>{if(/^Numpad[0-9]$/.test(e.code)){o.hidden||(e.preventDefault(),e.stopPropagation());return}if(o.hidden){if(e.key!==`ArrowUp`&&e.key!==`ArrowDown`)return;e.preventDefault(),e.stopPropagation(),u(e.key===`ArrowUp`?s.length-1:0);return}if(e.stopPropagation(),e.key===`Tab`){d(!0);return}let t=s.indexOf(document.activeElement);switch(e.key){case`Escape`:d(!0);break;case`Home`:l(s[0]);break;case`End`:l(s[s.length-1]);break;case`ArrowUp`:l(s[(t+s.length-1)%s.length]);break;case`ArrowDown`:l(s[(t+1)%s.length]);break;default:return}e.preventDefault()};function f(e){!o.hidden&&!n.contains(e.target)&&d()}return document.addEventListener(`pointerdown`,f,!0),document.addEventListener(`focusin`,f),window.addEventListener(`blur`,()=>d()),{set:c,close:d,shortcuts:s.map(e=>Number(e.value)),get open(){return!o.hidden}}}function di(e,t,n){let r=e=>document.getElementById(e);document.body.classList.add(`roppongi`),n&&document.querySelectorAll(`a.places`).forEach(e=>e.href=n);let i=ui(n=>{t(),e(n),i.set(n)},t),a=r(`loading`).querySelector(`.line`);return document.querySelector(`.view-picker`).addEventListener(`wheel`,e=>e.stopPropagation(),{passive:!0}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&i.close()}),document.addEventListener(`keydown`,e=>{!i.open||e.code!==`KeyH`||e.repeat||e.metaKey||e.ctrlKey||e.altKey||(e.preventDefault(),e.stopPropagation(),i.close(),t(),document.body.classList.add(`hide`),document.querySelector(`canvas`)?.focus())},!0),i.set(-1),{get open(){return i.open},shortcuts:i.shortcuts,set:i.set,toggle(){i.open||document.body.classList.toggle(`hide`)},progress(e,t){let n=Math.min(100,Math.max(0,Math.round(e)));a.style.setProperty(`--progress`,String(n/100)),a.setAttribute(`aria-valuenow`,String(n)),r(`status`).textContent=t},ready(){document.body.classList.add(`ready`),r(`loading`).inert=!0},fail:e=>{t(),e&&(r(`garden-reason`).textContent=e),document.dispatchEvent(new Event(`garden-failed`))}}}var fi=e=>new URLSearchParams(e).get(`year`)===`2127`;function pi(e){let t=e,n=Number(e),r=0;return{get future(){return t},get age(){return n},get serial(){return r},get year(){return n===0?2027:n===1?2127:2027+N(Math.round(n*100),1,99)},get exposure(){return n},select(e){t!==e&&(t=e,r++)},advance(e,r=!1){let i=e>.5?.12:Math.max(0,e);n=r?Number(t):N(n+(t?i:-i)/3.35)}}}function mi(){let e=pi(fi(location.search)),t=document.getElementById(`year`),n=Array.from({length:4},()=>document.createElement(`span`));t.replaceChildren(...n);let r=Array.from(document.querySelectorAll(`nav div button`)),i=matchMedia(`(prefers-reduced-motion: reduce)`),a=0,o=-1;function s(){r.forEach((t,n)=>{let r=Number(e.future)===n;t.classList.toggle(`active`,r),t.setAttribute(`aria-pressed`,String(r))}),document.title=`六本木ヒルズ　`+(e.future?2127:2027)+` ｜ The Garden After Us`}function c(t){document.body.classList.contains(`ready`)&&(e.select(t),s())}return r.forEach((e,t)=>e.addEventListener(`click`,e=>{c(t===1),e.detail&&document.querySelector(`canvas`)?.focus({preventScroll:!0})})),s(),{clock:e,select:c,tick(r){e.advance(r);let s=e.age,c=performance.now();if(s===o){a&&c>=a&&(t.classList.remove(`visible`),a=0);return}let l=s===0||s===1,u=String(e.year);n.forEach((e,t)=>{e.textContent!==u[t]&&(e.textContent=u[t])}),o!==-1&&(t.classList.toggle(`visible`,l||!i.matches),a=l?c+2100:0),o=s}}}var hi=`the-garden-after-us.sound`;function gi(e){try{let t=localStorage.getItem(hi);return t===null?e:![`off`,`false`,`0`,`muted`].includes(t)}catch{return e}}function _i(e,t){let n=document.querySelector(`#audio`),r,i,a=gi(!0),o=document.hasFocus(),s=!1,c=!1,l=!1,u=!1,d=0,f=()=>a&&o&&s&&!document.hidden&&!c,p=()=>f()&&l&&r?.state===`running`;function m(){let e=a?p()?`playing`:f()?`waiting`:`paused`:`muted`;n.dataset.state=e,n.setAttribute(`aria-pressed`,String(a)),n.title=(e===`waiting`?`操作すると再生します。`:e===`paused`?`一時停止中。`:``)+(a?`環境音をオフにする（M）`:`環境音をオンにする（M）`),n.setAttribute(`aria-description`,n.title)}function h(){let e=r;l=!1,r=i=void 0,e&&(e.onstatechange=null,e.state!==`closed`&&e.close().catch(()=>{})),m()}function g(e){if(!i||!r||l===e)return;let n=r.currentTime,a=i.volume;if(typeof a.cancelAndHoldAtTime==`function`)a.cancelAndHoldAtTime(n);else{let e=a.value;a.cancelScheduledValues(n),a.setValueAtTime(e,n)}r.state===`running`?a.linearRampToValueAtTime(e?t:0,n+(e?.098:.042)):a.setValueAtTime(0,n),e||i.release?.(n+.047),l=e}function _(){try{g(f()&&!u&&r?.state===`running`),m()}catch{h()}}function v(){if(clearTimeout(d),!f()||u){_();let e=r;e?.state===`running`&&(d=window.setTimeout(()=>{r===e&&!f()&&e.suspend().then(()=>{e===r&&f()&&v()}).catch(_)},165))}else try{r&&r.state!==`closed`||(r=new AudioContext,i=e(r),i.volume.value=0,r.onstatechange=_);let t=r;_(),t.state!==`running`&&t.resume().then(_,_)}catch{h()}}function y(){if(s&&!c){a=!a,u=!1,o=document.hasFocus();try{localStorage.setItem(hi,a?`on`:`off`)}catch{}v()}}function b(e){if(!s||!a||p()||!e.isTrusted)return;let t=e instanceof KeyboardEvent?e.code:``;t===`KeyM`||e.composedPath().includes(n)&&(!t||t===`Enter`||t===`Space`)?u=!0:e instanceof KeyboardEvent&&(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)||(u=!1,o=document.hasFocus(),v())}n.onclick=e=>{y(),e.detail&&document.querySelector(`canvas`)?.focus({preventScroll:!0})};for(let e of[`keydown`,`pointerdown`,`pointerup`,`touchend`,`click`])window.addEventListener(e,b,{capture:!0,passive:!0});window.addEventListener(`blur`,()=>{o=!1,v()}),window.addEventListener(`focus`,()=>{o=!0,v()}),document.addEventListener(`visibilitychange`,()=>{o=document.hasFocus(),v()}),window.addEventListener(`storage`,e=>{(e.key===hi||e.key===null)&&(a=gi(!0),u=!1,v())}),window.addEventListener(`garden-failed`,()=>{c=!0,v()},{capture:!0}),window.addEventListener(`pagehide`,e=>{o=!1,v(),e.persisted||h()}),window.addEventListener(`pageshow`,e=>{e.persisted&&(a=gi(a),o=document.hasFocus(),v())});function x(){!s&&document.body.classList.contains(`ready`)&&(S.disconnect(),s=!0,o=document.hasFocus(),v())}let S=new MutationObserver(x);return S.observe(document.body,{attributeFilter:[`class`]}),m(),x(),{toggle:y,playing:p,dispose:h,get status(){return a?r?.state??`waiting`:`muted`}}}function vi(e){return(.38+lt*Math.exp(-.117*ut(e)))/1.59}function yi(e,t,n,r){let[i,a]=He(e),o=0,s=0,c=1e5;for(let n of Ke){let r=Math.max(.05,I(e,n)),i=1/(.36+r*r);o+=i,s+=i*((n[0]-e[0])*Math.cos(t)+(n[1]-e[1])*Math.sin(t))/r,c=Math.min(c,r)}let l=(1-F((Math.min(...Ue.map(e=>Math.abs(e-i)))-.21)/.93))*(1-F((a-1.1)/3.2));return{s:i,d:a,side:N(s/o,-1,1),level:N((.104+1.02/(1+c*.39))*(1-.59*l)),current:tt(r),tail:tt(r-.613),air:F((n-vi(c)+.232)/.424),step:F((n-vi(1.6)+.123)/.205),near:c,shadow:l}}function bi(e,t){let[n,r]=He(e),i=0;for(let[e,a,o]of t){if(Math.abs(n-e)>2||Math.abs(r-a)>2)continue;let t=Math.hypot((n-e)*(1-r/26),r-a);i=Math.max(i,1-F((t/o-.62)/.86))}let a=1-F((r-.24)/6.56),o=F((nt(e)+.04+a*.11-.68)/.19);return{soil:i,wet:(1-i)*o*(1-F((r-5.83)/3.51))}}function xi(e){let t=L(71439),n=24e3,r=Math.PI*2,i=new Map;function a(i){let a=i===`hinge`?1.27:i===`drop`?.29:.45,o=e.createBuffer(1,Math.ceil(a*n),n),s=o.getChannelData(0),c=e=>1+(t()-.5)*e,l=(e,t,i,a,o)=>{let c=0;for(let l=Math.floor(e*n),u=0;l<s.length&&u<a*5*n;l++,u++){let e=u/n,d=e/a;c+=r*t*(1+i*(1-Math.exp(-d)))/n,s[l]+=Math.sin(c)*o*Math.exp(-d)*Math.min(1,e*1490)}},u=(e,i,a,o,c)=>{let l=1-Math.exp(-r*i/n),u=0,d=0;for(let r=Math.floor(e*n),i=0;r<s.length&&i<o*6*n;r++,i++){let e=i/n;d+=l*(2*t()-1-d),u+=l*.32*(d-u),s[r]+=c*(d-u)*Math.min(1,e/a)*Math.exp(-e/o)}};if(i===`wood`||i===`soil`){let e=i===`wood`,n=.068*c(.66),r=c(.55);if(l(.003,(e?126:87)*c(.27),-.38,.021,e?.22:.106),u(0,262*c(.51),.009,.036,.814),u(.007,(e?1130:818)*c(.697),.005,.019,(e?.245:.197)*r),u(n*.68,e?1890:1630,.013,.029,.126*c(.781)),u(n,449,.008,.023,.282),e)l(.007,232*c(.238),-.09,.022,.096*r),l(.009,477*c(.173),-.032,.017,.026),t()<.38&&u(n,3360,.002,.024,.046);else for(let e=0;e<13;e++)u(.011+t()**1.43*.135,1570+t()*3550,.002,.007,.111*c(.74))}else if(i===`rain`){let e=.019*c(.6),n=.064*c(.48);u(.003,1130*c(.23),.012,.038,.217),u(e,3840*c(.42),.027,n,.122);for(let n=0;n<12;n++){let n=t()**1.77,r=558+1526*t();l(e+.127*n,r,.086+.47*t(),6/r,.073*c(.56)*(1-n*.6))}}else if(i===`drop`)for(let e=0;e<4;e++){let e=.015+.12*t();l(e,611+t()*858,.31+t()*.62,.007,.074+t()*.13),u(e,2690+1880*t(),.001,.009,.087)}else l(0,1200,.001,.27,.8),l(.001,3187,-.002,.16,.31),u(0,2700,.001,.018,.68),l(.173,1202,-.002,.12,.22);for(let e=0;e<s.length;e++)s[e]=Math.tanh(s[e])*Math.min(1,(s.length-e)/192);return o}return e=>{let n=i.get(e);if(n||i.set(e,n=[]),n.length<6){let t=a(e);return n.push(t),t}let[r]=n.splice(Math.floor(t()*3),1);return n.push(r),r}}function Si(e){let t=L(70007),n=xi(e),r=(t,n=0)=>{let r=e.createGain();return r.gain.value=n,r.connect(t),r},i=t=>{let n=e.createStereoPanner();return n.connect(t),n},a=r(e.destination),o=e.createDynamicsCompressor();o.threshold.value=-9,o.knee.value=6,o.ratio.value=6,o.attack.value=.004,o.release.value=.13,o.connect(a);let s=r(o,1),c=r(s),l=r(s),u=e.createBuffer(2,Math.ceil(e.sampleRate*.77),e.sampleRate);for(let n=0;n<2;n++){let r=u.getChannelData(n);for(let n=0;n<r.length;n++){let i=n/e.sampleRate;r[n]=i<.014?0:(t()-.5)*Math.exp(-8*i)}}let d=e.createConvolver();d.buffer=u;let f=r(d,.22);s.connect(f),d.connect(o);function p(n,a,o,s,c,l){let u=24e3,d=e.createBuffer(1,Math.floor(u*l),u),f=d.getChannelData(0);for(let e=0;e<f.length;e++)f[e]=(2*t()-1)*Math.min(1,e/512,(f.length-1-e)/512);let p=e.createBufferSource();p.buffer=d,p.loop=!0;let m=e.createBiquadFilter(),h=e.createBiquadFilter(),g=i(n),_=r(g,s);return m.type=`highpass`,m.frequency.value=a,m.Q.value=-2,h.type=`lowpass`,h.frequency.value=o,h.Q.value=-3,g.pan.value=c,p.connect(m).connect(h).connect(_),p.start(),{v:_.gain,x:g.pan,cut:h.frequency}}p(c,48,121,.292,-.46,8.16),p(c,55,155,.215,.46,12.31);let m=p(c,130,548,.08,0,13.27);p(c,580,1280,.009,-.35,10.2);let h=e.createOscillator();h.frequency.value=58.3,h.connect(r(c,.0064)),h.start();let g=p(l,84,430,0,.5,17.4),_=p(l,400,1560,0,.1,12.68),v=p(l,1643,6750,0,-.4,9.37),y=p(l,146,635,0,-.54,13.6),b=p(l,3160,7120,0,.31,11.35),x=new Set,S=0,C=0,w=0,T=0,E=5,D=0,O=0,k=0;function A(a,o,c,l,u=0){if(o<2e-4)return;let d=e.createBufferSource(),f=i(s),p=r(f,o);d.buffer=n(a),d.playbackRate.value=l*(.93+.12*t()),f.pan.value=N(c,-1,1),d.connect(p),x.add(d),d.onended=()=>{x.delete(d),d.disconnect(),p.disconnect(),f.disconnect()},d.start(e.currentTime+u)}function ee({p:n,yaw:r,age:i,time:a,contact:o,running:s}){let u=e.currentTime,d=(e,t,n=.082)=>e.setTargetAtTime(t,u,n),p=yi(n,r,i,a),{d:h,air:x,current:ee,tail:te,shadow:ne}=p;w=p.level,T=p.side,D=x,d(c.gain,Math.cos(x*Math.PI*.5),.074),d(l.gain,Math.sin(x*Math.PI*.5),.119),d(f.gain,.276-.148*x),d(m.v,.038+.104/(1+.26*h)),d(m.x,.36*T),d(g.v,(.118+.183*ee)*(.478+.74*w),.368),d(g.x,T*.49-.21),d(g.cut,248+ee*157,.264),d(y.v,(.048+.092*te)*(.83+w*.37),.238),d(y.x,.37+T*.39),d(_.v,.021+.118*w*(.33*ee+.67*te*te),.226),d(_.x,T*.86),d(_.cut,669+1010*ee-94*ne,.246),d(v.v,(.0039+.022*te*te)*w,.154),d(v.x,T*.93);let j=Math.max(0,te-.47)*(.48+.52*Math.sin(4.16*a+.72*Math.sin(a*3.92)));if(d(b.v,w*(.003+.058*j),.062),d(b.x,.63*T-.24),a>=E){E=a+8+18*t();let e=G(7.65,.22),i=I(e,n);x>.65&&A(`hinge`,.023*w*x,((e[0]-n[0])*Math.cos(r)+(e[1]-n[1])*Math.sin(r))/i,1)}if(o){S++;let e=o.side*.129,n=(s?.484:.359)*(.78+.39*t());O=o.wet,k=o.soil;let r=p.step,i=s?1.08:.96;A(`wood`,n*(1-r*(.27+.62*k+.23*O)),e,i*(1-.125*r)),A(`soil`,n*r*(.162+.87*k),e,i*.88,.009),O>.18&&r>.04&&(A(`rain`,n*r*O*(.47+.42*t()),e,i,.014),O>.7&&t()>.62&&A(`drop`,n*.31*r*O,e,.9,.104+t()*.052))}C=u}return{update:ee,volume:a.gain,read:()=>({steps:S,level:w,side:T,openness:D,wet:O,soil:k,active:x.size,last:C}),release(e){for(let t of x)t.stop(e)}}}function Ci(){let e,t=_i(t=>e=Si(t),.427);return{toggle:t.toggle,read:()=>({on:t.playing(),state:t.status,...e?.read()}),update(n){if(t.playing())try{e?.update(n)}catch{t.dispose(),e=void 0}}}}function wi(){let e=0,t=0,n=()=>{e=t=0};function r(r,i,a,o,s,c,l,u=1){if(i<=0)return r;let d=Math.hypot(o,s),f=d?c/d:0,p=Math.sin(a),m=Math.cos(a),h=1-Math.exp(-i*(d?10:14));if(e+=((p*o+m*s)*f-e)*h,t+=((p*s-m*o)*f-t)*h,!d&&e*e+t*t<1e-8)return n(),r;let g=i*u,_=e*g,v=t*g,y=l(r,_,v),b=y[0]-r[0],x=y[1]-r[1];if(Math.abs(b-_)+Math.abs(x-v)>1e-8){let r=b*b+x*x;if(r<1e-16||b*_+x*v<=0)n();else{let n=Math.min(1,(b*_+x*v)/r)/g;e=b*n,t=x*n}}return y}return{advance:r,clear:n}}function Ti(e){let t=new Set,n=!1,r=!1,i=e=>e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.keyCode===229;function a(t){return t.repeat||t.defaultPrevented||i(t)||e()||document.hidden||!document.body.classList.contains(`ready`)||t.target instanceof Element&&!!t.target.closest(`input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]`)}window.addEventListener(`keydown`,e=>{if(e.code===`ShiftLeft`||e.code===`ShiftRight`){let i=t.size===0;t.add(e.code),i&&!a(e)&&(n=!n,r=!0)}else r&&(i(e)||e.code===`Tab`||/^(Meta|Control|Alt)(Left|Right)$/.test(e.code)?(n=!n,r=!1):/^Key[WASD]$/.test(e.code)&&(r=!1))},!0),window.addEventListener(`keyup`,e=>{t.delete(e.code)&&!t.size&&(r=!1)},!0);function o(){t.clear(),r=!1}return window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),{blocked:a,get running(){return n}}}var Ei=1.86,Di=4.36;function Oi(){let e=0,t=0,n=0,r=0;function i(){e=t=n=r=0}function a(i,a,o,s,c,l,u){let d=i/Math.max(1e-4,a),f=F((d-Ei)/2.5),p=Math.floor(e/Math.PI);e+=i*Math.PI/P(Ei/2.56,Di/3.66,f),r=Math.floor(e/Math.PI)===p?0:p%2?1:-1;let m=Math.min(d/Ei,1),h=1-Math.exp(-12*a);t=P(t,m*(1+.5*f),h),n=P(n,-.013*o*m,h),u&&(t=n=0);let g=N(53+(1.78-l)*14,48,80),_=t*Math.tan(c*M/2)/Math.tan(g*M/2)/s,v=_*Math.cos(e),y=-_*Math.cos(e*2);return{sway:.015*v,lift:.016*y,pitch:.003*y,yaw:.003*v,roll:n+.0085*t*Math.cos(e+Math.PI/6)}}return{reset:i,sample:a,get strike(){return r}}}function ki(e,t,n,r,i){let a=0,o=0,s=0,c=Ti(()=>n.open),l=Oi(),u=matchMedia(`(prefers-reduced-motion: reduce)`),d=new Set,f=wi(),p=[0,0],m=0,h=0,g=1,_=null,v=0,y=0,b=-1,x=()=>{d.clear(),_=null,f.clear(),l.reset(),s=0};function S(e){b=e,n.set(e)}function C(e){x(),a++;let n=Je[e];p=[...n.p],m=(e===0?Ye(t.aspect):n.az)*M,h=n.pitch*M,g=1,t.fov=n.fov,t.zoom=g,t.updateProjectionMatrix(),S(e),D(0)}let w=()=>{b!==-1&&S(-1)};function T(e,t){(e||t)&&(m+=N(e,-350,350)*.0028/g,h=N(h-N(t,-350,350)*.0028/g,-1.42,1.42),w())}e.onpointerdown=t=>{t.button===0&&document.body.classList.contains(`ready`)&&(e.focus(),e.setPointerCapture(t.pointerId),_=t.pointerId,v=t.clientX,y=t.clientY)},e.onpointermove=e=>{e.pointerId===_&&(T(e.clientX-v,e.clientY-y),v=e.clientX,y=e.clientY)},e.onpointerup=e.onlostpointercapture=e.onpointercancel=()=>{_=null},e.onwheel=e=>{e.preventDefault(),!n.open&&document.body.classList.contains(`ready`)&&(w(),g=N(g*Math.exp(-e.deltaY*(e.deltaMode===1?16:1)*.0017),1,5),t.zoom=g,t.updateProjectionMatrix())},window.onkeydown=t=>{if(c.blocked(t))return;let a=t.code;if(a===`KeyT`||a===`KeyM`){t.preventDefault(),t.repeat||(a===`KeyT`?r():i());return}if(a===`KeyH`){t.repeat||(n.toggle(),e.focus());return}let o=/^(?:Digit|Numpad)([1-9])$/.exec(a),s=a===`KeyR`?0:o?n.shortcuts[Number(o[1])-1]:void 0;s===void 0?/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(a)&&(t.preventDefault(),t.repeat||d.add(a)):(t.preventDefault(),t.repeat||(C(s),e.focus()))},window.onkeyup=e=>d.delete(e.code),window.addEventListener(`blur`,x),document.addEventListener(`visibilitychange`,x);let E=e=>Number(d.has(e));function D(e){let n=N(e,0,.1);T(525*n*(E(`ArrowRight`)-E(`ArrowLeft`)),410*n*(E(`ArrowDown`)-E(`ArrowUp`)));let r=E(`KeyW`)-E(`KeyS`),i=E(`KeyD`)-E(`KeyA`),a=p;p=f.advance(p,n,m,r,i,c.running?Di:Ei,$e),(r||i)&&w(),s=I(a,p),o+=s;let d=l.sample(s,n,i,g,t.fov,t.aspect,u.matches),[_,v]=et(p,m,h);t.position.set(p[0]+_+Math.cos(m)*d.sway,1.6+d.lift,p[1]+v+Math.sin(m)*d.sway),t.rotation.set(h+d.pitch,-m+d.yaw,d.roll,`YXZ`)}C(0);function O(){let e=l.strike;if(!e)return;let t=Math.sin(m),n=Math.cos(m);return{side:e,point:[p[0]+.17*t+e*.111*n,p[1]-.17*n+e*.111*t]}}function k(){b===0&&(m=Ye(t.aspect)*M,t.rotation.y=-m)}return{tick:D,goto:C,clear:x,reframe:k,landing:O,get distance(){return s},get running(){return c.running},get foot(){return p},get yaw(){return m},get ground(){return 0},get jump(){return a},read:()=>({running:c.running,travelled:o,local:He(p),p:[...p],ground:0,eye:t.position.y,camera:t.position.toArray(),roll:t.rotation.z,az:m/M,pitch:h/M,zoom:g,fov:t.getEffectiveFOV(),fixed:b+1})}}function Ai(e,t,n,r,o,s,c,l=!1){return oe(()=>{let u=y(n,t(e)),d=y(r,t(e)),f=e.sub(.5).mul(b(1.78,1)),p=ne(0,re(u.a,d.a)),m=ee(p.mul(-.117)).oneMinus(),h=we(f),g=y(o,f.mul(.59).add(b(c.mul(.04),c.mul(.012)))).r,_=y(o,f.mul(2.8).sub(b(c.mul(.02),c.mul(.1)))).r,v=ge(ue(-.28),ue(1.31),s),x=m.oneMinus().mul(l?lt:.72).add(h.mul(.18)).add(g.sub(.5).mul(.22)).add(_.sub(.5).mul(.085)).add(.045),S=v.sub(x),C=De(-.145,.145,S),w=ee(O(S).mul(-16)),T=ee(O(S).mul(-66)),E=b(.5).sub(e).mul(w.mul(l?.028:.041).add(T.mul(l?.015:.018))).mul(g.add(.8)),k=y(n,t(e.add(E))).rgb,te=y(r,t(e.sub(E))).rgb,j=ge(k,te,C).toVar();j.r.assign(ge(j.r,u.r,w.mul(.43).mul(C.oneMinus()))),j.b.assign(ge(j.b,d.b,w.mul(.43).mul(C))),j.addAssign(a(1,.68,.27).mul(w.mul(l?.065:.41).add(T.mul(l?.201:.51))).mul(ue(.22).add(_.mul(.8)))),j.addAssign(a(.055,.081,.093).mul(A(s.mul(Math.PI)).mul(l?.042:1)).mul(g.add(.65)));let ie=D(ne(j,a(0)));return i(ie,1)})()}function ji(e){let{x:t,y:n,z:r}=e.position,{x:i,y:a,z:o}=e.rotation,s=26.16+(t-Ae[0])*Math.sin(a)+(r-Ae[1])*Math.cos(a),c=Math.atan2(.1-n,s)-i;if(c<=-Math.PI/2)return 0;if(c>=Math.PI/2)return 1;let l=Math.tan(e.getEffectiveFOV()*Math.PI/360),u=.5+.5*Math.tan(c)/(l*Math.cos(o))+.5*e.aspect*Math.abs(Math.tan(o));return Math.min(1,Math.max(0,u))}function Mi(e,t,n){if(e<=0)return 0;let r=Math.max(.099*t+52,n?.25*t+5:0);return Math.min(t,Math.ceil(e*t+r))}var Ni=new e(4,4,{type:v,samples:4,minFilter:C,generateMipmaps:!0}),Pi=new e(4,4,{type:v,minFilter:C,generateMipmaps:!0}),Fi=h(`
fn finishNight(col:vec4f,shine:vec3f,st:vec2f,era:f32,adapt:f32,mode:f32)->vec4f {
  let dist=max(.04,col.a);
  let coord=st*2.-1.;
  let vig=1.-.056*dot(coord,coord);
  let hdr=max(vec3f(0.),(col.rgb+shine*mix(.155,.07,era))*vig);
  let base=hdr*(1.-era*adapt);
  let roll=max(vec3f(0.),base-.57);
  let mapped=min(base,vec3f(.57))+.43*(1.-exp(-2.326*roll));
  // Positive view metres for the geometry. Redistribute just the advancing
  // front, so kilometre-scale intervals survive the common exponential.
  let depth=select(rangeForTime(dist),dist,mode==1.);
  if (mode==2.) {
    let k=clamp(log(1.+dist)*.096,0.,1.);
    return vec4f(.04+.95*k*k, .02+.74*sin(3.14159*k), .84*(1.-k),depth);
  }
  return vec4f(mapped,depth);
}
${dt}`);function Ii(t,n,o,s,c){let l=new T,u=new he,f=new e(4,4,{type:v,samples:4}),p=()=>new e(4,4,{type:v,depthBuffer:!1}),m=p(),h=p(),g=e=>{let n=new fe(t,e);return n.outputColorTransform=!1,n},_=r(0),x=r(0),S=r(0),C=y(f.texture,Oe),w=[p(),p(),p(),p()],E=w.map((e,t)=>{let n=t?w[t-1]:f,o=y(n.texture),s=r(new he),c=(e,t)=>o.sample(Oe.add(s.mul(b(e,t)))).rgb,l=c(-1,-1).add(c(1,-1)).add(c(-1,1)).add(c(1,1)).mul(.25),u=t===0?ne(l.sub(.135),a(0)).min(7):l;return{px:s,dest:e,pass:g(i(u,1)),at:y(e.texture,Oe).rgb}}),O=Fi(C,E[0].at.mul(.23).add(E[1].at.mul(.34)).add(E[2].at.mul(.39)).add(E[3].at.mul(.42)),Oe,ht,x,S),k=g(O),A=g(i(D(O.rgb),1)),ee=g(Ai(b(Ee().x,Ee().y.oneMinus()),e=>b(e.x,e.y.oneMinus()),m.texture,h.texture,s,_,_t,!0)),te=new d,j=new d,re=!1;function ie(){re=!1;let{x:e,y:n}=t.getDrawingBufferSize(u);for(let t of[f,m,h])t.setSize(e,n);Ni.setSize(Math.max(4,Math.ceil(e*.55)),Math.max(4,Math.ceil(n*.55))),Pi.setSize(Ni.width,Ni.height);let r=e,i=n;for(let[e,t]of E.entries()){let n=e===0?.51:1.21;t.px.value.set(n/r,n/i),r=Math.max(2,Math.ceil(r*.5)),i=Math.max(2,Math.ceil(i*.5)),t.dest.setSize(r,i)}}let ae=bn(n,o),oe=xn(n),se={calls:0,triangles:0};function ce(e,r,i=!1){ht.value=Number(e),o.layers.mask=1<<(e?2:1)|9|1<<(e?5:4)|64|(e?512:0)|(gt.value>0&&gt.value<1?384:1<<(e?8:7));let a=e?Ni:Pi,s=Mi(ji(o),a.height,e);if(s&&(e||!re||!o.matrixWorld.equals(te)||!o.projectionMatrix.equals(j))){l.copy(o,!1),l.layers.mask=1|1<<(e?2:1),l.position.y=-o.position.y;let r=o.quaternion;l.quaternion.set(-r.x,r.y,-r.z,r.w),l.updateMatrixWorld(),a.scissorTest=!0,a.scissor.set(0,0,a.width,s),i||oe(l,s/a.height),t.setRenderTarget(a),t.render(n,l),e||(te.copy(o.matrixWorld),j.copy(o.projectionMatrix),re=!0)}i||oe(o,1),t.setRenderTarget(f),t.render(n,o),se.calls=t.info.render.drawCalls,se.triangles=t.info.render.triangles;for(let e of E)t.setRenderTarget(e.dest),e.pass.render();t.setRenderTarget(r),r?k.render():A.render()}function le(e,n,r=!1){let i=ae();e<1&&c(n,i),_t.value=n,_.value=e,gt.value=e,vt.value=tt(n),x.value=e>0&&e<1?.21*(1-Li(.19,.93,e)):0,e===1||e===0?ce(e===1,null):(ce(!1,m,r),ce(!0,h,r),t.setRenderTarget(null),ee.render())}return{resize:ie,render:le,stats:se,mode:S}}function Li(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var Ri=()=>new Promise(e=>setTimeout(e,0));async function zi(){let e=1024,t=L(101027),n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);function i(e,n,a,o,s){for(let c=0;c<o;c++){a+=(t()-.5)*1.18;let l=e+Math.cos(a)*(3+15*t()),u=n+Math.sin(a)*(3+15*t());r.lineWidth=s*(1-c/o)+.36,r.beginPath(),r.moveTo(e,n),r.lineTo(l,u),r.stroke(),s>1.12&&t()<.17&&i(l,u,a+(t()<.5?-1:1),12+t()*8,s*.52),e=l,n=u}}for(let n=0;n<22;n++)i(e*t(),e*t(),t()*6.28,17+33*t(),.97+3*t());let a=r.getImageData(0,0,e,e).data,o=new Uint8Array(a.length),c=s.lerp,l=new Float32Array(e*e);for(let n=0;n<8;n++){n%2==0&&await Ri();let r=4<<n,i=e/r,a=Float32Array.from({length:r*r},()=>t()-.5),o=158*.694**n;for(let t=0;t<e;t++){let n=Math.floor(t/i),u=(n+1)%r,d=s.smoothstep(t/i-n,0,1);for(let f=0;f<e;f++){let p=Math.floor(f/i),m=(p+1)%r,h=s.smoothstep(f/i-p,0,1);l[t*e+f]+=o*c(c(a[n*r+p],a[n*r+m],h),c(a[u*r+p],a[u*r+m],h),d)}}}for(let e=0;e<l.length;e++)o[4*e]=s.clamp(128+l[e],0,255),o[4*e+1]=a[4*e+3],o[4*e+2]=t()*255,o[4*e+3]=255;let u=new g(o,e,e);return u.minFilter=C,u.magFilter=x,u.wrapS=u.wrapT=j,u.generateMipmaps=!0,u.needsUpdate=!0,u}var Bi=`fn firmament(p:vec3f,eye:vec3f,col:vec4f,detail:vec4f,z:f32,era:f32,t:f32,st:vec2f,grain:texture_2d<f32>,s:sampler)->vec4f{
  let ray=normalize(p-eye);
  let h=max(0.,ray.y);
  let pixel=max(.000021,sqrt(length(cross(dpdx(ray),dpdy(ray)))));
  let horizon=exp(-h*9.);
  let low=exp(-h*3.8);
  let dusk=vec3f(0.,10.,33.)+vec3f(28.,49.,79.)*low+
    vec3f(52.,32.,16.)*horizon*horizon+vec3f(13.,4.,0.)*exp(-pow(h*83.,2.));
  if (era<.5){
    let grainA=textureSampleLevel(grain,s,vec2f(ray.z*1.1+ray.x*.19,ray.y*2.36),1.86).r;
    let grainB=textureSampleLevel(grain,s,vec2f(ray.z*2.8+ray.x*.37,ray.y*7.18),2.1).r;
    let variation=.48*(grainA-.5)+.22*(grainB-.5)+.183*sin(ray.z*18.+.86);
    let az=atan2(ray.z,ray.x);
    let district=.62+.39*sin(az*15.)+.291*cos(az*39.)+.159*cos(az*98.);
    let reflected=vec3f(22.,9.,1.)*exp(-h*67.)*district;
    let scatter=vec3f(31.,19.,4.)*exp(-h*23.)*(.32+variation)+reflected;
    let cirrus=vec3f(4.,7.,12.)*variation*(.3+.7*exp(-h*3.));
    return vec4f(pow(max(vec3f(0.),dusk+scatter+cirrus)/255.,vec3f(2.22)),39000.);
  }

  // Celestial coordinates stay fixed as the observer crosses the gallery.
  let axis=normalize(vec3f(-.214,1.,.305));
  let along=normalize(cross(axis,vec3f(.86,.15,.49)));
  let plane=dot(ray,axis);
  let arc=dot(ray,along);
  let gal=vec2f(arc,plane);
  let front=dot(ray,normalize(vec3f(.868,.11,.463)));
  let forward=smoothstep(-.81,.97,front);
  let f=gal+ray.yz*.003;
  let broad=textureSampleLevel(grain,s,f*vec2f(.91,2.84)+vec2f(.45,.78),.28).r-.5;
  let n0=textureSampleLevel(grain,s,f*1.76+vec2f(.171,.915),.163).r-.5;
  let warp=f+vec2f(.019*broad+.005*n0,.036*n0-.008*broad);
  let n1=textureSampleLevel(grain,s,warp*vec2f(4.03,6.47)+.172,.31).r-.5;
  let n2=textureSampleLevel(grain,s,(warp+vec2f(n1*.009,n0*.006))*vec2f(11.8,17.2),.89).r-.5;
  let n3=textureSampleLevel(grain,s,warp*40.,1.42).r-.5;
  let n4=textureSampleLevel(grain,s,warp*89.+.166,1.74).r-.5;
  // The two edges of the dust lane differ and fork at the bright knot.
  let fume=clamp(.39+.78*n1+.72*n0+.76*broad+.43*n2+.25*n3,.015,.91);
  let path=plane+.019*n2+.032*n0+.023*broad;
  let rift=plane+.055*broad+.027*n1+.012*sin(21.*arc)+.012*n2+.006*n3;
  let dark=1.-.99*exp(-pow(abs(rift)*46.,1.31));
  let arm=plane+.025+n0*.031+n1*.036+.012*n3+sin(32.*arc)*.007;
  let veil=dark*(1.-exp(-abs(arm)*91.)*clamp(.47+.37*sin(arc*13.)-.75*n1,0.,.82));
  let core=exp(-length(vec2f((arc+.026)*6.9,plane*11.)));
  let spine=exp(-abs(path)*24.)*(.19+.81*forward);
  let armlet=exp(-abs(arc-.329)*6.1)*forward;
  let braid=path-.013-abs(n1)*.095-.016*sin(arc*33.);
  let shoal=armlet*exp(-abs(braid)*29.)*clamp(.48+n2+1.61*n3+.71*n4,.0,1.6);
  let cloud=spine*veil*(.087+2.095*fume)*(1.+core*1.17*forward+.271*armlet)+.23*shoal*veil;
  let band=exp(-abs(plane-.027+n2*.024+n1*.018)*36.)*max(0.,.373+n0+n2*1.35+n3*.51);
  let corona=exp(-abs(path+.032)*15.)*forward;
  let floc=max(.11,1.+.78*n2+.89*n3+.61*n4);
  let level=max(.0,ray.y+.012);
  let vapor=textureSampleLevel(grain,s,vec2f(ray.z*.42+ray.x*.16,ray.y*6.2),1.2).r;
  let wave=vec3f(3.,6.,17.)+vec3f(22.,32.,55.)*exp(-level*6.1)+vec3f(76.,92.,117.)*exp(-level*21.)*(.82+.37*vapor);
  let fade=smoothstep(.001,.077,h);
  var c=pow(wave/255.,vec3f(2.18));
  let blue=vec3f(.032,.045,.091);
  let pale=vec3f(.093,.083,.093);
  let hue=mix(blue,pale,clamp(.4+core*.92+1.14*broad-.73*n1,0.,1.));
  c+=fade*(vec3f(.008,.013,.027)*spine+vec3f(.003,.004,.009)*corona*(.52+fume)
    +1.148*hue*cloud*cloud*floc+vec3f(.032,.026,.048)*band*forward*veil
    +vec3f(.055,.041,.031)*core*cloud*forward*floc);
  // Two conformal hemispheres crossfade across a broad overlap. An
  // individual stellar disc keeps the same angular aspect at all azimuths.
  let pole=normalize(vec3f(.893,0.,.45));
  let tangent=vec3f(-pole.z,0.,pole.x);
  let plane2=vec2f(dot(ray,tangent),ray.y);
  let dotP=dot(pole,ray);
  var light=vec3f(0.);
  let which=smoothstep(-.16,.16,dotP);
  if(dotP>-.16){
    let factor=2./(1.+dotP);
    light+=catalog(plane2*factor,pixel*factor,cloud,spine,veil)*which;
  }
  if(dotP<.16){
    let factor=2./(1.-dotP);
    light+=catalog(plane2*factor+vec2f(-2.41,.298),pixel*factor,cloud,spine,veil)*(1.-which);
  }
  let cluster=exp(-length(vec2f((arc-.373)*37.,(plane+.053)*63.)))*forward;
  let knots=exp(-length(vec2f((arc-.119)*69.,(plane-.077)*56.)))*forward;
  let concentration=(.895+min(.64,1.06*shoal+.82*armlet*spine*veil))*(1.+7.1*cluster+4.1*knots);
  c+=vec3f(.016,.022,.049)*(knots+cluster)*(.64+n2)*fade;
  c+=light*fade*concentration;
  return vec4f(c,39000.);
}
fn skyHash(cell:vec2f)->vec3f{
  var a=fract(cell.xyx*vec3f(.1031,.1030,.0973));
  a+=dot(a,a.yxz+33.33);
  return fract((a.xxy+a.yzz)*a.zyx);
}
fn star(plane:vec2f,scale:f32,pixel:f32,limit:f32)->vec3f{
  let coverage=pixel*scale;
  if(coverage>1.47){return vec3f(0.);}
  let q=plane*scale;
  let id=skyHash(floor(q));
  let l=pow(id.z,limit);
  let pos=fract(q)-.22-.56*id.xy;
  let dist2=dot(pos,pos);
  let sigma=clamp(coverage*(.594+.122*l*l),.006,.159);
  let disc=exp(-.5*dist2/(sigma*sigma));
  let tint=fract(8.73*id.x+7.29*id.y);
  let temp=mix(vec3f(.467,.71,1.26),vec3f(1.16,.865,.64),pow(tint,1.83));
  let glow=exp(-dist2/(sigma*sigma*11.))*.108*l*l;
  let energy=clamp(.097/coverage,.216,2.4);
  let gate=1.-smoothstep(.029,.049,dist2);
  let soft=1.-smoothstep(.43,1.47,coverage);
  return (temp*(disc+glow)*gate*(.017+.51*l+2.81*l*l*l)*energy)*soft;
}
fn catalog(q:vec2f,pix:f32,cloud:f32,band:f32,veil:f32)->vec3f{
  let luminous=star(q+1.75,46.,pix,112.)*1.79+star(q.yx,115.,pix,36.)*.856;
  let grains=star(q+.83,246.,pix,19.)*.607+star(q.yx+1.29,462.,pix,21.)*.41;
  let point=star(q-.46,836.,pix,14.)*.27+star(q.yx-.611,1372.,pix,14.)*.179;
  let spark=star(q+3.2,2150.,pix,17.)*.149;
  let galaxy=min(1.72,.062+cloud+band*.46*veil);
  return (luminous*(.37+galaxy*.39)+grains*(.48+galaxy*1.72)+point*(.24+galaxy*2.14)+spark*galaxy*2.)*(.69+.31*veil);
}
`;function Vi(e,t){let n=new Y;for(let e=0;e<3;e++)for(let t of[-1,1]){function r(n,r){let i=[0,0,0];return i[e]=t,i[(e+1)%3]=2*n/12-1,i[(e+2)%3]=2*r/12-1,B(H(i),39100)}for(let e=0;e<12;e++)for(let t=0;t<12;t++)n.quad(r(e,t),r(e+1,t),r(e+1,t+1),r(e,t+1),[0,0,0,0])}let r=J(`Night sky`,Bi,q(t));r.depthWrite=!1,n.mesh(e,r,`天球`,0,1e3).frustumCulled=!1}function Hi(e){let{naturalWidth:t,naturalHeight:n}=e,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`);i.drawImage(e,0,0);let a=i.getImageData(0,0,t,n).data,o=new Uint8Array(t*n);for(let e=0;e<o.length;e++)o[e]=a[e*4];r.width=r.height=1;let s=new g(o,t,n,_,k);return s.magFilter=x,s.minFilter=C,s.generateMipmaps=!0,s.needsUpdate=!0,s}async function Ui(e){let t=new se,n=0,[r,i,a,o,s,c,l,u]=await Promise.all([`timber.jpg`,`grain.jpg`,`wear.jpg`,`slab.webp`,`oxide.webp`,`moss.webp`,`humus.webp`,`veneer.webp`].map(async r=>{let i=await t.loadAsync(`./surface/`+r),a=r===`veneer.webp`?Hi(i.image):i;return a.colorSpace=``,a.wrapS=a.wrapT=j,a.anisotropy=4,a.flipY=!1,e(12+3*++n,`展望室の素材を読み込んでいます`),a}));return u.wrapS=u.wrapT=m,{timber:r,grain:i,wear:a,slab:o,oxide:s,moss:c,humus:l,veneer:u}}function Wi(e,t,n,r){let i=L(57314+541*e),a=[0,0,1,e],o=[51,87,101,9],s=[34,66,84,9],c=[91,147,192,6],l=[86,99,114,10],u=(e,n,r)=>t(e,n,.009*r);function d(e,t,n,a=1){let o=e,s=B(z(t,e),.083);for(let u=1;u<=5;u++){let f=V(e,t,u/5);f[0]+=s[0]*(i()-.5),f[1]+=s[1]*(i()-.5),f[2]+=s[2]*(i()-.5),r.rod(o,f,n*(1.21-u*.127),u<3?c:l,3,n*.57),a&&u===2&&i()<.44&&d(f,R(t,B(s,-3)),n*.65,0),o=f}}function f(e,t,n,a){let u=V(e,a,.688),d=V(t,n,.588+i()*.32);r.quad(e,t,d,u,i()<.48?o:s),r.quad(u,d,n,a,i()<.44?c:l),i()<.84&&r.rod(u,d,.0014+i()*.0017,c,3,.0012),i()<.27&&r.rod(V(u,d,.23),V(u,d,.59),.0022,c,3)}let p=Ge(e),m=e===-3||e===1||e===8;if(!p){if(n.panel(t(0,.215),t(1,.215),t(1,10.87),t(0,10.87),a),e===-4||e===3||e===7||e===-7){let n=e===-4?.018:.983;for(let e of[.326,1.367,2.81,3.163])for(let r=0;r<5;r++)d(t(n,e,.002),t(n+Math.sign(.5-n)*i()**1.4*.104,e+i()*.36-.136,.002),.00156)}return}let h=m?6.73:3.301;n.panel(t(0,h),t(1,h),t(1,10.87),t(0,10.87),a);for(let r of[0,1]){let o=e=>r?1-e:e,s=.15+.287*i(),c=(.158+i()*.252)*(e===0||e===-5?1.58:1),l=t=>.226+c*(1-t)**1.63*(.83+.218*Math.sin(t*16.2+e)+.37*(i()-.5)),p=o(.016),h=l(0);for(let e=1;e<=26;e++){let r=e/26,c=o(.016+s*r),m=l(r),g=t(p,h),_=t(c,m);n.quad(t(p,.215),t(c,.215),_,g,a),f(g,_,u(c,m,1),u(p,h,1)),i()<.24&&e<22&&d(g,t(o(.016+s*r*(.24+.63*i())),.219,.001),.00142),p=c,h=m}let g=m||e===-5||e===2||e===0,_=g?.39+i()*.79:.053+i()*.206,v=g?.081+i()*.122:.034+i()*.054,y=3.294,b=g?39:13,x=v;for(let e=0;e<b;e++){let r=e/b,s=(e+1)/b,c=y-r*_,l=y-s*_,p=.016+v*(1-s)**2.07*(.83+.21*Math.cos(14*s)+.54*(i()-.5)),m=t(o(x),c),h=t(o(p),l);n.quad(t(o(.011),c),m,h,t(o(.011),l),a),f(m,h,u(o(p),l,1),u(o(x),c,1)),e%5==0&&r<.55&&d(m,t(o(.016),l+.116*(i()-.42),.001),.00129),x=p}}}function Gi(e,t,n,r){let i=(i,a,o)=>e.point(t(i[0],i[1],i[2]+n),[...a,o],[...i,r]);function a(t,n,r,a,o,s){let c=i(t,o,s);i(n,o,s),i(r,o,s),i(a,o,s),e.connect(c)}let o=(e,t,n,r,i,o)=>{let s=e-r/2,c=e+r/2,l=t-i/2,u=t+i/2;a([s,l,n],[c,l,n],[c,u,n],[s,u,n],[0,0,1],o)};function s(e,t,n,r,i,s,c){let l=e-r/2,u=e+r/2,d=t-i/2,f=t+i/2,p=n-s/2,m=n+s/2;o(e,t,m,r,i,c),a([l,f,p],[u,f,p],[u,d,p],[l,d,p],[0,0,-1],c);for(let n of[-1,1]){let o=e+n*r/2,s=t+n*i/2;a([o,d,p],[o,f,p],[o,f,m],[o,d,m],[n,0,0],c),a([l,s,p],[u,s,p],[u,s,m],[l,s,m],[0,n,0],c)}}function c(t,n,r){for(let i=0;i<r;i++){let a=(i+1)%r;e.face(t+i,n+i,t+a),e.face(t+a,n+i,n+a)}}function l(t,n,r,a,o,s,l,u,d,f=4){let p=r+s*.5,m=r-s*.5,h=Math.min(a/2,o/2,u);d=Math.min(h*.97,d,s*.48);let g=4*(f+1);function _(r,s,c){let u=e.count,d=h-s;for(let e=0;e<4;e++){let s=t+(e+1&2?-1:1)*(a*.5-h),u=n+(e<2?1:-1)*(o*.5-h);for(let t=0;t<=f;t++){let n=(e+t/f)*Math.PI/2,a=Math.cos(n),o=Math.sin(n);i([s+a*d,u+o*d,r],[a*Math.cos(c),o*Math.cos(c),Math.sin(c)],l)}}return u}function v(r,a,o){let s=i([t,n,a],[0,0,o],l);for(let t=0;t<g;t++)e.face(s,r+t,r+(t+1)%g)}let y=_(m,d,-Math.PI/2);v(y,m,-1);for(let[e,t]of[-.68,0,0,.38,.84,Math.PI/2].entries()){let n=_((e>=2?p-d:m+d)+d*Math.sin(t),d*(1-Math.cos(t)),t);c(y,n,g),y=n}v(y,p,1)}function u(e,t,n,r,i,o=!1){let s=(i,a,s)=>[e+(i===0||i===3?-1:1)*(n*.5+a),i<2?t-r/2-(o?0:a):t+r/2+a,s];for(let e=1;e<i.length;e++){let[t,n]=i[e-1],[r,c,l]=i[e],u=1/Math.hypot(r-t,c-n),d=(n-c)*u,f=(r-t)*u,p=[[0,-d,f],[d,0,f],[0,d,f],[-d,0,f]];for(let e=Number(o);e<4;e++){let i=(e+1)%4;a(s(e,t,n),s(i,t,n),s(i,r,c),s(e,r,c),p[e],l)}}}function d(t,n,r,a,o=!1,s=24){let l=(e,i,a)=>o?[t+e*Math.cos(i),n+a,r+e*Math.sin(i)]:[t+e*Math.cos(i),n+e*Math.sin(i),r+a];for(let t=1;t<a.length;t++){let[n,r]=a[t-1],[u,d,f]=a[t],p=Math.hypot(n-u,r-d),m=(d-r)/p,h=(n-u)/p,g=e.count;for(let[e,t]of[[n,r],[u,d]])for(let n=0;n<s;n++){let r=n/s*2*Math.PI,a=m*Math.cos(r),c=m*Math.sin(r);i(l(e,r,t),o?[a,h,c]:[a,c,h],f)}c(g,g+s,s)}}return{point:i,flat:a,slab:o,block:s,cushion:l,trim:u,turn:d}}var Ki=`fn millwork(p:vec3f,eye:vec3f,c:vec4f,coord:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  patina:texture_2d<f32>,sp:sampler,walnut:texture_2d<f32>,sw:sampler,
  wood:texture_2d<f32>,sf:sampler,oxide:texture_2d<f32>,so:sampler,
  mineral:texture_2d<f32>,sm:sampler,moss:texture_2d<f32>,sg:sampler)->vec4f{
  let k=i32(round(c.w));
  let mode=round(coord.w/8.);
  let a=coord.w-8.*mode;
  let e=normalize(eye-p);
  let v=vec3f(dot(e.xz,vec2f(sin(a),-cos(a))),e.y,dot(e.xz,vec2f(cos(a),sin(a))));
  let n=normalize(c.xyz);
  let ray=reflect(-v,n);
  let grazing=pow(1.-clamp(dot(v,n),0.,1.),3.);
  let u=coord.x;
  let y=coord.y;
  let f=coord.z;
  let foyer=mode==2.;
  let side=select(-1.,1.,u>=0.);
  let halfW=select(1.041,.916,foyer);
  let along=abs(u);
  let x=along-halfW*.5;
  let end=select(1.,-1.,mode==1.);
  let metre=vec2f(u,y);
  let width=max(.00012,fwidth(u));
  let graph=vec2f(u+f*n.x,y+f*n.y);
  let dx=dpdx(graph);let dy=dpdy(graph);
  let grit=textureSample(patina,sp,graph*1.53);
  let dirt=textureSample(patina,sp,graph*.211);
  let stain=textureSample(patina,sp,graph*vec2f(1.763,.093));
  let fleck=textureSample(mineral,sm,graph*1.44);
  let ripples=textureSample(patina,sp,graph*vec2f(.67,5.32));
  let corrosion=textureSample(oxide,so,graph*.78).rgb;
  let detail=textureSample(patina,sp,graph*vec2f(.781,.926)).b-.5;
  let flecks=textureSample(patina,sp,graph*.389).b-.5;
  let coat=textureSample(wood,sf,(graph+vec2f(sin(u*8.)*.003,0.))*vec2f(1.431,.63)).r;
  let amber=vec3f(1.,.548,.239);
  let sky=vec3f(.364,.55,.91);
  let bounce=vec3f(.963,.671,.424);
  let verdigris=vec3f(.016,.038,.041);
  let over=3.182-y;
  let spread=1.-smoothstep(select(3.21,2.28,mode==1.),select(3.78,2.91,mode==1.),along);
  let cove=spread*exp(-max(0.,over-.09)*2.78)*smoothstep(.0,.092,over);
  let reach=spread/(1.+pow(max(0.,over),2.));
  let wallWash=cove*.84+.16*reach;
  let shoeOffset=abs(x)-(halfW-.165)*.5;
  let socket=length(max(vec2f(abs(shoeOffset)-.032,abs(y-1.052)-.047),vec2f(0.)));
  let window=vec2f(abs(x),abs(y-select(1.74,1.83,foyer)))-select(vec2f(.126,.354),vec2f((halfW-.174)/2.,.641),foyer);
  let reveal=length(max(vec2f(0.),window));
  let seam=min(along-.006,halfW-.006-along);
  let toe=max(0.,y-.247);
  let dryFoot=.62+.38*smoothstep(.046,1.1,y);
  let darkBase=.3+.7*smoothstep(.03,.277,y);
  let silt=clamp(.41*dirt.r+.36*stain.r+.27*grit.r+.22*fleck.r-.42,.0,.68);
  let tide=.177+1.04*silt+.071*sin(19.*u)+.161*pow(stain.r,3.);
  let damp=1.-smoothstep(tide-.056,tide+.073,y);
  let surge=exp(-abs(y-tide)*53.);
  let tideMarks=damp*(.27+.75*stain.r)+surge*.48;
  let fallout=smoothstep(.53,.84,grit.r*.48+stain.r*.36+.2*dirt.r+.32*grit.g+.22*corrosion.r);
  let face=clamp(.49+.53*n.z+.63*n.y,.16,1.36);
  let skyAccess=(.76+.24*smoothstep(.19,3.6,y))*(.91+.32*smoothstep(.37,3.1,u*end));
  var lit=vec3f(.004,.0029,.0024);
  var aged=vec3f(.0024,.0037,.005);
  if(k==1||k==13||k==21){
    // Adjacent flitches, not identical leaves. Scale reads in metres on all
    // three portals. Narrow returns are solid lipping, never a face projection.
    let flitch=select(.035,.076,side>0.)+.008*mode;
    let uv=vec2f((along+flitch+(stain.r-.5)*.003)/1.17,
      (y+.129+.093*side+.041*mode)/2.95);
    let delta=vec2f(side/1.17,1./2.95);
    let figure=textureSampleGrad(walnut,sw,uv,dx*delta,dy*delta).r;
    let value=clamp((figure-.487)*2.56+.082*side*(stain.r-.45),-.79,.91);
    let tangent=vec2f(1.22,.094);
    let pores=textureSampleGrad(patina,sp,graph*tangent,dx*tangent,dy*tangent).b;
    let hair=textureSampleGrad(patina,sp,graph*vec2f(.561,.086),dx*vec2f(.561,.086),dy*vec2f(.561,.086)).b;
    let bore=.36*pow(clamp((.52-pores)*2.,0.,1.),2.)+.21*pow(1.-hair,3.);
    let grain=clamp(1.05+value*.91+(coat-.235)*1.47+(grit.r-.5)*.22+detail*.24+flecks*.106-bore,.29,2.03);
    let cut=vec3f(.072,.0219,.0076)*vec3f(pow(grain,1.08),pow(grain,1.17),pow(grain,1.19));
    let polish=clamp(.91+value*.79+(coat-.26)*1.6,.32,1.63);
    let doorLight=.412+.528*exp(-abs(y-2.22)*1.16)+.18*reach+.119*stain.r;
    let high=exp(-abs(ray.x*3.23+side*.37+.13+(hair-.5)*.061)*1.8)*smoothstep(-.24,1.25,ray.y+.42);
    let sheen=vec3f(.019,.014,.008)*(.31+high*2.36+.22*ray.x)*polish*(1.05-1.51*bore);
    let fresnel=vec3f(.046,.045,.047)*grazing*(.81+.27*stain.r);
    // Frame recess, glazing bead, moving bar and the end brackets each
    // have distinct contact and falloff, anchored to the physical cut.
    let lintel=(1.-.61*smoothstep(2.411,2.58,y))*(1.-.55*exp(-max(.0,2.621-y)*54.));
    let stiles=(1.-.66*exp(-max(.0,seam)*117.))*(1.-.22*exp(-max(.0,seam)*23.));
    let beneath=select(.65,1.,y<1.71);
    let bead=1.-beneath*(.49*exp(-reveal*177.)+.24*exp(-reveal*29.));
    let reachBar=1.-smoothstep(.022,.082,shoeOffset);
    let thrown=(.47*exp(-abs(y-.976)*16.)+.23*exp(-abs(y-.943)*52.))*reachBar;
    let anchor=length(max(vec2f(abs(shoeOffset)-.033,abs(y-1.026)-.057),vec2f(0.)));
    let bracket=.68*exp(-socket*86.)+.59*exp(-anchor*27.);
    let bar=min(1.-thrown,.98-.79*bracket);
    let keyShade=1.-.64*exp(-max(.0,length(vec2f(along-.089,y-.916))-.019)*151.);
    let ao=lintel*stiles*bead*bar*keyShade*(1.-.44*exp(-toe*180.));
    lit=(cut*doorLight+sheen+fresnel+vec3f(.003,.0016,.0014))*dryFoot*ao;
    if(k==13){lit=vec3f(.024,.009,.004)*face*(.59+.71*grit.r);}
    let bleach=clamp(.53*fallout+.58*damp+.52*grit.g+.13*grit.r,.06,1.);
    let dry=vec3f(.032,.021,.018)*grain*(.52+.65*dirt.r);
    let stripped=vec3f(.064,.063,.061)*(.41+coat*1.33+.46*grit.r)*grain;
    let wash=mix(dry,stripped,bleach);
    let drip=abs(shoeOffset+.046*(stain.r-.48)+.038*(grit.r-.53));
    let seep=exp(-socket*13.)+1.31*exp(-drip*36.-abs(y-.813)*4.7)+exp(-abs(x)*20.)*exp(-abs(y-1.32)*9.);
    let rust=clamp(seep*(.61+stain.r+grit.g)+fallout*.14,0.,1.);
    aged=mix(wash,vec3f(.013,.018,.017)*(.25+1.3*grit.r),rust);
    aged=(aged+sky*(.004+.009*stain.r)*polish+.37*fresnel)*ao;
    let flood=1.-smoothstep(.285,.741,y);
    let checks=smoothstep(.58,.76,.5*pores+.36*stain.r+.36*grit.r+.24*fallout);
    aged=mix(aged,vec3f(.076,.045,.027)*grain*(.42+stain.r),flood*checks);
    aged*=1.-.35*damp-.27*surge-.28*grit.g;
    aged+=vec3f(.024,.019,.016)*surge*flood;
    aged*=1.-.49*checks*flood;
    if(k==21){aged=vec3f(.071,.066,.056)*grain*(.48+.79*grit.r)*(.48+n.y);}
  }else if(k==2){
    let flank=foyer&&along>1.;
    let pitch=select(.0148,.021,foyer);
    let dist=select(x,along-1.235,flank);
    let top=select(select(2.0695,2.4465,foyer),2.582,flank);
    let bottom=select(select(1.4105,1.2135,foyer),.108,flank);
    let edge=min(min(top-y,y-bottom),select(select(.102,.347,foyer),.1955,flank)-abs(dist));
    let phase=(dist-.001+v.x*.003)*6.283185/pitch;
    let visible=1.-smoothstep(.22,1.21,width/pitch);
    let ripple=sin(phase)*visible;
    let tint=.56+.32*cos(phase)*visible+.36*pow(max(.0,ripple),4.);
    let glint=pow(max(.0,cos(phase*.998+v.x*4.)),7.)*visible;
    // Refracted and reflected strips move in opposition over the flutes.
    let key=y+ray.y*1.38+ripple*.009-1.923+.007*sin(12.*dist)+.04*ray.x;
    let returnLight=exp(-abs(key)*4.49);
    let slit=exp(-abs(key)*73.);
    let lateral=.56+.44*sin(ray.x*5.8+.7);
    let gleam=exp(-abs(dist+.036+v.x*.34+ripple*.019)*51.);
    let scatter=vec3f(.049,.029,.016)*(.41+.55*tint+.14*ripples.r+.195*flecks);
    let film=amber*(.47+glint*2.1)*(.066*returnLight+.438*slit+.042*gleam)*(.73+.45*lateral);
    let vertical=sky*(grazing*.16+.039*gleam)*(.57+.67*tint);
    let seat=1.-.77*exp(-max(.0,edge)*99.);
    lit=(scatter+film+vertical+.007*tint)*seat;
    let haze=clamp(.8*dirt.r+.39*grit.r+.43*fallout+.31*stain.r,.13,1.);
    aged=mix(sky*(.017+.027*glint),vec3f(.039,.054,.059),haze);
    aged=(aged+sky*(.04*grazing+.008*tint))*(.39+.66*grit.r+.24*stain.r)*(1.-.68*grit.g)*seat;
  }else if(k==7||k==20){
    let s=u*end;
    let normal=clamp(.88+.12*n.z+.33*n.x,.09,1.23);
    let wallTone=vec3f(.031,.019,.013);
    let falloff=.74+.26*exp(-abs(over-.1)*4.);
    let grazingLight=vec3f(.297,.114,.035)*wallWash*falloff;
    let head=.18*exp(-abs(y-3.26)*12.)+.14*exp(-abs(y-6.84)*8.);
    let tall=.49+.51*(1.-smoothstep(2.61,4.5,y));
    let shade=exp(-abs(y-3.182)*38.)*spread;
    let matte=.94+.18*(fleck.r-.39)+.48*detail+.3*flecks+.091*(grit.r-.5);
    let fold=(fract(u/.555+.5)-.5)*.555;
    let joint=1.-.64*(1.-smoothstep(.003,.006+width*.65,abs(fold)));
    let roll=.18*exp(-abs(fold-.006)*361.);
    let panel=select(joint+roll,1.,k==20);
    let ceiling=exp(-abs(y-10.63)*1.04)*.31;
    let gloss=bounce*(.009+.01*grazing)*(.13+.87*pow(max(.0,ray.z),4.));
    let lamp=boxCast(metre-vec2f(0.,2.938),vec2f(.134,.144),.02);
    let frameShadow=boxCast(metre-vec2f(0.,1.32),vec2f(1.103,1.368),.012);
    let safety=boxCast(vec2f(s-1.662,y-1.607),vec2f(.349,.176),.017);
    let gallery=boxCast(vec2f(s-2.686,y-1.657),vec2f(.476,.23),.018);
    let cupboard=boxCast(vec2f(s+1.568,y-.71),vec2f(.265,.616),.012);
    let vent=boxCast(vec2f(s-2.65,y-.426),vec2f(.606,.21),.013);
    let contact=max(max(lamp,frameShadow),max(max(safety,gallery),max(cupboard,vent)));
    let corner=1.-.65*exp(-abs(s+select(4.3,3.06,mode==1.))*5.);
    lit=(wallTone*(tall+head+ceiling)+grazingLight+gloss)*matte*normal*dryFoot*corner;
    lit*=(1.-.65*contact)*(1.-.66*shade)*panel;
    if(k==20){lit=(wallTone*1.14+.042*amber)*normal*matte*dryFoot*(1.-.71*frameShadow);}
    let drain=clamp(.18+.39*fallout+.55*stain.r+.38*dirt.r,.0,1.);
    aged=mix(vec3f(.039,.048,.058),vec3f(.011,.012,.013),drain);
    aged*=normal*(.49+.55*grit.r+.63*fleck.r)*(.77+stain.r*.57)*panel*(1.-.65*contact)*(1.-.67*dirt.g);
  }else if(k!=0&&k!=8){
    let horizontal=(k==6||k==18||k==19||k==5||k==4||abs(n.y)>.6);
    let sc=select(vec2f(6.8,.26),vec2f(.21,8.8),horizontal);
    let noise=textureSampleGrad(patina,sp,sc*graph,dx*sc,dy*sc).r;
    let comb=select(vec2f(.86,.079),vec2f(.059,1.21),horizontal);
    let scratch=textureSampleGrad(patina,sp,graph*comb,dx*comb,dy*comb).b-.5;
    let hair=textureSampleGrad(patina,sp,graph*comb*2.54,dx*comb*2.54,dy*comb*2.54).b-.5;
    let groove=clamp(.81+.38*noise+.14*detail+.11*(ripples.r-.55)+.29*scratch+.46*hair,.69,1.32);
    let shoulder=max(.0,n.y);
    let reflected=smoothstep(-.12,.13,ray.z);
    let glint=exp(-abs(ray.y-.796)*12.);
    let horizontalShift=ray.x*1.6-.036*f+scratch*.013+.011*hair;
    let highlight=exp(-abs(horizontalShift+.24+.039*side)*13.5)
      +.69*exp(-abs(horizontalShift-.12)*26.)
      +.42*exp(-abs(horizontalShift+.91)*13.)
      +.46*exp(-abs(horizontalShift-.78)*23.);
    let up=exp(-abs(ray.y-.024)*4.21);
    let roof=exp(-abs(ray.y-.984)*34.);
    let edge=exp(-abs(ray.x-.392)*10.61);
    let sat=vec3f(.12,.067,.032)*face*(.9+.73*reach);
    let velvet=vec3f(.042,.028,.018)*up;
    let windowLight=sky*(.023*up+.031*grazing)*(.32+.68*reflected);
    let line=amber*glint*.55+vec3f(.71,.438,.213)*roof;
    let reflection=bounce*(.253*highlight+.13*edge)*(.16+.84*reflected)+velvet;
    let specTop=.021+.979*pow(max(.0,1.-abs(n.y-.675)),4.1);
    let reflectionTop=(amber*.53+bounce*.51*highlight)*shoulder*specTop;
    let base=(sat+reflection+line+windowLight+reflectionTop)*groove;
    let flash=vec3f(1.15,.851,.551)*pow(max(0.,1.-abs(y-1.078)*115.),2.)*(.53+1.01*highlight);
    let salt=smoothstep(.51,.75,grit.r*.38+stain.r*.28+.19*dirt.r+.36*corrosion.r+.148*flecks);
    let agedMetal=clamp(.42*stain.r+.48*corrosion.r+.46*grit.r+.38*salt+.17*tideMarks,.0,1.);
    let stainBlue=mix(verdigris,vec3f(.048,.042,.033),.51+.49*stain.r);
    let dark=vec3f(.02,.017,.014)+corrosion*vec3f(.083,.064,.054);
    aged=mix(dark,stainBlue,agedMetal)*face*groove*(.49+.81*grit.r);
    aged+=sky*(.007+.023*shoulder+.025*grazing+.032*roof+.008*up)*groove*(1.-.7*salt);
    let pit=smoothstep(.47,.62,.92*corrosion.r-.49*corrosion.g+.31*grit.r+.26*stain.r+.14*detail);
    aged=mix(aged,vec3f(.052,.026,.013)*(.47+grit.r)*face,pit*.84);
    aged=mix(aged,vec3f(.006,.017,.016)*(.33+grit.r),salt*.83);
    aged*=1.-.42*tideMarks-.22*salt-.18*pit;
    lit=base;
    if(k==3){lit=base*.222+reflectionTop*.163;aged*=.69;}
    if(k==4){lit=base*.59+specTop*.21*bounce;}
    if(k==5){lit=base*.98+vec3f(.181,.091,.034);}
    if(k==6){
      // The satin toe reflects a broad vertical swath from the overhead
      // light and a short warm band of floor at the polished bottom bevel.
      let image=v.x+side*.086+x*.041+.014*hair;
      let wash=exp(-abs(image-.113)*17.)+.63*exp(-abs(image+.076)*27.);
      let sweep=(.36+.64*pow(max(.0,n.z),2.))*(.71+.29*up);
      let floorTone=exp(-abs(y-.037)*13.)*smoothstep(-.12,.56,-ray.y);
      let toeReturn=vec3f(.12,.059,.023)*wash*sweep+vec3f(.041,.015,.004)*floorTone;
      let setback=(1.-.83*exp(-max(.0,seam)*15.))*(1.-.72*exp(-abs(y-.028)*44.));
      lit=((base*.169+reflection*.311)*dryFoot+vec3f(.011,.004,.001)+groove*toeReturn)*setback;
    }
    if(k==9){lit=base*.122+.0078*bounce;aged*=.56;}
    if(k==10){lit=vec3f(.42,.36,.273)*face*(.79+.47*wallWash);aged*=1.31;}
    if(k==11){lit=vec3f(5.08,2.11,.65);aged=vec3f(.008,.009,.011);}
    if(k==12){lit=(base*.218+vec3f(.02,.008,.004))*dryFoot;}
    if(k==14){lit=vec3f(.229,.012,.007)*face+vec3f(.74,.206,.093)*pow(max(.0,dot(ray,normalize(vec3f(.052,.52,.78)))),61.);aged=vec3f(.041,.014,.009)*face;}
    if(k==15){aged=vec3f(.038,.033,.027)*face*(.56+.88*grit.r);}
    if(k==16||k==17){lit=base*.061;aged*=.33;}
    if(k==18){lit=base*.401+shoulder*amber*.143+flash*.41;}
    if(k==19){
      let rise=clamp((y-1.024)*21.,0.,1.);
      let gripReflected=specTop*(.37+.66*highlight);
      let swipe=exp(-abs(ray.x+.21*side+hair*.016)*26.)+.57*exp(-abs(ray.x-.081*side)*14.);
      let contact=1.-.67*exp(-max(.0,-shoeOffset-.035)*65.);
      lit=((base*.52+vec3f(.026,.009,.004)*groove+reflection*.27)*(.35+.74*rise)
        +.74*flash+.168*amber*gripReflected+.079*bounce*swipe*groove)*contact;
    }
    if(k==22){lit=base*.105+.037*amber*highlight;aged*=.47;}
    if(k==23){lit=base*.178+reflection*.12;aged*=.63;}
  }else{
    lit*=face*.72;
    aged*=face;
  }
  if(era>.5){
    let seed=textureSampleGrad(moss,sg,graph*1.24,dx*1.24,dy*1.24).rgb;
    let low=clamp((.36-y)*1.7+.5*stain.r+.39*dirt.r+.146*fallout-.46,0.,.94);
    aged=mix(aged,seed*vec3f(.068,.1,.074)*(.41+grit.r),low);
    return vec4f(max(aged*skyAccess*darkBase,vec3f(.00061)),z);
  }
  return vec4f(max(lit,vec3f(.00042)),z);
}
fn boxCast(q:vec2f,b:vec2f,r:f32)->f32{
  let d=length(max(abs(q)-b,vec2f(0.)));
  return exp(-d/r);
}
`,qi=0,Ji=1,Yi=2,Z=3,Q=4,Xi=5,Zi=6,Qi=7,$=8,$i=9,ea=10,ta=11,na=12,ra=13,ia=14,aa=15,oa=16,sa=17,ca=18,la=19,ua=20,da=21,fa=22,pa=23;function ma(e,t,n,{mount:r,exitFace:i}){let a=J(`Walnut, ribbed glass and satin bronze`,Ki,[t,n.veneer,n.timber,n.oxide,n.slab,n.moss].flatMap(q));function o(t,n,o,s,c){let l=je+t/26+o,u=Math.sin(l),d=Math.cos(l),[f,,p]=K(t,n,0),m=(e,t,n)=>[f+u*e+d*n,t,p-d*e+u*n],h=new Y,g=new Y,_=l+s*8,{block:v,slab:y,flat:b,trim:x,cushion:S,turn:C}=Gi(h,m,c,_),w=Gi(g,m,c,_),T=L(24062+s),E=.051;function D(t){h.mesh(e,a,t,0,-33),g.count&&g.mesh(e,a,t+`・浮きと堆積`,2,-32)}function O(e,t,n,r=.0035){C(e,t,n,[[r,-14e-5,0],[r*.84,7e-4,Q],[0,8e-4,Z]],!1,8),y(e,t,n+94e-5,r*1.2,84e-5,qi)}function k(e,t,n){let r=t+.013,a=r+.045;v(0,e,t+.004,n-.025,n-.029,.014,$),S(0,e,r+.018,n+.028,n+.028,.048,ea,.006,.0025),x(0,e,n,n,[[0,a-.002,qi],[.002,a-.001,$],[.003,a+.001,ea],[.009,a+.001,ea],[.01,a-.004,ea]]),i(m,e,c+a,n);for(let t of[-1,1])O(t*(n/2+.0055),e+n/2+.005,a+.001,.0018);v(.069,e-n/2-.016,r+.024,.022,.0045,.014,$),C(.069,e-n/2-.016,r+.024,[[.003,0,0],[.003,-.01,ea],[0,-.01,Z]],!0,8)}function A(e,t,n,i,a,o,s){v(t,n,i+.003,a-.038,o-.033,.012,qi),S(t,n,i+.016,a+.013,o+.013,.016,oa,.004,.0018,2),x(t,n,a,o,[[0,i+.025,qi],[.001,i+.026,Z],[.003,i+.026,Xi],[.004,i+.024,Q]]),r(e,m,t,n,i+.0252+c,a,o,s)}function ee(e){let t=.714,n=.06999999999999999;v(e,t,.05499999999999999,.527,1.23,.015,qi),x(e,t,.493,1.192,[[0,.06199999999999999,0],[.003,.072,$],[.008,.076,Q],[.015,.076,Z],[.017,.06099999999999999,Z]]),v(e,t,.06699999999999999,.483,1.183,.015,na);for(let t of[.281,1.134])v(e-.244,t,n,.008,.059,.011,Z);let r=e+.159;S(r,.749,.077,.053,.175,.012,Z,.005,.002),v(r,.749,.08399999999999999,.039,.157,.004,qi);for(let e of[.694,.804])v(r,e,.095,.016,.012,.021,Q);S(r,.749,.10599999999999998,.016,.121,.012,Q,.003,.002,2),C(e,1.101,n,[[.075,.003,0],[.072,.011,Z],[.067,.014,Xi],[.061,.015,Q],[.06,.011,qi],[.053,.011,qi],[.05,.021,ia],[.042,.029,ia],[.026,.034,ia],[0,.036,ia]],!1,36);for(let t=0;t<6;t++){let n=.897+t*.014;y(e-.113,n,.075,.135,.008,qi),v(e-.113,n-.004,.076,.135,.0016,.003,Q)}A(`extinguisher`,e,.399,.075,.221,.133,.41)}function te(e){let t=.434,n=1.17;v(e,t,.056999999999999995,1.212,.422,.029,$),x(e,t,n,.38,[[0,.067,0],[.005,.081,Z],[.01,.082,Xi],[.018,.082,Z],[.02,.068,Z]]);for(let t=0;t<17;t++){let r=.262+t*.0215;b([e-n/2,r+.005,.06999999999999999],[e+n/2,r+.005,.06999999999999999],[e+n/2,r-.001,.081],[e-n/2,r-.001,.081],[0,.878,.479],fa),y(e,r-.003,.081,n,.004,Z)}for(let n of[-1,1])for(let r of[-1,1])O(e+n*.598,t+r*.202,.082)}function ne(e,t){let n=t>0?-.4*e-.065:-.6*e-.065,r=t>0?.6*e+.065:.4*e+.065,i=1.11,a=[n,r];for(let e=-12;e<=12;e++)e*.555>n+.03&&e*.555<r-.03&&a.push(e*.555);a.sort((e,t)=>e-t);for(let e=1;e<a.length;e++){let t=a[e-1],n=a[e],r=(t+n)/2,o=Math.abs(r)<i?2.699:0;v(r,(11+o)*.5,-.08700000000000002,n-t,11-o,.242,$),v(r,(11+o)*.5,.040999999999999995,n-t-.007,11-o,.02,Qi),b([t+.0035,o,E],[t+.0035,11,E],[t+.002,11,.048999999999999995],[t+.002,o,.048999999999999995],[-.8,0,.6],Qi),b([n-.0035,o,E],[n-.0035,11,E],[n-.002,11,.048999999999999995],[n-.002,o,.048999999999999995],[.8,0,.6],Qi)}for(let[e,t]of[[n,-1.11],[i,r]])v((e+t)/2,.052,.059,t-e,.104,.022,$i),v((e+t)/2,.106,.06,t-e,.0037,.022,Q);v((n+r)/2,6.78,.06899999999999999,r-n,.064,.04,Z);let o=e*.68;v(0,3.222,.156,o,.078,.22,Z),v(0,3.183,.215,o-.026,.008,.064,$),v(0,3.18,.217,o-.048,.01,.019,ta),v(0,3.19,.264,o,.003,.008,Q),k(2.954,E,.231),A(`safety`,t*1.662,1.623,E,.682,.341,.64),A(`gallery`,t*2.686,1.674,E,.941,.452,.59),ee(-t*1.568),te(t*2.65)}function j(e,t,n,r){x(e,t,n,r,[[0,-.027,0],[.004,-.023,qi],[.007,-.022,sa],[.009,-.023,qi],[.01,.004,Z],[.013,.009,Q],[.015,.009,Xi],[.017,.006,Z],[.021,.006,Z],[.023,.004,Q],[.024,-.003,$]]),y(e,t,-.026,n+.004,r+.004,Yi),y(e,t,-.069,n+.028,r+.028,qi)}function re(e,t,n){let r=1.052,i=t-.165;for(let t of[-1,1]){let n=e+t*i/2;S(n,r,.003,.083,.112,.009,qi,.009,.0025),S(n,r,.03,.074,.105,.052,Z,.009,.0035),S(n,r,.059,.069,.093,.017,sa,.008,.0025),S(n,r,.079,.076,.097,.049,Q,.0085,.0055),S(n,r,.104,.071,.082,.007,ca,.0075,.0026,3);for(let e of[-1,1])O(n,r+.038*e,.056,.0031)}v(e,r,.061,i-.067,.049,.012,sa),S(e,r,.077,i-.073,.063,.031,ca,.005,.004),v(e,r,.092,i-.075,.052,.008,$),S(e,1.05,.099,i-.079,.049,.014,la,.004,.0032,3),v(e,1.079,.093,i-.078,.003,.003,Xi);let a=n*.089;C(a,.919,0,[[.021,-.001,0],[.021,.003,$],[.0195,.005,Q],[.015,.005,Q],[.014,.004,sa],[.012,.0055,ca],[0,.0055,ca]],!1,24),y(a,.918,.0059,.0038,.013,$),y(a-.001,.918,.006,.003,.002,Z)}function ie(e,t){v(e,t,.002,.043,.119,.006,Z);for(let n of[-1,1])for(let r of[-1,1])O(e+.014*n,t+r*.041,.005);for(let n=-1;n<=1;n++)C(e,t+.042*n,.009,[[0,-.02,0],[.008,-.02,sa],[.009,-.018,Z],[.009,.018,Q],[.008,.02,Xi],[0,.02,Z]],!0,12)}function ae(e,t){for(let n=0;n<29;n++){let n=e*(.029+T()*(t-.065)),r=.002+T()**2*.018,i=.251+T()**2*(.135+.086*Math.abs(n)),a=i-.022-T()*.051,o=n-r/2,s=n+r/2,c=.003+.021*T()**2;w.flat([o,i,3e-4],[s,i-.009,3e-4],[s-.003,a+.006,c*.32],[o+.001,a,c*.32],[.095,.19,1],da),w.flat([o+.001,a,c*.32],[s-.003,a+.006,c*.32],[s+.001,a-.021,c],[o+.002,a-.013,c],[.26,.31,1],da)}for(let n=0;n<207;n++){let n=T(),r=e*(t+.072-n*n*.48),i=.058+T()**1.76*(.059+.213*(1-n)),a=.002+T()**2*.021,o=.002+.009*T()**3*(1-n),s=.001+T()**2*.016,c=[r,.003+(1-n)**3*.013*Math.exp(-7*i)+o,i],l=w.point(c,[0,1,0],aa);for(let e=0;e<6;e++){let t=e*Math.PI/3,n=.72+T()*.51,o=Math.cos(t),c=Math.sin(t),u=w.point([r+a*n*o,0,i+s*n*c],[o,.41,c],aa);g.face(l,u,e===5?l+1:u+1)}}}function oe(e,t=!1){let n=2.63;v(0,1.34,-.098,2*e+.137,2.72,.057,qi),x(0,n/2,2*e,n,[[0,-.07,0],[0,-.013,$],[.003,-.006,qi],[.009,-.006,sa],[.009,.046,Z],[.013,.046,Q],[.015,.053,Z],[.019,.055,$],[.023,.071,Q],[.026,.073,Xi],[.044,.073,Z],[.048,.069,Q],[.049,.051,$],[.063,.051,$],[.069,.045,Z],[.069,-.078,Z]],!0),v(0,.005,.014,2*e+.025,.01,.137,Z),v(0,.011,.022,2*e+.007,.003,.134,pa);for(let t=0;t<4;t++)v(0,.013,.027+.014*t,2*e+.002,.002,.0025,$);for(let n of[-1,1]){let r=n*e*.5,i=e-.013,a=t?1.83:1.74,o=t?e-.222:.204,s=t?1.233:.659,c=o+.031,l=s+.031,u=(e,t,n,r)=>{v(e,(r+n)/2,-.031,t,r-n,.062,ra),y(e,(r+n)/2,22e-5,t,r-n,Ji)};u(r,i,.023,a-l/2),u(r,i,a+l/2,2.621);for(let e of[-1,1])u(r+e*(i+c)/4,(i-c)/2,a-l/2,a+l/2),v(r+e*(i/2-.001),1.32,9e-4,.002,2.59,.0017,ra);if(j(r,a,o,s),t)for(let e of[1.43,1.469])y(r,e,-.0256,o,e>1.45?.016:.005,ea);v(r,.137,.001,i-.014,.229,.003,$),S(r,.137,.004,i-.021,.22,.004,Zi,.002,.0013,2);for(let t of[.345,1.274,2.298])ie(n*(e+.001),t);re(r,e,n),ae(n,e)}}function se(){v(0,1.624,-.134,3.102,3.32,.113,ua),v(0,2.986,.014,3.11,.593,.073,ua),oe(.916,!0);for(let e of[-1,1]){v(e*1.289,1.347,-.058,.603,2.693,.041,ua);let t=1.235*e;x(t,1.345,.391,2.474,[[0,-.05,0],[.016,.031,Z],[.026,.053,Q],[.062,.053,Z],[.069,.043,$],[.069,-.044,Z]]),j(t,1.345,.391,2.474)}A(`door`,0,2.93,E,.49,.223,.67)}return{close:D,doors:oe,endWall:ne,exit:k,lobby:se}}for(let e of[Re,ze]){let t=Xe(e),n=e===Re?1:-1,r=o(e,t*.6,n*Math.PI/2,e===Re?0:1,.118);r.endWall(t,n),r.doors(1.041),r.close(`非常口・防火戸と端壁`)}let s=o(W,14.18,0,2,.031);s.lobby(),s.close(`風除室・袖ガラスと両開き戸`);let c=o(W,Be,0,3,0);c.exit(3.197,.079,.23),c.close(`入口・避難口誘導灯`)}function ha(e,t){let n=new Y,r=document.createElement(`canvas`);r.width=2048,r.height=2048;let i=r.getContext(`2d`);i.fillStyle=`#1d2022`,i.fillRect(0,0,r.width,r.height);let a=`#f0e5cb`,o=`#cea877`,s=`#ced4d4`;function c(e,t,n,r,o=a,s=400,c=0){i.fillStyle=o,i.font=s+` `+r+`px "Helvetica Neue", "Hiragino Kaku Gothic ProN", Arial, sans-serif`,i.letterSpacing=c+`px`,i.fillText(e,t,n),i.letterSpacing=`0px`}function l(e,t,n,r=2,a=o){i.fillStyle=a,i.fillRect(e,t,n,r)}function u(e,t,n){i.beginPath(),i.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)i.lineTo(e[t],e[t+1]);i.strokeStyle=t,i.lineWidth=n,i.stroke()}c(`52`,38,249,249,a,300,-11),c(`F`,316,249,140,a,300),l(466,63,3,195),c(`東京シティビュー`,536,149,77,a,500,8),c(`TOKYO CITY VIEW`,540,247,55,a,400,9),l(58,325,1352),c(`六本木ヒルズ 森タワー`,58,407,39,o,400,4),c(`ROPPONGI HILLS  MORI TOWER`,735,407,30,o,400,4),c(`出口`,1598,363,77,a,500,7),c(`EXIT`,1814,363,58,a,500,4),l(1579,412,422,2);let d=[36,854];for(let e=0;e<62;e++){let t=36+e*31.2,n=836-Math.abs(Math.sin(e*6.43)*Math.cos(e*7.3))*56;d.push(t,n,t+18,n,t+18,n+14,t+31,n+14)}u(d,`#897660`,3),l(36,862,1934);let f=e=>u(e,o,4);f([351,853,351,641,367,620,387,634,409,620,428,640,428,853]);for(let e=0;e<6;e++)l(359+e*12,644,2,192);f([437,853,437,694,494,688,494,854]),f([856,855,898,764,914,652,919,574,924,652,942,764,984,855]),f([894,763,942,763,942,742,894,742,894,763]),f([879,819,902,799,932,799,958,819]),f([905,683,933,683,933,670,905,670,905,683]),f([1328,816,1542,814,1823,813,1952,819]);for(let e of[1542,1823])l(e,735,4,119),l(e+10,735,4,119),l(e,746,12,4);for(let e=0;e<16;e++){let t=e/16,n=(e+1)/16,r=1542+281*t,i=e=>738+192*e*(1-e);u([r,i(t),r+281/16,i(n)],o,3),l(r,i(t),1.5,813-i(t))}for(let[e,t,n]of[[389,`麻布台ヒルズ`,`AZABUDAI HILLS`],[919,`東京タワー`,`TOKYO TOWER`],[1682,`レインボーブリッジ`,`RAINBOW BRIDGE`]])i.textAlign=`center`,c(t,e,950,52,a,500,4),c(n,e,1011,29,o,400,3);i.textAlign=`left`,c(`東`,51,632,54,a),c(`E`,137,632,43,a),c(`南東  SE`,1742,632,43,a),c(`SKY GALLERY`,34,1270,92,a,400,6),c(`1`,858,1282,178,o,300),c(`スカイギャラリー`,42,1373,51,s,400,9),l(45,1436,894,2),c(`TOKYO CITY VIEW`,48,1512,31,o,400,7),l(1030,1073,970,505,`#141313`),c(`非常口`,1135,1261,86,a,500,14),c(`EMERGENCY EXIT`,1139,1365,51,a,400,5),l(1143,1414,726,2,`#8c704c`),c(`非常時以外は開けないでください`,1140,1493,37,s,400,4),c(`押す`,58,1752,111,s,500,8),c(`PUSH`,69,1859,69,s,500,9),l(444,1628,411,253,a),l(454,1638,391,233,`#94302a`),c(`消火器`,486,1755,94,a,500,9),c(`FIRE EXTINGUISHER`,490,1827,28,a,600,2);let p={name:[8,8,1480,464],door:[1547,250,488,225],skyline:[16,532,1998,535],gallery:[15,1089,981,472],safety:[1058,1100,918,457],push:[6,1591,369,335],extinguisher:[444,1628,411,253]},m=new ce(r);m.flipY=!1,m.anisotropy=8;let h=J(`Etched bronze and enamel`,`
  fn sign(p:vec3f,eye:vec3f,c:vec4f,uv:vec4f,z:f32,era:f32,t:f32,st:vec2f,
    letters:texture_2d<f32>,s:sampler,age:texture_2d<f32>,a:sampler)->vec4f{
    let albedo=textureSample(letters,s,uv.xy).rgb;
    let q=vec2f(p.x*.83+p.z,p.y);
    let fractures=textureSample(age,a,q*.122);
    let dirt=textureSample(age,a,q*vec2f(1.81,.36));
    let base=pow(albedo,vec3f(2.18));
    let n=normalize(cross(dpdx(p),dpdy(p)));
    let fr=1.-abs(dot(normalize(p-eye),n));
    let metal=vec3f(.044,.031,.025)*pow(fr,2.2);
    let ordinary=base*c.y*vec3f(.92,.79,.68)*(.79+.32*uv.w)+metal;
    let lit=ordinary;
    let weathering=clamp(.68+.41*dirt.r-.63*fractures.g-.69*dirt.g,.11,1.);
    let dark=vec3f(.005,.007,.012)+base*vec3f(.081,.114,.16)*weathering*(.43+fractures.r)*.88+metal*.38;
    return vec4f(mix(lit,dark,era),z);
  }`,[m,t].flatMap(q)),g=(e,t,r,i,a,o,s,c=.43)=>{let[l,u,d,f]=p[e];for(let[e,p]of[[0,0],[1,0],[1,1],[0,1]]){let m=n.point(t(r+o*(e-.5),i+s*(.5-p),a),[0,c,0,0],[(l+e*d)/2048,(u+f*p)/2048,0,1-p]);e===0&&p===1&&n.connect(m-3)}},_=ga(e,t);function v(){n.mesh(e,h,`案内板の文字`,0,-29),_.finish()}return{mount:g,finish:v,exitFace:_.mount}}function ga(e,t){let n=document.createElement(`canvas`);n.width=n.height=768;let r=n.getContext(`2d`);r.scale(768/441,768/441),r.fillStyle=`black`,r.fillRect(0,0,441,441),r.fillStyle=`white`,r.fill(new Path2D(`M103 38H336V283Q373 284 378 331H336V386L392 441H159L103 386Z`)),r.fillStyle=`black`,r.beginPath(),r.arc(180,84,31,0,Math.PI*2),r.fill(),r.fill(new Path2D(`M98 174L133 175L172 124Q180 115 194 115L275 117Q291 117 300 132L325 176Q330 190 319 195Q304 200 297 187L277 150L242 149L270 207Q274 216 275 233L279 290L337 291Q362 292 369 324L259 323Q244 323 243 309L236 234L174 367Q169 379 157 379H130L199 231Q202 225 199 217L180 170L156 200Q151 207 140 206L98 204Z`)),r.fill(new Path2D(`M136 385H160Q179 385 192 400L234 441H194Z`));let i=new ce(n);i.flipY=!1,i.anisotropy=12;let a=J(`Evacuation luminaire`,`
  fn evacuation(p:vec3f,eye:vec3f,c:vec4f,uv:vec4f,z:f32,era:f32,t:f32,st:vec2f,
    art:texture_2d<f32>,s:sampler,age:texture_2d<f32>,a:sampler)->vec4f{
    let white=textureSample(art,s,uv.xy).r;
    let edge=min(uv.xy,1.-uv.xy);
    let rim=min(edge.x,edge.y);
    let scatter=.86+.18*smoothstep(.0,.37,rim)+.027*cos(11.*uv.y);
    let tint=mix(vec3f(.005,.216,.066),vec3f(1.03,1.19,.96),white);
    let lit=tint*scatter*(1.-.38*exp(-rim*139.));
    let q=uv.xy*.24+p.xz*.12;
    let rust=textureSample(age,a,q);
    let dirt=textureSample(age,a,q*vec2f(4.71,1.18));
    let dark=mix(vec3f(.021,.037,.041),vec3f(.069,.078,.076),white);
    let spread=(.18+.46*dirt.r+.53*rust.r)*(1.-.7*rust.g-.28*dirt.g);
    let leak=mix(dark,vec3f(.035,.033,.029),smoothstep(.45,.88,1.2*dirt.r-.51*rim));
    return vec4f(mix(lit,leak*spread*(1.-.59*exp(-rim*18.)),era),z);
  }`,[i,t].flatMap(q));a.side=0;let o=new Y;return{mount:(e,t,n,r)=>{let i=o.count;for(let[i,a]of[[0,1],[1,1],[1,0],[0,0]])o.point(e((i-.5)*r,t+(.5-a)*r,n),[0,0,0,0],[i,a,0,0]);o.connect(i)},finish:()=>o.mesh(e,a,`避難口誘導灯・表示面`,0,-28)}}var _a=[121,99,76,11],va=[121,124,128,11],ya=[178,156,116,11],ba=[54,50,47,12],xa=[31,31,33,12],Sa=[92,83,76,13],Ca=[91,73,59,13],wa=[13,15,19,0],Ta=[52,52,59,1],Ea=[155,121,88,8],Da=[139,52,36,1];function Oa(e,t,n,r){let i=ha(e,n),{mount:a,finish:o}=i;ma(e,n,r,i);let s=(e,n,r=0)=>{let i=je+e/26+r,o=Math.sin(i),s=Math.cos(i),[c,,l]=K(e,n,0),u=(e,t,n)=>[c+o*e+s*n,t,l-s*e+o*n],d=(e,n,r,a,o,s,c)=>t.box(u(e,n,r),s,o,a,c,i),f=(e,n,r,i,a,o,s,c,l=8)=>t.rod(u(e,n,r),u(i,a,o),s,c,l,s,[0,0,0,0],!0);function p(e,t,n,r,i,o,s=.39){d(t,n,r-.009,i+.024,o+.024,.023,xa),d(t,n,r+.004,i+.012,o+.012,.009,_a),a(e,u,t,n,r+.009,i,o,s)}function m(e,t,n,r,i){d(e,t,n,r+.044,i+.045,.028,Ta),d(e,t,n+.021,r,i,.022,wa);for(let a=.011;a<i;a+=.021)d(e,t-i/2+a,n+.039,r-.005,.008,.017,va);for(let a of[-1,1])for(let o of[-1,1])f(e+a*(r*.5+.009),t+o*(i*.5+.01),n+.013,e+a*(r*.5+.009),t+o*(i*.5+.01),n+.017,.004,ya)}function h(e,t){d(e,.696,t,.518,1.26,.048,xa),d(e,.694,t+.026,.484,1.221,.023,va),d(e,.698,t+.043,.467,1.206,.019,Sa);for(let n of[.194,.998])d(e-.233,n,t+.069,.016,.08,.018,va);p(`extinguisher`,e,.482,t+.067,.229,.141),d(e+.16,.76,t+.067,.047,.175,.027,xa),f(e+.16,.713,t+.09,e+.16,.814,t+.09,.008,ya);for(let[n,r,i]of[[.081,.072,Ta],[.087,.058,va],[.096,.043,Da]])f(e,1.105,t+.047,e,1.105,t+n,r,i,16);for(let n=0;n<7;n++)d(e-.115,.905+n*.012,t+.052,.131,.005,.006,xa)}return{box:d,bar:f,plate:p,cabinet:h,air:m}};for(let e of[-1,1]){let t=s(W-e*Ie*2,12.59,e*Math.PI/2);t.box(0,.081,.081,3.692,.159,.03,va),t.box(0,3.162,.079,3.66,.127,.057,ba);for(let e=-2;e<=2;e++){let n=.722*e;t.box(n,1.634,.081,.712,2.938,.028,e%2==1?Ca:Sa),t.box(n-.36,1.63,.095,.014,2.94,.01,_a)}t.bar(-1.682,.86,.17,1.67,.86,.17,.026,va,16);for(let e=-2;e<=2;e++)t.bar(e*.79,.794,.095,e*.79,.854,.17,.013,_a);t.air(.626,.414,.1,.721,.253),e===1?t.plate(`gallery`,-.178,1.76,.122,1.05,.503):t.plate(`name`,0,1.76,.122,1.427,.446);for(let e=0;e<3;e++)t.box((e-1)*1.14,3.076,.138,1.117,.012,.046,Ea)}let c=s(W,Be);c.box(0,.009,-1.59,2.647,.014,2.63,xa);for(let e=0;e<157;e++)c.box(0,.017,-.296-e*.0166,2.59,.006,.006,Ta);for(let e of[-1.318,1.318])c.box(e,.015,-1.588,.03,.018,2.63,_a);for(let e of[-.269,-2.91])c.box(0,.013,e,2.66,.024,.026,va);let l=s(U(-3.5),Be);l.box(0,1.641,.059,1.61,1.086,.087,ba),l.box(0,1.627,.112,1.559,.962,.024,_a),l.box(0,1.613,.126,1.544,.933,.017,xa),l.plate(`name`,0,1.627,.145,1.411,.434,.64);for(let e of[-.738,.738])for(let t of[1.196,2.046])l.bar(e,t,.132,e,t,.148,.011,ya,10);let u=s(U(2.5),Be);u.box(0,1.57,.064,2.222,.805,.089,ba),u.plate(`skyline`,0,1.583,.124,2.114,.567,.48),u.box(0,1.207,.11,2.16,.013,.086,ya),s(U(-9.5),Be).cabinet(0,.042),o()}var ka=U(5)+3.1/.42,Aa=(e,t=1.48)=>e<=-t?0:e>=t?e:(e+t)**2/(4*t),ja=3.39,Ma=e=>Be-1.51-.42*(Aa(e-U(5))-Aa(e-ka)),Na=e=>Xe(e)-.901;function Pa(e){let t=Xe(e),n=Ma(e),r=ja,i=(t,n)=>K(e,t,n);return{s:e,lip:n,d:t,upper:i(n,11.024),arrEdge:i(n,3.396),fold:i(n+.002,3.392),front:i(n+.006,r),back:i(t,r),rtop:i(t,3.378),rt:i(t-.004,3.363),toe:i(t,0)}}function Fa(e){let t=Array.from({length:13},(t,n)=>U(e)+Ie*n/12);return ka>t[0]&&ka<t[12]&&t.push(ka),t.sort((e,t)=>e-t).map(Pa)}var Ia=.099;function La(e,t,n,r){let[i,,a]=K(e,Na(e),ja),o=je+e/26;return[i-t*Math.sin(o+r),ja+n,a+t*Math.cos(o+r)]}var Ra=`fn ceiling(p:vec3f,eye:vec3f,c:vec4f,attr:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  field:texture_2d<f32>,s:sampler,stone:texture_2d<f32>,sc:sampler,
  oxide:texture_2d<f32>,so:sampler,moss:texture_2d<f32>,sg:sampler)->vec4f{
  let q=p.xz-vec2f(16.,4.);
  let y=p.y;
  let d=26.-length(q);
  let arc=(atan2(q.y,q.x)+.29670597)*26.;
  let depth=10.75-clamp((arc-15.5)*.42,0.,3.1)-d;
  let corner=min(arc+11.38,27.26-arc);
  let slope=smoothstep(14.76,16.24,arc)*(1.-smoothstep(22.125,23.605,arc));
  let metre=length(vec2f(1.-d/26.,.42*slope));
  let view=normalize(eye-p);
  let base=vec3f(q.x/length(q),0.,q.y/length(q));
  let tangent=vec3f(-base.z,0.,base.x);
  let normal=normalize(base-tangent*slope*.61);
  let glare=pow(1.-clamp(abs(dot(view,normal)),.0,1.),2.4);
  let material=i32(round(c.w));
  // During MSAA the pixel centre can be slightly outside the covered
  // bevel. Keep the interpolated section on its own side of the reveal.
  let band=select(max(1.,c.z),clamp(c.z,.0,1.),depth>.44);
  let pos=vec2f(arc*.658,y+depth);
  let cloud=textureSample(field,s,pos*.168);
  let stucco=textureSample(stone,sc,pos*.513);
  let ledge=textureSample(field,s,pos*vec2f(.733,1.02));
  let stipple=textureSample(field,s,pos*vec2f(.292,.371));
  let bleed=textureSample(field,s,pos*vec2f(2.531,.11));
  let iron=textureSample(oxide,so,pos*.46);
  let plant=textureSample(moss,sg,pos*1.021);
  let rough=textureSample(field,s,pos*vec2f(.129,4.88));
  let micro=(ledge.b-.5)*.53+(stipple.b-.5)*.237+(stucco.r-.393)*.13;
  let grain=1.+micro*.83+.076*(ledge.r-.49);
  let pitch=(arc-7.1)/1.68;
  let join=(fract(pitch+.5)-.5)*1.68*metre;
  let aa=clamp(fwidth(arc)*metre,.00007,.04);
  let channel=foldShadow(join,.0042,aa);
  let flared=foldShadow(join-.0058,.00143,aa);
  let reveal=1.-.74*channel+.26*flared;
  let panel=.984+.038*fract(sin(floor(pitch)*7.31)*732.1);
  let warm=vec3f(1.,.619,.354);
  let soft=vec3f(1.,.713,.501);
  let cool=vec3f(.33,.46,.69);
  let edge=exp(-max(.0,corner*metre-.168)*5.3);
  let soffit=3.39-y;
  let index=round((arc-1.22)/3.36);
  let along=arc-(1.22+index*3.36);
  let distance=abs(along)*metre;
  let light=step(-3.,index)*step(index,7.);
  let boxLight=step(.0,index)*step(index,4.);
  let fixture=(along-.42)*metre;
  let lens=length(vec2f(distance,depth-.901));
  let nearLens=light*exp(-lens*4.83);
  let fall=max(0.,soffit);
  let footprint=.152+.375*fall;
  let shaft=light*exp(-pow(distance/footprint,2.)-pow(abs(fall-.849)/(.283+.31*fall),2.));
  let pool=light*exp(-pow(distance/(.312+.473*fall),2.))*smoothstep(.0,.48,fall)/(1.+.63*fall);
  let fan=boxLight*exp(-abs(fixture)/(.119+.37*max(.0,2.697-y))-abs(y-2.56)*2.17);
  let wallSpot=boxLight*exp(-abs(fixture)*3.7-abs(y-2.86)*3.24);
  let outside=1.-smoothstep(1.99,2.382,abs(arc+4.66)*.589);
  let rimWidth=clamp(fwidth(y),.0007,.027);
  let slopeSize=clamp(fwidth(c.x),.0007,.04);
  let fade=1.-.69*edge;
  let oldCut=(.19+.48*cloud.r+.4*bleed.r+.18*iron.r);
  let split=smoothstep(.49,.83,.44*stipple.r+.34*iron.r+.15*cloud.r+.36*bleed.r+.46*channel);
  let crack=clamp(.67*cloud.g+.38*ledge.g+.61*channel*split,0.,.943);
  let runoff=clamp(.63*bleed.r+.68*stipple.r+.32*cloud.r-.42+.24*split,0.,1.);
  let seep=exp(-abs(join+.019*(stipple.r-.48))*(29.+61.*cloud.r));
  let surfaceAge=mix(vec3f(.043,.052,.062),vec3f(.016,.019,.023),runoff)
      *(.28+.88*stucco.r+.38*cloud.r+.23*stipple.r)*(1.-crack)*(.78+.39*iron.r);
  var lit=vec3f(.0);
  var aged=surfaceAge;
  if(material==0){
    if(band<.005){
      // Bronze panels return a soft pool above each bay. Smooth the changing
      // tangent on the two bends; the reveal follows the same measured arc.
      let h=max(.0,y-3.39);
      let centre=1.56+.18*sin(.51*arc);
      let sweep=exp(-pow(distance/(.315+.11*h),2.)-pow(abs(h-centre)/max(.1,.81+.106*h),2.));
      let broad=exp(-h*.42)*(.78+.22*pow(abs(cos(along*.934998)),3.2));
      let reflected=pow(max(.0,dot(reflect(-view,normal),normalize(vec3f(.43,.52,-.23)))),4.);
      let graze=vec3f(.027,.015,.008)*glare+soft*.021*reflected;
      let wash=vec3f(.106,.058,.032)*sweep+vec3f(.081,.046,.024)*broad;
      let heel=vec3f(.009,.004,.002)*exp(-h*6.)+vec3f(.008,.004,.002)*exp(-abs(h-1.72));
      let joist=1.-(.32+.62*exp(-abs(join)*5.4))*exp(-abs(10.92-y)*2.26);
      let fieldColour=mix(vec3f(.029,.018,.013),vec3f(.012,.009,.007),smoothstep(.0,5.62,h));
      lit=(fieldColour+heel+wash+graze)*(1.-.127*outside)*joist*grain;
      lit+=vec3f(.039,.019,.009)*(1.-smoothstep(.003,.009+rimWidth,h));
      aged=surfaceAge*vec3f(.81,.83,.87)*joist;
      let turf=smoothstep(.86,1.31,.52*cloud.r+.67*bleed.r+.49*seep+.38*iron.r+.19*stipple.r);
      aged=mix(aged,plant.rgb*vec3f(.035,.061,.052)*(.36+stipple.r),turf*.7);
      aged*=1.-.53*seep;
    }else if(band<.965){
      lit=vec3f(.16,.085,.031)*(.81+.42*nearLens+.19*bleed.r);
      aged*=.72;
    }else if(band<1.05){
      let roll=1.-.67*exp(-abs(depth)*12.);
      let returnLight=vec3f(.169,.083,.029)*nearLens+.019*soft*pool;
      let lip=1.-.62*light*exp(-abs(lens-.099)*91.);
      let rim=1.-smoothstep(.002,.014+min(slopeSize,.015),max(.0,c.x));
      lit=(vec3f(.036,.021,.014)+returnLight+vec3f(.014,.007,.003)*abs(dot(view,base)))*grain*lip*roll+vec3f(.082,.043,.022)*rim;
      aged*=.49*roll*(1.-nearLens*.7);
    }else if(band<2.991){
      lit=vec3f(.005,.003,.002)*(.58+stipple.r);
      aged*=.11;
    }else if(band<3.006){
      let sign=contactBox(vec2f((arc-1.22)*.587,y-1.602),vec2f(.811,.551),.053);
      let key=contactBox(vec2f((arc-11.3)*.587,y-1.538),vec2f(1.117,.419),.047);
      let lamp=contactBox(vec2f(fixture,y-2.729),vec2f(.121,.109),.036)*boxLight;
      let baseAO=1.-.62*exp(-abs(y-.137)*11.);
      let cavity=1.-.63*exp(-abs(soffit-.029)*10.);
      let glow=fan*smoothstep(.0,.11,2.712-y);
      let bronze=vec3f(.071,.048,.036)+.011*cool+.01*soft*glare;
      let wall=bronze+soft*(.094*shaft+.149*pool)+warm*(.255*glow+.069*wallSpot);
      let rib=contactBox(vec2f((arc+.689)*.587,y-1.671),vec2f(.178,1.494),.014);
      let bracket=(1.-.68*max(max(sign,key),lamp))*(1.-.54*rib);
      lit=wall*grain*cavity*baseAO*bracket;
      let toe=clamp(.4+.35*cloud.r+.5*bleed.r+.23*iron.r-y,.0,1.);
      aged=mix(surfaceAge*1.07,plant.rgb*vec3f(.06,.091,.05)*(.381+ledge.r),toe)*cavity*baseAO*bracket;
      aged*=1.-.49*seep-.16*split;
    }else{
      let slot=1.-smoothstep(.0,.006,abs(y-.14));
      lit=(vec3f(.029,.019,.014)+warm*(.047*rough.r+.031*pool))*(.63+.37*smoothstep(.0,.091,y))*(1.-slot*.86);
      aged*=.45;
    }
    lit*=reveal*fade*panel;
    aged*=reveal*fade*(.83+.29*oldCut);
  }else if(material<10){
    // The spread lens rolls from a recessed seat to the soffit plane.
    let shine=.24+.76*pow(max(.0,dot(view,normalize(vec3f(.33,-.81,-.17)))),4.);
    lit=vec3f(.005,.003,.002);
    if(material==2){lit=vec3f(.12,.058,.024)*shine;}
    if(material==3){lit=vec3f(.24,.136,.069)*shine;}
    if(material==4){lit=vec3f(.56,.251,.079)*(.56+.68*shine);}
    if(material==5){lit=vec3f(.982,.508,.141);}
    if(material==6){lit=vec3f(4.4,2.21,.79)*(.9+.1*shine);}
    aged=mix(vec3f(.004,.006,.009),vec3f(.029,.033,.032),.56*iron.r+.35*split);
    if(material==1||material==4){aged*=.31;}
    if(material==6){aged=surfaceAge*.776;}
  }else{
    let n=normalize(c.xyz);
    let facet=.28+.71*max(.0,n.z)+1.2*max(.0,n.y);
    let sheen=.87+.26*rough.r+.28*ledge.b;
    lit=vec3f(.076,.043,.024)*facet*sheen;
    if(material==10){lit*=.17;}
    if(material==12){lit=vec3f(.201,.113,.039)*sheen;}
    if(material==13){lit=vec3f(.441,.224,.063);}
    if(material==14){lit=vec3f(2.16,1.08,.283);}
    if(material==15){lit=vec3f(.199,.096,.017)+vec3f(1.87,.945,.142)*smoothstep(.56,.92,-view.y);}
    aged=mix(surfaceAge*.39,vec3f(.042,.026,.018),.74*split)*facet;
  }
  return vec4f(max(vec3f(.00051),mix(lit,aged,era)),z);
}
fn foldShadow(x:f32,width:f32,grad:f32)->f32{
  let a=.5*grad;
  return clamp((min(x+a,width)-max(x-a,-width))/grad,.0,1.);
}
fn contactBox(q:vec2f,b:vec2f,r:f32)->f32{
  return exp(-length(max(abs(q)-b,vec2f(.0)))/r);
}
`;function za(e,t,n){let r=J(`Brushed lining, baffles and wall washers`,Ra,[t,n.slab,n.oxide,n.moss].flatMap(q)),i=new Y,a=(e,t,n=0)=>{if(t!==1||n!==0)return i.point(e,[0,0,t,n]);let[r,a]=He([e[0],e[2]]);return i.point(e,[a-Ma(r),0,t,n])},o=(e,t,n,r)=>{i.face(e,t,n),i.face(n,t,r)},s=(e,t)=>{for(let n=1;n<t.length;n++)o(e[n-1],t[n-1],e[n],t[n])};function c(e,t){let{s:n,d:r,upper:i,arrEdge:o,fold:s,front:c,back:l,rtop:u,rt:d,toe:f}=e;return{head:[a(i,0),a(o,0),a(s,.5),a(c,1)],middle:Array.from({length:9},(e,t)=>a(K(n,Na(n)+(t-4)*.079,ja),1)),body:[a(l,1),...t?[]:[a(u,2),a(d,2),a(K(n,r,ja-.031),3),a(K(n,r,.147),3),a(K(n,r-.018,.144),4),a(K(n,r-.018,.139),4),a(K(n,r-.023,.135),4.5),a(K(n,r-.023,.013),5),a(f,5)]]}}function l(e,t){let n=t.length;function r(r,i,o){return t.map((t,s)=>a(La(e,r,i,(s/n-.375)*Math.PI*2),1,o))}function s(e,t){for(let r=0;r<n;r++){let i=(r+1)%n;o(e[r],e[i],t[r],t[i])}}let c=r(Ia,0,0);s(t,c);let l=[[.099,0,1],[.096,.002,1],[.094,.002,1],[.092,-8e-4,2],[.089,-.0021,3],[.08,-.0021,2],[.078,-.0012,3],[.071,-.001,2],[.069,4e-4,1],[.067,.007,1],[.062,.009,4],[.056,.0095,2],[.053,.0098,5],[.048,.0064,6],[.023,.0016,6]];for(let e=1;e<l.length;e++){let[t,n,i]=l[e],[a,o]=l[e-1];(i!==l[e-1][2]||e===1)&&(c=r(a,o,i));let u=r(t,n,i);s(c,u),c=u}let u=a(La(e,0,1e-4,0),1,6);for(let e=0;e<n;e++)i.face(u,c[e],c[(e+1)%n])}function u(e){let t=je+e/26,n=Math.cos(t),r=Math.sin(t),[a,,o]=K(e,Pa(e).d,0),{block:s,cushion:c,flat:l}=Gi(i,(e,t,i)=>[a+r*e+n*i,t,o-n*e+r*i],0,t);s(0,2.754,.008,.176,.131,.02,10),c(0,2.769,.064,.212,.132,.103,11,.004,.002,2);for(let e of[-1,1])s(.0985*e,2.707,.064,.015,.073,.102,11);s(0,2.672,.064,.207,.007,.103,11),s(0,2.668,.071,.173,.003,.038,15),s(0,2.667,.101,.179,.003,.004,12),s(0,2.696,.067,.181,.04,.008,13),l([-.09,2.674,.068],[.09,2.674,.068],[.09,2.704,.096],[-.09,2.704,.096],[0,-.682,.731],14),s(0,2.701,.116,.21,.006,.004,12)}for(let t=-11;t<12;t++){let n=U(t+.5),d=t>=-9&&t<=-6,f=t%2==0,p=Fa(t),m=p.map(e=>c(e,d));for(let e=1;e<m.length;e++){let t=m[e-1],n=m[e];s(t.head,n.head),o(t.head[3],n.head[3],t.middle[0],n.middle[0]),(!f||e<=2||e>10)&&s(t.middle,n.middle),o(t.middle[8],n.middle[8],t.body[0],n.body[0]),s(t.body,n.body)}if(f){let e=[];for(let t=2;t<10;t++)e.push(m[t].middle[0]);for(let t=0;t<8;t++)e.push(m[10].middle[t]);for(let t=10;t>2;t--)e.push(m[t].middle[8]);for(let t=8;t>0;t--)e.push(m[2].middle[t]);l(n,e),t>=-4&&t<=4&&u(n+.42)}if(t===-11||t===11){let e=t===-11?0:m.length-1,n=p[e],r=m[e],s=a(K(n.s,n.d,11.024),0),c=r.body[0];o(r.head[0],s,r.head[1],c),i.face(r.head[1],r.head[2],c),i.face(r.head[2],r.head[3],c)}((t+12)%4==0||t===11)&&(i.mesh(e,r,`連続折上げ・埋込照明`,0,-31),i=new Y)}}var Ba=Qe/26,Va=26-Be,Ha=Va*Math.sin(Ba),Ua=Math.tan(Ba),Wa=Va*(1-Math.cos(Ba)),Ga=.206,Ka=-.05,qa=Ha+.004,Ja=-.21,Ya=3.024,Xa=e=>Ha+e*Ua-.1405/Math.cos(Ba),Za=e=>Ha+e*Ua+.1405/Math.cos(Ba),Qa=Xa(Ga),$a=Za(Ga),eo=.016,to=3.04;function no(){let e=[],t=(t,n,r,i)=>e.push({x:t,f:n,y:r,kind:i}),n=(e,n,r)=>t(Qa+e,Ga-n,Ya+Math.min(eo,e),r);for(let e of[Ka,.2044])t(Xa(e),e,Ya,8);n(.0016,0,6),n(.0146,0,7),n(eo,.0014,6);let r=e.length-1;for(let e=0;e<5;e++){let t=eo+e*.014;e||n(t+25e-5,.003,0),n(t+.0029,.003,3),n(t+.005,.006,4),n(t+.009,.006,5),n(t+.0111,.003,4)}return n(.086,.003,3),n(.0862,.012,0),n(.0876,.012,0),n(.0904,.012,0),n(.0918,.012,0),n(.092,.002,0),n(.094,0,2),t($a-.01,Ga,to,1),t($a-.008,.204,to,2),t($a-.0077,.19499999999999998,to,0),t($a-.003,.19499999999999998,to,0),t(Za(.19599999999999998),.19599999999999998,to,2),t(Za(Ka),Ka,Ya,8),{list:e,turn:r}}function ro(e){let{list:t,turn:n}=no(),r=t.length-1,i=t=>{let n=t.map(([e,,t])=>new he(e,t));for(let[r,i,a]of pe.triangulateShape(n,[]))e(8,t[r],t[i],t[a])},a=t.map(e=>[e.x,e.y,e.f]),o=([e,t,n])=>[-e,t,n],s=(t,n,r)=>e(r,t,n,o(n),o(t)),c=(e,t,n=Ka)=>[e,t,n];for(let e=1;e<=n;e++)s(a[e-1],a[e],t[e].kind===8?10:t[e].kind);s(a[0],c(qa,Ya,Ja),10);let l=t.slice(n),u=(e,t)=>l.map(({x:n},r)=>{let i=n-Qa;if(r===l.length-1)return[n,e,Ka];if(r===l.length-2)return[n,e,.19599999999999998];let a=i>.087&&i<.091,o=n>$a-.008?.011:n>$a-.009?.002:a?.003:0;return[n,e,Ga-(t?.012:o)]}),d=[a.slice(n),u(3.0411,!0),u(3.0434,!0),u(3.0446,!1),u(ja,!1)];for(let e=1;e<d.length;e++)s(d[e-1][0],d[e][0],e===2?0:e===4?9:2);let f=(e,n=0)=>t.map(({x:t,f:r})=>[t+n*(1-2*(t-Xa(r))/($a-Qa)),e,r-n*(r-Ka)/.256]),p=[f(0),f(.1575),f(.1579,.0016),f(.1601,.0016),f(.1605),a];for(let n of[-1,1]){let u=(t,r,i,a,s)=>n>0?e(t,r,i,a,s):e(t,o(r),o(i),o(a),s&&o(s));u(10,a[0],c(qa,Ya),c(qa,Ya,Ja)),i(n>0?p[0]:p[0].map(o));for(let e=1;e<p.length;e++){let n=p[e-1],i=p[e];for(let a=1;a<=r;a++)u(e===2||e===3||e===4?0:t[a].kind,n[a-1],n[a],i[a],i[a-1]);if(e===p.length-1){let e=c(qa,Ya);u(8,n[0],i[0],e),u(8,n[0],e,n[r]),u(8,n[r],e,i[r])}else u(e===3?0:8,n[0],i[0],i[r],n[r])}for(let e=1;e<d.length;e++){let t=d[e-1],r=d[e];for(let n=1;n<l.length;n++){let i=(l[n].x+l[n-1].x)*.5-Qa,a=n===l.length-1?8:i>.087&&i<.091?0:i>.086&&i<.092?2:i>$a-Qa-.008?0:9;u(e===2?0:e<4?2:a,t[n-1],t[n],r[n],r[n-1])}let i=t.at(-1)[1],a=r.at(-1)[1];u(8,t.at(-1),r.at(-1),c(qa,a),c(qa,i)),u(8,c(qa,i),c(qa,a),c(qa,a,Ja),c(qa,i,Ja)),n>0&&s(c(qa,i,Ja),c(qa,a,Ja),8)}}let m=[...d.at(-1),c(qa,ja),c(qa,ja,Ja)];i([...m,...m.map(o).reverse()])}var io=`fn portalBronze(p:vec3f,eye:vec3f,c:vec4f,coord:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  grain:texture_2d<f32>,sg:sampler,oxide:texture_2d<f32>,so:sampler,
  mineral:texture_2d<f32>,sm:sampler)->vec4f{
  let k=i32(round(c.w));
  let a=coord.w;
  let u=coord.x;let y=coord.y;let f=coord.z;
  let e=normalize(eye-p);
  let v=vec3f(dot(e.xz,vec2f(sin(a),-cos(a))),e.y,dot(e.xz,vec2f(cos(a),sin(a))));
  let n=normalize(c.xyz)*select(-1.,1.,dot(c.xyz,v)>=0.);
  let ray=reflect(-v,n);
  let fresnel=pow(1.-clamp(dot(n,v),0.,1.),3.);
  let header=k==9||k==10;
  let groove=k>=3&&k<=5;
  let front=max(0.,n.z);
  let left=select(-1.,1.,u>0.);
  let plane=select(vec2f(u+f*n.x,y),vec2f(u,f),abs(n.y)>.5);
  // The blue channel of the existing wear texture is mipmapped white
  // noise. Read it along elongated, overlapping horizontal brush strokes.
  let uv=select(plane,plane.yx,groove);
  let fibre=textureSample(grain,sg,uv*vec2f(.046,.796)).b-.5;
  let brush=textureSample(grain,sg,uv*vec2f(.019,.29)).b-.5;
  let satin=textureSample(grain,sg,uv*vec2f(.0067,.0901)+.28).b-.5;
  let pores=textureSample(mineral,sm,plane*1.81).r-.51;
  let bloom=textureSample(oxide,so,plane*vec2f(1.7,.82)).rgb;
  let patina=textureSample(grain,sg,plane*vec2f(1.81,.19)).r;
  let scratch=clamp(1.+.395*fibre+.201*brush+.071*satin+.091*pores,.67,1.36);
  let warm=vec3f(1.,.517,.231);
  let cool=vec3f(.38,.56,.87);
  let gold=vec3f(1.,.668,.353);
  // Reflections at the projected centres of the existing gallery baffles.
  // Elongate across the brush, preserving the black level between pools.
  let lift=clamp(.87/max(.19,ray.z),.8,2.35);
  let reflectionPoint=vec2f(u,y)+ray.xy*lift;
  let dx=abs(fract((reflectionPoint.x-.522)/2.074+.5)-.5)*2.074;
  let dy=abs(reflectionPoint.y-3.365);
  let spot=exp(-dx*dx*29.-dy*dy*10.)+.35*exp(-dx*dx*5.3-dy*dy*3.);
  let high=exp(-abs(ray.y-.31+brush*.012)*6.7);
  let glint=exp(-abs(ray.x+left*.46+fibre*.032)*8.);
  // Broad reflection of the outer soffit and blue clerestory, projected
  // at gallery depth. Their positions follow the eye as it moves laterally.
  let bounced=vec2f(u,y)+ray.xy*(10./max(.28,ray.z));
  let span=abs(bounced.x+left*3.4);
  let raking=exp(-.113*span*span)*smoothstep(.1,.54,ray.z);
  let band=abs(bounced.y-3.92+.053*brush+.018*fibre);
  let horizon=abs(bounced.y-5.71+.055*brush);
  let pool=raking*(.72*exp(-band*3.94)+.28*exp(-band*.92));
  let window=raking*exp(-horizon*1.98);
  let upper=abs(bounced.y-4.98);
  let softBlue=exp(-upper*1.28-abs(bounced.x-5.17)*.78);
  let foot=1.-smoothstep(.155,.163,y);
  let occlusion=(.57+.43*smoothstep(0.,.39,y))*(1.-.29*exp(-max(0.,3.39-y)*31.));
  let signBox=length(max(vec2f(abs(u),abs(y-3.197))-vec2f(.123,.12),vec2f(0.)));
  let contact=occlusion*(1.-.64*smoothstep(.18,.205,f)*exp(-signBox*52.))*(1.-.17*foot);
  let sheen=.26+.74*smoothstep(.1,2.4,y);
  var base=vec3f(.022,.014,.0095)*(.61+.39*front);
  var shine=warm*(.009*high+.007*glint+.291*pool)*sheen;
  shine+=cool*(.0036+.134*window+.061*softBlue+.015*fresnel);
  if(header){
    shine=warm*(.128*spot+.005*high)+cool*(.004+.012*fresnel);
    if(k==10){shine=(.007+.009*glint)*gold+cool*.003;base*=.58;}
  }
  if(k==8){
    base*=.63;
    let edge=exp(-abs(f-.175)*49.);
    shine=warm*(.035*pool+.017*edge+.006*high)+cool*(.003+.012*window+.007*fresnel);
  }
  if(groove){
    let flank=smoothstep(-.71,.61,n.x*left);
    let strength=select(select(.98,.51+2.51*flank,k==4),.28,k==5);
    base=vec3f(.042,.023,.009)*strength;
    shine=(gold*(.028*glint+.065*pool+.012)+cool*.003)*strength;
  }
  if(k==2){shine+=gold*(.023+.02*high+.051*glint);}
  if(k==6||k==7){
    base=vec3f(.073,.034,.011);
    let roll=select(.039,.259,k==6);
    shine=gold*(roll+.058*glint+.069*pool+.19*spot+.175*fresnel)+cool*.008;
  }
  if(k==0){base=vec3f(.0032,.0023,.0018);shine=vec3f(.0012);}
  // The 45 degree cut meets edge to edge. Filter only its contact line,
  // keeping it sub-pixel from the central viewpoint.
  let cut=abs(abs(u)-1.85038-(y-3.024))*.707107;
  let width=max(.00028,.5*fwidth(cut));
  let seam=1.-smoothstep(.0,width+.00039,cut);
  let mitre=select(1.,1.-.52*seam*.00028/width,k==6||k==7);
  let joint=abs(y-.159);
  let score=1.-.31*exp(-joint*275.);
  let polish=1.-.36*foot;
  let raw=(base+shine*mix(1.,scratch,.39))*scratch*contact*mitre*score*polish;
  // The old finish takes the diffuse window colour. Oxide remains in
  // the channels and on the skirting. The cut profile stays unchanged.
  let deposit=clamp(.09+.12*patina+.38*foot+select(.0,.18,groove)+.22*(1.-smoothstep(.0,.65,y)),0.,1.);
  let salt=clamp(.47*bloom.r+.48*patina+.33*pores+.47*deposit-.23,0.,1.);
  let dull=mix(vec3f(.009,.011,.014),vec3f(.014,.02,.017)+.019*bloom,deposit);
  let sky=vec3f(.51,.67,.94)*(.004+.009*high+.012*glint+.018*window+.01*fresnel);
  let old=(dull*(.48+.47*front)+sky*(1.-.47*deposit))*scratch;
  let ratio=select(select(select(1.,.73,k==8||k==10),.47,k==5),.16,k==0);
  let streak=clamp(patina*.68+.48*bloom.g+.14*pores,.1,.94);
  let patinated=mix(old,vec3f(.023,.031,.026)*streak,deposit*.54);
  let aged=(patinated*ratio+base*.205*scratch+vec3f(.004,.008,.005)*salt)*contact*mitre*score*polish;
  return vec4f(max(mix(raw,aged,era),vec3f(.00052)),z);
}
`;function ao(){let e=1792,t=3072,n=new Uint8Array(e*t*2),r=new g(n,e,t,E,k);r.minFilter=C,r.magFilter=x,r.generateMipmaps=!0,r.anisotropy=2;function i(t,r,i,a,o,s,c,l){let u=Math.max(0,Math.floor(Math.min(t,i,o))),d=Math.min(1791,Math.ceil(Math.max(t,i,o))),f=Math.max(0,Math.floor(Math.min(r,a,s))),p=Math.min(3071,Math.ceil(Math.max(r,a,s)));if(u>d||f>p)return;let m=i-t,h=a-r,g=o-t,_=s-r,v=m*_-h*g;if(Math.abs(v)<.009)return;let y=v<0?-1:1,b=.63/Math.max(1e-4,Math.hypot(m,h)),x=.63/Math.max(1e-4,Math.hypot(g,_)),S=.63/Math.max(1e-4,Math.hypot(m-g,h-_));for(let i=f;i<=p;i++){let a=i+.5-r;for(let r=u;r<=d;r++){let o=r+.5-t,s=y*(m*a-h*o),u=y*(_*o-g*a),d=Math.min(1,.5+s*b,.5+u*x,.5+(Math.abs(v)-s-u)*S);if(d<=0)continue;let f=(i*e+r)*2+c;n[f]=Math.max(n[f],l*d)}}}function a(n){n.traverse(n=>{let r=n.layers.mask===512;if(!(n instanceof _e)||!r&&n.layers.mask!==4||n.material.transparent)return;let a=n.geometry,o=a.index?.array,s=a.getAttribute(`position`),c=a.getAttribute(`tint`);if(!o||!c||!s)return;let l=n.material.name===`斜光と葉脈`;for(let n=0;n<o.length;n+=3){let a=o[n],u=o[n+1],d=o[n+2],f=s.getY(a),p=s.getY(u),m=s.getY(d);if(Math.min(f,p,m)>.82||Math.max(f,p,m)<5e-4)continue;let h=Math.max(0,(f+p+m)/3),g=c.getW(a),_=r?1:l?g<.5?.91:g===1?.71:g===2?.53:.07:.64;if(r||(_/=1+h*5),_<.035)continue;let v=(t,n)=>(s.getX(t)-22-1.33*Math.max(n,0))*e/22,y=(e,n)=>(s.getZ(e)+15-.51*Math.max(n,0))*t/38;i(v(a,f),y(a,f),v(u,p),y(u,p),v(d,m),y(d,m),+!r,255*_)}}),r.needsUpdate=!0}return{map:r,project:a}}function oo(e,t,n=!0){let r=e.image,{width:i,height:a}=r,o;if(`data`in r)o=r.data;else{let e=document.createElement(`canvas`);e.width=i,e.height=a;let t=e.getContext(`2d`);t.drawImage(r,0,0),o=t.getImageData(0,0,i,a).data,e.width=e.height=1}let s=new Uint8Array(i*a);for(let e=0;e<i*a;e++)s[e]=o[4*e+t];let c=(e,t)=>n?(e%t+t)%t:N(e,0,t-1);return(e,t)=>{let n=e*i-.5,r=t*a-.5,o=Math.floor(n),l=Math.floor(r),u=c(o,i),d=c(o+1,i),f=e=>P(s[e*i+u],s[e*i+d],n-o);return P(f(c(l,a)),f(c(l+1,a)),r-l)/255}}function so(e,t,n,r,i){let[a,o]=He(e),[s,c]=e;if(o<.36||o>9.34||o>Xe(a)||i(s,c))return 0;let l=t(s*.512,c*.512),u=F((n((s-22)/22,(c+15)/38)+(l-.55)*.61+(r(s*.661,c*.661)-.31)*.28-.23)/.44),d=1-F((o-.24)/6.56),f=.04+nt(e)+(t(s*.125,c*.125)-.5)*.34+(l-.48)*.27+.11*d,p=.811*s+.585*c,m=-.585*s+.811*c,h=t(p*1.9,m*.138)-.5,g=t(p*5.4,m*.29)-.5;return F((f+.037*h+.043*g-.75)/.08)*(1-u)*(1-F((o-5.83)/3.51))}function co(e,t,n){let i=oo(e,0),a=oo(t,0,!1),o=oo(n,1),s=Array.from({length:6},()=>new te(0,0,-10,0)),c=s.map(e=>r(e)),l=0;function u(){l=0;for(let e of s)e.set(0,0,-10,0)}function d(e,t,n,r){if(!e)return;let{point:c}=e,u=n>.5?so(c,i,a,o,r):0;return u>0&&s[l++%s.length].set(...c,t,F(u/.24)),{...e,time:t,wet:u,soil:bi(c,Gt).soil}}return{uniforms:c,contact:d,clear:u}}var lo=`fn alloy(p:vec3f,eye:vec3f,tint:vec4f,attr:vec4f,z:f32,era:f32,t:f32,st:vec2f,
    grain:texture_2d<f32>,s:sampler,rust:texture_2d<f32>,sr:sampler,
    slab:texture_2d<f32>,sc:sampler,moss:texture_2d<f32>,sm:sampler)->vec4f{
  let k=round(tint.a);
  let n=normalize(cross(dpdx(p),dpdy(p)));
  let v=normalize(eye-p);
  let q=p.xz-vec2f(16.,4.);
  let edge=26.-length(q);
  let arc=(atan2(q.y,q.x)+.296706)*26.;
  let overhang=1.-smoothstep(.3,7.7,edge);
  let facet=abs(dot(n,vec3f(-.8,.6,.47)));
  let grazing=pow(1.-abs(dot(n,v)),3.);
  let uv=select(vec2f(p.x*.42+p.z,p.y),p.xz,abs(n.y)>.66);
  let dirt=textureSampleLevel(grain,s,uv*.096,1.61);
  let crust=textureSampleLevel(rust,sr,uv*.39,clamp(log2(.36*max(z,1.)),0.,5.));
  let panels=textureSampleLevel(slab,sc,uv*.29,clamp(log2(.31*max(z,1.)),0.,5.));
  let green=textureSampleLevel(moss,sm,uv*.9,clamp(log2(.44*max(z,1.)),0.,5.));
  let soot=textureSampleLevel(grain,s,uv*vec2f(2.14,.072),1.82);
  let corrosion=clamp(1.19*crust.r-.36*crust.g+.57*dirt.r+.25*soot.r,0.,1.);
  let seam=smoothstep(.037,.49,max(0.,p.y))*.41+.59;
  let corners=seam*(1.-.5*exp(-abs(edge)*4.));
  let inside=10.75-clamp((arc-15.5)*.42,0.,3.1);
  let back=1.-smoothstep(.27,1.93,abs(edge-inside));
  let alcove=smoothstep(10.2,11.3,edge);
  let end=1.-smoothstep(.22,.95,min(abs(arc+11.38),abs(arc-27.26)));
  let high=1.-smoothstep(3.03,3.53,p.y);
  let sink=1.-smoothstep(.0,.93,abs(arc+4.66)*.24);
  let ray=reflect(-v,n);
  let bath=.5+.5*cos((arc-.23)*1.87);
  let scatter=.044+.4*max(0.,3.53-p.y);
  let lampOffset=abs(fract((arc-1.22)/3.36+.5)-.5)*1.9;
  let soft=exp(-lampOffset*lampOffset/(.048+scatter*scatter));
  let down=(.318*pow(bath,4.)+.971*soft*back)*exp(-abs(p.y-2.26)*.79);
  let row=pow(max(0.,cos((arc-.337)*3.739)),5.);
  let beam=row*exp(-abs(p.y-4.13)*1.45);
  let key=normalize(vec3f(.48,.25,-.58));
  let lit=max(0.,dot(n,key));
  let face=.46+.43*facet+.23*lit;
  var base=pow(max(tint.rgb,vec3f(.1))/255.,vec3f(2.21));
  let warm=vec3f(1.,.63,.38);
  let night=vec3f(.34,.49,.96);
  let ceiling=k==4.;
  let metal=k==1.||k==2.||k==6.||k==11.||k==16.;
  let stone=k==3.||k==4.;
  let glint=vec3f(.033,.041,.061)*grazing;
  let sat=0.32+down*(.86*back+.45)+.38*overhang;
  let ivory=(.47+.22*facet+.87*down)*(.435+.4*overhang);
  let cool=night*max(0.,dot(-n,normalize(vec3f(1.,.6,.25))))*.47;
  var dry=base*face*(vec3f(.46,.46,.54)*sat+warm*(.22*ivory+.57*beam)+cool*.21);
  if (metal){
    dry+=glint+vec3f(.014,.006,.003)*smoothstep(.8,1.3,p.y)*(1.-smoothstep(1.8,3.,p.y));
    dry*=.89+.20*panels.r+.068*soot.r;
    if(abs(p.y-.236)<.002&&edge<.239&&abs(n.y)>.7){
      let u=(fract((arc-7.1)/1.68)-.5)*1.68;
      let tangency=edge-25.91*(cos(u/26.)-.99947815);
      let along=textureSampleLevel(grain,s,vec2f(tangency*7.3,arc*.41),clamp(log2(max(.67,z)),.0,4.)).r;
      let under=exp(-abs(tangency-.006)*57.)+exp(-abs(tangency-.17)*164.);
      let socket=length(vec2f(abs(u)-.713,tangency-.101));
      let occlusion=1.-.51*exp(-abs(socket-.014)*172.);
      let silver=vec3f(.016,.021,.03)*(.14+along)*exp(-abs(ray.y-.94)*4.);
      dry=(dry*(.81+.33*along)+silver)*(.99-.59*under)*occlusion;
    }
  }
  if(stone){dry*=.83+.55*panels.r;}
  if(ceiling){dry+=base*.38*warm*(.34+row+down);}
  let pale=vec3f(.52,.68,1.);
  let lampWall=back*soft*high*(1.-smoothstep(2.63,3.5,p.y));
  let beamFall=lampWall*(.093+1.12*exp(-abs(p.y-2.16)*1.01));
  let reach=alcove*(.19+.52*sink+.31*down);
  let directional=exp(-max(.0,3.21-p.y)*1.61)*end*high;
  let wash=warm*(.58*beamFall+reach*.78+end*(.19+directional*1.41))+.081*pale*overhang;
  dry+=base*wash;
  if(k==11.||k==12.){
    let brush=textureSampleLevel(grain,s,uv*vec2f(.879,4.61),clamp(log2(.99*max(.44,z)),0.,5.)).r;
    let stripe=.15+pow(.5+.5*sin(ray.z*8.+ray.x*4.),5.)*.85;
    dry*=.68+brush*.64;
    dry+=metalGloss(ray,overhang,stripe)*select(.22,1.,k==11.)*(.39+.82*brush);
  }
  if(k==13.){
    let timber=textureSampleLevel(grain,s,uv*vec2f(4.31,.071),clamp(log2(.92*max(.71,z)),0.,5.)).r;
    dry*=.49+.64*timber+.44*soot.r;
    dry+=warm*(.014+.006*timber)*(.33+.86*reach+directional);
  }
  if(k==14.){
    let wire=abs(fract(vec2f(uv.x*.93+p.y,uv.x*.93-p.y)*23.)-.5);
    let net=1.-smoothstep(.015,.072,min(wire.x,wire.y));
    dry=mix(vec3f(.039,.065,.103),vec3f(.172,.105,.071),.61+.32*sin(ray.z*4.))*(.29+.51*panels.r+.21*reach);
    dry+=warm*.093*pow(max(0.,sin(uv.x*4.+ray.x*.31)),6.)*(.24+.76*alcove);
    dry*=1.-.63*net*(1.-smoothstep(.41,3.,z));
    dry+=pale*grazing*.11;
  }
  dry*=1.-.39*exp(-abs(edge-inside)*4.)*end;
  if(k==5.){dry=vec3f(4.81,2.26,1.03);}
  if(k==7.){dry=vec3f(.39,.465,.42);}
  if(k==8.){dry=vec3f(.86,.34,.094);}
  let spill=vec3f(.57,.76,1.19);
  let accessibility=.43+.57*overhang;
  let fade=clamp(1.27-corrosion*1.1-soot.r*.31,.11,1.);
  let oxide=mix(vec3f(.013,.016,.022),vec3f(.118,.058,.032)*(.08+crust.rgb),crust.r);
  var decayed=base*spill*(.46+lit*.63)*(.38+panels.r)*(.49+.53*dirt.r);
  if(metal){decayed=mix(oxide,base*spill*face*1.21,fade)*(.58+.71*facet)+.58*glint*fade;}
  if(k==3.||k==4.){decayed+=vec3f(.021,.031,.052)*panels.r*soot.r;}
  decayed*=1.-dirt.g*.83;
  let colonized=clamp((.45-p.y)*.88+.6*soot.r+.47*dirt.r-.53,.0,.92);
  decayed=mix(decayed,green.rgb*vec3f(.083,.115,.079)*(.5+dirt.r),colonized);
  decayed*=accessibility*(.47+.9*facet+.42*lit);
  if(k==5.||k==7.||k==8.){decayed=vec3f(.005,.009,.014)*accessibility;}
  if(k==16.){
    let glimmer=.19+.81*pow(.5+.5*cos(ray.z*8.1+ray.x*5.22),5.);
    let shine=pow(max(0.,dot(normalize(vec3f(-.71,.58,.32)),ray)),19.);
    dry=dry*(.63+.71*glimmer)+.79*metalGloss(ray,overhang,glimmer)+.217*shine*warm;
    decayed*=.47+.18*glimmer;
  }
  if(k==2.){
    let column=smoothstep(.28,.5,edge)*(1.-smoothstep(.72,1.,edge))*(1.-smoothstep(.28,.66,abs(arc-6.96)));
    let close=1.-smoothstep(.063,.200,abs(arc-6.957));
    let cavity=1.-.79*close;
    let tints=vec3f(.81,.79,.81)*cavity;
    dry*=mix(vec3f(1.),tints,column);
    let run=textureSampleLevel(grain,s,uv*vec2f(3.17,.116),1.).r;
    let marks=smoothstep(.54,.77,soot.r*.53+run*.74+dirt.g*.38);
    let u=arc-6.957;
    // Vertical hairline and cool return from the glass on the two sashes.
    let local=abs(abs(arc-6.9585)-.1885);
    let purl=textureSampleLevel(grain,s,vec2f(arc*15.3,p.y*.21),clamp(log2(max(1.,z*1.92)),.0,6.)).r;
    let join=min(min(abs(p.y-3.31),abs(p.y-6.78)),min(abs(p.y-.092),abs(p.y-10.3)));
    let contact=(1.-.56*exp(-join*93.))*(1.-.36*exp(-abs(local-.117)*151.));
    let stripe=.19+.81*pow(.5+.5*sin(ray.z*11.+ray.x*3.),4.);
    let polish=.731+.241*run+.241*purl+.057*panels.r;
    let doorLight=metalGloss(ray,overhang,stripe)*(.17+.32*run)*smoothstep(.45,.57,edge);
    let rim=exp(-abs(local-.125)*234.)*pale*(.016+.057*stripe);
    dry=mix(dry,((dry*polish+doorLight)*contact+rim)*(.72+.28*cavity),column);
    let filth=textureSampleLevel(grain,s,vec2f(arc*4.16,p.y*.466),1.26);
    let hair=textureSampleLevel(grain,s,uv*4.3,.85);
    let drainage=smoothstep(.58,.76,.21*dirt.r+.38*filth.r+.43*run+.27*hair.r);
    let flecks=clamp(.64*hair.g+filth.g*.94,.0,.88);
    let stem=sin(4.59*p.y+1.67)+.39*sin(12.7*p.y+.67)+.17*sin(p.y*27.+.42);
    let at=abs(u+.176-round((u+.176)/.37)*.37);
    let darken=1.-.54*exp(-abs(at-.107-.063*stem)*29.);
    let scab=mix(vec3f(.012,.019,.025),vec3f(.131,.117,.114),.44+filth.r*.51);
    let patina=mix(scab,oxide*1.48,.26+drainage*.62)*(.81+.47*hair.r);
    let west=mix(decayed,patina,clamp(.28+marks*.61+.32*drainage,.08,.83))*(1.-.81*flecks);
    let aged=west*(.61+.74*filth.r)*darken*cavity;
    decayed=mix(mix(decayed,oxide*1.31,marks)*.69,aged,column);
    // The glass bed and pressed cap catch a narrow break in the cloud.
    // Only upward-facing aluminium receives the full return.
    let reveal=1.-smoothstep(.16,.28,edge);
    let fleck=smoothstep(.31,.81,run*.53+filth.r*.47+.16*hair.g);
    let rimCold=vec3f(.132,.192,.305)*reveal;
    let sill=abs(n.y)*(1.-smoothstep(.0,.025,abs(p.y-.236)));
    let fin=select(.087,.54,sin((arc-.38)*3.74)>.0)*smoothstep(.52,.97,1.-abs(n.y));
    decayed+=rimCold*(.27+.94*fleck)*(sill*.69+fin)*(.73+grazing*.85);
  }
  if(k==11.&&p.y<.31&&edge<.247){
    let pool=pow(max(0.,dot(ray,normalize(vec3f(.81,.33,.52)))),16.);
    decayed+=pale*(.122+.52*pool)*abs(n.y)*(.46+.79*soot.r);
  }
  if(k==6.){decayed=vec3f(.53,.731,1.)*(.22+.72*facet+.91*pow(grazing,2.));}
  if(k==14.){
    decayed=mix(vec3f(.017,.024,.041)*accessibility,vec3f(.005,.009,.013),.67*dirt.g+.32*soot.r)+pale*grazing*.035;
  }
  if(k==9.||k==10.){
    let ray=reflect(-v,n);
    let gleam=pow(max(0.,dot(ray,normalize(vec3f(.88,.32,.32)))),18.);
    let sliver=select(.047,.168,k==10.);
    let streak=pow(.5+.5*sin(ray.y*44.+ray.z*3.7),7.);
    let flash=pow(max(0.,dot(ray,normalize(vec3f(.921,.26,.39)))),84.);
    decayed=vec3f(.56,.83,1.)*(sliver*(.62+grazing+streak*.95)*(.87+.54*soot.r)+.91*gleam*accessibility+flash*1.53);
  }
  if(k==15.){
    decayed=vec3f(.057,.049,.043)*(.32+facet+.35*soot.r);
  }
  return vec4f(max(vec3f(.00065),mix(dry,decayed,era)*corners),z);
}
fn metalGloss(r:vec3f,access:f32,sheen:f32)->vec3f{
  let warm=vec3f(.141,.085,.037)*exp(-abs(r.y-.42)*5.);
  let blue=vec3f(.046,.052,.073)*exp(-abs(r.y)*3.)*(.51+access);
  return (warm+blue)*sheen;
}
`,uo=`fn parquet(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,
    noise:texture_2d<f32>,s:sampler,wood:texture_2d<f32>,sw:sampler,
    normal:texture_2d<f32>,sn:sampler,rough:texture_2d<f32>,sr:sampler,
    mirror:texture_2d<f32>,sm:sampler,varnish:texture_2d<f32>,sv:sampler,concrete:texture_2d<f32>,sc:sampler,
    loam:texture_2d<f32>,sl:sampler,bank:texture_2d<f32>,sb:sampler,
    contact:texture_2d<f32>,so:sampler,
    h0:vec4f,h1:vec4f,h2:vec4f,h3:vec4f,h4:vec4f,h5:vec4f)->vec4f{
  let q=p.xz;
  let toEye=eye-p;
  let distance=length(toEye);
  let view=normalize(toEye);
  let axis=vec2f(.811,.585);
  let meters=vec2f(dot(q,axis),dot(q,vec2f(-axis.y,axis.x)));
  let row=floor(meters.x/.169);
  let board=vec2f(meters.x/.169,meters.y/2.05+fract(row*.3618)*3.);
  let id=floor(board);
  let key=fract(sin(dot(id,vec2f(31.73,72.2)))*1891.45);
  let uv=fract(board);
  let gr=vec2f(uv.x*.135,uv.y*.854)+vec2f(key,.38*key+row*.036);
  let dx=dpdx(meters)*vec2f(.78,.41);
  let dy=dpdy(meters)*vec2f(.78,.41);
  let col=textureSampleGrad(wood,sw,gr,dx,dy).rgb;
  let normalXY=textureSampleGrad(normal,sn,gr,dx,dy).rg-vec2f(.494,.488);
  let vein=textureSampleGrad(noise,s,meters*vec2f(1.9,.138),dpdx(meters)*vec2f(1.9,.138),dpdy(meters)*vec2f(1.9,.138)).r-.5;
  let fibre=textureSampleGrad(noise,s,meters*vec2f(5.4,.29),dpdx(meters)*vec2f(5.4,.29),dpdy(meters)*vec2f(5.4,.29)).r-.5;
  let polish=textureSampleGrad(rough,sr,gr,dx,dy).r;
  let f=textureSample(noise,s,q*.125);
  let dense=textureSample(noise,s,q*.512);
  let dirt=textureSample(loam,sl,q*.661);
  let grit=textureSample(concrete,sc,q*.46);
  let coords=(q-vec2f(22.,-15.))/vec2f(22.,38.);
  let bed=textureSample(bank,sb,coords);
  let cover=textureSample(contact,so,coords).rg;
  let ambient=textureSampleLevel(contact,so,coords,2.46).rg;
  let mud=smoothstep(.23,.67,bed.r+(dense.r-.55)*.61+(dirt.g-.31)*.28)*era;
  let radius=length(q-vec2f(16.,4.));
  let wall=26.-radius;
  let edge=min(wall,max(0.,10.75-wall));
  let leak=(1.-smoothstep(.24,6.8,wall));
  let exposure=clamp(1.-wall*.065,.19,1.);
  let damp=clamp(.5+sin(.94*q.x+sin(q.y*1.61))*.38+sin(q.y*2.6+q.x*.5)*.22+.15*cos(q.x*3.68+2.28*q.y),0.,1.);
  let layer=.04+damp+(f.x-.5)*.34+(dense.r-.48)*.27+.11*leak;
  let raised=smoothstep(.002,.009,p.y);
  let wet=smoothstep(.75,.83,layer+.037*vein+.043*fibre)*era*(1.-mud)*(1.-raised)*(1.-smoothstep(5.83,9.34,wall));
  let penumbra=era*dot(mix(cover,ambient,.294),vec2f(.78*(1.-raised),.89));
  let shadow=max(.145,1.-penumbra);
  let dampEdge=era*smoothstep(.51,.792,layer+vein*.35)*(1.-wet);
  let split=era*clamp(2.*key-1.42+f.g*.82+leak*.32,0.,1.);
  let seam=min(uv,1.-uv)*vec2f(.169,2.05);
  let joint=min(seam.x,seam.y)-era*max(.0,.002+split*.008+(dense.r-.5)*.018);
  let gradient=clamp(fwidth(meters.x),.00023,.026);
  let ridge=smoothstep(.0005-gradient*.47,.0022+gradient*.44,joint);
  let bevel=(1.-smoothstep(.0002,.006+gradient,abs(joint-.004)))*.38;
  let broken=era*(1.-smoothstep(.022,.056,key+(.5-f.r)*.143));
  let dust=era*smoothstep(.702,.934,.32*f.r+.62*dense.r+.18*leak+.117*dirt.g);
  let decayed=era*clamp(split*.16+leak*.09+f.g*.88+dense.g*.47+broken*.87,0.,1.);
  let shade=(1.-.45*exp(-max(0.,edge)*3.))*(1.-bed.b*(.37+.47*era));
  let moon=vec3f(.032,.037,.055)*(.29+f.x+grit.r*.58);
  let woodGrain=clamp(.87+vein*.82+fibre*.64+normalXY.x*4.+(col.r-.21)*2.3,.32,1.79);
  let brokenEdge=1.-smoothstep(.0,.038+split*.023,abs(joint-.008));
  var base=pow(max(col,vec3f(.015)),vec3f(2.1))*vec3f( .163,.175,.249)*(.68+.47*key);
  base=mix(base,moon*(.28+.87*key)*woodGrain*(.81+.33*leak)*(1.-.37*brokenEdge),era);
  base=mix(base,vec3f(.013,.021,.034)*(.23+grit.r*1.52),decayed);
  base*=mix(.055,1.,ridge)*(.46+.54*exposure)*shade*(1.-.47*wet-.24*dampEdge);
  base*=mix(1.,.24+.53*grit.r,broken);
  base=mix(base,dirt.rgb*vec3f(.042,.067,.056),dust*.92);
  let incident=normalize(p.xz-eye.xz);
  let lamp=normalize(vec2f(1466.35,207.3)-eye.xz);
  let crossLight=dot(incident,vec2f(-lamp.y,lamp.x));
  let forward=smoothstep(.88,1.,dot(incident,lamp));
  let x=crossLight+normalXY.x*.31+(dense.b-.5)*.012+fibre*.029+vein*.024;
  let ripple=dot(normalXY,vec2f(1.,.38))*9.+fibre*.9+vein*.67;
  let path=clamp(.87+ripple+(polish-.89)*3.1,.015,2.1);
  let spread=.006+abs(view.y)*.025;
  let hot=exp(-abs(x)/spread)+.17*exp(-abs(x)*13.);
  let streak=vec3f(1.0,.262,.036)*hot*forward*exp(-5.8*max(.07,view.y-.17))*1.98;
  let roughness=clamp(.55+(polish-.89)*1.78+key*.12+.04*dense.r,.25,.95);
  let shift=(normalXY*.086+vec2f(f.r-.52,dense.r-.47)*.007+vec2f(0.,(key-.5)*.003));
  // The same primary front and smaller following front as the platform.
  // Impulses stay in metres. Rotate into the projected mirror only at the end.
  let right=normalize(dpdx(q));
  let up=normalize(-dpdy(q));
  var slope=vec2f(0.);
  if(wet>0. && c.x==0. && c.y==0. && wall>.36){
    let taps=array<vec4f,6>(h0,h1,h2,h3,h4,h5);
    for(var i=0;i<6;i++){
      let foot=taps[i];
      let age=t-foot.z;
      if(age>=0. && age<1.68){
        let delta=q-foot.xy;
        let r=length(delta);
        let u=r-age*.9;
        let band=exp(-11.*abs(u))+.44*exp(-6.*abs(u+.19));
        let weight=smoothstep(0.,.09,age)*(1.-smoothstep(.17,1.68,age));
        slope+=delta/max(r,.014)*cos(u*59.)*band*weight*.13*foot.w;
      }
    }
  }
  let n=normalize(vec3f(slope.x,1.,slope.y));
  let facing=clamp(dot(n,view),0.,1.);
  let reflectedDelta=2.*facing*n.xz;
  let bend=vec2f(dot(right,reflectedDelta)*.153,dot(up,reflectedDelta)*.236);
  let fresnel=pow(1.-facing,3.);
  let coord=vec2f(st.x,1.-st.y);
  let rain=vec2f(sin(p.x*13.+t*1.07),cos(p.z*16.+t*.83))*.00016;
  var mirrorLight:vec3f;
  if(era<.5){
    mirrorLight=textureSampleLevel(varnish,sv,coord+shift*1.89,roughness*5.).rgb;
  }else{
    let glossy=textureSampleLevel(mirror,sm,coord+shift*1.89,roughness*5.).rgb;
    let reflected=textureSampleLevel(mirror,sm,coord+rain+shift*.117+bend,.036).rgb;
    // A grazing facet catches the cool window light even between mullions.
    // The unperturbed image and dry oak receive no additional radiance.
    let skylight=dot(slope,normalize(q-vec2f(16.,4.)));
    let facet=reflected*clamp(1.+skylight*3.8,.33,1.62)
       +vec3f(.09,.148,.242)*max(0.,skylight)*exposure;
    mirrorLight=mix(glossy,facet,wet);
  }
  let submerged=clamp((mirrorLight.r+mirrorLight.g+mirrorLight.b)*4.6,0.,1.);
  var highlights=mirrorLight*mix(.092+.209*fresnel,1.12+.65*fresnel+1.31*submerged,wet);
  let az=atan2(incident.y,incident.x)+x-crossLight;
  let shaft=exp(-abs(az-.181)*6.);
  let arc=(atan2(q.y-4.,q.x-16.)+.296706)*26.;
  let alignment=dot(incident,normalize(q-vec2f(16.,4.)));
  let skyAccess=smoothstep(.31,.71,alignment);
  let coolArc=exp(-abs(az-.22)*16.)+.5*exp(-abs(az-.51)*21.)+.17*exp(-abs(az+.16)*26.);
  let gleam=vec3f(.079,.107,.189)*(.26+fresnel+shaft*.14)*(.06+coolArc)*path;
  let pearl=vec3f(.157,.147,.213)*(.18+fresnel)*exp(-abs(az-.46)*15.)*(.27+.73*woodGrain);
  highlights+=(gleam+pearl)*era*skyAccess*(.49+wet*2.85+dampEdge*.31)*exposure;
  let white=exp(-abs(az+.071)*48.)+.91*exp(-abs(az-.485)*52.)+.72*exp(-abs(az-.761)*57.);
  let amber=exp(-abs(az+.176)*46.)+.81*exp(-abs(az-.38)*29.)+1.04*exp(-abs(az-.594)*38.)+.72*exp(-abs(az-.864)*51.);
  let roomArc=fract((arc-.38+vein*.12+fibre*.14+normalXY.x*2.9)/3.36)-.5;
  let localBeam=exp(-abs(roomArc)*12.-abs(wall-1.25)*.92);
  let glint=(vec3f(.211,.32,.551)*white+vec3f(.76,.34,.098)*(amber+.63*localBeam))*(.09+.43*fresnel)*skyAccess;
  highlights+=(streak*.73+glint*.77)*exposure*(1.-era)*path*(.51+key*.19+(dense.r-.5)*.35);
  let pool=fract((atan2(q.y-4.,q.x-16.)+.296706)*26./3.36+.35)-.5;
  let wash=exp(-abs(pool)*6.-abs(wall-1.25)*1.1);
  base+=mix(vec3f(.035,.016,.008),vec3f(.017,.035,.054),era)*wash;
  let scratches=clamp(.53+.85*dense.r+normalXY.x*3.92+normalXY.y*3.9+fibre*.43+vein*.31,.16,1.78);
  let alcove=smoothstep(9.35,11.31,wall);
  let vestibule=1.-smoothstep(1.38,3.75,abs(arc+4.66));
  let sideLights=exp(-abs(wall-(10.75-clamp((arc-15.5)*.42,0.,3.1))+.861)*1.4)*exp(-abs(fract((arc-1.22)/3.36+.5)-.5)*4.);
  base+=vec3f(.098,.052,.021)*(1.-era)*(sideLights+.38*vestibule*alcove)*path;
  highlights*=1.-.64*smoothstep(6.81,10.1,wall);
  // Only within the two end bays. Project the warm line down to the
  // boards. Let the existing planar reflection carry its moving image.
  let signedEnd=select(vec2f(.67014066,.74223412),vec2f(.68292224,-.73049108),arc>7.1);
  let span=q-select(vec2f(30.510677,-9.10125),vec2f(31.639814,18.621365),arc>7.1);
  let atEnd=dot(span,signedEnd);
  let alongEnd=dot(span,vec2f(signedEnd.y,-signedEnd.x));
  let endLight=(1.-smoothstep(.59,2.61,atEnd))*(1.-smoothstep(select(2.89,2.07,arc>7.1),select(3.81,2.69,arc>7.1),abs(alongEnd)));
  let endPool=endLight*(1.-era)*smoothstep(.108,.474,atEnd);
  let sweep=exp(-abs(atEnd-.431)*1.48);
  base+=vec3f(.029,.009,.002)*endPool*(.41+.59*sweep)*(.21+.79*ridge)*woodGrain;
  let raking=exp(-abs(alongEnd-view.x*.49+.29+vein*.041)*3.11)
    +.71*exp(-abs(alongEnd-view.z*.27-1.1+fibre*.11)*4.7);
  let boardCast=.33+.67*key+.44*fibre;
  highlights+=endPool*(vec3f(.006,.0024,.0006)+vec3f(.072,.029,.009)*sweep*(.21+raking))*(.14+.86*path)*boardCast;
  base*=1.-.58*endLight*exp(-abs(atEnd-.161)*15.);
  let spec=highlights*mix(.05,1.,max(wet,ridge))*scratches*(1.-.8*dust)*shade;
  base+=vec3f(.092,.132,.184)*bevel*(.064+era*.65)*(1.-wet)*(.85-.71*uv.x)*1.96*path;
  let wetRim=smoothstep(.69,.75,layer)*(1.-smoothstep(.77,.82,layer))*era;
  base+=vec3f(.025,.042,.065)*wetRim*path*exposure;
  let across=textureSample(noise,s,vec2f(2.58*meters.x+.21*meters.y,3.03*p.y)).r;
  let splinter=sin(meters.x*801.+(across+fibre*.27)*12.5);
  let thickness=select(1.,.142+.23*across+.078*splinter,abs(c.y)>.001);
  let rawFibre=smoothstep(.46,1.,splinter)*smoothstep(.39,.73,across);
  base+=vec3f(.054,.046,.045)*rawFibre*raised*(1.-smoothstep(.0,.047,seam.x))*(1.-smoothstep(2.48,6.2,distance));
  base*=1.+c.x*(.37*path-.063);
  base*=thickness*(1.-era*.52*smoothstep(4.43,11.61,wall));
  let loamColor=dirt.rgb*vec3f(.049,.066,.063)*(.44+1.24*dense.g)*shade*(.59+.63*leak);
  return vec4f(max(vec3f(.00045),mix((base*shadow+spec*thickness*mix(shadow,1.,wet*.51))*(1.-era*bed.g*.37),loamColor*shadow,mud)),z);
}
`,fo=`fn sliver(p:vec3f,eye:vec3f,tint:vec4f,k:vec4f,z:f32,era:f32,t:f32,st:vec2f,
  mirror:texture_2d<f32>,sm:sampler)->vec4f{
  let n=normalize(cross(dpdx(p),dpdy(p)));
  let v=normalize(eye-p);
  let a=abs(dot(n,v));
  let edge=pow(1.-clamp(a,0.,1.),3.);
  let slope=n.xz*sign(n.y);
  let at=vec2f(st.x,1.-st.y)+vec2f(slope.y,-slope.x)*.71;
  let bounced=textureSampleLevel(mirror,sm,at,.14).rgb;
  let r=reflect(-v,n);
  let high=pow(max(0.,dot(r,normalize(vec3f(.91,.34,.331)))),884.);
  let hue=vec3f(.48,.74,1.);
  return vec4f(bounced*1.72+hue*(.031+.115*edge+.71*high),.28+.51*edge);
}

`,po=`fn pane(p:vec3f,eye:vec3f,c:vec4f,k:vec4f,z:f32,stage:f32,t:f32,st:vec2f,
    noise:texture_2d<f32>,s:sampler,clock:f32)->vec4f{
  let era=c.z;
  let fraction=glassProgress(z,st,clock,t,noise,s);
  let visible=select(1.-fraction,fraction,era>.5);
  let angle=-.296706+(7.1+1.68*(c.w+.5))/26.;
  let n=vec3f(cos(angle),0.,sin(angle));
  let ray=normalize(p-eye);
  let a=reflect(ray,n);
  let fr=pow(1.-abs(dot(ray,n)),3.2);
  let pos=p.xz-vec2f(16.,4.);
  let uv=k.xy;
  let stain=textureSample(noise,s,vec2f(p.z+p.x*.38,p.y)*vec2f(.84,.081));
  let haze=textureSample(noise,s,vec2f(p.z+p.x*.61,p.y)*.22);
  let d=dot(pos,a.xz);
  let flat=dot(a.xz,a.xz);
  let inside=d*d-flat*(dot(pos,pos)-15.39*15.39);
  let back=-(d+sqrt(max(0.,inside)))/max(.001,flat);
  let hit=p+a*back;
  let sWall=(atan2(hit.z-4.,hit.x-16.)+.296706)*26.;
  let bay=fract(sWall/1.68);
  let grid=1.-smoothstep(.033,.066,abs(bay-.5));
  let f=max(.0,1.-abs(hit.y-1.72)*.39);
  let wall=mix(vec3f(.037,.042,.063),vec3f(.114,.081,.056),grid)*f;
  let lamp=pos+a.xz*(3.319-p.y)/max(.007,a.y);
  let u=atan2(lamp.y,lamp.x)+.296706;
  let diff=fract((u*26.-1.22)/3.36+.5)-.5;
  let dotA=length(vec2f(length(lamp)-16.15,diff*1.86));
  let dotB=length(vec2f(length(lamp)-16.19,diff*1.86+.045));
  let pendant=vec2f((fract((sWall-1.64)/3.36+.5)-.5)*1.989,hit.y-2.671);
  let r=length(pendant*vec2f(.77,1.08));
  let ghost=length((pendant-vec2f(.043,.006))*vec2f(.77,1.08));
  let shine=select(0.,exp(-r*37.)+.19*exp(-ghost*47.),inside>0.&&sWall>-.8&&sWall<15.1);
  let lum=exp(-dotA*17.)+.27*exp(-dotB*19.);
  let light=vec3f(3.19,1.63,.851)*lum+vec3f(3.53,2.11,.973)*shine;
  let fresnel=.028+.35*fr;
  let seam=select(1.-smoothstep(.0,.015,min(uv.x,1.-uv.x)),.08,uv.x==0.);
  let stuck=stain.r*haze.r;
  let tint=vec3f(.044,.082,.139)*(.21+haze.r);
  let residue=clamp(.021+stuck*.081+stain.g*.077+.14*seam,0.,.8);
  let spec=mix(wall*.39+light+tint*.37,vec3f(.066,.116,.191)*(.19+stuck*.82)+seam*.099,era);
  return vec4f(spec,visible*clamp(fresnel+era*residue,0.,.59));
}
`,mo=[28,31,42,0],ho=[15,17,23,0],go=[91,91,105,1],_o=[72,71,81,1],vo=[133,141,159,2],yo=[113,107,112,2],bo=[124,121,120,3],xo=[78,79,86,4],So=[71,69,68,3],Co=[178,137,84,5];function wo(e,t,n){let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=J(`Oxide, gaskets and lacquer`,lo,[t,n.oxide,n.slab,n.moss].flatMap(q)),u=yt(J(`Double glazing`,po+ft,[...q(t),gt])),d=ao(),f=Kt(),p=co(t,f,n.humus),m=J(`Oak & rain`,uo,[...[t,n.timber,n.grain,n.wear,Ni.texture,Pi.texture,n.slab,n.humus,f,d.map].flatMap(q),...p.uniforms]),h=Bt(e,m,l,yt(J(`Broken glass`,fo,q(Ni.texture))));d.project(e);let g=(e,t,n,i,a,o,s,c=r)=>c.box(K(e,t,n),a,o,i,s,je+e/26);function _(e,t,n,i,a,o,s,c=r){let l=(e+t)*.5,u=2*(26-n)*Math.sin((t-e)*.5/26);g(l,n+(26-n)*(1-Math.cos(.5*(t-e)/26)),i,u+.008,o,a,s,c)}let v=(e,t)=>e+t/(1-Xe(e)/26),y=(e,t,n,i,a)=>{r.rod(K(e,t,n),K(e,t+.012,n),i,a,8,i*.87,[0,0,0,0],!0)};function b(e,t,n){let i=n=>K(e,n,t),a=[71,70,80,16],o=[143,143,147,16],s=[99,105,117,16],c=(e,t,a,o,s,c)=>{r.rod(i(e),i(t),n*a,s,c,n*o,[0,0,0,0],!0)};c(.576,.58,1.27,1.23,mo,14),c(.5799,.583,1.21,1.19,s,14),c(.5829,.584,1.19,1.08,o,14),c(.5838,.585,.89,.98,a,6),c(.5849,.594,.98,.98,s,6),c(.5939,.596,.98,.77,o,6),c(.5959,.5964,.47,.36,mo,6)}function x(e,t,n){for(let[i,a,o]of[[.091,.021,go],[.079,.032,ho],[.05,.034,Co]])r.rod(K(e,t,n+.01),K(e,t,n-a),i,o,12,i,[0,0,0,0],!0)}let S=()=>{r.count&&r.mesh(e,l,`スカイギャラリー 1`,0,-30),r=new Y};for(let e=-11;e<12;e++){(e+11)%3==0&&S();let t=U(e),n=U(e+1),l=(t+n)/2;i.quad(K(t,.013,0),K(n,.013,0),K(n,Ve+.3,0),K(t,Ve+.3,0),[0,0,0,0]),a.quad(K(t,-.015,-1.24),K(n,-.015,-1.24),K(n,.03,.116),K(t,.03,.116),go),a.quad(K(t,.085,-219),K(n,.085,-219),K(n,.085,-.64),K(t,.085,-.64),mo),g(t,.027,-108,.126,.31,216,go,a);for(let e=1;e<=50;e++)_(t,n,.015,-e*4.2,.43,.15,_o,a);_(t,n,.063,.131,.173,.243,_o),_(t,n,.063,.223,.026,.248,vo),_(t,n,.005,.239,.011,.036,ho),_(t,n,.028,.242,.012,.01,go),_(t,n,-.046,.238,.008,.009,_o),_(t,n,.17,.238,.008,.015,[146,152,162,11]),_(t,n,.15,.236,.003,.0038,mo);let u=25.899*Math.cos(.5*Ie/26);for(let e of[-1,1]){let t=l+e*(Ie/2-.127),n=26-u/Math.cos((t-l)/26),i=e=>K(t,n,e);r.rod(i(.235),i(.237),.015,_o,10,.014,[0,0,0,0],!0),r.rod(i(.237),i(.24),.0098,[145,149,155,11],10,.0107,[0,0,0,0],!0),r.rod(i(.24),i(.2406),.0039,mo,6,.0039,[0,0,0,0],!0)}_(t,n,.105,.117,.107,.188,ho),_(t,n,.137,.187,.046,.09,mo),_(t,n,.25,.014,.022,.277,ho);for(let e=0;e<34;e++)g(t+Ie*(e+.5)/34,.259,.029,.017,.205,.024,go);_(t,n,.195,.056,.041,.034,_o),_(t,n,.33,.056,.026,.009,go),_(t,n,.207,.097,.008,.019,vo);for(let e of[.178,.349])for(let t of[-1,1]){let n=l+.793*t;r.rod(K(n,e,.04),K(n,e,.047),.0095,vo,7,.009,[0,0,0,0],!0),g(n,e,.048,.009,.002,.001,mo)}for(let e of[.152,.34,.367])_(t,n,e,.029,.031,.015,e===.367?go:_o);let d=(e,r,i=0)=>{let a=K(t,.005+i,r),o=K(n,.005+i,r);return[a[0]+e*(o[0]-a[0]),r,a[2]+e*(o[2]-a[2])]};((t,n,r)=>t.panel(d(0,n),d(1,n),d(1,r),d(0,r),[0,0,Number(t===s),e]))(o,.215,10.87),Wi(e,d,s,c);for(let e of[3.31,6.78,10.3])_(t,n,.012,e,.064,.134,go),_(t,n,.084,e+.02,.008,.012,vo),_(t,n,.058,e-.042,.014,.089,mo);for(let e of[3.31,6.78,10.3,.245]){g(t,.102,e,.091,.026,.086,mo);for(let n of[-1,1])y(t+n*.026,.118,e,.007,vo)}g(t,.018,5.5,.071,.147,11,_o),g(t,.105,5.5,.061,.021,11,go);for(let e of[-1,1])g(t+.045*e,.033,5.49,.012,.069,10.66,mo),g(t+.032*e,.114,5.5,.006,.009,11,vo);r.quad(K(t,0,11),K(n,0,11),K(n,Ve+.21,11),K(t,Ve+.21,11),xo);let f=Ma(t)+.154;g(t,f/2-.02,10.81,.17,f,.48,bo),g(t,f/2-.02,10.556,.133,f,.043,go);for(let e of[1.22,4.65,8.1])e+.14<Ma(l)&&x(l,e,10.98);_(t,n,.39,10.58,.66,.76,bo),_(t,n,.75,10.27,.045,.066,go);for(let e=0;e<7;e++){let r=.12+.22*e,i=4.163+.061*e;_(t,n,r,i,.098,.221,xo),_(t,n,r+.096,i-.028,.064,.03,So)}x(l,.56,4.225);for(let e=0;e<2;e++){let n=.13+e*1.319,r=4.202+e*.36;g(t,n,r+.053,.079,.218,.128,go),g(t,n,r+.118,.117,.114,.039,vo);for(let e of[-1,1])y(t+e*.033,n+.091,r+.054,.0081,vo)}if(e%2==0){r.rod(K(t,1.46,4.65),K(t,1.46,10.53),.015,go,7);for(let e of[4.68,6.84,10.428])g(t,1.46,e,.073,.074,.156,go),g(t,1.46,e+.053,.088,.083,.014,mo)}for(let e of[2.6,6.54,9.02])if(!(e+.157>=Math.min(Ma(t),Ma(n)))){_(t,n,e,10.94,.118,.281,mo);for(let r=0;r<6;r++)_(t,n,e-.119+r*.045,10.878,.022,.009,go)}if(e===1)for(let e=0;e<15;e++)g(l,Xe(l)-.02,.3+.016*e,.59,.018,.008,mo)}za(e,t,n),S(),g(ze,.024,5.5,.13,.22,11,go);for(let e of Ue){g(e,.301,5.5,.257,.54,11,yo),g(e,.562,5.5,.229,.034,11,[125,118,119,2]);for(let t of[-1,1])g(e+t*.125,.548,5.5,.018,.021,11,vo),g(e+t*.126,.172,5.5,.012,.024,11,_o);for(let t of[.092,3.31,6.78,10.3]){g(e,.308,t,.267,.551,.013,mo);for(let n of[-1,1])b(e+.079*n,t+.042,.0078)}g(e,.28,.055,.29,.61,.11,_o),g(e,.57,1.7,.226,.014,3.123,[100,94,97,2]);for(let t of[-1,1])for(let n of[.164,3.237,3.411,6.69])b(e+t*.092,n,.0103);g(e,.305,.126,.272,.564,.017,vo),g(e,.298,.094,.289,.606,.012,ho)}for(let e of[Re,ze]){S();let t=e+(e===Re?.24:-.24);for(let e=0;e<12;e++)g(t,.35+e*.087,5.5,.09,.029,11,_o)}S();for(let e of[-1,1])g(W+e*Qe,12.61,1.688,.138,3.94,3.376,bo);let C=new Y,w=je+W/26,T=Math.sin(w),E=Math.cos(w),[D,,O]=K(W,Be+Wa,0);ro((e,t,n,r,i)=>{let a=H(Me(z(n,t),z(r,t))),o=([t,n,r])=>C.point([D+T*t+E*r,n,O-E*t+T*r],[...a,e],[t,n,r,w]),s=o(t);o(n),o(r),i?(o(i),C.connect(s)):C.face(s,s+1,s+2)}),C.mesh(e,J(`Brushed black bronze`,io,[t,n.oxide,n.slab].flatMap(q)),`入口・三方枠`,0,-31),_(W-2*Ie,W+2*Ie,Ve,1.671,3.36,.26,So);for(let e of[W-Ie,W,W+Ie])x(e,12.8,3.236);Oa(e,r,t,n),g(W,12.537,3.315,2*(26-Be)*Math.sin(Qe/26),3.71,.162,So);for(let e=0;e<12;e++)g(v(-.689,(e-5.5)*.031),Be-.014,1.673,.014,.035,2.992,[81,62,49,12]);return r.mesh(e,l,`スカイギャラリー 1`,0,-30),a.mesh(e,l,`森タワーの外装`,6,-32),i.mesh(e,m,`板と水膜`,3,-40),o.mesh(e,u,`複層ガラス`,7,6),s.mesh(e,u,`残ったガラス`,8,6),c.mesh(e,l,`破断面`,2,-31),{clear:p.clear,contact:(e,t,n)=>p.contact(e,t,n,h)}}var To=document.querySelector(`canvas`),Eo=new T(Je[0].fov,1,.035,4e4),Do=Ci(),Oo=mi(),ko=Oo.clock,Ao=di(e=>jo.goto(e),()=>jo?.clear()),jo=ki(To,Eo,Ao,()=>Oo.select(!ko.future),Do.toggle),Mo=!1;function No(e){Mo||(Mo=!0,Ao.fail(e))}var Po=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function Fo(e){let t=await fetch(`./`+e+`.bin`);if(!t.ok)throw Error(`街区のファイルを開けません`);return t.arrayBuffer()}async function Io(){if(Ao.progress(3,`描画環境を確認しています`),!(`gpu`in navigator))return No();let e=new ve({canvas:To,alpha:!1,antialias:!1,reversedDepthBuffer:!0});if(e.onDeviceLost=()=>No(`描画デバイスとの接続が切れました。ページを再読み込みしてください。`),await e.init(),!(`isWebGPUBackend`in e.backend))return No();Eo.coordinateSystem=e.coordinateSystem;let t=e.backend.device;t.lost.then(()=>No(`描画デバイスとの接続が切れました。ページを再読み込みしてください。`)),t.addEventListener(`uncapturederror`,e=>{console.error(e.error.message),No()});let n=new Ce;Ao.progress(12,`夜の光と素材を準備しています`);let[r,i,a,o,s]=await Promise.all([Fo(`minato`),Fo(`harbour`),Fo(`crossing`),zi(),Ui(Ao.progress)]);Ao.progress(36,`東京の街並みを組み立てています`),await Po();let c=Cn(r),l=Tr(n,c.blocks.concat(Cn(i).blocks),o),u=qr(n,c,o);ai(n,o,u.cast,a),kn(n,l,u.cast),Ao.progress(54,`屋上の木立を育てています`),await Po();let d=si(n,u,o);d(0),kr(n,l,u,d.lane,o,d.paths);let f=Ot(o);Ht(n,f),Yt(n,f.material);let p=wo(n,o,s),m=jo.jump,h=ko.serial;window.addEventListener(`blur`,p.clear),document.addEventListener(`visibilitychange`,p.clear),li(n,o),Ao.progress(67,`百年後の夜空を準備しています`),await Po(),Vi(n,o);let g=Ii(e,n,Eo,o,d);function _(){e.setPixelRatio(Math.min(devicePixelRatio,1.5)),e.setSize(innerWidth,innerHeight,!1),Eo.aspect=innerWidth/innerHeight,jo.reframe(),Eo.updateProjectionMatrix(),g.resize()}if(_(),Ao.progress(79,`展望室の反射を計算しています`),await Po(),g.render(.5,0,!0),await t.queue.onSubmittedWorkDone(),Ao.progress(94,`最初の景色を描いています`),await Po(),_(),g.render(ko.age,0),await t.queue.onSubmittedWorkDone(),Mo)return;let v=0,y=0,b=0,x=performance.now();window.addEventListener(`resize`,_),document.addEventListener(`visibilitychange`,()=>{y=0}),Object.defineProperty(window,"walkState",{get:()=>({...jo.read(),frame:v,time:b,ready:x,age:ko.age,year:ko.year,future:ko.future,sound:Do.read(),size:[To.width,To.height],dpr:e.getPixelRatio(),memory:{...e.info.memory},...g.stats})}),Ao.progress(100,``),Ao.ready(),To.focus({preventScroll:!0});function S(e){if(!Mo){if(!document.hidden){let t=y?Math.max(0,(e-y)/1e3):0;y=e,b+=Math.min(t,.13),Oo.tick(t),jo.tick(t),(m!==jo.jump||h!==ko.serial)&&(p.clear(),m=jo.jump,h=ko.serial);let n=p.contact(jo.landing(),b,ko.age);Do.update({p:jo.foot,yaw:jo.yaw,time:b,age:ko.age,contact:n,running:jo.running}),g.render(ko.age,b),v++}requestAnimationFrame(S)}}requestAnimationFrame(S)}Io().catch(e=>{console.error(e),No()});
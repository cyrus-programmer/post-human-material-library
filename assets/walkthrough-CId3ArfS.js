import{f as ro,M as jt,B as Vt,F as Ge,V as Re,G as Me,a as pe,D as fe,S as he,C as Qe,b as Ze,c as Z,m as so,O as co,P as et,I as lo,l as Pe,d as Xe,e as X,g as po,h as ho,i as fo,L as uo,R as mo,j as Ot,k as Ht,n as go,o as vo,p as bo,q as wo,r as yo,W as St,H as It,s as $t,t as xo,u as Mo,v as ko,w as Co,x as zo,y as To,z as gt,A as Oo,E as So,J as Io,K as Bo,N as Ao,Q as Eo,T as Lo,U as qt,X as Ro,Y as Po,Z as Fo}from"./navigation-Y4xUPfrz.js";const Ye=.46,C=[{id:"entrance",at:0,title:"Entrance"},{id:"atrium",at:.58*Ye,title:"Central Atrium"},{id:"known",at:Ye,title:"The Known Collection",collection:"known"},{id:"known-biopigment",at:.535,z:-69,side:-1,collection:"known",category:"biopigment"},{id:"known-biomaterial",at:.615,z:-84,side:1,collection:"known",category:"biomaterial"},{id:"known-biotextile",at:.69,z:-99,side:-1,collection:"known",category:"biotextile"},{id:"future",at:.76,z:-112,title:ro.title,collection:"future"},{id:"future-biopigment",at:.835,z:-127,side:1,collection:"future",category:"biopigment",readingRoom:!0},{id:"future-biomaterial",at:.915,z:-141,side:-1,collection:"future",category:"biomaterial",readingRoom:!0},{id:"future-biotextile",at:.967,z:-155,side:1,collection:"future",category:"biotextile",readingRoom:!0},{id:"reflection",at:1,entry:.979,title:"Reflection Chamber",description:"Take a moment to sit with what you’ve seen."}];function Ke(e){const t=C.findIndex((o,n)=>n>0&&e<(o.entry??(o.at+C[n-1].at)/2));return t<0?C.length-1:t-1}function Gt(e,t=Ke(e)){const o=C[t];if(!o.collection)return!0;const n=C[t+(e<o.at?-1:1)];return Math.abs(e-o.at)<=Math.abs(n.at-o.at)*.3}function ct(e,t){const o=Ke(e);return(C[o].at-e)*t>0&&!Gt(e,o)?o:Math.max(0,Math.min(C.length-1,o+Math.sign(t)))}const ut=(e,t,o)=>Math.min(o,Math.max(t,e)),We=(e,t,o)=>e+(t-e)*o,lt=e=>ut(e,0,1)**2*(3-2*ut(e,0,1));function No(e){return{side:e.side,center:e.z-2.85,mouth:8.8,end:25.9,stop:13.4,exhibit:20.2,imageHeight:3.06}}function Do(e,t,o){const n=lt(o),i=lt(n/.54),r=lt(n/.7),l=[t.side*t.exhibit,t.imageHeight,t.center];return{position:[We(e.position[0],t.side*t.stop,n),We(e.position[1],2.25,n),We(e.position[2],t.center,i)],look:e.look.map((a,s)=>We(a,l[s],r))}}function Wo(e,t){return{x:t?0:-.2,y:t?.242:.012,scale:t?ut(e/.53,.46,1):Math.min(1,e/.84)}}function Bt(e,t,o){return[Math.min(t,o*e),Math.min(o,t/e)]}function P(e,t,o){const n=[],i=[],r=[];for(let a=0;a<=t;a++)for(let s=0;s<=e;s++){const c=s/e,d=a/t;if(n.push(...o(c,d)),i.push(c,d),a<t&&s<e){const f=a*(e+1)+s,u=f+e+1;r.push(f,u,f+1,f+1,u,u+1)}}const l=new Vt;return l.setAttribute("position",new Ge(n,3)),l.setAttribute("uv",new Ge(i,2)),l.setIndex(r),l.computeVertexNormals(),l}function O(e,t,o){const n=new jt(t,o);return e.add(n),n}const z=Math.PI,{lerp:ne,smoothstep:_o}=X,Ae=-170.5,Be=-215.5,tt=[{x:-6.1,z:-182.4,w:2.55,d:3.9,count:12},{x:6.7,z:-187,w:2.64,d:4.55,count:13},{x:-6.2,z:-198.7,w:2.5,d:4.15,count:13},{x:6.9,z:-203,w:2.6,d:3.8,count:12},{x:.8,z:-212.4,w:4.5,d:1.85,count:13}],Xt=[{x:-3.28,z:-189.35,length:2.32,depth:.86,angle:-1.12},{x:5.1,z:-194.9,length:2.05,depth:.84,angle:.99},{x:1.45,z:-205.8,length:2.55,depth:.9,angle:-.26,backrest:!0}],Yt={x:1.25,z:-200.1,w:1.48,d:2.92},dt=[...[...tt,Yt].map(({x:e,z:t,w:o,d:n})=>new Re(e,t,o,n)),...Xt.map(({x:e,z:t,length:o,depth:n,angle:i})=>new Re(e,t,Math.hypot(o*Math.cos(i),n),Math.hypot(o*Math.sin(i),n)))],ot=`
  varying vec3 point;
  varying vec3 normalWorld;
  varying vec3 normalView;
  varying vec3 view;
  varying vec2 texcoord;
  void main() {
    vec4 p=modelViewMatrix*vec4(position,1.);
    point=(modelMatrix*vec4(position,1.)).xyz;
    normalWorld=mat3(modelMatrix)*normal;
    normalView=normalMatrix*normal;
    view=-p.xyz;
    texcoord=uv;
    gl_Position=projectionMatrix*p;
  }
`,Kt=`
  float hash(vec2 p) {
    return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545312);
  }
  float noise(vec2 p) {
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
      mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
  }
  float sun(vec3 p) {
    float pane = p.z+.69*p.x+.29*p.y;
    float rib = abs(fract((pane+171.1)/8.5)-.44);
    float shade = smoothstep(.024,.091,rib);
    vec2 crown = (p.xz+p.y*vec2(.74,-.43))*vec2(.66,.49);
    float leaves = smoothstep(.27,.70,.65*noise(crown)+.35*noise(crown*3.2));
    return (.30+.70*shade)*(.41+.59*leaves);
  }
`;function xe(e,{floor:t=!1,portal:o=!1,soil:n=!1}={}){return new he({vertexShader:ot,side:fe,uniforms:{stoneColor:{value:new Qe(e)},floorShadows:{value:dt}},defines:{FLOOR:Number(t),PORTAL:Number(o),SOIL:Number(n)},fragmentShader:`
      varying vec3 point;
      varying vec3 normalWorld;
      uniform vec3 stoneColor;
      uniform vec4 floorShadows[${dt.length}];
      ${Kt}
      void main() {
        vec3 p=point;
        vec3 n=normalize(normalWorld)*(gl_FrontFacing?1.:-1.);
        float angle=max(.0,dot(n,normalize(vec3(.53,.76,-.32))));
        float grain=mix(noise(p.xz*6.3+p.y*.29),noise(p.xz*43.+p.y*2.9),.42);
        float light=sun(p);
        vec3 c=stoneColor*(.32+.37*angle+.34*light+.045*grain);
        c+=vec3(.30,.238,.158)*angle*light;
        #if FLOOR == 1
          c=stoneColor*(.31+.67*light+.096*noise(p.xz*.50)+.038*grain);
          c+=vec3(.34,.259,.156)*light;
          float joint=abs(fract((p.z+.22*p.x)/6.7)-.5);
          c*=.933+.067*smoothstep(.003,.012,joint);
          float shade=0.;
          for(int i=0;i<${dt.length};i++){
            vec4 bed=floorShadows[i];
            vec2 q=(p.xz-bed.xy-vec2(-.27,.24))/bed.zw;
            shade=max(shade,1.-smoothstep(.74,1.29,length(q)));
          }
          c*=mix(1.,.62,shade)*mix(1.,.66,smoothstep(4.4,10.2,abs(p.x)));
          c=mix(vec3(.076,.034,.142),c,1.-smoothstep(-177.6,-169.8,p.z));
        #endif
        #if PORTAL == 1
          c=mix(vec3(.19,.071,.28)+vec3(.037,.015,.051)*angle,c,
            1.-smoothstep(-174.,-166.6,p.z));
        #endif
        #if SOIL == 1
          c=stoneColor*(.46+.21*light+.48*noise(p.xz*7.6));
        #endif
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function At(e=0){return new he({vertexShader:ot,side:fe,transparent:!0,depthWrite:!1,uniforms:{frosting:{value:e}},fragmentShader:`
      varying vec3 point;
      varying vec3 normalView;
      varying vec3 view;
      uniform float frosting;
      void main() {
        float fresnel=pow(1.-abs(dot(normalize(normalView),normalize(view))),3.);
        float roof=smoothstep(3.,10.,point.y);
        float sill=1.-smoothstep(.16,2.65,point.y);
        float sun=exp(-pow((point.z+196.)/13.,2.))*smoothstep(0.,9.,point.x);
        vec3 c=mix(vec3(.75,.81,.77),vec3(.94,.89,.76),sun*.66+sill*.12);
        gl_FragColor=vec4(c,min(.80,.038+.092*roof+.095*sun+.24*fresnel+.12*sill+frosting));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Se(e,t){const o=(Ae-t)/(Ae-Be),n=e*z,i=Math.cos(n),r=Math.sin(n),l=8.9+1.45*Math.sin(z*o)+.65*Math.sin(4*z*o+.3),a=7.4+1.8*Math.sin(z*o)+.75*Math.sin(3*z*o+.4);return[.85*Math.sin(2*z*o+.25)+Math.sign(i)*Math.abs(i)**.76*l,Math.max(0,r)**.72*(a+.9*i*Math.sin(2*z*o+.6)),t]}function Uo(e){const t=xe("#d2c8b4",{portal:!0});O(e,P(82,36,(o,n)=>{const i=Math.sin(z*o),r=Math.cos(z*o),l=_o(n,.23,1),a=ne(.18+5.15*r,32*r,l),s=ne(5.95*i**.75,21*i**.62,l),c=-171.6+4.3*n-2.16*Math.sin(n*z)+1.9*r*(.44+.56*l);return[a,s,c]}),t)}function jo(e,t){const o=O(e,P(80,53,(i,r)=>Se(i,ne(Ae,Be,r))),At());o.renderOrder=8;const n=O(e,P(64,14,(i,r)=>{const l=Se(i,Be+r*.75);return[l[0],l[1]*r,l[2]]}),At(.27));n.renderOrder=7;for(const[i,r]of[[-173.8,2.9],[-181.1,-2.4],[-190.4,4.1],[-200,-2.8],[-213,2.2]])O(e,P(72,20,(l,a)=>{const s=z*l,c=2*z*a,d=.19+.49*(1-Math.sin(s))**2+.15*Math.sin(s*2.1)**2,f=i+r*Math.cos(s)+.72*Math.sin(s*2.5),u=Se(l,Math.min(Ae,Math.max(Be,f))),m=.24+d*.48*Math.cos(c);return[u[0]-Math.cos(s)*m,u[1]-Math.sin(s)*m-.02,u[2]+d*1.65*Math.sin(c)]}),t);O(e,P(32,98,(i,r)=>{const l=ne(Ae,-215,r),a=.46+.16*Math.sin(2*z*r-.44),s=.04+.055*Math.sin(r*z)**2,c=Se(a+(2*i-1)*s,l);return c[1]-=.12+.4*Math.sin(z*i)**.68,c}),t);for(const i of[-1,1])O(e,P(14,72,(r,l)=>{const a=ne(-173.4,Be,l),s=.84+.22*Math.sin(l*z*5+.3)+.2*Math.sin(l*z);return[Se(i<0?1:0,a)[0]-i*(.18+.36*Math.sin(r*z)),s*r,a]}),t);O(e,P(88,24,(i,r)=>{const l=z*i,a=2*z*r,s=Math.sin(l),c=Math.cos(l),d=.55+.5*(1-s)**2,f=d*.56*Math.cos(a),u=-.34+7.63*c+.72*Math.sin(2*l)-c*f,m=(7.4+.39*c)*s**.72-s*(.24+f)-.02,b=-202.4+2.14*c+1.22*Math.sin(1.8*l)+d*1.38*Math.sin(a);return[u,m,b]}),t)}function Et(e){return 1+.064*Math.cos(6*z*e+.4)+.042*Math.sin(10*z*e-.6)}function Vo(e,t,o,n){const{x:i,z:r,w:l,d:a}=t,s=[[.77,-.02],[.89,.05],[.98,.19],[1,.34],[.98,.52],[.91,.6],[.845,.55],[.823,.41]],c=new Ze(s.map(([d,f])=>new Z(d,f)));O(e,P(64,22,(d,f)=>{const{x:u,y:m}=c.getPoint(f),b=d*2*z,v=Et(d)*u;return[i+l*v*Math.cos(b),m,r+a*v*Math.sin(b)]}),o),O(e,P(56,4,(d,f)=>{const u=d*2*z,m=Et(d)*f*.85;return[i+l*m*Math.cos(u),.446+.018*Math.sin(u*3)*f,r+a*m*Math.sin(u)]}),n)}function Ho(e,{x:t,z:o,length:n,depth:i,angle:r,backrest:l},a){const s=(d,f,u)=>[t+d*Math.cos(r)-f*Math.sin(r),u,o+d*Math.sin(r)+f*Math.cos(r)],c=new Ze([[.58,.035],[.71,.09],[.78,.18],[1,.4],[.99,.54],[.93,.64],[.58,.667],[0,.671]].map(([d,f])=>new Z(d,f)));O(e,P(72,28,(d,f)=>{const{x:u,y:m}=c.getPoint(f),b=d*2*z,v=n*Math.cos(b)*u,k=(i*Math.sin(b)+.54*Math.cos(b)**2)*u;return s(v,k,m)}),a),l&&O(e,P(56,20,(d,f)=>{const u=Math.sin(z*d)**.72,m=2*z*f,b=(d*2-1)*n*.89,v=-i*(.2+.76*u)+.14*Math.cos(m)*u;return s(b,v,.62+.41*u+.33*Math.sin(m)*u)}),a)}function Jt(){let e=34535092;return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function $o(e){const t=Jt(),o=[],n=["#385934","#567144","#71865a","#3a644c","#496a41"].map(a=>new Qe(a)),i=(a,s,c,d,f,u,m,b,v)=>{const k=(t()-.5)*u,p=P(4,8,(y,x)=>{const R=2*y-1,E=Math.sin(z*x)**.84,U=R*u*E+k*x*x;return[a+Math.cos(d)*x*f-Math.sin(d)*U,s+m*Math.sin(x*z*.79)+b*x*x-.42*R*R*u*E,c+Math.sin(d)*x*f+Math.cos(d)*U]}),M=new Float32Array(3*p.attributes.position.count);for(let y=0;y<M.length;y+=3)v.toArray(M,y);p.setAttribute("color",new po(M,3)),o.push(p)};for(const a of tt)for(let s=0;s<7;s++){const c=s*2.39996,d=.72*Math.sqrt((s+.4)/7),f=a.x+a.w*d*Math.cos(c),u=a.z+a.d*d*Math.sin(c),m=.7+.48*t(),b=n[Math.floor(t()*n.length)];for(let v=0;v<7;v++){const k=c+v*z*.286+t()*.28,p=m*(.66+.48*t());if(s<4){i(f,.48,u,k,p,.2*m,(.65+t()*.67)*m,-.22*m,b);continue}i(f,.48,u,k,p,.028*m,.45*m,-.12*m,b);for(let M=1;M<=7;M++){const y=M/8;for(const x of[-1,1])i(f+Math.cos(k)*p*y,.48+m*(.45*Math.sin(y*z*.79)-.12*y*y),u+Math.sin(k)*p*y,k+x*.92,m*(.45-.33*y),m*.052,.07,-.085,b)}}}const r=so(o);for(const a of o)a.dispose();const l=xe("#ffffff");l.vertexColors=!0,l.vertexShader=ot.replace("void main() {","varying vec3 leafTint; void main() { leafTint=color;"),l.fragmentShader=l.fragmentShader.replace("varying vec3 point;","varying vec3 point; varying vec3 leafTint; varying vec2 texcoord;").replace("gl_FragColor=vec4(c,1.);",`
      float vein=1.-smoothstep(.016,.105,abs(texcoord.x-.5));
      float branch=1.-smoothstep(.035,.24,abs(fract(texcoord.y*11.-abs(texcoord.x-.5)*1.48)-.5));
      float gloss=pow(max(0.,dot(n,normalize(vec3(.28,.94,.19)))),14.);
      c=leafTint*(.54+.56*angle+.55*light+.13*vein+.047*branch);
      c+=vec3(.19,.26,.114)*gloss*light;
      gl_FragColor=vec4(c,1.);
    `),O(e,r,l)}function qo(e,t){const{x:o,z:n,w:i,d:r}=Yt,l=new Ze([[.82,.01],[.96,.12],[1,.27],[.97,.35],[.88,.35],[.84,.27]].map(([s,c])=>new Z(s,c))),a=(s,c,d)=>{const f=2*z*s,u=1+.065*Math.sin(f*2+.8);return[o+i*c*u*Math.cos(f),d,n+r*c*u*Math.sin(f)]};O(e,P(64,18,(s,c)=>{const{x:d,y:f}=l.getPoint(c);return a(s,d,f)}),t),O(e,P(64,10,(s,c)=>a(s,c*.875,.278)),new he({vertexShader:ot,side:fe,fragmentShader:`
      varying vec3 point;
      varying vec3 view;
      ${Kt}
      void main() {
        vec2 p=point.xz;
        float drift=noise(p*1.2);
        float ripple=sin(p.y*15.+p.x*7.+4.6*drift)*.005;
        float reflection=smoothstep(.35,.72,noise(vec2(p.x*.70,p.y*.31)+vec2(ripple,.02)));
        float sky=1.-smoothstep(.05,.64,abs(normalize(view).y));
        vec3 base=mix(vec3(.074,.124,.094),vec3(.31,.38,.29),reflection*.68+sky*.24);
        base+=vec3(.35,.28,.17)*sun(point)*reflection*.50;
        gl_FragColor=vec4(base+vec3(ripple),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}))}function Go(e){const t=Jt(),o=[[],[],[],[]];for(const r of tt)for(let l=0;l<r.count;l++){const a=2*z*(l*.6180339%1),s=.75*Math.sqrt((l+.45)/r.count),c=l%4,d=(c===0||c===2?1.62:.99)*(.73+.64*t());o[c].push([r.x+r.w*s*Math.cos(a),r.z+r.d*s*Math.sin(a),d,t()])}const n=new pe({color:"#aebcaa",side:fe,alphaTest:.43}),i=new co;for(const[r,l]of o.entries()){const a=new et(1,1,1,1),s=a.attributes.uv,c=r%2*.5,d=r<2?.5:0;for(let u=0;u<s.count;u++)s.setXY(u,c+.006+.488*s.getX(u),d+.006+.488*s.getY(u));const f=new lo(a,n,l.length*2);for(const[u,[m,b,v,k]]of l.entries()){const p=v*(r===2?1.23:1);i.position.set(m,.38+p*.48,b),i.scale.set(v*(r===1?1.38:1.08),p,1);const M=.34*(k-.5)+.36*(m/9);for(const[y,x]of[[0,M],[1,M+z*.53]])i.rotation.set(.12*(k-.5),x,.12*(k-.5)),i.updateMatrix(),f.setMatrixAt(2*u+y,i.matrix)}f.visible=!1,e.add(f)}return n}function Xo(e){const t=new Me;t.name="Reflection Chamber",e.add(t);const o=xe("#e1dcd0"),n=xe("#e4d8c2"),i=xe("#3d4231",{soil:!0});Uo(t),jo(t,o),O(t,P(52,62,(c,d)=>[ne(-32,32,c),-.011,ne(-169.8,-226,d)]),xe("#999485",{floor:!0}));const r=new pe({color:"#b4bfaa",side:fe});r.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      #ifdef USE_MAP
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.54,.46),.11);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.77,.70),.21*smoothstep(.29,.72,vMapUv.y));
      #endif
    `)},O(t,P(68,24,(c,d)=>{const f=ne(-1.66,1.66,c);return[31*Math.sin(f),ne(-7,26,d),-194.8-31*Math.cos(f)]}),r);for(const c of tt)Vo(t,c,o,i);for(const c of Xt)Ho(t,c,n);qo(t,o),$o(t);const l=Go(t);let a=!1;t.visible=!1;function s(c,d,f){if(t.visible=c<-126,!(!t.visible||a||!d)){a=!0;for(const[u,m]of[["/bio-pop/conservatory-woodland.jpg",r],["/bio-pop/conservatory-foliage.png",l]])d.load(Pe(u),b=>{b.colorSpace=Xe,b.anisotropy=4,m.map=b,m.needsUpdate=!0,m===l&&t.children.filter(v=>v.material===l).forEach(v=>{v.visible=!0}),f()})}}return{update:s}}const D=Math.PI,{lerp:ke}=X,te=e=>new Qe(e),ge=[[-7.2,1.02,8,"#ff4b7d",7,7,1.63],[10,1.5,5,"#006ff6",7,9,.87],[-4.5,13.5,-5,"#ff4da8",8,7,1.67],[12.5,13.7,-5,"#108af5",8,8,1.31],[-11,1.1,-23,"#ff36a3",7,9,1.43],[12,1,-28,"#0ac7ff",7,9,1.51],[-1,1.1,-39,"#ff52ac",7,8,1.15],[11,4.3,-40,"#912dff",6,7,.78],[-11,3.2,-44,"#b6a2ff",7,5,.51],[1,6.2,-62,"#d593ed",12,12,.8],[-9,1.4,-78,"#ff4c98",9,14,1.23],[10,1.5,-93,"#008ef5",10,16,1.3],[-10,1.8,-105,"#e14ae8",9,13,1.25],[2,8.9,-112,"#9952ff",12,14,1.12],[-10,1.8,-131,"#d441ff",10,15,1.29],[11,1.4,-145,"#16b9ff",9,14,1.13],[-8,1.6,-161,"#ec58f2",10,15,1.26]],vt=`
  varying vec3 worldPoint;
  varying vec3 viewNormal;
  varying vec3 worldNormal;
  varying vec3 viewRay;
  varying vec2 coord;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    worldPoint = (modelMatrix * vec4(position, 1.)).xyz;
    viewNormal = normalize(normalMatrix * normal);
    worldNormal = inverseTransformDirection(viewNormal, viewMatrix);
    viewRay = -mv.xyz;
    coord = uv;
    gl_Position = projectionMatrix * mv;
  }
`.replace("  varying vec3 worldPoint;",`#include <common>
  varying vec3 worldPoint;`),Yo=`
  uniform vec4 lampPlaces[${ge.length}];
  uniform vec4 lampSpreads[${ge.length}];
  uniform vec3 lampColors[${ge.length}];
  varying vec3 worldPoint;
  varying vec3 viewNormal;
  varying vec3 worldNormal;
  varying vec3 viewRay;
  varying vec2 coord;

  vec3 bouncedLight(bool floor) {
    vec3 bounced = vec3(0.);
    for (int i = 0; i < ${ge.length}; i++) {
      vec4 source = lampPlaces[i];
      vec4 spread = lampSpreads[i];
      vec3 offset = (worldPoint-source.xyz) / spread.xyz;
      if (floor) offset.z *= .83;
      bounced += lampColors[i] * exp(-dot(offset,offset)) * source.w;
    }
    return bounced;
  }

  float satinNoise(vec2 q) {
    vec2 cell = floor(q), f = fract(q);
    f = f * f * (3. - 2. * f);
    vec2 k = vec2(127.1,311.7);
    vec2 b = vec2(dot(cell,k),dot(cell+vec2(1.,0.),k));
    vec2 c = vec2(dot(cell+vec2(0.,1.),k),dot(cell+1.,k));
    vec2 first = fract(sin(b) * 43758.5453);
    vec2 second = fract(sin(c) * 43758.5453);
    return mix(mix(first.x,first.y,f.x),mix(second.x,second.y,f.x),f.y);
  }
`,Ko={lampPlaces:{value:ge.map(([e,t,o,,,,n])=>new Re(e,t,o,n))},lampSpreads:{value:ge.map(([,e,,,t,o])=>new Re(t,e>5?3.7:4.1,o,0))},lampColors:{value:ge.map(([,,,e])=>te(e))}};function Ve({floor:e=!1,stand:t=!1,crown:o=!1}={}){return new he({vertexShader:vt,side:fe,uniforms:Ko,defines:{GROUND:e?1:0,STAND:t?1:0,CROWN:o?1:0},fragmentShader:`
      ${Yo}
      void main() {
        vec3 p = worldPoint;
        vec3 n = normalize(worldNormal) * (gl_FrontFacing ? 1. : -1.);
        float cool = smoothstep(-6.,16.,p.x);
        float warm = 1. - smoothstep(-11.,3.,p.x);
        float lightness = .76 + .24 * abs(n.y);
        vec3 c = mix(vec3(.105,.028,.238), vec3(.043,.073,.31), cool);
        vec3 bounced = bouncedLight(GROUND == 1);
        float ceiling = smoothstep(4.,10.,p.y);
        #if GROUND == 1
          vec2 floorUV = p.xz;
          float mineral = .62*satinNoise(floorUV*.37) + .38*satinNoise(floorUV*1.42);
          float footprint = length(fwidth(floorUV));
          float grain = (satinNoise(floorUV*23.)-.5)*(1.-smoothstep(.023,.077,footprint));
          float panel = fract((p.z+2.)/8.4);
          float joint = min(panel,1.-panel)*8.4;
          float jointWidth = .026 + .52*fwidth(p.z);
          float seam = 1.-smoothstep(.015,jointWidth,joint);
          c = mix(vec3(.078,.018,.128),vec3(.017,.036,.137),cool);
          c *= .83 + .30*mineral + .07*grain;
          c += (.29 + .08*mineral)*bounced;
          c *= 1.-.12*seam;
        #else
          c *= lightness;
          c += (.44 + .07 * ceiling)*bounced;
          c += .045 * vec3(.74,.12,.54) * warm;
          c *= .982 + .039*satinNoise(p.xz*7.5+p.y*.3);
          #if CROWN == 1
            float fold = coord.y - .25;
            float spill = exp(-pow((fold-.09)/.215,2.)) * smoothstep(2.,9.,p.y);
            float rim = exp(-pow(fold/.16,2.)) * smoothstep(3.5,11.,p.y);
            vec3 gel = mix(vec3(1.,.065,.38),vec3(.009,.265,1.04),smoothstep(2.,12.5,p.x));
            c += gel * (.57*spill+.29*rim);
          #endif
          #if STAND == 1
            c = c*.94 + vec3(.068,.041,.123);
            c *= mix(.71,1.13,smoothstep(.05,1.05,p.y));
            c += vec3(.10,.047,.17) * max(0., n.y);
          #endif
        #endif
        gl_FragColor = vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function de(e,t){const o=new ho;let n=new Z(...e);for(const[i,r,l]of t){const a=new Z(...l);o.add(new fo(n,new Z(...i),new Z(...r),a)),n=a}return o}function bt({ink:e,middle:t,edge:o,opacity:n=1,twist:i=0,pool:r=0,blueDepth:l=0}){return new he({vertexShader:vt,side:fe,transparent:n<1,depthWrite:n===1,uniforms:{ink:{value:te(e)},middle:{value:te(t)},edge:{value:te(o)},opacity:{value:n},twist:{value:i},pool:{value:r},blueDepth:{value:l}},fragmentShader:`
      varying vec3 viewNormal;
      varying vec3 viewRay;
      varying vec3 worldPoint;
      varying vec2 coord;
      uniform vec3 ink;
      uniform vec3 middle;
      uniform vec3 edge;
      uniform float opacity;
      uniform float twist;
      uniform float pool;
      uniform float blueDepth;
      void main() {
        float incidence = abs(dot(normalize(viewNormal),normalize(viewRay)));
        float rim = pow(1. - incidence, 2.3);
        float root = exp(-max(0.,worldPoint.y)*.87);
        float r = coord.y;
        float arc = .5 + .5 * cos(6.28318 * (coord.x - .22) + twist);
        float tint = .33 + r*(.68*arc-.27);
        float cobalt = smoothstep(.14,.89,r) * smoothstep(.12,.88,arc);
        tint = mix(tint,.26+.53*cobalt,blueDepth);
        vec3 c = mix(ink,middle,tint);
        c = mix(c,edge,.18*rim + .21*root);
        float lip = smoothstep(.91,1.,r) * (.38+.62*arc);
        float hotspot = exp(-pow((worldPoint.x+6.2)/4.2,2.));
        float flare = root*mix(.63+.37*arc,.31+1.06*hotspot,pool);
        c = c * (.72 + .49*incidence + .27*arc*r)
          + edge*(.27*rim+mix(1.05,.63,blueDepth)*flare+.22*lip);
        float alpha = opacity == 1. ? 1. : opacity*(.27 + .34*rim + .28*lip + .23*root + .15*arc);
        c += edge*(1.-opacity)*(.18+.42*lip+.21*rim);
        gl_FragColor = vec4(c,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}const Jo={coral:de([-.91,.03],[[[-1.24,.26],[-1.22,.98],[-.77,1.09]],[[-.38,1.23],[.61,.88],[.87,.53]],[[1.13,.24],[1.15,.1],[1,.04]],[[.67,-.018],[-.62,-.015],[-.91,.03]]]),crest:de([-.93,.03],[[[-1.07,.15],[-.72,.64],[-.39,.87]],[[-.05,1.13],[.47,1.02],[.71,.77]],[[1.01,.43],[1.08,.14],[.82,.055]],[[.54,.01],[-.7,-.03],[-.93,.03]]]),cyan:de([-.87,.14],[[[-1.15,.4],[-1.05,.84],[-.69,1.03]],[[-.23,1.33],[.39,1.11],[.71,.78]],[[1.05,.45],[1.21,.15],[.87,.045]],[[.55,-.04],[-.48,-.034],[-.87,.14]]]),sail:de([-.97,.065],[[[-.86,.19],[-.72,.49],[-.41,.73]],[[-.1,1.03],[.24,1.12],[.49,.94]],[[.81,.75],[1.11,.24],[.89,.09]],[[.68,-.07],[-.64,-.014],[-.97,.065]]]),curl:de([-.86,.045],[[[-1.01,.16],[-.87,.63],[-.6,.87]],[[-.43,1.04],[-.12,1.09],[.13,.94]],[[.45,.73],[.55,.36],[.95,.22]],[[1.32,.1],[.75,-.055],[-.86,.045]]])};function j(e,t){const{x:o,y:n,z:i,width:r,height:l,depth:a,rotation:s=0,shape:c="coral",order:d=0,fold:f=0}=t,m=Jo[c].getSpacedPoints(96),b=P(96,32,(k,p)=>{const M=m[Math.round(k*96)],y=Math.cos(p*D*.5),x=f*p*p*Math.sin(2*D*k+.8);return[(ke(-.11,M.x,p)+.085*x)*r,ke(.46,M.y,p)*l+.035,a*(y+p*(.2*M.x+.08*M.y)+x*.68)]}),v=O(e,b,bt(t));return v.position.set(o,n,i),v.rotation.y=s,v.renderOrder=d,v}const He={ink:"#af1dbd",middle:"#ff419b",edge:"#ffb8b1",twist:-1.23},Ee={ink:"#5836ef",middle:"#ff38ca",edge:"#ffc3e2",twist:1.53},Le={ink:"#1545c4",middle:"#008ce9",edge:"#21e9ff",twist:1.1,blueDepth:1},Qt={ink:"#0460ce",middle:"#10beff",edge:"#56f2ff",twist:.3,blueDepth:1},pt={ink:"#7034e9",middle:"#b25ffa",edge:"#f4acff"};function $e(e,t,{z:o,size:n,style:i}){const r=i==="entrance",a=r?de([-2.9,0],[[[-5.8,1.58],[-8.55,3.9],[-8.45,6.35]],[[-8.31,10.95],[-5.4,13.2],[-.85,13.75]],[[4.75,14.42],[11.68,14.18],[14.47,11.82]],[[17.81,8.88],[16.41,2.18],[13.25,0]]]):i==="atrium"?de([-1.55,0],[[[-4.77,1.44],[-6.12,4.23],[-5.61,6.3]],[[-5.1,8.37],[-2.96,9.72],[-.06,10.94]],[[2.84,12.16],[6.21,14.07],[8.78,13.12]],[[11.35,12.17],[13.56,9.66],[13.74,7.1]],[[13.92,4.54],[11.57,1.68],[11.74,0]]]):de([-1.55,0],[[[-5.3,1.65],[-6.63,5.12],[-4.72,7.3]],[[-2.62,9.7],[2.19,9.87],[4.35,11.63]],[[6.51,13.39],[11.06,13.47],[12.55,10.55]],[[14.04,7.63],[10.64,1.95],[11.74,0]]]),s=144,c=Array.from({length:s+1},(d,f)=>a.getPoint(f/s));O(e,P(s,64,(d,f)=>{const u=c[Math.round(d*s)],m=Math.atan2(u.y,u.x-3),b=Math.min(38/Math.max(.001,Math.abs(Math.cos(m))),23/Math.max(.001,Math.sin(m)))/n,v=3+b*Math.cos(m),k=b*Math.sin(m),p=Math.sin(D*d),M=(r?2.3:2.92)*Math.cos(D*d)-1.18*p,y=(f-.25)/.75;if(y<0){const E=-y*3,U=.14*E*E;return[n*(u.x+(u.x-3)*U),n*u.y*(1+U),o+n*(M-E*(1.46+1.57*E))]}const x=Math.pow(Math.sin(D*y*.5),1.66),R=(3.56+2.46*p)*Math.sin(y*1.56);return[n*ke(u.x,v,x),n*ke(u.y,k,x),o+n*(M+R)]}),t)}function Qo(e,t){O(e,P(114,88,(o,n)=>{const i=ke(32,-172,n),r=D*o,l=Math.cos(r),a=30.6+1.55*Math.sin(i*.13+.38),s=-Math.sign(l)*Math.pow(Math.abs(l),.58)*a+.96*Math.sin(i*.086-.1),c=Math.pow(Math.sin(r),.56),d=4.7*Math.sin(i*.085+.53)+1.22,f=Math.exp(-Math.pow((s-d)/6.55,2)),u=c*(19.9+1.05*Math.sin(i*.13)-2.1*f);return[s,u,i]}),t)}function wt(e,t,o,n){const{x:i,z:r,radius:l,depth:a,hue:s,rotation:c=0,texture:d}=t,f=new Me;f.position.set(i,0,r),f.scale.z=a/l,f.rotation.y=c,e.add(f);const u=.83,m=[[0,.015],[.76,.015],[.82,.05],[.87,.15],[.91,.37],[.97,.57],[1,.72],[.999,.79],[.974,.83],[.94,.85],[.885,.845],[.863,.824]].map(([y,x])=>new Z(l*y,x)),b=new Ze(m);O(f,new uo(b.getPoints(60),96),n);const v=bt({ink:s,middle:s,edge:"#f9bbff"}),k=O(f,new mo(l*.827,l*.905,96),v);k.rotation.x=-D/2,k.position.y=u;const p=O(f,new Ot(l*.827,96),new pe({color:te(s).multiplyScalar(.38)}));if(p.rotation.x=-D/2,p.position.y=u-.015,!o[d])return;const M=O(f,new Ot(l*.77,96),new pe({map:o[d],color:"#cebfe8"}));M.rotation.x=-D/2,M.position.y=u-.007}function Zo(e,t){const o=Ve({floor:!0}),n=`
    uniform mat4 textureMatrix;
    varying vec4 mirrorUV;
    ${o.vertexShader.replace("coord = uv;","coord = uv; mirrorUV = textureMatrix * vec4(position,1.);")}
  `,i=`
    uniform sampler2D tDiffuse;
    uniform vec4 bases[${t.length}];
    uniform vec2 heading[${t.length}];
    varying vec4 mirrorUV;
    ${o.fragmentShader.replace("gl_FragColor = vec4(c,1.);",`
      vec2 uv = mirrorUV.xy / mirrorUV.w;
      float polish = .014+.017*mineral;
      float depth = smoothstep(.10,.63,uv.y);
      vec2 spread = vec2(.36, .58+.87*depth)*polish;
      float lod = 1.85+1.60*mineral;
      vec3 reflected = .38 * textureLod(tDiffuse,uv,lod).rgb;
      reflected += .22 * textureLod(tDiffuse,uv+vec2(0.,spread.y),lod+.6).rgb;
      reflected += .22 * textureLod(tDiffuse,uv-vec2(0.,spread.y),lod+.6).rgb;
      reflected += .09 * textureLod(tDiffuse,uv+spread, lod+1.4).rgb;
      reflected += .09 * textureLod(tDiffuse,uv-spread, lod+1.4).rgb;
      float shadow = 0.;
      for (int i=0;i<${t.length};i++) {
        vec2 v = floorUV-bases[i].xy;
        vec2 axis = heading[i];
        vec2 local = vec2(dot(v,vec2(axis.x,-axis.y)),dot(v,axis.yx))/bases[i].zw;
        float margin = max(length(local)-.66,0.);
        shadow = max(shadow,exp(-19.*margin*margin));
      }
      float glancing = pow(1.-abs(dot(normalize(viewNormal),normalize(viewRay))),2.);
      float reflectance = (.085+.33*glancing)*(1.-.25*seam)*(1.-.53*shadow);
      c = mix(c*(1.-.37*shadow),reflected,reflectance);
      gl_FragColor = vec4(c,1.);
    `)}
  `,r=new go(new et(67,207),{textureWidth:768,textureHeight:432,multisample:0,clipBias:.002,shader:{uniforms:{...o.uniforms,bases:{value:t.map(({x:a,z:s,radius:c,depth:d})=>new Re(a,s,c,d))},heading:{value:t.map(({rotation:a=0})=>new Z(Math.cos(a),Math.sin(a)))},color:{value:te("#fff")},tDiffuse:{value:null},textureMatrix:{value:new vo}},vertexShader:n,fragmentShader:i}});r.material.defines=o.defines,r.rotation.x=-D*.5,r.position.set(0,-.018,-70);const l=r.getRenderTarget().texture;return l.generateMipmaps=!0,l.minFilter=bo,e.add(r),r}function Je(e,t,o){const n=new wo,i=e/2,r=t/2;n.moveTo(-i+o,-r),n.lineTo(i-o,-r),n.quadraticCurveTo(i,-r,i,-r+o),n.lineTo(i,r-o),n.quadraticCurveTo(i,r,i-o,r),n.lineTo(-i+o,r),n.quadraticCurveTo(-i,r,-i,r-o),n.lineTo(-i,-r+o),n.quadraticCurveTo(-i,-r,-i+o,-r);const l=new yo(n,12),a=l.getAttribute("position"),s=l.getAttribute("uv");for(let c=0;c<s.count;c++)s.setXY(c,a.getX(c)/e+.5,a.getY(c)/t+.5);return l}const Zt={biopigment:{base:"#79516c",wash:"#a33350",glow:"#d89aaf",contrast:"#287a76",rim:"#a38b6d",mat:"#282127"},biomaterial:{base:"#735950",wash:"#a24d48",glow:"#d3ba8d",contrast:"#55745b",rim:"#c49a49",mat:"#48382e"},biotextile:{base:"#546158",wash:"#739da3",glow:"#eee7d8",contrast:"#b76c49",rim:"#a8b49b",mat:"#333d36"}};function en(e,t,o){const n=No(t),{side:i,center:r,mouth:l,end:a,exhibit:s,imageHeight:c}=n,d=i>0,f=t.collection==="future"&&Zt[t.category],u=new he({vertexShader:vt,side:fe,uniforms:{base:{value:te(f?.base||(d?"#313992":"#52247f"))},wash:{value:te(f?.wash||(d?"#3085ff":"#e940b2"))},glow:{value:te(f?.glow||(d?"#52dcff":"#ff94c5"))},contrast:{value:te(f?.contrast||(d?"#f76ebc":"#6865ff"))}},fragmentShader:`
      varying vec2 coord;
      varying vec3 viewNormal;
      varying vec3 worldPoint;
      uniform vec3 base,wash,glow,contrast;
      float pool(vec2 p,vec2 center,vec2 width) {
        vec2 gap=(p-center)/width;
        return exp(-dot(gap,gap));
      }
      void main() {
        vec2 p=coord;
        float slope=abs(normalize(viewNormal).y);
        float seam=.33+.15*sin(p.y*6.8+.4);
        float spill=pool(p,vec2(seam,.49),vec2(.135,.37));
        float throat=pool(p,vec2(.68,.08),vec2(.34,.19));
        float baseLight=pool(p,vec2(.91,.47),vec2(.13,.28));
        float farWash=pool(p,vec2(.64,.80),vec2(.33,.24));
        float floorJoin=1.-exp(-max(0.,worldPoint.y)*1.12);
        vec3 shade=base*(.47+.32*slope+.21*floorJoin);
        shade+=wash*(.55*throat+.54*farWash)+glow*(.59*spill+.55*baseLight);
        shade+=contrast*(.57*pool(p,vec2(.15,.77),vec2(.25,.34))+.19*throat);
        gl_FragColor=vec4(shade,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});function m(R,E,U=0){const N=D*R,ie=Math.sin(N),ae=Math.max(0,Math.cos(E*D/2)),g=Math.sin(E*D),S=(3.26+4.55*g**1.45)*ae**.68-U,W=(5.35+4.35*g**1.12)*ae**.61-U,q=1.1*Math.sin(E*5.2)*g,Y=ke(l,a,Math.sin(E*D/2))+.63*g*Math.cos(N*1.5);return[i*Y,-.023+W*ie**.76,r+q+S*Math.cos(N)]}O(e,P(76,56,m),u);const b=f?{ink:f.base,middle:f.wash,edge:f.glow,twist:.71}:{...d?Le:Ee,edge:d?"#a1f4ff":"#ffc4e3"};for(const R of[0,1]){const E=bt({...b,opacity:.63-R*.15}),U=O(e,P(56,24,(N,ie)=>{const ae=Math.sin(D*N)**.83,g=.055+N*.76+R*.043,S=.3+.16*N+.055*Math.sin(N*D*1.65)+R*.095;return m(g,S+(ie-.5)*.28*ae,.33+.18*ae+R*.18)}),E);U.renderOrder=10+R}if(t.readingRoom)return{layout:n};const v={x:i*s,z:r,radius:2.74,depth:1.16,hue:f?.glow||(d?"#75dcff":"#ffa0e4"),rotation:-i*D/2};wt(e,v,[],o);const k=new Me;k.position.set(i*s,c,r),k.rotation.y=-i*D/2,e.add(k),O(k,new Ht(.12,.29,1.58,32),o).position.set(0,-1.5,-.18);const M=new Me;k.add(M);const y=new Me;M.add(y),O(y,Je(5.44,3.68,.28),new pe({color:f?.rim||(d?"#7cbddf":"#da93c7")})),O(y,Je(5.31,3.55,.24),new pe({color:f?.mat||(d?"#233258":"#36214e")})).position.z=.034;const x=O(M,new et(1,1),new pe({color:"#ffffff",transparent:!0}));return x.position.z=.061,x.visible=!1,{layout:n,image:x,mount:M,surround:y,stand:v}}function tn(e,t,o,n){$e(e,t,{z:-114.2,size:1,style:"atrium"});const i=[],r=[],l=new Map,a=C.filter(s=>s.category);for(const s of a){const c=s.side,d=s.z-8,f=s.collection==="future",u=f&&Zt[s.category],m=u?{ink:u.base,middle:u.wash,edge:u.glow}:c<0?He:Le,b=u?{ink:u.base,middle:u.contrast,edge:u.glow}:c<0?Ee:Qt;j(e,{...m,x:c*13.5,y:-.12,z:d-3,width:8.6,height:8.2,depth:2.8,rotation:-c*.27,shape:f?"curl":"cyan",fold:.54}),j(e,{...b,x:c*13,y:.04,z:d-1,width:6.8,height:6.2,depth:1.4,rotation:-c*.23,shape:"sail",fold:.7,opacity:.67,order:12}),j(e,{...b,x:-c*16.2,y:-.06,z:d-5,width:7.8,height:6.6,depth:2.1,rotation:c*.23,shape:"crest",fold:.31});const v=new Me;v.position.set(c*6.4,3.36,d-.45),v.rotation.y=-c*.22,e.add(v);const k=(U,N=null)=>new pe({color:U,map:N,transparent:!0,depthWrite:!1}),p=O(v,new Ht(.12,.29,1.87,24),k(u?.rim||(c<0?"#956ab9":"#628cb9")));p.position.set(0,-1.91,-.13);const M=O(v,Je(4.05,2.96,.22),k(u?.rim||(c<0?"#c08ccd":"#9bc8ee"))),y=O(v,Je(3.92,2.83,.16),k(u?.mat||"#281b47"));y.position.z=.022;const x=O(v,new et(1,1),k("#ffffff",n[s.id]||null));x.scale.set(3.7,2.61,1),x.position.z=.041,p.renderOrder=17,M.renderOrder=18,y.renderOrder=19,x.renderOrder=20,r.push({id:s.id,mount:v,print:x,rim:M,mat:y,materials:[p.material,M.material,y.material,x.material]});const R={x:c*6.4,z:d-.62,radius:2.4,depth:1.12,hue:u?.glow||(c<0?"#e391dc":"#70d5ff")};i.push(R),wt(e,R,[],o);const E=en(e,s,o);l.set(s.id,E),E.stand&&i.push(E.stand)}return{supports:i,frames:r,alcoves:l}}function on(e,{artwork:t=[],prints:o={}}={}){const n=Ve(),i=Ve({crown:!0}),r=[{x:-8.6,z:-20.7,radius:6.3,depth:2.25,hue:"#ff77d7",texture:0,rotation:-.13},{x:8.25,z:-25.2,radius:2.22,depth:1.11,hue:"#5bcaff",texture:2},{x:4.35,z:-36.6,radius:2.1,depth:1,hue:"#e595fa",texture:1}],l=Ve({stand:!0});Qo(e,n),$e(e,i,{z:-7,size:1,style:"entrance"}),$e(e,i,{z:-33,size:1.04,style:"atrium"}),j(e,{...He,x:-13.4,y:-.38,z:7.6,width:10.25,height:14.4,depth:5.15,rotation:-.21,pool:1,fold:.35}),j(e,{...Le,edge:"#40dcff",x:15.4,y:-.37,z:9.8,width:8.1,height:5.8,depth:1.4,rotation:.31,shape:"sail",fold:.35}),j(e,{...He,x:-9.54,y:-.065,z:-26,width:6.8,height:8.56,depth:2.65,rotation:.29,twist:2.2,fold:.37}),j(e,{...Ee,x:-9.13,y:.035,z:-23.65,width:6.13,height:6.65,depth:2.48,rotation:.26,shape:"sail",opacity:.72,order:12,ink:"#4c32fa",middle:"#fb3cd4",edge:"#b7daff",fold:.77}),j(e,{...Ee,x:-10.3,y:.075,z:-22.45,width:4.94,height:4.28,depth:2.05,rotation:.16,shape:"curl",opacity:.49,order:13,edge:"#cfc1ff",fold:.56}),j(e,{...Le,x:14.3,y:-.12,z:-27,width:7.15,height:8.15,depth:2.55,rotation:-.38,shape:"cyan",fold:.52}),j(e,{...Qt,x:14.49,y:.025,z:-24.95,width:5.55,height:5.34,depth:2.31,rotation:-.37,shape:"curl",opacity:.78,order:12,fold:.83}),j(e,{...Le,x:15.82,y:.06,z:-24.1,width:3.75,height:3.73,depth:1.72,rotation:-.29,shape:"sail",opacity:.59,order:13,fold:.44}),j(e,{...pt,x:-12.3,y:-.03,z:-36.8,width:6.25,height:7.4,depth:2.5,rotation:.32,shape:"crest"}),j(e,{...pt,x:-11.15,y:.02,z:-34.85,width:4.9,height:5.05,depth:1.9,rotation:.3,shape:"cyan",opacity:.69,order:12,edge:"#a4e2ff",fold:.58}),j(e,{...He,x:3.75,y:-.02,z:-40.4,width:5,height:5.6,depth:1.6,rotation:.23}),j(e,{...Ee,x:4.5,y:.14,z:-38.4,width:3.15,height:4.3,depth:1.55,rotation:-.26,shape:"sail",opacity:.72,order:11,edge:"#bce6ff",fold:.74}),j(e,{...pt,x:19,y:-.12,z:-43,width:7.4,height:8.5,depth:2.1,rotation:-.25});for(const f of r)wt(e,f,t,l);$e(e,n,{z:-47,size:.72,style:"collection"});const{supports:a,frames:s,alcoves:c}=tn(e,i,l,o),d=Xo(e);return{reflection:Zo(e,[...r,...a]),frames:s,alcoves:c,chamber:d}}const Lt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function nn(e){if(!e.extensions.has("EXT_color_buffer_float"))return{resize(){},render:(c,d)=>e.render(c,d)};const t=new St(1,1,{type:It,samples:2}),o=new St(1,1,{type:It,depthBuffer:!1}),n=new $t,i=new xo,r=new Vt;r.setAttribute("position",new Ge([-1,-1,0,3,-1,0,-1,3,0],3)),r.setAttribute("uv",new Ge([0,0,2,0,0,2],2));const l=new he({vertexShader:Lt,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{source:{value:t.texture},texel:{value:new Z}},fragmentShader:`
      uniform sampler2D source;
      uniform vec2 texel;
      varying vec2 vUv;
      vec3 highlight(vec2 uv) {
        vec3 c = texture2D(source, uv).rgb;
        float peak = max(max(c.r, c.g), c.b);
        return c * smoothstep(.66, 1.45, peak);
      }
      void main() {
        vec3 c = highlight(vUv) * .20;
        for (int i = 0; i < 8; i++) {
          float angle = 6.283185 * float(i) / 8.;
          vec2 d = vec2(cos(angle), sin(angle));
          c += highlight(vUv + d * texel * 2.) * .065;
          c += highlight(vUv + d * texel * 4.) * .035;
        }
        gl_FragColor = vec4(c, 1.);
      }
    `}),a=new he({vertexShader:Lt,depthTest:!1,depthWrite:!1,uniforms:{source:{value:t.texture},glow:{value:o.texture},daylight:{value:0}},fragmentShader:`
      uniform sampler2D source, glow;
      uniform float daylight;
      varying vec2 vUv;
      void main() {
        vec3 c = texture2D(source, vUv).rgb;
        c += texture2D(glow, vUv).rgb * mix(.23,.055,daylight);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        float luminance = dot(gl_FragColor.rgb, vec3(.2126,.7152,.0722));
        gl_FragColor.rgb = clamp(mix(vec3(luminance),gl_FragColor.rgb,mix(1.22,1.,daylight)),0.,1.);
        #include <colorspace_fragment>
      }
    `}),s=new jt(r,l);return s.frustumCulled=!1,n.add(s),{resize(c,d){t.setSize(c,d);const f=Math.max(1,Math.round(c/5)),u=Math.max(1,Math.round(d/5));o.setSize(f,u),l.uniforms.texel.value.set(1/f,1/u)},render(c,d,f){const u=e.getRenderTarget();a.uniforms.daylight.value=f,e.setRenderTarget(t),e.render(c,d),s.material=l,e.setRenderTarget(o),e.render(n,i),s.material=a,e.setRenderTarget(u),e.render(n,i)}}}const ye=(e,t,o)=>Math.max(t,Math.min(o,e)),an=1.8,Rt=2.75,_e=.15,yt=C.length-1;function ce(e){const t=C.findIndex((n,i)=>i===yt||n.at>e),o=C[t-1].at;return t-1+(e-o)/(C[t].at-o)}function ht(e){const t=Math.min(Math.floor(e),yt-1),o=C[t].at;return o+(e-t)*(C[t+1].at-o)}class rn{position=0;target=0;velocity=0;travel=null;get auto(){return this.travel!==null}get moving(){return this.auto||Math.abs(ce(this.target)-ce(this.position))>.02}go(t,o=an){this.target=ye(t,0,1),this.velocity=0;const n=ce(this.position),i=ce(this.target);this.travel={from:n,to:i,elapsed:0,seconds:Math.max(.38,Math.abs(i-n)*o)}}pause(){this.travel=null,this.target=this.position,this.velocity=0}scrub(t){const o=ce(this.position);let n=ce(this.target);(this.auto||t*(n-o)<0)&&(n=o,this.velocity=0),this.travel=null;const i=ye(t/525,-_e,_e);this.target=ht(ye(n+i,Math.max(0,o-_e),Math.min(yt,o+_e)))}tick(t,o=!1){const n=ye(t,0,.08),i=ce(this.position),r=ce(this.target)-i;if(o||Math.abs(r)<2e-4){this.position=this.target,this.pause();return}if(this.travel){const s=this.travel;s.elapsed+=n;const c=Math.min(1,s.elapsed/s.seconds),d=c*c*(3-2*c);this.position=ht(s.from+(s.to-s.from)*d),c===1&&(this.position=this.target,this.pause());return}const l=ye(r*12,-1/Rt,1/Rt);this.velocity+=(l-this.velocity)*(1-Math.exp(-14*n));const a=Math.min(Math.abs(this.velocity*n),Math.abs(r));this.position=ht(i+Math.sign(r)*a)}}const sn=[{t:0,position:[0,2.57,24],look:[0,5.95,-16]},{t:.15,position:[1.2,2.55,14.4],look:[2,4.56,-18]},{t:.27,position:[3.05,2.53,4.3],look:[3.2,4.42,-26]},{t:.38,position:[3.65,2.48,-4.2],look:[2.5,5.1,-28]},{t:.49,position:[2.3,2.47,-8.1],look:[.9,5.14,-33]},{t:.58,position:[.85,2.48,-13],look:[.4,5.6,-44]},{t:.68,position:[-.55,2.49,-21],look:[2.4,4.63,-46]},{t:.76,position:[1.5,2.48,-30],look:[4,4.41,-52]},{t:.83,position:[-3.2,2.47,-37.5],look:[.75,3.76,-61]},{t:.91,position:[-1.1,2.48,-44.8],look:[.9,3.2,-64]},{t:.96,position:[1.5,2.49,-51.3],look:[1,2.96,-66]},{t:1,position:[1.25,2.51,-55],look:[1,2.8,-64]}],cn=C.filter(e=>e.z!==void 0).map((e,t)=>{const o=[.65,-.2,1.3,1.95,.45,-.3,1.1][t],n=t%2===0?-.9:1.6;return{t:e.at,position:[o,2.5,e.z],look:[n,4.1,e.z-21]}}),Q=[...sn.map(e=>({...e,t:e.t*Ye})),...cn,{t:.982,position:[-.15,2.45,-171],look:[-.65,3.9,-195]},{t:.993,position:[-.95,2.24,-183.5],look:[.28,3.4,-209]},{t:1,position:[-1.34,1.67,-189],look:[1.16,2.4,-214]}];function Pt(e,t,o){const n=Q[e],i=Q[e+1],r=Q[Math.max(0,e-1)],l=Q[Math.min(Q.length-1,e+2)],a=t*t,s=a*t,c=i.t-n.t;return n[o].map((d,f)=>{const u=i[o][f],m=(u-r[o][f])/(i.t-r.t),b=(l[o][f]-d)/(l.t-n.t);return(2*s-3*a+1)*d+(s-2*a+t)*c*m+(-2*s+3*a)*u+(s-a)*c*b})}function ln(e){e=ye(e,0,1);const t=Math.min(Q.length-2,Q.findIndex((n,i)=>i===Q.length-1||n.t>e)-1),o=(e-Q[t].t)/(Q[t+1].t-Q[t].t);return{position:Pt(t,o,"position"),look:Pt(t,o,"look")}}const eo="What if the materials of the future were not manufactured, but grown?",mt={"known-biopigment":{label:"THE KNOWN COLLECTION",heading:"BIOPIGMENTS & BIO-COLOUR",paragraphs:["Biopigments are colour-producing compounds synthesised by living organisms or obtained from biological sources. They can be produced by bacteria, fungi, microalgae, plants and animals. In this collection, our primary focus is on pigments produced by microorganisms and their potential as alternatives to synthetic colourants.","Unlike conventional synthetic dyes, microbial pigments can be produced through controlled cultivation and fermentation. Their production may use renewable feedstocks, and some have additional biological functions, such as antioxidant activity, UV protection or antimicrobial activity."],art:[{src:"/exhibits/introductions/known-biopigment.jpg",alt:"A collection of violet, red, blue and golden pigment studies arranged with glassware and swatches"}]},"known-biomaterial":{label:"THE KNOWN COLLECTION",heading:"BIOMATERIALS & BIOCOMPOSITES",paragraphs:["Biomaterials are materials derived from biological sources, produced through biological processes, or designed to interact with biological systems. They may be composed of naturally occurring polymers, proteins, polysaccharides, microbial products, cells or combinations of biological and non-biological components.","This collection focuses on materials that can be grown, extracted, assembled or biofabricated using living systems and biological building blocks.","A biocomposite combines two or more components, often a biological matrix and a reinforcing phase to create a material with properties that its individual components may not possess."],art:[{src:"/exhibits/introductions/known-biomaterial.jpg",alt:"A worktable of biological materials, including translucent membranes, fibrous samples and porous composites"}]},"known-biotextile":{label:"THE KNOWN COLLECTION",heading:"BIOTEXTILES & BIOFASHION",paragraphs:["Textiles have long been shaped by the materials we extract from nature. This section explores the intersection of biology, material science and fashion, bringing together textiles produced by microorganisms, fungal networks, marine organisms and bioengineered proteins. From bacterial cellulose and mycelium-based leather to recombinant silk, this collection examines how living systems are reshaping the way we think about fabric, function and form. Moving between experimentally demonstrated materials and emerging design possibilities, it imagines a future in which fashion is not simply manufactured, but grown, cultivated and reimagined through biology."],art:[{src:"/exhibits/reference/bio-tex-003.jpg",alt:"A garment study showing uses of recombinant spider silk"},{src:"/exhibits/reference/bio-tex-004.jpg",alt:"A garment study exploring alginate-based textile fibres"}]},"future-biopigment":{label:"THE 2086 COLLECTION · BIOPIGMENTS & BIO-COLOUR",heading:"NECROCHROME — The Final Bloom",paragraphs:[],art:[Co]},"future-biomaterial":{label:"THE 2086 COLLECTION · BIOMATERIALS & BIOCOMPOSITES",heading:"MEERAS — میراث",paragraphs:[],art:[ko]},"future-biotextile":{label:"THE 2086 COLLECTION · BIOTEXTILES & BIOFASHION",heading:"TERRAFORM — The Climate We Wear",paragraphs:[],art:[Mo]}},dn={"BIO-001":{title:"BIO-001 · Violacein",description:"Colour: Deep violet/purple"},"BIO-002":{title:"BIO-002 · Prodigiosin",description:"Colour: Red to crimson"},"BIO-003":{title:"BIO-003 · Indigoidine",description:"Colour: Blue"},"BIO-004":{title:"BIO-004 · Microbial carotenoids",description:"Colour: Yellow, orange and red"},"BIO-005":{title:"BIO-005 · Microbial melanin",description:"Colour: Brown to black"},"BIO-006":{title:"BIO-006 · Phycocyanin",description:"Colour: Brilliant blue"},"BIO-007":{title:"BIO-007 · Fungal polyketide pigments",description:"Colour: Yellow, orange and red"},"BIO-MAT-001":{title:"BIO-MAT-001 · Bacterial cellulose",description:"Material class: Polysaccharide"},"BIO-MAT-002":{title:"BIO-MAT-002 · Mycelium-based composites",description:"Material class: Fungal biocomposite"},"BIO-MAT-003":{title:"BIO-MAT-003 · Alginate",description:"Material class: Anionic polysaccharide"},"BIO-MAT-004":{title:"BIO-MAT-004 · Chitosan",description:"Material class: Amino polysaccharide"},"BIO-MAT-005":{title:"BIO-MAT-005 · Collagen biomaterials",description:"Material class: Fibrous structural protein"},"BIO-MAT-006":{title:"BIO-MAT-006 · Silk fibroin",description:"Material class: Fibrous structural protein"},"BIO-MAT-007":{title:"BIO-MAT-007 · Starch-based bioplastics",description:"Material class: Plant polysaccharide-based material"},"BIO-MAT-008":{title:"BIO-MAT-008 · Bacterial cellulose–chitosan composites",description:"Composition: Bacterial cellulose + chitosan."},"BIO-MAT-009":{title:"BIO-MAT-009 · Keratin biomaterials",description:"Biological sources: Wool, feathers, hair and other keratin-rich tissues."},"BIO-TEX-001":{title:"BIO-TEX-001 · Bacterial Cellulose",description:"Experimentally demonstrated"},"BIO-TEX-002":{title:"BIO-TEX-002 · Mycelium-Based Leather",description:"Experimental and commercial development"},"BIO-TEX-003":{title:"BIO-TEX-003 · Recombinant Spider Silk",description:"Advanced research and commercial development"},"BIO-TEX-004":{title:"BIO-TEX-004 · Alginate-Based Textile Fibres",description:"Established specialised fibre technology"},"BIO-TEX-005":{title:"BIO-TEX-005 · Chitosan-Functionalised Textiles",description:"Research and textile finishing applications"}},pn=zo.list(),to=new Map(To.map(e=>[e.id,e])),B=e=>document.getElementById(e),hn={entrance:"The Post-Human Material Library",atrium:eo};function le(e){return e.title||e.collection==="future"&&gt[e.category]?.name||to.get(e.category).title}function oo(e){if(!e.category)return[];const t=Bo(pn,e.collection,e.category);if(e.collection==="future")return t;const o={biopigment:/^BIO-\d/,biomaterial:/^BIO-MAT-/,biotextile:/^BIO-TEX-/}[e.category];return t.filter(n=>o.test(n.archive)).sort((n,i)=>n.archive.localeCompare(i.archive))}function H(e,t,o){const n=document.createElement(e);return t&&(n.textContent=t),o&&(n.className=o),n}function Ft(e,t=!1){const o=H("img");return o.src=Pe(e.image.src),o.alt=e.image.alt,o.loading=t?"eager":"lazy",o.decoding="async",o.onerror=()=>o.replaceWith(H("span","Image unavailable","no-art")),o}function Nt(e,t){const o=H("dl");for(const[n,i]of t){if(!i)continue;const r=H("div");r.append(H("dt",n),H("dd",i)),o.append(r)}e.append(o)}function fn(e,t,o,n){const i=B("specimen-rail"),r=B("collection-shelf"),l=B("record-dialog"),a=B("record-figure"),s=B("record-details"),c=B("record-design"),d=B("record-landscape"),f=B("project-views"),u=B("record-title"),m=l.querySelector(".record-layout"),b=B("previous-material"),v=B("next-material"),k=B("section-introduction"),p=B("chapter-copy");let M,y;function x(g){y=g,c.setAttribute("aria-pressed",String(g==="design")),d.setAttribute("aria-pressed",String(g==="landscape")),s.replaceChildren();const S=M;S.editorial?s.append(Oo(S.editorial)):S.collection==="known"?(s.append(H("p",S.evidence,"eyebrow")),Nt(s,So(S))):(g==="design"&&s.append(H("p",S.summary,"record-summary")),Nt(s,g==="design"?S.design:S.landscape))}function R(g,S){const W=M.artwork?.[g]||M.image;a.setAttribute("aria-label",W.alt),a.replaceChildren(...S?[]:[Ft({image:W},!0)]),Array.from(f.children).forEach((q,Y)=>q.setAttribute("aria-pressed",String(Y===g)))}function E(g,{index:S,total:W,upcoming:q,hasArtwork:Y,artIndex:$}){const re=document.activeElement;M=g,l.classList.toggle("editorial-record",!!g.editorial),g.artwork?l.dataset.project=g.id:delete l.dataset.project,B("record-kicker").textContent=g.editorial?"The 2086 Collection":g.artwork?g.evidence:`${g.archive} · ${S+1} of ${W}`,u.textContent=g.name,f.hidden=!!g.editorial||!g.artwork||g.artwork.length<2,f.replaceChildren(...(g.artwork||[]).map((ue,F)=>{const se=H("button",ue.label);return se.type="button",se.onclick=()=>n(F),se})),a.hidden=!!g.editorial,R($,Y),b.disabled=S===0,b.hidden=W===1,v.hidden=S===W-1&&!q,v.textContent=S<W-1?"Next specimen":`Next: ${q||""}`,c.hidden=d.hidden=g.collection!=="future"||!!g.editorial,c.textContent=g.artwork?"Ideation":"Speculative design",x("design"),l.open?(re===b&&b.disabled||re===v&&v.hidden)&&u.focus({preventScroll:!0}):(l.show(),u.focus({preventScroll:!0})),m.scrollTop=0}function U(g){const S=g.collection&&Io[g.collection],W=to.get(g.category),q=B("chapter-description"),Y=B("title");if(document.body.classList.toggle("collection-stop",!!S),g.side?document.body.dataset.exhibitSide=g.side<0?"left":"right":delete document.body.dataset.exhibitSide,B("chapter").textContent=W?S.title:le(g),B("chapter").hidden=g.id==="reflection"||g.id==="entrance",g.id==="atrium"){const F="but grown?";Y.replaceChildren(eo.slice(0,-F.length),H("em",F,"opening-emphasis"))}else Y.textContent=hn[g.id]||le(g);q.textContent=g.id==="atrium"?"":W?g.collection==="future"?W.futureDescription:W.description:S?.subtitle||g.description||"",q.hidden=!q.textContent;const $=mt[g.id],re=g.collection==="future"&&gt[g.category];re?p.dataset.project=re.id:delete p.dataset.project,k.hidden=!$?.paragraphs.length,p.tabIndex=$?0:-1,p.scrollTop=0,document.body.classList.toggle("section-gallery",!!$),$&&(B("chapter").textContent=$.label,Y.textContent=$.heading,q.hidden=!0,B("intro-premise").replaceChildren(...$.paragraphs.map(F=>H("p",F))),B("chapter").hidden=!!re?.editorial);const ue=oo(g);r.hidden=!ue.length,i.replaceChildren(...ue.map((F,se)=>{const _=H("button",null,"specimen-card");_.type="button";const ve=dn[F.archive],Fe=F.editorial?"Open exhibit":ve?.title||`${F.archive} · ${F.name}`,Ce=F.editorial?"":ve?.description||F.cardDescription;return _.classList.toggle("project-card",!!F.artwork),_.append(H("span",null,"card-art"),H("strong",Fe)),Ce&&_.append(H("span",Ce,"card-description")),_.firstElementChild.append(Ft(F,se<3)),_.onclick=()=>e(F,_),_})),i.scrollLeft=0,N()}function N(){B("shelf-back").disabled=i.scrollLeft<2,B("shelf-next").disabled=i.scrollLeft+i.clientWidth>=i.scrollWidth-2}const ie=g=>i.scrollBy({left:g*i.clientWidth*.85,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return i.addEventListener("scroll",N,{passive:!0}),new ResizeObserver(N).observe(i),B("shelf-back").onclick=()=>ie(-1),B("shelf-next").onclick=()=>ie(1),B("close-record").onclick=t,b.onclick=()=>o(-1),v.onclick=()=>o(1),l.addEventListener("cancel",g=>{g.preventDefault(),t()}),c.onclick=()=>{y!=="design"&&x("design")},d.onclick=()=>{y!=="landscape"&&x("landscape")},{fill:U,dialog:l,showRecord:E,showArtwork:R}}const A=e=>document.getElementById(e),ft=A("space"),Ie=A("map-dialog"),Dt=A("feedback-dialog"),Ue=A("leave-reflection"),oe=A("chapter-copy"),me=A("next"),Wt=A("back"),qe=A("quality"),_t=A("pause"),un=A("progress"),Ut=A("cancel-visit"),je=matchMedia("(prefers-reduced-motion: reduce)"),we=matchMedia("(max-width: 700px)"),mn=matchMedia("(max-width: 820px)"),gn=matchMedia("(pointer: coarse)");async function vn(){const e=Pe("/bio-pop/art/atrium-studies.jpg");try{const t=await new qt().loadAsync(e);return t.colorSpace=Xe,Array.from({length:3},(o,n)=>{const i=t.clone();return i.offset.set((n+.01)/3,.16),i.repeat.set(.98/3,.68),i.anisotropy=4,i.needsUpdate=!0,i})}catch{return[]}}async function bn(){const e=vn(),t=new Ao({canvas:ft,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Eo,t.toneMappingExposure=1.14;const o=new $t;o.background=new Qe("#32255b");const n=new Lo(56,1,.1,120),i=await e,r=nn(t),l=new Z,a=new rn,s=Fo(),c=C.find(h=>h.id===location.hash.slice(1));c&&(a.position=a.target=c.at);let d=-1,f=null,u=performance.now(),m=!0,b=null,v=we.matches||innerHeight<700,k=0,p=null,M=null,y=null;const x=fn(g,$,Y,q),R={},E=new qt;for(const h of C){const w=mt[h.id]?.art[0];if(!w)continue;const T=E.load(Pe(w.src),I=>{const L=N.find(K=>K.id===h.id),[V,ee]=Bt(I.image.width/I.image.height,3.7,3.1);L.print.scale.set(V,ee,1),L.rim.scale.set((V+.34)/4.05,(ee+.35)/2.96,1),L.mat.scale.set((V+.21)/3.92,(ee+.22)/2.83,1),m=!0});T.colorSpace=Xe,R[h.id]=T}const{reflection:U,frames:N,alcoves:ie,chamber:ae}=on(o,{artwork:i,prints:R});Ro(A("feedback-form")),Ue.onclick=()=>Po(),A("close-feedback").onclick=()=>Dt.close();function g(h,w){if(p||d<0)return;const T=ie.get(C[d].id);if(!T)return;a.pause(),b=null;const I=oo(C[d]),L={records:I,index:-1,section:d,trigger:w,place:T,origin:ue(a.position),progress:0,target:1,pending:!1,shown:!1,fade:1,texture:null};p=L,document.body.classList.add("visiting-specimen"),S(L,I.findIndex(V=>V.id===h.id))}function S(h,w,T=0){h.pending=!0;const I=h.place.image;if(!I){h.index=w,h.artIndex=T,h.pending=!1,m=!0;return}const L=h.records[w],V=L.artwork?.[T]||L.image,ee=h.index===w,K=G=>{if(p!==h||h.target===0){G?.dispose();return}if(h.texture?.dispose(),h.texture=G,h.index=w,h.artIndex=T,h.pending=!1,I.material.map=G,I.material.needsUpdate=!0,I.visible=!!G,G){G.colorSpace=Xe;const[Ne,De]=Bt(G.image.width/G.image.height,5.06,3.32);I.scale.set(Ne,De,1),h.place.surround.scale.set((Ne+.38)/5.44,(De+.31)/3.68,1),h.fade=je.matches?1:0,I.material.opacity=h.fade}h.progress===1&&(ee?x.showArtwork(T,!!G):W(h)),m=!0};E.load(Pe(V.src),K,void 0,()=>K(null)),m=!0}function W(h){const w=C[h.section+1];x.showRecord(h.records[h.index],{index:h.index,total:h.records.length,upcoming:w&&le(w),hasArtwork:!h.place.image||!!h.texture,artIndex:h.artIndex}),h.shown=!0}function q(h){!p||p.pending||p.target===0||p.artIndex===h||S(p,p.index,h)}function Y(h){if(!p||p.pending||p.target===0)return;const w=p.index+h;w>=0&&w<p.records.length?S(p,w):h>0&&C[p.section+1]&&_(p.section+1)}function $(){p&&(x.dialog.open&&x.dialog.close(),p.target=0,m=!0)}function re(h){if(!p)return;if(p.fade<1&&(p.fade=je.matches?1:Math.min(1,p.fade+h/.21),p.place.image.material.opacity=p.fade),p.progress===1&&p.target===1){!p.pending&&!p.shown&&W(p);return}const w=Math.sign(p.target-p.progress),T=M===p.section+1,I=w<0?T?1:1.8:3.65;if(p.progress=je.matches?p.target:X.clamp(p.progress+w*h/I,0,1),p.progress!==0||p.target!==0)return;const L=p;if(p=null,L.place.image&&(L.place.image.visible=!1,L.place.image.material.map=null,L.place.image.material.needsUpdate=!0),L.texture?.dispose(),document.body.classList.remove("visiting-specimen"),M!==null){const V=M;M=null,_(V,T?.95:void 0)}else requestAnimationFrame(()=>{p||L.trigger.focus({preventScroll:!0})})}function ue(h){const w=ln(h),T=C[Ke(h)],I=mn.matches&&N.find(K=>K.id===T.id);if(!I)return{...w,shift:0};const L=1-X.smoothstep(Math.abs(T.at-h),.008,.028),V=I.mount.position.toArray(),ee=w.look.map((K,G)=>X.lerp(K,V[G],L));return{...w,look:ee,shift:.25*L}}Ut.onclick=$;function F(h){v=h,U.getRenderTarget().setSize(v?384:640,v?256:384);const T=Math.min(devicePixelRatio,v?1:1.5,Math.sqrt((v?21e5:38e5)/(innerWidth*innerHeight)));t.setPixelRatio(T),t.setSize(innerWidth,innerHeight,!1),t.getDrawingBufferSize(l),r.resize(l.x,l.y),qe.setAttribute("aria-pressed",String(v)),qe.textContent=v?"Full quality":"Light mode",k=0,m=!0}function se(){F(v),n.aspect=innerWidth/innerHeight}function _(h,w){if(p){M=h,$();return}f=h,y=h,a.go(C[h].at,w),m=!0}function ve(h){!h||p||(y=null,f=null,a.scrub(h),m=!0)}me.onclick=()=>_(ct(a.position,1)),Wt.onclick=()=>_(ct(a.position,-1)),A("reset").onclick=h=>{h.preventDefault(),_(0)},_t.onclick=()=>{a.pause(),m=!0},qe.onclick=()=>F(!v),A("map").onclick=()=>{a.pause(),m=!0,Ie.showModal()},A("close").onclick=()=>Ie.close();const Fe=C.map((h,w)=>{const T=document.createElement("button");return T.type="button",T.dataset.stop=h.id,T.textContent=h.collection==="known"&&h.category?`Known · ${le(h)}`:le(h),T.onclick=()=>{Ie.close(),_(w)},T});A("map-stops").append(...Fe);const Ce=A("project-directory");C.forEach((h,w)=>{const T=h.collection==="future"&&gt[h.category];if(!T)return;const I=document.createElement("button");I.type="button",I.dataset.project=T.id,I.textContent=T.name,I.onclick=()=>_(w),Ce.append(I)});const nt=()=>Ie.open||Dt.open||p!==null;addEventListener("hashchange",()=>{const h=C.findIndex(w=>w.id===location.hash.slice(1));h>=0&&_(h)}),addEventListener("wheel",h=>{if(nt()||h.ctrlKey||Math.abs(h.deltaX)>Math.abs(h.deltaY))return;if(oe.contains(h.target)&&oe.scrollHeight>oe.clientHeight+2){const T=oe.scrollHeight-oe.clientHeight;if(h.deltaY>0?oe.scrollTop<T-1:oe.scrollTop>1)return}h.preventDefault();const w=h.deltaMode===1?16:h.deltaMode===2?innerHeight:1;ve(h.deltaY*w)},{passive:!1}),ft.addEventListener("touchstart",h=>{b=h.touches.length===1?h.touches[0].clientY:null},{passive:!0}),ft.addEventListener("touchmove",h=>{if(b===null||h.touches.length!==1)return;const w=h.touches[0].clientY;ve((b-w)*2.4),b=w},{passive:!0}),addEventListener("keydown",h=>{if(p&&!Ie.open&&h.key==="Escape"){h.preventDefault(),$();return}if(nt()||h.target.closest?.(".section-gallery:not(.between-stops) #chapter-copy")||h.altKey||h.metaKey||h.ctrlKey)return;if(h.key==="Escape"&&a.auto){a.pause(),m=!0;return}const w={ArrowDown:110,ArrowUp:-110,PageDown:180,PageUp:-180};h.key in w&&(h.preventDefault(),ve(w[h.key]))}),document.addEventListener("visibilitychange",()=>{u=performance.now(),m=!0});const no=gn.matches?"Swipe to travel":"Scroll to walk";addEventListener("resize",se),se();function xt(h){requestAnimationFrame(xt);const w=(h-u)/1e3;u=h,a.position<.997||a.target<.997?(s.reset(),Ue.hidden=!0):Ue.hidden&&a.position>=1-3e-5&&!a.auto&&!nt()&&!document.hidden&&(Ue.hidden=!s.tick(w));const T=p&&(p.progress!==p.target||p.fade<1||p.target===1&&!p.pending&&!p.shown)||a.auto||Math.abs(a.target-a.position)>0;if(document.hidden||!m&&!T)return;!v&&T&&(k=w>.035?k+1:Math.max(0,k-1),k>100&&F(!0));const I=Math.max(0,Math.min(w,.08));p?re(I):a.tick(I,je.matches);const{position:L,look:V,shift:ee}=p?Do(p.origin,p.place.layout,p.progress):ue(a.position);n.position.set(...L),ae.update(L[2],E,()=>{m=!0});for(const{mount:be,materials:ze}of N){const Te=Math.abs(be.position.z-n.position.z),Oe=1-X.smoothstep(Te,22,34);be.visible=Oe>.01;for(const st of ze)st.opacity=Oe}const K=a.position/Ye,G=we.matches?1.7*Math.max(0,1-K/.48):0,Ne=we.matches?0:X.clamp((1.65-n.aspect)*1.8,0,.65);n.lookAt(V[0]+(p?0:G),V[1]+(p?0:Ne),V[2]);const De=we.matches?74:X.clamp(X.radToDeg(2*Math.atan(Math.tan(X.degToRad(31.25))*(16/9)/n.aspect)),31,83),io=we.matches?0:3*Math.exp(-Math.pow((K-.58)/.19,4));if(n.fov=De+io,p){const{x:be,y:ze,scale:Te}=p.place.mount?Wo(n.aspect,we.matches):{x:0,y:0,scale:1},Oe=X.smoothstep(p.progress,.48,1);p.place.mount?.scale.setScalar(Te);const st=X.lerp(p.origin.shift,ze,Oe);n.setViewOffset(innerWidth,innerHeight,be*innerWidth*Oe,st*innerHeight,innerWidth,innerHeight)}else ee?n.setViewOffset(innerWidth,innerHeight,0,ee*innerHeight,innerWidth,innerHeight):n.view?.enabled&&n.clearViewOffset();n.updateProjectionMatrix(),n.updateMatrixWorld(),un.style.transform=`scaleX(${a.position})`;const it=!!p||a.moving,J=Ke(a.position),Mt=C[J].id==="atrium"&&!a.auto&&!p;if(document.body.classList.toggle("between-stops",!Gt(a.position,J)),document.body.classList.toggle("travelling",it&&!Mt),oe.inert=it&&!Mt,_t.hidden=!a.auto,Ut.hidden=!p||x.dialog.open||p.target===0,J!==d){d=J,document.body.dataset.stop=C[d].id,Ce.hidden=C[d].id!=="future",x.fill(C[d]);const be=mt[C[d].id]?.art[0];A("cover-description").textContent=be?.alt||"",Fe.forEach((ze,Te)=>ze.setAttribute("aria-current",Te===d?"step":"false"))}!p&&!a.auto&&y!==null&&(J===y&&!it&&A("title").focus({preventScroll:!0}),y=null);const at=J===C.length-1;me.hidden=at&&a.position>=1-3e-5,Wt.hidden=J===0;const rt=le(C[ct(a.position,1)]),kt=at?"Take a seat":J===0?"Enter the library":J===1?"To the Known Collection":rt==="Reflection Chamber"?"To the Reflection Chamber":"Next";me.textContent!==kt&&(me.textContent=kt),me.title=rt,me.setAttribute("aria-label",J<=1||at?me.textContent:`Next: ${rt}`);const Ct=A("location"),zt=p?"Specimen alcove":a.auto&&f!==null?`To ${le(C[f])}`:le(C[J]);Ct.textContent!==zt&&(Ct.textContent=zt);const Tt=p?p.target===0?"Returning to the gallery":x.dialog.open?"":"Entering the alcove":no;A("hint").textContent!==Tt&&(A("hint").textContent=Tt);const ao=X.smoothstep(-L[2],171,184);r.render(o,n,ao),m=!1}requestAnimationFrame(xt)}bn().catch(e=>{console.error(e),oe.hidden=!0,A("map").hidden=!0,qe.hidden=!0,A("fallback").hidden=!1});

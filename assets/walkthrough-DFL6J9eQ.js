import{f as Kt,M as Ft,B as Nt,F as He,V as Re,G as ye,a as pe,D as ge,S as me,C as dt,b as pt,c as ee,O as Jt,P as Xe,I as Qt,d as qe,e as X,g as Zt,h as eo,L as to,R as oo,i as kt,j as Wt,k as no,l as io,m as ao,n as ro,o as so,W as Ct,H as Ot,p as Dt,q as co,r as lo,s as po,t as ho,u as ht,v as fo,w as uo,x as mo,y as go,z as vo,A as bo,E as wo,T as jt,J as yo,K as xo}from"./navigation-DGK-v2GJ.js";const $e=.46,B=[{id:"entrance",at:0,title:"Entrance"},{id:"atrium",at:.58*$e,title:"Central Atrium"},{id:"known",at:$e,title:"The Known Collection",collection:"known"},{id:"known-biopigment",at:.535,z:-69,side:-1,collection:"known",category:"biopigment"},{id:"known-biomaterial",at:.615,z:-84,side:1,collection:"known",category:"biomaterial"},{id:"known-biotextile",at:.69,z:-99,side:-1,collection:"known",category:"biotextile"},{id:"future",at:.76,z:-112,title:Kt.title,collection:"future"},{id:"future-biopigment",at:.835,z:-127,side:1,collection:"future",category:"biopigment",readingRoom:!0},{id:"future-biomaterial",at:.915,z:-141,side:-1,collection:"future",category:"biomaterial"},{id:"future-biotextile",at:.967,z:-155,side:1,collection:"future",category:"biotextile"},{id:"reflection",at:1,title:"Reflection Chamber",description:"Take a moment to sit with what you’ve seen."}];function rt(e){const t=B.findIndex((n,o)=>o>0&&e<(n.at+B[o-1].at)/2);return t<0?B.length-1:t-1}function Ze(e,t){return Math.max(0,Math.min(B.length-1,rt(e)+Math.sign(t)))}const st=(e,t,n)=>Math.min(n,Math.max(t,e)),Ne=(e,t,n)=>e+(t-e)*n,et=e=>st(e,0,1)**2*(3-2*st(e,0,1));function Mo(e){return{side:e.side,center:e.z-2.85,mouth:8.8,end:25.9,stop:13.4,exhibit:20.2,imageHeight:3.06}}function ko(e,t,n){const o=et(n),i=et(o/.54),a=et(o/.7),s=[t.side*t.exhibit,t.imageHeight,t.center];return{position:[Ne(e.position[0],t.side*t.stop,o),Ne(e.position[1],2.25,o),Ne(e.position[2],t.center,i)],look:e.look.map((r,d)=>Ne(r,s[d],a))}}function Co(e,t){return{x:t?0:-.2,y:t?.242:.012,scale:t?st(e/.53,.46,1):Math.min(1,e/.84)}}function Tt(e,t,n){return[Math.min(t,n*e),Math.min(n,t/e)]}function N(e,t,n){const o=[],i=[],a=[];for(let r=0;r<=t;r++)for(let d=0;d<=e;d++){const h=d/e,l=r/t;if(o.push(...n(h,l)),i.push(h,l),r<t&&d<e){const f=r*(e+1)+d,u=f+e+1;a.push(f,u,f+1,f+1,u,u+1)}}const s=new Nt;return s.setAttribute("position",new He(o,3)),s.setAttribute("uv",new He(i,2)),s.setIndex(a),s.computeVertexNormals(),s}function C(e,t,n){const o=new Ft(t,n);return e.add(o),o}const T=Math.PI,{lerp:ne,smoothstep:Oo}=X,Be=-170.5,Se=-215.5,ft=[{x:-6.1,z:-182.4,w:2.55,d:3.9,count:12},{x:6.7,z:-187,w:2.64,d:4.55,count:13},{x:-6.2,z:-198.7,w:2.5,d:4.15,count:13},{x:6.9,z:-203,w:2.6,d:3.8,count:12},{x:.8,z:-212.4,w:4.5,d:1.85,count:13}],Ut=[{x:-3.28,z:-189.35,length:2.32,depth:.86,angle:-1.12},{x:4.2,z:-195.8,length:2.95,depth:.93,angle:.99},{x:1.45,z:-205.8,length:2.55,depth:.9,angle:-.26,backrest:!0}],tt=[...ft.map(({x:e,z:t,w:n,d:o})=>new Re(e,t,n,o)),...Ut.map(({x:e,z:t,length:n,depth:o,angle:i})=>new Re(e,t,Math.hypot(n*Math.cos(i),o),Math.hypot(n*Math.sin(i),o)))],_t=`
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
`,To=`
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
    float shade = smoothstep(.018,.086,rib);
    float leaves = smoothstep(.24,.83,.69*noise(p.xz*.63)+.31*noise(p.xz*1.53));
    return (.22+.78*shade)*(.61+.39*leaves);
  }
`;function Ie(e,{floor:t=!1,portal:n=!1,soil:o=!1}={}){return new me({vertexShader:_t,side:ge,uniforms:{stoneColor:{value:new dt(e)},floorShadows:{value:tt}},defines:{FLOOR:Number(t),PORTAL:Number(n),SOIL:Number(o)},fragmentShader:`
      varying vec3 point;
      varying vec3 normalWorld;
      uniform vec3 stoneColor;
      uniform vec4 floorShadows[${tt.length}];
      ${To}
      void main() {
        vec3 p=point;
        vec3 n=normalize(normalWorld)*(gl_FrontFacing?1.:-1.);
        float angle=max(.0,dot(n,normalize(vec3(.53,.76,-.32))));
        float grain=noise(p.xz*6.3+p.y*.29);
        float light=sun(p);
        vec3 c=stoneColor*(.32+.37*angle+.34*light+.045*grain);
        c+=vec3(.35,.245,.13)*angle*light;
        #if FLOOR == 1
          c=stoneColor*(.31+.67*light+.096*noise(p.xz*.50)+.038*grain);
          c+=vec3(.28,.21,.113)*light;
          float joint=abs(fract((p.z+.22*p.x)/6.7)-.5);
          c*=.953+.047*smoothstep(.003,.012,joint);
          float shade=0.;
          for(int i=0;i<${tt.length};i++){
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
    `})}function zt(e=0){return new me({vertexShader:_t,side:ge,transparent:!0,depthWrite:!1,uniforms:{frosting:{value:e}},fragmentShader:`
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
        gl_FragColor=vec4(c,min(.96,.13+.16*roof+.13*sun+.25*fresnel+.27*sill+frosting));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Te(e,t){const n=(Be-t)/(Be-Se),o=e*T,i=Math.cos(o),a=Math.sin(o),s=8.9+1.45*Math.sin(T*n)+.65*Math.sin(4*T*n+.3),r=7.4+1.8*Math.sin(T*n)+.75*Math.sin(3*T*n+.4);return[.85*Math.sin(2*T*n+.25)+Math.sign(i)*Math.abs(i)**.76*s,Math.max(0,a)**.72*(r+.9*i*Math.sin(2*T*n+.6)),t]}function zo(e){const t=Ie("#d2c8b4",{portal:!0});C(e,N(82,36,(n,o)=>{const i=Math.sin(T*n),a=Math.cos(T*n),s=Oo(o,.23,1),r=ne(.18+5.15*a,32*a,s),d=ne(5.95*i**.75,21*i**.62,s),h=-171.6+4.3*o-2.16*Math.sin(o*T)+1.9*a*(.44+.56*s);return[r,d,h]}),t)}function So(e,t){const n=C(e,N(80,53,(i,a)=>Te(i,ne(Be,Se,a))),zt());n.renderOrder=8;const o=C(e,N(64,14,(i,a)=>{const s=Te(i,Se+a*.75);return[s[0],s[1]*a,s[2]]}),zt(.27));o.renderOrder=7;for(const[i,a]of[[-173.8,2.9],[-181.1,-2.4],[-190.4,4.1],[-200,-2.8],[-213,2.2]])C(e,N(72,20,(s,r)=>{const d=T*s,h=2*T*r,l=.19+.49*(1-Math.sin(d))**2+.15*Math.sin(d*2.1)**2,f=i+a*Math.cos(d)+.72*Math.sin(d*2.5),u=Te(s,Math.min(Be,Math.max(Se,f))),g=.24+l*.48*Math.cos(h);return[u[0]-Math.cos(d)*g,u[1]-Math.sin(d)*g-.02,u[2]+l*1.65*Math.sin(h)]}),t);C(e,N(32,98,(i,a)=>{const s=ne(Be,-215,a),r=.46+.16*Math.sin(2*T*a-.44),d=.04+.055*Math.sin(a*T)**2,h=Te(r+(2*i-1)*d,s);return h[1]-=.12+.4*Math.sin(T*i)**.68,h}),t);for(const i of[-1,1])C(e,N(14,72,(a,s)=>{const r=ne(-173.4,Se,s),d=.84+.22*Math.sin(s*T*5+.3)+.2*Math.sin(s*T);return[Te(i<0?1:0,r)[0]-i*(.18+.36*Math.sin(a*T)),d*a,r]}),t);C(e,N(88,24,(i,a)=>{const s=T*i,r=2*T*a,d=Math.sin(s),h=Math.cos(s),l=.55+.5*(1-d)**2,f=l*.56*Math.cos(r),u=-.34+7.63*h+.72*Math.sin(2*s)-h*f,g=(7.4+.39*h)*d**.72-d*(.24+f)-.02,b=-202.4+2.14*h+1.22*Math.sin(1.8*s)+l*1.38*Math.sin(r);return[u,g,b]}),t)}function St(e){return 1+.064*Math.cos(6*T*e+.4)+.042*Math.sin(10*T*e-.6)}function Io(e,t,n,o){const{x:i,z:a,w:s,d:r}=t,d=[[.77,-.02],[.89,.05],[.98,.19],[1,.34],[.98,.52],[.91,.6],[.845,.55],[.823,.41]],h=new pt(d.map(([l,f])=>new ee(l,f)));C(e,N(64,22,(l,f)=>{const{x:u,y:g}=h.getPoint(f),b=l*2*T,v=St(l)*u;return[i+s*v*Math.cos(b),g,a+r*v*Math.sin(b)]}),n),C(e,N(56,4,(l,f)=>{const u=l*2*T,g=St(l)*f*.85;return[i+s*g*Math.cos(u),.446+.018*Math.sin(u*3)*f,a+r*g*Math.sin(u)]}),o)}function Bo(e,{x:t,z:n,length:o,depth:i,angle:a,backrest:s},r){const d=(l,f,u)=>[t+l*Math.cos(a)-f*Math.sin(a),u,n+l*Math.sin(a)+f*Math.cos(a)],h=new pt([[.58,.035],[.71,.09],[.78,.18],[1,.4],[.99,.54],[.93,.64],[.58,.667],[0,.671]].map(([l,f])=>new ee(l,f)));C(e,N(72,28,(l,f)=>{const{x:u,y:g}=h.getPoint(f),b=l*2*T,v=o*Math.cos(b)*u,x=(i*Math.sin(b)+.54*Math.cos(b)**2)*u;return d(v,x,g)}),r),s&&C(e,N(56,20,(l,f)=>{const u=Math.sin(T*l)**.72,g=2*T*f,b=(l*2-1)*o*.89,v=-i*(.2+.76*u)+.14*Math.cos(g)*u;return d(b,v,.62+.41*u+.33*Math.sin(g)*u)}),r)}function Ao(){let e=34535092;return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function Eo(e){const t=Ao(),n=[[],[],[],[]];for(const a of ft)for(let s=0;s<a.count;s++){const r=2*T*(s*.6180339%1),d=.75*Math.sqrt((s+.45)/a.count),h=s%4,l=(h===0||h===2?1.62:.99)*(.73+.64*t());n[h].push([a.x+a.w*d*Math.cos(r),a.z+a.d*d*Math.sin(r),l,t()])}const o=new pe({color:"#d7dcc9",side:ge,alphaTest:.43}),i=new Jt;for(const[a,s]of n.entries()){const r=new Xe(1,1,1,1),d=r.attributes.uv,h=a%2*.5,l=a<2?.5:0;for(let u=0;u<d.count;u++)d.setXY(u,h+.006+.488*d.getX(u),l+.006+.488*d.getY(u));const f=new Qt(r,o,s.length*2);for(const[u,[g,b,v,x]]of s.entries()){const p=v*(a===2?1.23:1);i.position.set(g,.38+p*.48,b),i.scale.set(v*(a===1?1.38:1.08),p,1);const M=.34*(x-.5)+.36*(g/9);for(const[O,k]of[[0,M],[1,M+T*.53]])i.rotation.set(.12*(x-.5),k,.12*(x-.5)),i.updateMatrix(),f.setMatrixAt(2*u+O,i.matrix)}f.visible=!1,e.add(f)}return o}function Ro(e){const t=new ye;t.name="Reflection Chamber",e.add(t);const n=Ie("#e1dcd0"),o=Ie("#ded3bd"),i=Ie("#3d4231",{soil:!0});zo(t),So(t,n),C(t,N(52,62,(h,l)=>[ne(-32,32,h),-.011,ne(-169.8,-226,l)]),Ie("#a39b87",{floor:!0}));const a=new pe({color:"#a6b1a0",side:ge});a.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      #ifdef USE_MAP
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.54,.46),.29);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.77,.70),smoothstep(.21,.61,vMapUv.y));
      #endif
    `)},C(t,N(68,24,(h,l)=>{const f=ne(-1.66,1.66,h);return[31*Math.sin(f),ne(-1,45,l),-194.8-31*Math.cos(f)]}),a);for(const h of ft)Io(t,h,n,i);for(const h of Ut)Bo(t,h,o);const s=Eo(t);let r=!1;t.visible=!1;function d(h,l,f){if(t.visible=h<-126,!(!t.visible||r||!l)){r=!0;for(const[u,g]of[["/post-human-material-library/bio-pop/conservatory-woodland.jpg",a],["/post-human-material-library/bio-pop/conservatory-foliage.png",s]])l.load(u,b=>{b.colorSpace=qe,b.anisotropy=4,g.map=b,g.needsUpdate=!0,g===s&&t.children.filter(v=>v.material===s).forEach(v=>{v.visible=!0}),f()})}}return{update:d}}const F=Math.PI,{lerp:xe}=X,te=e=>new dt(e),ue=[[-7.2,1.02,8,"#ff4b7d",7,7,1.63],[10,1.5,5,"#006ff6",7,9,.87],[-4.5,13.5,-5,"#ff4da8",8,7,1.67],[12.5,13.7,-5,"#108af5",8,8,1.31],[-11,1.1,-23,"#ff36a3",7,9,1.43],[12,1,-28,"#0ac7ff",7,9,1.51],[-1,1.1,-39,"#ff52ac",7,8,1.15],[11,4.3,-40,"#912dff",6,7,.78],[-11,3.2,-44,"#b6a2ff",7,5,.51],[1,6.2,-62,"#d593ed",12,12,.8],[-9,1.4,-78,"#ff4c98",9,14,1.23],[10,1.5,-93,"#008ef5",10,16,1.3],[-10,1.8,-105,"#e14ae8",9,13,1.25],[2,8.9,-112,"#9952ff",12,14,1.12],[-10,1.8,-131,"#d441ff",10,15,1.29],[11,1.4,-145,"#16b9ff",9,14,1.13],[-8,1.6,-161,"#ec58f2",10,15,1.26]],ut=`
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
  varying vec3 worldPoint;`),Lo=`
  uniform vec4 lampPlaces[${ue.length}];
  uniform vec4 lampSpreads[${ue.length}];
  uniform vec3 lampColors[${ue.length}];
  varying vec3 worldPoint;
  varying vec3 viewNormal;
  varying vec3 worldNormal;
  varying vec3 viewRay;
  varying vec2 coord;

  vec3 bouncedLight(bool floor) {
    vec3 bounced = vec3(0.);
    for (int i = 0; i < ${ue.length}; i++) {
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
`,Po={lampPlaces:{value:ue.map(([e,t,n,,,,o])=>new Re(e,t,n,o))},lampSpreads:{value:ue.map(([,e,,,t,n])=>new Re(t,e>5?3.7:4.1,n,0))},lampColors:{value:ue.map(([,,,e])=>te(e))}};function je({floor:e=!1,stand:t=!1,crown:n=!1}={}){return new me({vertexShader:ut,side:ge,uniforms:Po,defines:{GROUND:e?1:0,STAND:t?1:0,CROWN:n?1:0},fragmentShader:`
      ${Lo}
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
    `})}function le(e,t){const n=new Zt;let o=new ee(...e);for(const[i,a,s]of t){const r=new ee(...s);n.add(new eo(o,new ee(...i),new ee(...a),r)),o=r}return n}function mt({ink:e,middle:t,edge:n,opacity:o=1,twist:i=0,pool:a=0,blueDepth:s=0}){return new me({vertexShader:ut,side:ge,transparent:o<1,depthWrite:o===1,uniforms:{ink:{value:te(e)},middle:{value:te(t)},edge:{value:te(n)},opacity:{value:o},twist:{value:i},pool:{value:a},blueDepth:{value:s}},fragmentShader:`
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
    `})}const Fo={coral:le([-.91,.03],[[[-1.24,.26],[-1.22,.98],[-.77,1.09]],[[-.38,1.23],[.61,.88],[.87,.53]],[[1.13,.24],[1.15,.1],[1,.04]],[[.67,-.018],[-.62,-.015],[-.91,.03]]]),crest:le([-.93,.03],[[[-1.07,.15],[-.72,.64],[-.39,.87]],[[-.05,1.13],[.47,1.02],[.71,.77]],[[1.01,.43],[1.08,.14],[.82,.055]],[[.54,.01],[-.7,-.03],[-.93,.03]]]),cyan:le([-.87,.14],[[[-1.15,.4],[-1.05,.84],[-.69,1.03]],[[-.23,1.33],[.39,1.11],[.71,.78]],[[1.05,.45],[1.21,.15],[.87,.045]],[[.55,-.04],[-.48,-.034],[-.87,.14]]]),sail:le([-.97,.065],[[[-.86,.19],[-.72,.49],[-.41,.73]],[[-.1,1.03],[.24,1.12],[.49,.94]],[[.81,.75],[1.11,.24],[.89,.09]],[[.68,-.07],[-.64,-.014],[-.97,.065]]]),curl:le([-.86,.045],[[[-1.01,.16],[-.87,.63],[-.6,.87]],[[-.43,1.04],[-.12,1.09],[.13,.94]],[[.45,.73],[.55,.36],[.95,.22]],[[1.32,.1],[.75,-.055],[-.86,.045]]])};function j(e,t){const{x:n,y:o,z:i,width:a,height:s,depth:r,rotation:d=0,shape:h="coral",order:l=0,fold:f=0}=t,g=Fo[h].getSpacedPoints(96),b=N(96,32,(x,p)=>{const M=g[Math.round(x*96)],O=Math.cos(p*F*.5),k=f*p*p*Math.sin(2*F*x+.8);return[(xe(-.11,M.x,p)+.085*k)*a,xe(.46,M.y,p)*s+.035,r*(O+p*(.2*M.x+.08*M.y)+k*.68)]}),v=C(e,b,mt(t));return v.position.set(n,o,i),v.rotation.y=d,v.renderOrder=l,v}const Ue={ink:"#af1dbd",middle:"#ff419b",edge:"#ffb8b1",twist:-1.23},Ae={ink:"#5836ef",middle:"#ff38ca",edge:"#ffc3e2",twist:1.53},Ee={ink:"#1545c4",middle:"#008ce9",edge:"#21e9ff",twist:1.1,blueDepth:1},Vt={ink:"#0460ce",middle:"#10beff",edge:"#56f2ff",twist:.3,blueDepth:1},ot={ink:"#7034e9",middle:"#b25ffa",edge:"#f4acff"};function _e(e,t,{z:n,size:o,style:i}){const a=i==="entrance",r=a?le([-2.9,0],[[[-5.8,1.58],[-8.55,3.9],[-8.45,6.35]],[[-8.31,10.95],[-5.4,13.2],[-.85,13.75]],[[4.75,14.42],[11.68,14.18],[14.47,11.82]],[[17.81,8.88],[16.41,2.18],[13.25,0]]]):i==="atrium"?le([-1.55,0],[[[-4.77,1.44],[-6.12,4.23],[-5.61,6.3]],[[-5.1,8.37],[-2.96,9.72],[-.06,10.94]],[[2.84,12.16],[6.21,14.07],[8.78,13.12]],[[11.35,12.17],[13.56,9.66],[13.74,7.1]],[[13.92,4.54],[11.57,1.68],[11.74,0]]]):le([-1.55,0],[[[-5.3,1.65],[-6.63,5.12],[-4.72,7.3]],[[-2.62,9.7],[2.19,9.87],[4.35,11.63]],[[6.51,13.39],[11.06,13.47],[12.55,10.55]],[[14.04,7.63],[10.64,1.95],[11.74,0]]]),d=144,h=Array.from({length:d+1},(l,f)=>r.getPoint(f/d));C(e,N(d,64,(l,f)=>{const u=h[Math.round(l*d)],g=Math.atan2(u.y,u.x-3),b=Math.min(38/Math.max(.001,Math.abs(Math.cos(g))),23/Math.max(.001,Math.sin(g)))/o,v=3+b*Math.cos(g),x=b*Math.sin(g),p=Math.sin(F*l),M=(a?2.3:2.92)*Math.cos(F*l)-1.18*p,O=(f-.25)/.75;if(O<0){const E=-O*3,H=.14*E*E;return[o*(u.x+(u.x-3)*H),o*u.y*(1+H),n+o*(M-E*(1.46+1.57*E))]}const k=Math.pow(Math.sin(F*O*.5),1.66),L=(3.56+2.46*p)*Math.sin(O*1.56);return[o*xe(u.x,v,k),o*xe(u.y,x,k),n+o*(M+L)]}),t)}function No(e,t){C(e,N(114,88,(n,o)=>{const i=xe(32,-172,o),a=F*n,s=Math.cos(a),r=30.6+1.55*Math.sin(i*.13+.38),d=-Math.sign(s)*Math.pow(Math.abs(s),.58)*r+.96*Math.sin(i*.086-.1),h=Math.pow(Math.sin(a),.56),l=4.7*Math.sin(i*.085+.53)+1.22,f=Math.exp(-Math.pow((d-l)/6.55,2)),u=h*(19.9+1.05*Math.sin(i*.13)-2.1*f);return[d,u,i]}),t)}function gt(e,t,n,o){const{x:i,z:a,radius:s,depth:r,hue:d,rotation:h=0,texture:l}=t,f=new ye;f.position.set(i,0,a),f.scale.z=r/s,f.rotation.y=h,e.add(f);const u=.83,g=[[0,.015],[.76,.015],[.82,.05],[.87,.15],[.91,.37],[.97,.57],[1,.72],[.999,.79],[.974,.83],[.94,.85],[.885,.845],[.863,.824]].map(([O,k])=>new ee(s*O,k)),b=new pt(g);C(f,new to(b.getPoints(60),96),o);const v=mt({ink:d,middle:d,edge:"#f9bbff"}),x=C(f,new oo(s*.827,s*.905,96),v);x.rotation.x=-F/2,x.position.y=u;const p=C(f,new kt(s*.827,96),new pe({color:te(d).multiplyScalar(.38)}));if(p.rotation.x=-F/2,p.position.y=u-.015,!n[l])return;const M=C(f,new kt(s*.77,96),new pe({map:n[l],color:"#cebfe8"}));M.rotation.x=-F/2,M.position.y=u-.007}function Wo(e,t){const n=je({floor:!0}),o=`
    uniform mat4 textureMatrix;
    varying vec4 mirrorUV;
    ${n.vertexShader.replace("coord = uv;","coord = uv; mirrorUV = textureMatrix * vec4(position,1.);")}
  `,i=`
    uniform sampler2D tDiffuse;
    uniform vec4 bases[${t.length}];
    uniform vec2 heading[${t.length}];
    varying vec4 mirrorUV;
    ${n.fragmentShader.replace("gl_FragColor = vec4(c,1.);",`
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
  `,a=new no(new Xe(67,207),{textureWidth:768,textureHeight:432,multisample:0,clipBias:.002,shader:{uniforms:{...n.uniforms,bases:{value:t.map(({x:r,z:d,radius:h,depth:l})=>new Re(r,d,h,l))},heading:{value:t.map(({rotation:r=0})=>new ee(Math.cos(r),Math.sin(r)))},color:{value:te("#fff")},tDiffuse:{value:null},textureMatrix:{value:new io}},vertexShader:o,fragmentShader:i}});a.material.defines=n.defines,a.rotation.x=-F*.5,a.position.set(0,-.018,-70);const s=a.getRenderTarget().texture;return s.generateMipmaps=!0,s.minFilter=ao,e.add(a),a}function Ge(e,t,n){const o=new ro,i=e/2,a=t/2;o.moveTo(-i+n,-a),o.lineTo(i-n,-a),o.quadraticCurveTo(i,-a,i,-a+n),o.lineTo(i,a-n),o.quadraticCurveTo(i,a,i-n,a),o.lineTo(-i+n,a),o.quadraticCurveTo(-i,a,-i,a-n),o.lineTo(-i,-a+n),o.quadraticCurveTo(-i,-a,-i+n,-a);const s=new so(o,12),r=s.getAttribute("position"),d=s.getAttribute("uv");for(let h=0;h<d.count;h++)d.setXY(h,r.getX(h)/e+.5,r.getY(h)/t+.5);return s}const Ht={biopigment:{base:"#79516c",wash:"#a33350",glow:"#d89aaf",contrast:"#287a76",rim:"#a38b6d",mat:"#282127"},biomaterial:{base:"#735950",wash:"#a24d48",glow:"#d3ba8d",contrast:"#55745b",rim:"#c49a49",mat:"#48382e"},biotextile:{base:"#546158",wash:"#739da3",glow:"#eee7d8",contrast:"#b76c49",rim:"#a8b49b",mat:"#333d36"}};function Do(e,t,n){const o=Mo(t),{side:i,center:a,mouth:s,end:r,exhibit:d,imageHeight:h}=o,l=i>0,f=t.collection==="future"&&Ht[t.category],u=new me({vertexShader:ut,side:ge,uniforms:{base:{value:te(f?.base||(l?"#313992":"#52247f"))},wash:{value:te(f?.wash||(l?"#3085ff":"#e940b2"))},glow:{value:te(f?.glow||(l?"#52dcff":"#ff94c5"))},contrast:{value:te(f?.contrast||(l?"#f76ebc":"#6865ff"))}},fragmentShader:`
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
    `});function g(L,E,H=0){const P=F*L,ie=Math.sin(P),ae=Math.max(0,Math.cos(E*F/2)),m=Math.sin(E*F),z=(3.26+4.55*m**1.45)*ae**.68-H,W=(5.35+4.35*m**1.12)*ae**.61-H,q=1.1*Math.sin(E*5.2)*m,Y=xe(s,r,Math.sin(E*F/2))+.63*m*Math.cos(P*1.5);return[i*Y,-.023+W*ie**.76,a+q+z*Math.cos(P)]}C(e,N(76,56,g),u);const b=f?{ink:f.base,middle:f.wash,edge:f.glow,twist:.71}:{...l?Ee:Ae,edge:l?"#a1f4ff":"#ffc4e3"};for(const L of[0,1]){const E=mt({...b,opacity:.63-L*.15}),H=C(e,N(56,24,(P,ie)=>{const ae=Math.sin(F*P)**.83,m=.055+P*.76+L*.043,z=.3+.16*P+.055*Math.sin(P*F*1.65)+L*.095;return g(m,z+(ie-.5)*.28*ae,.33+.18*ae+L*.18)}),E);H.renderOrder=10+L}if(t.readingRoom)return{layout:o};const v={x:i*d,z:a,radius:2.74,depth:1.16,hue:f?.glow||(l?"#75dcff":"#ffa0e4"),rotation:-i*F/2};gt(e,v,[],n);const x=new ye;x.position.set(i*d,h,a),x.rotation.y=-i*F/2,e.add(x),C(x,new Wt(.12,.29,1.58,32),n).position.set(0,-1.5,-.18);const M=new ye;x.add(M);const O=new ye;M.add(O),C(O,Ge(5.44,3.68,.28),new pe({color:f?.rim||(l?"#7cbddf":"#da93c7")})),C(O,Ge(5.31,3.55,.24),new pe({color:f?.mat||(l?"#233258":"#36214e")})).position.z=.034;const k=C(M,new Xe(1,1),new pe({color:"#ffffff",transparent:!0}));return k.position.z=.061,k.visible=!1,{layout:o,image:k,mount:M,surround:O,stand:v}}function jo(e,t,n,o){_e(e,t,{z:-114.2,size:1,style:"atrium"});const i=[],a=[],s=new Map,r=B.filter(d=>d.category);for(const d of r){const h=d.side,l=d.z-8,f=d.collection==="future",u=f&&Ht[d.category],g=u?{ink:u.base,middle:u.wash,edge:u.glow}:h<0?Ue:Ee,b=u?{ink:u.base,middle:u.contrast,edge:u.glow}:h<0?Ae:Vt;j(e,{...g,x:h*13.5,y:-.12,z:l-3,width:8.6,height:8.2,depth:2.8,rotation:-h*.27,shape:f?"curl":"cyan",fold:.54}),j(e,{...b,x:h*13,y:.04,z:l-1,width:6.8,height:6.2,depth:1.4,rotation:-h*.23,shape:"sail",fold:.7,opacity:.67,order:12}),j(e,{...b,x:-h*16.2,y:-.06,z:l-5,width:7.8,height:6.6,depth:2.1,rotation:h*.23,shape:"crest",fold:.31});const v=new ye;v.position.set(h*6.4,3.36,l-.45),v.rotation.y=-h*.22,e.add(v);const x=(H,P=null)=>new pe({color:H,map:P,transparent:!0,depthWrite:!1}),p=C(v,new Wt(.12,.29,1.87,24),x(u?.rim||(h<0?"#956ab9":"#628cb9")));p.position.set(0,-1.91,-.13);const M=C(v,Ge(4.05,2.96,.22),x(u?.rim||(h<0?"#c08ccd":"#9bc8ee"))),O=C(v,Ge(3.92,2.83,.16),x(u?.mat||"#281b47"));O.position.z=.022;const k=C(v,new Xe(1,1),x("#ffffff",o[d.id]||null));k.scale.set(3.7,2.61,1),k.position.z=.041,p.renderOrder=17,M.renderOrder=18,O.renderOrder=19,k.renderOrder=20,a.push({id:d.id,mount:v,print:k,rim:M,mat:O,materials:[p.material,M.material,O.material,k.material]});const L={x:h*6.4,z:l-.62,radius:2.4,depth:1.12,hue:u?.glow||(h<0?"#e391dc":"#70d5ff")};i.push(L),gt(e,L,[],n);const E=Do(e,d,n);s.set(d.id,E),E.stand&&i.push(E.stand)}return{supports:i,frames:a,alcoves:s}}function Uo(e,{artwork:t=[],prints:n={}}={}){const o=je(),i=je({crown:!0}),a=[{x:-8.6,z:-20.7,radius:6.3,depth:2.25,hue:"#ff77d7",texture:0,rotation:-.13},{x:8.25,z:-25.2,radius:2.22,depth:1.11,hue:"#5bcaff",texture:2},{x:4.35,z:-36.6,radius:2.1,depth:1,hue:"#e595fa",texture:1}],s=je({stand:!0});No(e,o),_e(e,i,{z:-7,size:1,style:"entrance"}),_e(e,i,{z:-33,size:1.04,style:"atrium"}),j(e,{...Ue,x:-13.4,y:-.38,z:7.6,width:10.25,height:14.4,depth:5.15,rotation:-.21,pool:1,fold:.35}),j(e,{...Ee,edge:"#40dcff",x:15.4,y:-.37,z:9.8,width:8.1,height:5.8,depth:1.4,rotation:.31,shape:"sail",fold:.35}),j(e,{...Ue,x:-9.54,y:-.065,z:-26,width:6.8,height:8.56,depth:2.65,rotation:.29,twist:2.2,fold:.37}),j(e,{...Ae,x:-9.13,y:.035,z:-23.65,width:6.13,height:6.65,depth:2.48,rotation:.26,shape:"sail",opacity:.72,order:12,ink:"#4c32fa",middle:"#fb3cd4",edge:"#b7daff",fold:.77}),j(e,{...Ae,x:-10.3,y:.075,z:-22.45,width:4.94,height:4.28,depth:2.05,rotation:.16,shape:"curl",opacity:.49,order:13,edge:"#cfc1ff",fold:.56}),j(e,{...Ee,x:14.3,y:-.12,z:-27,width:7.15,height:8.15,depth:2.55,rotation:-.38,shape:"cyan",fold:.52}),j(e,{...Vt,x:14.49,y:.025,z:-24.95,width:5.55,height:5.34,depth:2.31,rotation:-.37,shape:"curl",opacity:.78,order:12,fold:.83}),j(e,{...Ee,x:15.82,y:.06,z:-24.1,width:3.75,height:3.73,depth:1.72,rotation:-.29,shape:"sail",opacity:.59,order:13,fold:.44}),j(e,{...ot,x:-12.3,y:-.03,z:-36.8,width:6.25,height:7.4,depth:2.5,rotation:.32,shape:"crest"}),j(e,{...ot,x:-11.15,y:.02,z:-34.85,width:4.9,height:5.05,depth:1.9,rotation:.3,shape:"cyan",opacity:.69,order:12,edge:"#a4e2ff",fold:.58}),j(e,{...Ue,x:3.75,y:-.02,z:-40.4,width:5,height:5.6,depth:1.6,rotation:.23}),j(e,{...Ae,x:4.5,y:.14,z:-38.4,width:3.15,height:4.3,depth:1.55,rotation:-.26,shape:"sail",opacity:.72,order:11,edge:"#bce6ff",fold:.74}),j(e,{...ot,x:19,y:-.12,z:-43,width:7.4,height:8.5,depth:2.1,rotation:-.25});for(const f of a)gt(e,f,t,s);_e(e,o,{z:-47,size:.72,style:"collection"});const{supports:r,frames:d,alcoves:h}=jo(e,i,s,n),l=Ro(e);return{reflection:Wo(e,[...a,...r]),frames:d,alcoves:h,chamber:l}}const It=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function _o(e){if(!e.extensions.has("EXT_color_buffer_float"))return{resize(){},render:(h,l)=>e.render(h,l)};const t=new Ct(1,1,{type:Ot,samples:2}),n=new Ct(1,1,{type:Ot,depthBuffer:!1}),o=new Dt,i=new co,a=new Nt;a.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3)),a.setAttribute("uv",new He([0,0,2,0,0,2],2));const s=new me({vertexShader:It,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{source:{value:t.texture},texel:{value:new ee}},fragmentShader:`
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
    `}),r=new me({vertexShader:It,depthTest:!1,depthWrite:!1,uniforms:{source:{value:t.texture},glow:{value:n.texture}},fragmentShader:`
      uniform sampler2D source, glow;
      varying vec2 vUv;
      void main() {
        vec3 c = texture2D(source, vUv).rgb;
        c += texture2D(glow, vUv).rgb * .23;
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        float luminance = dot(gl_FragColor.rgb, vec3(.2126,.7152,.0722));
        gl_FragColor.rgb = clamp(mix(vec3(luminance),gl_FragColor.rgb,1.22),0.,1.);
        #include <colorspace_fragment>
      }
    `}),d=new Ft(a,s);return d.frustumCulled=!1,o.add(d),{resize(h,l){t.setSize(h,l);const f=Math.max(1,Math.round(h/5)),u=Math.max(1,Math.round(l/5));n.setSize(f,u),s.uniforms.texel.value.set(1/f,1/u)},render(h,l){const f=e.getRenderTarget();e.setRenderTarget(t),e.render(h,l),d.material=s,e.setRenderTarget(n),e.render(o,i),d.material=r,e.setRenderTarget(f),e.render(o,i)}}}const de=(e,t,n)=>Math.max(t,Math.min(n,e)),Vo=3.9,Ho=3.65,qo=3.25;class $o{constructor(){this.position=0,this.target=0,this.auto=!1,this.velocity=0}go(t){this.target=de(t,0,1),Math.sign(this.target-this.position)!==Math.sign(this.velocity)&&(this.velocity=0),this.auto=!0}pause(){this.auto=!1,this.target=this.position,this.velocity=0}scrub(t){(this.auto||t*(this.target-this.position)<0)&&(this.target=this.position),this.auto=!1;const n=Math.max(65,nt(this.position)),o=de(t,-180,180)*.024,i=qo/n;this.target=de(this.target+o/n,Math.max(0,this.position-i),Math.min(1,this.position+i)),this.velocity=0}tick(t,n=!1){const o=de(t,0,.08),i=this.target-this.position;if(n||Math.abs(i)<3e-5){this.position=this.target,this.pause();return}if(!this.auto){const l=Ho*o/nt(this.position);this.position+=de(i*(1-Math.exp(-o*7)),-l,l);return}const a=Math.sign(i),s=Vo/nt(this.position),r=Math.sqrt(.14*Math.abs(i)),d=a*Math.min(s,r);this.velocity+=(d-this.velocity)*(1-Math.exp(-o*5));const h=a*Math.min(Math.abs(this.velocity*o),s*o,Math.abs(i));this.position+=h,this.position===this.target&&this.pause()}}const Go=[{t:0,position:[0,2.57,24],look:[0,5.95,-16]},{t:.15,position:[1.2,2.55,14.4],look:[2,4.56,-18]},{t:.27,position:[3.05,2.53,4.3],look:[3.2,4.42,-26]},{t:.38,position:[3.65,2.48,-4.2],look:[2.5,5.1,-28]},{t:.49,position:[2.3,2.47,-8.1],look:[.9,5.14,-33]},{t:.58,position:[.85,2.48,-13],look:[.4,5.6,-44]},{t:.68,position:[-.55,2.49,-21],look:[2.4,4.63,-46]},{t:.76,position:[1.5,2.48,-30],look:[4,4.41,-52]},{t:.83,position:[-3.2,2.47,-37.5],look:[.75,3.76,-61]},{t:.91,position:[-1.1,2.48,-44.8],look:[.9,3.2,-64]},{t:.96,position:[1.5,2.49,-51.3],look:[1,2.96,-66]},{t:1,position:[1.25,2.51,-55],look:[1,2.8,-64]}],Xo=B.filter(e=>e.z!==void 0).map((e,t)=>{const n=[.65,-.2,1.3,1.95,.45,-.3,1.1][t],o=t%2===0?-.9:1.6;return{t:e.at,position:[n,2.5,e.z],look:[o,4.1,e.z-21]}}),J=[...Go.map(e=>({...e,t:e.t*$e})),...Xo,{t:.982,position:[-.15,2.45,-171],look:[-.65,3.9,-195]},{t:.993,position:[-.95,2.24,-183.5],look:[.28,3.4,-209]},{t:1,position:[-1.34,1.67,-189],look:[.8,3.38,-215]}];function nt(e){const t=de(e-.001,0,1),n=de(e+.001,0,1),o=ct(t).position,i=ct(n).position;return Math.max(1,Math.hypot(...o.map((a,s)=>i[s]-a))/(n-t))}function Bt(e,t,n){const o=J[e],i=J[e+1],a=J[Math.max(0,e-1)],s=J[Math.min(J.length-1,e+2)],r=t*t,d=r*t,h=i.t-o.t;return o[n].map((l,f)=>{const u=i[n][f],g=(u-a[n][f])/(i.t-a.t),b=(s[n][f]-l)/(s.t-o.t);return(2*d-3*r+1)*l+(d-2*r+t)*h*g+(-2*d+3*r)*u+(d-r)*h*b})}function ct(e){e=de(e,0,1);const t=Math.min(J.length-2,J.findIndex((o,i)=>i===J.length-1||o.t>e)-1),n=(e-J[t].t)/(J[t+1].t-J[t].t);return{position:Bt(t,n,"position"),look:Bt(t,n,"look")}}const qt="What if the materials of the future were not manufactured, but grown?",lt={"known-biopigment":{label:"THE KNOWN COLLECTION",heading:"BIOPIGMENTS & BIO-COLOUR",paragraphs:["Biopigments are colour-producing compounds synthesised by living organisms or obtained from biological sources. They can be produced by bacteria, fungi, microalgae, plants and animals. In this collection, our primary focus is on pigments produced by microorganisms and their potential as alternatives to synthetic colourants.","Unlike conventional synthetic dyes, microbial pigments can be produced through controlled cultivation and fermentation. Their production may use renewable feedstocks, and some have additional biological functions, such as antioxidant activity, UV protection or antimicrobial activity."],art:[{src:"/post-human-material-library/exhibits/introductions/known-biopigment.jpg",alt:"A collection of violet, red, blue and golden pigment studies arranged with glassware and swatches"}]},"known-biomaterial":{label:"THE KNOWN COLLECTION",heading:"BIOMATERIALS & BIOCOMPOSITES",paragraphs:["Biomaterials are materials derived from biological sources, produced through biological processes, or designed to interact with biological systems. They may be composed of naturally occurring polymers, proteins, polysaccharides, microbial products, cells or combinations of biological and non-biological components.","This collection focuses on materials that can be grown, extracted, assembled or biofabricated using living systems and biological building blocks.","A biocomposite combines two or more components, often a biological matrix and a reinforcing phase to create a material with properties that its individual components may not possess."],art:[{src:"/post-human-material-library/exhibits/introductions/known-biomaterial.jpg",alt:"A worktable of biological materials, including translucent membranes, fibrous samples and porous composites"}]},"known-biotextile":{label:"THE KNOWN COLLECTION",heading:"BIOTEXTILES & BIOFASHION",paragraphs:["Textiles have long been shaped by the materials we extract from nature. This section explores the intersection of biology, material science and fashion, bringing together textiles produced by microorganisms, fungal networks, marine organisms and bioengineered proteins. From bacterial cellulose and mycelium-based leather to recombinant silk, this collection examines how living systems are reshaping the way we think about fabric, function and form. Moving between experimentally demonstrated materials and emerging design possibilities, it imagines a future in which fashion is not simply manufactured, but grown, cultivated and reimagined through biology."],art:[{src:"/post-human-material-library/exhibits/reference/bio-tex-003.jpg",alt:"A garment study showing uses of recombinant spider silk"},{src:"/post-human-material-library/exhibits/reference/bio-tex-004.jpg",alt:"A garment study exploring alginate-based textile fibres"}]},"future-biopigment":{label:"THE 2086 COLLECTION · BIOPIGMENTS & BIO-COLOUR",heading:"NECROCHROME — The Final Bloom",paragraphs:[],art:[lo]},"future-biomaterial":{label:"THE 2086 COLLECTION · BIOMATERIALS & BIOCOMPOSITES",heading:"MEERAS — میراث",paragraphs:["MEERAS reimagines the Pakhtun tradition of intergenerational jewellery inheritance through microbial biomineralisation. Situated in 2086, the project envisions a future in which women inherit an ancestral gold Guluband alongside a living microbial culture capable of producing ornamental minerals.","Each generation cultivates a personalized biomineralised bead, contributing to an evolving heirloom that embodies cultural identity, individual expression and biological continuity."],art:[{src:"/post-human-material-library/exhibits/introductions/future-biomaterial.jpg",alt:"A richly ornamented Pakhtun Guluband, the starting point for MEERAS"}]},"future-biotextile":{label:"THE 2086 COLLECTION · BIOTEXTILES & BIOFASHION",heading:"TERRAFORM — The Climate We Wear",paragraphs:["In a speculative world of 2086, intensifying heat extremes increasingly influence how people travel, work, dress and participate in public life. The ability to inhabit outdoor environments becomes dependent on access to shade, cooling infrastructure and thermal protection.","The project imagines clothing as the smallest unit of climate-responsive architecture.","TERRAFORM explores the relationship between climate adaptation and thermal inequality, questioning whether thermal protection should be treated as a luxury or a basic human necessity."],art:[{src:"/post-human-material-library/exhibits/introductions/future-biotextile.jpg",alt:"TERRAFORM concept illustration of a layered garment for a hot climate"}]}},Yo={"BIO-001":{title:"BIO-001 · Violacein",description:"Colour: Deep violet/purple"},"BIO-002":{title:"BIO-002 · Prodigiosin",description:"Colour: Red to crimson"},"BIO-003":{title:"BIO-003 · Indigoidine",description:"Colour: Blue"},"BIO-004":{title:"BIO-004 · Microbial carotenoids",description:"Colour: Yellow, orange and red"},"BIO-005":{title:"BIO-005 · Microbial melanin",description:"Colour: Brown to black"},"BIO-006":{title:"BIO-006 · Phycocyanin",description:"Colour: Brilliant blue"},"BIO-007":{title:"BIO-007 · Fungal polyketide pigments",description:"Colour: Yellow, orange and red"},"BIO-MAT-001":{title:"BIO-MAT-001 · Bacterial cellulose",description:"Material class: Polysaccharide"},"BIO-MAT-002":{title:"BIO-MAT-002 · Mycelium-based composites",description:"Material class: Fungal biocomposite"},"BIO-MAT-003":{title:"BIO-MAT-003 · Alginate",description:"Material class: Anionic polysaccharide"},"BIO-MAT-004":{title:"BIO-MAT-004 · Chitosan",description:"Material class: Amino polysaccharide"},"BIO-MAT-005":{title:"BIO-MAT-005 · Collagen biomaterials",description:"Material class: Fibrous structural protein"},"BIO-MAT-006":{title:"BIO-MAT-006 · Silk fibroin",description:"Material class: Fibrous structural protein"},"BIO-MAT-007":{title:"BIO-MAT-007 · Starch-based bioplastics",description:"Material class: Plant polysaccharide-based material"},"BIO-MAT-008":{title:"BIO-MAT-008 · Bacterial cellulose–chitosan composites",description:"Composition: Bacterial cellulose + chitosan."},"BIO-MAT-009":{title:"BIO-MAT-009 · Keratin biomaterials",description:"Biological sources: Wool, feathers, hair and other keratin-rich tissues."},"BIO-TEX-001":{title:"BIO-TEX-001 · Bacterial Cellulose",description:"Experimentally demonstrated"},"BIO-TEX-002":{title:"BIO-TEX-002 · Mycelium-Based Leather",description:"Experimental and commercial development"},"BIO-TEX-003":{title:"BIO-TEX-003 · Recombinant Spider Silk",description:"Advanced research and commercial development"},"BIO-TEX-004":{title:"BIO-TEX-004 · Alginate-Based Textile Fibres",description:"Established specialised fibre technology"},"BIO-TEX-005":{title:"BIO-TEX-005 · Chitosan-Functionalised Textiles",description:"Research and textile finishing applications"}},Ko=po.list(),$t=new Map(ho.map(e=>[e.id,e])),I=e=>document.getElementById(e),Jo={entrance:"The Post-Human Material Library",atrium:qt};function ce(e){return e.title||e.collection==="future"&&ht[e.category]?.name||$t.get(e.category).title}function Gt(e){if(!e.category)return[];const t=go(Ko,e.collection,e.category);if(e.collection==="future")return t;const n={biopigment:/^BIO-\d/,biomaterial:/^BIO-MAT-/,biotextile:/^BIO-TEX-/}[e.category];return t.filter(o=>n.test(o.archive)).sort((o,i)=>o.archive.localeCompare(i.archive))}function _(e,t,n){const o=document.createElement(e);return t&&(o.textContent=t),n&&(o.className=n),o}function At(e,t=!1){const n=_("img");return n.src=e.image.src,n.alt=e.image.alt,n.loading=t?"eager":"lazy",n.decoding="async",n.onerror=()=>n.replaceWith(_("span","Image unavailable","no-art")),n}function Et(e,t){const n=_("dl");for(const[o,i]of t){if(!i)continue;const a=_("div");a.append(_("dt",o),_("dd",i)),n.append(a)}e.append(n)}function Qo(e,t,n,o){const i=I("specimen-rail"),a=I("collection-shelf"),s=I("record-dialog"),r=I("record-figure"),d=I("record-details"),h=I("record-design"),l=I("record-landscape"),f=I("project-views"),u=I("record-title"),g=s.querySelector(".record-layout"),b=I("previous-material"),v=I("next-material"),x=I("section-introduction"),p=I("chapter-copy");let M,O;function k(m){O=m,h.setAttribute("aria-pressed",String(m==="design")),l.setAttribute("aria-pressed",String(m==="landscape")),d.replaceChildren();const z=M;z.editorial?d.append(fo(z.editorial)):z.collection==="known"?(d.append(_("p",z.evidence,"eyebrow")),Et(d,uo(z))):(m==="design"&&d.append(_("p",z.summary,"record-summary")),Et(d,m==="design"?z.design:z.landscape))}function L(m,z){const W=M.artwork?.[m]||M.image;r.setAttribute("aria-label",W.alt),r.replaceChildren(...z?[]:[At({image:W},!0)]),Array.from(f.children).forEach((q,Y)=>q.setAttribute("aria-pressed",String(Y===m)))}function E(m,{index:z,total:W,upcoming:q,hasArtwork:Y,artIndex:V}){const re=document.activeElement;M=m,s.classList.toggle("editorial-record",!!m.editorial),m.artwork?s.dataset.project=m.id:delete s.dataset.project,I("record-kicker").textContent=m.editorial?"The 2086 Collection":m.artwork?m.evidence:`${m.archive} · ${z+1} of ${W}`,u.textContent=m.name,f.hidden=!m.artwork||m.artwork.length<2,f.replaceChildren(...(m.artwork||[]).map((he,R)=>{const se=_("button",he.label);return se.type="button",se.onclick=()=>o(R),se})),r.hidden=!!m.editorial,L(V,Y),b.disabled=z===0,b.hidden=W===1,v.hidden=z===W-1&&!q,v.textContent=z<W-1?"Next specimen":`Next: ${q||""}`,h.hidden=l.hidden=m.collection!=="future"||!!m.editorial,h.textContent=m.artwork?"Ideation":"Speculative design",k("design"),s.open?(re===b&&b.disabled||re===v&&v.hidden)&&u.focus({preventScroll:!0}):(s.show(),u.focus({preventScroll:!0})),g.scrollTop=0}function H(m){const z=m.collection&&mo[m.collection],W=$t.get(m.category),q=I("chapter-description"),Y=I("title");if(document.body.classList.toggle("collection-stop",!!z),m.side?document.body.dataset.exhibitSide=m.side<0?"left":"right":delete document.body.dataset.exhibitSide,I("chapter").textContent=W?z.title:ce(m),I("chapter").hidden=m.id==="reflection"||m.id==="entrance",m.id==="atrium"){const R="but grown?";Y.replaceChildren(qt.slice(0,-R.length),_("em",R,"opening-emphasis"))}else Y.textContent=Jo[m.id]||ce(m);q.textContent=m.id==="atrium"?"":W?m.collection==="future"?W.futureDescription:W.description:z?.subtitle||m.description||"",q.hidden=!q.textContent;const V=lt[m.id],re=m.collection==="future"&&ht[m.category];re?p.dataset.project=re.id:delete p.dataset.project,x.hidden=!V?.paragraphs.length,p.tabIndex=V?0:-1,p.scrollTop=0,document.body.classList.toggle("section-gallery",!!V),V&&(I("chapter").textContent=V.label,Y.textContent=V.heading,q.hidden=!0,I("intro-premise").replaceChildren(...V.paragraphs.map(R=>_("p",R))),I("chapter").hidden=!!re?.editorial);const he=Gt(m);a.hidden=!he.length,i.replaceChildren(...he.map((R,se)=>{const D=_("button",null,"specimen-card");D.type="button";const ve=Yo[R.archive],Le=R.editorial?"Open exhibit":ve?.title||`${R.archive} · ${R.name}`,Me=R.editorial?"":ve?.description||R.cardDescription;return D.classList.toggle("project-card",!!R.artwork),D.append(_("span",null,"card-art"),_("strong",Le)),Me&&D.append(_("span",Me,"card-description")),D.firstElementChild.append(At(R,se<3)),D.onclick=()=>e(R,D),D})),i.scrollLeft=0,P()}function P(){I("shelf-back").disabled=i.scrollLeft<2,I("shelf-next").disabled=i.scrollLeft+i.clientWidth>=i.scrollWidth-2}const ie=m=>i.scrollBy({left:m*i.clientWidth*.85,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return i.addEventListener("scroll",P,{passive:!0}),new ResizeObserver(P).observe(i),I("shelf-back").onclick=()=>ie(-1),I("shelf-next").onclick=()=>ie(1),I("close-record").onclick=t,b.onclick=()=>n(-1),v.onclick=()=>n(1),s.addEventListener("cancel",m=>{m.preventDefault(),t()}),h.onclick=()=>{O!=="design"&&k("design")},l.onclick=()=>{O!=="landscape"&&k("landscape")},{fill:H,dialog:s,showRecord:E,showArtwork:L}}const A=e=>document.getElementById(e),it=A("space"),ze=A("map-dialog"),at=A("feedback-dialog"),We=A("leave-reflection"),oe=A("chapter-copy"),fe=A("next"),Rt=A("back"),Ve=A("quality"),Lt=A("pause"),Zo=A("progress"),Pt=A("cancel-visit"),De=matchMedia("(prefers-reduced-motion: reduce)"),we=matchMedia("(max-width: 700px)"),en=matchMedia("(max-width: 820px)"),tn=matchMedia("(pointer: coarse)");async function on(){const e="/post-human-material-library/bio-pop/art/atrium-studies.jpg";try{const t=await new jt().loadAsync(e);return t.colorSpace=qe,Array.from({length:3},(n,o)=>{const i=t.clone();return i.offset.set((o+.01)/3,.16),i.repeat.set(.98/3,.68),i.anisotropy=4,i.needsUpdate=!0,i})}catch{return[]}}async function nn(){const e=on(),t=new vo({canvas:it,antialias:!0,powerPreference:"high-performance"});t.toneMapping=bo,t.toneMappingExposure=1.14;const n=new Dt;n.background=new dt("#32255b");const o=new wo(56,1,.1,120),i=await e,a=_o(t),s=new ee,r=new $o,d=xo(),h=B.find(c=>c.id===location.hash.slice(1));h&&(r.position=r.target=h.at);let l=-1,f=null,u=performance.now(),g=!0,b=null,v=we.matches||innerHeight<700,x=0,p=null,M=null,O=null;const k=Qo(m,V,Y,q),L={},E=new jt;for(const c of B){const w=lt[c.id]?.art[0];if(!w)continue;const y=E.load(w.src,S=>{const U=P.find(K=>K.id===c.id),[$,Q]=Tt(S.image.width/S.image.height,3.7,3.1);U.print.scale.set($,Q,1),U.rim.scale.set(($+.34)/4.05,(Q+.35)/2.96,1),U.mat.scale.set(($+.21)/3.92,(Q+.22)/2.83,1),g=!0});y.colorSpace=qe,L[c.id]=y}const{reflection:H,frames:P,alcoves:ie,chamber:ae}=Uo(n,{artwork:i,prints:L});yo(A("feedback-form")),We.onclick=()=>at.showModal(),A("close-feedback").onclick=()=>at.close();function m(c,w){if(p||l<0)return;const y=ie.get(B[l].id);if(!y)return;r.pause(),b=null;const S=Gt(B[l]),U={records:S,index:-1,section:l,trigger:w,place:y,origin:he(r.position),progress:0,target:1,pending:!1,shown:!1,fade:1,texture:null};p=U,document.body.classList.add("visiting-specimen"),z(U,S.findIndex($=>$.id===c.id))}function z(c,w,y=0){c.pending=!0;const S=c.place.image;if(!S){c.index=w,c.artIndex=y,c.pending=!1,g=!0;return}const U=c.records[w],$=U.artwork?.[y]||U.image,Q=c.index===w,K=G=>{if(p!==c||c.target===0){G?.dispose();return}if(c.texture?.dispose(),c.texture=G,c.index=w,c.artIndex=y,c.pending=!1,S.material.map=G,S.material.needsUpdate=!0,S.visible=!!G,G){G.colorSpace=qe;const[Pe,Fe]=Tt(G.image.width/G.image.height,5.06,3.32);S.scale.set(Pe,Fe,1),c.place.surround.scale.set((Pe+.38)/5.44,(Fe+.31)/3.68,1),c.fade=De.matches?1:0,S.material.opacity=c.fade}c.progress===1&&(Q?k.showArtwork(y,!!G):W(c)),g=!0};E.load($.src,K,void 0,()=>K(null)),g=!0}function W(c){const w=B[c.section+1];k.showRecord(c.records[c.index],{index:c.index,total:c.records.length,upcoming:w&&ce(w),hasArtwork:!c.place.image||!!c.texture,artIndex:c.artIndex}),c.shown=!0}function q(c){!p||p.pending||p.target===0||p.artIndex===c||z(p,p.index,c)}function Y(c){if(!p||p.pending||p.target===0)return;const w=p.index+c;w>=0&&w<p.records.length?z(p,w):c>0&&B[p.section+1]&&D(p.section+1)}function V(){p&&(k.dialog.open&&k.dialog.close(),p.target=0,g=!0)}function re(c){if(!p)return;if(p.fade<1&&(p.fade=De.matches?1:Math.min(1,p.fade+c/.21),p.place.image.material.opacity=p.fade),p.progress===1&&p.target===1){!p.pending&&!p.shown&&W(p);return}const w=Math.sign(p.target-p.progress);if(p.progress=De.matches?p.target:X.clamp(p.progress+w*c/3.65,0,1),p.progress!==0||p.target!==0)return;const y=p;if(p=null,y.place.image&&(y.place.image.visible=!1,y.place.image.material.map=null,y.place.image.material.needsUpdate=!0),y.texture?.dispose(),document.body.classList.remove("visiting-specimen"),M!==null){const S=M;M=null,D(S)}else requestAnimationFrame(()=>{p||y.trigger.focus({preventScroll:!0})})}function he(c){const w=ct(c),y=B[rt(c)],S=en.matches&&P.find(K=>K.id===y.id);if(!S)return{...w,shift:0};const U=1-X.smoothstep(Math.abs(y.at-c),.008,.028),$=S.mount.position.toArray(),Q=w.look.map((K,G)=>X.lerp(K,$[G],U));return{...w,look:Q,shift:.25*U}}Pt.onclick=V;function R(c){v=c,H.getRenderTarget().setSize(v?384:640,v?256:384);const y=Math.min(devicePixelRatio,v?1:1.5,Math.sqrt((v?21e5:38e5)/(innerWidth*innerHeight)));t.setPixelRatio(y),t.setSize(innerWidth,innerHeight,!1),t.getDrawingBufferSize(s),a.resize(s.x,s.y),Ve.setAttribute("aria-pressed",String(v)),Ve.textContent=v?"Full quality":"Light mode",x=0,g=!0}function se(){R(v),o.aspect=innerWidth/innerHeight}function D(c){if(p){M=c,V();return}f=c,O=c,r.go(B[c].at),g=!0}function ve(c){!c||p||(r.scrub(c),g=!0)}fe.onclick=()=>D(Ze(r.position,1)),Rt.onclick=()=>D(Ze(r.position,-1)),A("reset").onclick=c=>{c.preventDefault(),D(0)},Lt.onclick=()=>{r.pause(),g=!0},Ve.onclick=()=>R(!v),A("map").onclick=()=>{r.pause(),g=!0,ze.showModal()},A("close").onclick=()=>ze.close();const Le=B.map((c,w)=>{const y=document.createElement("button");return y.type="button",y.dataset.stop=c.id,y.textContent=c.collection==="known"&&c.category?`Known · ${ce(c)}`:ce(c),y.onclick=()=>{ze.close(),D(w)},y});A("map-stops").append(...Le);const Me=A("project-directory");B.forEach((c,w)=>{const y=c.collection==="future"&&ht[c.category];if(!y)return;const S=document.createElement("button");S.type="button",S.dataset.project=y.id,S.textContent=y.name,S.onclick=()=>D(w),Me.append(S)});const Ye=()=>ze.open||at.open||p!==null;addEventListener("hashchange",()=>{const c=B.findIndex(w=>w.id===location.hash.slice(1));c>=0&&D(c)}),addEventListener("wheel",c=>{if(Ye()||c.ctrlKey||c.target.closest?.(".section-gallery #chapter-copy")||Math.abs(c.deltaX)>Math.abs(c.deltaY))return;if(oe.contains(c.target)&&oe.scrollHeight>oe.clientHeight+2){const y=oe.scrollHeight-oe.clientHeight;if(c.deltaY>0?oe.scrollTop<y-1:oe.scrollTop>1)return}c.preventDefault();const w=c.deltaMode===1?16:c.deltaMode===2?innerHeight:1;ve(c.deltaY*w)},{passive:!1}),it.addEventListener("touchstart",c=>{b=c.touches.length===1?c.touches[0].clientY:null},{passive:!0}),it.addEventListener("touchmove",c=>{if(b===null||c.touches.length!==1)return;const w=c.touches[0].clientY;ve((b-w)*2.4),b=w},{passive:!0}),addEventListener("keydown",c=>{if(p&&!ze.open&&c.key==="Escape"){c.preventDefault(),V();return}if(Ye()||c.target.closest?.(".section-gallery #chapter-copy")||c.altKey||c.metaKey||c.ctrlKey)return;if(c.key==="Escape"&&r.auto){r.pause(),g=!0;return}const w={ArrowDown:110,ArrowUp:-110,PageDown:180,PageUp:-180};c.key in w&&(c.preventDefault(),ve(w[c.key]))}),document.addEventListener("visibilitychange",()=>{u=performance.now(),g=!0});const Xt=tn.matches?"Swipe to travel":"Scroll to walk";addEventListener("resize",se),se();function vt(c){requestAnimationFrame(vt);const w=(c-u)/1e3;u=c,r.position<.997||r.target<.997?(d.reset(),We.hidden=!0):We.hidden&&r.position>=1-3e-5&&!r.auto&&!Ye()&&!document.hidden&&(We.hidden=!d.tick(w));const y=p&&(p.progress!==p.target||p.fade<1||p.target===1&&!p.pending&&!p.shown)||r.auto||Math.abs(r.target-r.position)>0;if(document.hidden||!g&&!y)return;!v&&y&&(x=w>.035?x+1:Math.max(0,x-1),x>100&&R(!0));const S=Math.max(0,Math.min(w,.08));p?re(S):r.tick(S,De.matches);const{position:U,look:$,shift:Q}=p?ko(p.origin,p.place.layout,p.progress):he(r.position);o.position.set(...U),ae.update(U[2],E,()=>{g=!0});for(const{mount:be,materials:ke}of P){const Ce=Math.abs(be.position.z-o.position.z),Oe=1-X.smoothstep(Ce,22,34);be.visible=Oe>.01;for(const Qe of ke)Qe.opacity=Oe}const K=r.position/$e,G=we.matches?1.7*Math.max(0,1-K/.48):0,Pe=we.matches?0:X.clamp((1.65-o.aspect)*1.8,0,.65);o.lookAt($[0]+(p?0:G),$[1]+(p?0:Pe),$[2]);const Fe=we.matches?74:X.clamp(X.radToDeg(2*Math.atan(Math.tan(X.degToRad(31.25))*(16/9)/o.aspect)),31,83),Yt=we.matches?0:3*Math.exp(-Math.pow((K-.58)/.19,4));if(o.fov=Fe+Yt,p){const{x:be,y:ke,scale:Ce}=p.place.mount?Co(o.aspect,we.matches):{x:0,y:0,scale:1},Oe=X.smoothstep(p.progress,.48,1);p.place.mount?.scale.setScalar(Ce);const Qe=X.lerp(p.origin.shift,ke,Oe);o.setViewOffset(innerWidth,innerHeight,be*innerWidth*Oe,Qe*innerHeight,innerWidth,innerHeight)}else Q?o.setViewOffset(innerWidth,innerHeight,0,Q*innerHeight,innerWidth,innerHeight):o.view?.enabled&&o.clearViewOffset();o.updateProjectionMatrix(),o.updateMatrixWorld(),Zo.style.transform=`scaleX(${r.position})`;const Ke=!!p||Math.abs(r.target-r.position)>.005,Z=rt(r.position),bt=B[Z].id==="atrium"&&!r.auto&&!p;if(document.body.classList.toggle("travelling",Ke&&!bt),oe.inert=Ke&&!bt,Lt.hidden=!r.auto,Pt.hidden=!p||k.dialog.open||p.target===0,Z!==l){l=Z,document.body.dataset.stop=B[l].id,Me.hidden=B[l].id!=="future",k.fill(B[l]);const be=lt[B[l].id]?.art[0];A("cover-description").textContent=be?.alt||"",Le.forEach((ke,Ce)=>ke.setAttribute("aria-current",Ce===l?"step":"false"))}!p&&!r.auto&&O!==null&&(Z===O&&!Ke&&A("title").focus({preventScroll:!0}),O=null),fe.hidden=Z===B.length-1,Rt.hidden=Z===0;const Je=ce(B[Ze(r.position,1)]),wt=Z===0?"Enter the library":Z===1?"To the Known Collection":Je==="Reflection Chamber"?"To the Reflection Chamber":"Next";fe.textContent!==wt&&(fe.textContent=wt),fe.title=Je,fe.setAttribute("aria-label",Z<=1?fe.textContent:`Next: ${Je}`);const yt=A("location"),xt=p?"Specimen alcove":r.auto&&f!==null?`To ${ce(B[f])}`:ce(B[Z]);yt.textContent!==xt&&(yt.textContent=xt);const Mt=p?p.target===0?"Returning to the gallery":k.dialog.open?"":"Entering the alcove":Xt;A("hint").textContent!==Mt&&(A("hint").textContent=Mt),a.render(n,o),g=!1}requestAnimationFrame(vt)}nn().catch(e=>{console.error(e),oe.hidden=!0,A("map").hidden=!0,Ve.hidden=!0,A("fallback").hidden=!1});

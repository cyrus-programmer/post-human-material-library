import{f as bo,M as Yt,B as Kt,F as Xe,V as Jt,a as Ne,G as ke,b as Qt,c as re,D as se,S as he,C as Ce,d as Ze,e as ee,m as wo,O as yo,P as et,I as xo,l as We,g as Ye,h as G,i as Mo,j as yt,k as Zt,W as gt,n as ko,o as Co,L as zo,R as So,p as Dt,q as eo,r as To,s as Oo,t as Io,u as Bo,H as Ft,v as Ao,w as Eo,x as Lo,y as Ro,z as Po,A as xt,E as Do,J as Fo,K as No,N as Wo,Q as Uo,T as _o,U as jo,X as to,Y as Vo,Z as Ho}from"./navigation-CxsIVAnG.js";const Ke=.46,z=[{id:"entrance",at:0,title:"Entrance"},{id:"atrium",at:.58*Ke,title:"Central Atrium"},{id:"known",at:Ke,title:"The Known Collection",collection:"known"},{id:"known-biopigment",at:.535,z:-69,side:-1,collection:"known",category:"biopigment"},{id:"known-biomaterial",at:.615,z:-84,side:1,collection:"known",category:"biomaterial"},{id:"known-biotextile",at:.69,z:-99,side:-1,collection:"known",category:"biotextile"},{id:"future",at:.76,z:-112,title:bo.title,collection:"future"},{id:"future-biopigment",at:.835,z:-127,side:1,collection:"future",category:"biopigment",readingRoom:!0},{id:"future-biomaterial",at:.915,z:-141,side:-1,collection:"future",category:"biomaterial",readingRoom:!0},{id:"future-biotextile",at:.967,z:-155,side:1,collection:"future",category:"biotextile",readingRoom:!0},{id:"reflection",at:1,entry:.979,title:"Reflection Chamber",description:"Take a moment to sit with what you’ve seen."}];function Je(e){const t=z.findIndex((o,n)=>n>0&&e<(o.entry??(o.at+z[n-1].at)/2));return t<0?z.length-1:t-1}function oo(e,t=Je(e)){const o=z[t];if(!o.collection)return!0;const n=z[t+(e<o.at?-1:1)];return Math.abs(e-o.at)<=Math.abs(n.at-o.at)*.3}function lt(e,t){const o=Je(e);return(z[o].at-e)*t>0&&!oo(e,o)?o:Math.max(0,Math.min(z.length-1,o+Math.sign(t)))}const vt=(e,t,o)=>Math.min(o,Math.max(t,e)),_e=(e,t,o)=>e+(t-e)*o,dt=e=>vt(e,0,1)**2*(3-2*vt(e,0,1));function $o(e){return{side:e.side,center:e.z-2.85,mouth:8.8,end:25.9,stop:13.4,exhibit:20.2,imageHeight:3.06}}function qo(e,t,o){const n=dt(o),a=dt(n/.54),r=dt(n/.7),s=[t.side*t.exhibit,t.imageHeight,t.center];return{position:[_e(e.position[0],t.side*t.stop,n),_e(e.position[1],2.25,n),_e(e.position[2],t.center,a)],look:e.look.map((d,l)=>_e(d,s[l],r))}}function Go(e,t){return{x:t?0:-.2,y:t?.242:.012,scale:t?vt(e/.53,.46,1):Math.min(1,e/.84)}}function Nt(e,t,o){return[Math.min(t,o*e),Math.min(o,t/e)]}function F(e,t,o){const n=[],a=[],r=[];for(let d=0;d<=t;d++)for(let l=0;l<=e;l++){const i=l/e,h=d/t;if(n.push(...o(i,h)),a.push(i,h),d<t&&l<e){const p=d*(e+1)+l,u=p+e+1;r.push(p,u,p+1,p+1,u,u+1)}}const s=new Kt;return s.setAttribute("position",new Xe(n,3)),s.setAttribute("uv",new Xe(a,2)),s.setIndex(r),s.computeVertexNormals(),s}function T(e,t,o){const n=new Yt(t,o);return e.add(n),n}const S=Math.PI,{lerp:ae,smoothstep:Xo}=G,Pe=-170.5,Re=-215.5,no=new Jt(.6,.76,-.35).normalize(),bt=512,tt=[{x:-6.1,z:-182.4,w:2.55,d:3.9,count:12},{x:6.7,z:-187,w:2.64,d:4.55,count:13},{x:-6.2,z:-198.7,w:2.5,d:4.15,count:13},{x:6.9,z:-203,w:2.6,d:3.8,count:12},{x:.8,z:-212.4,w:4.5,d:1.85,count:13}],io=[{x:-3.28,z:-189.35,length:2.32,depth:.86,angle:-1.12},{x:5.1,z:-194.9,length:2.05,depth:.84,angle:.99},{x:1.45,z:-205.8,length:2.55,depth:.9,angle:-.26,backrest:!0}],ao={x:1.25,z:-200.1,w:1.48,d:2.92},pt=[...[...tt,ao].map(({x:e,z:t,w:o,d:n})=>new Ne(e,t,o,n)),...io.map(({x:e,z:t,length:o,depth:n,angle:a})=>new Ne(e,t,Math.hypot(o*Math.cos(a),n),Math.hypot(o*Math.sin(a),n)))],ot=`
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
`,Mt=`
  uniform sampler2D sunMask;
  uniform mat4 sunProjection;
  uniform vec3 sunDirection;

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
    vec2 lightUV=(sunProjection*vec4(p,1.)).xy*.5+.5;
    float spread=(2.9-.22*clamp(p.y,0.,9.))/${bt}.;
    vec2 d=vec2(spread,0.);
    float blocked=.30*texture2D(sunMask,lightUV).r
      +.175*(texture2D(sunMask,lightUV+d).r+texture2D(sunMask,lightUV-d).r
      +texture2D(sunMask,lightUV+d.yx).r+texture2D(sunMask,lightUV-d.yx).r);
    vec2 crown=(p.xz-p.y*sunDirection.xz/sunDirection.y)*vec2(.64,.47);
    float canopy=.64*noise(crown)+.25*noise(crown*2.6)+.11*noise(crown*5.4);
    float leaves=smoothstep(.35,.68,canopy);
    float daylightPatch=smoothstep(-6.5,1.2,p.x+.21*(p.z+195.));
    return (.12+.88*leaves)*(1.-.87*blocked)*(.70+.30*daylightPatch);
  }
`;function Me(e,t,{floor:o=!1,portal:n=!1,soil:a=!1}={}){return new he({vertexShader:ot,side:se,uniforms:{...e,stoneColor:{value:new Ce(t)},floorShadows:{value:pt}},defines:{FLOOR:Number(o),PORTAL:Number(n),SOIL:Number(a)},fragmentShader:`
      varying vec3 point;
      varying vec3 normalWorld;
      uniform vec3 stoneColor;
      uniform vec4 floorShadows[${pt.length}];
      ${Mt}
      void main() {
        vec3 p=point;
        vec3 n=normalize(normalWorld)*(gl_FrontFacing?1.:-1.);
        float angle=max(.0,dot(n,sunDirection));
        vec3 axes=abs(n);
        float textureGrain=dot(axes,vec3(noise(p.yz*29.),noise(p.xz*29.),noise(p.xy*29.)))/dot(axes,vec3(1.));
        float grain=mix(noise(p.xz*6.3+p.y*.71),textureGrain,.60);
        float light=sun(p);
        float sky=.20+.15*max(0.,n.y);
        vec3 c=stoneColor*(vec3(.79,.92,.92)*sky+angle*light*vec3(.96,.74,.49));
        c+=stoneColor*(.05*grain+.115*smoothstep(0.,5.,p.y));
        #if FLOOR == 1
          c=stoneColor*(vec3(.235,.275,.268)+.035*noise(p.xz*.49)+.035*grain);
          c+=vec3(.54,.374,.203)*light;
          float joint=abs(fract((p.z+.22*p.x)/6.7)-.5);
          c*=.933+.067*smoothstep(.003,.012,joint);
          float shade=0.;
          for(int i=0;i<${pt.length};i++){
            vec4 fixture=floorShadows[i];
            vec2 q=(p.xz-fixture.xy+sunDirection.xz*.42)/fixture.zw;
            shade=max(shade,1.-smoothstep(.60,1.23,length(q)));
          }
          c*=mix(1.,.43,shade)*mix(1.,.70,smoothstep(4.4,10.2,abs(p.x)));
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
    `})}function Wt(e=0){return new he({vertexShader:ot,side:se,transparent:!0,depthWrite:!1,uniforms:{frosting:{value:e}},fragmentShader:`
      varying vec3 point;
      varying vec3 normalView;
      varying vec3 view;
      uniform float frosting;
      void main() {
        float fresnel=pow(1.-abs(dot(normalize(normalView),normalize(view))),5.);
        float rim=1.-smoothstep(.12,1.4,point.y);
        float reflection=exp(-pow((point.z+198.)/10.,2.))*smoothstep(3.,9.,point.x);
        vec3 c=mix(vec3(.24,.34,.31),vec3(.91,.79,.59),reflection);
        gl_FragColor=vec4(c,.013+.15*fresnel+.058*reflection+.034*rim+frosting);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Ae(e,t){const o=(Pe-t)/(Pe-Re),n=e*S,a=Math.cos(n),r=Math.sin(n),s=8.9+1.45*Math.sin(S*o)+.65*Math.sin(4*S*o+.3),d=7.4+1.8*Math.sin(S*o)+.75*Math.sin(3*S*o+.4);return[.85*Math.sin(2*S*o+.25)+Math.sign(a)*Math.abs(a)**.76*s,Math.max(0,r)**.72*(d+.9*a*Math.sin(2*S*o+.6)),t]}function Yo(e,t){const o=Me(t,"#d2c8b4",{portal:!0});T(e,F(82,36,(n,a)=>{const r=Math.sin(S*n),s=Math.cos(S*n),d=Xo(a,.23,1),l=ae(.18+5.15*s,32*s,d),i=ae(5.95*r**.75,21*r**.62,d),h=-171.6+4.3*a-2.16*Math.sin(a*S)+1.9*s*(.44+.56*d);return[l,i,h]}),o)}function Ko(e,t){const o=T(e,F(80,53,(r,s)=>Ae(r,ae(Pe,Re,s))),Wt());o.renderOrder=8;const n=T(e,F(64,14,(r,s)=>{const d=Ae(r,Re+s*.75);return[d[0],d[1]*s,d[2]]}),Wt(.045));n.renderOrder=7;const a=[];for(const[r,s]of[[-173.8,2.9],[-181.1,-2.4],[-190.4,4.1],[-200,-2.8],[-213,2.2]])a.push(T(e,F(72,20,(d,l)=>{const i=S*d,h=2*S*l,p=.19+.49*(1-Math.sin(i))**2+.15*Math.sin(i*2.1)**2,u=r+s*Math.cos(i)+.72*Math.sin(i*2.5),g=Ae(d,Math.min(Pe,Math.max(Re,u))),m=.24+p*.48*Math.cos(h);return[g[0]-Math.cos(i)*m,g[1]-Math.sin(i)*m-.02,g[2]+p*1.65*Math.sin(h)]}),t));a.push(T(e,F(32,98,(r,s)=>{const d=ae(Pe,-215,s),l=.46+.16*Math.sin(2*S*s-.44),i=.04+.055*Math.sin(s*S)**2,h=Ae(l+(2*r-1)*i,d);return h[1]-=.12+.4*Math.sin(S*r)**.68,h}),t));for(const r of[-1,1])T(e,F(14,72,(s,d)=>{const l=ae(-173.4,Re,d),i=.84+.22*Math.sin(d*S*5+.3)+.2*Math.sin(d*S);return[Ae(r<0?1:0,l)[0]-r*(.18+.36*Math.sin(s*S)),i*s,l]}),t);return a.push(T(e,F(88,24,(r,s)=>{const d=S*r,l=2*S*s,i=Math.sin(d),h=Math.cos(d),p=.55+.5*(1-i)**2,u=p*.56*Math.cos(l),g=-.34+7.63*h+.72*Math.sin(2*d)-h*u,m=(7.4+.39*h)*i**.72-i*(.24+u)-.02,v=-202.4+2.14*h+1.22*Math.sin(1.8*d)+p*1.38*Math.sin(l);return[g,m,v]}),t)),a}function Ut(e){return 1+.064*Math.cos(6*S*e+.4)+.042*Math.sin(10*S*e-.6)}function Jo(e,t,o,n){const{x:a,z:r,w:s,d}=t,l=[[.77,-.02],[.89,.05],[.98,.19],[1,.34],[.98,.52],[.91,.6],[.845,.55],[.823,.41]],i=new Ze(l.map(([h,p])=>new ee(h,p)));T(e,F(64,22,(h,p)=>{const{x:u,y:g}=i.getPoint(p),m=h*2*S,v=Ut(h)*u;return[a+s*v*Math.cos(m),g,r+d*v*Math.sin(m)]}),o),T(e,F(56,4,(h,p)=>{const u=h*2*S,g=Ut(h)*p*.85;return[a+s*g*Math.cos(u),.446+.018*Math.sin(u*3)*p,r+d*g*Math.sin(u)]}),n)}function Qo(e,{x:t,z:o,length:n,depth:a,angle:r,backrest:s},d){const l=(h,p,u)=>[t+h*Math.cos(r)-p*Math.sin(r),u,o+h*Math.sin(r)+p*Math.cos(r)],i=new Ze([[.58,.035],[.71,.09],[.78,.18],[1,.4],[.99,.54],[.93,.64],[.58,.667],[0,.671]].map(([h,p])=>new ee(h,p)));T(e,F(72,28,(h,p)=>{const{x:u,y:g}=i.getPoint(p),m=h*2*S,v=n*Math.cos(m)*u,w=(a*Math.sin(m)+.54*Math.cos(m)**2)*u;return l(v,w,g)}),d),s&&T(e,F(56,20,(h,p)=>{const u=Math.sin(S*h)**.72,g=2*S*p,m=(h*2-1)*n*.89,v=-a*(.2+.76*u)+.14*Math.cos(g)*u;return l(m,v,.62+.41*u+.33*Math.sin(g)*u)}),d)}function ro(){let e=34535092;return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function Zo(e,t){const o=ro(),n=[],a=["#274732","#53633a","#617849","#386044","#47693b"].map(l=>new Ce(l)),r=(l,i,h,p,u,g,m,v,w)=>{const x=(o()-.5)*g,y=F(4,8,(c,C)=>{const I=2*c-1,R=Math.sin(S*C)**.88,N=I*g*R*(1+.07*Math.sin(15*C+2*I))+x*C*C;return[l+Math.cos(p)*C*u-Math.sin(p)*N,i+m*Math.sin(C*S*.79)+v*C*C-(.45*I*I+.12*I*C)*g*R,h+Math.sin(p)*C*u+Math.cos(p)*N]}),k=new Float32Array(3*y.attributes.position.count);for(let c=0;c<k.length;c+=3)w.toArray(k,c);y.setAttribute("color",new Mo(k,3)),n.push(y)};for(const l of tt)for(let i=0;i<7;i++){const h=i*2.39996,p=.72*Math.sqrt((i+.4)/7),u=l.x+l.w*p*Math.cos(h),g=l.z+l.d*p*Math.sin(h),m=.7+.48*o(),v=a[Math.floor(o()*a.length)];for(let w=0;w<7;w++){const x=h+w*S*.286+o()*.28,y=m*(.66+.48*o());if(i<4){r(u,.48,g,x,y,.2*m,(.65+o()*.67)*m,-.22*m,v);continue}r(u,.48,g,x,y,.028*m,.45*m,-.12*m,v);for(let k=1;k<=7;k++){const c=k/8;for(const C of[-1,1])r(u+Math.cos(x)*y*c,.48+m*(.45*Math.sin(c*S*.79)-.12*c*c),g+Math.sin(x)*y*c,x+C*.92,m*(.45-.33*c),m*.052,.07,-.085,v)}}}const s=wo(n);for(const l of n)l.dispose();const d=Me(t,"#ffffff");d.vertexColors=!0,d.vertexShader=ot.replace("void main() {","varying vec3 leafTint; void main() { leafTint=color;"),d.fragmentShader=d.fragmentShader.replace("varying vec3 point;","varying vec3 point; varying vec3 leafTint; varying vec2 texcoord;").replace("gl_FragColor=vec4(c,1.);",`
      float vein=(1.-smoothstep(.009,.038,abs(texcoord.x-.5)))*(1.-texcoord.y*.74);
      float branch=1.-smoothstep(.015,.14,abs(fract(texcoord.y*13.-abs(texcoord.x-.5)*1.7)-.5));
      float face=dot(n,sunDirection);
      float gloss=pow(max(0.,dot(n,normalize(sunDirection+normalize(cameraPosition-p)))),32.);
      float translucence=max(-face,0.)*light;
      float undergrowth=mix(.61,1.,smoothstep(.47,1.62,p.y));
      c=leafTint*undergrowth*(vec3(.58,.70,.66)+angle*light*vec3(.94,.80,.57));
      c+=leafTint*(.14*vein+.05*branch+.08*grain);
      c+=vec3(.090,.123,.029)*translucence+vec3(.16,.164,.098)*gloss*light;
      gl_FragColor=vec4(c,1.);
    `),T(e,s,d)}function en(e,t,o){const{x:n,z:a,w:r,d:s}=ao,d=new Ze([[.82,.01],[.96,.12],[1,.27],[.97,.35],[.88,.35],[.84,.27]].map(([p,u])=>new ee(p,u))),l=(p,u,g)=>{const m=2*S*p,v=1+.065*Math.sin(m*2+.8);return[n+r*u*v*Math.cos(m),g,a+s*u*v*Math.sin(m)]};T(e,F(64,18,(p,u)=>{const{x:g,y:m}=d.getPoint(u);return l(p,g,m)}),t);const i={value:0},h=T(e,F(64,10,(p,u)=>l(p,u*.875,.278)),new he({vertexShader:ot,side:se,uniforms:{...o,time:i},fragmentShader:`
      varying vec3 point;
      uniform float time;
      ${Mt}
      void main() {
        vec2 p=point.xz;
        vec2 a=vec2(4.2,2.7);
        vec2 b=vec2(-2.1,5.3);
        float wave1=cos(dot(p,a)+noise(p*.71)*1.7-time*.92);
        float wave2=cos(dot(p,b)+noise(p*1.5)*1.2-time*.68);
        vec2 slope=.016*a*wave1+.010*b*wave2;
        vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
        vec3 v=normalize(cameraPosition-point);
        vec3 reflected=reflect(-v,n);
        float fresnel=pow(1.-clamp(dot(v,n),0.,1.),3.3);
        float sky=smoothstep(.02,.56,reflected.y);
        float canopy=smoothstep(.27,.69,noise(reflected.xz*3.4+p*.34));
        float glassHighlight=pow(max(0.,dot(reflected,normalize(vec3(.36,.29,-.89)))),21.);
        vec3 tint=mix(vec3(.021,.056,.039),vec3(.083,.152,.117),sun(point));
        vec3 reflection=mix(vec3(.060,.119,.077),vec3(.37,.44,.38),sky*(.39+.61*canopy));
        reflection+=vec3(.21,.205,.158)*glassHighlight;
        gl_FragColor=vec4(mix(tint,reflection,.22+.68*fresnel),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));return h.name="Reflection basin water",i}function tn(e,t){const o=ro(),n=[[],[],[],[]];for(const s of tt)for(let d=0;d<s.count;d++){const l=2*S*(d*.6180339%1),i=.75*Math.sqrt((d+.45)/s.count),h=d%4,p=(h===0||h===2?1.62:.99)*(.73+.64*o());n[h].push([s.x+s.w*i*Math.cos(l),s.z+s.d*i*Math.sin(l),p,o()])}const a=new re({side:se,alphaTest:.43});a.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=`varying vec3 foliagePoint;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
foliagePoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`varying vec3 foliagePoint;
`+Mt+s.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
      float light=sun(foliagePoint);
      float canopy=smoothstep(.44,1.95,foliagePoint.y);
      diffuseColor.rgb*=mix(vec3(.44,.55,.47),vec3(1.06,1.03,.76),.31*canopy+.69*light);
      diffuseColor.rgb+=diffuseColor.rgb*vec3(.11,.17,.035)*light*canopy;
      `)};const r=new yo;for(const[s,d]of n.entries()){const l=new et(1,1,1,1),i=l.attributes.uv,h=s%2*.5,p=s<2?.5:0;for(let g=0;g<i.count;g++)i.setXY(g,h+.006+.488*i.getX(g),p+.006+.488*i.getY(g));const u=new xo(l,a,d.length*2);for(const[g,[m,v,w,x]]of d.entries()){const y=w*(s===2?1.23:1);r.position.set(m,.38+y*.48,v),r.scale.set(w*(s===1?1.38:1.08),y,1);const k=.34*(x-.5)+.36*(m/9);for(const[c,C]of[[0,k],[1,k+S*.53]])r.rotation.set(.12*(x-.5),C,.12*(x-.5)),r.updateMatrix(),u.setMatrixAt(2*g+c,r.matrix)}u.visible=!1,e.add(u)}return a}function on(e){const t=new ke;t.name="Reflection Chamber",e.add(t);const o={sunMask:{value:null},sunProjection:{value:new Qt},sunDirection:{value:no}},n=Me(o,"#d4cdb9"),a=Me(o,"#ded1b6"),r=Me(o,"#353a2b",{soil:!0});Yo(t,o);const s=Ko(t,n);T(t,F(52,62,(m,v)=>[ae(-32,32,m),-.011,ae(-169.8,-226,v)]),Me(o,"#a69d88",{floor:!0}));const d=new re({color:"#bfc4ae",side:se});d.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      #ifdef USE_MAP
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.43,.34),.09*smoothstep(.22,.74,vMapUv.y));
      #endif
    `)},T(t,F(68,24,(m,v)=>{const w=ae(-1.66,1.66,m);return[31*Math.sin(w),ae(-7,26,v),-194.8-31*Math.cos(w)]}),d);for(const m of tt)Jo(t,m,n,r);for(const m of io)Qo(t,m,a);const l=en(t,n,o);Zo(t,o);const i=tn(t,o);let h=!1,p=null;t.visible=!1;function u(m,v,w,x){if(t.visible=m<-126,!(!t.visible||h||!v)){h=!0,nn(x,s,o);for(const[y,k]of[["/bio-pop/conservatory-woodland.jpg",d],["/bio-pop/conservatory-foliage.png",i]])v.load(We(y),c=>{c.colorSpace=Ye,c.anisotropy=4,k.map=c,k.needsUpdate=!0,k===i&&t.children.filter(C=>C.material===i).forEach(C=>{C.visible=!0}),w()})}}function g(m,v,w){if(!v||p===null)return p=v?m:null,!1;const x=m-p;return x<1e3/(w?16:24)?!1:(p=m,l.value+=Math.min(x,100)/1e3,!0)}return{update:u,updateWater:g}}function nn(e,t,o){const n=new yt;n.background=new Ce(0);const a=new re({side:se,toneMapped:!1,depthTest:!1,depthWrite:!1});for(const{geometry:i}of t)T(n,i,a);const r=new Zt(-25,25,28,-28,.1,90),s=new Jt(0,4,-194);r.position.copy(s).addScaledVector(no,40),r.lookAt(s),r.updateMatrixWorld(!0),o.sunProjection.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const d=new gt(bt,bt,{depthBuffer:!1}),l=e.getRenderTarget();e.setRenderTarget(d),e.render(n,r),e.setRenderTarget(l),o.sunMask.value=d.texture,a.dispose()}const W=Math.PI,{lerp:ze}=G,ne=e=>new Ce(e),ge=[[-7.2,1.02,8,"#ff4b7d",7,7,1.63],[10,1.5,5,"#006ff6",7,9,.87],[-4.5,13.5,-5,"#ff4da8",8,7,1.67],[12.5,13.7,-5,"#108af5",8,8,1.31],[-11,1.1,-23,"#ff36a3",7,9,1.43],[12,1,-28,"#0ac7ff",7,9,1.51],[-1,1.1,-39,"#ff52ac",7,8,1.15],[11,4.3,-40,"#912dff",6,7,.78],[-11,3.2,-44,"#b6a2ff",7,5,.51],[1,6.2,-62,"#d593ed",12,12,.8],[-9,1.4,-78,"#ff4c98",9,14,1.23],[10,1.5,-93,"#008ef5",10,16,1.3],[-10,1.8,-105,"#e14ae8",9,13,1.25],[2,8.9,-112,"#9952ff",12,14,1.12],[-10,1.8,-131,"#d441ff",10,15,1.29],[11,1.4,-145,"#16b9ff",9,14,1.13],[-8,1.6,-161,"#ec58f2",10,15,1.26]],kt=`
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
  varying vec3 worldPoint;`),an=`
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
`,rn={lampPlaces:{value:ge.map(([e,t,o,,,,n])=>new Ne(e,t,o,n))},lampSpreads:{value:ge.map(([,e,,,t,o])=>new Ne(t,e>5?3.7:4.1,o,0))},lampColors:{value:ge.map(([,,,e])=>ne(e))}};function He({floor:e=!1,stand:t=!1,crown:o=!1}={}){return new he({vertexShader:kt,side:se,uniforms:rn,defines:{GROUND:e?1:0,STAND:t?1:0,CROWN:o?1:0},fragmentShader:`
      ${an}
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
    `})}function fe(e,t){const o=new ko;let n=new ee(...e);for(const[a,r,s]of t){const d=new ee(...s);o.add(new Co(n,new ee(...a),new ee(...r),d)),n=d}return o}function Ct({ink:e,middle:t,edge:o,opacity:n=1,twist:a=0,pool:r=0,blueDepth:s=0}){return new he({vertexShader:kt,side:se,transparent:n<1,depthWrite:n===1,uniforms:{ink:{value:ne(e)},middle:{value:ne(t)},edge:{value:ne(o)},opacity:{value:n},twist:{value:a},pool:{value:r},blueDepth:{value:s}},fragmentShader:`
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
    `})}const sn={coral:fe([-.91,.03],[[[-1.24,.26],[-1.22,.98],[-.77,1.09]],[[-.38,1.23],[.61,.88],[.87,.53]],[[1.13,.24],[1.15,.1],[1,.04]],[[.67,-.018],[-.62,-.015],[-.91,.03]]]),crest:fe([-.93,.03],[[[-1.07,.15],[-.72,.64],[-.39,.87]],[[-.05,1.13],[.47,1.02],[.71,.77]],[[1.01,.43],[1.08,.14],[.82,.055]],[[.54,.01],[-.7,-.03],[-.93,.03]]]),cyan:fe([-.87,.14],[[[-1.15,.4],[-1.05,.84],[-.69,1.03]],[[-.23,1.33],[.39,1.11],[.71,.78]],[[1.05,.45],[1.21,.15],[.87,.045]],[[.55,-.04],[-.48,-.034],[-.87,.14]]]),sail:fe([-.97,.065],[[[-.86,.19],[-.72,.49],[-.41,.73]],[[-.1,1.03],[.24,1.12],[.49,.94]],[[.81,.75],[1.11,.24],[.89,.09]],[[.68,-.07],[-.64,-.014],[-.97,.065]]]),curl:fe([-.86,.045],[[[-1.01,.16],[-.87,.63],[-.6,.87]],[[-.43,1.04],[-.12,1.09],[.13,.94]],[[.45,.73],[.55,.36],[.95,.22]],[[1.32,.1],[.75,-.055],[-.86,.045]]])};function _(e,t){const{x:o,y:n,z:a,width:r,height:s,depth:d,rotation:l=0,shape:i="coral",order:h=0,fold:p=0}=t,g=sn[i].getSpacedPoints(96),m=F(96,32,(w,x)=>{const y=g[Math.round(w*96)],k=Math.cos(x*W*.5),c=p*x*x*Math.sin(2*W*w+.8);return[(ze(-.11,y.x,x)+.085*c)*r,ze(.46,y.y,x)*s+.035,d*(k+x*(.2*y.x+.08*y.y)+c*.68)]}),v=T(e,m,Ct(t));return v.position.set(o,n,a),v.rotation.y=l,v.renderOrder=h,v}const $e={ink:"#af1dbd",middle:"#ff419b",edge:"#ffb8b1",twist:-1.23},De={ink:"#5836ef",middle:"#ff38ca",edge:"#ffc3e2",twist:1.53},Fe={ink:"#1545c4",middle:"#008ce9",edge:"#21e9ff",twist:1.1,blueDepth:1},so={ink:"#0460ce",middle:"#10beff",edge:"#56f2ff",twist:.3,blueDepth:1},ft={ink:"#7034e9",middle:"#b25ffa",edge:"#f4acff"};function qe(e,t,{z:o,size:n,style:a}){const r=a==="entrance",d=r?fe([-2.9,0],[[[-5.8,1.58],[-8.55,3.9],[-8.45,6.35]],[[-8.31,10.95],[-5.4,13.2],[-.85,13.75]],[[4.75,14.42],[11.68,14.18],[14.47,11.82]],[[17.81,8.88],[16.41,2.18],[13.25,0]]]):a==="atrium"?fe([-1.55,0],[[[-4.77,1.44],[-6.12,4.23],[-5.61,6.3]],[[-5.1,8.37],[-2.96,9.72],[-.06,10.94]],[[2.84,12.16],[6.21,14.07],[8.78,13.12]],[[11.35,12.17],[13.56,9.66],[13.74,7.1]],[[13.92,4.54],[11.57,1.68],[11.74,0]]]):fe([-1.55,0],[[[-5.3,1.65],[-6.63,5.12],[-4.72,7.3]],[[-2.62,9.7],[2.19,9.87],[4.35,11.63]],[[6.51,13.39],[11.06,13.47],[12.55,10.55]],[[14.04,7.63],[10.64,1.95],[11.74,0]]]),l=144,i=Array.from({length:l+1},(h,p)=>d.getPoint(p/l));T(e,F(l,64,(h,p)=>{const u=i[Math.round(h*l)],g=Math.atan2(u.y,u.x-3),m=Math.min(38/Math.max(.001,Math.abs(Math.cos(g))),23/Math.max(.001,Math.sin(g)))/n,v=3+m*Math.cos(g),w=m*Math.sin(g),x=Math.sin(W*h),y=(r?2.3:2.92)*Math.cos(W*h)-1.18*x,k=(p-.25)/.75;if(k<0){const I=-k*3,R=.14*I*I;return[n*(u.x+(u.x-3)*R),n*u.y*(1+R),o+n*(y-I*(1.46+1.57*I))]}const c=Math.pow(Math.sin(W*k*.5),1.66),C=(3.56+2.46*x)*Math.sin(k*1.56);return[n*ze(u.x,v,c),n*ze(u.y,w,c),o+n*(y+C)]}),t)}function cn(e,t){T(e,F(114,88,(o,n)=>{const a=ze(32,-172,n),r=W*o,s=Math.cos(r),d=30.6+1.55*Math.sin(a*.13+.38),l=-Math.sign(s)*Math.pow(Math.abs(s),.58)*d+.96*Math.sin(a*.086-.1),i=Math.pow(Math.sin(r),.56),h=4.7*Math.sin(a*.085+.53)+1.22,p=Math.exp(-Math.pow((l-h)/6.55,2)),u=i*(19.9+1.05*Math.sin(a*.13)-2.1*p);return[l,u,a]}),t)}function zt(e,t,o,n){const{x:a,z:r,radius:s,depth:d,hue:l,rotation:i=0,texture:h}=t,p=new ke;p.position.set(a,0,r),p.scale.z=d/s,p.rotation.y=i,e.add(p);const u=.83,g=[[0,.015],[.76,.015],[.82,.05],[.87,.15],[.91,.37],[.97,.57],[1,.72],[.999,.79],[.974,.83],[.94,.85],[.885,.845],[.863,.824]].map(([k,c])=>new ee(s*k,c)),m=new Ze(g);T(p,new zo(m.getPoints(60),96),n);const v=Ct({ink:l,middle:l,edge:"#f9bbff"}),w=T(p,new So(s*.827,s*.905,96),v);w.rotation.x=-W/2,w.position.y=u;const x=T(p,new Dt(s*.827,96),new re({color:ne(l).multiplyScalar(.38)}));if(x.rotation.x=-W/2,x.position.y=u-.015,!o[h])return;const y=T(p,new Dt(s*.77,96),new re({map:o[h],color:"#cebfe8"}));y.rotation.x=-W/2,y.position.y=u-.007}function ln(e,t){const o=He({floor:!0}),n=`
    uniform mat4 textureMatrix;
    varying vec4 mirrorUV;
    ${o.vertexShader.replace("coord = uv;","coord = uv; mirrorUV = textureMatrix * vec4(position,1.);")}
  `,a=`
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
  `,r=new To(new et(67,207),{textureWidth:768,textureHeight:432,multisample:0,clipBias:.002,shader:{uniforms:{...o.uniforms,bases:{value:t.map(({x:d,z:l,radius:i,depth:h})=>new Ne(d,l,i,h))},heading:{value:t.map(({rotation:d=0})=>new ee(Math.cos(d),Math.sin(d)))},color:{value:ne("#fff")},tDiffuse:{value:null},textureMatrix:{value:new Qt}},vertexShader:n,fragmentShader:a}});r.material.defines=o.defines,r.rotation.x=-W*.5,r.position.set(0,-.018,-70);const s=r.getRenderTarget().texture;return s.generateMipmaps=!0,s.minFilter=Oo,e.add(r),r}function Qe(e,t,o){const n=new Io,a=e/2,r=t/2;n.moveTo(-a+o,-r),n.lineTo(a-o,-r),n.quadraticCurveTo(a,-r,a,-r+o),n.lineTo(a,r-o),n.quadraticCurveTo(a,r,a-o,r),n.lineTo(-a+o,r),n.quadraticCurveTo(-a,r,-a,r-o),n.lineTo(-a,-r+o),n.quadraticCurveTo(-a,-r,-a+o,-r);const s=new Bo(n,12),d=s.getAttribute("position"),l=s.getAttribute("uv");for(let i=0;i<l.count;i++)l.setXY(i,d.getX(i)/e+.5,d.getY(i)/t+.5);return s}const co={biopigment:{base:"#79516c",wash:"#a33350",glow:"#d89aaf",contrast:"#287a76",rim:"#a38b6d",mat:"#282127"},biomaterial:{base:"#735950",wash:"#a24d48",glow:"#d3ba8d",contrast:"#55745b",rim:"#c49a49",mat:"#48382e"},biotextile:{base:"#546158",wash:"#739da3",glow:"#eee7d8",contrast:"#b76c49",rim:"#a8b49b",mat:"#333d36"}};function dn(e,t,o){const n=$o(t),{side:a,center:r,mouth:s,end:d,exhibit:l,imageHeight:i}=n,h=a>0,p=t.collection==="future"&&co[t.category],u=new he({vertexShader:kt,side:se,uniforms:{base:{value:ne(p?.base||(h?"#313992":"#52247f"))},wash:{value:ne(p?.wash||(h?"#3085ff":"#e940b2"))},glow:{value:ne(p?.glow||(h?"#52dcff":"#ff94c5"))},contrast:{value:ne(p?.contrast||(h?"#f76ebc":"#6865ff"))}},fragmentShader:`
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
    `});function g(C,I,R=0){const N=W*C,te=Math.sin(N),ce=Math.max(0,Math.cos(I*W/2)),b=Math.sin(I*W),L=(3.26+4.55*b**1.45)*ce**.68-R,U=(5.35+4.35*b**1.12)*ce**.61-R,$=1.1*Math.sin(I*5.2)*b,q=ze(s,d,Math.sin(I*W/2))+.63*b*Math.cos(N*1.5);return[a*q,-.023+U*te**.76,r+$+L*Math.cos(N)]}T(e,F(76,56,g),u);const m=p?{ink:p.base,middle:p.wash,edge:p.glow,twist:.71}:{...h?Fe:De,edge:h?"#a1f4ff":"#ffc4e3"};for(const C of[0,1]){const I=Ct({...m,opacity:.63-C*.15}),R=T(e,F(56,24,(N,te)=>{const ce=Math.sin(W*N)**.83,b=.055+N*.76+C*.043,L=.3+.16*N+.055*Math.sin(N*W*1.65)+C*.095;return g(b,L+(te-.5)*.28*ce,.33+.18*ce+C*.18)}),I);R.renderOrder=10+C}if(t.readingRoom)return{layout:n};const v={x:a*l,z:r,radius:2.74,depth:1.16,hue:p?.glow||(h?"#75dcff":"#ffa0e4"),rotation:-a*W/2};zt(e,v,[],o);const w=new ke;w.position.set(a*l,i,r),w.rotation.y=-a*W/2,e.add(w),T(w,new eo(.12,.29,1.58,32),o).position.set(0,-1.5,-.18);const y=new ke;w.add(y);const k=new ke;y.add(k),T(k,Qe(5.44,3.68,.28),new re({color:p?.rim||(h?"#7cbddf":"#da93c7")})),T(k,Qe(5.31,3.55,.24),new re({color:p?.mat||(h?"#233258":"#36214e")})).position.z=.034;const c=T(y,new et(1,1),new re({color:"#ffffff",transparent:!0}));return c.position.z=.061,c.visible=!1,{layout:n,image:c,mount:y,surround:k,stand:v}}function pn(e,t,o,n){qe(e,t,{z:-114.2,size:1,style:"atrium"});const a=[],r=[],s=new Map,d=z.filter(l=>l.category);for(const l of d){const i=l.side,h=l.z-8,p=l.collection==="future",u=p&&co[l.category],g=u?{ink:u.base,middle:u.wash,edge:u.glow}:i<0?$e:Fe,m=u?{ink:u.base,middle:u.contrast,edge:u.glow}:i<0?De:so;_(e,{...g,x:i*13.5,y:-.12,z:h-3,width:8.6,height:8.2,depth:2.8,rotation:-i*.27,shape:p?"curl":"cyan",fold:.54}),_(e,{...m,x:i*13,y:.04,z:h-1,width:6.8,height:6.2,depth:1.4,rotation:-i*.23,shape:"sail",fold:.7,opacity:.67,order:12}),_(e,{...m,x:-i*16.2,y:-.06,z:h-5,width:7.8,height:6.6,depth:2.1,rotation:i*.23,shape:"crest",fold:.31});const v=new ke;v.position.set(i*6.4,3.36,h-.45),v.rotation.y=-i*.22,e.add(v);const w=(R,N=null)=>new re({color:R,map:N,transparent:!0,depthWrite:!1}),x=T(v,new eo(.12,.29,1.87,24),w(u?.rim||(i<0?"#956ab9":"#628cb9")));x.position.set(0,-1.91,-.13);const y=T(v,Qe(4.05,2.96,.22),w(u?.rim||(i<0?"#c08ccd":"#9bc8ee"))),k=T(v,Qe(3.92,2.83,.16),w(u?.mat||"#281b47"));k.position.z=.022;const c=T(v,new et(1,1),w("#ffffff",n[l.id]||null));c.scale.set(3.7,2.61,1),c.position.z=.041,x.renderOrder=17,y.renderOrder=18,k.renderOrder=19,c.renderOrder=20,r.push({id:l.id,mount:v,print:c,rim:y,mat:k,materials:[x.material,y.material,k.material,c.material]});const C={x:i*6.4,z:h-.62,radius:2.4,depth:1.12,hue:u?.glow||(i<0?"#e391dc":"#70d5ff")};a.push(C),zt(e,C,[],o);const I=dn(e,l,o);s.set(l.id,I),I.stand&&a.push(I.stand)}return{supports:a,frames:r,alcoves:s}}function fn(e,{artwork:t=[],prints:o={}}={}){const n=He(),a=He({crown:!0}),r=[{x:-8.6,z:-20.7,radius:6.3,depth:2.25,hue:"#ff77d7",texture:0,rotation:-.13},{x:8.25,z:-25.2,radius:2.22,depth:1.11,hue:"#5bcaff",texture:2},{x:4.35,z:-36.6,radius:2.1,depth:1,hue:"#e595fa",texture:1}],s=He({stand:!0});cn(e,n),qe(e,a,{z:-7,size:1,style:"entrance"}),qe(e,a,{z:-33,size:1.04,style:"atrium"}),_(e,{...$e,x:-13.4,y:-.38,z:7.6,width:10.25,height:14.4,depth:5.15,rotation:-.21,pool:1,fold:.35}),_(e,{...Fe,edge:"#40dcff",x:15.4,y:-.37,z:9.8,width:8.1,height:5.8,depth:1.4,rotation:.31,shape:"sail",fold:.35}),_(e,{...$e,x:-9.54,y:-.065,z:-26,width:6.8,height:8.56,depth:2.65,rotation:.29,twist:2.2,fold:.37}),_(e,{...De,x:-9.13,y:.035,z:-23.65,width:6.13,height:6.65,depth:2.48,rotation:.26,shape:"sail",opacity:.72,order:12,ink:"#4c32fa",middle:"#fb3cd4",edge:"#b7daff",fold:.77}),_(e,{...De,x:-10.3,y:.075,z:-22.45,width:4.94,height:4.28,depth:2.05,rotation:.16,shape:"curl",opacity:.49,order:13,edge:"#cfc1ff",fold:.56}),_(e,{...Fe,x:14.3,y:-.12,z:-27,width:7.15,height:8.15,depth:2.55,rotation:-.38,shape:"cyan",fold:.52}),_(e,{...so,x:14.49,y:.025,z:-24.95,width:5.55,height:5.34,depth:2.31,rotation:-.37,shape:"curl",opacity:.78,order:12,fold:.83}),_(e,{...Fe,x:15.82,y:.06,z:-24.1,width:3.75,height:3.73,depth:1.72,rotation:-.29,shape:"sail",opacity:.59,order:13,fold:.44}),_(e,{...ft,x:-12.3,y:-.03,z:-36.8,width:6.25,height:7.4,depth:2.5,rotation:.32,shape:"crest"}),_(e,{...ft,x:-11.15,y:.02,z:-34.85,width:4.9,height:5.05,depth:1.9,rotation:.3,shape:"cyan",opacity:.69,order:12,edge:"#a4e2ff",fold:.58}),_(e,{...$e,x:3.75,y:-.02,z:-40.4,width:5,height:5.6,depth:1.6,rotation:.23}),_(e,{...De,x:4.5,y:.14,z:-38.4,width:3.15,height:4.3,depth:1.55,rotation:-.26,shape:"sail",opacity:.72,order:11,edge:"#bce6ff",fold:.74}),_(e,{...ft,x:19,y:-.12,z:-43,width:7.4,height:8.5,depth:2.1,rotation:-.25});for(const p of r)zt(e,p,t,s);qe(e,n,{z:-47,size:.72,style:"collection"});const{supports:d,frames:l,alcoves:i}=pn(e,a,s,o),h=on(e);return{reflection:ln(e,[...r,...d]),frames:l,alcoves:i,chamber:h}}const _t=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function hn(e){if(!e.extensions.has("EXT_color_buffer_float"))return{resize(){},render:(i,h)=>e.render(i,h)};const t=new gt(1,1,{type:Ft,samples:2}),o=new gt(1,1,{type:Ft,depthBuffer:!1}),n=new yt,a=new Zt,r=new Kt;r.setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3)),r.setAttribute("uv",new Xe([0,0,2,0,0,2],2));const s=new he({vertexShader:_t,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{source:{value:t.texture},texel:{value:new ee}},fragmentShader:`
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
    `}),d=new he({vertexShader:_t,depthTest:!1,depthWrite:!1,uniforms:{source:{value:t.texture},glow:{value:o.texture},daylight:{value:0}},fragmentShader:`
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
    `}),l=new Yt(r,s);return l.frustumCulled=!1,n.add(l),{resize(i,h){t.setSize(i,h);const p=Math.max(1,Math.round(i/5)),u=Math.max(1,Math.round(h/5));o.setSize(p,u),s.uniforms.texel.value.set(1/p,1/u)},render(i,h,p){const u=e.getRenderTarget();d.uniforms.daylight.value=p,e.setRenderTarget(t),e.render(i,h),l.material=s,e.setRenderTarget(o),e.render(n,a),l.material=d,e.setRenderTarget(u),e.render(n,a)}}}const xe=(e,t,o)=>Math.max(t,Math.min(o,e)),un=1.8,jt=2.75,je=.15,St=z.length-1;function de(e){const t=z.findIndex((n,a)=>a===St||n.at>e),o=z[t-1].at;return t-1+(e-o)/(z[t].at-o)}function ht(e){const t=Math.min(Math.floor(e),St-1),o=z[t].at;return o+(e-t)*(z[t+1].at-o)}class mn{position=0;target=0;velocity=0;travel=null;get auto(){return this.travel!==null}get moving(){return this.auto||Math.abs(de(this.target)-de(this.position))>.02}go(t,o=un){this.target=xe(t,0,1),this.velocity=0;const n=de(this.position),a=de(this.target);this.travel={from:n,to:a,elapsed:0,seconds:Math.max(.38,Math.abs(a-n)*o)}}pause(){this.travel=null,this.target=this.position,this.velocity=0}scrub(t){const o=de(this.position);let n=de(this.target);(this.auto||t*(n-o)<0)&&(n=o,this.velocity=0),this.travel=null;const a=xe(t/525,-je,je);this.target=ht(xe(n+a,Math.max(0,o-je),Math.min(St,o+je)))}tick(t,o=!1){const n=xe(t,0,.08),a=de(this.position),r=de(this.target)-a;if(o||Math.abs(r)<2e-4){this.position=this.target,this.pause();return}if(this.travel){const l=this.travel;l.elapsed+=n;const i=Math.min(1,l.elapsed/l.seconds),h=i*i*(3-2*i);this.position=ht(l.from+(l.to-l.from)*h),i===1&&(this.position=this.target,this.pause());return}const s=xe(r*12,-1/jt,1/jt);this.velocity+=(s-this.velocity)*(1-Math.exp(-14*n));const d=Math.min(Math.abs(this.velocity*n),Math.abs(r));this.position=ht(a+Math.sign(r)*d)}}const gn=[{t:0,position:[0,2.57,24],look:[0,5.95,-16]},{t:.15,position:[1.2,2.55,14.4],look:[2,4.56,-18]},{t:.27,position:[3.05,2.53,4.3],look:[3.2,4.42,-26]},{t:.38,position:[3.65,2.48,-4.2],look:[2.5,5.1,-28]},{t:.49,position:[2.3,2.47,-8.1],look:[.9,5.14,-33]},{t:.58,position:[.85,2.48,-13],look:[.4,5.6,-44]},{t:.68,position:[-.55,2.49,-21],look:[2.4,4.63,-46]},{t:.76,position:[1.5,2.48,-30],look:[4,4.41,-52]},{t:.83,position:[-3.2,2.47,-37.5],look:[.75,3.76,-61]},{t:.91,position:[-1.1,2.48,-44.8],look:[.9,3.2,-64]},{t:.96,position:[1.5,2.49,-51.3],look:[1,2.96,-66]},{t:1,position:[1.25,2.51,-55],look:[1,2.8,-64]}],vn=z.filter(e=>e.z!==void 0).map((e,t)=>{const o=[.65,-.2,1.3,1.95,.45,-.3,1.1][t],n=t%2===0?-.9:1.6;return{t:e.at,position:[o,2.5,e.z],look:[n,4.1,e.z-21]}}),Z=[...gn.map(e=>({...e,t:e.t*Ke})),...vn,{t:.982,position:[-.15,2.45,-171],look:[-.65,3.9,-195]},{t:.993,position:[-.95,2.24,-183.5],look:[.28,3.4,-209]},{t:1,position:[-1.34,1.67,-189],look:[1.16,2.4,-214]}];function Vt(e,t,o){const n=Z[e],a=Z[e+1],r=Z[Math.max(0,e-1)],s=Z[Math.min(Z.length-1,e+2)],d=t*t,l=d*t,i=a.t-n.t;return n[o].map((h,p)=>{const u=a[o][p],g=(u-r[o][p])/(a.t-r.t),m=(s[o][p]-h)/(s.t-n.t);return(2*l-3*d+1)*h+(l-2*d+t)*i*g+(-2*l+3*d)*u+(l-d)*i*m})}function bn(e){e=xe(e,0,1);const t=Math.min(Z.length-2,Z.findIndex((n,a)=>a===Z.length-1||n.t>e)-1),o=(e-Z[t].t)/(Z[t+1].t-Z[t].t);return{position:Vt(t,o,"position"),look:Vt(t,o,"look")}}const lo="What if the materials of the future were not manufactured, but grown?",wt={"known-biopigment":{label:"THE KNOWN COLLECTION",heading:"BIOPIGMENTS & BIO-COLOUR",paragraphs:["Biopigments are colour-producing compounds synthesised by living organisms or obtained from biological sources. They can be produced by bacteria, fungi, microalgae, plants and animals. In this collection, our primary focus is on pigments produced by microorganisms and their potential as alternatives to synthetic colourants.","Unlike conventional synthetic dyes, microbial pigments can be produced through controlled cultivation and fermentation. Their production may use renewable feedstocks, and some have additional biological functions, such as antioxidant activity, UV protection or antimicrobial activity."],art:[{src:"/exhibits/introductions/known-biopigment.jpg",alt:"A collection of violet, red, blue and golden pigment studies arranged with glassware and swatches"}]},"known-biomaterial":{label:"THE KNOWN COLLECTION",heading:"BIOMATERIALS & BIOCOMPOSITES",paragraphs:["Biomaterials are materials derived from biological sources, produced through biological processes, or designed to interact with biological systems. They may be composed of naturally occurring polymers, proteins, polysaccharides, microbial products, cells or combinations of biological and non-biological components.","This collection focuses on materials that can be grown, extracted, assembled or biofabricated using living systems and biological building blocks.","A biocomposite combines two or more components, often a biological matrix and a reinforcing phase to create a material with properties that its individual components may not possess."],art:[{src:"/exhibits/introductions/known-biomaterial.jpg",alt:"A worktable of biological materials, including translucent membranes, fibrous samples and porous composites"}]},"known-biotextile":{label:"THE KNOWN COLLECTION",heading:"BIOTEXTILES & BIOFASHION",paragraphs:["Textiles have long been shaped by the materials we extract from nature. This section explores the intersection of biology, material science and fashion, bringing together textiles produced by microorganisms, fungal networks, marine organisms and bioengineered proteins. From bacterial cellulose and mycelium-based leather to recombinant silk, this collection examines how living systems are reshaping the way we think about fabric, function and form. Moving between experimentally demonstrated materials and emerging design possibilities, it imagines a future in which fashion is not simply manufactured, but grown, cultivated and reimagined through biology."],art:[{src:"/exhibits/reference/bio-tex-003.jpg",alt:"A garment study showing uses of recombinant spider silk"},{src:"/exhibits/reference/bio-tex-004.jpg",alt:"A garment study exploring alginate-based textile fibres"}]},"future-biopigment":{label:"THE 2086 COLLECTION · BIOPIGMENTS & BIO-COLOUR",heading:"NECROCHROME — The Final Bloom",paragraphs:[],art:[Lo]},"future-biomaterial":{label:"THE 2086 COLLECTION · BIOMATERIALS & BIOCOMPOSITES",heading:"MEERAS — میراث",paragraphs:[],art:[Eo]},"future-biotextile":{label:"THE 2086 COLLECTION · BIOTEXTILES & BIOFASHION",heading:"TERRAFORM — The Climate We Wear",paragraphs:[],art:[Ao]}},wn={"BIO-001":{title:"BIO-001 · Violacein",description:"Colour: Deep violet/purple"},"BIO-002":{title:"BIO-002 · Prodigiosin",description:"Colour: Red to crimson"},"BIO-003":{title:"BIO-003 · Indigoidine",description:"Colour: Blue"},"BIO-004":{title:"BIO-004 · Microbial carotenoids",description:"Colour: Yellow, orange and red"},"BIO-005":{title:"BIO-005 · Microbial melanin",description:"Colour: Brown to black"},"BIO-006":{title:"BIO-006 · Phycocyanin",description:"Colour: Brilliant blue"},"BIO-007":{title:"BIO-007 · Fungal polyketide pigments",description:"Colour: Yellow, orange and red"},"BIO-MAT-001":{title:"BIO-MAT-001 · Bacterial cellulose",description:"Material class: Polysaccharide"},"BIO-MAT-002":{title:"BIO-MAT-002 · Mycelium-based composites",description:"Material class: Fungal biocomposite"},"BIO-MAT-003":{title:"BIO-MAT-003 · Alginate",description:"Material class: Anionic polysaccharide"},"BIO-MAT-004":{title:"BIO-MAT-004 · Chitosan",description:"Material class: Amino polysaccharide"},"BIO-MAT-005":{title:"BIO-MAT-005 · Collagen biomaterials",description:"Material class: Fibrous structural protein"},"BIO-MAT-006":{title:"BIO-MAT-006 · Silk fibroin",description:"Material class: Fibrous structural protein"},"BIO-MAT-007":{title:"BIO-MAT-007 · Starch-based bioplastics",description:"Material class: Plant polysaccharide-based material"},"BIO-MAT-008":{title:"BIO-MAT-008 · Bacterial cellulose–chitosan composites",description:"Composition: Bacterial cellulose + chitosan."},"BIO-MAT-009":{title:"BIO-MAT-009 · Keratin biomaterials",description:"Biological sources: Wool, feathers, hair and other keratin-rich tissues."},"BIO-TEX-001":{title:"BIO-TEX-001 · Bacterial Cellulose",description:"Experimentally demonstrated"},"BIO-TEX-002":{title:"BIO-TEX-002 · Mycelium-Based Leather",description:"Experimental and commercial development"},"BIO-TEX-003":{title:"BIO-TEX-003 · Recombinant Spider Silk",description:"Advanced research and commercial development"},"BIO-TEX-004":{title:"BIO-TEX-004 · Alginate-Based Textile Fibres",description:"Established specialised fibre technology"},"BIO-TEX-005":{title:"BIO-TEX-005 · Chitosan-Functionalised Textiles",description:"Research and textile finishing applications"}},yn=Ro.list(),po=new Map(Po.map(e=>[e.id,e])),A=e=>document.getElementById(e),xn={entrance:"The Post-Human Material Library",atrium:lo};function pe(e){return e.title||e.collection==="future"&&xt[e.category]?.name||po.get(e.category).title}function fo(e){if(!e.category)return[];const t=Wo(yn,e.collection,e.category);if(e.collection==="future")return t;const o={biopigment:/^BIO-\d/,biomaterial:/^BIO-MAT-/,biotextile:/^BIO-TEX-/}[e.category];return t.filter(n=>o.test(n.archive)).sort((n,a)=>n.archive.localeCompare(a.archive))}function V(e,t,o){const n=document.createElement(e);return t&&(n.textContent=t),o&&(n.className=o),n}function Ht(e,t=!1){const o=V("img");return o.src=We(e.image.src),o.alt=e.image.alt,o.loading=t?"eager":"lazy",o.decoding="async",o.onerror=()=>o.replaceWith(V("span","Image unavailable","no-art")),o}function $t(e,t){const o=V("dl");for(const[n,a]of t){if(!a)continue;const r=V("div");r.append(V("dt",n),V("dd",a)),o.append(r)}e.append(o)}function Mn(e,t,o,n){const a=A("specimen-rail"),r=A("collection-shelf"),s=A("record-dialog"),d=A("record-figure"),l=A("record-details"),i=A("record-design"),h=A("record-landscape"),p=A("project-views"),u=A("record-title"),g=s.querySelector(".record-layout"),m=A("previous-material"),v=A("next-material"),w=A("section-introduction"),x=A("chapter-copy");let y,k;function c(b){k=b,i.setAttribute("aria-pressed",String(b==="design")),h.setAttribute("aria-pressed",String(b==="landscape")),l.replaceChildren();const L=y;L.editorial?l.append(Do(L.editorial)):L.collection==="known"?(l.append(V("p",L.evidence,"eyebrow")),$t(l,Fo(L))):(b==="design"&&l.append(V("p",L.summary,"record-summary")),$t(l,b==="design"?L.design:L.landscape))}function C(b,L){const U=y.artwork?.[b]||y.image;d.setAttribute("aria-label",U.alt),d.replaceChildren(...L?[]:[Ht({image:U},!0)]),Array.from(p.children).forEach(($,q)=>$.setAttribute("aria-pressed",String(q===b)))}function I(b,{index:L,total:U,upcoming:$,hasArtwork:q,artIndex:X}){const le=document.activeElement;y=b,s.classList.toggle("editorial-record",!!b.editorial),b.artwork?s.dataset.project=b.id:delete s.dataset.project,A("record-kicker").textContent=b.editorial?"The 2086 Collection":b.artwork?b.evidence:`${b.archive} · ${L+1} of ${U}`,u.textContent=b.name,p.hidden=!!b.editorial||!b.artwork||b.artwork.length<2,p.replaceChildren(...(b.artwork||[]).map((ve,P)=>{const ue=V("button",ve.label);return ue.type="button",ue.onclick=()=>n(P),ue})),d.hidden=!!b.editorial,C(X,q),m.disabled=L===0,m.hidden=U===1,v.hidden=L===U-1&&!$,v.textContent=L<U-1?"Next specimen":`Next: ${$||""}`,i.hidden=h.hidden=b.collection!=="future"||!!b.editorial,i.textContent=b.artwork?"Ideation":"Speculative design",c("design"),s.open?(le===m&&m.disabled||le===v&&v.hidden)&&u.focus({preventScroll:!0}):(s.show(),u.focus({preventScroll:!0})),g.scrollTop=0}function R(b){const L=b.collection&&No[b.collection],U=po.get(b.category),$=A("chapter-description"),q=A("title");if(document.body.classList.toggle("collection-stop",!!L),b.side?document.body.dataset.exhibitSide=b.side<0?"left":"right":delete document.body.dataset.exhibitSide,A("chapter").textContent=U?L.title:pe(b),A("chapter").hidden=b.id==="reflection"||b.id==="entrance",b.id==="atrium"){const P="but grown?";q.replaceChildren(lo.slice(0,-P.length),V("em",P,"opening-emphasis"))}else q.textContent=xn[b.id]||pe(b);$.textContent=b.id==="atrium"?"":U?b.collection==="future"?U.futureDescription:U.description:L?.subtitle||b.description||"",$.hidden=!$.textContent;const X=wt[b.id],le=b.collection==="future"&&xt[b.category];le?x.dataset.project=le.id:delete x.dataset.project,w.hidden=!X?.paragraphs.length,x.tabIndex=X?0:-1,x.scrollTop=0,document.body.classList.toggle("section-gallery",!!X),X&&(A("chapter").textContent=X.label,q.textContent=X.heading,$.hidden=!0,A("intro-premise").replaceChildren(...X.paragraphs.map(P=>V("p",P))),A("chapter").hidden=!!le?.editorial);const ve=fo(b);r.hidden=!ve.length,a.replaceChildren(...ve.map((P,ue)=>{const K=V("button",null,"specimen-card");K.type="button";const be=wn[P.archive],Ue=P.editorial?"Open exhibit":be?.title||`${P.archive} · ${P.name}`,J=P.editorial?"":be?.description||P.cardDescription;return K.classList.toggle("project-card",!!P.artwork),K.append(V("span",null,"card-art"),V("strong",Ue)),J&&K.append(V("span",J,"card-description")),K.firstElementChild.append(Ht(P,ue<3)),K.onclick=()=>e(P,K),K})),a.scrollLeft=0,N()}function N(){A("shelf-back").disabled=a.scrollLeft<2,A("shelf-next").disabled=a.scrollLeft+a.clientWidth>=a.scrollWidth-2}const te=b=>a.scrollBy({left:b*a.clientWidth*.85,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return a.addEventListener("scroll",N,{passive:!0}),new ResizeObserver(N).observe(a),A("shelf-back").onclick=()=>te(-1),A("shelf-next").onclick=()=>te(1),A("close-record").onclick=t,m.onclick=()=>o(-1),v.onclick=()=>o(1),s.addEventListener("cancel",b=>{b.preventDefault(),t()}),i.onclick=()=>{k!=="design"&&c("design")},h.onclick=()=>{k!=="landscape"&&c("landscape")},{fill:R,dialog:s,showRecord:I,showArtwork:C}}const E=e=>document.getElementById(e),ut=E("space"),Ee=E("map-dialog"),mt=E("feedback-dialog"),Ve=E("leave-reflection"),kn=E("feedback-timing"),ie=E("chapter-copy"),me=E("next"),qt=E("back"),Ge=E("quality"),Gt=E("pause"),Cn=E("progress"),Xt=E("cancel-visit"),Le=matchMedia("(prefers-reduced-motion: reduce)"),ye=matchMedia("(max-width: 700px)"),zn=matchMedia("(max-width: 820px)"),Sn=matchMedia("(pointer: coarse)");async function Tn(){const e=We("/bio-pop/art/atrium-studies.jpg");try{const t=await new to().loadAsync(e);return t.colorSpace=Ye,Array.from({length:3},(o,n)=>{const a=t.clone();return a.offset.set((n+.01)/3,.16),a.repeat.set(.98/3,.68),a.anisotropy=4,a.needsUpdate=!0,a})}catch{return[]}}async function On(){const e=Tn(),t=new Uo({canvas:ut,antialias:!0,powerPreference:"high-performance"});t.toneMapping=_o,t.toneMappingExposure=1.14;const o=new yt,n=new Ce("#32255b"),a=new Ce("#b7c2a9");o.background=n.clone();const r=new jo(56,1,.1,120),s=await e,d=hn(t),l=new ee,i=new mn,h=Ho();let p=!1;const u=z.find(f=>f.id===location.hash.slice(1));u&&(i.position=i.target=u.at);let g=-1,m=null,v=performance.now(),w=!0,x=null,y=ye.matches||innerHeight<700,k=0,c=null,C=null,I=null;const R=Mn($,P,ve,le),N={},te=new to;for(const f of z){const M=wt[f.id]?.art[0];if(!M)continue;const O=te.load(We(M.src),B=>{const D=b.find(Y=>Y.id===f.id),[H,oe]=Nt(B.image.width/B.image.height,3.7,3.1);D.print.scale.set(H,oe,1),D.rim.scale.set((H+.34)/4.05,(oe+.35)/2.96,1),D.mat.scale.set((H+.21)/3.92,(oe+.22)/2.83,1),w=!0});O.colorSpace=Ye,N[f.id]=O}const{reflection:ce,frames:b,alcoves:L,chamber:U}=fn(o,{artwork:s,prints:N});Vo(E("feedback-form")),Ve.onclick=()=>mt.showModal(),E("close-feedback").onclick=()=>mt.close();function $(f,M){if(c||g<0)return;const O=L.get(z[g].id);if(!O)return;i.pause(),x=null;const B=fo(z[g]),D={records:B,index:-1,section:g,trigger:M,place:O,origin:K(i.position),progress:0,target:1,pending:!1,shown:!1,fade:1,texture:null};c=D,document.body.classList.add("visiting-specimen"),q(D,B.findIndex(H=>H.id===f.id))}function q(f,M,O=0){f.pending=!0;const B=f.place.image;if(!B){f.index=M,f.artIndex=O,f.pending=!1,w=!0;return}const D=f.records[M],H=D.artwork?.[O]||D.image,oe=f.index===M,Y=j=>{if(c!==f||f.target===0){j?.dispose();return}if(f.texture?.dispose(),f.texture=j,f.index=M,f.artIndex=O,f.pending=!1,B.material.map=j,B.material.needsUpdate=!0,B.visible=!!j,j){j.colorSpace=Ye;const[Se,Te]=Nt(j.image.width/j.image.height,5.06,3.32);B.scale.set(Se,Te,1),f.place.surround.scale.set((Se+.38)/5.44,(Te+.31)/3.68,1),f.fade=Le.matches?1:0,B.material.opacity=f.fade}f.progress===1&&(oe?R.showArtwork(O,!!j):X(f)),w=!0};te.load(We(H.src),Y,void 0,()=>Y(null)),w=!0}function X(f){const M=z[f.section+1];R.showRecord(f.records[f.index],{index:f.index,total:f.records.length,upcoming:M&&pe(M),hasArtwork:!f.place.image||!!f.texture,artIndex:f.artIndex}),f.shown=!0}function le(f){!c||c.pending||c.target===0||c.artIndex===f||q(c,c.index,f)}function ve(f){if(!c||c.pending||c.target===0)return;const M=c.index+f;M>=0&&M<c.records.length?q(c,M):f>0&&z[c.section+1]&&J(c.section+1)}function P(){c&&(R.dialog.open&&R.dialog.close(),c.target=0,w=!0)}function ue(f){if(!c)return;if(c.fade<1&&(c.fade=Le.matches?1:Math.min(1,c.fade+f/.21),c.place.image.material.opacity=c.fade),c.progress===1&&c.target===1){!c.pending&&!c.shown&&X(c);return}const M=Math.sign(c.target-c.progress),O=C===c.section+1,B=M<0?O?1:1.8:3.65;if(c.progress=Le.matches?c.target:G.clamp(c.progress+M*f/B,0,1),c.progress!==0||c.target!==0)return;const D=c;if(c=null,D.place.image&&(D.place.image.visible=!1,D.place.image.material.map=null,D.place.image.material.needsUpdate=!0),D.texture?.dispose(),document.body.classList.remove("visiting-specimen"),C!==null){const H=C;C=null,J(H,O?.95:void 0)}else requestAnimationFrame(()=>{c||D.trigger.focus({preventScroll:!0})})}function K(f){const M=bn(f),O=z[Je(f)],B=zn.matches&&b.find(Y=>Y.id===O.id);if(!B)return{...M,shift:0};const D=1-G.smoothstep(Math.abs(O.at-f),.008,.028),H=B.mount.position.toArray(),oe=M.look.map((Y,j)=>G.lerp(Y,H[j],D));return{...M,look:oe,shift:.25*D}}Xt.onclick=P;function be(f){y=f,ce.getRenderTarget().setSize(y?384:640,y?256:384);const O=Math.min(devicePixelRatio,y?1:1.5,Math.sqrt((y?21e5:38e5)/(innerWidth*innerHeight)));t.setPixelRatio(O),t.setSize(innerWidth,innerHeight,!1),t.getDrawingBufferSize(l),d.resize(l.x,l.y),Ge.setAttribute("aria-pressed",String(y)),Ge.textContent=y?"Full quality":"Light mode",k=0,w=!0}function Ue(){be(y),r.aspect=innerWidth/innerHeight}function J(f,M){if(c){C=f,P();return}m=f,I=f,i.go(z[f].at,M),w=!0}function nt(f){!f||c||(I=null,m=null,i.scrub(f),w=!0)}me.onclick=()=>J(lt(i.position,1)),qt.onclick=()=>J(lt(i.position,-1)),E("reset").onclick=f=>{f.preventDefault(),J(0)},Gt.onclick=()=>{i.pause(),w=!0},Ge.onclick=()=>be(!y),E("map").onclick=()=>{i.pause(),w=!0,Ee.showModal()},E("close").onclick=()=>Ee.close();const Tt=z.map((f,M)=>{const O=document.createElement("button");return O.type="button",O.dataset.stop=f.id,O.textContent=f.collection==="known"&&f.category?`Known · ${pe(f)}`:pe(f),O.onclick=()=>{Ee.close(),J(M)},O});E("map-stops").append(...Tt);const Ot=E("project-directory");z.forEach((f,M)=>{const O=f.collection==="future"&&xt[f.category];if(!O)return;const B=document.createElement("button");B.type="button",B.dataset.project=O.id,B.textContent=O.name,B.onclick=()=>J(M),Ot.append(B)});const it=()=>Ee.open||mt.open||c!==null;addEventListener("hashchange",()=>{const f=z.findIndex(M=>M.id===location.hash.slice(1));f>=0&&J(f)}),addEventListener("wheel",f=>{if(it()||f.ctrlKey||Math.abs(f.deltaX)>Math.abs(f.deltaY))return;if(ie.contains(f.target)&&ie.scrollHeight>ie.clientHeight+2){const O=ie.scrollHeight-ie.clientHeight;if(f.deltaY>0?ie.scrollTop<O-1:ie.scrollTop>1)return}f.preventDefault();const M=f.deltaMode===1?16:f.deltaMode===2?innerHeight:1;nt(f.deltaY*M)},{passive:!1}),ut.addEventListener("touchstart",f=>{x=f.touches.length===1?f.touches[0].clientY:null},{passive:!0}),ut.addEventListener("touchmove",f=>{if(x===null||f.touches.length!==1)return;const M=f.touches[0].clientY;nt((x-M)*2.4),x=M},{passive:!0}),addEventListener("keydown",f=>{if(c&&!Ee.open&&f.key==="Escape"){f.preventDefault(),P();return}if(it()||f.target.closest?.(".section-gallery:not(.between-stops) #chapter-copy")||f.altKey||f.metaKey||f.ctrlKey)return;if(f.key==="Escape"&&i.auto){i.pause(),w=!0;return}const M={ArrowDown:110,ArrowUp:-110,PageDown:180,PageUp:-180};f.key in M&&(f.preventDefault(),nt(M[f.key]))}),document.addEventListener("visibilitychange",()=>{v=performance.now(),w=!0});const ho=Sn.matches?"Swipe to travel":"Scroll to walk";addEventListener("resize",Ue),Ue();function It(f){requestAnimationFrame(It);const M=(f-v)/1e3;v=f;const O=i.position===1&&i.target===1&&!i.auto,B=O&&!it()&&!document.hidden;!O&&(p||h.elapsed)?(h.reset(),p=!1,w=!0):B&&!p&&h.tick(M)&&(p=!0,w=!0);const D=U.updateWater(f,B&&!Le.matches,y),H=c&&(c.progress!==c.target||c.fade<1||c.target===1&&!c.pending&&!c.shown)||i.auto||Math.abs(i.target-i.position)>0;if(document.hidden)return;if(!w&&!H){D&&d.render(o,r,1);return}!y&&H&&(k=M>.035?k+1:Math.max(0,k-1),k>100&&be(!0));const oe=Math.max(0,Math.min(M,.08));c?ue(oe):i.tick(oe,Le.matches);const{position:Y,look:j,shift:Se}=c?qo(c.origin,c.place.layout,c.progress):K(i.position);r.position.set(...Y),U.update(Y[2],te,()=>{w=!0},t);for(const{mount:we,materials:Oe}of b){const Ie=Math.abs(we.position.z-r.position.z),Be=1-G.smoothstep(Ie,22,34);we.visible=Be>.01;for(const ct of Oe)ct.opacity=Be}const Te=i.position/Ke,uo=ye.matches?1.7*Math.max(0,1-Te/.48):0,mo=ye.matches?0:G.clamp((1.65-r.aspect)*1.8,0,.65);r.lookAt(j[0]+(c?0:uo),j[1]+(c?0:mo),j[2]);const go=ye.matches?74:G.clamp(G.radToDeg(2*Math.atan(Math.tan(G.degToRad(31.25))*(16/9)/r.aspect)),31,83),vo=ye.matches?0:3*Math.exp(-Math.pow((Te-.58)/.19,4));if(r.fov=go+vo,c){const{x:we,y:Oe,scale:Ie}=c.place.mount?Go(r.aspect,ye.matches):{x:0,y:0,scale:1},Be=G.smoothstep(c.progress,.48,1);c.place.mount?.scale.setScalar(Ie);const ct=G.lerp(c.origin.shift,Oe,Be);r.setViewOffset(innerWidth,innerHeight,we*innerWidth*Be,ct*innerHeight,innerWidth,innerHeight)}else Se?r.setViewOffset(innerWidth,innerHeight,0,Se*innerHeight,innerWidth,innerHeight):r.view?.enabled&&r.clearViewOffset();r.updateProjectionMatrix(),r.updateMatrixWorld(),Cn.style.transform=`scaleX(${i.position})`;const at=!!c||i.moving,Q=Je(i.position),Bt=z[Q].id==="atrium"&&!i.auto&&!c;if(document.body.classList.toggle("between-stops",!oo(i.position,Q)),document.body.classList.toggle("travelling",at&&!Bt),ie.inert=at&&!Bt,Gt.hidden=!i.auto,Xt.hidden=!c||R.dialog.open||c.target===0,Q!==g){g=Q,document.body.dataset.stop=z[g].id,Ot.hidden=z[g].id!=="future",R.fill(z[g]);const we=wt[z[g].id]?.art[0];E("cover-description").textContent=we?.alt||"",Tt.forEach((Oe,Ie)=>Oe.setAttribute("aria-current",Ie===g?"step":"false"))}!c&&!i.auto&&I!==null&&(Q===I&&!at&&E("title").focus({preventScroll:!0}),I=null);const rt=Q===z.length-1;me.hidden=rt&&i.position>=1-3e-5,Ve.hidden=i.position!==1||i.target!==1,Ve.disabled=!p,kn.hidden=Ve.hidden||p,qt.hidden=Q===0;const st=pe(z[lt(i.position,1)]),At=rt?"Take a seat":Q===0?"Enter the library":Q===1?"To the Known Collection":st==="Reflection Chamber"?"To the Reflection Chamber":"Next";me.textContent!==At&&(me.textContent=At),me.title=st,me.setAttribute("aria-label",Q<=1||rt?me.textContent:`Next: ${st}`);const Et=E("location"),Lt=c?"Specimen alcove":i.auto&&m!==null?`To ${pe(z[m])}`:pe(z[Q]);Et.textContent!==Lt&&(Et.textContent=Lt);const Rt=c?c.target===0?"Returning to the gallery":R.dialog.open?"":"Entering the alcove":ho;E("hint").textContent!==Rt&&(E("hint").textContent=Rt);const Pt=G.smoothstep(-Y[2],171,184);o.background.copy(n).lerp(a,Pt),d.render(o,r,Pt),w=!1}requestAnimationFrame(It)}On().catch(e=>{console.error(e),ie.hidden=!0,E("map").hidden=!0,Ge.hidden=!0,E("fallback").hidden=!1});

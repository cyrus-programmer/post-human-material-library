import * as THREE from 'three';
import { Reflector } from './vendor/Reflector.js';

const pi = Math.PI, tau = pi * 2;
const rgb = hex => new THREE.Color(hex);
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = THREE.MathUtils.lerp;
const clamp = THREE.MathUtils.clamp;
const archSteps = 112;
const baseY = -.085;

function add(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function surface(columns, rows, sample, tint) {
  const positions = [], uv = [], color = [], faces = [];
  for (let row = 0; row <= rows; row++) {
    for (let col = 0; col <= columns; col++) {
      const u = col / columns, t = row / rows;
      positions.push(...sample(u, t));
      uv.push(u, t);
      if (tint) color.push(...tint(u, t).toArray());
      if (row < rows && col < columns) {
        const i = row * (columns + 1) + col;
        faces.push(i, i + columns + 1, i + 1, i + 1, i + columns + 1, i + columns + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (tint) geometry.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

// Measured in local metres. Each outline has its own shoulders, crown, and feet.
const portals = [
  { x: 4.8, z: 0, bounds: [-24, 24], depth: 4.9, bend: -.65, pitch: 1.55, phase: .3,
    dye: '#f23b60', light: '#ffa882', shade: '#702641', entrance: true,
    outline: [[-7.35,0],[-6.93,1.45],[-6.05,4.0],[-4.10,6.9],[-1.25,9.18],[2.13,9.94],[5.07,8.98],[6.85,7.05],[7.09,5.12],[6.08,3.11],[4.93,1.28],[4.42,0]] },
  { x: -10.1, z: -26, bounds: [-14, 4.58], depth: 10.2, bend: -1.1, pitch: 2.68, phase: 1.95,
    dye: '#f75465', light: '#ffbd8e', shade: '#87394c', art: 'branching', display:{x:-6.68,y:2.72,z:2.48,angle:.43,width:4.48,height:2.93},
    outline: [[-4.92,0],[-4.62,1.63],[-4.14,4.3],[-2.36,6.75],[-.15,8.4],[1.66,8.14],[3.12,6.54],[4.1,4.41],[3.86,2.98],[2.85,1.4],[2.61,0]] },
  { x: -.02, z: -26, bounds: [-5.50, 5.57], depth: 8.6, bend: -.76, pitch: 1.66, phase: 4.2,
    dye: '#b435ef', light: '#ec9eff', shade: '#64267e', art: 'cells',
    outline: [[-3.3,0],[-3.66,1.34],[-4.19,3.05],[-3.83,4.72],[-2.49,5.52],[-.72,5.43],[.95,4.9],[2.65,4.96],[3.94,4.27],[4.27,2.9],[3.78,1.32],[3.37,0]] },
  { x: 10.0, z: -26, bounds: [-4.45, 15], depth: 7.9, bend: 1.45, pitch: 2.05, phase: 5.54,
    dye: '#32baf0', light: '#a7f2fd', shade: '#296985', art: 'lamellae', display:{x:5.85,y:3.0,z:2.68,angle:-.43,width:3.88,height:2.73},
    outline: [[-4.22,0],[-3.45,.84],[-2.91,2.72],[-3.02,5.55],[-2.29,8.25],[-.59,10.65],[1.22,11.25],[2.67,10.48],[3.49,8.35],[3.63,5.84],[2.8,2.56],[3.85,0]] }
];

// The curve is measured along the wall before it turns across the room. At
// the spring line the wall is vertical; a quarter ellipse turns it horizontal.
// Its upper edge lies beyond the viewing position, within the entrance vault.
function wallToCeiling(x, h, entrance) {
  const bell = (centre, width) => Math.exp(-Math.pow((x-centre)/width,2));
  const spring = entrance ? 5.55+2.95*bell(5.1,6.3)
    : 5.05+2.47*bell(-10.2,4.8)+4.80*bell(10.7,4.6);
  const radius = entrance ? 2.85 : 3.12;
  const arcLength = pi*.5*radius;
  const rise = Math.max(0,h-spring), angle = Math.min(pi*.5,rise/radius);
  const bend = Math.sin(angle);
  let vertical = h < spring ? h : spring+radius*bend;
  const extra = Math.max(0,rise-arcLength);
  const room = Math.max(.3,16-spring-arcLength);
  const portion = clamp(extra/room,0,1);
  // The atrium return stops behind the entrance throat and rises above
  // its sightline so the two room shells meet outside the visible aperture.
  const run = entrance ? 24 : 14.25;
  if (!entrance) vertical += 4.1*THREE.MathUtils.smootherstep(portion,.44,1);
  const horizontal = radius*1.3*(1-Math.cos(angle)) + extra*1.3
    + (run-room*1.3)*portion*portion*(2-portion);
  return [vertical,horizontal,bend];
}

function soffitFields(x, z, entrance) {
  const travel = z+(entrance ? 0 : 26);
  const left = -5.5 + .32*travel + 1.14*Math.sin(travel*.23-.48);
  const right = 5.55 + .18*travel + 1.73*Math.sin(travel*.19+.45);
  const a = x-left, b=x-right;
  const ridge = .72*Math.exp(-Math.pow(a/1.76,2))+.63*Math.exp(-Math.pow(b/2.05,2));
  const recess = .69*Math.exp(-Math.pow((a-2.03)/1.39,2))+.60*Math.exp(-Math.pow((b+2.15)/1.38,2));
  return [ridge,recess];
}

function buildCarving(scene, stone, portal, artworkMap) {
  const mount = new THREE.Group();
  mount.position.set(portal.x, 0, portal.z);
  scene.add(mount);
  const profile = new THREE.CatmullRomCurve3(portal.outline.map(([x,y]) => portal.art==='cells' ? v(x*1.16,y*1.22+baseY,0) : v(x,y+baseY,0)));
  const hue = rgb(portal.dye), shade = rgb(portal.shade);
  const purple = rgb(portal.entrance ? '#765373' : '#8e73a0');
  const lip = u => {
    const p = profile.getPointAt(u);
    const z = portal.pitch * (.40 + .58 * Math.cos(tau * u + portal.phase)
      + .33 * Math.sin(2 * tau * u - .36));
    return [p.x, p.y, z];
  };

  // The inner tunnel changes section as it turns. Its front tangent continues
  // through a broad rounded shoulder into the adjacent gallery walls.
  const reveal = (u, d) => {
    const [x, y, z] = lip(u);
    const crown = Math.sin(pi * u), eased = d * d * (3 - 2 * d);
    const curl = Math.sin(tau * u + portal.phase - d * 2.8);
    const waist = Math.sin(pi * d * .83);
    return [x * (1 - .17 * waist) + portal.bend * eased + .87 * waist * curl * crown,
      baseY + (y - baseY) * (1 - .15 * waist) + .64 * waist * Math.sin(tau * u - d * 2) * crown,
      z * (1 - d) - portal.depth * d];
  };

  const boundary = u => {
    const [left, right] = portal.bounds;
    if (u < .25) return [left, mix(baseY, 16, u * 4)];
    if (u > .75) return [right, mix(16, baseY, (u - .75) * 4)];
    return [mix(left, right, (u - .25) * 2), 16];
  };

  const outer = (u, t) => {
    const [x, y, z] = lip(u), [bx, by] = boundary(u);
    const rounded = t * t * (2 - t), shoulder = Math.sin(pi * t);
    const crown = Math.sin(pi * u);
    const px = mix(x, bx, rounded) + .46 * shoulder * crown * Math.sin(tau * u + portal.phase);
    const py = mix(y, by, rounded) + .28 * shoulder * crown;
    const worldX = portal.x + px;
    const [roofY,forward,bend] = wallToCeiling(worldX,py,portal.entrance);
    // The stems broaden at their spring lines, then continue as shallow
    // sculpted returns in the ceiling itself.
    const stemHeight=Math.min(roofY,8.6);
    let stems=0;
    if(!portal.entrance){
      for(const pier of [-5.52,5.55]){
        const stem=pier+.56*Math.sin(stemHeight*.47+pier*.63);
        stems+=1.50*Math.exp(-Math.pow((worldX-stem)/(.97+.13*stemHeight),2));
      }
    }
    const field=1.11*Math.sin(worldX*.32+stemHeight*.19)+.70*Math.cos(worldX*.19-stemHeight*.28)
      +.115*stemHeight+stems+forward;
    const shoulderDepth = portal.entrance ? 2.2 : 1.25;
    const influence = t*t*(3-2*t);
    let pz = mix(z, field, influence) + shoulderDepth*(1+.34*Math.sin(tau*u+portal.phase))
      * Math.sin(pi*t)*(1-t)**2;
    if (portal.display) {
      const panel=portal.display, dx=px-panel.x, dy=py-panel.y;
      const niche=Math.pow(Math.pow(dx/(panel.width*.61),4)+Math.pow(dy/(panel.height*.77),4),.25);
      const weight=(1-THREE.MathUtils.smootherstep(niche,.67,1.76))*THREE.MathUtils.smootherstep(t,.04,.25);
      const pocket=.34*(1-THREE.MathUtils.smootherstep(niche,.72,1.27));
      pz=mix(pz,panel.z-Math.tan(panel.angle)*dx-pocket,weight);
    }
    const [ridge,recess]=soffitFields(worldX,pz+portal.z,portal.entrance);
    const curvedY=roofY+bend*bend*(recess-ridge);
    const flow=THREE.MathUtils.smootherstep(t,0,.49);
    return [px,mix(py,curvedY,flow),pz];
  };

  const wallFraction = .5;
  const skin = surface(archSteps, 104, (u, t) => t < wallFraction
    ? reveal(u, 1 - t / wallFraction) : outer(u, (t - wallFraction) / (1 - wallFraction)), (u, t) => {
    const foot = Math.exp(-10 * Math.min(u, 1 - u));
    if (t <= wallFraction) {
      const d = 1 - t / wallFraction;
      return shade.clone().multiplyScalar(.49).lerp(hue, .12 + .23 * foot + .095 * Math.sin(pi * d));
    }
    const r = (t-wallFraction)/(1-wallFraction);
    const throat = shade.clone().multiplyScalar(.49).lerp(hue,.12+.23*foot);
    const [px,py,pz] = outer(u,r);
    const [ridge,recess] = soffitFields(px+portal.x,pz+portal.z,portal.entrance);
    const high = THREE.MathUtils.smootherstep(py,3.9,9.3);
    const plaster = rgb(portal.entrance ? '#aa869f' : '#b498c4');
    const stoneFace = purple.clone().lerp(plaster,high*(.54+.24*recess))
      .multiplyScalar(.94+.095*high*recess-.105*high*ridge);
    return throat.lerp(stoneFace,THREE.MathUtils.smootherstep(r,0,.54));
  });
  add(mount, skin, stone);

  for (const side of [0,1]) {
    // Follow the whole foot, including the return around the lip of the opening.
    contactJoint(mount, t => t < .5 ? outer(side,1-2*t) : reveal(side,2*t-1), portal.dye);
  }

  addLaminatedReveal(mount, portal, outer, reveal);
  addResinLayers(mount, portal, reveal);

  const footLight = new THREE.PointLight(portal.dye, portal.entrance ? 38 : 26, 24, 2);
  footLight.position.set(portal.x + (portal.entrance ? 1.55 : -.65), 2.08, portal.z - 2.45);
  scene.add(footLight);

  if (portal.art) {
    const panelX = portal.bend + (portal.art === 'cells' ? .73 : -.17);
    const panelY = portal.art === 'cells' ? 2.20 : 2.5;
    const backZ = (x, y) => -portal.depth - 2.25 + .27*x + .018*x*x
      + .09 * Math.cos(y * .83 + x * .23);
    const endSection = (u,t) => {
      const [x,y] = reveal(u,1);
      const radius = 1 - .15 * t;
      const px = portal.bend + (x - portal.bend)*radius;
      const py = baseY + (y-baseY)*radius;
      return [px,py,backZ(px,py)];
    };
    // The cap is cut to this tunnel's outline, and meets the tunnel on every side.
    const backWall = (u,t) => {
      const [x,y] = endSection(u,1);
      const px = mix(portal.bend,x,t), py = mix(baseY,y,t);
      return [px,py,backZ(px,py)];
    };
    const backTone = (u,t) => shade.clone().lerp(rgb(portal.light),.10+.19*Math.sin(pi*u)*t)
      .multiplyScalar(.62+.12*Math.cos(u*pi)*t);
    add(mount,surface(archSteps,24,backWall,backTone),stone);
    const cove = (u,t) => {
      const [x,y,z] = reveal(u,1);
      const [bx,by,bz] = endSection(u,1);
      const rounded = 1-Math.cos(pi*.5*t);
      return [mix(x,bx,rounded), mix(y,by,rounded), mix(z,bz,Math.sin(pi*.5*t))];
    };
    add(mount,surface(archSteps,18,cove,(u,t) => shade.clone().multiplyScalar(.45+.16*Math.sin(t*pi))),stone);
    for (const side of [0,1]) contactJoint(mount,t=>cove(side,t),portal.shade);
    const backLight = new THREE.PointLight(portal.dye, 38, 12, 2);
    backLight.position.set(portal.x + portal.bend - 2.5, 1.35, portal.z - portal.depth + 1.8);
    scene.add(backLight);
    if(portal.display) {
      const d=portal.display;
      addFrame(mount,portal,d.x,d.y,d.z+.13,d.angle,d.width,d.height,artworkMap);
    } else {
      addFrame(mount,portal,panelX,panelY,backZ(panelX,panelY)+.40,-.31,3.36,2.18,artworkMap);
    }

  }
  return skin;
}

// Each lobe is a local rise within the same translucent surface. Their centres
// meander independently through the depth of the reveal and die into the wall.
const lobes = [
  {depth:.07, centre:.75, reach:.41, slope:-.36, phase:.4,  width:.14, height:.69},
  {depth:.26, centre:.24, reach:.36, slope:.51,  phase:3.3, width:.21, height:.88},
  {depth:.44, centre:.77, reach:.42, slope:.53,  phase:1.2, width:.17, height:1.00},
  {depth:.57, centre:.34, reach:.50, slope:-.61, phase:4.7, width:.24, height:.89},
  {depth:.77, centre:.66, reach:.36, slope:-.39, phase:2.6, width:.15, height:.71},
  {depth:.27, centre:.95, reach:.36, slope:-.53, phase:4.1, width:.13, height:.83},
  {depth:.69, centre:.05, reach:.26, slope:.47, phase:2.65, width:.11, height:.60}
];

function laminateRelief(u, d, phase) {
  let height = 0, crest = 0, overlap = 0;
  for (const lobe of lobes) {
    const a = tau*u+lobe.phase+phase*.36;
    const centre = lobe.depth + lobe.slope*(u-lobe.centre) + .115*Math.sin(a) + .041*Math.sin(2*a+phase);
    const run = (d-centre)/lobe.width;
    // The long rise and shorter return give the cross section a rolled edge.
    const profile = run < 0 ? Math.exp(-run*run*.72) : Math.exp(-run*run*8.1);
    const span = (u-lobe.centre)/lobe.reach;
    const envelope = Math.exp(-span*span*1.65);
    const volume = lobe.height*profile*envelope;
    height += volume;
    crest += envelope*Math.exp(-run*run*17);
    overlap += envelope*Math.exp(-Math.pow((run-.38)*2.45,2));
  }
  return [height,crest,overlap];
}

function addLaminatedReveal(mount, portal, outer, reveal) {
  const columns = 144, rows = 112;
  const phase = portal.phase;
  const dye = rgb(portal.dye), pearl = rgb(portal.light), pigment = rgb(portal.shade);
  const data = [], palette = [];
  const shellAt = (u,d) => d < 0 ? outer(u,-d) : reveal(u,d);
  const geometry = surface(columns,rows,(u,t)=>{
    const d = mix(1,-.24,t);
    const shoulder = .115+.059*Math.sin(tau*u+phase)+.025*Math.sin(2*tau*u-phase);
    const coverage = THREE.MathUtils.smoothstep(d+shoulder,0,.15)
      * (1-THREE.MathUtils.smoothstep(d,.82+.045*Math.sin(tau*u+phase),1));
    const [height,crest,overlap] = laminateRelief(u,d,phase);
    // A forward turn at the crest lets this single sheet fold back across
    // itself. Its overlapping faces transmit differently as the viewer moves.
    const swept = clamp(d+.155*height*coverage,-.24,1);
    const p = v(...shellAt(u,swept));
    const edge = v(...shellAt(Math.min(1,u+.001),swept))
      .sub(v(...shellAt(Math.max(0,u-.001),swept)));
    const depth = v(...shellAt(u,Math.min(1,swept+.001)))
      .sub(v(...shellAt(u,Math.max(-.24,swept-.001))));
    const normal = depth.cross(edge).normalize();
    const separation = (.08+height*(portal.entrance ? .92 : .72))*coverage;
    p.addScaledVector(normal,separation+.003);
    // The shell meets the finished floor continuously along its entire length.
    const anchor = THREE.MathUtils.smoothstep(Math.min(u,1-u),0,.065);
    p.y = mix(baseY,p.y,anchor);
    const foot = Math.exp(-8*Math.min(u,1-u));
    const mineral = pigment.clone().lerp(dye,.48+.21*Math.min(1,crest))
      .multiplyScalar(1-.58*Math.min(1,overlap)).lerp(pearl,.012+.052*foot);
    palette.push(...mineral.toArray());
    data.push(coverage,height,Math.min(1,overlap),foot);
    return p.toArray();
  });
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(palette,3));
  geometry.setAttribute('lamination',new THREE.Float32BufferAttribute(data,4));

  // Direct gallery lighting and the shared environment illuminate both stone and
  // resin. Light scattered through the dye builds where the material gets thicker.
  const resin = new THREE.MeshPhysicalMaterial({
    color:0xffffff, vertexColors:true, roughness:.46, metalness:0,
    clearcoat:.24, clearcoatRoughness:.34, ior:1.44, specularIntensity:.41,
    transparent:true, depthWrite:false, side:THREE.DoubleSide, forceSinglePass:true
  });
  resin.onBeforeCompile = shader => {
    shader.uniforms.laminateDye = {value:dye};
    shader.uniforms.laminatePearl = {value:pearl};
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 lamination;
      varying vec4 vLaminate;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vLaminate=lamination;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>',`#include <common>
      varying vec4 vLaminate;
      uniform vec3 laminateDye;
      uniform vec3 laminatePearl;`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor += .055*vLaminate.z;`)
      .replace('#include <opaque_fragment>',`
        float relief=clamp(vLaminate.y,0.,1.35);
        float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);
        float foot=vLaminate.w;
        float scatter=(.14+.15*relief+.11*grazing+.39*foot)*(1.-.59*vLaminate.z);
        vec3 transmitted=mix(laminateDye,laminatePearl,.017+.19*foot+.09*grazing);
        outgoingLight += transmitted*scatter;
        diffuseColor.a *= vLaminate.x*(.48+.13*relief+.09*grazing+.14*vLaminate.z);
        #include <opaque_fragment>`);
  };
  add(mount,geometry,resin).renderOrder=12;
}

// Cast layers lift gradually from the lining at different depths. Their highlights
// are calculated on the curved surface so they follow the wall while travelling.
function addResinLayers(mount, portal, reveal) {
  const dye = rgb(portal.dye);
  const pearl = rgb(portal.light);
  const satin = new THREE.MeshPhysicalMaterial({
    color: dye.clone().lerp(pearl, .21), emissive: dye, emissiveIntensity: .1,
    roughness: .41, ior: 1.42, specularIntensity: .28,
    side: THREE.DoubleSide, transparent: true, depthWrite: false, forceSinglePass: true
  });
  satin.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      varying vec2 layerUv;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      layerUv = uv;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 layerUv;`).replace('#include <opaque_fragment>', `
      float edge = smoothstep(.76,1.,layerUv.y);
      float overlap = smoothstep(.0,.33,layerUv.y) * (1. - .38 * smoothstep(.83,1.,layerUv.y));
      float falloff = smoothstep(0.,.09,layerUv.x) * (1. - smoothstep(.91,1.,layerUv.x));
      float foot = exp(-8.3 * min(layerUv.x,1.-layerUv.x));
      float angle = pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight += diffuseColor.rgb*(.17 + .17*edge + .29*foot + .095*angle);
      diffuseColor.a *= falloff*overlap*(.21 + .15*edge + .11*angle);
      #include <opaque_fragment>`);
  };

  const count = portal.entrance ? 5 : 4;
  for (let layer = 0; layer < count; layer++) {
    const age = layer / Math.max(1, count - 1);
    const geometry = surface(124, 30, (u, t) => {
      const arc = Math.sin(pi*u);
      const phase = portal.phase + layer*1.23;
      const blend = Math.sin(pi*t*.63)*arc;
      const start = .06 + age*.62 + .085 * Math.sin(tau*u + phase);
      const spread = (.16 + .12 * Math.cos(tau*u - phase))*t;
      const depth = clamp(start + spread, .025, .96);
      const [x, y, z] = reveal(u, depth);
      const [leftX] = reveal(0, depth);
      const [rightX] = reveal(1, depth);
      const mid = (leftX + rightX) * .5;
      return [
        x + (mid-x)*blend*(.20+.09*Math.sin(tau*u+phase)),
        y - arc*blend*(.64 + .27*Math.cos(tau*u-.8*layer)),
        z + .21*blend*Math.sin(tau*u + phase)
      ];
    });
    add(mount, geometry, satin).renderOrder = 18 - layer;
  }
}

function addFrame(parent, portal, x, y, z, angle, width, height, artworkMap) {
  const mount = new THREE.Group();
  mount.position.set(x, y, z);
  mount.rotation.y = angle;
  parent.add(mount);
  // A cast surround flares into the stone behind it. The print sits behind
  // the rounded inner return, so the grazing light can pick out its recessed edge.
  const corner = (u, halfW, halfH, power) => {
    const a = u*tau, x = Math.cos(a), y = Math.sin(a);
    return [halfW * Math.sign(x) * Math.pow(Math.abs(x),power),
      halfH * Math.sign(y) * Math.pow(Math.abs(y),power)];
  };
  const sections = [
    [.53,.43,-.48,.40], [.40,.32,-.24,.36], [.26,.22,-.045,.30],
    [.16,.13,.048,.24], [.08,.07,.046,.23], [.045,.037,-.01,.22], [0,0,-.045,.22]
  ];
  const matte = rgb('#605064').lerp(rgb(portal.shade),.19);
  const facing = new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide});
  add(mount,surface(88,sections.length-1,(u,t)=>{
    const [dw,dh,z,power] = sections[Math.round(t*(sections.length-1))];
    const [px,py] = corner(u,width*.5+dw,height*.5+dh,power);
    return [px,py,z];
  },(u,t)=>matte.clone().multiplyScalar(.83+.21*Math.sin(pi*t)-.52*t**6)),facing);
  const artwork = new THREE.ShaderMaterial({
    uniforms:{dye:{value:rgb(portal.art === 'branching' ? '#ce4547' : portal.art === 'cells' ? '#803fa1' : '#328478')},
      pearl:{value:rgb(portal.art === 'branching' ? '#ffc4a6' : portal.art === 'cells' ? '#e5a2bc' : '#c5d477')},
      seed:{value:portal.phase}},
    toneMapped:false,
    vertexShader:`
      varying vec2 uvPrint;
      void main(){uvPrint=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      varying vec2 uvPrint; uniform vec3 dye, pearl; uniform float seed;
      vec2 hash(vec2 p){return fract(sin(vec2(dot(p,vec2(12.7,83.3)),dot(p,vec2(21.3,71.7))))*7831.7);}
      vec2 cells(vec2 p){
        vec2 id=floor(p), f=fract(p); float a=5., b=5.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          vec2 k=vec2(float(i),float(j)), q=k+.12+.76*hash(id+k+seed)-f;
          float d=dot(q,q);
          if(d<a){b=a; a=d;}else{b=min(b,d);}
        }
        return vec2(sqrt(a), sqrt(b)-sqrt(a));
      }
      void main(){
        vec2 p=(uvPrint-.5)*vec2(1.35,1.);
        p+=.045*vec2(sin(13.*p.y+seed)+sin(17.*p.x-9.*p.y),cos(p.x*15.+p.y*8.));
        p+=.023*vec2(cos(p.y*38.),sin(p.x*31.+seed));
        vec2 primary=cells(p*3.1), micro=cells(p*10.+primary.x*1.2);
        float filaments=exp(-13.*primary.y), detail=exp(-19.*micro.y);
        float nucleus=exp(-10.*primary.x*primary.x);
        vec3 c;
        if(seed<3.){
          float axis=length(p-vec2(-.5,-.3))*11.+3.5*primary.x;
          float branches=pow(.5+.5*cos(axis+micro.x*2.),4.);
          c=dye*(.25+.62*branches)+pearl*(.44*filaments+.1*detail);
        }else if(seed<5.){
          c=dye*(.23+.55*primary.x+.16*detail)+pearl*(.40*filaments+.22*nucleus);
        }else{
          float striae=.5+.5*cos(27.*length(p-vec2(.37,-.14))+5.*primary.x);
          c=dye*(.3+.31*striae+.33*nucleus)+pearl*(.30*filaments+.21*striae*striae+.061*detail);
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  });
  const print = surface(88,1,(u,t)=>{
    const [x,y] = corner(u,width*.5,height*.5,.22);
    return [x*t,y*t,-.037];
  });
  const p = print.attributes.position, uv = print.attributes.uv;
  for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/width+.5,p.getY(i)/height+.5);
  artwork.side = THREE.DoubleSide;
  const printedPigment = artworkMap ? new THREE.MeshBasicMaterial({
    map:artworkMap, color:0xf1e8ed, side:THREE.DoubleSide, toneMapped:false
  }) : artwork;
  if(artworkMap) artwork.dispose();
  add(mount,print,printedPigment);
}

function contactJoint(parent, path, hue) {
  const seam = new THREE.ShaderMaterial({
    uniforms:{hue:{value:rgb(hue)}}, transparent:true, depthWrite:false, side:THREE.DoubleSide,
    polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-2,
    vertexShader:`
      varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      uniform vec3 hue; varying vec2 vUv;
      void main(){
        float d=abs(vUv.y*2.-1.);
        float contact=1.-smoothstep(0.,.8+fwidth(d),d);
        vec3 c=mix(vec3(.019,.008,.025),hue*.19,.30*smoothstep(.15,.7,d));
        gl_FragColor=vec4(c,.36*contact);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const geom = surface(88,8,(u,t)=>{
    const [x,,z] = path(u), a=path(Math.max(0,u-.002)), b=path(Math.min(1,u+.002));
    const dx=b[0]-a[0], dz=b[2]-a[2], l=Math.max(.001,Math.hypot(dx,dz));
    const w=(t-.5)*.62;
    return [x-dz/l*w,.006,z+dx/l*w];
  });
  add(parent,geom,seam).renderOrder=22;
}

function entranceWall(scene, stone) {
  const profile = (u, t) => {
    const z = 23 - 38 * u;
    const lobe = Math.exp(-Math.pow((z - 5 - 3 * t) / 7, 2));
    return [-16 + (7.4 + 6.2 * t * t) * lobe + 1.3 * Math.sin(z * .23 - t * 4.8)
      + 2.6*t + lobe*(3.9*t+2.4*t*t), baseY+t*14,z];
  };
  add(scene, surface(68, 46, profile, (u, t) => rgb('#513e60').lerp(rgb('#deb5e6'),
    .32 * Math.exp(-18 * t)).multiplyScalar(.73 + .19 * Math.sin(u * tau * 1.4 + t * 2))), stone);
  contactJoint(scene, u=>profile(u,0), '#ca93d7');
  // A dim recessed light follows the floor curve and fades into the wall.
  const wash = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
      varying vec2 vUv;
      void main(){
        float edgeFade = smoothstep(0.,.13,vUv.x)*(1.-smoothstep(.83,1.,vUv.x));
        float light = exp(-8.*vUv.y)*edgeFade;
        gl_FragColor = vec4(.73,.46,.91,.64*light);
        #include <colorspace_fragment>
      }`
  });
  add(scene, surface(96,16,(u,t)=>{
    const [x,y,z] = profile(u, (.10 + .48*t)/14);
    return [x+.044, y, z];
  }), wash).renderOrder=19;
}

function polishedFloor(scene) {
  const material = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.46,
    metalness:.14, side:THREE.DoubleSide});
  const floor = surface(118, 148, (u,t) => [66*u-33,-.038,31-105*t], (u,t) => {
    const x = 66*u-33, z = 31-105*t;
    const c = rgb('#343153').lerp(rgb('#393787'),THREE.MathUtils.smootherstep(-z,3,17));
    for (const portal of portals) {
      for (const foot of [portal.outline[0][0], portal.outline.at(-1)[0]]) {
        const dx = (x - portal.x - foot) / 2.75, dz = (z - portal.z + .7) / 8.2;
        c.lerp(rgb(portal.dye), .32 * Math.exp(-dx * dx - dz * dz));
      }
    }
    return c;
  });
  add(scene, floor, material);
  const reflection = new Reflector(new THREE.PlaneGeometry(64,103), {
    textureWidth:640, textureHeight:384, multisample:0, color:'#8b738f', clipBias:.004
  });
  reflection.rotation.x = -pi / 2;
  reflection.position.set(0,-.028,-20);
  const reflectionTexture = reflection.getRenderTarget().texture;
  reflectionTexture.generateMipmaps = true;
  reflectionTexture.minFilter = THREE.LinearMipmapLinearFilter;
  const shader = reflection.material;
  shader.transparent = true;
  shader.depthWrite = false;
  shader.fragmentShader = shader.fragmentShader
    .replace('vec4 base = texture2DProj( tDiffuse, vUv );', `
      vec2 uv = vUv.xy / vUv.w;
      float r=.003+.006*smoothstep(.12,.98,uv.y);
      vec4 base=textureLod(tDiffuse,uv,2.75)*.28;
      base+=textureLod(tDiffuse,uv+vec2(r,r*1.8),3.)*.18;
      base+=textureLod(tDiffuse,uv-vec2(r,r*1.8),3.)*.18;
      base+=textureLod(tDiffuse,uv+vec2(-r,r*2.7),3.5)*.18;
      base+=textureLod(tDiffuse,uv-vec2(-r,r*2.7),3.5)*.18;`)
    .replace('vec4( blendOverlay( base.rgb, color ), 1.0 )',
      'vec4( blendOverlay( base.rgb, color ), .29 )');
  scene.add(reflection);
  return reflection;
}

// The three carved bays meet at identical coordinates. Share their boundary
// normals so light crosses the joins like one continuous piece of stone.
function joinBaySurfaces(left, right) {
  const leftNormals = left.attributes.normal;
  const rightNormals = right.attributes.normal;
  const row = leftNormals.count - archSteps - 1;
  const summed = new THREE.Vector3();
  const neighbour = new THREE.Vector3();
  for (let i = 0; i <= archSteps / 4; i++) {
    const leftIndex = row + archSteps - i;
    const rightIndex = row + i;
    summed.fromBufferAttribute(leftNormals, leftIndex);
    neighbour.fromBufferAttribute(rightNormals, rightIndex);
    if (summed.dot(neighbour) < 0) neighbour.negate();
    summed.add(neighbour).normalize();
    leftNormals.setXYZ(leftIndex, summed.x, summed.y, summed.z);
    rightNormals.setXYZ(rightIndex, summed.x, summed.y, summed.z);
  }
}

// The atrium follows one folded perimeter. A full-height coral return projects
// into the foreground. Its back opens onto the walk to the collection threshold.
function buildDisplayAtrium(scene, stone, artwork) {
  const points = [[-22,-6],[-16,-8],[-11,-10],[-6.6,-12.2],[-2.72,-14.35],
    [-2.30,-15.8],[-4.8,-17.25],[-8.4,-18.8],[-11,-21],[-11.6,-24],
    [-10.1,-26],[-6,-28],[-1,-29],[4.5,-29.3],[9.5,-28.6],[14,-26.2],
    [17,-23],[18,-18],[20,-9]];
  const path = new THREE.CatmullRomCurve3(points.map(([x,z])=>v(x,0,z)));
  path.arcLengthDivisions = 1500;
  const length = path.getLength();
  // Across this S-shaped fold the vault falls into a rounded lip, then rolls
  // up to a pink-lit return. Its far end dissolves into the rear fillet.
  const coveDistance=(x,z)=>x-(.46*(z+24)+.9+2.10*Math.sin(.43*(z+20)+.4));
  const ceilingY = (x,z) => {
    const c=coveDistance(x,z);
    const strength=.67+.33*THREE.MathUtils.smootherstep(z,-29,-22);
    const rolled=-1.58*Math.exp(-Math.pow((c+.54)/1.32,2))
      +.72*Math.exp(-Math.pow((c-.83)/1.16,2));
    return 10.52+strength*rolled+.57*Math.sin(.19*x+.11*z)
      +1.78*Math.exp(-Math.pow((x-12)/5.4,2))+2.8*THREE.MathUtils.smootherstep(z,-12,-5);
  };
  const station = (s,y,offset=0) => {
    const t=clamp(s/length,0,1), p=path.getPointAt(t), tangent=path.getTangentAt(t);
    const spring=ceilingY(p.x,p.z)-1.85;
    const q=clamp((y-spring)/(16-spring),0,1);
    const nose=Math.exp(-Math.pow((s-22.25)/4.0,2));
    const roll=(1.72-1.16*nose)*(1-Math.cos(q*pi*.5));
    const displacement=offset+roll;
    const x=p.x-tangent.z*displacement, z=p.z+tangent.x*displacement;
    const h=ceilingY(x,z);
    const py=q>0 ? h-(h-spring)*Math.pow(1-q,(16-spring)/Math.max(.5,h-spring)) : y;
    return [x,py,z];
  };
  const ceilingColor=(x,z)=>{
    const c=coveDistance(x,z);
    const reflection=Math.exp(-Math.pow((c-.10)/.99,2));
    const bounce=Math.exp(-Math.pow((c-1.1)/3.6,2));
    return rgb('#71529b').lerp(rgb('#ba4b9c'),.61*bounce).lerp(rgb('#fa69b8'),.87*reflection);
  };
  const wallColor=(x,y,z)=>{
    const cool=THREE.MathUtils.smootherstep(x,-1,15);
    const far=THREE.MathUtils.smootherstep(-z,16,27);
    const paint=rgb('#7357ac').lerp(rgb('#a54ea3'),far*.72)
      .lerp(rgb('#646ac2'),cool*.9);
    return paint.lerp(ceilingColor(x,z),THREE.MathUtils.smootherstep(y,5.9,11.7));
  };
  const bays=[
    {lo:0,hi:26.5, s:14.75,rx:7.05,cy:4.43,ry:4.02,lean:-.43,depth:3.72,phase:.35,
      dye:'#ff377a',accent:'#d72ae4',pearl:'#ffdbb8',shade:'#a52176',side:0},
    {lo:26.5,hi:49.5,s:45.25,rx:3.65,cy:2.83,ry:2.07,lean:-.34,depth:2.62,phase:2.25,
      dye:'#ee2acb',accent:'#824bff',pearl:'#ffd6da',shade:'#7338aa'},
    {lo:49.5,hi:58.1,s:53.84,rx:3.76,cy:3.72,ry:2.78,lean:.11,depth:3.18,phase:3.55,
      dye:'#ca59ee',accent:'#65cbff',pearl:'#ffd0eb',shade:'#7755b9',side:1},
    {lo:58.1,hi:68.7,s:63.22,rx:2.88,cy:4.56,ry:4.19,lean:-.38,depth:3.45,phase:4.7,
      dye:'#30deda',accent:'#4987fc',pearl:'#c3faff',shade:'#347bc1',side:2},
    {lo:68.7,hi:length,s:72.05,rx:3.12,cy:4.00,ry:3.56,lean:.20,depth:2.90,phase:5.96,
      dye:'#458dff',accent:'#22dbf0',pearl:'#b5f4ff',shade:'#395cc1'}
  ];
  const resolution=128;
  const liner=stone.clone();
  liner.onBeforeCompile=shader=>{
    stone.onBeforeCompile(shader);
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
      attribute float returnDepth; varying float vReturnDepth;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
      vReturnDepth=returnDepth;`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
      varying float vReturnDepth;`)
      .replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*(.15+.22*vReturnDepth)*vReturnDepth;
      #include <opaque_fragment>`);
  };
  const roofEdge=[];
  const apertures=[];
  for(const bay of bays){
    const {s,rx,cy,ry,lo,hi,phase}=bay;
    const dye=rgb(bay.dye), accent=rgb(bay.accent), pearl=rgb(bay.pearl), pigment=rgb(bay.shade);
    const profile=(u,d=0)=>{
      const a=tau*u, co=Math.cos(a), si=Math.sin(a);
      const lower=Math.pow(Math.abs(si),si<0 ? .73 : .96)*Math.sign(si);
      const shape=1+.083*Math.sin(2*a+phase)-.053*Math.cos(3*a-phase);
      const radius=1-.34*d;
      return [s+rx*radius*(co*shape+bay.lean*si+.09*si*si)+rx*d*.13*Math.sin(phase),
        cy+ry*radius*(lower+.036*Math.cos(2*a+phase))-.29*ry*d];
    };
    const collar=(u,t)=>{
      const [sx,sy]=profile(u);
      const nx=(sx-s)/rx,ny=(sy-cy)/ry,l=Math.max(.01,Math.hypot(nx,ny));
      const width=(.20+.065*Math.cos(tau*u+phase))*t*t*(2-t);
      return [sx+width*nx/l,Math.max(baseY+.035,sy+width*ny/l)];
    };
    const outer=(u,t)=>{
      const [sx,sy]=collar(u,t);
      return station(sx,sy,.024*Math.sin(pi*t)*(1-t));
    };
    const throat=(u,d)=>{
      const [sx,sy]=profile(u,d), a=u*tau;
      const turn=.14*Math.sin(a+phase+2.4*d);
      return station(sx+turn*Math.sin(pi*d),sy,-bay.depth*d);
    };
    const shadeAt=(u,d)=>{
      const a=u*tau, lower=Math.pow(Math.max(0,-Math.sin(a)),9);
      return pigment.clone().lerp(dye,.43+.14*Math.cos(phase+a)*Math.sin(pi*d))
        .lerp(pearl,(.11+.40*lower)*(.55+.45*d));
    };
    const g=surface(resolution,64,(u,t)=>t<.36 ? throat(u,1-t/.36) : outer(u,(t-.36)/.64),
      (u,t)=>{
        if(t<.36)return shadeAt(u,1-t/.36);
        const along=(t-.36)/.64, [x,y,z]=outer(u,along);
        return shadeAt(u,0).lerp(wallColor(x,y,z),THREE.MathUtils.smootherstep(along,0,.33));
      });
    // Close the angular UV seam with a common normal.
    const normals=g.attributes.normal;
    const va=v(0,0,0),vb=v(0,0,0);
    for(let row=0;row<=64;row++){
      const a=row*(resolution+1),b=a+resolution;
      va.fromBufferAttribute(normals,a);vb.fromBufferAttribute(normals,b);va.add(vb).normalize();
      normals.setXYZ(a,va.x,va.y,va.z);normals.setXYZ(b,va.x,va.y,va.z);
    }
    // Ease the collar back to the analytic wall normal. Both meet in the
    // same tangent plane, with no isolated raised rim around the opening.
    for(let row=53;row<=64;row++)for(let col=0;col<=resolution;col++){
      const u=col/resolution, t=(row/64-.36)/.64, [ss,h]=collar(u,t);
      const along=v(...station(ss+.009,h)).sub(v(...station(ss-.009,h)));
      const up=v(...station(ss,h+.009)).sub(v(...station(ss,h-.009)));
      const n=along.cross(up).normalize(), i=row*(resolution+1)+col;
      va.fromBufferAttribute(normals,i).lerp(n,THREE.MathUtils.smootherstep(row,53,64)).normalize();
      normals.setXYZ(i,va.x,va.y,va.z);
    }
    const returnDepth=new Float32Array(g.attributes.position.count);
    for(let row=0;row<=64;row++) {
      const depth=THREE.MathUtils.smootherstep(.385-row/64,0,.10);
      returnDepth.fill(depth,row*(resolution+1),(row+1)*(resolution+1));
    }
    g.setAttribute('returnDepth',new THREE.Float32BufferAttribute(returnDepth,1));
    add(scene,g,liner);
    const loop=Array.from({length:resolution},(_,i)=>collar(i/resolution,1));
    apertures.push({loop,min:Math.min(...loop.map(q=>q[0])),max:Math.max(...loop.map(q=>q[0]))});

    // The closed back curves into the sill instead of leaving a walk-through
    // opening. A cool inner field gives the translucent films a visible depth.
    const cap=(u,t)=>{
      const [sx,sy]=profile(u,1), a=tau*u;
      const sweep=.23*Math.sin(2*a+phase+2.7*t)*Math.pow(Math.sin(pi*t),2);
      const spread=Math.sin(1.24*t)/Math.sin(1.24);
      return station(mix(s,sx,spread),mix(cy-ry*.27,sy,spread),-bay.depth-.92*Math.cos(t*pi*.5)+sweep);
    };
    const backing=surface(resolution,26,cap,(u,t)=>{
      const a=tau*u, pool=Math.pow(Math.max(0,-Math.sin(a)),3)*t;
      const upper=.5+.5*Math.cos(a-phase*.55);
      const color=pigment.clone().lerp(dye,.32+.18*t)
        .lerp(accent,(.32+.46*upper)*t).lerp(pearl,.06+.53*pool*pool);
      return color.lerp(shadeAt(u,1),THREE.MathUtils.smootherstep(t,.78,1));
    });
    const backNormals=backing.attributes.normal;
    for(let col=0;col<=resolution;col++) {
      const backIndex=26*(resolution+1)+col;
      va.fromBufferAttribute(normals,col);
      vb.fromBufferAttribute(backNormals,backIndex);
      if(va.dot(vb)<0)vb.negate();
      va.add(vb).normalize();
      normals.setXYZ(col,va.x,va.y,va.z);
      backNormals.setXYZ(backIndex,va.x,va.y,va.z);
    }
    backing.setAttribute('returnDepth',new THREE.Float32BufferAttribute(new Float32Array(backing.attributes.position.count).fill(1),1));
    add(scene,backing,liner);
    // Each leaf grows out of a different sector of the inner wall. Both ends
    // taper into their roots, leaving open, differently shaped windows in the laminate.
    const sheetCount=bay.side===0?5:4;
    for(let layer=0;layer<sheetCount;layer++){
      const k=layer/(sheetCount-1), seed=phase+.97*layer;
      const attributes=[];
      const center=[.15,2.92,-1.32,1.86,-2.10][layer]+.37*Math.sin(phase)+.18*phase;
      const halfSpan=[2.72,2.19,2.49,2.85,2.30][layer];
      const sheet=surface(resolution,28,(u,t)=>{
        const a=center+(2*u-1)*halfSpan;
        const co=Math.cos(a),si=Math.sin(a);
        const taper=Math.pow(Math.max(0,Math.sin(pi*u)),.81);
        const fan=.50+.50*Math.cos(a-seed+.60*Math.sin(2*a+seed));
        const d=.052+.66*k+.055*Math.cos(a+seed)+t*(.09+.15*fan)*taper;
        const [sx,sy]=profile(a/tau,d);
        const spread=(.07+.29*fan+.045*Math.sin(2*a-seed))*taper;
        const inward=spread*(.72*t+.34*Math.sin(.84*pi*t));
        const shear=t*t*taper*(.105*Math.sin(seed)+.076*Math.cos(a+seed));
        const ss=sx-rx*(co*inward-si*shear);
        const yy=sy-ry*(si*inward+co*shear-.043*taper*Math.sin(pi*t)*Math.sin(2*a+seed));
        const offset=-bay.depth*d+.35*taper*Math.sin(pi*t)*Math.cos(a+seed);
        const hue=clamp(.47+.32*Math.cos(a-phase*.58+.75*t)+.24*(k-.5)+.12*Math.sin(2*a-k*2),0,1);
        attributes.push(fan,Math.max(0,-si),hue,t);
        return station(ss,yy,offset);
      });
      sheet.setAttribute('film',new THREE.Float32BufferAttribute(attributes,4));
      const film=new THREE.MeshPhysicalMaterial({color:dye,transparent:true,depthWrite:false,side:THREE.DoubleSide,
        forceSinglePass:true,roughness:.37,clearcoat:.24,clearcoatRoughness:.26,metalness:0,specularIntensity:.56});
      film.onBeforeCompile=shader=>{
        shader.uniforms.tintFilm={value:dye};shader.uniforms.lightFilm={value:pearl};
        shader.uniforms.accentFilm={value:accent};
        shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
          attribute vec4 film; varying vec4 vFilm; varying vec2 vLeafUv;`).replace('#include <begin_vertex>',`#include <begin_vertex>
          vFilm=film; vLeafUv=uv;`);
        shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
          uniform vec3 tintFilm; uniform vec3 lightFilm; uniform vec3 accentFilm; varying vec4 vFilm; varying vec2 vLeafUv;`)
          .replace('#include <opaque_fragment>',`
            float gaze=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
            float edge=smoothstep(.90,1.,vFilm.w);
            float baseLight=pow(vFilm.y,9.);
            vec3 pigment=mix(tintFilm,accentFilm,smoothstep(.09,.96,vFilm.z)*.92);
            outgoingLight*=.22+.15*vFilm.x;
            outgoingLight+=mix(pigment,lightFilm,.018+.42*baseLight)*(.47+.71*vFilm.x+.31*baseLight);
            outgoingLight+=mix(pigment,lightFilm,.38)*(.16*gaze+.24*edge*(.3+.7*vFilm.x));
            float sill=pow(vFilm.y,13.)*(.38+.62*smoothstep(.10,.70,vFilm.w));
            outgoingLight+=mix(tintFilm,lightFilm,.89)*sill*1.08;
            float tipFade=smoothstep(0.,.10,min(vLeafUv.x,1.-vLeafUv.x));
            float rootFade=smoothstep(0.,.25,vLeafUv.y);
            diffuseColor.a*=(.28+.14*vFilm.x+.12*baseLight+.13*gaze+.10*edge)
              *tipFade*(.17+.83*rootFade);
            #include <opaque_fragment>`);
      };
      add(scene,sheet,film).renderOrder=15-layer;
    }
    // Small prints are set against the rear surface and share the bay's light.
    if(artwork[bay.side]){
      const [x,y,z]=station(s-rx*.17,cy-ry*.30,-bay.depth-.50);
      const tangent=path.getTangentAt(s/length);
      const frame=new THREE.Group();
      frame.position.set(x,y,z);frame.rotation.y=Math.atan2(-tangent.z,tangent.x);
      scene.add(frame);
      const w=bay.side===0?1.76:1.08,h=w*.71;
      add(frame,new THREE.BoxGeometry(w+.05,h+.05,.054),new THREE.MeshStandardMaterial({color:pigment,roughness:.81}));
      add(frame,new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:artwork[bay.side],color:'#c9adcf'}),0,0,.031);
    }
  }

  apertures.push(buildCollectionPassage(scene, stone, artwork, station, wallColor));

  // Two uninterrupted ruled surfaces span the entire serpentine perimeter.
  // At each station the lower mesh stops at a sill and the upper mesh starts
  // at its lintel. Between openings they meet with identical analytic normals.
  const stations = new Set([0,length]);
  for(let i=0;i<=Math.ceil(length/.20);i++)stations.add(length*i/Math.ceil(length/.20));
  for(const aperture of apertures)for(const [ss] of aperture.loop)stations.add(ss);
  const ordered=[...stations].filter(v=>v>=0&&v<=length).sort((a,b)=>a-b);
  const envelope = ss=>{
    const ap=apertures.find(ap=>ss>=ap.min&&ss<=ap.max);
    if(!ap)return null;
    const hits=[];
    for(let i=0;i<ap.loop.length;i++){
      const a=ap.loop[i],b=ap.loop[(i+1)%ap.loop.length];
      if(ss+1e-9<Math.min(a[0],b[0])||ss-1e-9>Math.max(a[0],b[0]))continue;
      const w=Math.abs(b[0]-a[0])<1e-10 ? .5 : clamp((ss-a[0])/(b[0]-a[0]),0,1);
      hits.push(mix(a[1],b[1],w));
    }
    return hits.length?[Math.min(...hits),Math.max(...hits)]:null;
  };
  const extents=ordered.map(envelope);
  let previous=-1;
  for(let i=0;i<=extents.length;i++){
    if(i<extents.length&&!extents[i])continue;
    const from=previous<0?(extents[i]?.[0]??4):extents[previous][1];
    const to=i===extents.length?from:extents[i][0];
    const lowS=ordered[Math.max(0,previous)],highS=ordered[Math.min(i,ordered.length-1)];
    for(let j=previous+1;j<i;j++){
      const y=mix(from,to,clamp((ordered[j]-lowS)/Math.max(.001,highS-lowS),0,1));
      extents[j]=[y,y];
    }
    previous=i;
  }
  for(const upper of [false,true]){
    const grain=[],positive=v(0,0,0),up=v(0,0,0);
    const g=surface(ordered.length-1,upper?42:12,(u,t)=>{
      const i=Math.round(u*(ordered.length-1)),ss=ordered[i];
      const h=upper?mix(extents[i][1],16,t):mix(baseY,extents[i][0],t);
      const point=station(ss,h);
      positive.fromArray(station(Math.min(length,ss+.012),h)).sub(v(...station(Math.max(0,ss-.012),h)));
      up.fromArray(station(ss,Math.min(16,h+.012))).sub(v(...station(ss,h-.012)));
      grain.push(...positive.cross(up).normalize().negate().toArray());
      return point;
    },(u,t)=>{
      const i=Math.round(u*(ordered.length-1)),ss=ordered[i];
      return wallColor(...station(ss,upper?mix(extents[i][1],16,t):mix(baseY,extents[i][0],t)));
    });
    g.setAttribute('normal',new THREE.Float32BufferAttribute(grain,3));
    add(scene,g,stone);
  }
  // The ceiling uses the same perimeter curve, with a small hidden overlap
  // covering the sub-millimetre chord error between tessellations.
  for(let i=0;i<=320;i++)roofEdge.push(station(length*i/320,16));
  const outline=roofEdge.map(([x,,z])=>new THREE.Vector2(x,z));
  const faces=THREE.ShapeUtils.triangulateShape(outline,[]);
  const positions=[],colors=[],normals=[];
  // Clip the boundary triangles against a common square lattice. The long,
  // narrow ears along the wall must sample the same fold as the roof centre.
  const spacing=.46;
  const clip=(polygon,axis,bound,sign)=>{
    const result=[];
    for(let i=0;i<polygon.length;i++){
      const a=polygon[i],b=polygon[(i+1)%polygon.length];
      const da=sign*(a[axis]-bound),db=sign*(b[axis]-bound);
      if(da>=0)result.push(a);
      if((da>0&&db<0)||(da<0&&db>0)){
        const t=da/(da-db);
        result.push({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)});
      }
    }
    return result;
  };
  const emit=({x,y:z})=>{
    const y=ceilingY(x,z),dx=(ceilingY(x+.01,z)-ceilingY(x-.01,z))/.02;
    const dz=(ceilingY(x,z+.01)-ceilingY(x,z-.01))/.02;
    positions.push(x,y,z);colors.push(...ceilingColor(x,z).toArray());normals.push(...v(dx,-1,dz).normalize().toArray());
  };
  for(const face of faces){
    const tri=face.map(i=>outline[i]);
    const low=Math.floor(Math.min(...tri.map(p=>p.y))/spacing);
    const high=Math.ceil(Math.max(...tri.map(p=>p.y))/spacing);
    for(let iz=low;iz<high;iz++){
      const strip=clip(clip(tri,'y',spacing*iz,1),'y',spacing*(iz+1),-1);
      if(strip.length<3)continue;
      const left=Math.floor(Math.min(...strip.map(p=>p.x))/spacing);
      const right=Math.ceil(Math.max(...strip.map(p=>p.x))/spacing);
      for(let ix=left;ix<right;ix++){
        const cell=clip(clip(strip,'x',spacing*ix,1),'x',spacing*(ix+1),-1);
        for(let j=1;j<cell.length-1;j++){
          emit(cell[0]);emit(cell[j]);emit(cell[j+1]);
        }
      }
    }
  }
  const roof=new THREE.BufferGeometry();
  for(const [name,data] of [['position',positions],['normal',normals],['color',colors]]){
    roof.setAttribute(name,new THREE.Float32BufferAttribute(data,3));
  }
  add(scene,roof,stone);
}

function buildCollectionPassage(scene, stone, artwork, station, wallColor) {
  const center = 35.5;
  const halfWidth = 2.85;
  const depth = 10.35;
  const spring = 3.15;
  const rise = 2.45;
  const lip = u => {
    const angle = (u - .5) * pi;
    return [center + halfWidth * Math.sin(angle), spring + rise * Math.cos(angle)];
  };
  const loop = Array.from({length: 81}, (_, i) => lip(i / 80));
  loop.push([center + halfWidth, baseY], [center - halfWidth, baseY]);

  // The opening joins the curved atrium wall and eases into a straighter bay.
  const origin = v(...station(center, 0));
  const tangent = v(...station(center + .01, 0)).sub(origin).normalize();
  const inward = v(tangent.z, 0, -tangent.x);
  const section = (cross, y, d) => {
    const entry = v(...station(center + cross, y));
    const flatten = THREE.MathUtils.smoothstep(d, 0, 2.7);
    const at = origin.clone().addScaledVector(tangent, cross * (1 + .22 * flatten));
    at.y = y;
    return entry.lerp(at, flatten).addScaledVector(inward, d).toArray();
  };
  const shellColor = (cross, height, distance) => {
    const at = station(center + cross, height);
    const coolPlaster = rgb('#9289c5').lerp(rgb('#6b519d'), height / 9);
    const rose = Math.exp(-Math.pow((height - spring) / .36, 2));
    const cove = .52 + .32 * Math.sin(pi * distance / depth);
    coolPlaster.lerp(rgb('#e68dd7'), cove * rose);
    return wallColor(...at).lerp(coolPlaster, THREE.MathUtils.smoothstep(distance, 0, 5));
  };
  add(scene, surface(80, 30, (u, t) => {
    const [s, y] = lip(u);
    return section(s - center, y, t * depth);
  }, (u, t) => {
    const [s, y] = lip(u);
    return shellColor(s - center, y, t * depth);
  }), stone);
  for (const cross of [-halfWidth, halfWidth]) {
    add(scene, surface(24, 24, (u, t) => section(cross, mix(baseY, spring, u), t * depth),
      (u, t) => shellColor(cross, mix(baseY, spring, u), t * depth)), stone);
  }
  add(scene, surface(32, 24, (u, t) => {
    const [s, y] = lip(u);
    return section(s - center, mix(baseY, y, t), depth);
  }, (u, t) => rgb('#695991').lerp(rgb('#41355f'), t)), stone);

  const fill = new THREE.PointLight('#f4c6eb', 42, 12, 2);
  fill.position.fromArray(section(.25, 4.27, 7.8));
  scene.add(fill);
  const wash = new THREE.PointLight('#ffa8cb', 22, 9, 2);
  wash.position.fromArray(section(-1.9, 2.5, 3.4));
  scene.add(wash);

  // The mounted prints give the next room a visible destination from the atrium.
  for (let i = 0; i < artwork.length; i++) {
    const frame = new THREE.Group();
    frame.position.fromArray(section((i - 1) * 1.69, 2.5, depth - .085));
    frame.rotation.y = Math.atan2(-inward.x, -inward.z);
    scene.add(frame);
    add(frame, new THREE.BoxGeometry(1.63, 1.3, .09),
      new THREE.MeshStandardMaterial({color: '#422c5a', roughness: .64}));
    add(frame, new THREE.PlaneGeometry(1.48, 1.15),
      new THREE.MeshBasicMaterial({map: artwork[i], color: '#d4bad6'}), 0, 0, .048);
  }
  return {loop, min: center - halfWidth, max: center + halfWidth};
}

export function buildArchitecture(scene, { artwork = [] } = {}) {
  const stone = new THREE.MeshPhysicalMaterial({
    color: '#ffffff', vertexColors: true, side: THREE.DoubleSide,
    roughness: .66, metalness: .012, clearcoat: .068, clearcoatRoughness: .70,
    sheen: .15, sheenColor: rgb('#bd93d5'), sheenRoughness: .84
  });
  // Low-contrast colour in the stone gives it depth without grooves or bump stripes.
  stone.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      varying vec3 mineralPosition;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      mineralPosition = (modelMatrix * vec4(position,1.)).xyz;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 mineralPosition;
      float mineralHash(vec3 p) {
        p = fract(p*.1031);
        p += dot(p,p.yxz+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float mineralNoise(vec3 p) {
        vec3 cell=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(
          mix(mix(mineralHash(cell), mineralHash(cell+vec3(1,0,0)), f.x),
              mix(mineralHash(cell+vec3(0,1,0)), mineralHash(cell+vec3(1,1,0)), f.x), f.y),
          mix(mix(mineralHash(cell+vec3(0,0,1)), mineralHash(cell+vec3(1,0,1)), f.x),
              mix(mineralHash(cell+vec3(0,1,1)), mineralHash(cell+vec3(1,1,1)), f.x), f.y),
          f.z);
      }`).replace('#include <color_fragment>', `#include <color_fragment>
      float mineral = .71*mineralNoise(mineralPosition*1.7) + .29*mineralNoise(mineralPosition*19.);
      diffuseColor.rgb *= .973+.053*mineral;`).
      replace('#include <opaque_fragment>',`
        vec3 p=mineralPosition;
        float entry=step(-5.,p.z);
        float travel=p.z+26.*(1.-entry);
        float left=-5.5+.32*travel+1.14*sin(travel*.23-.48);
        float right=5.55+.18*travel+1.73*sin(travel*.19+.45);
        vec2 distanceToCove=vec2((p.x-left-1.95)/2.1,(p.x-right+2.1)/2.3);
        vec2 wash=exp(-distanceToCove*distanceToCove);
        float indirect=wash.x+wash.y;
        float high=smoothstep(4.,8.6,p.y);
        float underside=abs(inverseTransformDirection(normal,viewMatrix).y);
        float coverage=high*(.32+.68*smoothstep(.08,.89,underside));
        vec3 rose=vec3(.255,.111,.181), lavender=vec3(.152,.103,.265);
        vec3 bounce=mix(rose,lavender,smoothstep(-4.,8.,p.x));
        outgoingLight += bounce*coverage*(.28+.43*indirect)*(1.-.35*entry);
        float cove=p.x-(.46*(p.z+24.)+.9+2.10*sin(.43*(p.z+20.)+.4));
        float glow=(cove-.02)/.48;
        float washDistance=(cove-.58)/1.40;
        outgoingLight+=(vec3(.84,.062,.32)*exp(-glow*glow)
          +vec3(.26,.025,.12)*exp(-washDistance*washDistance))*high*(1.-entry);
        #include <opaque_fragment>`);
  };
  const ceiling = surface(84, 92, (u,t) => {
    const a = u*pi, z = 24-90*t, roll = Math.pow(Math.sin(a), .54);
    const span = 24.8+1.85*Math.sin(z*.106);
    return [Math.cos(a)*span+.55*Math.sin(z*.19), roll*(16.5+.68*Math.sin(z*.25+Math.cos(a)*3.7)),z];
  }, (u,t) => rgb('#988798').lerp(rgb('#b9a6bb'), .44+.43*Math.sin(u*tau+t*5.3)));
  add(scene, ceiling, stone);
  entranceWall(scene, stone);
  buildCarving(scene,stone,portals[0]);
  buildDisplayAtrium(scene,stone,artwork);
  const ambientViolet = new THREE.PointLight('#efc6e7', 202, 39, 2);
  ambientViolet.position.set(-3, 8.8,-13.7);
  const ambientBlue = new THREE.PointLight('#b7ceee', 153, 38, 2);
  ambientBlue.position.set(11,7.5,-18);
  const entryFill = new THREE.PointLight('#a464b9', 64, 33, 2);
  entryFill.position.set(-2.7,6.7,8.6);
  const portalWash = new THREE.PointLight('#fa5575', 95, 24, 2);
  portalWash.position.set(4.9,6.4,-1.7);
  scene.add(ambientViolet, ambientBlue, entryFill, portalWash);
  return polishedFloor(scene);
}

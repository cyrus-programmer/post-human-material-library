import { RectAreaLight } from 'three';
import { RectAreaLightUniformsLib } from './vendor/RectAreaLightUniformsLib.js';

// Broad concealed emitters reflect in the resin as soft bands, as in the
// official Three.js WebGL area-light example.
export function lightCoves(scene) {
  RectAreaLightUniformsLib.init();
  const coves = [
    { color: '#ffb9ed', intensity: 1.95, size: [9.4, 1.1], position: [-3, 5.9, -8.1], aim: [-7.7, 3.4, -13] },
    { color: '#aacdff', intensity: 2.15, size: [8.4, 1.0], position: [6.7, 7.5, -17], aim: [13, 3.8, -27] },
    { color: '#ffc0e2', intensity: .72, size: [7.3, 1.9], position: [3.9, 7.0, 5.4], aim: [4.5, 3.5, -1.5] }
  ];
  for (const { color, intensity, size, position, aim } of coves) {
    const light = new RectAreaLight(color, intensity, ...size);
    light.position.set(...position);
    light.lookAt(...aim);
    scene.add(light);
  }
}

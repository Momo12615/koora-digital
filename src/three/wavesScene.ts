import {
  AmbientLight, BoxGeometry, Color, DirectionalLight, Fog, InstancedMesh, MathUtils, Matrix4,
  MeshLambertMaterial, Vector2,
} from 'three';
import { gsap } from '../animations/gsap';
import type { CreateScene } from './types';
import { createStage } from './stage';

const STEP = 0.5;

/** Onde de pixels : deux motifs de la charte réunis en un fond animé. */
export const createWavesScene: CreateScene = (host, { still }) => {
  const stage = createStage(host, 40);
  stage.camera.position.set(0, 3.4, 9);
  stage.camera.lookAt(0, 0.4, 0);
  stage.scene.fog = new Fog('#083D4A', 8, 19);

  const columns = window.innerWidth < 768 ? 34 : 64;
  const rows = 30;
  const uniforms = {
    uTime: { value: 0 },
    uLevel: { value: still ? 1 : 0 },
    uPointer: { value: new Vector2(0, 99) },
  };

  const material = new MeshLambertMaterial();
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = `
      uniform float uTime;
      uniform float uLevel;
      uniform vec2 uPointer;
      ${shader.vertexShader}`.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec2 cell = instanceMatrix[3].xz;
      float wave = sin(cell.x * 0.55 + uTime * 0.9) * 0.45 + cos(cell.y * 0.7 - uTime * 0.7 + cell.x * 0.2) * 0.4;
      float d = distance(cell, uPointer);
      wave += 0.9 * exp(-d * d * 0.35);
      transformed *= mix(0.15, 1.0, uLevel);
      transformed.y += (wave - 0.6) * uLevel - (1.0 - uLevel) * 2.5;
    `);
  };

  const mesh = new InstancedMesh(new BoxGeometry(0.2, 0.2, 0.2), material, columns * rows);
  const matrix = new Matrix4();
  const palette = ['#0E6B80', '#0E6B80', '#0E6B80', '#0E6B80', '#0A4F5E', '#0A4F5E', '#0EA5E9', '#F59E0B'].map((c) => new Color(c));
  for (let i = 0; i < columns * rows; i += 1) {
    const x = ((i % columns) - (columns - 1) / 2) * STEP;
    const z = 6 - Math.floor(i / columns) * STEP;
    mesh.setMatrixAt(i, matrix.setPosition(x, 0, z));
    mesh.setColorAt(i, palette[MathUtils.randInt(0, palette.length - 1)]);
  }
  mesh.frustumCulled = false;

  const light = new DirectionalLight('#FFFFFF', 2);
  light.position.set(2, 6, 4);
  stage.scene.add(mesh, new AmbientLight('#FFFFFF', 1.4), light);

  // L'onde se lève quand le bloc arrive et retombe quand il part.
  const section = host.closest('section');
  const level = still ? null : gsap.to(uniforms.uLevel, {
    value: 1,
    duration: 1.4,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: section, start: 'top 85%', end: 'bottom 12%', toggleActions: 'play reverse play reverse',
    },
  });

  return {
    resize: stage.resize,
    render(time, pointer) {
      uniforms.uTime.value = time;
      const target = uniforms.uPointer.value;
      target.x += ((pointer.active ? pointer.x * 7 : 0) - target.x) * 0.06;
      target.y += ((pointer.active ? 3 - pointer.y * 5 : 99) - target.y) * 0.06;
      stage.draw();
    },
    dispose() {
      level?.scrollTrigger?.kill();
      level?.kill();
      stage.dispose();
    },
  };
};

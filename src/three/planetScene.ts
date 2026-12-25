import {
  AdditiveBlending, AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, Color,
  DirectionalLight, Group, InstancedBufferAttribute, InstancedMesh, LineBasicMaterial,
  LineSegments, MathUtils, Matrix4, Mesh, MeshStandardMaterial, Points, PointsMaterial,
  TorusGeometry, Vector2, Vector3, type IUniform,
} from 'three';
import { gsap, ScrollTrigger } from '../animations/gsap';
import type { CreateScene, SceneHandle, SceneOptions } from './types';
import { createStage } from './stage';

const { randFloat, randFloatSpread } = MathUtils;

const RING = 1.6;
const TUBE = 0.43;

/** Positions des pixels formant la surface de l'anneau du logo. */
const ringCells = (step: number) => {
  const cells: [number, number, number][] = [];
  const reach = RING + TUBE;
  for (let x = -reach; x <= reach; x += step) {
    for (let y = -reach; y <= reach; y += step) {
      for (let z = -TUBE; z <= TUBE; z += step) {
        const d = Math.hypot(Math.hypot(x, y) - RING, z);
        if (d <= TUBE && d > TUBE - step * 1.2) cells.push([x, y, z]);
      }
    }
  }
  return cells;
};

const createRing = (step: number, uniforms: Record<string, IUniform>) => {
  const cells = ringCells(step);
  const geometry = new BoxGeometry(step * 0.86, step * 0.86, step * 0.86);
  const material = new MeshStandardMaterial({ roughness: 0.45, metalness: 0.1 });

  const scatter = new Float32Array(cells.length * 3);
  const seeds = new Float32Array(cells.length * 2);
  const mesh = new InstancedMesh(geometry, material, cells.length);
  const matrix = new Matrix4();
  const color = new Color();
  const orange = new Color('#F59E0B');
  const yellow = new Color('#FACC15');

  cells.forEach(([x, y, z], i) => {
    // Comme sur le logo, l'anneau se défait en pixels en haut à gauche.
    const gap = Math.abs(Math.atan2(y, x) - 2.45);
    const loose = gap < 0.62 && Math.random() < 0.8 * (1 - gap / 0.62) + 0.15;
    const away = loose ? Math.random() ** 1.6 * 1.3 : 0;
    matrix.setPosition(x - away * 0.85, y + away * 0.55, z + (loose ? randFloatSpread(0.7) : 0));
    mesh.setMatrixAt(i, matrix);
    mesh.setColorAt(i, color.lerpColors(orange, yellow, Math.random() ** 3));

    scatter[i * 3] = x * randFloat(0.6, 2.4) + randFloatSpread(5);
    scatter[i * 3 + 1] = y * randFloat(0.6, 2) + randFloatSpread(4);
    scatter[i * 3 + 2] = randFloatSpread(6);
    seeds[i * 2] = Math.random();
    seeds[i * 2 + 1] = loose ? 1 : 0.08;
  });

  geometry.setAttribute('aScatter', new InstancedBufferAttribute(scatter, 3));
  geometry.setAttribute('aSeed', new InstancedBufferAttribute(seeds, 2));

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = `
      attribute vec3 aScatter;
      attribute vec2 aSeed;
      uniform float uAssemble;
      uniform float uTime;
      uniform vec2 uPointer;
      uniform float uPush;
      ${shader.vertexShader}`.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float p = smoothstep(0.0, 1.0, clamp(uAssemble * 1.6 - aSeed.x * 0.6, 0.0, 1.0));
      vec3 cell = instanceMatrix[3].xyz;
      transformed *= mix(0.25, 1.0, p);
      transformed += aScatter * (1.0 - p);
      transformed += aSeed.y * 0.09 * sin(uTime * 1.3 + aSeed.x * 40.0 + vec3(0.0, 2.0, 4.0));
      vec2 away = cell.xy - uPointer;
      float push = uPush * (1.0 - smoothstep(0.0, 0.95, length(away)));
      transformed += vec3(normalize(away + 0.0001) * 0.35, 0.8 * aSeed.x + 0.2) * push;
    `);
  };

  mesh.frustumCulled = false;
  return mesh;
};

/** Tracés de circuits de part et d'autre de l'anneau. */
const createCircuits = () => {
  const paths: [Vector3, Vector3, Vector3, Vector3][] = [];
  for (let i = 0; i < 18; i += 1) {
    const side = i % 2 ? 1 : -1;
    const y = randFloatSpread(2.6);
    const bend = randFloatSpread(0.9);
    const x = side * randFloat(1.7, 2.2);
    const middle = x + side * randFloat(0.4, 1);
    const knee = middle + side * Math.abs(bend);
    paths.push([
      new Vector3(x, y, -0.6),
      new Vector3(middle, y, -0.6),
      new Vector3(knee, y + bend, -0.6),
      new Vector3(knee + side * randFloat(0.4, 1.5), y + bend, -0.6),
    ]);
  }

  const lines = new BufferGeometry().setFromPoints(
    paths.flatMap(([a, b, c, d]) => [a, b, b, c, c, d]),
  );
  const nodes = new BufferGeometry().setFromPoints(paths.map((path) => path[3]));
  const pulses = new BufferGeometry();
  const pulsePositions = new BufferAttribute(new Float32Array(paths.length * 3), 3);
  pulses.setAttribute('position', pulsePositions);

  const lineMaterial = new LineBasicMaterial({ color: '#0EA5E9', transparent: true, opacity: 0 });
  const nodeMaterial = new PointsMaterial({ color: '#0EA5E9', size: 0.09, transparent: true, opacity: 0 });
  const pulseMaterial = new PointsMaterial({
    color: '#00BCD4', size: 0.13, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false,
  });

  const group = new Group();
  const pulsePoints = new Points(pulses, pulseMaterial);
  pulsePoints.frustumCulled = false;
  group.add(new LineSegments(lines, lineMaterial), new Points(nodes, nodeMaterial), pulsePoints);

  const point = new Vector3();
  return {
    group,
    update(time: number, opacity: number) {
      lineMaterial.opacity = opacity * 0.45;
      nodeMaterial.opacity = opacity * 0.9;
      pulseMaterial.opacity = opacity;
      paths.forEach((path, i) => {
        const t = ((time * 0.35 + i * 0.37) % 1) * 3;
        const segment = Math.min(2, Math.floor(t));
        point.lerpVectors(path[segment], path[segment + 1], t - segment);
        pulsePositions.setXYZ(i, point.x, point.y, point.z);
      });
      pulsePositions.needsUpdate = true;
    },
  };
};

/** `centered` : planète seule au milieu du cadre, sans les circuits qui l'entourent sur l'accueil. */
const buildPlanet = (host: HTMLElement, { still }: SceneOptions, centered: boolean): SceneHandle => {
  const stage = createStage(host, 35);
  stage.camera.position.z = 12;
  const viewHeight = 2 * 12 * Math.tan(MathUtils.degToRad(17.5));

  const uniforms = {
    uAssemble: { value: 0 },
    uTime: { value: 0 },
    uPointer: { value: new Vector2(9, 9) },
    uPush: { value: 0 },
  };

  const planet = new Group();
  const small = window.innerWidth < 1024;
  planet.add(createRing(small ? 0.14 : 0.115, uniforms));

  // Orbite du logo
  const orbitTilt = new Group();
  orbitTilt.rotation.set(1.25, 0.42, 0);
  const orbitMaterial = new MeshStandardMaterial({
    color: '#FACC15', emissive: '#F59E0B', emissiveIntensity: 0.35, roughness: 0.35,
  });
  const orbit = new Mesh(new TorusGeometry(2.45, 0.075, 12, 140), orbitMaterial);
  orbit.scale.z = 0.45;
  const satellite = new Mesh(new BoxGeometry(0.24, 0.24, 0.24), new MeshStandardMaterial({
    color: '#FFFFFF', emissive: '#0EA5E9', emissiveIntensity: 0.35,
  }));
  orbitTilt.add(orbit, satellite);
  planet.add(orbitTilt);

  const circuits = centered ? null : createCircuits();
  if (circuits) planet.add(circuits.group);

  const key = new DirectionalLight('#FFFFFF', 2.6);
  key.position.set(3, 5, 7);
  const rim = new DirectionalLight('#0EA5E9', 1.6);
  rim.position.set(-6, -3, 2);
  stage.scene.add(planet, new AmbientLight('#FFFFFF', 0.9), key, rim);

  // Entrée au chargement, sortie liée au défilement.
  const motion = { intro: still ? 1 : 0, exit: 0 };
  const intro = still ? null : gsap.to(motion, { intro: 1, duration: 2.4, ease: 'power2.out', delay: 0.2 });
  const exit = still ? null : gsap.to(motion, {
    exit: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: host.closest('section'), start: 'top top', end: 'bottom 15%', scrub: 0.6,
    },
  });

  let base = { x: 0, y: 0, scale: 1 };
  const local = new Vector3();

  return {
    resize(width, height) {
      stage.resize(width, height);
      const viewWidth = viewHeight * (width / height);
      if (centered) {
        base = { x: 0, y: 0, scale: 1.15 };
      } else if (width >= 1024) {
        const scale = Math.min(1, viewWidth / 13.5);
        base = { x: viewWidth * 0.27, y: -0.1, scale };
      } else {
        // Sur mobile, l'anneau occupe le haut de la bannière.
        const pixel = viewHeight / height;
        base = { x: 0, y: viewHeight / 2 - 205 * pixel, scale: Math.min((250 * pixel) / 4.6, viewWidth / 6) };
      }
      ScrollTrigger.refresh();
    },
    render(time, pointer) {
      const presence = motion.intro * (1 - motion.exit);
      uniforms.uTime.value = time;
      uniforms.uAssemble.value = presence;

      planet.position.set(base.x, base.y + motion.exit * 1.2, 0);
      planet.scale.setScalar(base.scale);
      const aimX = pointer.active ? pointer.x * 0.3 : 0;
      const aimY = pointer.active ? pointer.y * 0.2 : 0;
      planet.rotation.y += (Math.sin(time * 0.45) * 0.28 + aimX + motion.exit * 0.9 - planet.rotation.y) * 0.06;
      planet.rotation.x += (Math.sin(time * 0.3) * 0.08 - aimY - planet.rotation.x) * 0.06;

      const grow = Math.max(0.001, MathUtils.smoothstep(presence, 0.35, 1));
      orbitTilt.scale.setScalar(grow);
      const angle = time * 0.7;
      satellite.position.set(Math.cos(angle) * 2.45, Math.sin(angle) * 2.45, 0);
      satellite.rotation.set(time, time * 0.8, 0);
      circuits?.update(time, MathUtils.smoothstep(presence, 0.6, 1));

      // Les pixels s'écartent sous la souris.
      const viewWidth = viewHeight * stage.camera.aspect;
      local.set((pointer.x * viewWidth) / 2, (pointer.y * viewHeight) / 2, 0);
      planet.updateMatrixWorld();
      planet.worldToLocal(local);
      uniforms.uPointer.value.lerp(new Vector2(local.x, local.y), 0.15);
      uniforms.uPush.value += ((pointer.active ? presence : 0) - uniforms.uPush.value) * 0.08;

      stage.draw();
    },
    dispose() {
      intro?.kill();
      exit?.scrollTrigger?.kill();
      exit?.kill();
      stage.dispose();
    },
  };
};

export const createPlanetScene: CreateScene = (host, options) => buildPlanet(host, options, false);

/** La planète du logo sert de zéro au « 404 ». */
export const createPlanetZeroScene: CreateScene = (host, options) => buildPlanet(host, options, true);

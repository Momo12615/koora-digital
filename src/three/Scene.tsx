'use client';

import { useEffect, useRef } from 'react';
import type { CreateScene, PointerState, SceneHandle } from './types';
import { prefersReducedMotion } from '@/animations/gsap';

type SceneName = 'planet' | 'planetZero' | 'waves';

const LOADERS: Record<SceneName, () => Promise<CreateScene>> = {
  planet: () => import('./planetScene').then((m) => m.createPlanetScene),
  planetZero: () => import('./planetScene').then((m) => m.createPlanetZeroScene),
  waves: () => import('./wavesScene').then((m) => m.createWavesScene),
};

/**
 * Canvas three.js décoratif. La bibliothèque est chargée à l'approche du bloc,
 * et le rendu s'arrête dès que le bloc quitte l'écran.
 */
export const Scene = ({ name, className = '' }: { name: SceneName; className?: string }) => {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    const still = prefersReducedMotion();
    let scene: SceneHandle | undefined;
    let frame = 0;
    let visible = false;
    let disposed = false;
    let loading = false;

    const pointer: PointerState = { x: 0, y: 0, active: false };
    const loop = (time: number) => {
      scene?.render(time / 1000, pointer);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!scene || frame) return;
      if (still) scene.render(0, pointer);
      else frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      if (!scene || !el.clientWidth) return;
      scene.resize(el.clientWidth, el.clientHeight);
      if (still) scene.render(0, pointer);
    });

    const load = async () => {
      loading = true;
      try {
        const create = await LOADERS[name]();
        if (disposed) return;
        scene = create(el, { still });
        scene.resize(el.clientWidth, el.clientHeight);
        resize.observe(el);
        if (visible) start();
      } catch (error) {
        // Sans WebGL, le fond bleu pétrole et sa grille suffisent.
        console.warn('Scène 3D indisponible :', error);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !loading) load();
      if (visible) start();
    }, { rootMargin: '150px' });
    observer.observe(el);

    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      pointer.x = ((e.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = -(((e.clientY - box.top) / box.height) * 2 - 1);
      pointer.active = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      disposed = true;
      visible = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener('pointermove', onMove);
      scene?.dispose();
    };
  }, [name]);

  return <div ref={host} aria-hidden="true" className={`absolute inset-0 pointer-events-none ${className}`} />;
};

'use client';

import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react';
import { useRouter } from 'next/navigation';

const HOLD_MS = 700;
/** Au-delà, le doigt fait défiler la page. */
const MAX_MOVE = 10;

/**
 * Accès discret au back-office : Alt + K au clavier, appui prolongé sur le logo au doigt.
 * Renvoie les gestes à poser sur le lien du logo.
 */
export const useAdminShortcut = () => {
  const router = useRouter();
  const timer = useRef<number | undefined>(undefined);
  const start = useRef({ x: 0, y: 0 });
  const touching = useRef(false);
  const opened = useRef(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const { target, code, altKey, ctrlKey, metaKey, shiftKey, repeat } = event;
      if (code !== 'KeyK' || !altKey || ctrlKey || metaKey || shiftKey || repeat) return;
      // Ne pas faire perdre un formulaire en cours de saisie.
      if (target instanceof HTMLElement && target.closest('input, textarea, select')) return;
      event.preventDefault();
      router.push('/admin');
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer.current);
    };
  }, [router]);

  const cancel = () => window.clearTimeout(timer.current);

  return {
    onPointerDown: ({ pointerType, clientX, clientY }: PointerEvent) => {
      cancel();
      opened.current = false;
      touching.current = pointerType !== 'mouse';
      if (!touching.current) return;
      start.current = { x: clientX, y: clientY };
      timer.current = window.setTimeout(() => {
        opened.current = true;
        router.push('/admin');
      }, HOLD_MS);
    },
    onPointerMove: ({ clientX, clientY }: PointerEvent) => {
      if (Math.hypot(clientX - start.current.x, clientY - start.current.y) > MAX_MOVE) cancel();
    },
    onPointerUp: cancel,
    onPointerCancel: cancel,
    // Le menu du navigateur (« Ouvrir dans un nouvel onglet ») couperait l'appui.
    onContextMenu: (event: MouseEvent) => {
      if (touching.current) event.preventDefault();
    },
    // Lever le doigt ne doit pas ramener à l'accueil.
    onClick: (event: MouseEvent) => {
      if (opened.current) event.preventDefault();
    },
  };
};

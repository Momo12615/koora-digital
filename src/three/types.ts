export interface PointerState {
  /** Position de la souris dans la scène, de -1 à 1. */
  x: number;
  y: number;
  active: boolean;
}

export interface SceneHandle {
  resize: (width: number, height: number) => void;
  render: (time: number, pointer: PointerState) => void;
  dispose: () => void;
}

export interface SceneOptions {
  /** Image fixe, pour les visiteurs qui limitent les animations. */
  still: boolean;
}

export type CreateScene = (host: HTMLElement, options: SceneOptions) => SceneHandle;

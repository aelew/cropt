import type { Shape } from './export-image';

export const shapes = [
  { id: 'circle', label: 'Circle', path: '/crop/circle' },
  { id: 'square', label: 'Square', path: '/crop/square' },
  { id: 'rounded-square', label: 'Rounded', path: '/crop/rounded-square' },
  { id: 'rectangle', label: 'Rectangle', path: '/crop/rectangle' },
  { id: 'oval', label: 'Oval', path: '/crop/oval' },
  { id: 'freeform', label: 'Freeform', path: '/crop/freeform' }
] as const satisfies ReadonlyArray<{ id: Shape; label: string; path: string }>;

export function shapeAt(pathname: string) {
  const path = pathname.toLowerCase().replace(/\/$/, '');

  if (path === '/crop') return 'circle';

  return shapes.find((shape) => shape.path === path)?.id;
}

export function hasRatio(shape: Shape) {
  return shape === 'rectangle' || shape === 'oval';
}

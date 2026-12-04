export const supportedGeometries = [
  'box',
  'capsule',
  'circle',
  'cone',
  'cylinder',
  'dodecahedron',
  'icosahedron',
  'octahedron',
  'plane',
  'ring',
] as const;
export type SupportedGeometry = (typeof supportedGeometries)[number];

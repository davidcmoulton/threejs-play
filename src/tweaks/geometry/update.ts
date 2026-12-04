import { create, type SupportedGeometry } from '../../geometry';
import { type TweakableMesh } from '../mesh';

export const update = (geometry: SupportedGeometry, mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = create(geometry);
};

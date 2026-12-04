import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';

const update = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('octahedron');
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Octahedron geometry');

  folder.hide();

  folder
    .add(geometry.defaults.octahedron, 'radius')
    .min(0)
    .max(30)
    .step(0.01)
    .setValue(0.5)
    .name('Radius')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.defaults.octahedron, 'detail')
    .min(0)
    .max(30)
    .step(1)
    .setValue(0)
    .name('Detail')
    .onFinishChange(update(mesh));

  return folder;
};

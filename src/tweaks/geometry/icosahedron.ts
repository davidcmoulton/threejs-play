import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';

const update = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('icosahedron');
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Icosahedron geometry');

  folder.hide();

  folder
    .add(geometry.defaults.icosahedron, 'radius')
    .min(0)
    .max(30)
    .step(0.01)
    .setValue(0.5)
    .name('Radius')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.defaults.icosahedron, 'detail')
    .min(0)
    .max(30)
    .step(1)
    .setValue(0)
    .name('Detail')
    .onFinishChange(update(mesh));

  return folder;
};

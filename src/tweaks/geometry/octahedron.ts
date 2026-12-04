import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Octahedron geometry');

  folder.hide();

  folder
    .add(geometry.data.octahedron, 'radius')
    .min(0)
    .max(30)
    .step(0.01)
    .name('Radius')
    .onFinishChange(update('octahedron', mesh));

  folder
    .add(geometry.data.octahedron, 'detail')
    .min(0)
    .max(30)
    .step(1)
    .name('Detail')
    .onFinishChange(update('octahedron', mesh));

  return folder;
};

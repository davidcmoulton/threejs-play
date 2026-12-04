import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Dodecahedron geometry');

  folder.hide();

  folder
    .add(geometry.data.dodecahedron, 'radius')
    .min(0)
    .max(30)
    .step(0.01)
    .name('Radius')
    .onFinishChange(update('dodecahedron', mesh));

  folder
    .add(geometry.data.dodecahedron, 'detail')
    .min(0)
    .max(30)
    .step(1)
    .name('Detail')
    .onFinishChange(update('cylinder', mesh));

  return folder;
};

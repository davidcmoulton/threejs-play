import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry/';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Box geometry');

  folder.hide();

  folder
    .add(geometry.data.box, 'widthSegments')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('Width segments')
    .onFinishChange(update('box', mesh));

  folder
    .add(geometry.data.box, 'heightSegments')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('Height segments')
    .onFinishChange(update('box', mesh));

  folder
    .add(geometry.data.box, 'depthSegments')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('Depth segments')
    .onFinishChange(update('box', mesh));

  return folder;
};

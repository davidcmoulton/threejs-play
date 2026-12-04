import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Circle geometry');

  folder.hide();

  folder
    .add(geometry.data.circle, 'radius')
    .min(0.1)
    .max(10)
    .step(0.01)
    .name('Radius')
    .onFinishChange(update('circle', mesh));

  folder
    .add(geometry.data.circle, 'segments')
    .min(3)
    .max(500)
    .step(1)
    .name('Segments')
    .onFinishChange(update('circle', mesh));

  folder
    .add(geometry.data.circle, 'thetaStart')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta start')
    .onFinishChange(update('circle', mesh));

  folder
    .add(geometry.data.circle, 'thetaLength')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta length')
    .onFinishChange(update('circle', mesh));

  return folder;
};

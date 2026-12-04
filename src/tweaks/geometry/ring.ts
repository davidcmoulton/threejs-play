import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Ring geometry');

  folder.hide();

  folder
    .add(geometry.data.ring, 'innerRadius')
    .min(0)
    .max(30)
    .name('Inner radius')
    .onFinishChange(update('ring', mesh));

  folder
    .add(geometry.data.ring, 'outerRadius')
    .min(0)
    .max(30)
    .name('Outer radius')
    .onFinishChange(update('ring', mesh));

  folder
    .add(geometry.data.ring, 'thetaSegments')
    .min(3)
    .max(100)
    .step(1)
    .name('Theta segments')
    .onFinishChange(update('ring', mesh));

  folder
    .add(geometry.data.ring, 'phiSegments')
    .min(1)
    .max(10)
    .step(1)
    .name('Phi segments')
    .onFinishChange(update('ring', mesh));

  folder
    .add(geometry.data.ring, 'thetaStart')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta start')
    .onFinishChange(update('ring', mesh));

  folder
    .add(geometry.data.ring, 'thetaLength')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta length')
    .onFinishChange(update('ring', mesh));

  return folder;
};

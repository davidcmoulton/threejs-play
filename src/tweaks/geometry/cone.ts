import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Cone geometry');

  folder.hide();

  folder
    .add(geometry.data.cone, 'radius')
    .min(0.1)
    .max(10)
    .step(0.01)
    .name('Radius')
    .onFinishChange(update('cone', mesh));

  folder
    .add(geometry.data.cone, 'height')
    .min(0.1)
    .max(100)
    .step(0.01)
    .name('Height')
    .onFinishChange(update('cone', mesh));

  folder
    .add(geometry.data.cone, 'radialSegments')
    .min(3)
    .max(500)
    .step(1)
    .name('Radial segments')
    .onFinishChange(update('cone', mesh));

  folder
    .add(geometry.data.cone, 'heightSegments')
    .min(1)
    .max(500)
    .step(1)
    .name('Height segments')
    .onFinishChange(update('cone', mesh));

  folder
    .add(geometry.data.cone, 'openEnded')
    .name('Open ended')
    .onFinishChange(update('cone', mesh));

  folder
    .add(geometry.data.cone, 'thetaStart')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta start')
    .onFinishChange(update('cone', mesh));

  folder
    .add(geometry.data.cone, 'thetaLength')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta length')
    .onFinishChange(update('cone', mesh));

  return folder;
};

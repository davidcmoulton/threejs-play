import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Cylinder geometry');

  folder.hide();

  folder
    .add(geometry.data.cylinder, 'radiusTop')
    .min(0)
    .max(30)
    .step(0.01)
    .name('Radius top')
    .onFinishChange(update('cylinder', mesh));

  folder
    .add(geometry.data.cylinder, 'radiusBottom')
    .min(0)
    .max(30)
    .step(0.01)
    .name('Radius bottom')
    .onFinishChange(update('cylinder', mesh));

  folder
    .add(geometry.data.cylinder, 'height')
    .min(1)
    .max(50)
    .step(0.001)
    .name('Height')
    .onFinishChange(update('cylinder', mesh));

  folder
    .add(geometry.data.cylinder, 'radialSegments')
    .min(3)
    .max(64)
    .step(1)
    .name('Radial segments')
    .onFinishChange(update('cylinder', mesh));

  folder
    .add(geometry.data.cylinder, 'heightSegments')
    .min(1)
    .max(64)
    .step(1)
    .name('Height segments')
    .onFinishChange(update('cylinder', mesh));

  folder
    .add(geometry.data.cylinder, 'openEnded')
    .name('Open ended')
    .onFinishChange(update('cylinder', mesh));

  folder
    .add(geometry.data.cylinder, 'thetaStart')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta start')
    .onFinishChange(update('cylinder', mesh));

  folder
    .add(geometry.data.cylinder, 'thetaLength')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta length')
    .onFinishChange(update('cylinder', mesh));

  return folder;
};

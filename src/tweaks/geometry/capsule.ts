import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { update } from './update';

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Capsule geometry');

  folder.hide();

  folder
    .add(geometry.data.capsule, 'radius')
    .min(1)
    .max(20)
    .step(0.01)
    .name('Radius')
    .onFinishChange(update('capsule', mesh));

  folder
    .add(geometry.data.capsule, 'height')
    .min(1)
    .max(20)
    .step(0.01)
    .name('Height')
    .onFinishChange(update('capsule', mesh));

  folder
    .add(geometry.data.capsule, 'capSegments')
    .min(1)
    .max(20)
    .step(1)
    .name('Capsule segments')
    .onFinishChange(update('capsule', mesh));

  folder
    .add(geometry.data.capsule, 'radialSegments')
    .min(3)
    .max(20)
    .step(1)
    .name('Radial segments')
    .onFinishChange(update('capsule', mesh));

  folder
    .add(geometry.data.capsule, 'heightSegments')
    .min(1)
    .max(20)
    .step(1)
    .name('Height segments')
    .onFinishChange(update('capsule', mesh));

  return folder;
};

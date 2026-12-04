import { type GUI } from 'lil-gui';

import { sceneData } from '../../data';
import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';

const update = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('capsule');
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Capsule geometry');

  folder.hide();

  folder
    .add(sceneData.geometry.capsule, 'radius')
    .min(1)
    .max(20)
    .step(0.01)
    .name('Radius')
    .onFinishChange(update(mesh));

  folder
    .add(sceneData.geometry.capsule, 'height')
    .min(1)
    .max(20)
    .step(0.01)
    .name('Height')
    .onFinishChange(update(mesh));

  folder
    .add(sceneData.geometry.capsule, 'capSegments')
    .min(1)
    .max(20)
    .step(1)
    .name('Capsule segments')
    .onFinishChange(update(mesh));

  folder
    .add(sceneData.geometry.capsule, 'radialSegments')
    .min(3)
    .max(20)
    .step(1)
    .name('Radial segments')
    .onFinishChange(update(mesh));

  folder
    .add(sceneData.geometry.capsule, 'heightSegments')
    .min(1)
    .max(20)
    .step(1)
    .name('Height segments')
    .onFinishChange(update(mesh));

  return folder;
};

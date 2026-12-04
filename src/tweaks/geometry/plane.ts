import { type GUI } from 'lil-gui';

import { sceneData } from '../../data';
import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';

const update = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('plane');
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Plane geometry');

  folder.hide();

  folder.add(sceneData.geometry.plane, 'width').min(1).max(20).step(1).onFinishChange(update(mesh));

  folder
    .add(sceneData.geometry.plane, 'height')
    .min(1)
    .max(20)
    .step(1)
    .name('Height')
    .onFinishChange(update(mesh));

  folder
    .add(sceneData.geometry.plane, 'widthSegments')
    .min(1)
    .max(20)
    .step(1)
    .name('Width segments')
    .onFinishChange(update(mesh));

  folder
    .add(sceneData.geometry.plane, 'heightSegments')
    .min(1)
    .max(20)
    .step(1)
    .name('Height segments')
    .onFinishChange(update(mesh));

  return folder;
};

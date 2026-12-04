import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';

const update = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('circle');
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Circle geometry');

  folder.hide();

  folder
    .add(geometry.defaults.circle, 'radius')
    .min(0.1)
    .max(10)
    .step(0.01)
    .setValue(0.5)
    .name('Radius')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.defaults.circle, 'segments')
    .min(3)
    .max(500)
    .step(1)
    .name('Segments')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.defaults.circle, 'thetaStart')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta start')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.defaults.circle, 'thetaLength')
    .min(0)
    .max(Math.PI * 2)
    .setValue(Math.PI * 2)
    .name('Theta length')
    .onFinishChange(update(mesh));

  return folder;
};

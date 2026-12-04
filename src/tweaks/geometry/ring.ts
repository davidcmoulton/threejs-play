import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';

const update = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('ring');
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Ring geometry');

  folder.hide();

  folder
    .add(geometry.data.ring, 'innerRadius')
    .min(0)
    .max(30)
    .setValue(1)
    .name('Inner radius')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.data.ring, 'outerRadius')
    .min(0)
    .max(30)
    .setValue(2)
    .name('Outer radius')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.data.ring, 'thetaSegments')
    .min(3)
    .max(100)
    .setValue(32)
    .step(1)
    .name('Theta segments')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.data.ring, 'phiSegments')
    .min(1)
    .max(10)
    .setValue(1)
    .step(1)
    .name('Phi segments')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.data.ring, 'thetaStart')
    .min(0)
    .max(Math.PI * 2)
    .name('Theta start')
    .onFinishChange(update(mesh));

  folder
    .add(geometry.data.ring, 'thetaLength')
    .min(0)
    .max(Math.PI * 2)
    .setValue(Math.PI * 2)
    .name('Theta length')
    .onFinishChange(update(mesh));

  return folder;
};

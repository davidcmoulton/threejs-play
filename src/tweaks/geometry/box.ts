import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry/';
import { type TweakableMesh } from '../mesh';

type Data = {
  subdivisions: number;
};

const data: Data = {
  subdivisions: geometry.defaults.box.subdivisions.x,
};

const updateBoxSubdivisions = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('box');
};

const updateAllBoxSubdivisions = (mesh: TweakableMesh) => () => {
  geometry.defaults.box.subdivisions.x = data.subdivisions;
  geometry.defaults.box.subdivisions.y = data.subdivisions;
  geometry.defaults.box.subdivisions.z = data.subdivisions;
  updateBoxSubdivisions(mesh)();
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Box geometry');

  folder.hide();

  folder
    .add(geometry.defaults.box.subdivisions, 'x')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('subdivisions X')
    .onFinishChange(updateBoxSubdivisions(mesh));

  folder
    .add(geometry.defaults.box.subdivisions, 'y')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('subdivisions Y')
    .onFinishChange(updateBoxSubdivisions(mesh));

  folder
    .add(geometry.defaults.box.subdivisions, 'z')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('subdivisions Z')
    .onFinishChange(updateBoxSubdivisions(mesh));

  folder
    .add(data, 'subdivisions')
    .min(1)
    .max(20)
    .step(1)
    .name('subdivisions (x,y,z)')
    .onFinishChange(updateAllBoxSubdivisions(mesh));

  return folder;
};

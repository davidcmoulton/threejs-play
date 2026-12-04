import { type GUI } from 'lil-gui';

import { sceneData } from '../../data';
import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';

type Data = {
  subdivisions: number;
};

const data: Data = {
  subdivisions: sceneData.geometry.box.subdivisions.x,
};

const updateBoxSubdivisions = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('box');
};

const updateAllBoxSubdivisions = (mesh: TweakableMesh) => () => {
  sceneData.geometry.box.subdivisions.x = data.subdivisions;
  sceneData.geometry.box.subdivisions.y = data.subdivisions;
  sceneData.geometry.box.subdivisions.z = data.subdivisions;
  updateBoxSubdivisions(mesh)();
};

export const build = (mesh: TweakableMesh, parentFolder: GUI): GUI => {
  const folder = parentFolder.addFolder('Box geometry');

  folder.hide();

  folder
    .add(sceneData.geometry.box.subdivisions, 'x')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('subdivisions X')
    .onFinishChange(updateBoxSubdivisions(mesh));

  folder
    .add(sceneData.geometry.box.subdivisions, 'y')
    .min(1)
    .max(20)
    .step(1)
    .listen()
    .name('subdivisions Y')
    .onFinishChange(updateBoxSubdivisions(mesh));

  folder
    .add(sceneData.geometry.box.subdivisions, 'z')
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

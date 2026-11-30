import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

type Data = {
  subdivisions: number,
};

const data: Data = {
  subdivisions: sceneData.geometry.box.subdivisions.x
};

const updateBoxSubdivisions = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('box');
};

const updateAllBoxSubdivisions = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
) => {
  sceneData.geometry.box.subdivisions.x = data.subdivisions;
  sceneData.geometry.box.subdivisions.y = data.subdivisions;
  sceneData.geometry.box.subdivisions.z = data.subdivisions;
  updateBoxSubdivisions(mesh);
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI,
) => {
  const folder = parentFolder.addFolder('Box geometry');

  folder.close();

  folder.add(sceneData.geometry.box.subdivisions, 'x')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions X')
           .onFinishChange(updateBoxSubdivisions(mesh));

  folder.add(sceneData.geometry.box.subdivisions, 'y')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions Y')
           .onFinishChange(updateBoxSubdivisions(mesh));

  folder.add(sceneData.geometry.box.subdivisions, 'z')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions Z')
           .onFinishChange(updateBoxSubdivisions(mesh));

  folder.add(data, 'subdivisions')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions (x,y,z)')
           .onFinishChange(updateAllBoxSubdivisions);
};
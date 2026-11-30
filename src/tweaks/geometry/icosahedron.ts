import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

const update = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('icosahedron');
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI
) => {
  const folder = parentFolder.addFolder('Icosahedron geometry');

  folder.close();

  folder.add(sceneData.geometry.icosahedron, 'radius')
        .min(0)
        .max(30)
        .step(0.01)
        .setValue(0.5)
        .name('Radius')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.icosahedron, 'detail')
        .min(0)
        .max(30)
        .step(1)
        .setValue(0)
        .name('Detail')
        .onFinishChange(update(mesh));
};
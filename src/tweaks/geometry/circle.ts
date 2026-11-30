import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

const updateCircle = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('circle');
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI,
) => {
  const folder = parentFolder.addFolder('Box geometry');

  folder.close();

folder.add(sceneData.geometry.capsule, 'radius')
      .min(1)
      .max(20)
      .step(1)
      .name('Radius')
      .onFinishChange(updateCircle(mesh));
};

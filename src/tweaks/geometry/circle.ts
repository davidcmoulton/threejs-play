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
  const folder = parentFolder.addFolder('Circle geometry');

  folder.close();

  folder.add(sceneData.geometry.circle, 'radius')
        .min(0.1)
        .max(10)
        .step(0.01)
        .setValue(0.5)
        .name('Radius')
        .onFinishChange(updateCircle(mesh));

  folder.add(sceneData.geometry.circle, 'segments')
        .min(3)
        .max(500)
        .step(1)
        .name('Segments')
        .onFinishChange(updateCircle(mesh));

  folder.add(sceneData.geometry.circle, 'thetaStart')
        .min(0)
        .max(Math.PI*2)
        .name('Theta start')
        .onFinishChange(updateCircle(mesh));

  folder.add(sceneData.geometry.circle, 'thetaLength')
        .min(0)
        .max(Math.PI*2)
        .setValue(Math.PI*2)
        .name('Theta length')
        .onFinishChange(updateCircle(mesh));
};

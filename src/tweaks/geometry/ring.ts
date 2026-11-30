import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

const update = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('ring');
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI
) => {
  const folder = parentFolder.addFolder('Ring geometry');

  folder.add(sceneData.geometry.ring, 'innerRadius')
        .min(0)
        .max(30)
        .setValue(1)
        .name('Inner radius')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.ring, 'outerRadius')
        .min(0)
        .max(30)
        .setValue(2)
        .name('Outer radius')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.ring, 'thetaSegments')
        .min(3)
        .max(100)
        .setValue(32)
        .name('Theta segments')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.ring, 'phiSegments')
        .min(1)
        .max(10)
        .setValue(1)
        .name('Phi segments')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.ring, 'thetaStart')
        .min(0)
        .max(Math.PI*2)
        .name('Theta start')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.ring, 'thetaLength')
        .min(0)
        .max(Math.PI*2)
        .setValue(Math.PI*2)
        .name('Theta length')
        .onFinishChange(update(mesh));

};
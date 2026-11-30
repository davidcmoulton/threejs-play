import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

const update = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('plane');
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI
) => {
  const folder = parentFolder.addFolder('Plane geometry');

  folder.add(sceneData.geometry.plane, 'width')
        .min(1)
        .max(20)
        .step(1)
        .onFinishChange(update(mesh))

  folder.add(sceneData.geometry.plane, 'height')
        .min(1)
        .max(20)
        .step(1)
        .onFinishChange(update(mesh))

  folder.add(sceneData.geometry.plane, 'widthSegments')
        .min(1)
        .max(20)
        .step(1)
        .onFinishChange(update(mesh))

  folder.add(sceneData.geometry.plane, 'heightSegments')
        .min(1)
        .max(20)
        .step(1)
        .onFinishChange(update(mesh))

  folder.close();
};
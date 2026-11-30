import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

const update = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('cylinder');
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI
) => {
  const folder = parentFolder.addFolder('Cylinder geometry');

  folder.close();

  folder.add(sceneData.geometry.cylinder, 'radiusTop')
        .min(0)
        .max(30)
        .step(0.01)
        .setValue(1)
        .name('Radius top')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cylinder, 'radiusBottom')
        .min(0)
        .max(30)
        .step(0.01)
        .setValue(1)
        .name('Radius bottom')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cylinder, 'height')
        .min(1)
        .max(50)
        .step(0.001)
        .setValue(2)
        .name('Height')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cylinder, 'radialSegments')
        .min(3)
        .max(64)
        .step(1)
        .setValue(8)
        .name('Radial segments')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cylinder, 'heightSegments')
        .min(1)
        .max(64)
        .step(1)
        .setValue(1)
        .name('Height segments')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cylinder, 'openEnded')
        .name('Open ended')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cylinder, 'thetaStart')
        .min(0)
        .max(Math.PI*2)
        .setValue(0)
        .name('Theta start')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cylinder, 'thetaLength')
        .min(0)
        .max(Math.PI*2)
        .setValue(Math.PI*2)
        .name('Theta length')
        .onFinishChange(update(mesh));
};
import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

const update = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('cone');
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI
) => {
  const folder = parentFolder.addFolder('Cone geometry');

  folder.close();

  folder.add(sceneData.geometry.cone, 'radius')
        .min(0.1)
        .max(10)
        .step(0.01)
        .setValue(0.5)
        .name('Radius')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cone, 'height')
        .min(0.1)
        .max(100)
        .step(0.01)
        .name('Height')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cone, 'radialSegments')
        .min(3)
        .max(500)
        .step(1)
        .name('Radial segments')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cone, 'heightSegments')
        .min(1)
        .max(500)
        .step(1)
        .name('Height segments')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.cone, 'openEnded')
        .name('Open ended')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.circle, 'thetaStart')
        .min(0)
        .max(Math.PI*2)
        .name('Theta start')
        .onFinishChange(update(mesh));

  folder.add(sceneData.geometry.circle, 'thetaLength')
        .min(0)
        .max(Math.PI*2)
        .setValue(Math.PI*2)
        .name('Theta length')
        .onFinishChange(update(mesh));
};
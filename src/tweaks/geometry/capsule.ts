import * as THREE from "three";
import GUI from "lil-gui";
import { sceneData } from "../../data";
import * as geometry from '../../geometry';

const updateCapsule = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('capsule');
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  parentFolder: GUI
) => {
  const folder = parentFolder.addFolder('Capsule geometry');
  
  folder.close();

  folder.add(sceneData.geometry.capsule, 'radius')
               .min(1)
               .max(20)
               .step(1)
               .name('Radius')
               .onFinishChange(updateCapsule(mesh));

  folder.add(sceneData.geometry.capsule, 'height')
               .min(1)
               .max(20)
               .step(1)
               .name('Height')
               .onFinishChange(updateCapsule(mesh));

  folder.add(sceneData.geometry.capsule, 'capSegments')
               .min(1)
               .max(20)
               .step(1)
               .name('Capsule segments')
               .onFinishChange(updateCapsule(mesh));

  folder.add(sceneData.geometry.capsule, 'radialSegments')
               .min(1)
               .max(20)
               .step(1)
               .name('Radial segments')
               .onFinishChange(updateCapsule(mesh));

  folder.add(sceneData.geometry.capsule, 'heightSegments')
               .min(1)
               .max(20)
               .step(1)
               .name('Height segments')
               .onFinishChange(updateCapsule(mesh));

               
};
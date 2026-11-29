import * as THREE from 'three';
import { sceneData } from './data';

const createBoxGeometry = () => {
  return new THREE.BoxGeometry(
    sceneData.geometry.box.width,
    sceneData.geometry.box.height,
    sceneData.geometry.box.depth,
    sceneData.geometry.box.subdivisions.x, 
    sceneData.geometry.box.subdivisions.y,
    sceneData.geometry.box.subdivisions.z,
  );
};

const createCapsuleGeometry = () => {
  return new THREE.CapsuleGeometry(
    sceneData.geometry.capsule.radius,
    sceneData.geometry.capsule.height,
    sceneData.geometry.capsule.capSegments,
    sceneData.geometry.capsule.radialSegments,
    sceneData.geometry.capsule.heightSegments,
  );
};

export type SupportedGeometry = 'box' | 'capsule';

export const create = (geometry: SupportedGeometry): THREE.BufferGeometry => {
  switch(geometry) {
    case 'capsule':
      return createCapsuleGeometry();
    case 'box':
      return createBoxGeometry();
};
};

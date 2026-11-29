import * as THREE from 'three';
import { sceneData } from './data';

const createBoxGeometry = () => {
  return new THREE.BoxGeometry(
    1, 1, 1,
    sceneData.subdivisions.x, sceneData.subdivisions.y, sceneData.subdivisions.z
  );
};

const createCapsuleGeometry = () => {
  return new THREE.CapsuleGeometry(1, 1, 4, 8, 1);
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

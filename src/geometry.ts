import * as THREE from 'three';
import { sceneData } from './data';

const createBoxGeometry = () => {
  return new THREE.BoxGeometry(
    1, 1, 1,
    sceneData.subdivisions.x, sceneData.subdivisions.y, sceneData.subdivisions.z
  );
};

const createCapsuleGeometry = () => {
  new THREE.CapsuleGeometry();
};

type SupportedGeometry = 'box' | 'capsule';

export const create = (geometry: SupportedGeometry) => {
  switch(geometry) {
    case 'box':
      return createBoxGeometry();
    case 'capsule':
      return createCapsuleGeometry();
};
};

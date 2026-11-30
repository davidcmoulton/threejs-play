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

const createCircleGeometry = () => {
  return new THREE.CircleGeometry(
    sceneData.geometry.circle.radius,
    sceneData.geometry.circle.segments,
    sceneData.geometry.circle.thetaStart,
    sceneData.geometry.circle.thetaLength,
  );
};

export type SupportedGeometry = 'box' | 'capsule' | 'circle';

export const create = (geometry: SupportedGeometry): THREE.BufferGeometry => {
  switch(geometry) {
    case 'capsule':
      return createCapsuleGeometry();
    case 'circle':
      return createCircleGeometry();
    case 'box':
      return createBoxGeometry();
};
};

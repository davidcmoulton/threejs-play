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

const createConeGeometry = () => {
  return new THREE.ConeGeometry(
    sceneData.geometry.cone.radius,
    sceneData.geometry.cone.height,
    sceneData.geometry.cone.radialSegments,
    sceneData.geometry.cone.heightSegments,
    sceneData.geometry.cone.openEnded,
    sceneData.geometry.cone.thetaStart,
    sceneData.geometry.cone.thetaLength,
  );
};

const createCylinderGeometry = () => {
  return new THREE.CylinderGeometry(
    sceneData.geometry.cylinder.radiusTop,
    sceneData.geometry.cylinder.radiusBottom,
    sceneData.geometry.cylinder.height,
    sceneData.geometry.cylinder.radialSegments,
    sceneData.geometry.cylinder.heightSegments,
    sceneData.geometry.cylinder.openEnded,
    sceneData.geometry.cylinder.thetaStart,
    sceneData.geometry.cylinder.thetaLength,
  );
};

const createDodecahedronGeometry = () => {
  return new THREE.DodecahedronGeometry(
    sceneData.geometry.dodecahedron.radius,
    sceneData.geometry.dodecahedron.detail,
  );
};

const createIcosahedronGeometry = () => {
  return new THREE.IcosahedronGeometry(
    sceneData.geometry.icosahedron.radius,
    sceneData.geometry.icosahedron.detail,
  );
};

const createOctahedronGeometry = () => {
  return new THREE.OctahedronGeometry(
    sceneData.geometry.octahedron.radius,
    sceneData.geometry.octahedron.detail,
  );
};

const createPlaneGeometry = () => {
  return new THREE.PlaneGeometry(
    sceneData.geometry.plane.width,
    sceneData.geometry.plane.height,
    sceneData.geometry.plane.widthSegments,
    sceneData.geometry.plane.heightSegments,
  );
};

const createRingGeometry = () => {
  return new THREE.RingGeometry(
    sceneData.geometry.ring.innerRadius,
    sceneData.geometry.ring.outerRadius,
    sceneData.geometry.ring.thetaSegments,
    sceneData.geometry.ring.phiSegments,
    sceneData.geometry.ring.thetaStart,
    sceneData.geometry.ring.thetaLength,
  );
};

export type SupportedGeometry = 'box' | 'capsule' | 'circle' | 'cone' | 'cylinder' | 'dodecahedron' | 'icosahedron' | 'octahedron' | 'plane' | 'ring';

export const create = (geometry: SupportedGeometry): THREE.BufferGeometry => {
  switch(geometry) {
    case 'capsule':
      return createCapsuleGeometry();
    case 'circle':
      return createCircleGeometry();
    case 'cone':
      return createConeGeometry();
    case 'cylinder':
      return createCylinderGeometry();
    case 'dodecahedron':
      return createDodecahedronGeometry();
    case 'icosahedron':
      return createIcosahedronGeometry();
    case 'octahedron':
      return createOctahedronGeometry();
    case 'plane':
      return createPlaneGeometry();
    case 'ring':
      return createRingGeometry();
    case 'box':
      return createBoxGeometry();
  }
};

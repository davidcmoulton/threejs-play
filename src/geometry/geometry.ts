import * as THREE from 'three';

import { defaults } from './defaults';
import { type SupportedGeometry } from './supported';

const createBoxGeometry = () => {
  return new THREE.BoxGeometry(
    defaults.box.width,
    defaults.box.height,
    defaults.box.depth,
    defaults.box.subdivisions.x,
    defaults.box.subdivisions.y,
    defaults.box.subdivisions.z,
  );
};

const createCapsuleGeometry = () => {
  return new THREE.CapsuleGeometry(
    defaults.capsule.radius,
    defaults.capsule.height,
    defaults.capsule.capSegments,
    defaults.capsule.radialSegments,
    defaults.capsule.heightSegments,
  );
};

const createCircleGeometry = () => {
  return new THREE.CircleGeometry(
    defaults.circle.radius,
    defaults.circle.segments,
    defaults.circle.thetaStart,
    defaults.circle.thetaLength,
  );
};

const createConeGeometry = () => {
  return new THREE.ConeGeometry(
    defaults.cone.radius,
    defaults.cone.height,
    defaults.cone.radialSegments,
    defaults.cone.heightSegments,
    defaults.cone.openEnded,
    defaults.cone.thetaStart,
    defaults.cone.thetaLength,
  );
};

const createCylinderGeometry = () => {
  return new THREE.CylinderGeometry(
    defaults.cylinder.radiusTop,
    defaults.cylinder.radiusBottom,
    defaults.cylinder.height,
    defaults.cylinder.radialSegments,
    defaults.cylinder.heightSegments,
    defaults.cylinder.openEnded,
    defaults.cylinder.thetaStart,
    defaults.cylinder.thetaLength,
  );
};

const createDodecahedronGeometry = () => {
  return new THREE.DodecahedronGeometry(defaults.dodecahedron.radius, defaults.dodecahedron.detail);
};

const createIcosahedronGeometry = () => {
  return new THREE.IcosahedronGeometry(defaults.icosahedron.radius, defaults.icosahedron.detail);
};

const createOctahedronGeometry = () => {
  return new THREE.OctahedronGeometry(defaults.octahedron.radius, defaults.octahedron.detail);
};

const createPlaneGeometry = () => {
  return new THREE.PlaneGeometry(
    defaults.plane.width,
    defaults.plane.height,
    defaults.plane.widthSegments,
    defaults.plane.heightSegments,
  );
};

const createRingGeometry = () => {
  return new THREE.RingGeometry(
    defaults.ring.innerRadius,
    defaults.ring.outerRadius,
    defaults.ring.thetaSegments,
    defaults.ring.phiSegments,
    defaults.ring.thetaStart,
    defaults.ring.thetaLength,
  );
};

const creators: Record<SupportedGeometry, () => THREE.BufferGeometry> = {
  box: createBoxGeometry,
  capsule: createCapsuleGeometry,
  circle: createCircleGeometry,
  cone: createConeGeometry,
  cylinder: createCylinderGeometry,
  dodecahedron: createDodecahedronGeometry,
  icosahedron: createIcosahedronGeometry,
  octahedron: createOctahedronGeometry,
  plane: createPlaneGeometry,
  ring: createRingGeometry,
};

export const current = 'octahedron' as SupportedGeometry;

export const create = (geometry: SupportedGeometry) => creators[geometry]();

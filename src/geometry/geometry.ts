import * as THREE from 'three';

import { data } from './data';
import { type SupportedGeometry } from './supported';

const createBoxGeometry = () => {
  return new THREE.BoxGeometry(
    data.box.width,
    data.box.height,
    data.box.depth,
    data.box.subdivisions.x,
    data.box.subdivisions.y,
    data.box.subdivisions.z,
  );
};

const createCapsuleGeometry = () => {
  return new THREE.CapsuleGeometry(
    data.capsule.radius,
    data.capsule.height,
    data.capsule.capSegments,
    data.capsule.radialSegments,
    data.capsule.heightSegments,
  );
};

const createCircleGeometry = () => {
  return new THREE.CircleGeometry(
    data.circle.radius,
    data.circle.segments,
    data.circle.thetaStart,
    data.circle.thetaLength,
  );
};

const createConeGeometry = () => {
  return new THREE.ConeGeometry(
    data.cone.radius,
    data.cone.height,
    data.cone.radialSegments,
    data.cone.heightSegments,
    data.cone.openEnded,
    data.cone.thetaStart,
    data.cone.thetaLength,
  );
};

const createCylinderGeometry = () => {
  return new THREE.CylinderGeometry(
    data.cylinder.radiusTop,
    data.cylinder.radiusBottom,
    data.cylinder.height,
    data.cylinder.radialSegments,
    data.cylinder.heightSegments,
    data.cylinder.openEnded,
    data.cylinder.thetaStart,
    data.cylinder.thetaLength,
  );
};

const createDodecahedronGeometry = () => {
  return new THREE.DodecahedronGeometry(data.dodecahedron.radius, data.dodecahedron.detail);
};

const createIcosahedronGeometry = () => {
  return new THREE.IcosahedronGeometry(data.icosahedron.radius, data.icosahedron.detail);
};

const createOctahedronGeometry = () => {
  return new THREE.OctahedronGeometry(data.octahedron.radius, data.octahedron.detail);
};

const createPlaneGeometry = () => {
  return new THREE.PlaneGeometry(
    data.plane.width,
    data.plane.height,
    data.plane.widthSegments,
    data.plane.heightSegments,
  );
};

const createRingGeometry = () => {
  return new THREE.RingGeometry(
    data.ring.innerRadius,
    data.ring.outerRadius,
    data.ring.thetaSegments,
    data.ring.phiSegments,
    data.ring.thetaStart,
    data.ring.thetaLength,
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

export const selection: { current: SupportedGeometry } = { current: 'octahedron' };

export const create = (geometry: SupportedGeometry) => creators[geometry]();

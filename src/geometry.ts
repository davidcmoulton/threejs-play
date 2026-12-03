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

export const supportedGeometries = ['box', 'capsule', 'circle', 'cone', 'cylinder'] as const;
export type SupportedGeometry = (typeof supportedGeometries)[number];

const creators: Record<SupportedGeometry, () => THREE.BufferGeometry> = {
  box: createBoxGeometry,
  capsule: createCapsuleGeometry,
  circle: createCircleGeometry,
  cone: createConeGeometry,
  cylinder: createCylinderGeometry,
};

export const create = (geometry: SupportedGeometry) => creators[geometry]();

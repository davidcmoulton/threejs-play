import * as THREE from 'three';
import { GUI } from 'lil-gui';
import * as geometry from '../../geometry';
import * as boxGui from './box';
import * as capsuleGui from './capsule';
import * as circleGui from './circle';
import * as coneGui from './cone';
import * as cyclinderGui from './cylinder';
import * as folders from './folders';

type Data = {
  geometries: {
    supported: Array<geometry.SupportedGeometry>;
    current: geometry.SupportedGeometry;
  };
};

const data: Data = {
  geometries: {
    supported: ['box', 'capsule', 'circle', 'cone', 'cylinder'],
    current: 'box',
  },
};

const changeGeometry =
  (
    mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>,
    geometryFolders: folders.GeometryFolders,
  ) =>
  () => {
    mesh.geometry.dispose();
    mesh.geometry = geometry.create(data.geometries.current);
    folders.onlyExpandForCurrentGeometry(data.geometries.current, geometryFolders);
  };

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>,
  tweaksGui: GUI,
) => {
  const geometriesFolder = tweaksGui.addFolder('GEOMETRIES');
  const currentGeometryController = geometriesFolder
    .add(data.geometries, 'current', data.geometries.supported)
    .name('Current geometry');

  const geometryFolders: folders.GeometryFolders = {
    box: boxGui.build(mesh, geometriesFolder),
    capsule: capsuleGui.build(mesh, geometriesFolder),
    circle: circleGui.build(mesh, geometriesFolder),
    cone: coneGui.build(mesh, geometriesFolder),
    cylinder: cyclinderGui.build(mesh, geometriesFolder),
  };

  currentGeometryController.onChange(changeGeometry(mesh, geometryFolders));
  folders.onlyExpandForCurrentGeometry(data.geometries.current, geometryFolders);
};

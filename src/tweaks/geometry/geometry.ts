import * as THREE from "three";
import GUI from "lil-gui";
import * as geometry from '../../geometry';
import * as boxGui  from './box';
import * as capsuleGui from './capsule';
import * as circleGui from './circle';
import * as coneGui from './cone';
import * as cyclinderGui from './cylinder';
import * as dodecahedronGui from './dodecahedron';
import * as icosahedronGui from './icosahedron';
import * as octahedronGui from './octahedron';
import * as planeGui from './plane';
import * as ringGui from './ring.ts';
import * as folders from './folders';

type Data = {
  geometries: {
    supported: Array<geometry.SupportedGeometry>,
    current: geometry.SupportedGeometry,
  },
};

const data: Data = {
  geometries: {
    supported: ['box', 'capsule', 'circle', 'cone', 'cylinder', 'dodecahedron', 'icosahedron', 'octahedron', 'plane', 'ring'],
// TODO: create the correct geometry on page load when starting current isn't 'box'
    current: 'box',
  },
};

 const changeGeometry = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  geometriesFolder: GUI,
) => () => {
    mesh.geometry = geometry.create(data.geometries.current);
    folders.onlyExpandForCurrentGeometry(data.geometries.current, geometriesFolder);
  };

export const build = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>, tweaksGui: GUI) => {
  const geometriesFolder = tweaksGui.addFolder('GEOMETRIES');
  geometriesFolder.add(data.geometries, 'current', data.geometries.supported)
                  .name('Current geometry')
                  .onChange(changeGeometry(mesh, geometriesFolder));

  boxGui.build(mesh, geometriesFolder);
  capsuleGui.build(mesh, geometriesFolder);
  circleGui.build(mesh, geometriesFolder);
  coneGui.build(mesh, geometriesFolder);
  cyclinderGui.build(mesh, geometriesFolder);
  dodecahedronGui.build(mesh, geometriesFolder);
  icosahedronGui.build(mesh, geometriesFolder);
  octahedronGui.build(mesh, geometriesFolder);
  planeGui.build(mesh, geometriesFolder);
  ringGui.build(mesh, geometriesFolder);

  folders.onlyExpandForCurrentGeometry(data.geometries.current, geometriesFolder);
};

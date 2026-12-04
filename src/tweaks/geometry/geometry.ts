import { type GUI } from 'lil-gui';

import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import * as boxGui from './box';
import * as capsuleGui from './capsule';
import * as circleGui from './circle';
import * as coneGui from './cone';
import * as cylinderGui from './cylinder';
import * as dodecahedronGui from './dodecahedron';
import { type Aeroplane } from './easter-eggs/aeroplane';
import * as folders from './folders';
import * as icosahedronGui from './icosahedron';
import * as octahedronGui from './octahedron';
import * as planeGui from './plane';
import * as ringGui from './ring';

type Data = {
  geometries: {
    supported: ReadonlyArray<geometry.SupportedGeometry>;
    current: geometry.SupportedGeometry;
  };
};

const data: Data = {
  geometries: {
    supported: geometry.supportedGeometries,
    // TODO: create the correct geometry on page load when starting current isn't 'box'
    current: 'box',
  },
};

const changeGeometry =
  (mesh: TweakableMesh, geometryFolders: folders.GeometryFolders, refreshPlane: planeGui.Refresh) =>
  () => {
    mesh.geometry.dispose();
    mesh.geometry = geometry.create(data.geometries.current);
    folders.onlyExpandForCurrentGeometry(data.geometries.current, geometryFolders);
    refreshPlane(data.geometries.current);
  };

export const build = (mesh: TweakableMesh, aeroplane: Aeroplane, tweaksGui: GUI) => {
  const geometriesFolder = tweaksGui.addFolder('GEOMETRIES');
  const currentGeometryController = geometriesFolder
    .add(data.geometries, 'current', data.geometries.supported)
    .name('Current geometry');

  const plane = planeGui.build(mesh, aeroplane, geometriesFolder);

  const geometryFolders: folders.GeometryFolders = {
    box: boxGui.build(mesh, geometriesFolder),
    capsule: capsuleGui.build(mesh, geometriesFolder),
    circle: circleGui.build(mesh, geometriesFolder),
    cone: coneGui.build(mesh, geometriesFolder),
    cylinder: cylinderGui.build(mesh, geometriesFolder),
    dodecahedron: dodecahedronGui.build(mesh, geometriesFolder),
    icosahedron: icosahedronGui.build(mesh, geometriesFolder),
    octahedron: octahedronGui.build(mesh, geometriesFolder),
    plane: plane.folder,
    ring: ringGui.build(mesh, geometriesFolder),
  };

  currentGeometryController.onChange(changeGeometry(mesh, geometryFolders, plane.refresh));
  folders.onlyExpandForCurrentGeometry(data.geometries.current, geometryFolders);
};

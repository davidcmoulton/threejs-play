import * as THREE from "three";
import GUI from "lil-gui";
import * as geometry from '../../geometry';
import * as boxGui  from './box'; 
import * as capsuleGui from './capsule';

type Data = {
  geometries: {
    supported: Array<geometry.SupportedGeometry>,
    current: geometry.SupportedGeometry,
  },
};

const data: Data = {
  geometries: {
    supported: ['box', 'capsule'],
    current: 'box',
  },
};

// const collapseIrreleventGeometryControllers = (
//   boxFolder: GUI,
//   capsuleFolder: GUI,
// ) => {
//   if (data.geometries.current === 'capsule') {
//     boxFolder.close();
//     capsuleFolder.open();
//   } else {
//     boxFolder.open();
//     capsuleFolder.open();
//   }
// };

 const changeGeometry = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,

) => () => {
    mesh.geometry = geometry.create(data.geometries.current);
    // collapseIrreleventGeometryControllers(boxFolder, capsuleFolder);
  };

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  tweaksGui: GUI,
) => {

  boxGui.build(mesh, tweaksGui);
  capsuleGui.build(mesh, tweaksGui);

  tweaksGui.add(data.geometries, 'current', data.geometries.supported)
           .name('Current geometry')
           .onChange(changeGeometry(mesh));



}; 

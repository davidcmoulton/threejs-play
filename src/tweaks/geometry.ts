import * as THREE from "three";
import * as geometry from '../geometry';
import GUI from "lil-gui";
import { sceneData } from "../data";

type Data = {
  geometries: {
    supported: Array<geometry.SupportedGeometry>,
    current: geometry.SupportedGeometry,
    box: {
      subdivisions: number,
    },
  },
};

const data: Data = {
  geometries: {
    supported: ['box', 'capsule'],
    current: 'box',
    box: {
      subdivisions: sceneData.geometry.box.subdivisions.x
    },
  },
};

const collapseIrreleventGeometryControllers = (
  boxFolder: GUI,
  capsuleFolder: GUI,
) => {
  if (data.geometries.current === 'capsule') {
    boxFolder.close();
    capsuleFolder.open();
  } else {
    boxFolder.open();
    capsuleFolder.open();
  }
};

 const changeGeometry = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  boxFolder: GUI,
  capsuleFolder: GUI
) => () => {
    mesh.geometry = geometry.create(data.geometries.current);
    collapseIrreleventGeometryControllers(boxFolder, capsuleFolder);
  };

const updateBoxSubdivisions = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('box');
};

const updateAllBoxSubdivisions = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => {
  sceneData.geometry.box.subdivisions.x = data.geometries.box.subdivisions;
  sceneData.geometry.box.subdivisions.y = data.geometries.box.subdivisions;
  sceneData.geometry.box.subdivisions.z = data.geometries.box.subdivisions;
  updateBoxSubdivisions(mesh);
};


export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  tweaksGui: GUI,
) => {

  const boxFolder = tweaksGui.addFolder('Box geometry');
  boxFolder.add(sceneData.geometry.box.subdivisions, 'x')
            .min(1)
            .max(20)
            .step(1)
            .name('subdivisions X')
            .onFinishChange(updateBoxSubdivisions(mesh));

  boxFolder.add(sceneData.geometry.box.subdivisions, 'y')
            .min(1)
            .max(20)
            .step(1)
            .name('subdivisions Y')
            .onFinishChange(updateBoxSubdivisions(mesh));

  boxFolder.add(sceneData.geometry.box.subdivisions, 'z')
            .min(1)
            .max(20)
            .step(1)
            .name('subdivisions Z')
            .onFinishChange(updateBoxSubdivisions(mesh));

  boxFolder.add(data.geometries.box, 'subdivisions')
            .min(1)
            .max(20)
            .step(1)
            .name('subdivisions (x,y,z)')
            .onFinishChange(updateAllBoxSubdivisions);
  
  const capsuleFolder = tweaksGui.addFolder('Capsule geometry');

  tweaksGui.add(data.geometries, 'current', data.geometries.supported)
           .name('Current geometry')
           .onChange(changeGeometry(mesh, boxFolder, capsuleFolder));



}; 

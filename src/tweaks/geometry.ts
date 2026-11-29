import * as THREE from "three";
import * as geometry from '../geometry';
import GUI from "lil-gui";
import { TweaksGeometriesData } from "./tweaks";

const collapseIrreleventGeometryControllers = (
  tweaksGeometriesData: TweaksGeometriesData,
  boxFolder: GUI,
  capsuleFolder: GUI,
) => {
  if (tweaksGeometriesData.current === 'capsule') {
    boxFolder.close();
    capsuleFolder.open();
  } else {
    boxFolder.open();
    capsuleFolder.open();
  }
};

 const changeGeometry = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  tweaksGeometriesData: TweaksGeometriesData,
  boxFolder: GUI,
  capsuleFolder: GUI

) => () => {
    mesh.geometry = geometry.create(tweaksGeometriesData.current);
    collapseIrreleventGeometryControllers(tweaksGeometriesData, boxFolder, capsuleFolder);
  };

export const buildGui = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>,
  tweaksGui: GUI, 
  tweaksGeometriesData: TweaksGeometriesData,
  boxFolder: GUI,
  capsuleFolder: GUI,
) => {
  tweaksGui.add(tweaksGeometriesData, 'current', tweaksGeometriesData.supported)
           .name('Current geometry')
           .onChange(changeGeometry(mesh, tweaksGeometriesData, boxFolder, capsuleFolder));
}; 

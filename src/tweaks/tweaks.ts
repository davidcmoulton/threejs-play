import GUI from "lil-gui";
import * as THREE from "three";
import { sceneData } from "../data";
import * as geometry from '../geometry';
import * as spin from './spin';
import * as tweaksGeometry from './geometry';

export type TweaksGeometriesData = {
    supported: Array<geometry.SupportedGeometry>,
    current: geometry.SupportedGeometry,
  };

export type TweaksData = {
  geometries: TweaksGeometriesData,
  subdivisions: number,
};

export const buildTweaksGui = (container: HTMLElement, mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => {

  const tweaksData: TweaksData =  {
    geometries: {
      supported: ['box', 'capsule'],
      current: 'box'
    },
    subdivisions: sceneData.subdivisions.x
  };
  
  const tweaksGui = new GUI({
    title: 'Tweaks (\'h\' to toggle)',
    container
  });

  const toggleTweaksGuiVisibilityOnHPress =  (e: KeyboardEvent) => {
    if(e.key === 'h') {
      tweaksGui.show(tweaksGui._hidden);
    }
  };
  window.addEventListener('keydown', toggleTweaksGuiVisibilityOnHPress);

  const updateColor = () => { mesh.material.color.set(sceneData.colours.cube);};
  tweaksGui.addColor(sceneData.colours, 'cube').onChange(updateColor);

  tweaksGui.add(mesh.material, 'wireframe');

  tweaksGui.add(mesh.position, 'y')
           .min(-3)
           .max(3)
           .step(0.01)
           .name('elevation');

  tweaksGui.add(mesh.position, 'x')
           .min(-3)
           .max(3)
           .step(0.01)
           .name('tracking');

  tweaksGui.add(mesh.position, 'z')
           .min(-3)
           .max(3)
           .step(0.01)
           .name('In yer FACE!');

  const updateSubdivisions = () => {
    mesh.geometry.dispose();
    mesh.geometry = geometry.create('box');
  };

  const updateAllSubdivisions = () => {
    sceneData.subdivisions.x = tweaksData.subdivisions;
    sceneData.subdivisions.y = tweaksData.subdivisions;
    sceneData.subdivisions.z = tweaksData.subdivisions;
    updateSubdivisions();
  };

  const boxFolder = tweaksGui.addFolder('Box geometry');
  const capsuleFolder = tweaksGui.addFolder('Capsule geometry');

  tweaksGeometry.buildGui(mesh, tweaksGui, tweaksData.geometries, boxFolder, capsuleFolder);

  boxFolder.add(sceneData.subdivisions, 'x')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions X')
           .onFinishChange(updateSubdivisions);

  boxFolder.add(sceneData.subdivisions, 'y')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions Y')
           .onFinishChange(updateSubdivisions);

  boxFolder.add(sceneData.subdivisions, 'z')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions Z')
           .onFinishChange(updateSubdivisions);

  boxFolder.add(tweaksData, 'subdivisions')
           .min(1)
           .max(20)
           .step(1)
           .name('subdivisions (x,y,z)')
           .onFinishChange(updateAllSubdivisions);


  spin.buildGui(mesh, tweaksGui);
}

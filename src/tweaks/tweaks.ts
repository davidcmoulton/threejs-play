import GUI from "lil-gui";
import * as THREE from "three";
import { sceneData } from "../data";
import * as spin from './spin';
import * as tweaksGeometry from './geometry';

export const buildTweaksGui = (container: HTMLElement, mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => {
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
  
  tweaksGeometry.buildGui(mesh, tweaksGui);

  spin.buildGui(mesh, tweaksGui);
}

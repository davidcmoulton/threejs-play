import { GUI } from 'lil-gui';

import { sceneData } from '../data';
import * as geometryGui from './geometry/';
import { type Aeroplane } from './geometry/easter-eggs/aeroplane';
import { type TweakableMesh } from './mesh';
import * as spinGui from './spin';

export const buildTweaksGui = (
  container: HTMLElement,
  mesh: TweakableMesh,
  aeroplane: Aeroplane,
) => {
  const tweaksGui = new GUI({
    title: "Tweaks ('h' to toggle)",
    container,
  });

  const toggleTweaksGuiVisibilityOnHPress = (e: KeyboardEvent) => {
    if (e.key === 'h') {
      tweaksGui.show(tweaksGui._hidden);
    }
  };
  window.addEventListener('keydown', toggleTweaksGuiVisibilityOnHPress);

  const updateColor = () => {
    mesh.material.color.set(sceneData.colours.cube);
    aeroplane.bodyMaterial.color.set(sceneData.colours.cube);
  };
  tweaksGui.addColor(sceneData.colours, 'cube').onChange(updateColor).name('Colour');

  tweaksGui
    .add(mesh.material, 'wireframe')
    .listen()
    .onChange((wireframe: boolean) => {
      aeroplane.bodyMaterial.wireframe = wireframe;
    });

  tweaksGui.add(mesh.position, 'y').min(-3).max(3).step(0.01).name('elevation');

  tweaksGui.add(mesh.position, 'x').min(-3).max(3).step(0.01).name('tracking');

  tweaksGui.add(mesh.position, 'z').min(-30).max(3).step(0.01).name('In yer FACE!');

  geometryGui.build(mesh, aeroplane, tweaksGui);
  spinGui.build(mesh, tweaksGui);
};

import { type Controller, type GUI } from 'lil-gui';

import { sceneData } from '../../data';
import * as geometry from '../../geometry';
import { type TweakableMesh } from '../mesh';
import { type Aeroplane } from './easter-eggs/aeroplane';

type Data = {
  davids: boolean;
};

const data: Data = {
  davids: false,
};

export type Refresh = (currentGeometry: geometry.SupportedGeometry) => void;

type PlaneGui = {
  folder: GUI;
  refresh: Refresh;
};

const update = (mesh: TweakableMesh) => () => {
  mesh.geometry.dispose();
  mesh.geometry = geometry.create('plane');
};

export const build = (mesh: TweakableMesh, aeroplane: Aeroplane, parentFolder: GUI): PlaneGui => {
  const folder = parentFolder.addFolder('Plane geometry');

  folder.hide();

  const planeControllers: Controller[] = [
    folder
      .add(sceneData.geometry.plane, 'width')
      .min(1)
      .max(20)
      .step(1)
      .onFinishChange(update(mesh)),

    folder
      .add(sceneData.geometry.plane, 'height')
      .min(1)
      .max(20)
      .step(1)
      .name('Height')
      .onFinishChange(update(mesh)),

    folder
      .add(sceneData.geometry.plane, 'widthSegments')
      .min(1)
      .max(20)
      .step(1)
      .name('Width segments')
      .onFinishChange(update(mesh)),

    folder
      .add(sceneData.geometry.plane, 'heightSegments')
      .min(1)
      .max(20)
      .step(1)
      .name('Height segments')
      .onFinishChange(update(mesh)),
  ];

  let aeroplaneWasShown = false;
  let wireframeBeforeAeroplane = mesh.material.wireframe;

  const setWireframe = (wireframe: boolean) => {
    mesh.material.wireframe = wireframe;
    aeroplane.bodyMaterial.wireframe = wireframe;
  };

  const refresh: Refresh = (currentGeometry) => {
    if (currentGeometry !== 'plane') {
      data.davids = false;
    }
    const aeroplaneShown = currentGeometry === 'plane' && data.davids;
    if (aeroplaneShown && !aeroplaneWasShown) {
      wireframeBeforeAeroplane = mesh.material.wireframe;
      setWireframe(false);
    } else if (!aeroplaneShown && aeroplaneWasShown) {
      setWireframe(wireframeBeforeAeroplane);
    }
    aeroplaneWasShown = aeroplaneShown;
    aeroplane.setShown(aeroplaneShown);
    mesh.material.visible = !aeroplaneShown;
    planeControllers.forEach((controller) => {
      controller.show(!aeroplaneShown);
    });
  };

  folder
    .add(data, 'davids')
    .name("David's")
    .listen()
    .onChange(() => refresh('plane'));

  return { folder, refresh };
};

import GUI from "lil-gui";
import * as THREE from "three";
import { sceneData } from "./data";
import gsap from "gsap";

export const buildTweaksGui = (container: HTMLElement, mesh: THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => {
  const spinOnce = (axis: 'x' | 'y' | 'z', direction: 'positive' | 'negative') => () => {
    let spin = Math.PI * 2;;
    if (direction === 'negative') {
      spin = Math.PI * -2;
    }
    gsap.to(mesh.rotation, { duration: 1, [axis]: mesh.rotation[axis] + spin });
  };

  const tweaksData =  {
    spinClockwise: spinOnce('y', 'positive'),
    spinAnticlockwise: spinOnce('y', 'negative'),
    spinForwards: spinOnce('x', 'positive'),
    spinBackwards: spinOnce('x', 'negative'),
    spinRight: spinOnce('z', 'negative'),
    spinLeft: spinOnce('z', 'positive'),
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
          .min(- 3)
          .max(3)
          .step(0.01)
          .name('elevation');

  tweaksGui.add(mesh.position, 'x')
          .min(- 3)
          .max(3)
          .step(0.01)
          .name('tracking')
          .onFinishChange(() => {

          });

  tweaksGui.add(mesh.position, 'z')
          .min(-3)
          .max(3)
          .step(0.01)
          .name('In yer FACE!');

  const updateSubdivisions = () => {
    mesh.geometry.dispose();
    const subdivisions = sceneData.subdivisions;
    mesh.geometry = new THREE.BoxGeometry(
      1, 1, 1,
      subdivisions.x, subdivisions.y, subdivisions.z,
    );
  };

  const updateAllSubdivisions = () => {
    sceneData.subdivisions.x = tweaksData.subdivisions;
    sceneData.subdivisions.y = tweaksData.subdivisions;
    sceneData.subdivisions.z = tweaksData.subdivisions;
    updateSubdivisions();
  };

  tweaksGui.add(sceneData.subdivisions, 'x')
          .min(1)
          .max(20)
          .step(1)
          .name('subdivisions X')
          .onFinishChange(updateSubdivisions);

  tweaksGui.add(sceneData.subdivisions, 'y')
          .min(1)
          .max(20)
          .step(1)
          .name('subdivisions Y')
          .onFinishChange(updateSubdivisions);

  tweaksGui.add(sceneData.subdivisions, 'z')
          .min(1)
          .max(20)
          .step(1)
          .name('subdivisions Z')
          .onFinishChange(updateSubdivisions);

  tweaksGui.add(tweaksData, 'subdivisions')
          .min(1)
          .max(20)
          .step(1)
          .name('subdivisions (x,y,z)')
          .onFinishChange(updateAllSubdivisions);

  tweaksGui.add(tweaksData, 'spinClockwise').name('Spin clockwise');
  tweaksGui.add(tweaksData, 'spinAnticlockwise').name('Spin anticlockwise');
  tweaksGui.add(tweaksData, 'spinForwards').name('Spin forwards');
  tweaksGui.add(tweaksData, 'spinBackwards').name('Spin backwards');
  tweaksGui.add(tweaksData, 'spinRight').name('Spin right');
  tweaksGui.add(tweaksData, 'spinLeft').name('Spin left');
};

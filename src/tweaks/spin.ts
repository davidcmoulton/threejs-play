import * as THREE from 'three';
import { gsap } from 'gsap';
import { GUI } from 'lil-gui';

const spinOnce =
  (
    axis: 'x' | 'y' | 'z',
    direction: 'positive' | 'negative',
    mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>,
  ) =>
  () => {
    let spin = Math.PI * 2;
    if (direction === 'negative') {
      spin = Math.PI * -2;
    }
    gsap.to(mesh.rotation, { duration: 1, [axis]: mesh.rotation[axis] + spin });
  };

type SpinFunction = {
  fn: () => void;
  name: string;
};

type SpinFunctions = {
  spinClockwise: SpinFunction;
  spinAnticlockwise: SpinFunction;
  spinForwards: SpinFunction;
  spinBackwards: SpinFunction;
  spinRight: SpinFunction;
  spinLeft: SpinFunction;
};

export const build = (
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>,
  tweaksGui: GUI,
): void => {
  const spinFunctions: SpinFunctions = {
    spinClockwise: {
      fn: spinOnce('y', 'positive', mesh),
      name: 'Spin clockwise',
    },
    spinAnticlockwise: {
      fn: spinOnce('y', 'negative', mesh),
      name: 'Spin anticlockwise',
    },
    spinForwards: {
      fn: spinOnce('x', 'positive', mesh),
      name: 'Spin forwards',
    },
    spinBackwards: {
      fn: spinOnce('x', 'negative', mesh),
      name: 'Spin backwards',
    },
    spinRight: {
      fn: spinOnce('z', 'negative', mesh),
      name: 'Spin right',
    },
    spinLeft: {
      fn: spinOnce('z', 'positive', mesh),
      name: 'Spin left',
    },
  };

  Object.values(spinFunctions).forEach((spinFunction) => {
    tweaksGui.add(spinFunction, 'fn').name(spinFunction.name);
  });
};

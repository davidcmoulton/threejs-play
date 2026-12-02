import * as THREE from 'three';
import { gsap } from 'gsap';
import { GUI } from 'lil-gui';

type Axis = 'x' | 'y' | 'z';

type TargetRotation = Record<Axis, number>;

const spinOnce =
  (
    axis: Axis,
    direction: 'positive' | 'negative',
    mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>,
    targetRotation: TargetRotation,
  ) =>
  () => {
    let spin = Math.PI * 2;
    if (direction === 'negative') {
      spin = Math.PI * -2;
    }
    targetRotation[axis] += spin;
    gsap.to(mesh.rotation, { duration: 1, [axis]: targetRotation[axis], overwrite: 'auto' });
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
  const targetRotation: TargetRotation = {
    x: mesh.rotation.x,
    y: mesh.rotation.y,
    z: mesh.rotation.z,
  };

  const spinFunctions: SpinFunctions = {
    spinClockwise: {
      fn: spinOnce('y', 'positive', mesh, targetRotation),
      name: 'Spin clockwise',
    },
    spinAnticlockwise: {
      fn: spinOnce('y', 'negative', mesh, targetRotation),
      name: 'Spin anticlockwise',
    },
    spinForwards: {
      fn: spinOnce('x', 'positive', mesh, targetRotation),
      name: 'Spin forwards',
    },
    spinBackwards: {
      fn: spinOnce('x', 'negative', mesh, targetRotation),
      name: 'Spin backwards',
    },
    spinRight: {
      fn: spinOnce('z', 'negative', mesh, targetRotation),
      name: 'Spin right',
    },
    spinLeft: {
      fn: spinOnce('z', 'positive', mesh, targetRotation),
      name: 'Spin left',
    },
  };

  Object.values(spinFunctions).forEach((spinFunction) => {
    tweaksGui.add(spinFunction, 'fn').name(spinFunction.name);
  });
};

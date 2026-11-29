import * as THREE from "three";
import gsap from "gsap";

const spinOnce = (axis: 'x' | 'y' | 'z', direction: 'positive' | 'negative', mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>) => () => {
    let spin = Math.PI * 2;;
    if (direction === 'negative') {
      spin = Math.PI * -2;
    }
    gsap.to(mesh.rotation, { duration: 1, [axis]: mesh.rotation[axis] + spin });
  };
  
type SpinFunction = () => void;

  export type SpinFunctions = {
  spinClockwise: SpinFunction,
  spinAnticlockwise: SpinFunction,
  spinForwards: SpinFunction,
  spinBackwards: SpinFunction,
  spinRight: SpinFunction,
  spinLeft: SpinFunction,
};


export const buildSpinFunctions = (mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial, THREE.Object3DEventMap>): SpinFunctions => {
  return {
    spinClockwise: spinOnce('y', 'positive', mesh),
    spinAnticlockwise: spinOnce('y', 'negative', mesh),
    spinForwards: spinOnce('x', 'positive', mesh),
    spinBackwards: spinOnce('x', 'negative', mesh),
    spinRight: spinOnce('z', 'negative', mesh),
    spinLeft: spinOnce('z', 'positive', mesh),
  };
};

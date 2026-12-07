import * as THREE from 'three';

export type Aeroplane = {
  object: THREE.Object3D;
  bodyMaterial: THREE.MeshStandardMaterial;
  lights: ReadonlyArray<THREE.Light>;
  setShown: (shown: boolean) => void;
  update: (deltaSeconds: number) => void;
};

const propellerRadiansPerSecond = 30;
const scale = 0.25;

export const create = (): Aeroplane => {
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xcc4444,
    roughness: 0.7,
    metalness: 0.1,
  });

  const propMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.3,
    metalness: 0.8,
  });

  const object = new THREE.Object3D();

  const fuselage = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 4), bodyMaterial);
  object.add(fuselage);

  const wings = new THREE.Mesh(new THREE.BoxGeometry(6, 0.1, 1.5), bodyMaterial);
  object.add(wings);

  const propeller = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2, 0.1), propMaterial);
  propeller.position.z = 2.1;
  object.add(propeller);

  object.scale.setScalar(scale);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(5, 10, 7);
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  const lights = [directionalLight, ambientLight];

  const setShown = (shown: boolean) => {
    object.visible = shown;
    lights.forEach((light) => {
      light.visible = shown;
    });
  };

  const update = (deltaSeconds: number) => {
    propeller.rotation.z += propellerRadiansPerSecond * deltaSeconds;
  };

  setShown(false);

  return { object, bodyMaterial, lights, setShown, update };
};

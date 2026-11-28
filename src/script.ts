import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
};

const renderToSize = (sizes: { width: number; height: number; }) => {
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.render(scene, camera);
};

const getAspect = (sizes: { width: number; height: number; }) => {
  return sizes.width / sizes.height;
};

const createCanvas = (): HTMLCanvasElement => {
  const body = document.querySelector('body');
  if (body === null) {
    throw new Error ('Can\'t create the canvas');
  }

  const canvas = document.createElement('canvas');
  canvas.width = sizes.width;
  canvas.height = sizes.height;
  document.querySelector('body')?.appendChild(canvas);
  return canvas;
}

const fitToViewport = () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = getAspect(sizes);
  camera.updateProjectionMatrix();

  renderToSize(sizes);
};

const animate = (renderer, controls) => {
  const timer = new THREE.Timer();

  const tick = () => {
    timer.update();
    controls.update();
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick);
  };

  tick();
};

const geometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2);
const material = new THREE.MeshBasicMaterial({ color: '#ff0000', wireframe: true });
const mesh = new THREE.Mesh(geometry, material);

const scene = new THREE.Scene();
scene.add(mesh);

const camera = new THREE.PerspectiveCamera(75, getAspect(sizes), 0.1, 100);
camera.position.set(0, 0, 2);
scene.add(camera);

const canvas = createCanvas();

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const renderer = new THREE.WebGLRenderer({ canvas });
renderToSize(sizes);

animate(renderer, controls);

window.addEventListener('resize', fitToViewport);
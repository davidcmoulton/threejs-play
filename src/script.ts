import * as THREE from 'three';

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

const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({ color: '#ff0000', wireframe: true });
const mesh = new THREE.Mesh(geometry, material);

const scene = new THREE.Scene();
scene.add(mesh);

const camera = new THREE.PerspectiveCamera(75, getAspect(sizes), 0.1, 100);
camera.position.set(0, 0, 2);
scene.add(camera);


const renderer = new THREE.WebGLRenderer({ canvas: createCanvas()});
renderToSize(sizes);

window.addEventListener('resize', fitToViewport);
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';

type SceneData = {
  sizes: {
    width: number,
    height: number,
  },
  colours: {
    defaults: {
      cube: string,
    }
  }
}

const sceneData: SceneData = {
  sizes: {
    width: window.innerWidth,
    height: window.innerHeight
  },
  colours: {
    defaults: {
      cube: '#57f7q9',
    }
  }
}

const renderToSize = (
  renderer: THREE.WebGLRenderer, 
  scene: THREE.Object3D<THREE.Object3DEventMap>, 
  camera: THREE.Camera,
  sizes: SceneData['sizes'],
) => {
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.render(scene, camera);
};

const getAspect = (sizes: SceneData['sizes']) => {
  return sizes.width / sizes.height;
};

const createCanvas = (sizes: SceneData['sizes']): HTMLCanvasElement => {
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

const fitToViewport = (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, sizes: SceneData['sizes']) => () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = getAspect(sizes);
  camera.updateProjectionMatrix();

  renderToSize(renderer, scene, camera, sizes);
};

const animate = (
  renderer: THREE.WebGLRenderer, 
  scene: THREE.Object3D<THREE.Object3DEventMap>, 
  camera: THREE.Camera, 
  controls: OrbitControls<THREE.PerspectiveCamera>
) => {
  const timer = new THREE.Timer();

  const tick = () => {
    timer.update();
    controls.update();
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick);
  };

  tick();
};

const toggleFullScreen = (canvas: HTMLCanvasElement) => () => {
  if (!document.fullscreenElement) {
    canvas.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2);
const material = new THREE.MeshBasicMaterial({ color: sceneData.colours.defaults.cube, wireframe: true });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const camera = new THREE.PerspectiveCamera(75, getAspect(sceneData.sizes), 0.1, 100);
camera.position.set(0, 0, 2);
scene.add(camera);

const canvas = createCanvas(sceneData.sizes);

const renderer = new THREE.WebGLRenderer({ canvas });
renderToSize(renderer, scene, camera, sceneData.sizes);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

animate(renderer, scene, camera, controls);

window.addEventListener('resize', fitToViewport(renderer, scene, camera, sceneData.sizes));
window.addEventListener('dblclick', toggleFullScreen(canvas));
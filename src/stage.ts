import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { sceneData } from './data';
import { buildDom } from './dom';
import { buildTweaksGui } from './tweaks';

export type Sizes = {
  width: number,
  height: number,
};

type RenderEssentials = {
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
};

const renderToSize = (renderEssentials: RenderEssentials, sizes: Sizes) => {
  const { renderer, scene, camera } = renderEssentials;
  const { width, height } = sizes; 
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.render(scene, camera);
};

const getAspect = (sizes: Sizes) => {
  return sizes.width / sizes.height;
};

const fitToViewport = (renderEssentials: RenderEssentials, sizes: Sizes) => () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  renderEssentials.camera.aspect = getAspect(sizes);
  renderEssentials.camera.updateProjectionMatrix();
  renderToSize(renderEssentials, sizes);
};

const animate = (renderEssentials: RenderEssentials, controls: OrbitControls<THREE.PerspectiveCamera>) => {
  const timer = new THREE.Timer();

  const tick = () => {
    timer.update();
    
    const { renderer, scene, camera } = renderEssentials;
    controls.update();
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick);
  };

  tick();
};

const toggleFullScreenFor = (element: HTMLElement) => () => {
  if (!document.fullscreenElement) {
    element.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

type SupportedGeometries = 'box'

const createGeometry = (geometry: SupportedGeometries) => {
  switch(geometry) {
    case 'box':
      return new THREE.BoxGeometry(
        1, 1, 1,
        sceneData.subdivisions.x, sceneData.subdivisions.y, sceneData.subdivisions.z );
  }
};

const scene = new THREE.Scene();

const geometry = createGeometry('box');
const material = new THREE.MeshBasicMaterial({ color: sceneData.colours.cube, wireframe: true });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const camera = new THREE.PerspectiveCamera(75, getAspect(sceneData.sizes), 0.1, 100);
camera.position.set(0, 0, 2);
scene.add(camera);

const dom = buildDom(sceneData.sizes);

const renderer = new THREE.WebGLRenderer({ canvas: dom.canvas });
renderToSize({ renderer, scene, camera }, sceneData.sizes);

const controls = new OrbitControls(camera, dom.canvas);
controls.enableDamping = true;

animate({ renderer, scene, camera }, controls);

window.addEventListener('resize', fitToViewport({ renderer, scene, camera }, sceneData.sizes));
window.addEventListener('dblclick', toggleFullScreenFor(dom.wrapper));

buildTweaksGui(dom.wrapper, mesh);
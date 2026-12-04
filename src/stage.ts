import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { buildDom } from './dom';
import * as geometry from './geometry';
import { buildTweaksGui } from './tweaks/';
import { type Aeroplane, create as createAeroplane } from './tweaks/geometry/easter-eggs/aeroplane';

type Sizes = {
  width: number;
  height: number;
};

const getSizes = (): Sizes => ({
  width: window.innerWidth,
  height: window.innerHeight,
});

type RenderEssentials = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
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

const animate = (
  renderEssentials: RenderEssentials,
  controls: OrbitControls<THREE.PerspectiveCamera>,
  aeroplane: Aeroplane,
) => {
  const timer = new THREE.Timer();
  const { renderer, scene, camera } = renderEssentials;

  const tick = () => {
    timer.update();
    aeroplane.update(timer.getDelta());
    controls.update();
    renderer.render(scene, camera);
  };

  renderer.setAnimationLoop(tick);
};

const toggleFullScreenFor = (element: HTMLElement) => () => {
  if (!document.fullscreenElement) {
    element.requestFullscreen().catch(console.error);
  } else {
    document.exitFullscreen().catch(console.error);
  }
};

const scene = new THREE.Scene();

const currentGeometry = geometry.create(geometry.current);
const material = new THREE.MeshNormalMaterial({ flatShading: true, wireframe: true });
const mesh = new THREE.Mesh(currentGeometry, material);
scene.add(mesh);

const aeroplane = createAeroplane();
mesh.add(aeroplane.object);
scene.add(...aeroplane.lights);

const camera = new THREE.PerspectiveCamera(75, getAspect(getSizes()), 0.1, 100);
camera.position.set(0, 0, 3);
// strictly speaking only needed when objects are added to the camera, but this is where you'd do it.
scene.add(camera);

const dom = buildDom();

const renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: true });
renderToSize({ renderer, scene, camera }, getSizes());

const controls = new OrbitControls(camera, dom.canvas);
controls.enableDamping = true;

animate({ renderer, scene, camera }, controls, aeroplane);

window.addEventListener('resize', fitToViewport({ renderer, scene, camera }, getSizes()));
dom.canvas.addEventListener('dblclick', toggleFullScreenFor(dom.wrapper));

buildTweaksGui(dom.wrapper, mesh, aeroplane);

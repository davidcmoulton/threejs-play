import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { type SceneData, sceneData } from './data';
import { buildDom } from './dom';
import { GUI } from 'lil-gui';

type RenderEssentials = {
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
};

const renderToSize = (renderEssentials: RenderEssentials, sizes: SceneData['sizes']) => {
  const { renderer, scene, camera } = renderEssentials;
  const { width, height } = sizes; 
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.render(scene, camera);
};

const getAspect = (sizes: SceneData['sizes']) => {
  return sizes.width / sizes.height;
};

const fitToViewport = (renderEssentials: RenderEssentials, sizes: SceneData['sizes']) => () => {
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

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2);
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

const tweaksGui = new GUI({
  title: 'Tweaks (\'h\' to toggle)',
  container: dom.wrapper
});

tweaksGui.add(mesh.material, 'wireframe');
tweaksGui.addColor(sceneData.colours, 'cube').onChange(() => {
  mesh.material.color.set(sceneData.colours.cube);
});

window.addEventListener('keydown', (e) => {
  if(e.key === 'h') {
    tweaksGui.show(tweaksGui._hidden);
  }
});
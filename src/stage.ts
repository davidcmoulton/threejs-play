import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { buildDom } from './dom';
import * as geometry from './geometry';
import { buildTweaksGui } from './tweaks/';
import { type Aeroplane, create as createAeroplane } from './tweaks/geometry/easter-eggs/aeroplane';
import { type TweakableMesh } from './tweaks/mesh';

type Sizes = {
  width: number;
  height: number;
};

const getSizes = (): Sizes => ({
  width: window.innerWidth,
  height: window.innerHeight,
});

const renderToSize = (renderer: THREE.WebGLRenderer, sizes: Sizes) => {
  const { width, height } = sizes;
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
};

const getAspect = (sizes: Sizes) => {
  return sizes.width / sizes.height;
};

const fitToViewport =
  (camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer, sizes: Sizes) => () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;

    camera.aspect = getAspect(sizes);
    camera.updateProjectionMatrix();
    renderToSize(renderer, sizes);
  };

type FaceEdges = {
  update: () => void;
};

const createFaceEdges = (mesh: TweakableMesh): FaceEdges => {
  const lines = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry),
    new THREE.LineBasicMaterial({ color: '#000' }),
  );
  mesh.add(lines);
  let edgesSource = mesh.geometry;

  const update = () => {
    if (edgesSource !== mesh.geometry) {
      lines.geometry.dispose();
      lines.geometry = new THREE.EdgesGeometry(mesh.geometry);
      edgesSource = mesh.geometry;
    }
    lines.visible = mesh.material.visible && !mesh.material.wireframe;
  };

  return { update };
};

const animate = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  controls: OrbitControls<THREE.PerspectiveCamera>,
  aeroplane: Aeroplane,
  faceEdges: FaceEdges,
) => {
  const timer = new THREE.Timer();
  timer.connect(document);

  const tick = (timestamp: DOMHighResTimeStamp) => {
    timer.update(timestamp);
    aeroplane.update(timer.getDelta());
    faceEdges.update();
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

const currentGeometry = geometry.create(geometry.selection.current);
const material = new THREE.MeshNormalMaterial({
  flatShading: true,
  wireframe: true,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1,
});
const mesh = new THREE.Mesh(currentGeometry, material);
scene.add(mesh);

const faceEdges = createFaceEdges(mesh);

const aeroplane = createAeroplane();
mesh.add(aeroplane.object);
scene.add(...aeroplane.lights);

const camera = new THREE.PerspectiveCamera(75, getAspect(getSizes()), 0.1, 100);
camera.position.set(0, 0, 3);
// strictly speaking only needed when objects are added to the camera, but this is where you'd do it.
scene.add(camera);

const dom = buildDom();

const renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: true });
renderToSize(renderer, getSizes());

const controls = new OrbitControls(camera, dom.canvas);
controls.enableDamping = true;

animate(renderer, scene, camera, controls, aeroplane, faceEdges);

window.addEventListener('resize', fitToViewport(camera, renderer, getSizes()));
dom.canvas.addEventListener('dblclick', toggleFullScreenFor(dom.wrapper));

buildTweaksGui(dom.wrapper, mesh, aeroplane);

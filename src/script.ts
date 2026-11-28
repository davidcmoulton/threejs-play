import * as THREE from 'three';

const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({ color: '#ff0000', wireframe: true });
const mesh = new THREE.Mesh(geometry, material);

const scene = new THREE.Scene();
scene.add(mesh);

const camera = new THREE.PerspectiveCamera();
console.log(camera);

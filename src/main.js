import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createEarthScene } from './pages/earth.js';
import { createSolarSystemScene } from './pages/solar-system.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1.5, 4);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(1);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 2;
controls.maxDistance = 10;

const starsGeometry = new THREE.BufferGeometry();
const starsCount = 6000;
const positions = new Float32Array(starsCount * 3);
for (let i = 0; i < starsCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 2000;
}
starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5, sizeAttenuation: true });
const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

const ambientLight = new THREE.AmbientLight(0x222244);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 2);
sunLight.position.set(5, 3, 5);
scene.add(sunLight);

const backLight = new THREE.DirectionalLight(0x446688, 0.3);
backLight.position.set(-5, 0, -5);
scene.add(backLight);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const pageFactories = { earth: createEarthScene, 'solar-system': createSolarSystemScene };
let currentPage = null;

function switchPage(name) {
  if (currentPage) currentPage.dispose();
  camera.position.set(0, name === 'solar-system' ? 3 : 1.5, name === 'solar-system' ? 6 : 4);
  controls.target.set(0, 0, 0);
  currentPage = pageFactories[name](scene);

  document.querySelectorAll('nav button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.page === name);
  });
}

document.querySelectorAll('nav button').forEach((btn) => {
  btn.addEventListener('click', () => switchPage(btn.dataset.page));
});

switchPage('earth');

let lastTime = 0;
const fps = 60;
const interval = 1000 / fps;

function animate(time) {
  requestAnimationFrame(animate);
  const delta = time - lastTime;
  if (delta < interval) return;
  lastTime = time - (delta % interval);
  if (currentPage) currentPage.update();
  controls.update();
  renderer.render(scene, camera);
}

animate();

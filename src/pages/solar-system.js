import * as THREE from 'three';

const PLANETS = [
  { name: 'Mercury', radius: 0.08, distance: 0.6, color: 0xb0a89a, speed: 0.015 },
  { name: 'Venus',   radius: 0.15, distance: 0.9, color: 0xe3c08b, speed: 0.01 },
  { name: 'Earth',   radius: 0.16, distance: 1.2, color: 0x4b7fc9, speed: 0.008 },
  { name: 'Mars',    radius: 0.1,  distance: 1.5, color: 0xc1440e, speed: 0.007 },
  { name: 'Jupiter', radius: 0.35, distance: 2.0, color: 0xd4a06a, speed: 0.005 },
  { name: 'Saturn',  radius: 0.3,  distance: 2.6, color: 0xe0c080, speed: 0.004 },
  { name: 'Uranus',  radius: 0.2,  distance: 3.2, color: 0x7ec8e3, speed: 0.003 },
  { name: 'Neptune', radius: 0.19, distance: 3.8, color: 0x3f54ba, speed: 0.002 },
];

export function createSolarSystemScene(scene) {
  const sunGeometry = new THREE.SphereGeometry(0.5, 32, 32);
  const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffdd44 });
  const sun = new THREE.Mesh(sunGeometry, sunMaterial);
  scene.add(sun);

  const glowGeometry = new THREE.SphereGeometry(0.55, 32, 32);
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0xffaa22,
    transparent: true,
    opacity: 0.3,
  });
  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  scene.add(glow);

  const planets = PLANETS.map((p) => {
    const geom = new THREE.SphereGeometry(p.radius, 24, 24);
    const mat = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.6, metalness: 0.1 });
    const mesh = new THREE.Mesh(geom, mat);
    const angle = Math.random() * Math.PI * 2;
    mesh.position.x = Math.cos(angle) * p.distance;
    mesh.position.z = Math.sin(angle) * p.distance;
    scene.add(mesh);

    const orbitPoints = [];
    const segments = 64;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      orbitPoints.push(new THREE.Vector3(Math.cos(a) * p.distance, 0, Math.sin(a) * p.distance));
    }
    const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 });
    const orbit = new THREE.Line(orbitGeometry, orbitMaterial);
    scene.add(orbit);

    return { ...p, mesh, angle };
  });

  return {
    update() {
      sun.rotation.y += 0.002;
      glow.rotation.y += 0.001;
      for (const p of planets) {
        p.angle += p.speed;
        p.mesh.position.x = Math.cos(p.angle) * p.distance;
        p.mesh.position.z = Math.sin(p.angle) * p.distance;
        p.mesh.rotation.y += 0.01;
      }
    },
    dispose() {
      scene.remove(sun); sunGeometry.dispose(); sunMaterial.dispose();
      scene.remove(glow); glowGeometry.dispose(); glowMaterial.dispose();
      for (const p of planets) {
        scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
      }
    }
  };
}

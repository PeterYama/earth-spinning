import * as THREE from 'three';

export function createEarthScene(scene) {
  const textureLoader = new THREE.TextureLoader();
  const earthMap = textureLoader.load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg');
  const earthSpecularMap = textureLoader.load('https://threejs.org/examples/textures/planets/earth_specular_2048.jpg');
  const earthNormalMap = textureLoader.load('https://threejs.org/examples/textures/planets/earth_normal_2048.jpg');
  const cloudMap = textureLoader.load('https://threejs.org/examples/textures/planets/earth_clouds_1024.png');

  const earthGroup = new THREE.Group();
  earthGroup.rotation.z = 23.4 * Math.PI / 180;
  scene.add(earthGroup);

  const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
  const earthMaterial = new THREE.MeshPhongMaterial({
    map: earthMap,
    specularMap: earthSpecularMap,
    specular: new THREE.Color(0x333333),
    normalMap: earthNormalMap,
    shininess: 5,
  });
  const earth = new THREE.Mesh(earthGeometry, earthMaterial);
  earthGroup.add(earth);

  const cloudGeometry = new THREE.SphereGeometry(1.005, 64, 64);
  const cloudMaterial = new THREE.MeshPhongMaterial({
    map: cloudMap,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
  earthGroup.add(clouds);

  return {
    update() {
      earth.rotation.y += 0.002;
      clouds.rotation.y += 0.0025;
    },
    dispose() {
      scene.remove(earthGroup);
      earthGeometry.dispose();
      earthMaterial.dispose();
      cloudGeometry.dispose();
      cloudMaterial.dispose();
    }
  };
}

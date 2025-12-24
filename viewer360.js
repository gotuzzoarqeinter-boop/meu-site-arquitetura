let scene, camera, renderer;
let lon = 0, lat = 0;
let isUserInteracting = false;
let startX, startY, startLon, startLat;

const container = document.getElementById('viewer360');

scene = new THREE.Scene();
camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 1, 1100);

const geometry = new THREE.SphereGeometry(500, 60, 40);
geometry.scale(-1, 1, 1);

const texture = new THREE.TextureLoader().load('assets/imagens/projeto360.jpg');
const material = new THREE.MeshBasicMaterial({ map: texture });

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

container.addEventListener('mousedown', e => {
  isUserInteracting = true;
  startX = e.clientX;
  startY = e.clientY;
  startLon = lon;
  startLat = lat;
});

container.addEventListener('mousemove', e => {
  if (!isUserInteracting) return;
  lon = (startX - e.clientX) * 0.1 + startLon;
  lat = (e.clientY - startY) * 0.1 + startLat;
});

container.addEventListener('mouseup', () => isUserInteracting = false);

function animate() {
  requestAnimationFrame(animate);
  lat = Math.max(-85, Math.min(85, lat));
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon);
  camera.lookAt(
    500 * Math.sin(phi) * Math.cos(theta),
    500 * Math.cos(phi),
    500 * Math.sin(phi) * Math.sin(theta)
  );
  renderer.render(scene, camera);
}
animate();

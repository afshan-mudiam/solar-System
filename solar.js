// import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.136.0/build/three.module.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.z = 12; 
const renderer = new THREE.WebGLRenderer(); 
scene.background = new THREE.Color(0xdddddd);
renderer.setSize(window.innerWidth, window.innerHeight);  

document.body.appendChild(renderer.domElement);
scene.background = new THREE.Color(0x000000); // Set background to black


const textureLoader = new THREE.TextureLoader();
const bgTexture = textureLoader.load('https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3B4MTM2NjcxMC1pbWFnZS1rd3Z4eGVxcC5qcGc.jpg');
scene.background = bgTexture;



const sunGeometry = new THREE.SphereGeometry(1.5, 32, 32);

const sunTexture = textureLoader.load('https://media.istockphoto.com/id/1156217558/photo/sun-texture.jpg?s=170667a&w=0&k=20&c=vFpfvkpf56dXPkKVQ7dtwY8tgfx7bhtwrwBMuDXhNwk=');
const sunMaterial = new THREE.MeshBasicMaterial({ map: sunTexture });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// const light = new THREE.PointLight(0xffffff, 1.5, 100);
// light.position.set(0, 0, 0);
// scene.add(light);

const mercuryGeometry = new THREE.SphereGeometry(0.2, 32, 32);
const mercuryTexture = textureLoader.load('https://assets.science.nasa.gov/content/dam/science/psd/solar/2023/09/p/i/a/1/PIA17386-1.jpg');
const mercuryMaterial = new THREE.MeshBasicMaterial({ map: mercuryTexture });
const mercury = new THREE.Mesh(mercuryGeometry, mercuryMaterial);
mercury.position.x = 3;
scene.add(mercury); 

const venusGeometry = new THREE.SphereGeometry(0.3, 32, 32);
const venusTexture = textureLoader.load('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuLv3nDYLQXDD6ePeYdobaZYotb-OY2FNQfA&s');
const venusMaterial = new THREE.MeshBasicMaterial({ map: venusTexture });
const venus = new THREE.Mesh(venusGeometry, venusMaterial);
venus.position.x = 3.8;
scene.add(venus); 

const earthGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const earthTexture = textureLoader.load('https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e6059863-37fa-4986-9b43-0a116285360b/d4p5ydm-dc546360-e314-4eb3-876a-b216bbf509ea.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9lNjA1OTg2My0zN2ZhLTQ5ODYtOWI0My0wYTExNjI4NTM2MGIvZDRwNXlkbS1kYzU0NjM2MC1lMzE0LTRlYjMtODc2YS1iMjE2YmJmNTA5ZWEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.-pwRE39Myx0O4VuoizPrUDVn2KsmtUirrHxJayeE2WM');
const earthMaterial = new THREE.MeshBasicMaterial({ map: earthTexture });
const earth = new THREE.Mesh(earthGeometry, earthMaterial); 
earth.position.x = 5;
scene.add(earth);  


const marsGeometry = new THREE.SphereGeometry(0.4, 32, 32);
const marsTexture = textureLoader.load('https://media.istockphoto.com/id/488156684/photo/alien-planet-with-craters-4.jpg?s=612x612&w=0&k=20&c=Yi8aOsN6UWT2yqzTqJ_z9qwymTKIGyFNUXsBJkjVPNk=');
const marsMaterial = new THREE.MeshBasicMaterial({ map: marsTexture });
const mars = new THREE.Mesh(marsGeometry, marsMaterial);
mars.position.x = 6.5;
scene.add(mars); 

const jupiterGeometry = new THREE.SphereGeometry(1, 32, 32);  
const jupiterTexture = textureLoader.load('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg1YV8717y2fhv0VOsDmEmFzKS7qGviXG3PQ&s');  
const jupiterMaterial = new THREE.MeshBasicMaterial({ map: jupiterTexture });
const jupiter = new THREE.Mesh(jupiterGeometry, jupiterMaterial);
jupiter.position.x = 8.5;
scene.add(jupiter);

const pointLight = new THREE.PointLight(0xffffff, 1.5, 100);
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

const ambientLight = new THREE.AmbientLight(0x333333); // Soft white light
scene.add(ambientLight);

renderer.render(scene, camera); 

function animate() {    
    requestAnimationFrame(animate);
    sun.rotation.y += 0.01;
    mercury.rotation.y += 0.01; 
    mercury.position.x = 3 * Math.cos(Date.now() * 0.002);
    mercury.position.z = 3 * Math.sin(Date.now() * 0.002);
    venus.rotation.y += 0.01; 
    venus.position.x = 4 * Math.cos(Date.now() * 0.0015);
    venus.position.z = 4 * Math.sin(Date.now() * 0.0015);
    earth.rotation.y += 0.01; 
    earth.position.x = 5 * Math.cos(Date.now() * 0.001);
    earth.position.z = 5 * Math.sin(Date.now() * 0.001);
    mars.rotation.y += 0.01; 
    mars.position.x = 7 * Math.cos(Date.now() * 0.0008);
    mars.position.z = 7 * Math.sin(Date.now() * 0.0008);
    jupiter.rotation.y += 0.01; 
    jupiter.position.x = 0.01;
    jupiter.position.x = 9 * Math.cos(Date.now() * 0.0006);
    jupiter.position.z = 9 * Math.sin(Date.now() * 0.0006);
    
    renderer.render(scene, camera); 
}
animate();
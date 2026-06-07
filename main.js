import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document.body.appendChild(renderer.domElement);

const light = new THREE.DirectionalLight(
    0xffffff,
    3
);

light.position.set(5, 5, 5);

scene.add(light);

scene.add(
    new THREE.AmbientLight(
        0xffffff,
        1
    )
);

const loader = new GLTFLoader();

loader.load(
    './models/model.glb',
    function (gltf) {

        scene.add(gltf.scene);

        gltf.scene.scale.set(
            1,
            1,
            1
        );

    },
    undefined,
    function(error){
        console.error(error);
    }
);

camera.position.z = 5;

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;

function animate() {

    requestAnimationFrame(animate);

    controls.update();

    renderer.render(
        scene,
        camera
    );
}

animate();
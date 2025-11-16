let scene, camera, renderer, particles, particleSystem;
let currentSlide = 1;
const totalSlides = 12;
let isRotating = true;
let spheres = [];
let cubes = [];
let torus = null;

function init() {
    scene = new THREE.Scene();
    
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    createParticles();
    createGeometry();
    createLights();

    window.addEventListener('resize', onWindowResize, false);
    
    animate();
    
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 1500);
}

function createParticles() {
    const particleCount = 2000;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 100;
        positions[i + 1] = (Math.random() - 0.5) * 100;
        positions[i + 2] = (Math.random() - 0.5) * 100;

        const color = new THREE.Color();
        color.setHSL(Math.random() * 0.3 + 0.4, 0.7, 0.6);
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: 0.3,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);
}

function createGeometry() {
    const sphereGeometry = new THREE.SphereGeometry(3, 32, 32);
    const sphereMaterial = new THREE.MeshPhongMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.7,
        wireframe: true
    });

    for (let i = 0; i < 5; i++) {
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial.clone());
        sphere.position.x = (Math.random() - 0.5) * 40;
        sphere.position.y = (Math.random() - 0.5) * 40;
        sphere.position.z = (Math.random() - 0.5) * 40;
        spheres.push(sphere);
        scene.add(sphere);
    }

    const cubeGeometry = new THREE.BoxGeometry(4, 4, 4);
    const cubeMaterial = new THREE.MeshPhongMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.6,
        wireframe: true
    });

    for (let i = 0; i < 3; i++) {
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial.clone());
        cube.position.x = (Math.random() - 0.5) * 40;
        cube.position.y = (Math.random() - 0.5) * 40;
        cube.position.z = (Math.random() - 0.5) * 40;
        cubes.push(cube);
        scene.add(cube);
    }

    const torusGeometry = new THREE.TorusGeometry(8, 2, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.5,
        wireframe: true
    });
    torus = new THREE.Mesh(torusGeometry, torusMaterial);
    scene.add(torus);
}

function createLights() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x10b981, 1, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x3b82f6, 1, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xfbbf24, 0.8, 100);
    pointLight3.position.set(0, 10, -10);
    scene.add(pointLight3);
}

function animate() {
    requestAnimationFrame(animate);

    if (isRotating) {
        if (particleSystem) {
            particleSystem.rotation.y += 0.001;
            particleSystem.rotation.x += 0.0005;
        }

        spheres.forEach((sphere, index) => {
            sphere.rotation.x += 0.01;
            sphere.rotation.y += 0.01;
            sphere.position.y += Math.sin(Date.now() * 0.001 + index) * 0.02;
        });

        cubes.forEach((cube, index) => {
            cube.rotation.x += 0.008;
            cube.rotation.y += 0.008;
            cube.position.x += Math.cos(Date.now() * 0.001 + index) * 0.02;
        });

        if (torus) {
            torus.rotation.x += 0.005;
            torus.rotation.y += 0.005;
        }
    }

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function showSlide(slideNumber) {
    document.querySelectorAll('.slide-content').forEach(slide => {
        slide.classList.remove('active');
    });

    const targetSlide = document.querySelector(`[data-slide="${slideNumber}"]`);
    if (targetSlide) {
        targetSlide.classList.add('active');
    }

    document.getElementById('current-slide').textContent = slideNumber;

    document.getElementById('prev-btn').disabled = slideNumber === 1;
    document.getElementById('next-btn').disabled = slideNumber === totalSlides;

    updateSceneForSlide(slideNumber);
}

function updateSceneForSlide(slideNumber) {
    const colors = [
        0x10b981, 
        0x3b82f6, 
        0xfbbf24, 
        0xef4444, 
        0x8b5cf6, 
        0x10b981,
        0x3b82f6,
        0xfbbf24,
        0xef4444,
        0x8b5cf6,
        0x10b981,
        0x3b82f6
    ];

    const targetColor = colors[slideNumber - 1] || 0x10b981;

    spheres.forEach(sphere => {
        sphere.material.color.setHex(targetColor);
    });

    if (torus) {
        torus.material.color.setHex(targetColor);
    }
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

function toggleRotation() {
    isRotating = !isRotating;
    const btn = document.getElementById('toggle-rotation');
    btn.textContent = isRotating ? '⏸ Pause Rotation' : '▶ Reprendre Rotation';
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    init();
    showSlide(1);

    document.getElementById('next-btn').addEventListener('click', nextSlide);
    document.getElementById('prev-btn').addEventListener('click', prevSlide);
    document.getElementById('toggle-rotation').addEventListener('click', toggleRotation);
    document.getElementById('toggle-fullscreen').addEventListener('click', toggleFullscreen);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        } else if (e.key === 'f' || e.key === 'F') {
            toggleFullscreen();
        } else if (e.key === 'p' || e.key === 'P') {
            toggleRotation();
        }
    });

    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
    }
});

// ======================================================
// LOVE × AiKo
// CINEMATIC 3D COSMIC ENGINE
// ======================================================

const canvas = document.getElementById("universe");

const scene = new THREE.Scene();

scene.fog = new THREE.FogExp2(0x030611, 0.012);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    2000
);

camera.position.set(0, 0, 18);

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.8)
);

renderer.outputEncoding = THREE.sRGBEncoding;

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;


// ======================================================
// COSMIC WORLD
// ======================================================

const universe = new THREE.Group();

scene.add(universe);


// ======================================================
// LIGHTS
// ======================================================

const ambientLight = new THREE.AmbientLight(
    0x536b9a,
    0.8
);

scene.add(ambientLight);


const blueLight = new THREE.PointLight(
    0x48aaff,
    3,
    100
);

blueLight.position.set(-10, 8, 10);

scene.add(blueLight);


const purpleLight = new THREE.PointLight(
    0x8d5cff,
    2,
    100
);

purpleLight.position.set(10, -5, -5);

scene.add(purpleLight);


// ======================================================
// STAR FIELD
// ======================================================

function createStars(count, spread, size, color) {

    const geometry = new THREE.BufferGeometry();

    const positions = [];
    const colors = [];

    for (let i = 0; i < count; i++) {

        positions.push(
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread
        );

        const brightness = Math.random();

        colors.push(
            brightness,
            brightness,
            brightness
        );

    }

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
            positions,
            3
        )
    );

    geometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(
            colors,
            3
        )
    );

    const material = new THREE.PointsMaterial({
        size: size,
        color: color,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const stars = new THREE.Points(
        geometry,
        material
    );

    universe.add(stars);

    return stars;
}


// 3 layers of stars

const starLayer1 = createStars(
    4000,
    250,
    0.12,
    0xffffff
);

const starLayer2 = createStars(
    1800,
    180,
    0.2,
    0x8ccaff
);

const starLayer3 = createStars(
    700,
    120,
    0.3,
    0xb8a5ff
);


// ======================================================
// NEBULA TEXTURE
// ======================================================

function createNebulaTexture() {

    const c = document.createElement("canvas");

    c.width = 512;
    c.height = 512;

    const ctx = c.getContext("2d");

    const gradient = ctx.createRadialGradient(
        256, 256, 20,
        256, 256, 250
    );

    gradient.addColorStop(
        0,
        "rgba(60,130,255,0.22)"
    );

    gradient.addColorStop(
        0.3,
        "rgba(80,60,200,0.16)"
    );

    gradient.addColorStop(
        0.6,
        "rgba(40,20,120,0.08)"
    );

    gradient.addColorStop(
        1,
        "rgba(0,0,0,0)"
    );

    ctx.fillStyle = gradient;

    ctx.fillRect(
        0, 0,
        512, 512
    );

    // cosmic cloud layers

    for (let i = 0; i < 40; i++) {

        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const radius = Math.random() * 100 + 30;

        const colors = [
            "rgba(40,140,255,0.05)",
            "rgba(100,60,255,0.04)",
            "rgba(0,220,255,0.03)"
        ];

        const g = ctx.createRadialGradient(
            x, y, 0,
            x, y, radius
        );

        g.addColorStop(0, colors[
            Math.floor(Math.random() * colors.length)
        ]);

        g.addColorStop(1, "transparent");

        ctx.fillStyle = g;

        ctx.fillRect(
            0, 0,
            512, 512
        );

    }

    const texture = new THREE.CanvasTexture(c);

    return texture;
}


// ======================================================
// NEBULA CLOUDS
// ======================================================

function createNebula(
    x, y, z,
    scale,
    color,
    opacity
) {

    const texture = createNebulaTexture();

    const material = new THREE.SpriteMaterial({
        map: texture,
        color: color,
        transparent: true,
        opacity: opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const nebula = new THREE.Sprite(material);

    nebula.position.set(x, y, z);

    nebula.scale.set(
        scale,
        scale,
        1
    );

    universe.add(nebula);

    return nebula;
}


const nebula1 = createNebula(
    -10, 3, -20,
    35,
    0x348cff,
    1.5
);

const nebula2 = createNebula(
    5, -8, -25,
    40,
    0x8750ff,
    1.2
);

const nebula3 = createNebula(
    10, 8, -30,
    32,
    0x27dfff,
    1
);

const nebula4 = createNebula(
    -2, -5, -35,
    50,
    0x453aff,
    1.1
);


// ======================================================
// PLANET
// ======================================================

const planetGroup = new THREE.Group();

planetGroup.position.set(
    6,
    -1,
    -4
);

universe.add(planetGroup);


// Planet geometry

const planetGeometry = new THREE.SphereGeometry(
    3.3,
    96,
    96
);


// Procedural planet surface

const planetCanvas = document.createElement("canvas");

planetCanvas.width = 2048;
planetCanvas.height = 1024;

const pctx = planetCanvas.getContext("2d");

const planetGradient = pctx.createLinearGradient(
    0, 0,
    0, 1024
);

planetGradient.addColorStop(
    0,
    "#0b2358"
);

planetGradient.addColorStop(
    0.3,
    "#2564a8"
);

planetGradient.addColorStop(
    0.5,
    "#08152e"
);

planetGradient.addColorStop(
    0.7,
    "#174a88"
);

planetGradient.addColorStop(
    1,
    "#020713"
);

pctx.fillStyle = planetGradient;

pctx.fillRect(
    0, 0,
    2048, 1024
);


// Planet atmospheric bands

for (let i = 0; i < 80; i++) {

    const y = Math.random() * 1024;

    const h = Math.random() * 20 + 5;

    const alpha = Math.random() * 0.12;

    pctx.fillStyle =
        `rgba(110,190,255,${alpha})`;

    pctx.fillRect(
        0, y,
        2048, h
    );

}


// Surface texture

for (let i = 0; i < 4000; i++) {

    const x = Math.random() * 2048;
    const y = Math.random() * 1024;

    const radius = Math.random() * 5 + 1;

    pctx.fillStyle =
        `rgba(150,200,255,${Math.random() * 0.08})`;

    pctx.beginPath();

    pctx.arc(
        x, y,
        radius,
        0, Math.PI * 2
    );

    pctx.fill();

}


const planetTexture = new THREE.CanvasTexture(
    planetCanvas
);

planetTexture.encoding = THREE.sRGBEncoding;


const planetMaterial = new THREE.MeshPhongMaterial({
    map: planetTexture,
    shininess: 25,
    specular: 0x5577aa
});


const planet = new THREE.Mesh(
    planetGeometry,
    planetMaterial
);

planetGroup.add(planet);


// Atmosphere glow

const atmosphereGeometry = new THREE.SphereGeometry(
    3.45,
    64,
    64
);

const atmosphereMaterial = new THREE.MeshBasicMaterial({
    color: 0x45aaff,
    transparent: true,
    opacity: 0.12,
    side: THREE.BackSide
});

const atmosphere = new THREE.Mesh(
    atmosphereGeometry,
    atmosphereMaterial
);

planetGroup.add(atmosphere);


// ======================================================
// PLANET RINGS
// ======================================================

const ringGeometry = new THREE.RingGeometry(
    4.4,
    7.1,
    180
);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x79caff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.35
});

const ring = new THREE.Mesh(
    ringGeometry,
    ringMaterial
);

ring.rotation.x = Math.PI / 2.3;
ring.rotation.y = 0.15;

planetGroup.add(ring);


// Outer ring

const outerRingGeometry = new THREE.RingGeometry(
    7.2,
    7.4,
    180
);

const outerRingMaterial = new THREE.MeshBasicMaterial({
    color: 0x9d8aff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.12
});

const outerRing = new THREE.Mesh(
    outerRingGeometry,
    outerRingMaterial
);

outerRing.rotation.copy(ring.rotation);

planetGroup.add(outerRing);


// ======================================================
// RING PARTICLES / ASTEROIDS
// ======================================================

const asteroidGeometry = new THREE.BufferGeometry();

const asteroidPositions = [];

for (let i = 0; i < 1800; i++) {

    const angle = Math.random() * Math.PI * 2;

    const radius = 4.5 + Math.random() * 2.7;

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    asteroidPositions.push(
        x,
        y,
        (Math.random() - 0.5) * 0.15
    );

}

asteroidGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
        asteroidPositions,
        3
    )
);


const asteroidMaterial = new THREE.PointsMaterial({
    color: 0xb4dfff,
    size: 0.045,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending
});


const asteroids = new THREE.Points(
    asteroidGeometry,
    asteroidMaterial
);

asteroids.rotation.copy(ring.rotation);

planetGroup.add(asteroids);


// ======================================================
// SMALL DISTANT PLANETS
// ======================================================

function createSmallPlanet(
    x, y, z,
    size,
    color
) {

    const geometry = new THREE.SphereGeometry(
        size,
        48,
        48
    );

    const material = new THREE.MeshPhongMaterial({
        color: color,
        shininess: 40
    });

    const mesh = new THREE.Mesh(
        geometry,
        material
    );

    mesh.position.set(x, y, z);

    universe.add(mesh);

    return mesh;
}


const smallPlanet1 = createSmallPlanet(
    -11, -5, -12,
    0.8,
    0x5444a8
);

const smallPlanet2 = createSmallPlanet(
    12, 8, -18,
    0.55,
    0x2779bd
);

const smallPlanet3 = createSmallPlanet(
    -7, 9, -24,
    0.4,
    0x8862ca
);


// ======================================================
// SHOOTING STARS
// ======================================================

function createShootingStar() {

    const group = new THREE.Group();

    const geometry = new THREE.BufferGeometry();

    const vertices = new Float32Array([
        0, 0, 0,
        -3, 0, 0
    ]);

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            vertices,
            3
        )
    );

    const material = new THREE.LineBasicMaterial({
        color: 0x9fe6ff,
        transparent: true,
        opacity: 0.9
    });

    const line = new THREE.Line(
        geometry,
        material
    );

    group.add(line);

    group.visible = false;

    scene.add(group);

    return group;
}


const shootingStars = [];

for (let i = 0; i < 4; i++) {

    shootingStars.push({
        object: createShootingStar(),
        active: false,
        velocity: new THREE.Vector3(),
        timer: Math.random() * 10
    });

}


// ======================================================
// MOUSE INTERACTION
// Drag to explore, no zoom
// ======================================================

let mouseX = 0;
let mouseY = 0;

let targetRotationX = 0;
let targetRotationY = 0;

let isDragging = false;

let previousMouseX = 0;
let previousMouseY = 0;


window.addEventListener("mousemove", (e) => {

    mouseX =
        (e.clientX / window.innerWidth - 0.5) * 2;

    mouseY =
        (e.clientY / window.innerHeight - 0.5) * 2;

    if (isDragging) {

        const deltaX =
            e.clientX - previousMouseX;

        const deltaY =
            e.clientY - previousMouseY;

        targetRotationY += deltaX * 0.002;
        targetRotationX += deltaY * 0.002;

    }

    previousMouseX = e.clientX;
    previousMouseY = e.clientY;

});


window.addEventListener("mousedown", () => {
    isDragging = true;
});

window.addEventListener("mouseup", () => {
    isDragging = false;
});


// Touch support

window.addEventListener("touchstart", (e) => {

    if (!e.touches.length) return;

    previousMouseX = e.touches[0].clientX;
    previousMouseY = e.touches[0].clientY;

}, { passive: true });


window.addEventListener("touchmove", (e) => {

    if (!e.touches.length) return;

    const deltaX =
        e.touches[0].clientX - previousMouseX;

    const deltaY =
        e.touches[0].clientY - previousMouseY;

    targetRotationY += deltaX * 0.001;
    targetRotationX += deltaY * 0.001;

    previousMouseX = e.touches[0].clientX;
    previousMouseY = e.touches[0].clientY;

}, { passive: true });


// ======================================================
// ANIMATION ENGINE
// ======================================================

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Stars slowly move

    starLayer1.rotation.y += 0.00008;
    starLayer2.rotation.y -= 0.0001;
    starLayer3.rotation.x += 0.00006;


    // Nebula movement

    nebula1.position.x =
        -10 + Math.sin(time * 0.1) * 1.5;

    nebula2.position.y =
        -8 + Math.cos(time * 0.08) * 1.5;

    nebula3.position.x =
        10 + Math.cos(time * 0.07) * 2;


    // Planet rotation

    planet.rotation.y += 0.0012;

    ring.rotation.z += 0.00025;

    asteroids.rotation.z += 0.0004;


    // Small planets

    smallPlanet1.position.y =
        -5 + Math.sin(time * 0.3) * 0.4;

    smallPlanet2.position.x =
        12 + Math.sin(time * 0.2) * 0.5;

    smallPlanet3.position.y =
        9 + Math.cos(time * 0.25) * 0.4;


    // Mouse parallax

    if (!isDragging) {

        targetRotationY =
            mouseX * 0.05;

        targetRotationX =
            mouseY * 0.025;

    }


    universe.rotation.y +=
        (targetRotationY - universe.rotation.y) * 0.03;

    universe.rotation.x +=
        (targetRotationX - universe.rotation.x) * 0.03;


    // Camera breathing

    camera.position.x +=
        (mouseX * 0.4 - camera.position.x) * 0.005;

    camera.position.y +=
        (-mouseY * 0.3 - camera.position.y) * 0.005;


    // Random shooting stars

    shootingStars.forEach((star) => {

        star.timer -= 0.016;

        if (!star.active && star.timer <= 0) {

            star.active = true;

            star.object.visible = true;

            star.object.position.set(
                Math.random() * 35 - 18,
                Math.random() * 18 + 5,
                -Math.random() * 20
            );

            star.velocity.set(
                -0.25 - Math.random() * 0.2,
                -0.12 - Math.random() * 0.1,
                0
            );

            star.timer = 5 + Math.random() * 12;

        }

        if (star.active) {

            star.object.position.add(
                star.velocity
            );

            if (
                star.object.position.x < -25 ||
                star.object.position.y < -15
            ) {

                star.active = false;

                star.object.visible = false;

            }

        }

    });


    renderer.render(
        scene,
        camera
    );

}

animate();


// ======================================================
// RESPONSIVE
// ======================================================

window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.8)
    );

});


// ======================================================
// ORIGINAL WEBSITE INTERACTIONS
// ======================================================


// Enter universe

document.getElementById("enterBtn")
    .addEventListener("click", () => {

        document.getElementById("story")
            .scrollIntoView({
                behavior: "smooth"
            });

    });


// AiKo Chat

const chatOverlay =
    document.getElementById("chatOverlay");

const openChat =
    document.getElementById("openChat");

const aikoBtn =
    document.getElementById("aikoBtn");

const closeChat =
    document.getElementById("closeChat");

const chatInput =
    document.getElementById("chatInput");

const sendBtn =
    document.getElementById("sendBtn");

const chatMessages =
    document.getElementById("chatMessages");


function showChat() {

    chatOverlay.classList.add("active");

    chatInput.focus();

}

function hideChat() {

    chatOverlay.classList.remove("active");

}

openChat.addEventListener("click", showChat);

aikoBtn.addEventListener("click", showChat);

closeChat.addEventListener("click", hideChat);


chatOverlay.addEventListener("click", (e) => {

    if (e.target === chatOverlay) {
        hideChat();
    }

});


function addMessage(text, type) {

    const message =
        document.createElement("div");

    message.className =
        "message " + type;

    message.textContent = text;

    chatMessages.appendChild(message);

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


function getAikoResponse(text) {

    const message = text.toLowerCase();

    if (
        message.includes("hai") ||
        message.includes("halo") ||
        message.includes("hello")
    ) {
        return "Haiii ♡ Senang sekali kamu datang ke universe ini. Bagaimana harimu?";
    }

    if (
        message.includes("siapa") &&
        (message.includes("aiko") || message.includes("kamu"))
    ) {
        return "Aku AiKo! Teman kecil yang tinggal di universe ini. Aku siap menemanimu kapan pun kamu ingin bercerita. ✨";
    }

    if (
        message.includes("cinta") ||
        message.includes("sayang")
    ) {
        return "Cinta itu seperti universe... luas, misterius, dan selalu memiliki sesuatu yang indah untuk ditemukan. ♡";
    }

    if (
        message.includes("sedih") ||
        message.includes("kecewa") ||
        message.includes("galau")
    ) {
        return "Hei... tidak apa-apa jika hari ini terasa berat. Kamu tidak harus selalu kuat setiap saat. Beristirahatlah, ya. ♡";
    }

    if (
        message.includes("kangen") ||
        message.includes("rindu")
    ) {
        return "Rindu terkadang terasa seperti melihat bintang... jauh, tetapi tetap terasa dekat di hati. ✨";
    }

    if (
        message.includes("terima kasih") ||
        message.includes("makasih")
    ) {
        return "Sama-sama! ♡ Aku senang bisa menemanimu di universe kecil ini.";
    }

    if (message.includes("malam")) {
        return "Selamat malam! Semoga malam ini penuh ketenangan, dan semoga mimpi indah menunggumu. 🌙";
    }

    if (message.includes("pagi")) {
        return "Selamat pagi! Semoga hari ini menjadi awal dari hal-hal indah yang akan datang. ☀️";
    }

    if (message.includes("motivasi")) {
        return "Jangan menyerah hanya karena perjalananmu lebih panjang. Bintang pun membutuhkan kegelapan untuk terlihat bersinar. ✨";
    }

    return "Hmm, aku mendengarkanmu. Ceritakan lebih banyak, ya... aku ingin memahami apa yang sedang kamu pikirkan. ♡";

}


function sendMessage() {

    const text = chatInput.value.trim();

    if (text === "") return;

    addMessage(
        text,
        "user-message"
    );

    chatInput.value = "";

    setTimeout(() => {

        const response =
            getAikoResponse(text);

        addMessage(
            response,
            "aiko-message"
        );

    }, 700);

}


sendBtn.addEventListener(
    "click",
    sendMessage
);


chatInput.addEventListener(
    "keypress",
    (e) => {

        if (e.key === "Enter") {
            sendMessage();
        }

    }
);


// Music prototype

const musicBtn =
    document.getElementById("musicBtn");

let musicStatus = false;

musicBtn.addEventListener("click", () => {

    musicStatus = !musicStatus;

    musicBtn.textContent =
        musicStatus ? "♫ Music ON" : "♫ Music";

});


// Scroll reveal

const sections =
    document.querySelectorAll(".content-section");

const observer =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    }, {
        threshold: 0.15
    });


sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform =
        "translateY(40px)";

    section.style.transition =
        "all 1s ease";

    observer.observe(section);

});


console.log("LOVE × AiKo — 3D Cosmic Universe Activated");
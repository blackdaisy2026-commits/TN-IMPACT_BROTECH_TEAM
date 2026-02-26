"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AgriBackground() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // ---------- Scene Setup ----------
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        // ---------- Lights ----------
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xffd700, 1.2);
        sunLight.position.set(5, 8, 5);
        scene.add(sunLight);

        const greenLight = new THREE.PointLight(0x22c55e, 2, 15);
        greenLight.position.set(-3, 2, 2);
        scene.add(greenLight);

        const blueLight = new THREE.PointLight(0x3b82f6, 1.5, 12);
        blueLight.position.set(4, -2, 2);
        scene.add(blueLight);

        const goldLight = new THREE.PointLight(0xf59e0b, 1.8, 10);
        goldLight.position.set(0, 4, 1);
        scene.add(goldLight);

        // ---------- Helpers ----------
        const randRange = (min: number, max: number) =>
            Math.random() * (max - min) + min;

        // ---------- Floating Crop Spheres (Tomatoes, Wheat, etc.) ----------
        const cropColors = [
            0xff4444, // tomato red
            0xff8c00, // mango orange
            0xffdd00, // wheat gold
            0x2ecc71, // leaf green
            0x27ae60, // deep green
            0xf39c12, // turmeric yellow
            0xe74c3c, // chilli red
            0x8e44ad, // brinjal purple
            0x1abc9c, // mint
            0xff6b6b, // coral
            0xfeca57, // banana yellow
            0x48dbfb, // sky blue
        ];

        const crops: {
            mesh: THREE.Mesh;
            vx: number;
            vy: number;
            vz: number;
            rx: number;
            ry: number;
        }[] = [];

        for (let i = 0; i < 55; i++) {
            const size = randRange(0.06, 0.22);
            // Mix sphere and icosahedron for variety
            const geo =
                i % 3 === 0
                    ? new THREE.IcosahedronGeometry(size, 1)
                    : i % 3 === 1
                        ? new THREE.SphereGeometry(size, 12, 12)
                        : new THREE.OctahedronGeometry(size, 0);

            const color = cropColors[Math.floor(Math.random() * cropColors.length)];
            const mat = new THREE.MeshPhongMaterial({
                color,
                shininess: 90,
                specular: new THREE.Color(0xffffff),
                transparent: true,
                opacity: randRange(0.7, 0.95),
            });

            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(
                randRange(-9, 9),
                randRange(-6, 6),
                randRange(-4, 0)
            );
            scene.add(mesh);
            crops.push({
                mesh,
                vx: randRange(-0.005, 0.005),
                vy: randRange(-0.004, 0.004),
                vz: randRange(-0.002, 0.002),
                rx: randRange(0.003, 0.012),
                ry: randRange(0.003, 0.012),
            });
        }

        // ---------- Wheat Stalks (thin boxes) ----------
        const stalks: { mesh: THREE.Mesh; speed: number; phase: number }[] = [];
        for (let i = 0; i < 30; i++) {
            const h = randRange(0.3, 0.8);
            const geo = new THREE.BoxGeometry(0.03, h, 0.03);
            const mat = new THREE.MeshPhongMaterial({
                color: i % 2 === 0 ? 0xd4a017 : 0x8bc34a,
                transparent: true,
                opacity: randRange(0.4, 0.7),
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(
                randRange(-10, 10),
                randRange(-5, 5),
                randRange(-5, -1)
            );
            scene.add(mesh);
            stalks.push({ mesh, speed: randRange(0.005, 0.015), phase: randRange(0, Math.PI * 2) });
        }

        // ---------- Leaf Shapes (flat triangles) ----------
        const leaves: { mesh: THREE.Mesh; rx: number; ry: number }[] = [];
        for (let i = 0; i < 20; i++) {
            const geo = new THREE.ConeGeometry(randRange(0.1, 0.25), randRange(0.2, 0.5), 4);
            const mat = new THREE.MeshPhongMaterial({
                color: i % 2 === 0 ? 0x16a34a : 0x22c55e,
                transparent: true,
                opacity: randRange(0.5, 0.8),
                side: THREE.DoubleSide,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(randRange(-8, 8), randRange(-5, 5), randRange(-3, 0));
            mesh.rotation.set(randRange(0, Math.PI), randRange(0, Math.PI), randRange(0, Math.PI));
            scene.add(mesh);
            leaves.push({ mesh, rx: randRange(0.003, 0.01), ry: randRange(0.003, 0.01) });
        }

        // ---------- Star/Pollen Particles ----------
        const particleCount = 300;
        const positions = new Float32Array(particleCount * 3);
        const particleColors = new Float32Array(particleCount * 3);
        const colorOptions = [
            [1, 0.84, 0.0],    // gold
            [0.13, 0.77, 0.37], // green
            [0.23, 0.51, 0.96], // blue
            [1, 0.27, 0.27],    // red
            [0.996, 0.796, 0.341], // yellow
            [0.529, 0.808, 0.922], // sky
        ];

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = randRange(-12, 12);
            positions[i * 3 + 1] = randRange(-8, 8);
            positions[i * 3 + 2] = randRange(-6, 0);

            const c = colorOptions[Math.floor(Math.random() * colorOptions.length)];
            particleColors[i * 3] = c[0];
            particleColors[i * 3 + 1] = c[1];
            particleColors[i * 3 + 2] = c[2];
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

        const particleMat = new THREE.PointsMaterial({
            size: 0.06,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            sizeAttenuation: true,
        });

        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        // ---------- Blockchain Hex Grid (glowing rings) ----------
        const rings: { mesh: THREE.Mesh; pulseSpeed: number; phase: number }[] = [];
        for (let i = 0; i < 8; i++) {
            const geo = new THREE.TorusGeometry(
                randRange(0.3, 0.9),
                0.015,
                6,
                6
            );
            const ringColor = [0x22c55e, 0x3b82f6, 0xf59e0b, 0xa855f7][i % 4];
            const mat = new THREE.MeshBasicMaterial({
                color: ringColor,
                transparent: true,
                opacity: randRange(0.2, 0.5),
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(randRange(-7, 7), randRange(-4, 4), randRange(-4, -1));
            mesh.rotation.set(randRange(0, Math.PI), randRange(0, Math.PI), 0);
            scene.add(mesh);
            rings.push({ mesh, pulseSpeed: randRange(0.02, 0.06), phase: randRange(0, Math.PI * 2) });
        }

        // ---------- Ground Wave Plane ----------
        const waveGeo = new THREE.PlaneGeometry(30, 30, 50, 50);
        const waveMat = new THREE.MeshPhongMaterial({
            color: 0x0d4a1f,
            transparent: true,
            opacity: 0.15,
            wireframe: true,
        });
        const wave = new THREE.Mesh(waveGeo, waveMat);
        wave.rotation.x = -Math.PI / 2.5;
        wave.position.y = -4;
        scene.add(wave);

        // ---------- DNA/Blockchain helix lines ----------
        const helixPoints1: THREE.Vector3[] = [];
        const helixPoints2: THREE.Vector3[] = [];
        for (let i = 0; i < 80; i++) {
            const t = (i / 80) * Math.PI * 6;
            helixPoints1.push(new THREE.Vector3(
                Math.cos(t) * 0.4 - 5,
                (i / 80) * 10 - 5,
                Math.sin(t) * 0.4 - 3
            ));
            helixPoints2.push(new THREE.Vector3(
                Math.cos(t + Math.PI) * 0.4 + 5,
                (i / 80) * 10 - 5,
                Math.sin(t + Math.PI) * 0.4 - 3
            ));
        }
        const helixGeo1 = new THREE.BufferGeometry().setFromPoints(helixPoints1);
        const helixGeo2 = new THREE.BufferGeometry().setFromPoints(helixPoints2);

        const helixMat1 = new THREE.LineBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.4 });
        const helixMat2 = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.4 });

        scene.add(new THREE.Line(helixGeo1, helixMat1));
        scene.add(new THREE.Line(helixGeo2, helixMat2));

        // ---------- Mouse Parallax ----------
        let mouseX = 0;
        let mouseY = 0;
        const handleMouseMove = (e: MouseEvent) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 0.4;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
        };
        window.addEventListener("mousemove", handleMouseMove);

        // ---------- Resize ----------
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener("resize", handleResize);

        // ---------- Animation Loop ----------
        let frameId: number;
        const clock = new THREE.Clock();

        const animate = () => {
            frameId = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            // Camera parallax
            camera.position.x += (mouseX - camera.position.x) * 0.04;
            camera.position.y += (-mouseY - camera.position.y) * 0.04;
            camera.lookAt(scene.position);

            // Rotate crop spheres + float
            crops.forEach((c) => {
                c.mesh.rotation.x += c.rx;
                c.mesh.rotation.y += c.ry;
                c.mesh.position.x += c.vx;
                c.mesh.position.y += c.vy;
                c.mesh.position.z += c.vz;

                // Boundary bounce
                if (Math.abs(c.mesh.position.x) > 10) c.vx *= -1;
                if (Math.abs(c.mesh.position.y) > 7) c.vy *= -1;
                if (c.mesh.position.z > 1 || c.mesh.position.z < -5) c.vz *= -1;
            });

            // Sway wheat stalks
            stalks.forEach((s) => {
                s.mesh.rotation.z = Math.sin(t * s.speed * 60 + s.phase) * 0.15;
            });

            // Rotate leaves
            leaves.forEach((l) => {
                l.mesh.rotation.x += l.rx;
                l.mesh.rotation.y += l.ry;
            });

            // Pulse rings
            rings.forEach((r) => {
                const scale = 1 + Math.sin(t * r.pulseSpeed * 60 + r.phase) * 0.25;
                r.mesh.scale.set(scale, scale, scale);
                (r.mesh.material as THREE.MeshBasicMaterial).opacity =
                    0.15 + Math.sin(t * r.pulseSpeed * 40 + r.phase) * 0.15;
            });

            // Slowly drift particles
            particles.rotation.y = t * 0.01;
            particles.rotation.x = t * 0.005;

            // Wave animation
            const wavePositions = waveGeo.attributes.position;
            for (let i = 0; i < wavePositions.count; i++) {
                const x = wavePositions.getX(i);
                const y = wavePositions.getY(i);
                wavePositions.setZ(i, Math.sin(x * 0.5 + t) * 0.3 + Math.cos(y * 0.5 + t * 0.7) * 0.3);
            }
            wavePositions.needsUpdate = true;

            // Pulse lights
            greenLight.intensity = 1.5 + Math.sin(t * 1.5) * 0.8;
            blueLight.intensity = 1.2 + Math.cos(t * 1.2) * 0.6;
            goldLight.intensity = 1.5 + Math.sin(t * 0.8 + 1) * 0.7;

            renderer.render(scene, camera);
        };

        animate();

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", handleResize);
            renderer.dispose();
            if (mount.contains(renderer.domElement)) {
                mount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="fixed inset-0 -z-10 pointer-events-none"
            style={{ width: "100vw", height: "100vh" }}
        />
    );
}

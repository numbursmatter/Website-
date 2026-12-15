// Interactive Three.js 3D Foreground Scene for Numbursmatter Hero
// Floating metallic golden coins, ascending 3D bar-chart columns, and click-to-burst ROI coins!

const canvas = document.getElementById("hero-3d-canvas");
const heroSection = document.getElementById("hero");

const prefersReducedMotion =
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && heroSection && !prefersReducedMotion) {
  import("https://unpkg.com/three@0.170.0/build/three.module.js")
    .then((THREE) => {
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
      camera.position.set(0, 0.4, 12.5);

      // Studio Lighting matching Numbursmatter Navy + Signal Gold
      const ambient = new THREE.AmbientLight(0xdbe6ff, 0.7);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffd452, 2.4);
      keyLight.position.set(6, 9, 8);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xffc727, 4.5, 24);
      rimLight.position.set(-5, 3, 5);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0x25d366, 1.8, 20);
      fillLight.position.set(5, -4, 4);
      scene.add(fillLight);

      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffc727,
        metalness: 0.78,
        roughness: 0.22,
      });

      const deepGoldMat = new THREE.MeshStandardMaterial({
        color: 0xe5a200,
        metalness: 0.84,
        roughness: 0.28,
      });

      const ivoryMat = new THREE.MeshStandardMaterial({
        color: 0xf7f4ee,
        metalness: 0.25,
        roughness: 0.35,
      });

      // Floating Ambient Group (positioned gracefully toward upper-right so bottom-left typography stays clear)
      const stageGroup = new THREE.Group();
      scene.add(stageGroup);

      // 1. Mini 3D Rising Golden Bar-Chart Cluster (upper-right floating sculpture)
      const barsGroup = new THREE.Group();
      barsGroup.position.set(4.1, 1.5, -1.2);
      const barHeights = [1.0, 1.6, 2.35, 3.2];
      const barMeshes = [];

      barHeights.forEach((h, i) => {
        const geo = new THREE.BoxGeometry(0.55, h, 0.55);
        const mesh = new THREE.Mesh(geo, i === 3 ? goldMat : i === 2 ? deepGoldMat : ivoryMat);
        mesh.position.set((i - 1.5) * 0.78, h / 2 - 1.5, 0);
        barsGroup.add(mesh);
        barMeshes.push({ mesh, baseY: h / 2 - 1.5, phase: i * 0.75 });
      });
      stageGroup.add(barsGroup);

      // 2. Orbiting Glossy 3D Golden Coins & Rings
      const floaters = [];
      const coinGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.12, 28);
      const torusGeo = new THREE.TorusGeometry(0.45, 0.11, 16, 36);
      const octGeo = new THREE.OctahedronGeometry(0.32, 0);

      const positions = [
        [2.4, 2.8, 0.4],
        [5.5, -0.3, -0.6],
        [-3.9, 2.9, -1.5],
        [1.1, 3.4, -2.0],
        [6.1, 2.4, -1.8],
        [-1.8, 3.2, -2.2],
        [4.8, -1.9, 0.3],
      ];

      positions.forEach((pos, idx) => {
        const geo = idx % 3 === 0 ? coinGeo : idx % 3 === 1 ? torusGeo : octGeo;
        const mat = idx % 2 === 0 ? goldMat : deepGoldMat;
        const m = new THREE.Mesh(geo, mat);
        m.position.set(pos[0], pos[1], pos[2]);
        m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        stageGroup.add(m);
        floaters.push({
          mesh: m,
          originY: pos[1],
          speed: 0.7 + (idx % 4) * 0.22,
          phase: idx * 1.15,
        });
      });

      // 3. Click-to-Burst Comedy 3D Golden Coins Pool
      const bursts = [];
      function spawnCoinBurst(clientX, clientY) {
        const rect = heroSection.getBoundingClientRect();
        const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
        const worldX = nx * 6.5;
        const worldY = ny * 3.8;

        for (let i = 0; i < 10; i++) {
          const coin = new THREE.Mesh(coinGeo, i % 2 === 0 ? goldMat : deepGoldMat);
          coin.scale.setScalar(0.55 + Math.random() * 0.45);
          coin.position.set(worldX, worldY, 2.5);
          scene.add(coin);

          const angle = Math.random() * Math.PI * 2;
          const speed = 0.08 + Math.random() * 0.14;
          bursts.push({
            mesh: coin,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed + 0.14,
            vz: (Math.random() - 0.5) * 0.08,
            rx: (Math.random() - 0.5) * 0.25,
            ry: (Math.random() - 0.5) * 0.25,
            life: 1.0,
          });
        }
      }

      // Mouse parallax + drag-to-spin
      let targetRotX = 0;
      let targetRotY = 0;
      let dragOffsetY = 0;
      let isDragging = false;
      let lastX = 0;

      heroSection.addEventListener("pointerdown", (e) => {
        if (e.target.closest("a, button")) return;
        isDragging = true;
        lastX = e.clientX;
        spawnCoinBurst(e.clientX, e.clientY);
      });

      window.addEventListener("pointermove", (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetRotY = nx * 0.28;
        targetRotX = ny * 0.16;

        if (isDragging) {
          dragOffsetY += (e.clientX - lastX) * 0.008;
          lastX = e.clientX;
        }
      });

      window.addEventListener("pointerup", () => {
        isDragging = false;
      });

      function resize() {
        const w = heroSection.clientWidth || window.innerWidth;
        const h = heroSection.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();

        // Reposition bars neatly for narrower screens
        if (w < 900) {
          barsGroup.position.set(1.5, 2.1, -2.5);
          barsGroup.scale.setScalar(0.68);
        } else {
          barsGroup.position.set(4.1, 1.5, -1.2);
          barsGroup.scale.setScalar(1);
        }
      }

      resize();
      window.addEventListener("resize", resize);

      const clock = new THREE.Clock();
      let isVisible = true;

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      observer.observe(heroSection);

      function animate() {
        requestAnimationFrame(animate);
        if (!isVisible) return;

        const t = clock.getElapsedTime();

        stageGroup.rotation.y += (targetRotY + dragOffsetY - stageGroup.rotation.y) * 0.06;
        stageGroup.rotation.x += (targetRotX - stageGroup.rotation.x) * 0.06;

        barsGroup.rotation.y = Math.sin(t * 0.55) * 0.25 - 0.3;
        barMeshes.forEach((b) => {
          const bounce = Math.sin(t * 2.1 + b.phase) * 0.16;
          b.mesh.position.y = b.baseY + bounce;
          b.mesh.scale.y = 1 + bounce * 0.12;
        });

        floaters.forEach((f) => {
          f.mesh.position.y = f.originY + Math.sin(t * f.speed + f.phase) * 0.34;
          f.mesh.rotation.x += 0.009 * f.speed;
          f.mesh.rotation.y += 0.014 * f.speed;
        });

        for (let i = bursts.length - 1; i >= 0; i--) {
          const p = bursts[i];
          p.vy -= 0.0065; // playful gravity
          p.mesh.position.x += p.vx;
          p.mesh.position.y += p.vy;
          p.mesh.position.z += p.vz;
          p.mesh.rotation.x += p.rx;
          p.mesh.rotation.y += p.ry;
          p.life -= 0.016;
          p.mesh.scale.setScalar(Math.max(0.01, p.life * 0.85));

          if (p.life <= 0) {
            scene.remove(p.mesh);
            bursts.splice(i, 1);
          }
        }

        renderer.render(scene, camera);
      }

      animate();
    })
    .catch(() => {
      // Graceful fallback: the 3D comedy video hero works cleanly without WebGL/CDN
    });
}

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * پس‌زمینه سه‌بعدی: شبکه‌ای از گره‌های نورانی آبی که به‌آرامی حرکت می‌کنند و
 * گره‌های نزدیک با خطوطی محو به هم متصل می‌شوند — استعاره‌ای از شبکه دانش.
 */
export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030b1f, 0.0016);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
    camera.position.z = 420;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ---- Particles ----
    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile ? 110 : 210;
    const SPREAD = { x: 900, y: 600, z: 500 };
    const MAX_DIST = isMobile ? 120 : 135;

    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * SPREAD.x;
      positions[i * 3 + 1] = (Math.random() - 0.5) * SPREAD.y;
      positions[i * 3 + 2] = (Math.random() - 0.5) * SPREAD.z;
      velocities[i * 3] = (Math.random() - 0.5) * 0.25;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.25;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
      sizes[i] = 2 + Math.random() * 4;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(0x60a5fa) },
        uColorB: { value: new THREE.Color(0x22d3ee) },
      },
      vertexShader: `
        attribute float aSize;
        varying float vAlpha;
        varying float vMix;
        uniform float uTime;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float pulse = 0.75 + 0.25 * sin(uTime * 1.2 + position.x * 0.02 + position.y * 0.03);
          gl_PointSize = aSize * pulse * (300.0 / -mv.z);
          vAlpha = clamp(1.0 - (-mv.z - 150.0) / 600.0, 0.15, 1.0);
          vMix = 0.5 + 0.5 * sin(position.x * 0.01 + uTime * 0.3);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying float vMix;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.0, d);
          vec3 col = mix(uColorA, uColorB, vMix);
          gl_FragColor = vec4(col, glow * glow * vAlpha * 0.42);
        }
      `,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // ---- Lines ----
    const maxSegments = COUNT * 8;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    lGeo.setAttribute("color", new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));
    const lMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lGeo, lMat);
    scene.add(lines);

    // ---- Decorative wireframe icosahedron (knowledge core) ----
    const icoGeo = new THREE.IcosahedronGeometry(120, 1);
    const icoMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.08 });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(isMobile ? 0 : -260, 60, -200);
    scene.add(ico);

    const ico2 = new THREE.Mesh(new THREE.IcosahedronGeometry(70, 0), new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.1 }));
    ico2.position.set(isMobile ? 0 : 300, -120, -150);
    scene.add(ico2);

    // ---- Interaction ----
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let scrollY = 0;
    const onMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const colorNear = new THREE.Color(0x60a5fa);
    const colorFar = new THREE.Color(0x1d4ed8);
    const tmp = new THREE.Color();

    let raf = 0;
    const clock = new THREE.Clock();
    let visible = true;
    const onVisibility = () => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      pMat.uniforms.uTime.value = t;

      const pos = pGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < COUNT; i++) {
        const ix = i * 3;
        pos[ix] += velocities[ix];
        pos[ix + 1] += velocities[ix + 1];
        pos[ix + 2] += velocities[ix + 2];
        if (Math.abs(pos[ix]) > SPREAD.x / 2) velocities[ix] *= -1;
        if (Math.abs(pos[ix + 1]) > SPREAD.y / 2) velocities[ix + 1] *= -1;
        if (Math.abs(pos[ix + 2]) > SPREAD.z / 2) velocities[ix + 2] *= -1;
      }
      pGeo.attributes.position.needsUpdate = true;

      // connect near nodes
      let seg = 0;
      const lp = lGeo.attributes.position.array as Float32Array;
      const lc = lGeo.attributes.color.array as Float32Array;
      for (let i = 0; i < COUNT && seg < maxSegments; i++) {
        const ix = i * 3;
        for (let j = i + 1; j < COUNT && seg < maxSegments; j++) {
          const jx = j * 3;
          const dx = pos[ix] - pos[jx];
          const dy = pos[ix + 1] - pos[jx + 1];
          const dz = pos[ix + 2] - pos[jx + 2];
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < MAX_DIST * MAX_DIST) {
            const s = seg * 6;
            lp[s] = pos[ix];
            lp[s + 1] = pos[ix + 1];
            lp[s + 2] = pos[ix + 2];
            lp[s + 3] = pos[jx];
            lp[s + 4] = pos[jx + 1];
            lp[s + 5] = pos[jx + 2];
            const strength = 1 - Math.sqrt(d2) / MAX_DIST;
            tmp.copy(colorFar).lerp(colorNear, strength).multiplyScalar(strength * 0.9);
            lc[s] = tmp.r; lc[s + 1] = tmp.g; lc[s + 2] = tmp.b;
            lc[s + 3] = tmp.r; lc[s + 4] = tmp.g; lc[s + 5] = tmp.b;
            seg++;
          }
        }
      }
      lGeo.setDrawRange(0, seg * 2);
      lGeo.attributes.position.needsUpdate = true;
      lGeo.attributes.color.needsUpdate = true;

      // camera parallax + gentle rotation
      target.x += (mouse.x * 40 - target.x) * 0.03;
      target.y += (-mouse.y * 30 - target.y) * 0.03;
      camera.position.x = target.x;
      camera.position.y = target.y + Math.sin(t * 0.15) * 8 - scrollY * 0.03;
      camera.lookAt(0, -scrollY * 0.03, 0);

      points.rotation.y = t * 0.02;
      lines.rotation.y = t * 0.02;
      ico.rotation.x = t * 0.08;
      ico.rotation.y = t * 0.12;
      ico2.rotation.x = -t * 0.1;
      ico2.rotation.z = t * 0.07;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      pGeo.dispose();
      pMat.dispose();
      lGeo.dispose();
      lMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(ellipse at 20% 10%, rgba(37,99,235,0.22), transparent 55%), radial-gradient(ellipse at 80% 90%, rgba(14,165,233,0.16), transparent 55%), linear-gradient(180deg, #030b1f 0%, #061433 50%, #030b1f 100%)",
      }}
      aria-hidden
    />
  );
}

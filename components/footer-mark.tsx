"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

const LOGO_PATHS = {
  base: "M0 197.306H174.905V197.297C169.092 186.92 163.539 177.348 158.374 167.569L155.775 163.068H67.6474C88.3652 132.695 108.709 102.88 129.227 72.8106L134.5 65.0819C135.796 67.0898 136.694 68.388 137.506 69.7381C157.449 103.075 177.479 136.369 197.285 169.784C208.185 188.175 224.44 197.21 245.369 197.366C286.353 197.678 327.345 197.383 368.329 197.539C379.083 197.583 389.076 195.107 398.62 190.391C423.193 178.257 436.478 151.056 430.44 125.317C424.627 100.565 401.505 82.6506 374.444 82.4862C341.364 82.2785 308.291 82.4602 275.21 82.4862C273.958 82.4862 272.714 82.6333 270.9 82.7545C271.669 86.0518 272.118 89.029 273.051 91.8417C278.328 107.679 293.193 117.849 311.401 117.944C332.113 118.048 352.817 117.909 373.529 117.952C384.757 117.978 393.049 123.785 395.899 133.409C400.33 148.364 389.162 163.077 372.544 163.198C332.277 163.492 292.01 163.432 251.743 163.302C241.395 163.276 233.337 158.568 227.8 149.602C197.846 101.111 167.84 52.6454 137.843 4.18013C137.057 2.90792 136.141 1.72225 134.932 0C89.7934 65.9993 45.0781 131.384 0 197.306Z",
  arc: "M395.813 70.5866C395.321 67.3931 395.079 64.2256 394.336 61.1878C390.752 46.5877 379.351 37.5004 364.417 37.4658C335.102 37.3879 305.778 37.4312 276.463 37.4225C274.77 37.4225 273.077 37.4225 271.16 37.4225V1.72266C274.278 1.72266 277.119 1.72266 279.961 1.72266C308.274 1.73997 336.587 1.68804 364.9 1.78324C398.508 1.89575 427.02 27.2621 431.347 60.7811C431.753 63.8967 431.986 67.0383 432.349 70.5866H395.822H395.813Z",
  stem: "M210.508 60.7982H248.884V147.941C247.346 145.422 246.258 143.674 245.204 141.908C234.486 124.002 223.68 106.157 213.16 88.1378C211.588 85.4549 210.837 82.0191 210.621 78.8688C210.223 73.0184 210.508 67.116 210.508 60.7982Z",
  dot: "M248.919 0.571289V37.1799H210.897V0.571289H248.919Z",
};

function glowTexture(inner: string, outer: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.3, outer);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function whenIdle(run: () => void, quietMs = 200) {
  let startedAt = performance.now();
  let scrollY = window.scrollY;
  let timer = 0;
  let idleId = 0;
  let done = false;
  const onScroll = () => {
    if (Math.abs(window.scrollY - scrollY) < 2) return;
    scrollY = window.scrollY;
    startedAt = performance.now();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  const stop = () => {
    window.removeEventListener("scroll", onScroll);
    window.clearTimeout(timer);
    if (idleId) window.cancelIdleCallback?.(idleId);
  };
  const attempt = () => {
    const wait = quietMs - (performance.now() - startedAt);
    if (wait > 0) {
      timer = window.setTimeout(attempt, wait);
      return;
    }
    const finish = () => {
      if (performance.now() - startedAt < quietMs) {
        attempt();
        return;
      }
      done = true;
      stop();
      run();
    };
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(finish, { timeout: 150 });
    } else {
      timer = window.setTimeout(finish, 50);
    }
  };
  attempt();
  return () => {
    if (!done) stop();
  };
}

function buildWhenNear(host: HTMLElement, build: () => (() => void) | void, margin = "1800px") {
  let cleanup: (() => void) | void;
  let built = false;
  let cancelIdle: (() => void) | null = null;
  const start = () => {
    if (built) return;
    built = true;
    near.disconnect();
    close.disconnect();
    cancelIdle?.();
    cleanup = build();
  };
  const near = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !cancelIdle) cancelIdle = whenIdle(start);
    },
    { rootMargin: `${margin} 0px` },
  );
  const close = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) start();
  }, { rootMargin: "100px 0px" });
  near.observe(host);
  close.observe(host);
  const fallback = window.setTimeout(() => {
    if (!cancelIdle) cancelIdle = whenIdle(start);
  }, 1500);
  return () => {
    window.clearTimeout(fallback);
    near.disconnect();
    close.disconnect();
    cancelIdle?.();
    cleanup?.();
  };
}

export function FooterMark({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    return buildWhenNear(host, () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const compact = window.innerWidth < 768;
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: window.devicePixelRatio < 1.5,
          alpha: true,
        });
      } catch {
        return;
      }

      renderer.setPixelRatio(
        Math.min(
          window.devicePixelRatio,
          window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches ? 1.25 : 1.5,
        ),
      );
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.9;
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.add(new THREE.HemisphereLight("#d9d7ff", "#140f5c", 2.2));
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0.4, 11);

      const trash: Array<{ dispose: () => void }> = [];
      const keep = <T extends { dispose: () => void }>(item: T) => {
        trash.push(item);
        return item;
      };

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 433 198">
      <path id="base" d="${LOGO_PATHS.base}"/><path id="arc" d="${LOGO_PATHS.arc}"/>
      <path id="stem" d="${LOGO_PATHS.stem}"/><path id="dot" d="${LOGO_PATHS.dot}"/></svg>`;
      const parsed = new SVGLoader().parse(svg);
      const body = keep(
        new THREE.MeshStandardMaterial({
          color: "#2a24b3",
          metalness: 0.25,
          roughness: 0.3,
          emissive: "#0b076e",
          emissiveIntensity: 0.5,
        }),
      );
      const accent = keep(
        new THREE.MeshStandardMaterial({
          color: "#ff6a00",
          metalness: 0.15,
          roughness: 0.24,
          toneMapped: false,
          emissive: "#e05200",
          emissiveIntensity: 0.28,
        }),
      );
      const edge = keep(new THREE.LineBasicMaterial({ color: "#e4e2ff", transparent: true, opacity: 0.55 }));
      const mark = new THREE.Group();
      parsed.paths.forEach((path) => {
        const node = path.userData.node;
        const material = node instanceof Element && node.getAttribute("id") === "base" ? body : accent;
        path.toShapes().forEach((shape) => {
          const geometry = keep(
            new THREE.ExtrudeGeometry(shape, {
              depth: 34,
              bevelEnabled: true,
              bevelThickness: 4,
              bevelSize: 2.5,
              bevelSegments: 2,
              curveSegments: 12,
            }),
          );
          mark.add(new THREE.Mesh(geometry, material));
          mark.add(new THREE.LineSegments(keep(new THREE.EdgesGeometry(geometry, 28)), edge));
        });
      });
      mark.scale.set(0.012, -0.012, 0.012);
      mark.position.sub(new THREE.Box3().setFromObject(mark).getCenter(new THREE.Vector3()));
      const pivot = new THREE.Group();
      pivot.add(mark);
      scene.add(pivot);

      const key = new THREE.DirectionalLight("#ffffff", 1.1);
      key.position.set(3, 4, 6);
      scene.add(key);
      const ember = new THREE.PointLight("#ff7d00", 30, 20);
      ember.position.set(-4, -2, 3);
      scene.add(ember);
      const lilac = new THREE.PointLight("#7b77e8", 40, 20);
      lilac.position.set(4, 2, -3);
      scene.add(lilac);

      const ringCount = compact ? 1800 : 4200;
      const ringPos = new Float32Array(3 * ringCount);
      const ringColor = new Float32Array(3 * ringCount);
      const cool = new THREE.Color("#c9c6ff");
      const warm = new THREE.Color("#ff8a1f");
      for (let i = 0; i < ringCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 3.2 + 2.4 * Math.pow(Math.random(), 1.6);
        ringPos.set([Math.cos(angle) * radius, (Math.random() - 0.5) * 0.08, Math.sin(angle) * radius], 3 * i);
        const color = Math.random() < 0.18 ? warm : cool;
        ringColor.set([color.r, color.g, color.b], 3 * i);
      }
      const ringGeo = keep(new THREE.BufferGeometry());
      ringGeo.setAttribute("position", new THREE.BufferAttribute(ringPos, 3));
      ringGeo.setAttribute("color", new THREE.BufferAttribute(ringColor, 3));
      const spark = keep(glowTexture("rgba(255,255,255,1)", "rgba(255,255,255,0.35)"));
      const dust = new THREE.Points(
        ringGeo,
        keep(
          new THREE.PointsMaterial({
            size: 0.085,
            map: spark,
            vertexColors: true,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        ),
      );
      const dustGroup = new THREE.Group();
      dustGroup.rotation.set(1.22, 0, 0.18);
      dustGroup.add(dust);
      scene.add(dustGroup);

      const orbitMat = keep(new THREE.MeshBasicMaterial({ color: "#7b77e8", transparent: true, opacity: 0.5 }));
      const orbitGlow = keep(glowTexture("rgba(255,255,255,1)", "rgba(255,125,0,0.7)"));
      const orbits = [
        { r: 4.3, rot: [1.05, 0.35, 0], speed: 0.35 },
        { r: 3.6, rot: [1.6, -0.6, 0.4], speed: -0.5 },
      ].map(({ r, rot, speed }) => {
        const group = new THREE.Group();
        group.rotation.set(rot[0], rot[1], rot[2]);
        group.add(new THREE.Mesh(keep(new THREE.TorusGeometry(r, 0.007, 6, 180)), orbitMat));
        const node = new THREE.Sprite(
          keep(
            new THREE.SpriteMaterial({
              map: orbitGlow,
              transparent: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
            }),
          ),
        );
        node.scale.setScalar(0.45);
        group.add(node);
        scene.add(group);
        return { node, r, speed };
      });

      const bloom = (color: string, x: number, y: number, size: number) => {
        const sprite = new THREE.Sprite(
          keep(
            new THREE.SpriteMaterial({
              map: keep(glowTexture(color, color.replace(/[\d.]+\)$/, "0.12)"))),
              transparent: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
              opacity: 0.55,
            }),
          ),
        );
        sprite.position.set(x, y, -8);
        sprite.scale.setScalar(size);
        scene.add(sprite);
      };
      bloom("rgba(59,54,201,0.9)", -5, 1, 16);
      bloom("rgba(255,125,0,0.55)", 5, -2, 12);

      const starCount = compact ? 900 : 2200;
      const starPos = new Float32Array(3 * starCount);
      for (let i = 0; i < starCount; i++) {
        starPos.set([(Math.random() - 0.5) * 60, (Math.random() - 0.5) * 34, -6 - 30 * Math.random()], 3 * i);
      }
      const starGeo = keep(new THREE.BufferGeometry());
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      const stars = new THREE.Points(
        starGeo,
        keep(new THREE.PointsMaterial({ size: 0.09, map: spark, color: "#dcdaff", transparent: true, depthWrite: false })),
      );
      scene.add(stars);

      const resize = () => {
        const width = host.clientWidth;
        const height = host.clientHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
        scene.scale.setScalar(Math.min(1, camera.aspect / 1.5));
      };
      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      const pointer = { x: 0, y: 0 };
      const onPointer = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      let visible = false;
      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      }, { rootMargin: "150px" });
      visibility.observe(host);

      const draw = (time: number) => {
        const t = reduce ? 0 : time;
        pivot.rotation.y += (0.45 * pointer.x + 0.18 * Math.sin(0.3 * t) - pivot.rotation.y) * 0.05;
        pivot.rotation.x += (0.25 * pointer.y - pivot.rotation.x) * 0.05;
        pivot.position.y = 0.12 * Math.sin(0.8 * t);
        dust.rotation.y = 0.08 * t;
        orbits.forEach((orbit, index) => {
          const angle = t * orbit.speed + 2.4 * index;
          orbit.node.position.set(Math.cos(angle) * orbit.r, Math.sin(angle) * orbit.r, 0);
        });
        stars.rotation.z = 0.004 * t;
        renderer.render(scene, camera);
      };

      let frame = 0;
      let alive = true;
      const loop = (now: number) => {
        if (!alive) return;
        frame = requestAnimationFrame(loop);
        if (visible) draw(now / 1000);
      };

      renderer
        .compileAsync(scene, camera)
        .catch(() => {})
        .then(() => {
          if (!alive) return;
          draw(0);
          frame = requestAnimationFrame(loop);
        });

      return () => {
        alive = false;
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onPointer);
        resizeObserver.disconnect();
        visibility.disconnect();
        trash.forEach((item) => item.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    });
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}

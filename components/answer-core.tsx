"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

function glowTexture(inner: string, mid: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.35, mid);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function ringPoints(radius: number, segments = 160) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
  }
  return points;
}

export function AnswerCore({
  progress,
  className,
}: {
  progress: RefObject<number>;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    let started = false;

    const start = () => {
      if (started || disposed) return;
      started = true;
      cleanup = mountCore(host, progress);
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
      },
      { rootMargin: "1200px 0px" },
    );
    near.observe(host);
    const fallback = window.setTimeout(start, 1500);

    return () => {
      disposed = true;
      window.clearTimeout(fallback);
      near.disconnect();
      cleanup?.();
    };
  }, [progress]);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}

function mountCore(host: HTMLDivElement, progress: RefObject<number>) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: !coarse, alpha: true });
  } catch {
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.25 : 2));
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0, 8.6);

  const trash: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    trash.push(item);
    return item;
  };

  const group = new THREE.Group();
  group.position.x = 0.7;
  scene.add(group);

  const outerEdges = keep(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.55, 1)));
  const outer = new THREE.LineSegments(
    outerEdges,
    keep(new THREE.LineBasicMaterial({ color: "#c9c6ff", transparent: true, opacity: 0.55 })),
  );
  group.add(outer);

  const innerEdges = keep(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.82, 0)));
  const inner = new THREE.LineSegments(
    innerEdges,
    keep(new THREE.LineBasicMaterial({ color: "#ff8a1f", transparent: true, opacity: 0.9 })),
  );
  group.add(inner);

  const pointGeo = keep(new THREE.IcosahedronGeometry(1.55, 1));
  const pointMat = keep(
    new THREE.PointsMaterial({
      size: 0.11,
      map: keep(glowTexture("rgba(255,255,255,1)", "rgba(201,198,255,0.5)")),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  group.add(new THREE.Points(pointGeo, pointMat));

  const core = new THREE.Mesh(
    keep(new THREE.SphereGeometry(0.2, 32, 32)),
    keep(new THREE.MeshBasicMaterial({ color: "#ffb266" })),
  );
  group.add(core);

  const halo = new THREE.Sprite(
    keep(
      new THREE.SpriteMaterial({
        map: keep(glowTexture("rgba(255,160,70,1)", "rgba(255,125,0,0.35)")),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    ),
  );
  group.add(halo);

  const orbitMat = keep(new THREE.LineBasicMaterial({ color: "#7b77e8", transparent: true, opacity: 0.45 }));
  const nodeMap = keep(glowTexture("rgba(255,255,255,1)", "rgba(255,125,0,0.6)"));
  const orbits = (
    [
      [2.05, 1.2, 0.3, 0.55],
      [2.35, -0.9, 0.7, -0.4],
      [1.85, 0.2, -1.1, 0.7],
    ] as const
  ).map(([radius, rx, ry, speed]) => {
    const orbit = new THREE.Group();
    orbit.rotation.set(rx, ry, 0);
    const geometry = keep(new THREE.BufferGeometry().setFromPoints(ringPoints(radius)));
    orbit.add(new THREE.LineLoop(geometry, orbitMat));
    const node = new THREE.Sprite(
      keep(
        new THREE.SpriteMaterial({
          map: nodeMap,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
    );
    node.scale.setScalar(0.28);
    orbit.add(node);
    group.add(orbit);
    return { group: orbit, node, radius, speed };
  });

  const barGeo = keep(new THREE.PlaneGeometry(1.25, 0.12));
  const bars = Array.from({ length: 10 }, (_, index) => {
    const material = keep(
      new THREE.MeshBasicMaterial({
        color: index === 6 ? "#ff8a1f" : "#5b7cff",
        transparent: true,
        opacity: 0.95,
      }),
    );
    const mesh = new THREE.Mesh(barGeo, material);
    const home = new THREE.Vector3(-2.35, 1.62 - 0.36 * index, 0.2);
    mesh.position.copy(home);
    scene.add(mesh);
    const shadow = new THREE.Mesh(
      barGeo,
      keep(new THREE.MeshBasicMaterial({ color: "#c9c6ff", transparent: true, opacity: 0.25 })),
    );
    shadow.scale.set(0.8, 0.45, 1);
    shadow.position.set(-0.12, -0.11, 0);
    mesh.add(shadow);
    return { mesh, home, material };
  });

  const stars = new Float32Array(780);
  for (let i = 0; i < 260; i++) {
    stars.set([(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 7, -3 - 4 * Math.random()], 3 * i);
  }
  const starGeo = keep(new THREE.BufferGeometry());
  starGeo.setAttribute("position", new THREE.BufferAttribute(stars, 3));
  scene.add(
    new THREE.Points(
      starGeo,
      keep(new THREE.PointsMaterial({ color: "#8f8bff", size: 0.03, transparent: true, opacity: 0.6, depthWrite: false })),
    ),
  );

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    scene.scale.setScalar(Math.min(1, camera.aspect / 1.15));
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(host);

  const pointer = { x: 0, y: 0 };
  const onPointer = (event: PointerEvent) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  let visible = false;
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }, { rootMargin: "100px" });
  visibility.observe(host);

  let smoothed = 0;
  const target = new THREE.Vector3();
  const startedAt = performance.now();
  let frame = 0;

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (!visible) return;
    const time = reduce ? 0 : (now - startedAt) / 1000;
    smoothed += ((progress.current ?? 0) - smoothed) * 0.1;
    outer.rotation.set(0.12 * time, 0.18 * time, 0);
    inner.rotation.set(-(0.3 * time), -(0.22 * time), 0.1 * time);
    group.rotation.x += (0.25 * pointer.y - group.rotation.x) * 0.05;
    group.rotation.y += (0.35 * pointer.x - group.rotation.y) * 0.05;
    orbits.forEach((orbit, index) => {
      const angle = time * orbit.speed + 2 * index;
      orbit.node.position.set(Math.cos(angle) * orbit.radius, Math.sin(angle) * orbit.radius, 0);
    });
    bars.forEach((bar, index) => {
      const raw = Math.min(1, Math.max(0, (smoothed - 0.07 * index) / 0.28));
      const eased = raw * raw * (3 - 2 * raw);
      target.copy(group.position);
      bar.mesh.position.lerpVectors(bar.home, target, eased);
      bar.mesh.position.y += 0.5 * Math.sin(eased * Math.PI);
      bar.mesh.scale.setScalar(1 - 0.85 * eased);
      bar.mesh.rotation.z = -(1.2 * eased);
      bar.material.opacity = 0.95 * (1 - Math.min(1, Math.max(0, (eased - 0.8) / 0.2)));
      bar.mesh.visible = eased < 0.999;
    });
    const amount = Math.min(1, Math.max(0, smoothed));
    const pulse = reduce ? 1 : 1 + 0.04 * Math.sin(3 * time);
    core.scale.setScalar((0.8 + 1.1 * amount) * pulse);
    halo.scale.setScalar((1.2 + 3.2 * amount) * pulse);
    halo.material.opacity = 0.35 + 0.65 * amount;
    renderer.render(scene, camera);
  };

  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onPointer);
    observer.disconnect();
    visibility.disconnect();
    trash.forEach((item) => item.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}

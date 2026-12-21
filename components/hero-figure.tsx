"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const vertexShader = `
uniform sampler2D uDepth;
uniform float uDepthAmt;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  p.z += texture2D(uDepth, uv).r * uDepthAmt;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

const fragmentShader = `
precision highp float;
uniform sampler2D uMap;
uniform sampler2D uMatte;
uniform sampler2D uDepth;
uniform float uTime;
uniform float uPower;
uniform vec2 uLight;
varying vec2 vUv;

float lumaAt(vec2 uv) {
  return dot(texture2D(uMap, uv).rgb, vec3(0.3, 0.55, 0.15));
}

void main() {
  vec3 col = texture2D(uMap, vUv).rgb;
  float lum = dot(col, vec3(0.3, 0.55, 0.15));
  float solid = texture2D(uMatte, vUv).r;
  float visor = smoothstep(0.66, 0.92, lum) * smoothstep(0.44, 0.52, vUv.y);
  if (solid < 0.03 && visor < 0.02) discard;

  vec2 px = vec2(0.004, 0.004);
  float gx = lumaAt(vUv + vec2(px.x, 0.0)) - lumaAt(vUv - vec2(px.x, 0.0));
  float gy = lumaAt(vUv + vec2(0.0, px.y)) - lumaAt(vUv - vec2(0.0, px.y));
  float dx = texture2D(uDepth, vUv + vec2(px.x, 0.0)).r - texture2D(uDepth, vUv - vec2(px.x, 0.0)).r;
  float dy = texture2D(uDepth, vUv + vec2(0.0, px.y)).r - texture2D(uDepth, vUv - vec2(0.0, px.y)).r;
  vec3 nrm = normalize(vec3(-gx * 2.4 - dx * 2.0, -gy * 2.4 - dy * 2.0, 1.0));
  vec3 light = normalize(vec3(0.45 + uLight.x * 0.7, 0.55 + uLight.y * 0.5, 0.8));
  float spec = pow(max(dot(nrm, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 28.0);
  float wrap = max(dot(nrm, light), 0.0);
  float onFigure = solid * (1.0 - visor);
  col += vec3(1.0, 0.7, 0.48) * spec * 0.32 * onFigure;
  col *= 1.0 + (wrap - 0.6) * 0.2 * onFigure;

  float breath = 0.94 + 0.06 * sin(uTime * 1.8);
  col += visor * vec3(1.0, 0.7, 0.35) * 0.16 * uPower * breath;
  float sweep = exp(-pow((vUv.x + (vUv.y - 0.7) * 0.4 - fract(uTime * 0.22) - 0.2) * 16.0, 2.0)) * visor;
  col += sweep * vec3(1.0, 0.95, 0.85) * 0.85 * uPower;

  float alpha = max(solid, visor);
  alpha *= smoothstep(0.0, 0.14, vUv.y);
  alpha *= 1.0 - smoothstep(0.92, 1.0, vUv.y);
  gl_FragColor = vec4(col, alpha);
}
`;

const emberVertex = `
uniform float uTime;
uniform float uScale;
attribute float aSeed;
varying float vLife;
void main() {
  vec3 p = position;
  float life = fract(uTime * (0.05 + aSeed * 0.07) + aSeed);
  p.y += life * 0.5;
  p.x += sin(uTime * 0.7 + aSeed * 30.0) * 0.03 * life;
  vLife = life;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = (2.6 + aSeed * 4.5) * uScale * (3.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const emberFragment = `
precision highp float;
varying float vLife;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float fade = smoothstep(0.0, 0.12, vLife) * (1.0 - smoothstep(0.6, 1.0, vLife));
  float core = 1.0 - smoothstep(0.0, 0.2, d);
  float halo = pow(1.0 - smoothstep(0.0, 0.5, d), 1.6);
  vec3 tint = mix(vec3(1.0, 0.86, 0.55), vec3(1.0, 0.42, 0.12), vLife);
  vec3 col = (tint * halo * 1.3 + vec3(1.0, 0.95, 0.85) * core) * fade;
  gl_FragColor = vec4(col, clamp(halo + core, 0.0, 1.0) * fade);
}
`;

function loadTexture(url: string) {
  return new Promise<THREE.Texture>((resolve, reject) => {
    new THREE.TextureLoader().load(url, resolve, undefined, reject);
  });
}

export function HeroFigure() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setFallback(true);
      return;
    }

    let disposed = false;
    host.querySelectorAll("canvas").forEach((node) => node.remove());
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.domElement.className = "hero-live";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
    camera.position.set(0, 0, 3);

    const uniforms = {
      uMap: { value: new THREE.Texture() },
      uDepth: { value: new THREE.Texture() },
      uMatte: { value: new THREE.Texture() },
      uDepthAmt: { value: reduce ? 0 : 0.06 },
      uTime: { value: 0 },
      uPower: { value: 1 },
      uLight: { value: new THREE.Vector2(0, 0) },
    };

    const geometry = new THREE.PlaneGeometry(0.9345, 1, 140, 160);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, material);

    const count = 56;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.28) * 0.38;
      positions[i * 3 + 1] = 0.08 + Math.random() * 0.28;
      positions[i * 3 + 2] = 0.07;
      seeds[i] = Math.random();
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    emberGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const emberMat = new THREE.ShaderMaterial({
      vertexShader: emberVertex,
      fragmentShader: emberFragment,
      uniforms: { uTime: uniforms.uTime, uScale: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    embers.renderOrder = 1;

    const group = new THREE.Group();
    group.add(mesh, embers);
    scene.add(group);

    const pointer = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer);

    const base = { x: 0, y: 0 };
    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      emberMat.uniforms.uScale.value = dpr;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const viewH =
        2 *
        camera.position.z *
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const viewW = viewH * camera.aspect;
      const wide = viewW > viewH * 0.9;
      const scale = wide
        ? Math.min(1.02 * viewH, (0.92 * viewW) / 0.9345)
        : Math.min(0.85 * viewH, (0.76 * viewW) / 0.9345);
      group.scale.setScalar(scale);
      base.x = wide ? viewW * 0.05 : 0;
      base.y = viewH * (wide ? 0.18 : 0.22);
      group.position.set(base.x, base.y, 0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (disposed) return;
      frame = requestAnimationFrame(tick);
      const t = (now - start) / 1000;
      smooth.x += (pointer.x - smooth.x) * 0.06;
      smooth.y += (pointer.y - smooth.y) * 0.06;
      if (!reduce) {
        uniforms.uTime.value = t;
        uniforms.uLight.value.set(smooth.x, smooth.y);
        group.position.set(
          base.x + smooth.x * 0.035,
          base.y + smooth.y * 0.02 + Math.sin(t * 0.6) * 0.008,
          0,
        );
      }
      renderer.render(scene, camera);
    };

    Promise.all([
      loadTexture("/img/home/hero-visor-v2.webp"),
      loadTexture("/img/home/hero-visor-v2-depth.webp"),
      loadTexture("/img/home/hero-visor-v2-matte.webp"),
    ])
      .then(([map, depth, matte]) => {
        if (disposed) return;
        map.colorSpace = THREE.SRGBColorSpace;
        map.minFilter = THREE.LinearMipmapLinearFilter;
        map.generateMipmaps = true;
        depth.minFilter = THREE.LinearFilter;
        matte.minFilter = THREE.LinearFilter;
        uniforms.uMap.value = map;
        uniforms.uDepth.value = depth;
        uniforms.uMatte.value = matte;
        renderer.domElement.dataset.live = "true";
        frame = requestAnimationFrame(tick);
      })
      .catch(() => {
        if (!disposed) setFallback(true);
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      material.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      uniforms.uMap.value.dispose();
      uniforms.uDepth.value.dispose();
      uniforms.uMatte.value.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={hostRef} className="hero-figure" aria-hidden="true">
      <div
        className={`hero-poster-layer ${fallback ? "hero-poster-fallback" : ""}`}>
        <img
          src="/img/home/hero-visor-v2-poster.webp"
          alt=""
          className="hero-poster"
        />
      </div>
    </div>
  );
}

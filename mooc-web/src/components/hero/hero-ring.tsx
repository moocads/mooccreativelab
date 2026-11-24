"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const MODEL_URL = "/models/golden-ratio-hollow-disk-2.glb";

function addGradient(material: THREE.MeshStandardMaterial, direction: THREE.Vector2, coverage: { value: number }) {
  const light = new THREE.Color(0xf0f2f7);
  const blue = new THREE.Color(0x2a3d97);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uGradientDirection = { value: direction };
    shader.uniforms.uGradientCoverage = coverage;
    shader.uniforms.uGradientLight = { value: light };
    shader.uniforms.uGradientBlue = { value: blue };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vGradientPosition;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGradientPosition = position;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform vec2 uGradientDirection;
        uniform float uGradientCoverage;
        uniform vec3 uGradientLight;
        uniform vec3 uGradientBlue;
        varying vec3 vGradientPosition;`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        vec2 ringDirection = normalize(vec2(vGradientPosition.x, vGradientPosition.y - 0.3));
        float directionAmount = dot(ringDirection, normalize(uGradientDirection));
        float angularDistance = acos(clamp(directionAmount, -1.0, 1.0));
        float coverageLimit = 3.14159265 * clamp(uGradientCoverage, 0.5, 0.8);
        float transitionLength = 1.15;
        float solidBlueLimit = max(0.08, coverageLimit - transitionLength);
        float blueAmount = 1.0 - smoothstep(solidBlueLimit, coverageLimit, angularDistance);
        diffuseColor.rgb = mix(uGradientLight, uGradientBlue, blueAmount);`,
      );
  };
  material.customProgramCacheKey = () => "mooc-long-blue-white-gradient-v2";
  material.needsUpdate = true;
}

export function HeroRing() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.08, 11.2);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-label", "Interactive ring with a moving indigo gradient");
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const studio = new RoomEnvironment();
    const environment = pmrem.fromScene(studio, 0.01);
    scene.environment = environment.texture;
    pmrem.dispose();

    const group = new THREE.Group();
    const rotation = { x: -0.08, y: -0.22 };
    group.rotation.set(rotation.x, rotation.y, -0.025);
    scene.add(group);

    const gradientDirection = new THREE.Vector2(0, -1);
    const gradientCoverage = { value: 0.65 };
    const gradient = { angle: -Math.PI / 2, fromAngle: -Math.PI / 2, toAngle: -Math.PI / 2, coverage: 0.65, fromCoverage: 0.65, toCoverage: 0.65, started: 0, duration: 12000 };
    const beginGradient = (now: number) => {
      let nextAngle = THREE.MathUtils.randFloatSpread(Math.PI * 2);
      let delta = Math.atan2(Math.sin(nextAngle - gradient.angle), Math.cos(nextAngle - gradient.angle));
      if (Math.abs(delta) < Math.PI / 3) nextAngle += delta >= 0 ? Math.PI / 2 : -Math.PI / 2;
      delta = Math.atan2(Math.sin(nextAngle - gradient.angle), Math.cos(nextAngle - gradient.angle));
      gradient.fromAngle = gradient.angle;
      gradient.toAngle = gradient.angle + delta;
      gradient.fromCoverage = gradient.coverage;
      gradient.toCoverage = THREE.MathUtils.randFloat(0.5, 0.8);
      gradient.started = now;
      gradient.duration = THREE.MathUtils.randFloat(10000, 16000);
    };

    let loadedModel: THREE.Object3D | undefined;
    let cancelled = false;
    new GLTFLoader().load(MODEL_URL, (gltf) => {
      if (cancelled) return;
      loadedModel = gltf.scene;
      loadedModel.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.frustumCulled = false;
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((candidate) => {
          if (!(candidate instanceof THREE.MeshStandardMaterial)) return;
          candidate.transparent = false;
          candidate.opacity = 1;
          candidate.depthWrite = true;
          candidate.envMapIntensity = 0.82;
          addGradient(candidate, gradientDirection, gradientCoverage);
        });
      });
      const bounds = new THREE.Box3().setFromObject(loadedModel);
      const center = bounds.getCenter(new THREE.Vector3());
      const size = bounds.getSize(new THREE.Vector3());
      const scale = 5.65 / Math.max(size.x, size.y);
      loadedModel.scale.setScalar(scale);
      loadedModel.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
      group.add(loadedModel);
    });

    scene.add(new THREE.HemisphereLight(0xffffff, 0x8c93ad, 0.72));
    const key = new THREE.DirectionalLight(0xfff3df, 2.35);
    key.position.set(-4.8, 6.5, 7.5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd6e4ff, 1.25);
    rim.position.set(5.4, 2.4, -3.8);
    scene.add(rim);
    const bounce = new THREE.PointLight(0xffa52e, 2.1, 12);
    bounce.position.set(1.6, -3.1, 3.6);
    scene.add(bounce);

    const pointer = { active: false, x: 0, y: 0, velocityX: 0, velocityY: 0 };
    const down = (event: PointerEvent) => {
      pointer.active = true;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
      mount.dataset.dragging = "true";
    };
    const move = (event: PointerEvent) => {
      if (!pointer.active) return;
      pointer.velocityX = (event.clientX - pointer.x) * 0.008;
      pointer.velocityY = (event.clientY - pointer.y) * 0.005;
      rotation.y += pointer.velocityX;
      rotation.x = THREE.MathUtils.clamp(rotation.x + pointer.velocityY, -0.72, 0.72);
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const up = (event: PointerEvent) => {
      pointer.active = false;
      if (renderer.domElement.hasPointerCapture(event.pointerId)) renderer.domElement.releasePointerCapture(event.pointerId);
      delete mount.dataset.dragging;
    };
    renderer.domElement.addEventListener("pointerdown", down);
    renderer.domElement.addEventListener("pointermove", move);
    renderer.domElement.addEventListener("pointerup", up);
    renderer.domElement.addEventListener("pointercancel", up);

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    let frame = 0;
    beginGradient(performance.now());
    const render = (now: number) => {
      if (!reduceMotion) {
        const progress = THREE.MathUtils.clamp((now - gradient.started) / gradient.duration, 0, 1);
        gradient.angle = THREE.MathUtils.lerp(gradient.fromAngle, gradient.toAngle, progress);
        gradient.coverage = THREE.MathUtils.lerp(gradient.fromCoverage, gradient.toCoverage, progress);
        gradientDirection.set(Math.cos(gradient.angle), Math.sin(gradient.angle));
        gradientCoverage.value = gradient.coverage;
        if (progress >= 1) beginGradient(now);
        if (!pointer.active) {
          rotation.y += 0.0024 + pointer.velocityX;
          rotation.x = THREE.MathUtils.clamp(rotation.x + pointer.velocityY, -0.72, 0.72);
          pointer.velocityX *= 0.93;
          pointer.velocityY *= 0.9;
        }
      }
      group.rotation.x = rotation.x;
      group.rotation.y = rotation.y;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", down);
      renderer.domElement.removeEventListener("pointermove", move);
      renderer.domElement.removeEventListener("pointerup", up);
      renderer.domElement.removeEventListener("pointercancel", up);
      group.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="hero-ring size-full cursor-grab touch-none select-none data-[dragging=true]:cursor-grabbing" />;
}

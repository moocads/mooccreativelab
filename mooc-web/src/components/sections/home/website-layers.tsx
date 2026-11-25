"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { cn } from "@/lib/utils";
import { drawLayer, TEXTURE_HEIGHT, TEXTURE_WIDTH, type LayerKey } from "./layer-textures";

export type WebsiteLayer = { key: LayerKey; label: string; copy: string };

type Props = { layers: WebsiteLayer[]; label: string; hint: string };

const PLANE_W = 3.2;
const PLANE_H = (PLANE_W * TEXTURE_HEIGHT) / TEXTURE_WIDTH;
const BASE_ROTATION = { x: 0.2, y: -0.55 };

/**
 * Hero object: a website taken apart into the layers Mooc looks after.
 * Hover/tap explodes the stack, drag rotates it, the legend highlights one layer.
 * prefers-reduced-motion: shown exploded and still (drag still works).
 */
export function WebsiteLayers({ layers, label, hint }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<number | null>(null);
  const pinnedRef = useRef(false);
  const [active, setActive] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    pinnedRef.current = pinned;
  }, [pinned]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let frame = 0;
    let visible = true;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 11);
    scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(3, 4, 6);
    scene.add(sun);

    const stack = new THREE.Group();
    stack.rotation.set(BASE_ROTATION.x, BASE_ROTATION.y, 0);
    scene.add(stack);

    const slabGeometry = new RoundedBoxGeometry(PLANE_W, PLANE_H, 0.06, 4, 0.12);
    const faceGeometry = new THREE.PlaneGeometry(PLANE_W - 0.02, PLANE_H - 0.02);
    const slabMaterial = new THREE.MeshStandardMaterial({ color: 0xf3f4f9, roughness: 0.55, metalness: 0.05 });
    const textures: THREE.Texture[] = [];
    const faceMaterials: THREE.Material[] = [];
    const faces: THREE.Mesh[] = [];
    const nodes: THREE.Group[] = [];

    const build = () => {
      layers.forEach((layer, index) => {
        const texture = new THREE.CanvasTexture(drawLayer(layer.key, index, layer.label));
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, alphaTest: 0.5 });
        const node = new THREE.Group();
        node.add(new THREE.Mesh(slabGeometry, slabMaterial));
        const face = new THREE.Mesh(faceGeometry, material);
        face.position.z = 0.035;
        face.userData.index = index;
        node.add(face);
        stack.add(node);
        textures.push(texture);
        faceMaterials.push(material);
        faces.push(face);
        nodes.push(node);
      });
    };
    // Wait for web fonts so the canvas labels use Unbounded / Ubuntu Sans.
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!disposed) build();
    });

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = width / height;
      // Keep the whole stack in frame on narrow screens.
      camera.position.z = width / height < 1 ? 13 : 11;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibility.observe(mount);

    // Interaction state
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hovering = false;
    let hoverIndex: number | null = null;
    let dragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    const rotationTarget = { ...BASE_ROTATION };

    const pick = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(faces, false)[0];
      return hit ? (hit.object.userData.index as number) : null;
    };

    const onDown = (event: PointerEvent) => {
      dragging = true;
      dragMoved = false;
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const onMove = (event: PointerEvent) => {
      if (dragging) {
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
        rotationTarget.y = THREE.MathUtils.clamp(rotationTarget.y + dx * 0.006, -1.2, 0.5);
        rotationTarget.x = THREE.MathUtils.clamp(rotationTarget.x + dy * 0.004, -0.2, 0.6);
        lastX = event.clientX;
        lastY = event.clientY;
      }
      if (event.pointerType === "mouse") {
        hovering = true;
        hoverIndex = pick(event);
      }
    };
    const onUp = (event: PointerEvent) => {
      if (dragging && !dragMoved) {
        // Tap / click toggles the exploded view (touch has no hover).
        const next = !pinnedRef.current;
        pinnedRef.current = next;
        setPinned(next);
        if (event.pointerType !== "mouse") hoverIndex = next ? pick(event) : null;
      }
      dragging = false;
    };
    const onLeave = () => {
      hovering = false;
      hoverIndex = null;
      dragging = false;
    };
    const el = renderer.domElement;
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("pointerleave", onLeave);

    let explode = reduceMotion ? 1 : 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible || nodes.length === 0) return;
      const t = clock.getElapsedTime();
      const highlighted = activeRef.current ?? hoverIndex;
      const target = reduceMotion || hovering || pinnedRef.current || activeRef.current !== null ? 1 : 0;
      explode = THREE.MathUtils.lerp(explode, target, 0.08);

      const spread = THREE.MathUtils.lerp(0.22, 1, explode);
      const count = nodes.length;
      nodes.forEach((node, index) => {
        const centered = index - (count - 1) / 2;
        const lift = highlighted === index ? 0.45 : 0;
        node.position.x = THREE.MathUtils.lerp(node.position.x, centered * 0.32 * spread, 0.12);
        node.position.y = THREE.MathUtils.lerp(node.position.y, centered * 0.16 * spread + lift * 0.35, 0.12);
        node.position.z = THREE.MathUtils.lerp(node.position.z, -centered * 1.05 * spread + lift, 0.12);
        const dim = highlighted !== null && highlighted !== index ? 0.55 : 1;
        const material = faceMaterials[index] as THREE.MeshBasicMaterial;
        material.color.setScalar(THREE.MathUtils.lerp(material.color.r, dim, 0.12));
      });

      const idle = reduceMotion || dragging ? 0 : Math.sin(t * 0.6) * 0.06;
      stack.rotation.y = THREE.MathUtils.lerp(stack.rotation.y, rotationTarget.y + idle, 0.08);
      stack.rotation.x = THREE.MathUtils.lerp(stack.rotation.x, rotationTarget.x, 0.08);
      stack.position.y = reduceMotion ? 0 : Math.sin(t * 0.9) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointerleave", onLeave);
      textures.forEach((texture) => texture.dispose());
      faceMaterials.forEach((material) => material.dispose());
      slabMaterial.dispose();
      slabGeometry.dispose();
      faceGeometry.dispose();
      renderer.dispose();
      el.remove();
    };
  }, [layers]);

  return (
    <div className="w-full">
      <div
        ref={mountRef}
        role="img"
        aria-label={label}
        className="relative mx-auto aspect-[5/4] w-full max-w-xl cursor-grab select-none active:cursor-grabbing"
      />
      <p className="mt-2 text-center text-sm text-brand-text">{hint}</p>
      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {layers.map((layer, index) => (
          <li key={layer.key}>
            <button
              type="button"
              aria-pressed={active === index}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((current) => (current === index ? null : index))}
              className={cn(
                "flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                active === index ? "border-brand-blue bg-white" : "border-brand-blue/15 bg-white/60 hover:bg-white",
              )}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-blue font-display text-sm font-bold text-white">{index + 1}</span>
              <span>
                <span className="block font-bold text-brand-blue">{layer.label}</span>
                <span className="block text-sm text-brand-text">{layer.copy}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

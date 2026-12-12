import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function makeWorldTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d")!;
  const ocean = context.createLinearGradient(0, 0, 1024, 512);
  ocean.addColorStop(0, "#65d9ec"); ocean.addColorStop(.52, "#319bc9"); ocean.addColorStop(1, "#1761a0");
  context.fillStyle = ocean; context.fillRect(0, 0, 1024, 512);

  // Original fictional continents: hand-drawn bezier silhouettes, not real geography.
  const continents = [
    new Path2D("M84 120 Q104 84 158 91 L190 70 243 82 263 113 305 116 328 143 310 166 272 174 259 201 235 205 224 244 191 250 176 225 145 220 132 190 100 179 77 150Z"),
    new Path2D("M356 242 Q380 214 423 226 L449 206 489 219 510 204 553 220 564 247 593 258 577 286 545 289 536 324 507 336 493 369 462 382 444 357 414 353 394 325 410 293 383 277Z"),
    new Path2D("M677 106 Q706 88 741 100 L762 91 795 111 786 135 754 143 728 132 702 146 680 134Z"),
    new Path2D("M233 330 Q259 313 283 329 L294 351 279 373 252 376 232 359Z"),
    new Path2D("M811 301 Q844 281 878 298 L900 324 887 350 852 354 824 337Z"),
  ];
  context.save();
  context.translate(512, 256); context.scale(.79, .79); context.translate(-512, -256);
  continents.forEach((shape, index) => {
    context.save();
    context.shadowColor = "#d7ffad"; context.shadowBlur = 5;
    context.fillStyle = index < 2 ? "#8ed779" : "#a4df77"; context.fill(shape);
    context.restore();
    context.strokeStyle = "#c6ed98"; context.lineWidth = 2.5; context.stroke(shape);
  });
  context.restore();
  context.strokeStyle = "#d5f7ff"; context.globalAlpha = .11; context.lineWidth = 1.4;
  for (let y = 70; y <= 442; y += 74) {
    context.beginPath(); context.ellipse(512, 256, 480, Math.abs(y - 256) * .42 + 12, 0, 0, Math.PI * 2); context.stroke();
  }
  context.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

interface Props { className?: string }

/** A small, self-contained Three.js planet with a fictional texture and pointer/keyboard rotation. */
export function InteractivePlanet({ className = "" }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
    camera.position.z = 6.3;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    element.appendChild(renderer.domElement);

    const planet = new THREE.Group();
    scene.add(planet);
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(2, 72, 56),
      new THREE.MeshStandardMaterial({ map: makeWorldTexture(), roughness: .82, metalness: .02 }),
    );
    planet.add(sphere);
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.055, 64, 48),
      new THREE.MeshBasicMaterial({ color: 0x9cecff, transparent: true, opacity: .10, side: THREE.BackSide }),
    );
    planet.add(atmosphere);
    // A glowing destination marker lives on the invented eastern continent.
    const worldTexture = (sphere.material as THREE.MeshStandardMaterial).map;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(.075, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd44f }),
    );
    marker.position.set(.98, .72, 1.58).normalize().multiplyScalar(2.035);
    planet.add(marker);
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(.15, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xffdc78, transparent: true, opacity: .28 }),
    );
    halo.position.copy(marker.position);
    planet.add(halo);

    scene.add(new THREE.AmbientLight(0xaddfff, 1.25));
    const sun = new THREE.DirectionalLight(0xfff2d2, 3.2);
    sun.position.set(-3, 4, 5); scene.add(sun);
    const rim = new THREE.PointLight(0x3c9cff, 2.2, 20);
    rim.position.set(3, -1, -3); scene.add(rim);

    let width = 0, height = 0, animation = 0;
    let dragging = false, previousX = 0, previousY = 0, velocityX = 0, velocityY = 0;
    let lastInteraction = performance.now();
    const resize = () => {
      const box = element.getBoundingClientRect();
      width = Math.max(1, box.width); height = Math.max(1, box.height);
      renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize); observer.observe(element); resize();
    const down = (event: PointerEvent) => {
      dragging = true; previousX = event.clientX; previousY = event.clientY;
      velocityX = velocityY = 0; lastInteraction = performance.now();
      element.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - previousX, dy = event.clientY - previousY;
      previousX = event.clientX; previousY = event.clientY;
      velocityY = dx * .006; velocityX = dy * .006;
      planet.rotation.y += velocityY; planet.rotation.x = THREE.MathUtils.clamp(planet.rotation.x + velocityX, -.75, .75);
      lastInteraction = performance.now();
    };
    const up = () => { dragging = false; };
    const keydown = (event: KeyboardEvent) => {
      const amount = event.shiftKey ? .24 : .12;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault(); planet.rotation.y += event.key === "ArrowLeft" ? amount : -amount;
      } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault(); planet.rotation.x = THREE.MathUtils.clamp(planet.rotation.x + (event.key === "ArrowUp" ? amount : -amount), -.75, .75);
      } else return;
      lastInteraction = performance.now();
    };
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    element.addEventListener("keydown", keydown);

    const render = (time: number) => {
      animation = requestAnimationFrame(render);
      if (!dragging) {
        planet.rotation.y += velocityY; planet.rotation.x = THREE.MathUtils.clamp(planet.rotation.x + velocityX, -.75, .75);
        velocityX *= .94; velocityY *= .94;
        if (!reducedMotion && Math.abs(velocityY) < .0004 && time - lastInteraction > 2200) planet.rotation.y += .0007;
      }
      if (!reducedMotion) {
        planet.position.y = Math.sin(time * .0007) * .045;
        halo.scale.setScalar(1 + .08 * Math.sin(time * .004));
      }
      renderer.render(scene, camera);
    };
    animation = requestAnimationFrame(render);
    setReady(true);

    return () => {
      cancelAnimationFrame(animation); observer.disconnect();
      element.removeEventListener("pointerdown", down); element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up); element.removeEventListener("pointercancel", up); element.removeEventListener("keydown", keydown);
      sphere.geometry.dispose(); worldTexture?.dispose(); (sphere.material as THREE.Material).dispose();
      atmosphere.geometry.dispose(); (atmosphere.material as THREE.Material).dispose();
      marker.geometry.dispose(); (marker.material as THREE.Material).dispose();
      halo.geometry.dispose(); (halo.material as THREE.Material).dispose();
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={host} className={`interactive-planet ${ready ? "is-ready" : ""} ${className}`} role="img" aria-label="كوكب خيالي تفاعلي؛ اسحب لتدويره أو استخدم أسهم لوحة المفاتيح" tabIndex={0}>
      <div className="planet-css-fallback" aria-hidden="true"><span /><i /><b /></div>
    </div>
  );
}

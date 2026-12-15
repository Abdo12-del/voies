import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function makeWorldTexture() {
  // This custom fictional archipelago uses the same illustrated linework and palette as the city map.
  const texture = new THREE.TextureLoader().load("/world/fantasy-world-texture.png");
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

interface PlanetLocation { id: string; globePoint: readonly [number, number, number] }
interface Props { className?: string; locations: readonly PlanetLocation[]; zoomLevel: number; onZoomLevelChange: (level: number) => void; onSelect?: (id: string, screenX: number, screenY: number) => void }

/** A self-contained Three.js planet; each mapped point can be selected to fly into its map. */
export function InteractivePlanet({ className = "", locations, zoomLevel, onZoomLevelChange, onSelect }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelect);
  const onZoomRef = useRef(onZoomLevelChange);
  const zoomLevelRef = useRef(zoomLevel);
  const [ready, setReady] = useState(false);
  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);
  useEffect(() => { onZoomRef.current = onZoomLevelChange; }, [onZoomLevelChange]);
  useEffect(() => { zoomLevelRef.current = zoomLevel; }, [zoomLevel]);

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
    // Leave clear breathing room: the sphere was wider than the camera frustum and got clipped vertically.
    camera.position.z = 8.4;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    element.appendChild(renderer.domElement);

    const planet = new THREE.Group();
    // Face the illustrated main city toward the visitor and keep its location marker in view.
    planet.rotation.y = -Math.PI / 2;
    planet.rotation.x = -0.12;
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
    const worldTexture = (sphere.material as THREE.MeshStandardMaterial).map;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A separate clickable golden point maps each available journey to its place on a continent.
    const markers = new THREE.Group();
    const halos: THREE.Mesh[] = [];
    const markerMeshes: THREE.Mesh[] = [];
    for (const location of locations) {
      const point = new THREE.Vector3(...location.globePoint).normalize().multiplyScalar(2.035);
      const marker = new THREE.Mesh(new THREE.SphereGeometry(.075, 20, 16), new THREE.MeshBasicMaterial({ color: 0xffd44f }));
      marker.position.copy(point); marker.userData.destinationId = location.id;
      markers.add(marker); markerMeshes.push(marker);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(.15, 20, 16), new THREE.MeshBasicMaterial({ color: 0xffdc78, transparent: true, opacity: .28 }));
      halo.position.copy(point); halo.userData.destinationId = location.id;
      markers.add(halo); halos.push(halo);
    }
    planet.add(markers);

    scene.add(new THREE.AmbientLight(0xaddfff, 1.25));
    const sun = new THREE.DirectionalLight(0xfff2d2, 3.2);
    sun.position.set(-3, 4, 5); scene.add(sun);
    const rim = new THREE.PointLight(0x3c9cff, 2.2, 20);
    rim.position.set(3, -1, -3); scene.add(rim);

    let width = 0, height = 0, animation = 0;
    let dragging = false, previousX = 0, previousY = 0, pointerDownX = 0, pointerDownY = 0, velocityX = 0, velocityY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const resize = () => {
      const box = element.getBoundingClientRect();
      width = Math.max(1, box.width); height = Math.max(1, box.height);
      renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize); observer.observe(element); resize();
    const down = (event: PointerEvent) => {
      dragging = true; previousX = pointerDownX = event.clientX; previousY = pointerDownY = event.clientY;
      velocityX = velocityY = 0;
      element.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - previousX, dy = event.clientY - previousY;
      previousX = event.clientX; previousY = event.clientY;
      velocityY = dx * .006; velocityX = dy * .006;
      planet.rotation.y += velocityY; planet.rotation.x = THREE.MathUtils.clamp(planet.rotation.x + velocityX, -.75, .75);
    };
    const up = (event: PointerEvent) => {
      if (Math.hypot(event.clientX - pointerDownX, event.clientY - pointerDownY) < 7 && onSelectRef.current) {
        const bounds = renderer.domElement.getBoundingClientRect();
        pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
        raycaster.setFromCamera(pointer, camera);
        const selectedPoint = raycaster.intersectObjects(markers.children, false).find((hit) => typeof hit.object.userData.destinationId === "string");
        if (selectedPoint) onSelectRef.current(selectedPoint.object.userData.destinationId as string, event.clientX, event.clientY);
      }
      dragging = false;
    };
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const current = zoomLevelRef.current;
      const next = THREE.MathUtils.clamp(current + (event.deltaY < 0 ? 1 : -1), 0, 5);
      if (next !== current) { zoomLevelRef.current = next; onZoomRef.current(next); }
    };
    const keydown = (event: KeyboardEvent) => {
      const amount = event.shiftKey ? .24 : .12;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault(); planet.rotation.y += event.key === "ArrowLeft" ? amount : -amount;
      } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault(); planet.rotation.x = THREE.MathUtils.clamp(planet.rotation.x + (event.key === "ArrowUp" ? amount : -amount), -.75, .75);
      } else return;
    };
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    element.addEventListener("wheel", wheel, { passive: false });
    element.addEventListener("keydown", keydown);

    let previousFrameTime = 0;
    const render = (time: number) => {
      animation = requestAnimationFrame(render);
      const frameScale = previousFrameTime ? Math.min((time - previousFrameTime) / 16.67, 2) : 1;
      previousFrameTime = time;
      if (!dragging) {
        const idleTurn = !reducedMotion && Math.abs(velocityY) < .0008 ? .00022 * frameScale : 0;
        planet.rotation.y += (velocityY + idleTurn) * frameScale; planet.rotation.x = THREE.MathUtils.clamp(planet.rotation.x + velocityX * frameScale, -.75, .75);
        velocityX *= Math.pow(.94, frameScale); velocityY *= Math.pow(.94, frameScale);
      }
      if (!reducedMotion) {
        planet.position.y = Math.sin(time * .0007) * .045;
        halos.forEach((halo, index) => halo.scale.setScalar(1 + .08 * Math.sin(time * .004 + index)));
      }
      renderer.render(scene, camera);
    };
    animation = requestAnimationFrame(render);
    setReady(true);

    return () => {
      cancelAnimationFrame(animation); observer.disconnect();
      element.removeEventListener("pointerdown", down); element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up); element.removeEventListener("pointercancel", up); element.removeEventListener("wheel", wheel); element.removeEventListener("keydown", keydown);
      sphere.geometry.dispose(); worldTexture?.dispose(); (sphere.material as THREE.Material).dispose();
      atmosphere.geometry.dispose(); (atmosphere.material as THREE.Material).dispose();
      markerMeshes.forEach((marker) => { marker.geometry.dispose(); (marker.material as THREE.Material).dispose(); });
      halos.forEach((halo) => { halo.geometry.dispose(); (halo.material as THREE.Material).dispose(); });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={host} className={`interactive-planet ${ready ? "is-ready" : ""} ${className}`} role="img" aria-label="كوكب خيالي تفاعلي؛ اسحب لتدويره أو استخدم أسهم لوحة المفاتيح" tabIndex={0}>
      <div className="planet-css-fallback" aria-hidden="true"><span /><i /><b /></div>
    </div>
  );
}

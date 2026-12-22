import { useEffect, useRef } from "react";
import { messages } from "./i18n";
import { canPressHid } from "./hid";
import type { HidAction, HidStatus } from "./hid";
import type { HidConfig } from "./hid-config";

type Props = {
  readonly status: HidStatus | undefined;
  readonly config: HidConfig | undefined;
  readonly busy: boolean;
  readonly onPress: (action: HidAction) => void;
  readonly onError: (error: unknown) => void;
};

export function HidMicrophone({ status, config, busy, onPress, onError }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const current = useRef({ status, config, busy, onPress, onError });
  current.current = { status, config, busy, onPress, onError };
  const update = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    const element = host.current!;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([import("three"), import("three/examples/jsm/controls/OrbitControls.js"), import("./hid-microphone-model")]).then(([T, { OrbitControls }, { createConferenceMicrophone, hitTestMicrophone, microphoneViewTarget, microphoneViewDirection, minimumMicrophoneDistance, initialMicrophoneDistance, microphoneButtonColor, updateMicrophoneLight }]) => {
      if (disposed) return;
      const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.outputColorSpace = T.SRGBColorSpace;
      element.append(renderer.domElement);
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(35, element.clientWidth / element.clientHeight, 0.1, 50);
      const initialDistance = initialMicrophoneDistance(camera.aspect);
      const target = microphoneViewTarget(initialDistance, camera.aspect);
      camera.position.copy(target).addScaledVector(new T.Vector3(...microphoneViewDirection).normalize(), initialDistance);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(target);
      controls.enablePan = false;
      controls.minDistance = minimumMicrophoneDistance(camera);
      controls.maxDistance = 11;
      controls.maxPolarAngle = Math.PI * 0.48;
      controls.update();
      scene.add(new T.HemisphereLight(0xddeaff, 0x373745, 3));
      const key = new T.DirectionalLight(0xffffff, 5);
      key.position.set(3, 7, 4);
      scene.add(key);
      const rim = new T.DirectionalLight(0x8cbcff, 3);
      rim.position.set(-4, 3, -4);
      scene.add(rim);
      const { group: model, buttons, led } = createConferenceMicrophone();
      scene.add(model);
      const textures: InstanceType<typeof T.CanvasTexture>[] = [];
      const icons: { action: HidAction; material: InstanceType<typeof T.MeshBasicMaterial>; map: InstanceType<typeof T.CanvasTexture>; mutedMap?: InstanceType<typeof T.CanvasTexture> }[] = [];
      for (const button of buttons) {
        const { action } = button;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 128;
        const ctx = canvas.getContext("2d")!;
        ctx.strokeStyle = "white";
        ctx.lineWidth = 9;
        ctx.lineCap = "round";
        if (action === "mute") {
          ctx.beginPath(); ctx.roundRect(48, 23, 32, 54, 16); ctx.stroke();
          ctx.beginPath(); ctx.arc(64, 60, 29, 0, Math.PI); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(64, 90); ctx.lineTo(64, 109); ctx.moveTo(45, 109); ctx.lineTo(83, 109); ctx.stroke();
        } else {
          ctx.translate(64, 64);
          if (action === "answer") ctx.rotate(-Math.PI / 4);
          ctx.beginPath(); ctx.arc(0, 23, 41, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
          ctx.lineWidth = 18;
          ctx.beginPath(); ctx.moveTo(-35, 0); ctx.lineTo(-35, 14); ctx.moveTo(35, 0); ctx.lineTo(35, 14); ctx.stroke();
        }
        const texture = new T.CanvasTexture(canvas);
        textures.push(texture);
        let mutedMap: InstanceType<typeof T.CanvasTexture> | undefined;
        if (action === "mute") {
          const mutedCanvas = document.createElement("canvas");
          mutedCanvas.width = mutedCanvas.height = 128;
          const mutedContext = mutedCanvas.getContext("2d")!;
          mutedContext.drawImage(canvas, 0, 0);
          mutedContext.strokeStyle = "white";
          mutedContext.lineWidth = 9;
          mutedContext.lineCap = "round";
          mutedContext.beginPath();
          mutedContext.moveTo(25, 20); mutedContext.lineTo(103, 112); mutedContext.stroke();
          mutedMap = new T.CanvasTexture(mutedCanvas);
          textures.push(mutedMap);
        }
        const material = new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, color: action === "reject" ? 0x994153 : 0x2e9f64 });
        const icon = new T.Mesh(new T.PlaneGeometry(0.29, 0.29), material);
        icon.position.z = 0.006;
        icon.userData.hidAction = action;
        button.mesh.add(icon);
        icons.push({ action, material, map: texture, mutedMap });
      }
      const waves = Array.from({ length: 3 }, () => {
        const wave = new T.Mesh(new T.TorusGeometry(2, 0.012, 6, 80), new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0 }));
        wave.rotation.x = Math.PI / 2;
        wave.position.y = 0.018;
        scene.add(wave);
        return wave;
      });
      let frame: number | undefined;
      const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
      const draw = () => {
        const { status: state, config: activeConfig } = current.current;
        const ringing = !!state?.ring && !state.offHook;
        const blink = updateMicrophoneLight(led, state, performance.now(), reduceMotion.matches);
        for (const button of buttons) {
          const icon = icons.find(icon => icon.action === button.action)!;
          icon.material.color.setHex(microphoneButtonColor(button.action, state, activeConfig));
          icon.material.map = button.action === "mute" && state?.mute ? icon.mutedMap! : icon.map;
          icon.material.opacity = button.action === "mute" || !ringing ? 1 : blink;
        }
        for (const [i, wave] of waves.entries()) {
          const phase = (performance.now() / 1600 + i / 3) % 1;
          wave.visible = ringing;
          wave.scale.setScalar(reduceMotion.matches ? 1 + i * 0.18 : 1 + phase * 0.65);
          wave.material.opacity = reduceMotion.matches ? 0.25 : (1 - phase) * 0.5;
        }
        renderer.render(scene, camera);
      };
      const animate = () => {
        frame = undefined;
        draw();
        if (current.current.status?.ring && !current.current.status.offHook && !reduceMotion.matches) frame = requestAnimationFrame(animate);
      };
      update.current = () => {
        if (frame !== undefined) cancelAnimationFrame(frame);
        animate();
      };
      const frameCamera = () => {
        const distance = camera.position.distanceTo(controls.target);
        const nextTarget = microphoneViewTarget(distance, camera.aspect);
        camera.position.add(nextTarget.clone().sub(controls.target));
        controls.target.copy(nextTarget);
        camera.lookAt(nextTarget);
        draw();
      };
      const resize = new ResizeObserver(() => {
        const { width, height } = element.getBoundingClientRect();
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        controls.minDistance = minimumMicrophoneDistance(camera);
        controls.maxDistance = Math.max(11, controls.minDistance * 2);
        const offset = camera.position.clone().sub(controls.target);
        if (offset.length() < controls.minDistance) {
          camera.position.copy(controls.target).add(offset.setLength(controls.minDistance));
          controls.update();
        }
        frameCamera();
      });
      resize.observe(element);
      controls.addEventListener("change", frameCamera);
      const pointer = new T.Vector2();
      let down: { id: number; x: number; y: number; dragged: boolean } | undefined;
      const pick = (event: PointerEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
        return hitTestMicrophone(model, camera, pointer);
      };
      const pointerDown = (event: PointerEvent) => {
        if (event.isPrimary && event.button === 0) down = { id: event.pointerId, x: event.clientX, y: event.clientY, dragged: false };
      };
      const pointerMove = (event: PointerEvent) => {
        if (down) {
          if (Math.hypot(event.clientX - down.x, event.clientY - down.y) > 5) down.dragged = true;
          return;
        }
        const action = pick(event);
        renderer.domElement.style.cursor = action && !current.current.busy && canPressHid(current.current.status, action, current.current.config) ? "pointer" : "grab";
      };
      const pointerUp = (event: PointerEvent) => {
        const press = down;
        if (press?.id !== event.pointerId) return;
        down = undefined;
        if (press.dragged || Math.hypot(event.clientX - press.x, event.clientY - press.y) > 5 || current.current.busy) return;
        const action = pick(event);
        if (action && canPressHid(current.current.status, action, current.current.config)) current.current.onPress(action);
      };
      const pointerCancel = () => { down = undefined; };
      renderer.domElement.addEventListener("pointerdown", pointerDown);
      renderer.domElement.addEventListener("pointermove", pointerMove);
      renderer.domElement.addEventListener("pointerup", pointerUp);
      renderer.domElement.addEventListener("pointercancel", pointerCancel);
      animate();
      cleanup = () => {
        update.current = undefined;
        if (frame !== undefined) cancelAnimationFrame(frame);
        resize.disconnect();
        controls.dispose();
        renderer.domElement.removeEventListener("pointerdown", pointerDown);
        renderer.domElement.removeEventListener("pointermove", pointerMove);
        renderer.domElement.removeEventListener("pointerup", pointerUp);
        renderer.domElement.removeEventListener("pointercancel", pointerCancel);
        scene.traverse(object => {
          if (object instanceof T.Mesh) {
            object.geometry.dispose();
            for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose();
          }
        });
        textures.forEach(texture => texture.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch(error => { if (!disposed) current.current.onError(error); });
    return () => { disposed = true; cleanup?.(); };
  }, []);

  useEffect(() => update.current?.(), [status, config]);
  return <div ref={host} role="img" aria-label={messages.hid.model} className="h-[250px] w-full touch-none cursor-grab active:cursor-grabbing" />;
}

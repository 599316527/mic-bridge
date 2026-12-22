import * as T from "three";
import type { HidAction, HidStatus } from "./hid";
import { hidConfigHasSemantic } from "./hid-config";
import type { HidConfig } from "./hid-config";

export function createConferenceMicrophone() {
  const group = new T.Group();
  const dark = new T.MeshStandardMaterial({ color: 0x202326, metalness: 0.45, roughness: 0.5 });
  const rubber = new T.MeshStandardMaterial({ color: 0x090b0d, roughness: 0.9 });
  const grille = new T.MeshStandardMaterial({ color: 0x393d3e, metalness: 0.65, roughness: 0.5 });
  const led = new T.MeshBasicMaterial({ color: 0x36d487, transparent: true, depthWrite: false });
  const outline = new T.Shape();
  outline.moveTo(-1.58, -1.4);
  outline.lineTo(1.58, -1.4); outline.quadraticCurveTo(1.65, -1.4, 1.65, -1.33);
  outline.lineTo(1.65, 1.33); outline.quadraticCurveTo(1.65, 1.4, 1.58, 1.4);
  outline.lineTo(-1.58, 1.4); outline.quadraticCurveTo(-1.65, 1.4, -1.65, 1.33);
  outline.lineTo(-1.65, -1.33); outline.quadraticCurveTo(-1.65, -1.4, -1.58, -1.4);
  const caseGeometry = new T.ExtrudeGeometry(outline, {
    depth: 0.32, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.025, bevelSegments: 3,
  });
  const positions = caseGeometry.attributes.position!;
  for (let i = 0; i < positions.count; i++) {
    const height = positions.getZ(i);
    positions.setZ(i, height + Math.max(0, Math.min(1, height / 0.32)) * positions.getY(i) * 0.045);
  }
  caseGeometry.computeVertexNormals();
  const caseMesh = new T.Mesh(caseGeometry, dark);
  caseMesh.rotation.x = -Math.PI / 2;
  caseMesh.position.y = 0.075;
  group.add(caseMesh);
  const base = new T.Mesh(new T.BoxGeometry(3.15, 0.045, 2.65), rubber);
  base.position.y = 0.035;
  group.add(base);
  const top = new T.Group();
  top.rotation.x = -Math.PI / 2 + Math.asin(0.045);
  top.position.y = 0.43;
  group.add(top);
  const grilleOutline = new T.Shape();
  grilleOutline.moveTo(-1.56, -1.3); grilleOutline.lineTo(-0.74, -1.3);
  grilleOutline.lineTo(1.56, 1.0); grilleOutline.lineTo(1.56, 1.3);
  grilleOutline.lineTo(-1.56, 1.3); grilleOutline.closePath();
  top.add(new T.Mesh(new T.ShapeGeometry(grilleOutline), rubber));

  // Raised mesh wires leave dark perforations across the grille's entire top surface.
  const wireGeometry = new T.PlaneGeometry(1, 0.012);
  for (let row = 0; row <= 52; row++) {
    const y = -1.3 + row * 0.05;
    const end = y < 1.0 ? y + 0.56 : 1.56;
    const wire = new T.Mesh(wireGeometry, grille);
    wire.scale.x = end + 1.56;
    wire.position.set((end - 1.56) / 2, y, 0.008);
    top.add(wire);
  }
  for (let column = 0; column <= 62; column++) {
    const x = -1.56 + column * 0.05;
    const start = x > -0.74 ? x - 0.56 : -1.3;
    const wire = new T.Mesh(wireGeometry, grille);
    wire.rotation.z = Math.PI / 2;
    wire.scale.x = 1.3 - start;
    wire.position.set(x, (1.3 + start) / 2, 0.009);
    top.add(wire);
  }
  const controlOutline = new T.Shape();
  controlOutline.moveTo(-0.7, -1.3); controlOutline.lineTo(1.56, -1.3);
  controlOutline.lineTo(1.56, 0.96); controlOutline.closePath();
  const control = new T.Mesh(new T.ShapeGeometry(controlOutline), dark);
  top.add(control);
  const strip = new T.Mesh(new T.PlaneGeometry(Math.hypot(2.3, 2.3), 0.03), led);
  strip.position.set(0.41, -0.15, 0.016);
  strip.rotation.z = Math.PI / 4;
  top.add(strip);
  const buttons = ([
    { action: "answer", x: 0.12, y: -0.92 },
    { action: "reject", x: 1.1, y: 0.06 },
    { action: "mute", x: 1.1, y: -0.92 },
  ] as const).map(({ action, x, y }) => {
    const material = new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    const mesh = new T.Mesh(new T.CircleGeometry(0.27, 32), material);
    mesh.position.set(x, y, 0.01);
    mesh.userData.hidAction = action;
    top.add(mesh);
    return { action, mesh, material };
  });
  return { group, buttons, led, controlPanel: control };
}

export function hitTestMicrophone(group: T.Group, camera: T.Camera, point: T.Vector2): HidAction | undefined {
  group.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  const raycaster = new T.Raycaster();
  raycaster.setFromCamera(point, camera);
  return raycaster.intersectObject(group, true)[0]?.object.userData.hidAction;
}

export const microphoneViewDirection = [0, 1, 0.03] as const;

export function initialMicrophoneDistance(aspect: number): number {
  return 4.4 * Math.max(1, (306 / 250) / aspect);
}

export function minimumMicrophoneDistance(camera: T.PerspectiveCamera): number {
  return 2.7 * Math.max(1, 1 / camera.aspect);
}

export function microphoneViewTarget(distance: number, aspect: number): T.Vector3 {
  const initial = initialMicrophoneDistance(aspect);
  const closest = 2.7 * Math.max(1, 1 / aspect);
  const zoom = T.MathUtils.clamp((initial - distance) / (initial - closest), 0, 1);
  return new T.Vector3(0.1, 0.4, 0.05).lerp(new T.Vector3(0.65, 0.4, 0.5), zoom);
}

export function microphoneButtonColor(action: HidAction, state: HidStatus | undefined, config?: HidConfig): number {
  const ringing = !!state?.ring && !state.offHook;
  const hasMute = !config || hidConfigHasSemantic(config, "mute");
  const hasHook = !config || hidConfigHasSemantic(config, "hook");
  const hasDrop = !config || hidConfigHasSemantic(config, "drop");
  const active = action === "mute"
    ? !!state?.ready && hasMute
    : action === "answer"
      ? (ringing || !!state?.offHook) && hasHook
      : !!state?.ready && (ringing || !!state?.offHook) && hasDrop;
  const tint = action === "reject" || (action === "mute" && state?.mute) ? 0xff4966 : 0x39e58a;
  return active ? tint : new T.Color(tint).multiplyScalar(action === "mute" ? 0.36 : 0.12).getHex();
}

export function updateMicrophoneLight(light: T.MeshBasicMaterial, state: HidStatus | undefined, time: number, reduceMotion: boolean): number {
  const ringing = !!state?.ring && !state.offHook;
  const color = !state ? 0x3f4856 : state.mute ? 0xf05262 : 0x36d487;
  light.color.setHex(ringing ? 0xffffff : color);
  const blink = ringing && !reduceMotion && Math.floor(time / 350) % 2 !== 0 ? 0 : 1;
  light.opacity = blink;
  return blink;
}

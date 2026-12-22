import { expect, test } from "bun:test";
import * as T from "three";
import { createConferenceMicrophone, hitTestMicrophone, microphoneViewTarget, microphoneViewDirection, minimumMicrophoneDistance, initialMicrophoneDistance, microphoneButtonColor, updateMicrophoneLight } from "./hid-microphone-model";

function camera() {
  const camera = new T.PerspectiveCamera(35, 306 / 250, 0.1, 50);
  const distance = initialMicrophoneDistance(camera.aspect);
  const target = microphoneViewTarget(distance, camera.aspect);
  camera.position.copy(target).addScaledVector(new T.Vector3(...microphoneViewDirection).normalize(), distance);
  camera.lookAt(target);
  camera.updateMatrixWorld(true);
  return camera;
}

test.each([0, 0.8, -0.7])("the model's three buttons can be picked after rotation by %s radians", rotation => {
  const model = createConferenceMicrophone();
  expect(model.buttons).toHaveLength(3);
  model.group.rotation.y = rotation;
  model.group.updateMatrixWorld(true);
  const view = camera();
  for (const button of model.buttons) {
    const point = button.mesh.getWorldPosition(new T.Vector3()).project(view);
    expect(Math.abs(point.x)).toBeLessThan(1);
    expect(Math.abs(point.y)).toBeLessThan(1);
    expect(hitTestMicrophone(model.group, view, new T.Vector2(point.x, point.y))).toBe(button.action);
  }
});

test("clicking the grille or outside the model does not press a button", () => {
  const { group } = createConferenceMicrophone();
  const view = camera();
  const point = new T.Vector3(-0.8, 0.43, -0.6).project(view);
  expect(hitTestMicrophone(group, view, new T.Vector2(point.x, point.y))).toBeUndefined();
  expect(hitTestMicrophone(group, view, new T.Vector2(-0.95, 0.95))).toBeUndefined();
});

test("button picking respects the case hiding buttons when viewed from below", () => {
  const { group, buttons } = createConferenceMicrophone();
  group.updateMatrixWorld(true);
  const view = camera();
  view.position.set(0, -4, 0);
  view.lookAt(0, 0.2, 0);
  view.updateMatrixWorld(true);
  for (const button of buttons) {
    const point = button.mesh.getWorldPosition(new T.Vector3()).project(view);
    expect(hitTestMicrophone(group, view, new T.Vector2(point.x, point.y))).toBeUndefined();
  }
});

test("the control panel and button layout form matching isosceles right triangles", () => {
  const model = createConferenceMicrophone();
  const positions = model.controlPanel.geometry.attributes.position!;
  const corners = Array.from({ length: positions.count }, (_, i) => new T.Vector3().fromBufferAttribute(positions, i));
  const edges = [corners[0]!.distanceTo(corners[1]!), corners[1]!.distanceTo(corners[2]!), corners[2]!.distanceTo(corners[0]!)].sort((a, b) => a - b);
  expect(edges[0]).toBeCloseTo(edges[1]!, 5);
  expect(edges[0]).toBeGreaterThan(2.2);
  const answer = model.buttons.find(button => button.action === "answer")!.mesh;
  const reject = model.buttons.find(button => button.action === "reject")!.mesh;
  const mute = model.buttons.find(button => button.action === "mute")!.mesh;
  expect(answer.position.y).toBe(mute.position.y);
  expect(reject.position.x).toBe(mute.position.x);
  expect(mute.position.x - answer.position.x).toBeCloseTo(reject.position.y - mute.position.y, 5);
  for (const button of model.buttons) {
    button.mesh.geometry.computeBoundingSphere();
    expect(button.mesh.geometry.boundingSphere!.radius).toBeGreaterThan(0.25);
  }
});

test("call buttons keep their colors at rest and brighten during ring or active call", () => {
  const model = createConferenceMicrophone();
  const state = { ready: true, ring: false, offHook: false, mute: false, absoluteMute: false, leds: 0, reportId: 3, vid: 0x303a, pid: 0x4001 };
  const answer = model.buttons.find(button => button.action === "answer")!;
  const reject = model.buttons.find(button => button.action === "reject")!;
  const idleGreen = new T.Color(microphoneButtonColor(answer.action, state));
  const idleRed = new T.Color(microphoneButtonColor(reject.action, state));
  expect(idleGreen.g).toBeGreaterThan(idleGreen.r);
  expect(idleRed.r).toBeGreaterThan(idleRed.g);
  const ringingGreen = new T.Color(microphoneButtonColor(answer.action, { ...state, ring: true }));
  expect(ringingGreen.g).toBeGreaterThan(idleGreen.g);
  expect(new T.Color(microphoneButtonColor(reject.action, { ...state, ring: true })).r).toBeGreaterThan(idleRed.r);
  expect(new T.Color(microphoneButtonColor(answer.action, { ...state, offHook: true })).g).toBeGreaterThan(idleGreen.g);
  // Red Drop button is also bright/active during an active call (Off-Hook).
  expect(new T.Color(microphoneButtonColor(reject.action, { ...state, offHook: true })).r).toBeGreaterThan(idleRed.r);
  const mute = model.buttons.find(button => button.action === "mute")!;
  const muted = new T.Color(microphoneButtonColor(mute.action, { ...state, mute: true }));
  expect(muted.r).toBeGreaterThan(muted.g);
  const unmuted = new T.Color(microphoneButtonColor(mute.action, state));
  expect(unmuted.g).toBeGreaterThan(unmuted.r);
  for (const button of model.buttons) {
    expect(button.material.transparent).toBe(true);
    expect(button.material.opacity).toBe(0);
    expect(button.material.depthWrite).toBe(false);
  }
});

test.each([0.65, 0.9, 306 / 250, 1.6, 2.4])("initial framing and close zoom retain the buttons with aspect ratio %s", aspect => {
  const model = createConferenceMicrophone();
  model.group.updateMatrixWorld(true);
  const view = camera();
  view.aspect = aspect;
  view.updateProjectionMatrix();
  const closest = minimumMicrophoneDistance(view);
  expect(closest).toBeLessThan(initialMicrophoneDistance(aspect) * 0.7);
  for (const distance of [initialMicrophoneDistance(aspect), closest]) {
    const target = microphoneViewTarget(distance, aspect);
    view.position.copy(target).addScaledVector(new T.Vector3(...microphoneViewDirection).normalize(), distance);
    view.lookAt(target);
    view.updateMatrixWorld(true);
    for (const button of model.buttons) {
      const positions = button.mesh.geometry.attributes.position!;
      for (let i = 0; i < positions.count; i++) {
        const point = new T.Vector3().fromBufferAttribute(positions, i).applyMatrix4(button.mesh.matrixWorld).project(view);
        expect(Math.abs(point.x)).toBeLessThan(1);
        expect(Math.abs(point.y)).toBeLessThan(1);
      }
    }
  }
});

test("the diagonal light follows Mute and flashes white during Ring", () => {
  const { led } = createConferenceMicrophone();
  const state = { ready: true, ring: false, offHook: false, mute: false, absoluteMute: false, leds: 0, reportId: 3, vid: 0x303a, pid: 0x4001 };
  expect(updateMicrophoneLight(led, state, 0, false)).toBe(1);
  expect(led.color.getHex()).toBe(0x36d487);
  updateMicrophoneLight(led, { ...state, mute: true }, 0, false);
  expect(led.color.getHex()).toBe(0xf05262);
  const ring = { ...state, ring: true, mute: true };
  expect(updateMicrophoneLight(led, ring, 0, false)).toBe(1);
  expect(led.color.getHex()).toBe(0xffffff);
  expect(updateMicrophoneLight(led, ring, 350, false)).toBe(0);
  expect(led.opacity).toBe(0);
  expect(updateMicrophoneLight(led, ring, 700, false)).toBe(1);
  expect(updateMicrophoneLight(led, ring, 350, true)).toBe(1);
  updateMicrophoneLight(led, { ...ring, offHook: true }, 350, false);
  expect(led.color.getHex()).toBe(0xf05262);
  expect(led.opacity).toBe(1);
});

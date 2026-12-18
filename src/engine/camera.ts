import * as THREE from 'three';

export type CameraMode = 'title' | 'play' | 'map' | 'inspect' | 'interior';

export const PLAY_PITCH = THREE.MathUtils.degToRad(40);
const INSPECT_PITCH = THREE.MathUtils.degToRad(26);
const INTERIOR_PITCH = THREE.MathUtils.degToRad(46);
const PLAY_DIST = 82;
const MAP_DIST = 590;
/** The camera looks this far ahead of a walking trader, so a long street opens up before it is walked. */
const LOOK_AHEAD = 3.4;

export class DioramaCamera {
  readonly camera: THREE.PerspectiveCamera;
  mode: CameraMode = 'title';
  private focus = new THREE.Vector3(-46, 0, -30);
  private targetFocus = new THREE.Vector3(-46, 0, -30);
  private dist = 220;
  private targetDist = 220;
  private pitch = PLAY_PITCH;
  private targetPitch = PLAY_PITCH;
  private titleTime = 0;
  private inspectTarget = new THREE.Vector3(0, 2, 0);
  private inspectDist = 54;
  private overviewCenter = new THREE.Vector3(0, 0, 2);
  private overviewDist = MAP_DIST;

  /** Depth of the room the trader is in: a hall needs a longer view than a loft. */
  roomDepth = 13;

  constructor() {
    this.camera = new THREE.PerspectiveCamera(18, 1, 1, 2200);
  }

  setMode(mode: CameraMode) {
    this.mode = mode;
  }

  /** Frames the opening sequence & 3D map over ONLY the currently unlocked portion of Pampapura. */
  setOverviewBounds(cx: number, cz: number, span: number, snap = false) {
    this.overviewCenter.set(cx, 0, cz);
    this.overviewDist = THREE.MathUtils.clamp(span * 3.15, 138, MAP_DIST + 20);
    if (snap && (this.mode === 'title' || this.mode === 'map')) {
      this.focus.set(cx, 0, cz);
      this.targetFocus.set(cx, 0, cz);
      this.dist = this.overviewDist;
      this.targetDist = this.overviewDist;
    }
  }

  focusMonument(x: number, z: number, height: number) {
    this.inspectTarget.set(x, Math.max(1.6, height * 0.42), z);
    this.inspectDist = Math.max(46, height * 4.5 + 24);
    this.mode = 'inspect';
  }

  snapToPlay(x: number, z: number) {
    this.focus.set(x, 0, z);
    this.targetFocus.set(x, 0, z);
    this.dist = PLAY_DIST;
    this.targetDist = PLAY_DIST;
  }

  update(dt: number, aspect: number, px: number, pz: number, vx: number, vz: number) {
    this.camera.aspect = Math.max(0.25, aspect);

    const aspectBoost = 1 / Math.min(1, this.camera.aspect);
    if (this.mode === 'title') {
      this.titleTime += dt;
      const sway = Math.min(5.5, this.overviewDist * 0.016);
      this.targetFocus.set(
        this.overviewCenter.x + Math.sin(this.titleTime * 0.2) * sway,
        0,
        this.overviewCenter.z + Math.cos(this.titleTime * 0.15) * sway * 0.7,
      );
      this.targetDist = this.overviewDist * aspectBoost;
      this.targetPitch = PLAY_PITCH;
    } else if (this.mode === 'map') {
      this.targetFocus.copy(this.overviewCenter);
      this.targetDist = (this.overviewDist + 16) * aspectBoost;
      this.targetPitch = PLAY_PITCH;
    } else if (this.mode === 'interior') {
      this.targetFocus.set(px * 0.45, 0.5, pz * 0.45 - 0.6);
      this.targetDist = (29 + this.roomDepth) * Math.max(1, 0.9 * aspectBoost);
      this.targetPitch = INTERIOR_PITCH;
    } else if (this.mode === 'inspect') {
      this.targetFocus.copy(this.inspectTarget);
      this.targetDist = this.inspectDist * Math.max(1, 0.85 * aspectBoost);
      this.targetPitch = INSPECT_PITCH;
    } else {
      const mag = Math.hypot(vx, vz);
      const lx = mag > 0.1 ? (vx / mag) * LOOK_AHEAD : 0;
      const lz = mag > 0.1 ? (vz / mag) * LOOK_AHEAD : 0;
      this.targetFocus.set(px + lx, 0, pz + lz);
      this.targetDist = PLAY_DIST * Math.max(1, 0.85 * aspectBoost);
      this.targetPitch = PLAY_PITCH;
    }

    const smooth = 1 - Math.exp(-dt * (this.mode === 'play' ? 6.5 : 4.2));
    this.focus.lerp(this.targetFocus, smooth);
    this.dist += (this.targetDist - this.dist) * smooth;
    this.pitch += (this.targetPitch - this.pitch) * smooth;

    const y = this.focus.y + Math.sin(this.pitch) * this.dist;
    const zOff = Math.cos(this.pitch) * this.dist;
    this.camera.position.set(this.focus.x, y, this.focus.z + zOff);
    this.camera.lookAt(this.focus.x, this.focus.y, this.focus.z);
    this.camera.updateProjectionMatrix();
  }
}

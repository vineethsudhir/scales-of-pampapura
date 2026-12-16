import * as THREE from 'three';

export type CameraMode = 'title' | 'play' | 'map' | 'inspect';

const PLAY_PITCH = THREE.MathUtils.degToRad(40);
const INSPECT_PITCH = THREE.MathUtils.degToRad(26);
const PLAY_DIST = 74;
const MAP_DIST = 435;

export class DioramaCamera {
  readonly camera: THREE.PerspectiveCamera;
  mode: CameraMode = 'title';
  private focus = new THREE.Vector3(0, 0, 0);
  private targetFocus = new THREE.Vector3(0, 0, 0);
  private dist = MAP_DIST;
  private targetDist = MAP_DIST;
  private pitch = PLAY_PITCH;
  private targetPitch = PLAY_PITCH;
  private titleTime = 0;
  private inspectTarget = new THREE.Vector3(0, 2, 0);
  private inspectDist = 54;

  constructor() {
    this.camera = new THREE.PerspectiveCamera(18, 1, 1, 1400);
  }

  setMode(mode: CameraMode) {
    this.mode = mode;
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
      this.targetFocus.set(Math.sin(this.titleTime * 0.18) * 6, 0, 2 + Math.cos(this.titleTime * 0.14) * 4);
      this.targetDist = MAP_DIST * aspectBoost;
      this.targetPitch = PLAY_PITCH;
    } else if (this.mode === 'map') {
      this.targetFocus.set(0, 0, 2);
      this.targetDist = (MAP_DIST + 20) * aspectBoost;
      this.targetPitch = PLAY_PITCH;
    } else if (this.mode === 'inspect') {
      this.targetFocus.copy(this.inspectTarget);
      this.targetDist = this.inspectDist * Math.max(1, 0.85 * aspectBoost);
      this.targetPitch = INSPECT_PITCH;
    } else {
      const mag = Math.hypot(vx, vz);
      const lx = mag > 0.1 ? (vx / mag) * 2.2 : 0;
      const lz = mag > 0.1 ? (vz / mag) * 2.2 : 0;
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

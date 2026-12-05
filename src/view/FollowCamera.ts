/** Third-person chase camera: orbits the player, swings gently behind sideways movement, smooths height. */
import * as THREE from 'three';
import { clamp, damp } from '../core/math';
import { CFG } from '../config';

export class FollowCamera {
  yaw = 0; pitch = CFG.camera.pitch; dist = CFG.camera.dist;
  private target = new THREE.Vector3();
  private ready = false;
  private manualT = 0;

  snap(x: number, y: number, z: number, yaw: number) { this.target.set(x, y + CFG.camera.height, z); this.yaw = yaw; this.pitch = CFG.camera.pitch; this.ready = true; }

  /** Direction basis for camera-relative movement: [forwardX, forwardZ, rightX, rightZ]. */
  basis(): [number, number, number, number] { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return [-s, -c, c, -s]; }

  update(cam: THREE.PerspectiveCamera, dt: number, x: number, y: number, z: number, grounded: boolean, strafe: number, dYaw: number, dPitch: number, wide: boolean, shake: number) {
    if (!this.ready) this.snap(x, y, z, this.yaw);
    if (dYaw !== 0 || dPitch !== 0) this.manualT = 1.2;
    this.manualT -= dt;
    this.yaw += dYaw;
    this.pitch = clamp(this.pitch + dPitch, 0.12, 1.15);
    if (this.manualT <= 0) { this.yaw -= strafe * CFG.camera.autoYaw * dt; this.pitch = damp(this.pitch, wide ? 0.55 : CFG.camera.pitch, 1.2, dt); }
    const t = this.target, ty = y + CFG.camera.height;
    t.x = damp(t.x, x, 14, dt); t.z = damp(t.z, z, 14, dt);
    // follow height quickly when grounded or falling far, lazily during a jump (less bobbing)
    const dy = ty - t.y;
    t.y = damp(t.y, ty, grounded ? 9 : dy < -2.5 || dy > 3 ? 8 : 2.2, dt);
    this.dist = damp(this.dist, wide ? 14 : CFG.camera.dist * (cam.aspect < 1 ? 1.15 : 1), 3, dt);
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    cam.position.set(t.x + Math.sin(this.yaw) * cp * this.dist, t.y + sp * this.dist, t.z + Math.cos(this.yaw) * cp * this.dist);
    if (shake > 0) { cam.position.x += (Math.random() - 0.5) * shake; cam.position.y += (Math.random() - 0.5) * shake; cam.position.z += (Math.random() - 0.5) * shake; }
    cam.lookAt(t.x, t.y + 0.3, t.z);
  }
}

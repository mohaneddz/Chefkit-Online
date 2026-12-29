/* Finds on which side a hand is raised, by comparing each picture with the room as it was before.
   No picture is kept or sent: only the small copy of the empty room stays in memory. */

export const WIDTH = 64;
export const HEIGHT = 48;
const SIZE = WIDTH * HEIGHT;
/** Each side is a third of the picture. The person stands in the middle. */
const SIDE = Math.round(WIDTH / 3);
/** Part of a side that must change. Edges do not count, so this is less than a whole hand. */
const ENOUGH = 0.03;
/** A clear hand needs the short time, a small or distant one the long time. */
const QUICK = 230;
const SLOW = 420;
/** One side must have this many times more change than the other. */
const CLEAR = 2.5;
/** A hand is something new. What has been there longer is the room or the person. */
const NEW = 1100;

/** Each point becomes the average of its neighbours, so the grain of a dark camera picture disappears. */
function smooth(pixels: Uint8ClampedArray): Uint8ClampedArray {
  const out = new Uint8ClampedArray(pixels.length);
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const at = [0, 0, 0];
      let n = 0;
      for (let b = Math.max(0, y - 1); b <= Math.min(HEIGHT - 1, y + 1); b++) {
        for (let a = Math.max(0, x - 1); a <= Math.min(WIDTH - 1, x + 1); a++) {
          const p = (b * WIDTH + a) * 4;
          for (let i = 0; i < 3; i++) at[i] += pixels[p + i];
          n++;
        }
      }
      for (let i = 0; i < 3; i++) out[(y * WIDTH + x) * 4 + i] = at[i] / n;
    }
  }
  return out;
}

export type Side = "left" | "right" | "both";
export interface Seen {
  /** From 0 to 1. */
  left: number;
  right: number;
  act?: Side;
  /** True until the hand is down again. */
  held?: boolean;
}

export class HandWatcher {
  private room?: Float32Array;
  private mask = new Uint8Array(SIZE);
  private noise = new Float32Array(SIZE).fill(4);
  private before = new Uint8ClampedArray(SIZE * 4);
  private start = 0;
  private last = 0;
  private left = 0;
  private right = 0;
  private both = 0;
  private calmSince = 0;
  private clearSince = 0;
  private emptyLeft = 0;
  private emptyRight = 0;
  /** The most change seen during this action. */
  private peak = 0;
  /** After an action, the hand must go down before the next one. */
  private ready = true;
  /** The hand stayed up so long that it became part of the room. Its leaving must not count. */
  private ghost = 0;
  private ghostMoved = false;

  /** `picture` is a mirrored picture of WIDTH × HEIGHT, so the right hand is on the right. */
  see(picture: Uint8ClampedArray, now: number): Seen {
    const pixels = smooth(picture);
    const passed = Math.min(150, now - this.last);
    this.last = now;
    if (!this.room) {
      this.room = Float32Array.from(pixels);
      this.before.set(pixels);
      this.start = this.calmSince = now;
      return { left: 0, right: 0 };
    }
    const room = this.room;
    // Cameras adjust their light in the first moments. This also shows which places always move.
    if (now - this.start < 700) {
      for (let i = 0; i < SIZE; i++) this.noise[i] += (Math.abs(pixels[i * 4 + 1] - this.before[i * 4 + 1]) - this.noise[i]) * 0.15;
      room.set(pixels);
      this.before.set(pixels);
      return { left: 0, right: 0 };
    }

    // The usual change of the whole picture is light, not a hand.
    const light = [0, 1, 2].map((c) => {
      const bins = new Uint16Array(511);
      for (let i = c; i < SIZE * 4; i += 4) bins[Math.round(pixels[i] - room[i]) + 255]++;
      let sum = 0;
      let at = 0;
      while (at < 510 && (sum += bins[at]) < SIZE / 2) at++;
      return at - 255;
    });

    const changed = [0, 0, 0];
    let moving = 0;
    for (let i = 0; i < SIZE; i++) {
      const p = i * 4;
      // Colour counts too: skin and a beige wall can be equally bright.
      const change = Math.max(
        Math.abs(pixels[p] - room[p] - light[0]),
        Math.abs(pixels[p + 1] - room[p + 1] - light[1]),
        Math.abs(pixels[p + 2] - room[p + 2] - light[2])
      );
      if (Math.abs(pixels[p + 1] - this.before[p + 1]) > Math.max(8, this.noise[i] * 2)) moving++;
      const different = change > Math.max(13, Math.min(130, this.noise[i] * 3.5 + 5));
      this.mask[i] = different ? 1 : 0;
      if (!different) for (let c = 0; c < 3; c++) room[p + c] += (pixels[p + c] - room[p + c]) * 0.04;
      // Places that always move, such as a television or steam, need a bigger change.
      this.noise[i] += (Math.min(change, 60) - this.noise[i]) * (different ? 0.006 : 0.012);
    }
    this.before.set(pixels);
    // Only solid shapes count. The thin edge of a person who sways does not.
    for (let y = 1; y < HEIGHT - 1; y++) {
      for (let x = 1; x < WIDTH - 1; x++) {
        let near = 0;
        for (let b = -WIDTH; b <= WIDTH; b += WIDTH) for (let a = -1; a <= 1; a++) near += this.mask[y * WIDTH + x + a + b];
        if (near >= 8) changed[x < SIDE ? 0 : x >= WIDTH - SIDE ? 2 : 1]++;
      }
    }

    const l = changed[0] / (SIDE * HEIGHT);
    const r = changed[2] / (SIDE * HEIGHT);
    const middle = changed[1] / ((WIDTH - 2 * SIDE) * HEIGHT);
    if (l < ENOUGH * 0.6) this.emptyLeft = now;
    if (r < ENOUGH * 0.6) this.emptyRight = now;
    const newLeft = now - this.emptyLeft < NEW;
    const newRight = now - this.emptyRight < NEW;
    const some = Math.max(l, r) >= ENOUGH;

    // When all is still again, the picture is the new room.
    if (moving > SIZE * 0.004) this.calmSince = now;
    if (now - this.calmSince > 700 && !(this.ready && some && (newLeft || newRight))) {
      if (some && !this.ready && !this.ghost) {
        this.ghost = now;
        this.ghostMoved = false;
      } else if (this.ghost && this.ghostMoved) this.ghost = 0;
      if (some || middle > 0.05) room.set(pixels);
      this.calmSince = now;
    }
    // Something new that is no hand, such as a chair or a person who sat down elsewhere.
    if (this.ready && now - Math.min(this.emptyLeft, this.emptyRight) > 2200) {
      room.set(pixels);
      this.emptyLeft = this.emptyRight = now;
    }
    if (this.ghost && this.ghost !== now) {
      if (some) this.ghostMoved = true;
      if (now - this.ghost > 8000 && !some) this.ghost = 0;
    }

    if (!this.ready) {
      this.peak = Math.max(this.peak, l, r);
      if (this.ghost || Math.max(l, r) > Math.max(ENOUGH * 0.6, this.peak * 0.4)) this.clearSince = now;
      else if (now - this.clearSince > 130) this.ready = true;
      return { ...this.reset(), held: !this.ready };
    }
    // The whole person moves, or the device was moved.
    if (middle > 0.4 || (middle > 0.06 && middle > 0.7 * Math.max(l, r))) return this.reset();

    // A shoulder that leans over the line changes a little on both sides of it.
    if (Math.max(l, r) < 0.07 && middle > 0.25 * Math.max(l, r)) return this.reset();

    const speed = (amount: number) => passed / (SLOW - (SLOW - QUICK) * Math.min(1, (amount - ENOUGH) / 0.07));
    const two = newLeft && newRight && middle < 0.5 * Math.min(l, r) && Math.min(l, r) >= ENOUGH && Math.max(l, r) < CLEAR * Math.min(l, r);
    const fall = passed / 250;
    this.left = Math.min(1, Math.max(0, this.left + (newLeft && l >= ENOUGH && l >= CLEAR * r ? speed(l) : -fall)));
    this.right = Math.min(1, Math.max(0, this.right + (newRight && r >= ENOUGH && r >= CLEAR * l ? speed(r) : -fall)));
    this.both = Math.min(1, Math.max(0, this.both + (two ? passed / 380 : -fall)));

    const act: Side | undefined = this.both === 1 ? "both" : this.left === 1 ? "left" : this.right === 1 ? "right" : undefined;
    if (act) {
      this.ready = false;
      this.peak = 0;
      this.clearSince = now;
      this.reset();
      return { left: act === "right" ? 0 : 1, right: act === "left" ? 0 : 1, act, held: true };
    }
    return { left: Math.max(this.left, this.both), right: Math.max(this.right, this.both) };
  }

  private reset(): Seen {
    this.left = this.right = this.both = 0;
    return { left: 0, right: 0 };
  }
}

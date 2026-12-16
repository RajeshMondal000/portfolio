/**
 * Synthesised sci-fi UI sounds (Web Audio API, no audio files).
 * Tune the numbers inside each method (frequencies, gains, durations) to change the sound.
 */
class SpaceAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false; // the Sound button turns this on (see CosmicAudioController)
  private lastHoverTime = 0;
  private noise: AudioBuffer | null = null; // shared white noise used by every sound

  /** Overall loudness of the UI sounds (0 to 1). */
  masterVolume = 0.6;

  private initContext() {
    if (this.ctx) return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    this.ctx = new Ctor();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.enabled ? this.masterVolume : 0.0001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
    this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.25, this.ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  }

  private ready(): boolean {
    if (!this.enabled) return false;
    this.initContext();
    if (!this.ctx || !this.masterGain || !this.noise) return false;
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return true;
  }

  /** Called by the Sound on/off button. */
  setEnabled(on: boolean) {
    this.enabled = on;
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === "suspended") void this.ctx.resume();
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(on ? this.masterVolume : 0.0001, now);
    if (on) this.click();
  }

  /** Short burst of filtered noise with a fast attack / exponential decay. All times in seconds. */
  private burst(
    at: number,
    attack: number,
    decay: number,
    peak: number,
    type: BiquadFilterType,
    freq: number,
    q: number,
  ) {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, at);
    filter.Q.setValueAtTime(q, at);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain!);
    src.start(at, Math.random() * 0.1);
    src.stop(at + attack + decay + 0.01);
  }

  /** Bright, dry tick (about 36 ms), modelled on timeline.wav. Used for timeline years AND hover. */
  waypointTick(stepIndex = 0) {
    if (!this.ready()) return;
    const now = this.ctx!.currentTime;
    if (now - this.lastHoverTime < 0.04) return; // avoid machine-gun overlap
    this.lastHoverTime = now;

    const f = 1 + stepIndex * 0.03; // each timeline year ticks slightly higher (set 0 for identical ticks)
    this.burst(now, 0.002, 0.008, 0.5, "bandpass", 7500 * f, 1.2); // main tick, peaks ~4 ms
    this.burst(now + 0.011, 0.001, 0.007, 0.22, "bandpass", 6000 * f, 1.5); // small second bump
    this.burst(now + 0.004, 0.004, 0.028, 0.035, "highpass", 5000 * f, 0.7); // faint tail
  }

  /** Mouse hover uses the same tick as the timeline. */
  hover() {
    this.waypointTick(0);
  }

  /** Double-snap click (about 50 ms), modelled on click.wav: sharp hit, light ring, second snap. */
  click() {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const now = ctx.currentTime;

    this.burst(now, 0.0004, 0.004, 0.9, "bandpass", 2400, 1.5); // first sharp transient
    this.burst(now + 0.003, 0.002, 0.04, 0.18, "bandpass", 2800, 3); // light ringing body
    this.burst(now + 0.040, 0.0004, 0.006, 0.75, "bandpass", 3200, 1.5); // second snap

    // faint tonal ring under the body
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(2850, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.07, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(gain);
    gain.connect(this.masterGain!);
    osc.start(now);
    osc.stop(now + 0.05);
  }
}

export const spaceAudio = new SpaceAudioEngine();

/**
 * Elements that make sounds. Add data-sound="none" to silence one, or
 * data-sound="waypoint" data-step="N" for a timeline tick.
 */
const SOUND_TARGETS = '[data-sound], a[href], button, [role="button"]';

function soundTarget(node: EventTarget | null): HTMLElement | null {
  const el = (node as Element | null)?.closest?.(SOUND_TARGETS) as HTMLElement | null;
  if (!el || el.dataset.sound === "none" || (el as HTMLButtonElement).disabled) return null;
  return el;
}

function play(el: HTMLElement, kind: "hover" | "click") {
  if (el.dataset.sound === "waypoint") spaceAudio.waypointTick(Number(el.dataset.step ?? 0));
  else if (kind === "hover") spaceAudio.hover();
  else spaceAudio.click();
}

/** Global hover/click listeners (event delegation). Returns a cleanup function. */
export function attachSpaceAudioListeners(): () => void {
  const onOver = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = soundTarget(e.target);
    if (!el || el.contains(e.relatedTarget as Node | null)) return;
    play(el, "hover");
  };
  const onDown = (e: PointerEvent) => {
    const el = soundTarget(e.target);
    if (el) play(el, "click");
  };
  document.addEventListener("pointerover", onOver);
  document.addEventListener("pointerdown", onDown);
  return () => {
    document.removeEventListener("pointerover", onOver);
    document.removeEventListener("pointerdown", onDown);
  };
}

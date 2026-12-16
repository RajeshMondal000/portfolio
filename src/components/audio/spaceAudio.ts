/**
 * Synthesised sci-fi UI sounds (Web Audio API, no audio files).
 * General UI sounds play immediately on press. Timeline year points have a
 * dedicated tick that plays when the pointer enters the point (not on hover
 * over unrelated controls).
 *
 * Tune the frequencies, gains and durations below to adjust the sound design.
 */
class SpaceAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false; // the Sound button turns this on (see CosmicAudioController)
  private lastWaypointTime = 0;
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

  /** Called by the global Sound on/off control. */
  setEnabled(on: boolean) {
    this.enabled = on;
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === "suspended") void this.ctx.resume();

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(on ? this.masterVolume : 0.0001, now);

    // A single confirmation click when audio is enabled by the visitor.
    if (on) this.click();
  }

  /** Short burst of filtered noise with a fast attack / exponential decay. Times are seconds. */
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

  /** Short rising whoosh when the project carousel moves. Tune here. */
  swipe() {
    if (!this.ready()) return;
    const at = this.ctx!.currentTime;
    this.burst(at, 0.05, 0.11, 0.5, "bandpass", 900, 1.2);
    this.burst(at + 0.04, 0.04, 0.09, 0.35, "bandpass", 2200, 2);
  }

  /**
   * Bright, dry timeline tick (about 36 ms), modelled on timeline.wav.
   * The base frequencies are raised slightly for a clearer, higher-pitched tick.
   * Later waypoints retain a subtle ascending pitch progression.
   */
  waypointTick(stepIndex = 0) {
    if (!this.ready()) return;

    const now = this.ctx!.currentTime;
    if (now - this.lastWaypointTime < 0.05) return; // prevent rapid duplicate ticks
    this.lastWaypointTime = now;

    const step = Math.max(0, Math.min(5, stepIndex));
    const pitch = 1 + step * 0.025;

    // Main bright transient: raised from 7.5 kHz to 8.4 kHz.
    this.burst(now, 0.002, 0.008, 0.5, "bandpass", 8400 * pitch, 1.2);
    // Short secondary snap: raised from 6 kHz to 6.8 kHz.
    this.burst(now + 0.011, 0.001, 0.007, 0.22, "bandpass", 6800 * pitch, 1.5);
    // Faint high-frequency tail: raised from 5 kHz to 5.8 kHz.
    this.burst(now + 0.004, 0.004, 0.028, 0.035, "highpass", 5800 * pitch, 0.7);
  }

  /**
   * Double-snap click (about 50 ms), modelled on click.wav:
   * sharp initial hit, light metallic ring, then a second snap.
   */
  click() {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const now = ctx.currentTime;

    this.burst(now, 0.0004, 0.004, 0.9, "bandpass", 2400, 1.5);
    this.burst(now + 0.003, 0.002, 0.04, 0.18, "bandpass", 2800, 3);
    this.burst(now + 0.040, 0.0004, 0.006, 0.75, "bandpass", 3200, 1.5);

    // Faint tonal ring under the body.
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
 * data-sound="waypoint" data-step="N" for the dedicated timeline tick.
 */
const SOUND_TARGETS = '[data-sound], a[href], button, [role="button"]';

function soundTarget(node: EventTarget | null): HTMLElement | null {
  const target = node instanceof Element ? node : null;
  const element = target?.closest<HTMLElement>(SOUND_TARGETS) ?? null;
  if (!element || element.dataset.sound === "none" || element.matches(":disabled")) return null;
  return element;
}

function playElementSound(el: HTMLElement) {
  if (el.dataset.sound === "waypoint") {
    spaceAudio.waypointTick(Number(el.dataset.step ?? 0));
    return;
  }
  spaceAudio.click();
}

/**
 * Delegated sound events:
 * - Timeline waypoint: tick only when entering the year point with a mouse/pen.
 * - Touch waypoint: tick on press because touch has no hover state.
 * - Other controls: click sound on pointerdown for minimal perceived latency.
 * - Keyboard activation: click sound for synthetic clicks (detail === 0).
 */
export function attachSpaceAudioListeners(): () => void {
  const onPointerOver = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const element = soundTarget(event.target);
    if (!element || element.dataset.sound !== "waypoint") return;

    // Ignore movement between children inside the same waypoint.
    const previous = event.relatedTarget instanceof Node ? event.relatedTarget : null;
    if (previous && element.contains(previous)) return;

    playElementSound(element);
  };

  const onPointerDown = (event: PointerEvent) => {
    const element = soundTarget(event.target);
    if (!element) return;

    if (element.dataset.sound === "waypoint") {
      // Mouse/pen already played the tick on pointer entry. Touch has no hover.
      if (event.pointerType === "touch") playElementSound(element);
      return;
    }

    playElementSound(element);
  };

  const onKeyboardClick = (event: MouseEvent) => {
    // Native keyboard activation generates click with detail === 0.
    if (event.detail !== 0) return;
    const element = soundTarget(event.target);
    if (element) playElementSound(element);
  };

  document.addEventListener("pointerover", onPointerOver, true);
  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("click", onKeyboardClick, true);

  return () => {
    document.removeEventListener("pointerover", onPointerOver, true);
    document.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("click", onKeyboardClick, true);
  };
}

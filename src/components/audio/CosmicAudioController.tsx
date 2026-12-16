import { useCallback, useEffect, useRef, useState } from "react";
import { LoaderCircle, Volume2, VolumeX } from "lucide-react";

import { attachSpaceAudioListeners, spaceAudio } from "./spaceAudio";

const WARP_SOUND_URL = "/sounds/navigation/cosmic-warp.wav";
const WARP_SOUND_GAIN = 0.72;

interface WarpProgressDetail {
  fromId: string;
  toId: string;
  progress: number;
  isTransitioning: boolean;
}

/**
 * Global one-shot audio for the portfolio's existing cosmic warp event.
 *
 * Audio starts disabled. The visitor must enable it with the control below;
 * that click resumes the Web Audio context and loads the sound before playback
 * is attempted on later warp transitions.
 */
export default function CosmicAudioController() {
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const loadingPromiseRef = useRef<Promise<void> | null>(null);
  const enabledRef = useRef(false);
  const transitionActiveRef = useRef(false);
  const activeTransitionKeyRef = useRef<string | null>(null);
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stopCurrentPlayback = useCallback(() => {
    const source = activeSourceRef.current;
    if (!source) return;

    activeSourceRef.current = null;
    try {
      source.stop();
    } catch {
      // The source may already have ended naturally.
    }
  }, []);

  const ensureAudioReady = useCallback(async () => {
    const AudioContextConstructor = window.AudioContext;
    if (!AudioContextConstructor) {
      throw new Error("Web Audio is not supported by this browser.");
    }

    let context = audioContextRef.current;
    if (!context || context.state === "closed") {
      context = new AudioContextConstructor();
      audioContextRef.current = context;
    }

    // This function is called directly from the Enable Sound button's click,
    // satisfying browsers that require a user gesture before audio can run.
    if (context.state !== "running") {
      await context.resume();
    }

    if (audioBufferRef.current) return;

    if (!loadingPromiseRef.current) {
      const loadPromise = (async () => {
        const response = await fetch(WARP_SOUND_URL, { cache: "force-cache" });
        if (!response.ok) {
          throw new Error(`Could not load warp audio (${response.status}).`);
        }

        const encodedAudio = await response.arrayBuffer();
        const decodedAudio = await context!.decodeAudioData(encodedAudio);
        audioBufferRef.current = decodedAudio;
      })();

      loadingPromiseRef.current = loadPromise;
    }

    try {
      await loadingPromiseRef.current;
    } finally {
      loadingPromiseRef.current = null;
    }
  }, []);

  const playWarpSound = useCallback(() => {
    const context = audioContextRef.current;
    const buffer = audioBufferRef.current;

    if (!enabledRef.current || !context || context.state !== "running" || !buffer) {
      return;
    }

    // If a route change interrupts another warp, do not stack two soundtracks.
    stopCurrentPlayback();

    const source = context.createBufferSource();
    const gain = context.createGain();

    source.buffer = buffer;
    gain.gain.setValueAtTime(WARP_SOUND_GAIN, context.currentTime);
    source.connect(gain);
    gain.connect(context.destination);

    activeSourceRef.current = source;
    source.onended = () => {
      if (activeSourceRef.current === source) {
        activeSourceRef.current = null;
      }
      source.disconnect();
      gain.disconnect();
    };

    source.start(context.currentTime);
  }, [stopCurrentPlayback]);

  useEffect(() => {
    const handleWarpProgress = (event: Event) => {
      const detail = (event as CustomEvent<WarpProgressDetail>).detail;
      if (!detail) return;

      if (!detail.isTransitioning) {
        transitionActiveRef.current = false;
        activeTransitionKeyRef.current = null;
        return;
      }

      // The navigator emits progress many times per second. Play only once
      // per transition. A changed route pair also identifies an interrupted
      // warp that was immediately replaced before its completion event.
      const transitionKey = `${detail.fromId}->${detail.toId}`;
      if (!transitionActiveRef.current || activeTransitionKeyRef.current !== transitionKey) {
        transitionActiveRef.current = true;
        activeTransitionKeyRef.current = transitionKey;
        playWarpSound();
      }
    };

    window.addEventListener("cosmic-warp-progress", handleWarpProgress);
    return () => {
      window.removeEventListener("cosmic-warp-progress", handleWarpProgress);
      stopCurrentPlayback();
      void audioContextRef.current?.close();
      audioContextRef.current = null;
    };
  }, [playWarpSound, stopCurrentPlayback]);

  // Hover / click / timeline sounds for the whole site (silent until Sound is switched on)
  useEffect(() => attachSpaceAudioListeners(), []);

  const toggleSound = async () => {
    if (enabledRef.current) {
      enabledRef.current = false;
      setEnabled(false);
      spaceAudio.setEnabled(false);
      stopCurrentPlayback();
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await ensureAudioReady();
      enabledRef.current = true;
      setEnabled(true);
      spaceAudio.setEnabled(true);
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "Unable to initialize audio.";
      setError(message);
      enabledRef.current = false;
      setEnabled(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-[70] hidden md:block">
      <button
        type="button"
        onClick={() => void toggleSound()}
        disabled={loading}
        aria-label={loading ? "Loading sound effects" : enabled ? "Turn sound off" : "Turn sound on"}
        aria-pressed={enabled}
        title={error ?? (enabled ? "Sound effects enabled" : "Enable sound effects")}
        className={[
          "inline-flex items-center gap-2 rounded-full border px-3 py-2",
          "font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
          "backdrop-blur-md transition duration-200",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
          loading ? "cursor-wait opacity-70" : "hover:-translate-y-0.5",
          enabled
            ? "border-cyan-300/60 bg-cyan-950/75 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,.2)]"
            : "border-slate-400/25 bg-slate-950/65 text-slate-300 hover:border-cyan-300/50 hover:text-cyan-100",
        ].join(" ")}
      >
        {loading ? (
          <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />
        ) : enabled ? (
          <Volume2 size={15} aria-hidden="true" />
        ) : (
          <VolumeX size={15} aria-hidden="true" />
        )}
        <span>{loading ? "Loading audio" : enabled ? "Sound on" : "Sound off"}</span>
        {enabled && <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />}
      </button>
      {error && (
        <p role="status" className="mt-2 max-w-64 rounded-lg border border-rose-300/30 bg-slate-950/90 px-3 py-2 text-xs text-rose-200 shadow-lg">
          {error}
        </p>
      )}
    </div>
  );
}

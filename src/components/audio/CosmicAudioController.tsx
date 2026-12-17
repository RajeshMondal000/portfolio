import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

import { attachSpaceAudioListeners, spaceAudio } from "./spaceAudio";

/**
 * Global synthesized UI audio controller.
 *
 * Audio starts disabled. The visitor enables or mutes the Web Audio effects
 * with this control. Cosmic route-warp audio has been removed entirely.
 */
export default function CosmicAudioController() {
  const controlRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => attachSpaceAudioListeners(), []);

  const toggleSound = useCallback(() => {
    const nextEnabled = !enabled;
    setEnabled(nextEnabled);
    spaceAudio.setEnabled(nextEnabled);
  }, [enabled]);

  useEffect(() => {
    const handleBackgroundClick = (event: PointerEvent) => {
      const control = controlRef.current;
      if (!control) return;
      const bounds = control.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return;
      if ((event.target as Element | null)?.closest?.("a, button, input, textarea, select, [role='button'], [contenteditable='true']")) return;
      toggleSound();
    };

    document.addEventListener("pointerdown", handleBackgroundClick, true);
    return () => document.removeEventListener("pointerdown", handleBackgroundClick, true);
  }, [toggleSound]);

  return (
    <div ref={controlRef} className="fixed bottom-[1.5rem] left-5 z-0 hidden origin-bottom-left scale-80 opacity-60 md:block">
      <button
        type="button"
        onClick={toggleSound}
        aria-label={enabled ? "Turn sound off" : "Turn sound on"}
        aria-pressed={enabled}
        title={enabled ? "Sound effects enabled" : "Enable sound effects"}
        className={[
          "inline-flex items-center gap-2 rounded-full border px-1 py-2",
          "font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
          "backdrop-blur-md transition duration-200",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
          "hover:-translate-y-0.5",
          enabled
            ? "border-cyan-300/60 bg-cyan-950/75 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,.2)]"
            : "border-slate-400/25 bg-slate-950/65 text-slate-300 hover:border-cyan-300/50 hover:text-cyan-100",
        ].join(" ")}
      >
        {enabled ? (
          <Volume2 size={15} aria-hidden="true" />
        ) : (
          <VolumeX size={15} aria-hidden="true" />
        )}
        <span>{enabled ? "Sound on" : "Sound off"}</span>
        {enabled && <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />}
      </button>
    </div>
  );
}

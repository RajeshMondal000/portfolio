import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

interface ChatSize {
  width: number;
  height: number;
}

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);

/** Drag-to-resize from the lower-left corner of the chat window. */
export function useResizable() {
  const [isResizing, setIsResizing] = useState(false);
  const [chatSize, setChatSize] = useState<ChatSize>({
    width: 384,
    height: 512,
  });
  const resizeStart = useRef<{ x: number; y: number; size: ChatSize } | null>(
    null,
  );

  useEffect(() => {
    if (!isResizing) return;

    const handlePointerMove = (event: PointerEvent) => {
      const start = resizeStart.current;
      if (!start) return;

      setChatSize({
        width: clamp(
          start.size.width + start.x - event.clientX,
          288,
          window.innerWidth - 40,
        ),
        height: clamp(
          start.size.height + start.y - event.clientY,
          320,
          window.innerHeight - 112,
        ),
      });
    };
    const stopResizing = () => setIsResizing(false);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopResizing);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopResizing);
    };
  }, [isResizing]);

  const startResizing = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    resizeStart.current = {
      x: event.clientX,
      y: event.clientY,
      size: chatSize,
    };
    setIsResizing(true);
  };

  return { chatSize, startResizing };
}

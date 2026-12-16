import { useEffect, useState } from "react";

const REPEAT_MS = 20_000;
const LETTER_MS = 110;

/** Types the section name on arrival, then again every 20 seconds. */
export default function SectionTitle({ text }: { text: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let typing = 0;
    const type = () => {
      let i = 0;
      setCount(0);
      window.clearInterval(typing);
      typing = window.setInterval(() => {
        setCount(++i);
        if (i >= text.length) window.clearInterval(typing);
      }, LETTER_MS);
    };
    type();
    const repeat = window.setInterval(type, REPEAT_MS);
    return () => {
      window.clearInterval(typing);
      window.clearInterval(repeat);
    };
  }, [text]);

  return (
    <h2 className="section-title" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
    </h2>
  );
}

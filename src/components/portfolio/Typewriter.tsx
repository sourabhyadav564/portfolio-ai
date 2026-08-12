import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const TYPE_MS = 55;
const DELETE_MS = 28;
const HOLD_MS = 1800;

/** Types each word out, holds, deletes, and moves to the next. */
export function Typewriter({ words, className = "" }: { words: string[]; className?: string }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const word = words[index] ?? "";

    if (!deleting && text === word) {
      const hold = setTimeout(() => setDeleting(true), HOLD_MS);
      return () => clearTimeout(hold);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }

    const timer = setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? DELETE_MS : TYPE_MS,
    );
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduceMotion]);

  return (
    <span className={className}>
      <span aria-live="polite">{reduceMotion ? words[0] : text}</span>
      <span className="caret ml-0.5 inline-block h-[1em] align-[-0.1em]">&nbsp;</span>
    </span>
  );
}

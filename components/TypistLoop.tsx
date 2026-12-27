import { useEffect, useState } from "react";

const TYPE_MS = 70;
const HOLD_MS = 1000;

/** Types each word out, holds it, deletes it, then moves on to the next. */
export default function TypistLoop({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[index];

  useEffect(() => {
    const full = !deleting && length === word.length;
    const timer = setTimeout(
      () => {
        if (full) {
          setDeleting(true);
        } else if (deleting && length === 0) {
          setDeleting(false);
          setIndex((i) => (i + 1) % words.length);
        } else {
          setLength((n) => n + (deleting ? -1 : 1));
        }
      },
      full ? HOLD_MS : TYPE_MS
    );
    return () => clearTimeout(timer);
  }, [deleting, length, word, words]);

  return (
    <>
      <span className="is-sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {word.slice(0, length)}
        <span className="cursor">|</span>
      </span>
    </>
  );
}

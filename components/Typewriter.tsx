"use client";

import { useEffect, useState } from "react";

export function Typewriter({ words }: { words: readonly string[] }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let length = words[0].length;
    let deleting = true;
    let timer = setTimeout(step, 2600);

    function step() {
      length += deleting ? -1 : 1;
      setText(words[word].slice(0, length));
      let delay = deleting ? 28 : 60;
      if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % words.length;
      } else if (!deleting && length === words[word].length) {
        deleting = true;
        delay = 2600;
      }
      timer = setTimeout(step, delay);
    }
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret ml-0.5 inline-block h-[0.9em] w-0.5 translate-y-[0.1em] bg-route" />
      </span>
    </>
  );
}

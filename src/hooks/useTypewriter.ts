import { useEffect, useState } from "react";

type UseTypewriterOptions = {
  deletingSpeed?: number;
  pauseMs?: number;
  typingSpeed?: number;
};

export function useTypewriter(words: string[], options: UseTypewriterOptions = {}) {
  const { deletingSpeed = 45, pauseMs = 1400, typingSpeed = 90 } = options;

  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) {
      return undefined;
    }

    const currentWord = words[index % words.length];

    if (!isDeleting && displayText === currentWord) {
      const pauseTimeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);

      return () => window.clearTimeout(pauseTimeout);
    }

    if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setIndex((current) => (current + 1) % words.length);
      return undefined;
    }

    const nextText = isDeleting
      ? currentWord.slice(0, displayText.length - 1)
      : currentWord.slice(0, displayText.length + 1);

    const timeout = window.setTimeout(
      () => {
        setDisplayText(nextText);
      },
      isDeleting ? deletingSpeed : typingSpeed,
    );

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, displayText, index, isDeleting, pauseMs, typingSpeed, words]);

  return displayText;
}

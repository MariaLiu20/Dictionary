import { useState, useEffect, useCallback } from "react";
import { loadWords, persistWords } from "../services/savedWords";
import type * as Types from "../types";

const [words, setWords] = useState<Types.SavedWord[]>([]);

// Load saved words once, when the app opens
useEffect(() => {
  loadWords().then(setWords);
}, []);

const saveWord = useCallback(
  async (entry: Types.Entry) => {
    if (words.some((w) => w.word.toLowerCase() === entry.word.toLowerCase()))
      return;
    const updated = [{ ...entry, savedAt: Date.now() }, ...words];
    setWords(updated);
    await persistWords(updated);
  },
  [words],
);

const deleteWord = useCallback(
  async (word: string) => {
    const updated = words.filter((w) => w.word !== word);
    setWords(updated);
    await persistWords(updated);
  },
  [words],
);

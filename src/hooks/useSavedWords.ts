import { useCallback, useEffect, useState } from "react";

import { loadWords, persistWords } from "../services/savedWords";
import type * as Types from "../types";

export function useSavedWords() {
  const [words, setWords] = useState<Types.SavedWord[]>([]);

  useEffect(() => {
    loadWords().then(setWords);
  }, []);

  const saveWord = useCallback(
    async (entry: Types.Entry) => {
      if (words.some((word) => word.word.toLowerCase() === entry.word.toLowerCase())) return;
      const updated = [{ ...entry, savedAt: Date.now() }, ...words];
      setWords(updated);
      await persistWords(updated);
    },
    [words],
  );

  const deleteWord = useCallback(
    async (word: string) => {
      const updated = words.filter((item) => item.word !== word);
      setWords(updated);
      await persistWords(updated);
    },
    [words],
  );

  return { words, saveWord, deleteWord };
}

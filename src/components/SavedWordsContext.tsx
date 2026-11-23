import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { loadWords, persistWords } from "../services/savedWords";
import { Entry, SavedWord } from "../types";

type SavedWordsValue = {
  words: SavedWord[];
  saveWord: (entry: Entry) => Promise<void>;
  deleteWord: (word: string) => Promise<void>;
};

const SavedWordsContext = createContext<SavedWordsValue | null>(null);

export function SavedWordsProvider({ children }: { children: ReactNode }) {
  const [words, setWords] = useState<SavedWord[]>([]);

  useEffect(() => {
    loadWords().then(setWords);
  }, []);

  async function saveWord(entry: Entry) {
    if (words.some((w) => w.word.toLowerCase() === entry.word.toLowerCase())) return;
    const updated = [{ ...entry, savedAt: Date.now() }, ...words];
    setWords(updated);
    await persistWords(updated);
  }

  async function deleteWord(word: string) {
    const updated = words.filter((w) => w.word !== word);
    setWords(updated);
    await persistWords(updated);
  }

  return (
    <SavedWordsContext.Provider value={{ words, saveWord, deleteWord }}>
      {children}
    </SavedWordsContext.Provider>
  );
}

export function useSavedWords() {
  const value = useContext(SavedWordsContext);
  if (!value) throw new Error("useSavedWords must be used inside SavedWordsProvider");
  return value;
}
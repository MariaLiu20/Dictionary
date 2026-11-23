export type Entry = {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  otherDefinitions?: string[]; // extra senses of the word (optional)
};

export type SavedWord = Entry & { savedAt: number };

export type Question = { correct: SavedWord; options: SavedWord[] };

export type Tab = "search" | "words" | "quiz";
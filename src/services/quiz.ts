import type * as Types from '../types';

export function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

export function buildQuestion(words: Types.SavedWord[]): Types.Question | null {
  if (words.length < 2) return null;
  const correct = words[Math.floor(Math.random() * words.length)];
  const distractors = shuffle(words.filter((w) => w.word !== correct.word)).slice(0, 3);
  return { correct, options: shuffle([correct, ...distractors]) };
}
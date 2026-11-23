import type * as Types from '../types';
// ---------- Merriam-Webster API ----------
// The key lives in a file named .env.local (see setup steps). Expo inlines any
// variable starting with EXPO_PUBLIC_ into the app when it bundles your code.

const MW_KEY = process.env.EXPO_PUBLIC_DICT_API_KEY;

// MW text contains markup like {it}word{/it} or {bc}. Strip it to plain text.
function cleanMarkup(text: string): string {
  return text
    .replace(/\{bc\}/g, ": ")
    .replace(/\{(?:a_link|d_link|i_link|et_link|mat|sx|dxt|ma)\|([^|}]*)[^}]*\}/g, "$1")
    .replace(/\{\/?[a-z_]+\}/g, "")
    .trim();
}

// MW buries example sentences deep inside nested arrays. Dig for the first one.
function findExample(entry: any): string {
  try {
    for (const sseq of entry.def?.[0]?.sseq ?? []) {
      for (const item of sseq) {
        const sense = item[0] === "bs" ? item[1]?.sense : item[1];
        const vis = sense?.dt?.find((d: any) => d[0] === "vis");
        const text = vis?.[1]?.[0]?.t;
        if (text) return cleanMarkup(text);
      }
    }
  } catch {
    // if the structure is unexpected, just skip the example
  }
  return "";
}

// Returns an Entry, or throws an Error whose message is shown to the user.
export async function lookupWord(term: string): Promise<Types.Entry> {
  if (!MW_KEY) {
    throw new Error("Missing API key. Add EXPO_PUBLIC_DICT_API_KEY to .env.local and restart.");
  }

  const res = await fetch(
    `https://www.dictionaryapi.com/api/v3/references/collegiate/json/${encodeURIComponent(
      term
    )}?key=${MW_KEY}`
  );
  if (!res.ok) throw new Error("Dictionary service error. Check your API key.");

  const data = await res.json();

  // Unknown word: MW returns an array of plain-string spelling suggestions.
  if (!Array.isArray(data) || data.length === 0 || typeof data[0] === "string") {
    const suggestions = Array.isArray(data) ? data.slice(0, 5).join(", ") : "";
    throw new Error(
      suggestions
        ? `No exact match for "${term}". Did you mean: ${suggestions}?`
        : `Couldn't find "${term}".`
    );
  }

  // MW returns several entries (e.g. "run" as a verb and as a noun).
  // Prefer the one whose headword matches what was typed.
  const plain = (s: string) => s.replace(/\*/g, "").toLowerCase();
  const withDefs = data.filter((e: any) => typeof e === "object" && e.shortdef?.length);
  const entry = withDefs.find((e: any) => plain(e.hwi?.hw ?? "") === term) ?? withDefs[0];
  if (!entry) throw new Error(`Couldn't find a definition for "${term}".`);

  const mw = entry.hwi?.prs?.[0]?.mw;
  return {
    word: plain(entry.hwi?.hw ?? term),
    phonetic: mw ? "\\" + mw + "\\" : "",
    partOfSpeech: entry.fl ?? "",
    definition: entry.shortdef[0],
    otherDefinitions: entry.shortdef.slice(1),
    example: findExample(entry),
  };
}
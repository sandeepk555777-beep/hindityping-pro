export function searchWord(word, dictionary) {
  const key = word.toLowerCase().trim();

  return dictionary[key] || null;
}
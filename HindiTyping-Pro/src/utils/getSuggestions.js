export function getSuggestions(text, dictionary) {
  if (!text.trim()) return [];

  const words = text.trim().split(" ");
  const currentWord = words[words.length - 1].toLowerCase();

  return Object.keys(dictionary)
    .filter((key) => key.startsWith(currentWord))
    .slice(0, 5);
}
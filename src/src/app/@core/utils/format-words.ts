export function formatWord(word: string): string {
  // Convert the entire word to lowercase and then capitalize the first character
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

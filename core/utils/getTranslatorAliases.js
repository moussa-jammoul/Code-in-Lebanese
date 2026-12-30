export function getAllAliases(keywords) {
  return [...Object.values(keywords).flatMap((entry) => entry.aliases)];
}
export function getAllAliases(rules) {
  return [...new Set(Object.values(rules).flat().map((alias) => alias.trim()))];
}
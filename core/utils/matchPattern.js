export function matchPattern(check, toMatch) {
  return toMatch.toLowerCase().startsWith(check.toLowerCase());
}
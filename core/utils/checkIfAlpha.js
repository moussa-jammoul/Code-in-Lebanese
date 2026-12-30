export function isAlphaNumericWithUnderscore(char) {
     return /^[a-z0-9_-]+$/i.test(char);
}
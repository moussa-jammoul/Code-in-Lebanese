// Pure helpers. No DOM, no state.

export function countLinesInText(text) {
    return text.split("\n").length;
}

// createSequenceFromOneTo(3) -> [1, 2, 3]
export function createSequenceFromOneTo(lastNumber) {
    return Array.from({ length: lastNumber }, (_unusedValue, position) => position + 1);
}

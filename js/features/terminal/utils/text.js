// Pure helpers. No DOM, no state.

export function splitTextIntoLines(text) {
    return text === "" ? [] : text.split("\n");
}

// Keeps only the lines that contain `searchText` (case-insensitive).
// An empty searchText keeps every line.
export function keepLinesContainingText(lines, searchText) {
    const normalizedSearchText = searchText.trim().toLowerCase();
    if (normalizedSearchText === "") return lines;

    return lines.filter((line) => line.toLowerCase().includes(normalizedSearchText));
}

export function appendTextAsNewLine(existingText, textToAppend) {
    return existingText === "" ? textToAppend : `${existingText}\n${textToAppend}`;
}

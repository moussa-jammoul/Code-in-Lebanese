import { sanitizeWord } from "./sanitize.js";
import { tokenizeWord } from "./tokenize.js";
import { vectorizeTokens } from "./vectorize.js";


function cosineSimilarity(vecA, vecB) {
    let dot = 0;
    let magA = 0;
    let magB = 0;

    for (const key in vecA) {
        magA += vecA[key] * vecA[key];
        if (vecB[key]) {
            dot += vecA[key] * vecB[key];
        }
    }

   
    for (const key in vecB) {
        magB += vecB[key] * vecB[key];
    }

    if (magA === 0 || magB === 0) return 0;

    return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

// vectorsIndex is the list built once by vectorizeAllRULES() (passed in, not imported from main.js)
export function matchKeyword(inputWord, vectorsIndex, threshold = 0.55) {
    // 1. exact alias: always trusted, even if short ("aw" ,"ru2")
    const lowerCaseWord = inputWord.toLowerCase();
    const exactMatch = vectorsIndex.find((entry) => entry.alias === lowerCaseWord);
    if (exactMatch) return exactMatch.js;

    const clean = sanitizeWord(inputWord);

    // 2. too short to guess safely (e.g. "ms" looked like "msok" -> catch)
    if (clean.length < 3) return inputWord;

    // 3. fuzzy match for misspelled keywords
    const tokens = tokenizeWord(clean);
    const inputVec = vectorizeTokens(tokens);

    let bestMatch = null;
    let bestScore = 0;

    for (const entry of vectorsIndex) {
        const score = cosineSimilarity(inputVec, entry.vec);

        if (score > bestScore) {
            bestScore = score;
            bestMatch = entry;
        }
    }

    return bestScore >= threshold ? bestMatch.js : inputWord;//if best score isn't bigger , we assume that the word is a js word , and return it
}

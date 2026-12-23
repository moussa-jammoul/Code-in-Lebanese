export function tokenizeWord(word) {
    const tokens = [];
    for(let i = 0 ; i < word.length - 1 ; i++){
        tokens[i] = word[i] + word[i+1];
    }
    return tokens;
}
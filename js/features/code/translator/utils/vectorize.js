export function vectorizeTokens(tokens) {
    const vector = {};
    for(let token of tokens){
        const KEY = token;
        vector[KEY] = 1;
    }

    return vector;
    
}
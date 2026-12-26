// Built once when the JS file loads

import { sanitizeWord } from "../sanitize.js";
import { tokenizeWord } from "../tokenize.js";
import { vectorizeTokens } from "../vectorize.js";
import { KEYWORDS } from "./rules.js";

export function vectorizeAllRULES() {
    const VECTOR_INDEX = [];
    for (const [name, data] of Object.entries(KEYWORDS)) {
    
    for (const alias of data.aliases) {
        const cleanAlias = sanitizeWord(alias); // same cleaning as the user's words
        VECTOR_INDEX.push({
            name: name,          
            js: data.js,          
            alias: cleanAlias,
            vec:  vectorizeTokens(tokenizeWord(cleanAlias))
        });
    }
    
    }

    return VECTOR_INDEX;
    
}


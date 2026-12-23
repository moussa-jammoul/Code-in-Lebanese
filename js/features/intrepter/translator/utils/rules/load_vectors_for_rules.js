// Built once when the JS file loads

import { tokenizeWord } from "../tokenize.js";
import { vectorizeTokens } from "../vectorize.js";
import { KEYWORDS } from "./rules.js";

export function vectorizeAllRULES() {
    const VECTOR_INDEX = [];
    for (const [name, data] of Object.entries(KEYWORDS)) {
    
    for (const alias of data.aliases) {
        VECTOR_INDEX.push({
            name: name,          
            js: data.js,          
            alias: alias,         
            vec:  vectorizeTokens(tokenizeWord(alias)) 
        });
    }
    
    }

    return VECTOR_INDEX;
    
}


//a method that will run over the input , change the keys to js keys , return the js code 

import { VECTORS_INDEX } from "../../../../main.js";
import { ghostWord } from "../utils/ghost_words.js";
import { matchKeyword } from "../utils/match_the_close_word.js";
import { sanitizeWord } from "../utils/sanitize.js";





export class TranslateService {



    #parsedData = [];
    #variablesObjectsNames = new Set(); //each time we detect a variable name 
    #insideADefinition = false;
    #stringType = null;

    constructor() {
        
    }
    
    resetTranslateConfigs(){
        this.#parsedData = [];
        this.#variablesObjectsNames.clear();
        this.#insideADefinition = false;
        this.#stringType = null;

    }


    tokenizeCode(code){
       
       code = code.replace(/ *(\r?\n|(?:=>|[{}()"`';:\.,<>])) */g, ' $1 ');
       this.#parsedData = code.split(" ");
    }

    isStringDI(token){
        if(token === '"' || token === "'" || token === "`" ) {
            return true;
        }
        return false;
    }
    

    checkIfInsideString(token){ //just check if " or ` , we already handle them to be alone inside a token e.g " or `
        if(this.isStringDI(token)){
            if(this.#stringType === null){
                this.#stringType = token;
                return true;
            } else{
                if(this.#stringType === token){
                    this.#stringType = null;
                    return false;
                } else{
                    return true;
                }
            }
        } else{
            if(this.#stringType !== null){
                return true;
            }
            return false;
        }
    }

    

    parseCode(code){
        this.tokenizeCode(code);
        let newCode = [];
        const definitionKeywords = new Set(["let", "const", "class", "function", "catch"]);
        
        

        for(let i = 0 ; i < this.#parsedData.length ; i++){
            let result = this.#parsedData[i];

            if(ghostWord(sanitizeWord(result))){
                continue;
            }

            if(!this.checkIfInsideString(result)){
                if (this.#insideADefinition) {
                    if (result !== "" && !/^[{}()"`';:.,<>\r\n]+$/.test(result)) {
                        this.#variablesObjectsNames.add(result);
                        this.#insideADefinition = false;
                    }
                } else if (!this.#variablesObjectsNames.has(result)) {
                    result = matchKeyword(result , VECTORS_INDEX);//return the same word if nothing match
                    if (definitionKeywords.has(result)) {
                        this.#insideADefinition = true;
                    }
                }
            }
            
            newCode.push(result);
   
        }

        this.resetTranslateConfigs();

        return newCode.join(" ");
    }
}
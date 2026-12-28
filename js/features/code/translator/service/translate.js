//a method that will run over the input , change the keys to js keys , return the js code 

import { VECTORS_INDEX } from "../../../../main.js";
import { ghostWord } from "../utils/ghost_words.js";
import { matchKeyword } from "../utils/match_the_close_word.js";
import { sanitizeWord } from "../utils/sanitize.js";





export class TranslateService {

    #parsedData = [];
   
    #stringType = null;

    constructor() {
        
    }
    
    resetTranslateConfigs(){
        this.#parsedData = [];
     
        this.#stringType = null;
    }


    tokenizeCode(code){
       
       code = code.replace(/ *(\r?\n|(?:=>|[{}()"`';])) */g, ' $1 ');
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
        
        

        for(let i = 0 ; i < this.#parsedData.length ; i++){
            let result = this.#parsedData[i];

            if(ghostWord(sanitizeWord(result))){
                continue;
            }

            if(!this.checkIfInsideString(result)){

               result = matchKeyword(result , VECTORS_INDEX);//return the same word if nothing match
            }
            
            newCode.push(result);
   
        }

        this.resetTranslateConfigs();

        return newCode.join(" ");
    }
}
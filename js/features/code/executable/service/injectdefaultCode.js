import { InjectCodeServiceInternface } from "../../../../../core/utils/injectcodeservice.js";

export class InjectCodeServiceDefault extends InjectCodeServiceInternface{
    constructor(){
        super();
    }
    
    handleInjection(code){
        code = this.injectTryCatch(code);
        return code;
        
    }

    //injectAsync

    injectTryCatch(code){
        return "try{" + code + "}catch(error){console.log(error);}";
    }



    
}
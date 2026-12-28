//class to run the code 

import { QueueLogger } from "./queueloggers.js";
import { showStopButton } from "../ui/stopbutton.view.js";

// JavaScript has no global AsyncFunction, so we get it from an empty async function
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

export async function runTranslatedCode(code , outputService , injectionService ) {
   
    const originalLog = console.log;
    const errorOriginalLogs = console.error;
     const logs = new QueueLogger(outputService); //logs combine both errors and normal logs currently

    console.log = (...args) => logs.addLog(...args);
    console.error = (...args) => logs.addLog(...args);

    const stopButton = showStopButton();
   

    try{
    //adding try catch to user input , errors without it already get logged , but with double error e.g error : Error :... , so handling them via an inject 
    //try catch prevent it
    code = injectionService.handleInjection(code);
    let exec = new AsyncFunction(code); 
    await exec();
    } catch(err){
        logs.addLog("error : " ,err);
    }
     finally{
        stopButton.dispose(); 
        
        logs.stop();
        console.log = originalLog;
        console.error = errorOriginalLogs;
    }
}

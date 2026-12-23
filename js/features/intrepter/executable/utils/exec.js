//class to run the code 

import { QueueLogger } from "./queueloggers.js";

// JavaScript has no global AsyncFunction, so we get it from an empty async function
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

export async function runTranslatedCode(code , outputService) {
   
    const originalLog = console.log;
    const errorOriginalLogs = console.error;
     const logs = new QueueLogger(outputService); //logs combine both errors and normal logs currently

    console.log = (...args) => logs.addLog(...args);
    console.error = (...args) => logs.addLog(...args);

    try{
    //adding try catch to user input , errors without it already get logged , but with double error e.g error : Error :... , so handling them via an inject 
    //try catch prevent it
    code = "try{" + code + "}catch(error){console.log(error);}";
    let exec = new AsyncFunction(code); 
    await exec();
    } catch(err){
        logs.addLog("error : " ,err);
    }
     finally{
        logs.stop();
        console.log = originalLog;
        console.error = errorOriginalLogs;
    }
}

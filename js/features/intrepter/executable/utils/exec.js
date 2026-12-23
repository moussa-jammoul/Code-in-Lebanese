//class to run the code and return results to the terminal

export function runTranslatedCode(code) {
    const logs = []; //logs combine both errors and normal logs currently
    const originalLog = console.log;
    const errorOriginalLogs = console.error;

    console.log = (...args) => logs.push(...args);
    console.error = (...args) => logs.push(...args);

    try{
    let exec = new Function(code);
    exec();
    } catch(err){
        logs.push("error : " ,err);
    }
     finally{
        console.log = originalLog;
        console.error = errorOriginalLogs;
    }

    return logs.join("\0"); 
}
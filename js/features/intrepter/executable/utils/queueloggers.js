import { OutPutService } from "../../../../../core/utils/outputsServices";
import { Queue, QueueEmptyError, QueueFullError } from "../../../../../core/utils/queue";



export class QueueLogger {
    #logs = new Queue(50);
    #outputService = new OutPutService();
    constructor(queue  = null , outPutService){
        if(queue === null) return;
        this.#logs = queue;//to pass a custom queue
        this.#outputService = outPutService
    }

    addLog(log){
        try {
            this.#logs.enqueue(log);
        } catch (error) {
            if(error instanceof QueueFullError){
                console.log("logs queue full");
            }
            else{
                throw error;
            }
            
        }    
    }

    drainLogs(){
        let log = "";
        try {
            while(true){
                log = this.#logs.dequeue();
                this.#outputService.appendOutputText(log);
            }
            
        } catch (error) {
             if(error instanceof QueueEmptyError){
                console.log("log queue empty");
            }
            else{
                throw error;
            }
        }
    }


}
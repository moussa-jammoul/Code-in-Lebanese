import { OutPutService } from "../../../../../core/utils/outputsServices.js";
import { Queue, QueueEmptyError, QueueFullError } from "../../../../../core/utils/queue.js";
import { joinLogArguments } from "./formatLogArguments.js";



export class QueueLogger {
    #logs = new Queue(50);
    #outputService = new OutPutService();
    #drainTimer = null;

    constructor(outPutService ){
        this.#outputService = outPutService
        this.start(); // drain automatically from the moment the logger exists
    }

    // takes everything console.log received, joins it with spaces into ONE string, queues that string
    addLog(...logArguments){
        const log = joinLogArguments(logArguments);

        try {
            this.#logs.enqueue(log);
           
        } catch (error) {
            if(error instanceof QueueFullError){
                this.drainLogs();
                this.#logs.enqueue(log);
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
                //done
            }
            
        }
    }

    //auto drain after 200 ms
    start(intervalMs = 200) {
        if (this.#drainTimer !== null) return;          
        this.#drainTimer = setInterval(() => this.drainLogs(), intervalMs);
    }

    //stop the auto drain
    stop() {
        clearInterval(this.#drainTimer);
        this.#drainTimer = null;
        this.drainLogs();                             
    }

}

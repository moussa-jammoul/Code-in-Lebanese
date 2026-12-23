export class QueueFullError extends Error{
    constructor(){
        super("max size reached");
        this.name = "QueueFullError"
    }
}

export class QueueEmptyError extends Error{
    constructor(){
        super("queue is empty");
        this.name = "QueueEmptyError";
    }
}


export class Queue {
    #data = []
    #head = 0; //next item to be removed
    #size = 0;
    #maxsize = 0;
    constructor(size = 50){
        this.#maxsize = size;
    }

    enqueue(data){
        if(this.#size == this.#maxsize){
            throw new QueueFullError();
        }
        const tail = (this.#head + this.#size) % this.#maxsize;
        this.#data[tail] = data;
        this.#size++;
    }

    dequeue(){
        if(this.#size == 0) throw new QueueEmptyError();
        const data = this.#data[this.#head];
        this.#data[this.#head] = undefined; // release the slot so the old log can be garbage collected
        this.#head = (this.#head + 1) % this.#maxsize;
        this.#size -= 1;
        return data;
    }


}

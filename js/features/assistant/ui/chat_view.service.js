import { OutPutService } from "../../../../core/utils/outputsServices.js";
import { Sender } from "../utils/sender.js";

//for css , so each have different ui  position
const SENDER_CLASS = {
    [Sender.USER]: "assistant__message--user",
    [Sender.ASSISTANT]: "assistant__message--reply",
};


export class ChatViewService extends OutPutService {
    #messagesElement;//for the messages
    #emptyElement;//for the logo + texts before a chat exist

  
    constructor({ messages, empty }) {
        super();
        this.#messagesElement = messages;
        this.#emptyElement = empty;
    }

    clear(message){
       
            this.#messagesElement.replaceChildren(); 
            this.#emptyElement.hidden = false;   
            return; 
        
    }


    appendOutputText(message) {    
        this.appendOutputListOfText([message]);
    }

    
    appendOutputListOfText(messages) {
        if (messages.length === 0) return;

        this.#emptyElement.hidden = true; 
        this.#messagesElement.append(...messages.map((message) => this.#createMessageElement(message)));
        this.#scrollToBottom();
    }

    
    #createMessageElement(message) {
        const element = document.createElement("div");
        element.className = `assistant__message ${SENDER_CLASS[message.sender]}`;
        element.textContent = message.content; 
        return element;
    }

    #scrollToBottom() {
        const scrollBox = this.#messagesElement.parentElement; 
        scrollBox.scrollTop = scrollBox.scrollHeight;
    }
}

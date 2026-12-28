import { Sender } from "./sender.js";


export class ChatMessage {
    constructor(sender, content) {
        if (!Object.values(Sender).includes(sender)) {
            throw new Error(`unknown sender: ${sender}`);
        }
        this.sender = sender;
        this.content = content;
    }
}

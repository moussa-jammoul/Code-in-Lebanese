// Holds the conversation, in order
export class ChatList {
    #messages = [];

    add(message) {
        this.#messages.push(message);
    }

    addList(messages) {
        this.#messages.push(...messages);
    }

    clear() {
        this.#messages = [];
    }

    getAll() {
        return [...this.#messages]; 
    }
}

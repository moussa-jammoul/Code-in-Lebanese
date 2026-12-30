
import { ChatList } from "../utils/chat_list.js";
import { ChatMessage } from "../utils/chat_message.js";
import { Sender } from "../utils/sender.js";

export const AvailableCommands = [
  "clear",
  "doc",
  "translate",
  "keys",
  "example",
  "clear-terminal",
  "help",
];

export class ChatService {
    #chats = new ChatList();
    #commandsService;
    #outputService;

   
    #commands = {
        "clear": () => this.#clearChat(),
        "doc": () => this.#reply(this.#commandsService.getDoc()),
        "translate": () => this.#replyWithTranslation(),
        "keys" : ()=>this.#replyWithKeyWords(),
        "example" : ()=>this.#replyWithExample(),
        "clear-terminal":()=>this.#replyTerminalCleared(),
        "help": () =>this.#replyHelp(), 
    };

    constructor(outputService, commandsService) {
        this.#outputService = outputService;
        this.#commandsService = commandsService;
    }

    addMessage(message) {
        this.#chats.add(message);
        this.#outputService.appendOutputText(message);
        this.#runCommand(message.content);
    }

    addMessages(messages) {
        this.#chats.addList(messages);
        this.#outputService.appendOutputListOfText(messages);
    }

    #runCommand(commandName) {
        commandName = commandName.toLowerCase();
        
        if (!Object.hasOwn(this.#commands, commandName)) {
            this.#reply("Command not found", "Run /help for more information");
            return;
        }
        this.#commands[commandName]();
    }

    
    #reply(...texts) {
        this.addMessages(texts.map((text) => new ChatMessage(Sender.ASSISTANT, text)));
    }

    #replyWithTranslation() {
        const translatedCode = this.#commandsService.translateEditorCode();
        this.#reply(translatedCode || "The editor is empty");
    }
    #replyWithKeyWords(){
        this.#reply(...this.#commandsService.getKeywords());
    }
    #replyWithExample(){
        this.#commandsService.addAndRunAnExample();
        this.#reply("Check your Editor and Terminal !");
    }
    #replyTerminalCleared(){
        this.#commandsService.clearTerminal();
        this.#reply("Terminal Cleared");
    }
    #replyHelp(){
        const data = this.#commandsService.getCommandDescriptions();
        this.#reply(...data);
    }

   
    #clearChat() {
        this.#chats.clear();
        this.#outputService.clear();
    }
}

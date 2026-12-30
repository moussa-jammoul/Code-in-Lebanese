// The LOGIC behind the commands nothing here prints or replies
// every method only returns its result, and ChatService decides how to show it.
import { getDocumentation } from "../data/documentation.js";
import { KEYWORDS } from "../../code/translator/utils/rules/rules.js";
import { codeExample } from "../data/code_example.js";
import { compileAndRun } from "../../code/executable/service/runner.js";
import { COMMANDS_TASKS } from "../data/help_methods.js";
import { AVAILABLE_RULES } from "../../code/translator/utils/rules/available_rules.js";

export class AssistantCommands {
    #editorService;
    #translateService;
    #terminalService;
    #runButton;

    constructor(editorService, translateService , terminalService ,runButton) {
        this.#editorService = editorService;
        this.#translateService = translateService;
        this.#terminalService = terminalService;
        this.#runButton = runButton;
    }

    
    getDoc() {
        return getDocumentation();
    }
    
    clearTerminal(){
        this.#terminalService.clearText();
    }
    getCommandDescriptions() {
        return Object.entries(COMMANDS_TASKS).map(
              ([commandName, job]) => `${commandName} : ${job}`
        );
}

    addAndRunAnExample(){
        let code = codeExample();
        this.#editorService.replaceText(code);
        this.#runButton.click();
    }
    
    getKeywords() {
        let data = [];
        for (const [meaning, related] of Object.entries(AVAILABLE_RULES)) {
            let meaningAliases = `${meaning} : ${JSON.stringify(related)}`;
            data.push(meaningAliases);
        }

        return data;
            
    }

    translateEditorCode() {
        const code = this.#editorService.getCurrentText();
        if (code.trim() === "") return "";

        return this.#translateService.parseCode(code);
    }
}

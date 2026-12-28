
import { mountAssistantPanel } from "./features/assistant/ui/assistant_panel.view.js";
import { ChatViewService } from "./features/assistant/ui/chat_view.service.js";
import { ChatService } from "./features/assistant/service/chats_service.js";
import { ChatMessage } from "./features/assistant/utils/chat_message.js";
import { Sender } from "./features/assistant/utils/sender.js";
import { AssistantCommands } from "./features/assistant/utils/commands.js";
import { EditorService } from "./features/editor/service/editor.service.js";
import { mountEditorView } from "./features/editor/ui/editor.view.js";
import { mountRunButtonView } from "./features/code/executable/ui/runbutton.view.js";
import { TranslateService } from "./features/code/translator/service/translate.js";
import { vectorizeAllRULES } from "./features/code/translator/utils/rules/load_vectors_for_rules.js";

import { TerminalService } from "./features/terminal/service/terminal.service.js";
import { mountTerminalView } from "./features/terminal/ui/terminal.view.js";

const editorService = new EditorService("Code in Lebanese!");

//before running anything ,vectorize all stored rules one time
// (to be passed to matchKeyword(word, VECTORS_INDEX) by the translate service)
export const VECTORS_INDEX = vectorizeAllRULES();

mountEditorView(
    {
        textareaElement: document.getElementById("editor-input"),
        lineNumbersElement: document.getElementById("editor-gutter"),
        undoButtonElement: document.getElementById("undo-button"),
    },
    editorService
);

const terminalService = new TerminalService();
mountTerminalView(
    {
        outputElement: document.getElementById("terminal-output"),
        scrollContainerElement: document.getElementById("terminal"),
    },
    terminalService
);

const translateService = new TranslateService();

let runButton = document.getElementById("run-button");
mountRunButtonView(
    editorService,
    terminalService,
    translateService,
    runButton
);


const assistantPanelElements = mountAssistantPanel(document.getElementById("assistant__panel"), {
   
    onSend: (text) => chatService.addMessage(new ChatMessage(Sender.USER, text)),
});

const chatService = new ChatService(
    new ChatViewService(assistantPanelElements),
    new AssistantCommands(editorService, translateService , terminalService , runButton)
);









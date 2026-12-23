// Composition root: creates services, mounts views. No feature logic here.
import { EditorService } from "./features/editor/service/editor.service.js";
import { mountEditorView } from "./features/editor/ui/editor.view.js";
import { mountRunButtonView } from "./features/intrepter/executable/ui/runbutton.view.js";
import { TranslateService } from "./features/intrepter/translator/service/translate.js";
import { vectorizeAllRULES } from "./features/intrepter/translator/utils/rules/load_vectors_for_rules.js";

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

const terminalService = new TerminalService(); // starts empty
mountTerminalView(
    {
        outputElement: document.getElementById("terminal-output"),
        scrollContainerElement: document.getElementById("terminal"),
    },
    terminalService
);

const translateService = new TranslateService();

mountRunButtonView(
    editorService,
    terminalService,
    translateService,
    document.getElementById("run-button")
);

// TODO: the Run button (#run-button) has no behavior yet.
// It will be wired when the "run" feature is added (js/features/run/...).









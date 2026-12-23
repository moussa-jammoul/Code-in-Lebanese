// Editor logic. Knows nothing about the DOM. Uses utils only.
import { countLinesInText, createSequenceFromOneTo } from "../utils/lines.js";
import { BoundedStack } from "../utils/bounded-stack.js";
import {
    findChangeBetweenTexts,
    createOppositeChange,
    applyChangeToText,
} from "../utils/changes.js";

const MAXIMUM_UNDO_HISTORY_SIZE = 100;

export class EditorService {
    #currentText;
    #undoHistoryStack = new BoundedStack(MAXIMUM_UNDO_HISTORY_SIZE); // holds OPPOSITE changes

    constructor(initialText = "") {
        this.#currentText = initialText;
        
    }

    getCurrentText() {
        return this.#currentText;
    }

    // Called when the user edits the text.
    // Stores the opposite of what they did, then updates the current text.
    recordTextEdit(newText) {
        if (newText === this.#currentText) return;

        const changeMadeByUser = findChangeBetweenTexts(this.#currentText, newText);
        this.#undoHistoryStack.pushItem(createOppositeChange(changeMadeByUser));
        this.#currentText = newText;
    }

    // Pops the newest opposite change and applies it.
    // Returns where the caret should go, or null if there is nothing to undo.
    undoLastEdit() {
        const oppositeChange = this.#undoHistoryStack.popNewestItem();
        if (!oppositeChange) return null;

        this.#currentText = applyChangeToText(this.#currentText, oppositeChange);
        return {
            caretPosition: oppositeChange.startIndex + oppositeChange.insertedText.length,
        };
    }

    hasEditsToUndo() {
        return this.#undoHistoryStack.getItemCount() > 0;
    }

    getLineNumbersForCurrentText() {
        return createSequenceFromOneTo(countLinesInText(this.#currentText));
    }
}

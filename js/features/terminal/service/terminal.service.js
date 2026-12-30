// Terminal logic. Owns the "current output" data. Knows nothing about the DOM.
import { OutPutService } from "../../../../core/utils/outputsServices.js";
import {
    splitTextIntoLines,
    keepLinesContainingText,
    appendTextAsNewLine,
} from "../utils/text.js";

export class TerminalService extends OutPutService {
    #currentOutputText;
    #visibleTextFilter = "";
    #changeListeners = new Set();

    constructor(initialOutputText = "") {
        super();
        this.#currentOutputText = initialOutputText;
    }

    // Appends text to the current output.
    appendOutputText(textToAppend) {
        this.#currentOutputText = appendTextAsNewLine(this.#currentOutputText, textToAppend);
        this.#notifyAllChangeListeners();
    }

    appendOutputListOfText(listOfTextToAppend){
        for (textToAppend of listOfTextToAppend){
             this.#currentOutputText = appendTextAsNewLine(this.#currentOutputText, textToAppend);
             this.#notifyAllChangeListeners();
        }
    }

    clearText(){
        this.#currentOutputText = "";
        this.#notifyAllChangeListeners();

    }

    // Only lines containing this text are visible ("" = show all lines).
    setVisibleTextFilter(filterText) {
        this.#visibleTextFilter = filterText;
        this.#notifyAllChangeListeners();
    }

    getVisibleOutputLines() {
        const allOutputLines = splitTextIntoLines(this.#currentOutputText);
        return keepLinesContainingText(allOutputLines, this.#visibleTextFilter);
    }

    // The UI subscribes to re-render whenever the output or the filter changes.
    // Returns a function that cancels the subscription.
    subscribeToChanges(listenerFunction) {
        this.#changeListeners.add(listenerFunction);
        return () => this.#changeListeners.delete(listenerFunction);
    }

    #notifyAllChangeListeners() {
        this.#changeListeners.forEach((listenerFunction) => listenerFunction());
    }
}

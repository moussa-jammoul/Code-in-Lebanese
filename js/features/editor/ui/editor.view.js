// Editor UI. Touches the DOM and talks to the service only.

export function mountEditorView(
    { textareaElement, lineNumbersElement, undoButtonElement },
    editorService
) {
    function renderLineNumbers() {
        lineNumbersElement.textContent = editorService.getLineNumbersForCurrentText().join("\n");
        lineNumbersElement.scrollTop = textareaElement.scrollTop;
    }

    function updateUndoButtonEnabledState() {
        undoButtonElement.disabled = !editorService.hasEditsToUndo();
    }

    function undoLastEditAndRefreshScreen() {
        const undoResult = editorService.undoLastEdit();
        if (!undoResult) return;

        textareaElement.value = editorService.getCurrentText();
        textareaElement.setSelectionRange(undoResult.caretPosition, undoResult.caretPosition);
        textareaElement.focus();
        renderLineNumbers();
        updateUndoButtonEnabledState();
    }

    // The user typed, pasted or deleted something
    textareaElement.addEventListener("input", () => {
        editorService.recordTextEdit(textareaElement.value);
        renderLineNumbers();
        updateUndoButtonEnabledState();
    });

   
    textareaElement.addEventListener("keydown", (keyboardEvent) => {
        const isCtrlOrCmdPressed = keyboardEvent.ctrlKey || keyboardEvent.metaKey;
        const pressedKey = keyboardEvent.key.toLowerCase();
        const isUndoShortcut =
            isCtrlOrCmdPressed && pressedKey === "z" && !keyboardEvent.shiftKey;
        const isRedoShortcut =
            isCtrlOrCmdPressed &&
            (pressedKey === "y" || (pressedKey === "z" && keyboardEvent.shiftKey));

        if (isUndoShortcut) {
            keyboardEvent.preventDefault();
            undoLastEditAndRefreshScreen();
        } else if (isRedoShortcut) {
            keyboardEvent.preventDefault();//not supported yet
        }
    });

    // Catches undo/redo triggered from the context menu or the OS
    textareaElement.addEventListener("beforeinput", (beforeInputEvent) => {
        if (beforeInputEvent.inputType === "historyUndo") {
            beforeInputEvent.preventDefault();
            undoLastEditAndRefreshScreen();
        } else if (beforeInputEvent.inputType === "historyRedo") {
            beforeInputEvent.preventDefault();
        }
    });

    undoButtonElement.addEventListener("click", undoLastEditAndRefreshScreen);

    // Keep line numbers aligned while scrolling
    textareaElement.addEventListener("scroll", () => {
        lineNumbersElement.scrollTop = textareaElement.scrollTop;
    });

    textareaElement.value = editorService.getCurrentText();
    renderLineNumbers();
    updateUndoButtonEnabledState();
}

// Editor UI. Touches the DOM and talks to the service only.

export function mountEditorView(
  { textareaElement, lineNumbersElement, undoButtonElement, recommandationService = null },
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
    resetRecommendations();
  }

  
  function isCaretBoxOpen() {
    return Boolean(recommandationService?.caretBox?.isOpen);
  }

  function handleTypedInputForRecommendations(inputEvent) {
    if (!recommandationService) return;

    if (inputEvent.inputType === "insertText" && inputEvent.data?.length === 1) {
      recommandationService.appendCurrentWordAndReturnNewRecommandations(inputEvent.data);
    } else if (inputEvent.inputType === "deleteContentBackward") {
      recommandationService.removeLastCharAndReturnNewRecommandations();
    } else {
      // Paste, line break, or other non-single-char edits
      recommandationService.resetCurrentWord();
    }
  }

  function hideCaretBox() {
    if (!recommandationService?.caretBox) return;
    recommandationService.caretBox.hide();
  }

  function moveCaretBox() {
    if (!recommandationService?.caretBox) return;
    recommandationService.caretBox.move();
  }

  function resetRecommendations() {
    if (!recommandationService) return;
    recommandationService.resetCurrentWord();
  }

  function acceptTopRecommendation() {
    if (!recommandationService) return;
    const suggestion = recommandationService.getTopMatch();
    if (!suggestion) return;

    const typed = recommandationService.getCurrentWord();
    const restOfWord = suggestion.slice(typed.length);

    textareaElement.setRangeText(
      restOfWord,
      textareaElement.selectionStart,
      textareaElement.selectionEnd,
      "end"
    );
    editorService.recordTextEdit(textareaElement.value);
    renderLineNumbers();
    updateUndoButtonEnabledState();
    resetRecommendations();
  }

  

  // The user typed, pasted or deleted something
  textareaElement.addEventListener("input", (inputEvent) => {
    editorService.recordTextEdit(textareaElement.value);
    renderLineNumbers();
    updateUndoButtonEnabledState();
    handleTypedInputForRecommendations(inputEvent);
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
      return;
    } else if (isRedoShortcut) {
      keyboardEvent.preventDefault(); // not supported yet
      return;
    }

    if (!isCaretBoxOpen()) return;

    if (keyboardEvent.key === "Escape") {
      hideCaretBox();
    } else if (
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(keyboardEvent.key)
    ) {
      resetRecommendations();
    } else if (keyboardEvent.key === "Tab") {
      keyboardEvent.preventDefault();
      acceptTopRecommendation();
    }
  });

  textareaElement.addEventListener("beforeinput", (beforeInputEvent) => {
    if (beforeInputEvent.inputType === "historyUndo") {
      beforeInputEvent.preventDefault();
      undoLastEditAndRefreshScreen();
    } else if (beforeInputEvent.inputType === "historyRedo") {
      beforeInputEvent.preventDefault();
    }
  });

  textareaElement.addEventListener("click", resetRecommendations);
  textareaElement.addEventListener("blur", hideCaretBox);

  undoButtonElement.addEventListener("click", undoLastEditAndRefreshScreen);

  
  textareaElement.addEventListener("scroll", () => {
    lineNumbersElement.scrollTop = textareaElement.scrollTop;
    moveCaretBox();
  });
  window.addEventListener("resize", moveCaretBox);
  window.addEventListener("scroll", moveCaretBox);

  // copies the service's text onto the screen
  function refreshScreen() {
    textareaElement.value = editorService.getCurrentText();
    renderLineNumbers();
    updateUndoButtonEnabledState();
    resetRecommendations();
  }

  // a command replaced the text -> redraw
  editorService.subscribeToTextReplaced(refreshScreen);

  refreshScreen(); // first draw
}

export function mountAssistantRecommendation({ textArea, recommendationService = null }) {
  function isCaretBoxOpen() {
    return Boolean(recommendationService?.caretBox?.isOpen);
  }

  function handleTypedInput(inputEvent) {
    if (!recommendationService) return;

    if (inputEvent.inputType === "insertText" && inputEvent.data?.length === 1) {
      recommendationService.appendCurrentWordAndReturnNewRecommandations(inputEvent.data);
    } else if (inputEvent.inputType === "deleteContentBackward") {
      recommendationService.removeLastCharAndReturnNewRecommandations();
    } else {
      recommendationService.resetCurrentWord();
    }
  }

  function acceptTopRecommendation() {
    if (!recommendationService) return;
    const suggestion = recommendationService.getTopMatch();
    if (!suggestion) return;

    const typed = recommendationService.getCurrentWord();
    const restOfWord = suggestion.slice(typed.length);

    textArea.setRangeText(
      restOfWord,
      textArea.selectionStart,
      textArea.selectionEnd,
      "end"
    );
    textArea.dispatchEvent(new Event("input")); 
    recommendationService.resetCurrentWord();
  }

  function hideCaretBox() {
    if (!recommendationService?.caretBox) return;
    recommendationService.caretBox.hide();
  }

  function moveCaretBox() {
    if (!recommendationService?.caretBox) return;
    recommendationService.caretBox.move();
  }

  function resetRecommendations() {
    if (!recommendationService) return;
    recommendationService.resetCurrentWord();
  }


  textArea.addEventListener("input", handleTypedInput);
  textArea.addEventListener("click", resetRecommendations);
  textArea.addEventListener("blur", hideCaretBox);
  textArea.addEventListener("scroll", moveCaretBox);

  textArea.addEventListener("keydown", (event) => {
    if (!isCaretBoxOpen()) return;

    if (event.key === "Escape") {
      hideCaretBox();
    } else if (
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End" , "Enter"].includes(event.key)
    ) {
      resetRecommendations();
    } else if (event.key === "Tab") {
      event.preventDefault();
      acceptTopRecommendation();
    }
  });

  window.addEventListener("resize", moveCaretBox);
  window.addEventListener("scroll", moveCaretBox);
}
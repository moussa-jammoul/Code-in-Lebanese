// Terminal UI. Touches the DOM and talks to the service only.

export function mountTerminalView({ outputElement, scrollContainerElement }, terminalService) {
    function renderVisibleOutputLines() {
        const lineElements = terminalService.getVisibleOutputLines().map((lineText) => {
            const lineElement = document.createElement("div");
            lineElement.className = "terminal__line";
            lineElement.textContent = lineText;
            return lineElement;
        });

        outputElement.replaceChildren(...lineElements);
        scrollContainerElement.scrollTop = scrollContainerElement.scrollHeight; // stick to the bottom
    }

    terminalService.subscribeToChanges(renderVisibleOutputLines);
    renderVisibleOutputLines();
}

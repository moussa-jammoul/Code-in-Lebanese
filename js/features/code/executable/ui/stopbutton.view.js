function mountStopButtonView(button) {
    //to the current model of execution , we have no way to kill the task but this , especially that the user code use
    //DOM to commmunicate with the terminal , so we can't use web worker
    button.onclick = () => location.reload();
}

export function showStopButton() {
    const button = document.createElement("button"); 
    button.type = "button";
    button.className = "button";                    
    button.textContent = "Stop";

    mountStopButtonView(button);                   

    
    document.querySelector(".window__actions").appendChild(button);

    return {
        dispose() {
            button.remove();
        },
    };
}

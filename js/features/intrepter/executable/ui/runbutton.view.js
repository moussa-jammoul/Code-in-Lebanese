import { compileAndRun } from "../service/runner.js";

export function mountRunButtonView(editorService,terminalService , translateService ,button) {
    button.addEventListener("click",()=>{
        console.log("clicked!");
        compileAndRun(terminalService,editorService,translateService);
    }
    );
}
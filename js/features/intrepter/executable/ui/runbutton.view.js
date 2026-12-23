import { compileAndRun } from "../service/runner.js";

export function mountRunButtonView(editorService,terminalService , translateService ,button) {
    button.addEventListener("click", async ()=>{
        console.log("clicked!");
        button.disabled = true; // no second run while this one is still going
        try {
            await compileAndRun(terminalService,editorService,translateService);
        } finally {
            button.disabled = false;
        }
    }
    );
}

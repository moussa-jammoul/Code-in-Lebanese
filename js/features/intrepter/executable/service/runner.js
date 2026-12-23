import { runTranslatedCode } from "../utils/exec.js";
import { sessionTerminated } from "../utils/sessionTerminal.js";

export async function compileAndRun(terminalService , editorService , translateService) {
    let codeRawText = editorService.getCurrentText();
    console.log(codeRawText);
    let code = translateService.parseCode(codeRawText);
    console.log(code);
    await runTranslatedCode(code , terminalService);
    sessionTerminated("Used Lebanese translator to execute",terminalService);
    
}
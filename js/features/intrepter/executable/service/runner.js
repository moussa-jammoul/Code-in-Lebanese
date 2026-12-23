import { runTranslatedCode } from "../utils/exec.js";
import { sessionTerminated } from "../utils/sessionTerminal.js";

export function compileAndRun(terminalService , editorService , translateService) {
    let codeRawText = editorService.getCurrentText();
    console.log(codeRawText);
    let code = translateService.parseCode(codeRawText);
    console.log(code);
    let logsText = runTranslatedCode(code);
    console.log(logsText);

    terminalService.appendOutputText(logsText);
    sessionTerminated("Used Lebanese translator to execute",terminalService);
    
}
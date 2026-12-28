import { runTranslatedCode } from "../utils/exec.js";
import { sessionTerminated } from "../utils/sessionTerminal.js";
import { InjectCodeServiceDefault } from "./injectdefaultCode.js";

export async function compileAndRun(terminalService , editorService , translateService ) {
    let codeRawText = editorService.getCurrentText();
    console.log(codeRawText);
    let code = translateService.parseCode(codeRawText);
    console.log(code);
    let injectionService = new InjectCodeServiceDefault();
    await runTranslatedCode(code , terminalService , injectionService );
    sessionTerminated("Used Lebanese translator to execute",terminalService);
    
}
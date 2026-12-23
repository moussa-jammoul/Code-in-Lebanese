export function sessionTerminated(message = null , terminalService) {
    let messageTermination = "\n------------------------------------\nterminal message";

    if(message !== null){
        messageTermination += "\n"+ message ;
    }
    messageTermination +=  "\n------------------------------------\n";

    terminalService.appendOutputText(messageTermination);
}
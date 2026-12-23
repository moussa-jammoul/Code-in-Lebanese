// a service used to inject code into the user original code after translating phase

export class InjectCodeServiceInternface {
    constructor(){}

    handleInjection(code){
        throw new Error("can't use an internface");
    }
}
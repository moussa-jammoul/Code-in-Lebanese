// Turns everything passed to console.log(...) into ONE string, like the real console does.

function formatLogArgument(argument) {
    if (typeof argument === "string") return argument;

    if (argument instanceof Error) return `${argument.name}: ${argument.message}`;

    if (typeof argument === "object" && argument !== null) {
        try {
            return JSON.stringify(argument);
        } catch {
            return String(argument); 
        }
    }

    return String(argument);
}


export function joinLogArguments(logArguments) {
    return logArguments.map(formatLogArgument).join(" ");
}

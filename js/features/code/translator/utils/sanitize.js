export function sanitizeWord(word) {
    return word
        .toLowerCase()
        .replace(/3/g, "a")
        .replace(/7/g, "h")
        .replace(/8/g, "gh")
        .replace(/5/g, "kh")
        .replace(/6/g, "t")
        .replace(/9/g, "s")
        .replace(/2/g, "")
        .replace(/ou|oo/g, "u")
        .replace(/ee|ey|y/g, "i")
        .replace(/e/g, "a")
        .replace(/(.)\1+/g, "$1");
}
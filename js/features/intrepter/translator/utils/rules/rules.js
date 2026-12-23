export const KEYWORDS = {
    // ── Variables & Constants ─────────────────────────────────────
    let: {
        js: "let",
        aliases: ["hot", "khali",  "hotole"]
    },
    const: {
        js: "const",
        aliases: ["sabat", "sebet" , "mabitghair"]
    },

    // ── Output / Input ─────────────────────────────────────────────
    print: {
        js: "console.log",
        aliases: ["atba", "taba", "tba", "aktob", "farjina", "farjini" ]
    },

    // ── Control Flow ───────────────────────────────────────────────
    if: {
        js: "if",
        aliases: ["iza", "aza", "idha", "law"]
    },
    else: {
        js: "else",
        aliases: ["wala", "ghair" ,"eza_la"]
    },
    switch: {
        js: "switch",
        aliases: ["fhas", "afhas", "hasab"]
    },
    case: {
        js: "case",
        aliases: ["hala"]
    },
    default: {
        js: "default",
        aliases: ["asli", "asla"]
    },

    // ── Loops ──────────────────────────────────────────────────────
    while: {
        js: "while",
        aliases: ["talama", "talma", "tlama", "talamah"]
    },
    for: {
        js: "for",
        aliases: ["karar", "karir"]
    },
    break: {
        js: "break",
        aliases: ["tla"]
    },
    continue: {
        js: "continue",
        aliases: ["kamil"]
    },

    // ── Functions ──────────────────────────────────────────────────
    function: {
        js: "function",
        aliases: ["amol", "aomol" , "amal"]
    },
    return: {
        js: "return",
        aliases: ["raja" , "rajea"]
    },
    await : {
        js:"await",
        aliases: ["ntor" , "ru" , "ntora"]
    },
    // ── Booleans & Empty Values ────────────────────────────────────
    true: {
        js: "true",
        aliases: ["sah", "mazbut", "mazbot"]
    },
    false: {
        js: "false",
        aliases: ["ghalat", "msh_mazbut"]
    },
    null: {
        js: "null",
        aliases: ["fadi", "fadia"]
    },
    undefined: {
        js: "undefined",
        aliases: ["mish_maraf", "ghair_maraf", "majhul", "msh_maruf"]
    },

    new: {
        js: "new",
        aliases: ["jdid", "jdad"]
    },

    // ── Logical Operators ──────────────────────────────────────────
    and: {
        js: "&&",
        aliases: ["kaman", "kamana"]
    },
    or: {
        js: "||",
        aliases: ["aw"]
    },
    not: {
        js: "!",
        aliases: ["mash", "mish", "mch"]
    },

    // ── Comparisons ────────────────────────────────────────────────
    equal: {
        js: "===",
        aliases: ["batsawa", "btsawa", "bisawi", "bisawa", "tusawi", "isawi", "isawa", "mtsawa", "mitl", "matal"]
    },
    notEqual: {
        js: "!==",
        aliases: ["mish_batsawa", "ma_batsawa", "la_tusawi", "mish_mitl", "ghair_musawi" , "er"]
    },
    greater: {
        js: ">",
        aliases: ["akbar", "akbar_man", "akbar_min", "aktar"]
    },
    smaller: {
        js: "<",
        aliases: ["asghar", "azghar", "asghar_man"]
    },
    greaterOrEqual: {
        js: ">=",
        aliases: ["akbar_aw_batsawa", "akbar_aw_tusawi", "akbar_aw_isawi", "akbar_isawi"]
    },
    smallerOrEqual: {
        js: "<=",
        aliases: ["asghar_aw_batsawa", "asghar_aw_tusawi", "asghar_aw_isawi", "asghar_isawi"]
    },

    // ── Math Operators ─────────────────────────────────────────────
    plus: {
        js: "+",
        aliases: ["zad", "zaid", "jma", "ajma"]
    },
    minus: {
        js: "-",
        aliases: ["nas", "naqas", "nakas", "atrah", "shil"]
    },
    times: {
        js: "*",
        aliases: ["darb", "adrob", "drob"]
    },
    divide: {
        js: "/",
        aliases: ["asma", "qasma", "kasma", "asam", "asom"]
    },
    mod: {
        js: "%",
        aliases: ["bai", "baqi", "baki", "bee"]
    },

    // ── Error Handling ─────────────────────────────────────────────
    try: {
        js: "try",
        aliases: ["jarab" , "jareb"]
    },
    catch: {
        js: "catch",
        aliases: ["amsak", "lot", "lat", "laqat", "shuf_ghalat", "msok"]
    },
    throw: {
        js: "throw",
        aliases: ["armi", "arma", "zit", "zat", "kab" ,"keb"]
    },

    //async
    wait:{
        js: "new Promise",
        aliases: ["waef"]
    },

    timeout:{
        js: "setTimeout",
        aliases: ["ayer", "ayerle"]
    }
};
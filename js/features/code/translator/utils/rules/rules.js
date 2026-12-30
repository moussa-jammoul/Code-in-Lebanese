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
        aliases: ["eza", "law"]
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
   
    return: {
        js: "return",
        aliases: ["raja" , "rajea"]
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
        aliases: ["kamen" , "kamena"]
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
        aliases: ["mish_batsawa", "ma_batsawa", "la_tusawi", "mish_mitl", "ghair_musawi" , "gher"]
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
        aliases: ["zad", "jma", "ajma" , "zid" , "zed"]
    },
    minus: {
        js: "-",
        aliases: ["nas", "naes", "nakas", "atrah", "shil"]
    },
    times: {
        js: "*",
        aliases: ["darb", "adrob", "drob"]
    },
    divide: {
        js: "/",
        aliases: ["asma", "osome" , "kasma", "asom"]
    },
    mod: {
        js: "%",
        aliases: ["bai", "baqi", "baki", "bee"]
    },

    // ── Error Handling ─────────────────────────────────────────────
    try: {
        js: "try",
        aliases: ["jarib" , "jareb"]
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
    await : {
        js:"await",
        aliases: ["ntor" , "ru" , "ntora"]
    },

    wait:{
        js: "new Promise",
        aliases: ["waef"]
    },

    timeout:{
        js: "setTimeout",
        aliases: ["ayer", "ayerle"]
    },

    //classes and objects
    class: {
        js: "class",
        aliases: ["saf", "sanf", "sonof"]
    },
    constructor: {
        js: "constructor",
        aliases: ["bani", "ebnile" , "amerle"]
    },
    extends: {
        js: "extends",
        aliases: ["waras", "wares" ,"waretne"]       
    },
    super: {
        js: "super",
        aliases: ["abuna" , "jedi" , "baye"]                
    },
    this: {
        js: "this",
        aliases: ["hayda", "hayde"] 
    },
    static: {
        js: "static",
        aliases: ["mshtarak"] 
    },
    get: {
        js: "get",
        aliases: ["jib", "jeb" , "jeble"]   
    },
    set: {
        js: "set",
        aliases: ["hadid"] 
    },

    //list stuff_______________________
    length:{
        js:"length",
        aliases: ["tula" , "arda" , "tulo" , "toul"]
    },

    push:{
        js:"push",
        aliases: ["zedla" ,"zidla" ,"zdla"]
    },
    pop:{
        js:"pop",
        aliases: ["shil_ekher_wehde" , "shil_akhir" , "im_ekher_wehde"]
    },
    find:{
        js:"find",
        aliases: ["fatesh_ala" , "fateshle_ala" , "fateshle"]
    },
    join:{
        js:"join",
        aliases: ["jameon" , "jamele_hene" , "jamele_yehon"]
    }
};
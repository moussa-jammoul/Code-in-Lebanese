//human readable rules ,used inside the recommendations box service , and the assistant keys
export const AVAILABLE_RULES = {
  // ── Variables & Constants ─────────────────────────────────────
  "let": ["hot", "khali", "hotole"],
  "const": ["sebet", "mabitghair"],
  // ── Output / Input ─────────────────────────────────────────────
  "console.log": ["tba3", "ktob" , "farjina", "farjine"],

  // ── Control Flow ───────────────────────────────────────────────
  "if": [ "eza", "law"],
  "else": ["wala", "ghair", "eza_la"],
  "switch": ["fhas", "efhas", "hasab"],
  "case": ["hala"],
  "default": ["asli", "asle"],

  // ── Loops ──────────────────────────────────────────────────────
  "while": ["talama"],
  "for": ["karer", "karir"],
  "break": ["tla3"],
  "continue": ["kamil"],

  // ── Functions ──────────────────────────────────────────────────
  
  "return": ["raje3", "raje3a"],

  // ── Booleans & Empty Values ────────────────────────────────────
  "true": ["sah", "mazbut", "mazbot"],
  "false": ["ghalat", "msh_mazbut"],
  "null": ["fadi", "fade"],
  "undefined": [ "majhul", "msh_ma3ruf"],
  "new": ["jdid"],

  // ── Logical Operators ──────────────────────────────────────────
  "&&": ["kamen","kamena"],
  "||": ["aw"],
  "!": ["mish", "mch"],

  // ── Comparisons ────────────────────────────────────────────────
  "===": ["betsewe", "bisawi", "tusawi", "mitel", "metel"],
  "!==": ["ma_bitsawi", "la_tusawi", "gher"],
  ">": ["akbar", "akbar_men", "akbar_min", "aktar"],
  "<": ["asghar", "azghar", "asghar_man"],
  ">=": ["akbar_aw_batsawa", "akbar_aw_tusawi", "akbar_aw_isawi", "akbar_isawi"],
  "<=": ["asghar_aw_batsawa", "asghar_aw_tusawi", "asghar_aw_isawi", "asghar_isawi"],

  // ── Math Operators ─────────────────────────────────────────────
  "+": ["jma3", "ejma3", "zid", "zed"],
  "-": ["nas", "na2es", "nakes", "atrah", "shil"],
  "*": ["darb", "adrob", "drob"],
  "/": ["2osome", "asom"],
  "%": ["ba2i", "baqi", "baki", "be2e"],

  // ── Error Handling ─────────────────────────────────────────────
  "try": ["jareb"],
  "catch": ["2amsak", "l2ot", "l2at", "msok"],
  "throw": ["2armi", "2arme", "zit", "keb"],

  // ── Async ──────────────────────────────────────────────────────
  "await": ["ntor", "ru2", "ntora"],
  "new Promise": ["wa2ef"],
  "setTimeout": ["3ayer", "3ayerle"],

  // ── Classes and Objects ────────────────────────────────────────
  "class": ["saf", "sonof"],
  "constructor": ["bani", "ebnile", "3amerle"],
  "extends": ["waras", "wares", "waretne"],
  "super": ["abuna", "jedi", "baye"],
  "this": ["hayda", "hayde"],
  "static": ["mushtarak"],
  "get": ["jib", "jeb", "jeble"],
  "set": ["hadid"],

  //___ List stuff ________________________________________________
  "length" : ["tula" , "3arda" , "tulo" , "tul"],
  "push" : ["zedla" ,"zidla"],
  "pop" : ["shil_ekher_wehde" , "shil_akhir" , "2im_ekher_wehde"],
  "find":  ["fatesh_3ala" , "fateshle_3ala" , "fateshle"],
  "join" : ["jame3on" , "jame3le_hene" , "jame3le_yehon"],
};
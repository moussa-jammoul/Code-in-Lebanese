import { isAlphaNumericWithUnderscore } from "./utils/checkIfAlpha.js";
import { matchPattern } from "./utils/matchPattern.js";


export class RecommandationService {
  #listOfKeys = [];
  #currentWord = null;
  #lastMatches = [];
  caretBox = null;

  constructor({ keys, caretBox = null }) {
    this.#listOfKeys = keys;
    this.caretBox = caretBox;
  }

  appendCurrentWordAndReturnNewRecommandations(newChar) {
    if (!isAlphaNumericWithUnderscore(newChar)) {
      this.resetCurrentWord();
      return [];
    }

    if (this.#currentWord != null) {
      this.#currentWord += newChar;
    } else {
      this.#currentWord = newChar;
    }

    return this.#updateAndReturnMatches();
  }

  removeLastCharAndReturnNewRecommandations() {
    if (!this.#currentWord) {
      this.resetCurrentWord();
      return [];
    }

    this.#currentWord = this.#currentWord.slice(0, -1);

    if (this.#currentWord.length === 0) {
      this.resetCurrentWord();
      return [];
    }

    return this.#updateAndReturnMatches();
  }

  getTopMatch() {
    return this.#lastMatches[0] ?? null;
  }

  getCurrentWord() {
    return this.#currentWord ?? "";
  }

  resetCurrentWord() {
    this.#currentWord = null;
    this.#lastMatches = [];
    if (this.caretBox != null) {
      this.caretBox.hide();
    }
  }

  #updateAndReturnMatches() {
    this.#lastMatches = this.#findMatchings();

    if (this.caretBox != null) {
      if (this.#lastMatches.length > 0) {
        this.caretBox.show(this.#lastMatches);
      } else {
        this.caretBox.hide();
      }
    }

    return this.#lastMatches;
  }

  #findMatchings() {
    const listOfMatching = [];
    for (const key of this.#listOfKeys) {
      if (matchPattern(this.#currentWord, key)) {
        listOfMatching.push(key);
      }
    }
    return listOfMatching;
  }
}
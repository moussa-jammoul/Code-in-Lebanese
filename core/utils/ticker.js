export class Ticker {
  #id = null;
  #resolve = null;
  #promise = null;

  constructor(callback, ms) {
    this.callback = callback;
    this.ms = ms;
  }

  start() {
    if (this.#id !== null) return this.#promise; 

    this.#promise = new Promise((resolve) => {
      this.#resolve = resolve;
    });
    this.#id = setInterval(() => this.callback(this), this.ms);
    return this.#promise;
  }

  stop() {
    if (this.#id === null) return;
    clearInterval(this.#id);
    this.#id = null;
    this.#resolve();
  }
}
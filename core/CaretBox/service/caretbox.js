import { getCaretPosition } from "../../utils/getcurrentCapePosition.js";

export class CaretBox {
  #textarea;
  #element = document.createElement("div");

  constructor(textarea) {
    this.#textarea = textarea;
    this.#element.className = "caret-box";
    this.#element.hidden = true;
    document.body.append(this.#element);
  }

  show(texts) {
  const newChildren = texts.map((text) => {
    const newChild = document.createElement("div");
    newChild.className = "caret-box__child";
    newChild.textContent = text;
    return newChild;
  });

  this.#element.replaceChildren(...newChildren);
  this.#element.hidden = false;
  this.move();
}

  move() {
    if (this.#element.hidden) return;
    const { x, y, lineHeight } = getCaretPosition(this.#textarea);
    const maxLeft = window.innerWidth - this.#element.offsetWidth - 8;
    this.#element.style.left = `${Math.max(8, Math.min(x, maxLeft))}px`;
    this.#element.style.top = `${y + lineHeight}px`;
  }

  hide() { this.#element.hidden = true; }
  get isOpen() { return !this.#element.hidden; }
}
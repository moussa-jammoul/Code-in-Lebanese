// Bounded stack (LIFO) with a maximum size.
// When it is full, pushing drops the OLDEST item, then adds the new one.
// Pure data structure: no DOM, no editor knowledge.

export class BoundedStack {
    #maximumItemCount;
    #storedItems = []; // last element = top of the stack (newest item)

    constructor(maximumItemCount) {
        this.#maximumItemCount = maximumItemCount;
    }

    pushItem(newItem) {
        if (this.#storedItems.length >= this.#maximumItemCount) {
            this.#storedItems.shift(); // delete the oldest item
        }
        this.#storedItems.push(newItem);
    }

    // Removes and returns the newest item, or undefined when the stack is empty.
    popNewestItem() {
        return this.#storedItems.pop();
    }

    getItemCount() {
        return this.#storedItems.length;
    }

    removeAllItems() {
        this.#storedItems.length = 0;
    }
}

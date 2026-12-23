// Pure helpers to describe an edit and its opposite.
//
// A change is: { startIndex, removedText, insertedText }
//   "at position `startIndex`, `removedText` was taken out and `insertedText` was put in"
//   typing "a"      -> { startIndex: 3, removedText: "",  insertedText: "a" }
//   deleting "a"    -> { startIndex: 3, removedText: "a", insertedText: ""  }

// Finds what changed between two texts (the unchanged start and end are ignored).
export function findChangeBetweenTexts(textBefore, textAfter) {
    const shorterTextLength = Math.min(textBefore.length, textAfter.length);

    let unchangedStartLength = 0;
    while (
        unchangedStartLength < shorterTextLength &&
        textBefore[unchangedStartLength] === textAfter[unchangedStartLength]
    ) {
        unchangedStartLength++;
    }

    let changeEndInTextBefore = textBefore.length;
    let changeEndInTextAfter = textAfter.length;
    while (
        changeEndInTextBefore > unchangedStartLength &&
        changeEndInTextAfter > unchangedStartLength &&
        textBefore[changeEndInTextBefore - 1] === textAfter[changeEndInTextAfter - 1]
    ) {
        changeEndInTextBefore--;
        changeEndInTextAfter--;
    }

    return {
        startIndex: unchangedStartLength,
        removedText: textBefore.slice(unchangedStartLength, changeEndInTextBefore),
        insertedText: textAfter.slice(unchangedStartLength, changeEndInTextAfter),
    };
}

// The opposite change: added text becomes "delete it", deleted text becomes "put it back".
export function createOppositeChange(change) {
    return {
        startIndex: change.startIndex,
        removedText: change.insertedText,
        insertedText: change.removedText,
    };
}

export function applyChangeToText(text, change) {
    const textBeforeChange = text.slice(0, change.startIndex);
    const textAfterChange = text.slice(change.startIndex + change.removedText.length);
    return textBeforeChange + change.insertedText + textAfterChange;
}

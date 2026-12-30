export function getCaretPosition(textarea) {
  const style = getComputedStyle(textarea);
  const mirror = document.createElement("div");
  const copied = ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "tabSize",
    "paddingTop", "paddingLeft", "paddingRight", "borderTopWidth", "borderLeftWidth", "borderStyle"];
  copied.forEach((name) => (mirror.style[name] = style[name]));
  Object.assign(mirror.style, { position: "absolute", visibility: "hidden", whiteSpace: "pre", top: "0", left: "0" });

  mirror.textContent = textarea.value.slice(0, textarea.selectionStart);
  const marker = document.createElement("span");
  marker.textContent = "\u200b"; 
  mirror.append(marker);
  document.body.append(mirror);

  const box = textarea.getBoundingClientRect();
  const position = {
    x: box.left + marker.offsetLeft + textarea.clientLeft - textarea.scrollLeft,
    y: box.top + marker.offsetTop + textarea.clientTop - textarea.scrollTop,
    lineHeight: parseFloat(style.lineHeight),
  };
  mirror.remove();
  return position;
}
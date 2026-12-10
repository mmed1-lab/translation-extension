(() => {
  const TEXT_INPUT = /^(text|search|url|tel|email)?$/i;

  // Selected text on the page, including inside <input>/<textarea>
  function getSelectedText() {
    const el = document.activeElement;
    if (el && (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && TEXT_INPUT.test(el.type)))) {
      try {
        const { selectionStart: s, selectionEnd: e } = el;
        if (s != null && e > s) return el.value.slice(s, e).trim();
      } catch {}
    }
    return (window.getSelection()?.toString() || "").trim();
  }

  let last = "";
  let timer;

  // Push new selections to the side panel
  function push() {
    const text = getSelectedText();
    if (!text) {
      last = "";
      return;
    }
    if (text === last) return;
    last = text;
    try {
      chrome.runtime.sendMessage({ type: "SELECTION", text })?.catch?.(() => {});
    } catch {
      // extension was reloaded: this old content script is orphaned
    }
  }

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(push, 400);
  };

  ["selectionchange", "mouseup", "keyup"].forEach((evt) =>
    document.addEventListener(evt, schedule, true)
  );

  // Side panel asks for the current selection when it opens
  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg?.type !== "GET_SELECTION") return;
    const text = getSelectedText();
    if (text) sendResponse({ text }); // only answer if this frame has a selection
  });
})();
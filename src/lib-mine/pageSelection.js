// Ask the content script of the active tab for its current selection
export async function getPageSelection() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    if (!tab?.id) return "";
    const res = await chrome.tabs.sendMessage(tab.id, { type: "GET_SELECTION" });
    return res?.text?.trim() || "";
  } catch {
    return ""; // chrome:// pages, Web Store, tab not refreshed yet, etc.
  }
}
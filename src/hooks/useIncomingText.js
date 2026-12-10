import { useEffect, useRef } from "react";
import { getPageSelection } from "../lib-mine/pageSelection";

// Calls onText() whenever new text arrives:
// context menu, live page selection, or the selection present when the panel opens
export function useIncomingText(onText, enabled = true) {
  const callback = useRef(onText);
  useEffect(() => {
    callback.current = onText;
  }, [onText]);

  useEffect(() => {
    if (!enabled) return;

    const emit = (value) => {
      const t = value?.trim();
      if (t) callback.current(t);
    };

    const consumePending = async () => {
      const { pendingText } = await chrome.storage.session.get("pendingText");
      if (!pendingText) return false;
      await chrome.storage.session.remove("pendingText");
      emit(pendingText);
      return true;
    };

    // On open: context-menu text first, otherwise the current page selection
    (async () => {
      if (!(await consumePending())) emit(await getPageSelection());
    })();

    // Live selection pushed by content.js
    const onMessage = (msg, sender) => {
      if (msg?.type !== "SELECTION") return;
      if (sender.tab && !sender.tab.active) return; // ignore background tabs
      emit(msg.text);
    };

    // Context menu while the panel is already open
    const onChanged = (changes, area) => {
      if (area === "session" && changes.pendingText?.newValue) consumePending();
    };

    chrome.runtime.onMessage.addListener(onMessage);
    chrome.storage.onChanged.addListener(onChanged);
    return () => {
      chrome.runtime.onMessage.removeListener(onMessage);
      chrome.storage.onChanged.removeListener(onChanged);
    };
  }, [enabled]);
}
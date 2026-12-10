chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "translate-darija",
    title: "Translate to Darija",
    contexts: ["selection"],
  });
  // Clicking the toolbar icon also opens the side panel
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "translate-darija") return;

  // Must be called directly in the click handler (user gesture), before any await
  chrome.sidePanel.open({ tabId: tab.id });

  // Hand the selected text to the side panel
  chrome.storage.session.set({ pendingText: info.selectionText });
});
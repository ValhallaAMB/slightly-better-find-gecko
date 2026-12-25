browser.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== "find-options:open-from-frame" || !sender.frameId || sender.tab?.id === undefined) {
    return;
  }

  return browser.tabs.sendMessage(sender.tab.id, { type: "find-options:open" }, { frameId: 0 })
    .catch(() => false);
});

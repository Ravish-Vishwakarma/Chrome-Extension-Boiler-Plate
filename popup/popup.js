const status = document.getElementById("status");
const invertButton = document.getElementById("invert-button");
const panelButton = document.getElementById("panel-button");
const notificationButton = document.getElementById("notification-button");
const downloadButton = document.getElementById("download-button");
const tabCount = document.getElementById("tab-count");
const badgeTextInput = document.getElementById("badge-text");
const badgeColorInput = document.getElementById("badge-color");
const setBadgeButton = document.getElementById("set-badge-button");
const tabCountBadgeButton = document.getElementById("tab-count-badge-button");
const clearBadgeButton = document.getElementById("clear-badge-button");

invertButton.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab?.id) {
    status.textContent = "No active tab found.";
    return;
  }

  try {
    const response = await chrome.tabs.sendMessage(tab.id, {
      type: "TOGGLE_INVERSION"
    });
    status.textContent = response?.enabled
      ? "Page colors inverted."
      : "Page colors restored.";
  } catch {
    status.textContent = "Open a normal web page and try again.";
  }
});

panelButton.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (tab?.windowId) {
    await chrome.sidePanel.open({ windowId: tab.windowId });
  }

  window.close();
});

notificationButton.addEventListener("click", async () => {
  const response = await chrome.runtime.sendMessage({ type: "SHOW_NOTIFICATION" });
  status.textContent = response?.ok
    ? "Notification shown."
    : `Notification failed: ${response?.error || "unknown error"}`;
});

downloadButton.addEventListener("click", async () => {
  await chrome.runtime.sendMessage({ type: "DOWNLOAD_SAMPLE" });
  status.textContent = "Sample download requested.";
});

chrome.tabs.query({}).then((tabs) => {
  tabCount.textContent = `${tabs.length} tab${tabs.length === 1 ? "" : "s"} open.`;
});

async function updateBadge(text) {
  const color = badgeColorInput.value;
  const response = await chrome.runtime.sendMessage({
    type: "SET_BADGE",
    text,
    color
  });

  if (!response?.ok) {
    status.textContent = `Badge update failed: ${response?.error || "unknown error"}`;
    return;
  }

  await chrome.storage.sync.set({
    badgeText: text,
    badgeColor: color
  });
  badgeTextInput.value = text;
  status.textContent = text ? `Badge set to "${text}".` : "Badge cleared.";
}

setBadgeButton.addEventListener("click", () => updateBadge(badgeTextInput.value.trim()));
clearBadgeButton.addEventListener("click", () => updateBadge(""));
tabCountBadgeButton.addEventListener("click", async () => {
  const tabs = await chrome.tabs.query({});
  const count = tabs.length > 999 ? "999+" : String(tabs.length);
  await updateBadge(count);
});

chrome.storage.sync.get({ badgeText: "HI", badgeColor: "#1a73e8" }).then((settings) => {
  badgeTextInput.value = settings.badgeText;
  badgeColorInput.value = settings.badgeColor;
});

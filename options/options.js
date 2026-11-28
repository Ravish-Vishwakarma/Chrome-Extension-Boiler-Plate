const enabledInput = document.getElementById("enabled");
const colorInput = document.getElementById("highlight-color");
const badgeTextInput = document.getElementById("badge-text");
const badgeColorInput = document.getElementById("badge-color");
const status = document.getElementById("status");

async function restoreOptions() {
  const settings = await chrome.storage.sync.get({
    enabled: true,
    highlightColor: "#fff3cd",
    badgeText: "HI",
    badgeColor: "#1a73e8"
  });

  enabledInput.checked = settings.enabled;
  colorInput.value = settings.highlightColor;
  badgeTextInput.value = settings.badgeText;
  badgeColorInput.value = settings.badgeColor;
}

async function saveOptions() {
  const settings = {
    enabled: enabledInput.checked,
    highlightColor: colorInput.value,
    badgeText: badgeTextInput.value.trim(),
    badgeColor: badgeColorInput.value
  };
  await chrome.storage.sync.set(settings);

  const response = await chrome.runtime.sendMessage({
    type: "SET_BADGE",
    text: settings.badgeText,
    color: settings.badgeColor
  });
  status.textContent = response?.ok
    ? "Settings saved."
    : `Settings saved, but badge update failed: ${response?.error || "unknown error"}`;
  window.setTimeout(() => {
    status.textContent = "";
  }, 1500);
}

enabledInput.addEventListener("change", saveOptions);
colorInput.addEventListener("change", saveOptions);
badgeTextInput.addEventListener("change", saveOptions);
badgeColorInput.addEventListener("change", saveOptions);

restoreOptions();

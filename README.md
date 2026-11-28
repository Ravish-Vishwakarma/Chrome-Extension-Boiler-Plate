# Chrome Extension Boilerplate

A Manifest V3 Chrome extension starter demonstrating the most common extension surfaces. It is intended to be loaded unpacked and then customized for a real extension.

## Boilerplate features

- Manifest V3 service worker for background/event-driven work
- Popup with page color inversion, tab counting, configurable toolbar badge, notifications, downloads, and side-panel controls
- Persistent settings using `chrome.storage.sync`
- Full options page
- Side panel showing the active tab title and URL
- Content script that can modify the current web page
- Context menus for text and page actions
- Keyboard commands
- Periodic alarms
- Extension action badge
- Chrome runtime messaging between popup, background, options, and content scripts
- Omnibox keyword: type `boiler` in the Chrome address bar

## Project structure

### Root files

- `manifest.json` - The extension manifest: name, version, permissions, entry points, icons, commands, and component declarations.
- `README.md` - Setup instructions, feature documentation, and project structure.

### `background/`

- `service-worker.js` - Runs in the background and handles installation, context menus, alarms, keyboard commands, notifications, downloads, omnibox input, badges, and runtime messages.

### `popup/`

- `popup.html` - Markup for the toolbar popup.
- `popup.css` - Popup layout and button styles.
- `popup.js` - Popup behavior: sends messages to tabs, opens the side panel, counts tabs, creates notifications, and starts downloads.

### `content/`

- `content-script.js` - Runs inside matching web pages. Toggles page color inversion, handles selected text, and listens for settings changes.
- `content.css` - Styles injected into matching pages for inversion and selected-text highlights.

### `options/`

- `options.html` - Markup for the extension settings page.
- `options.css` - Options-page layout and styles.
- `options.js` - Loads and saves settings through `chrome.storage.sync`.

### `sidepanel/`

- `sidepanel.html` - Markup for the browser side panel.
- `sidepanel.css` - Side-panel layout and styles.
- `sidepanel.js` - Reads and refreshes details from the active tab.

### `icons/`

- `16.png` - 16×16 toolbar icon.
- `32.png` - 32×32 high-DPI toolbar icon.
- `48.png` - 48×48 extension-management icon.
- `128.png` - 128×128 installation and store icon.
- `ICON_REQUIREMENTS.txt` - Notes for icon requirements.

## How each Chrome API is used

| API | Usage |
|---|---|
| `chrome.action` | Toolbar popup and badge |
| `chrome.storage.sync` | Shared persistent settings |
| `chrome.tabs` | Query tabs, communicate with content scripts, open the omnibox result |
| `chrome.runtime` | Message passing and extension lifecycle |
| `chrome.contextMenus` | Text-selection and page context-menu actions |
| `chrome.commands` | Toolbar popup and page-inversion keyboard shortcuts |
| `chrome.alarms` | Periodic background heartbeat |
| `chrome.notifications` | Desktop notification example |
| `chrome.downloads` | Generate a sample text download |
| `chrome.scripting` | Permission declaration for injected behavior |
| `chrome.sidePanel` | Open and display the side panel |
| `chrome.omnibox` | Address-bar integration using the `boiler` keyword |

## Try the examples

1. Click the toolbar icon and try **Invert page colors**, **Open side panel**, **Show notification**, or **Download sample text**.
2. Select text on a web page, right-click, and choose **Highlight selected text**.
3. Press `Alt+Shift+I` to toggle page color inversion.
4. Set a toolbar badge from the popup, use the open-tab count as the badge, or clear it. The badge text and color settings persist.
5. Open the extension options page and change the enabled state, highlight color, or badge defaults.
6. Type `boiler` in the address bar, enter a search term, and press Enter.
7. Right-click a page and select **Open extension side panel**.

## Required icon sizes

- `icons/16.png` - 16×16 pixels
- `icons/32.png` - 32×32 pixels
- `icons/48.png` - 48×48 pixels
- `icons/128.png` - 128×128 pixels

Keep each file as a real PNG at its exact dimensions. Replace placeholders before publishing.

## Load it in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this project folder.

## Files

- `manifest.json` - extension metadata and permissions
- `popup/popup.html` - popup interface
- `popup/popup.css` - popup styles
- `popup/popup.js` - popup behavior
- `icons/` - extension icons

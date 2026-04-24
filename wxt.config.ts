import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'Copy Unlock',
    description: 'Enables text selection, copying, and right-click context menus.',
    permissions: [
      'storage',    // To save the toggle state per domain
      'tabs',       // To get the active tab's URL
      'activeTab'   // For immediate interaction with the current page
    ],
    // Icons for the extension management page & store
    icons: {
      "16": "icon/lock16.png",
      "32": "icon/lock32.png",
      "48": "icon/lock48.png",
      "128": "icon/lock128.png"
    },
    action: {
      default_title: 'Copy Unlock Toggle',
      // Icons for the browser toolbar
      default_icon: {
        "16": "icon/lock16.png",
        "32": "icon/lock32.png",
        "48": "icon/lock48.png",
        "128": "icon/lock128.png"
      }
    }
  }
});
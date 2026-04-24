import { defineBackground } from '#imports';

export default defineBackground(() => {
  const getIconSet = (isEnabled: boolean) => {
    const name = isEnabled ? 'unlock' : 'lock';
    return {
      "16": `icon/${name}16.png`,
      "32": `icon/${name}32.png`,
      "48": `icon/${name}48.png`,
      "128": `icon/${name}128.png`
    };
  };

  const updateIcon = async (tabId: number, urlString?: string) => {
    if (!urlString || urlString.startsWith('chrome:')) return;
    
    try {
      const hostname = new URL(urlString).hostname;
      const { unlockedDomains = [] } = await browser.storage.local.get('unlockedDomains');
      const isEnabled = (unlockedDomains as string[]).includes(hostname);
      
      await browser.action.setIcon({
        tabId,
        path: getIconSet(isEnabled)
      });
    } catch (e) {
      console.error("Icon update failed", e);
    }
  };

  // Sync icon on tab changes
  browser.tabs.onActivated.addListener(async (info) => {
    const tab = await browser.tabs.get(info.tabId);
    updateIcon(info.tabId, tab.url);
  });

  browser.tabs.onUpdated.addListener((tabId, change, tab) => {
    if (change.status === 'complete') updateIcon(tabId, tab.url);
  });

  // Toggle Logic
  browser.action.onClicked.addListener(async (tab) => {
    if (!tab.id || !tab.url) return;

    try {
      const hostname = new URL(tab.url).hostname;
      const { unlockedDomains = [] } = await browser.storage.local.get('unlockedDomains');
      let domains = unlockedDomains as string[];
      
      const isNowEnabled = !domains.includes(hostname);

      if (isNowEnabled) {
        domains.push(hostname);
      } else {
        domains = domains.filter(d => d !== hostname);
      }

      await browser.storage.local.set({ unlockedDomains: domains });
      
      // 1. Update UI
      await browser.action.setIcon({
        tabId: tab.id,
        path: getIconSet(isNowEnabled)
      });

      // 2. Notify Content Script
      // We use a try/catch here because content scripts might not be present on all pages
      const tabId = tab.id as number;
      await browser.tabs.sendMessage(tabId, { 
        action: 'toggle', 
        enabled: isNowEnabled 
      }).catch(() => {
        // Content script might need a reload to start listening
        browser.tabs.reload(tabId);
      });

    } catch (e) {
      console.error("Toggle failed", e);
    }
  });
});


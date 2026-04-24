import { defineContentScript } from '#imports';

export default defineContentScript({
  matches: ['<all_urls>'],
  // CRITICAL: Run before the website's JS loads
  runAt: 'document_start', 
  async main() {
    const hostname = window.location.hostname;
    
    // Type-safe storage retrieval
    const storage = await browser.storage.local.get({ unlockedDomains: [] as string[] });
    const unlockedDomains = storage.unlockedDomains as string[];
    
    if (unlockedDomains.includes(hostname)) {
      unlockNuclear();
    }

    browser.runtime.onMessage.addListener((message) => {
      if (message.action === 'toggle') {
        if (message.enabled) {
          unlockNuclear();
        } else {
          window.location.reload(); 
        }
      }
    });
  }
});

function unlockNuclear() {
  // 1. Nuke JS Event Listeners by catching them at the highest level (Window)
  // in the CAPTURE phase (true), preventing them from reaching the site's scripts.
  const events = ['contextmenu', 'copy', 'cut', 'paste', 'selectstart', 'dragstart', 'mousedown', 'mouseup', 'keydown'];
  events.forEach((ev) => {
    window.addEventListener(ev, (e) => {
      e.stopPropagation();
      e.stopImmediatePropagation(); // Kills any other listeners instantly
      // Notice we DO NOT use e.preventDefault(). We want the default browser action!
    }, true); 
  });

  // 2. Override restrictive CSS dynamically
  const injectCSS = () => {
    if (document.getElementById('wxt-copy-unlock-style')) return;
    const style = document.createElement('style');
    style.id = 'wxt-copy-unlock-style';
    
    // Some sites block clicking entirely with pointer-events: none
    style.textContent = `
      *, *::before, *::after {
        user-select: text !important;
        -webkit-user-select: text !important;
        pointer-events: auto !important;
      }
    `;
    if (document.head || document.documentElement) {
      (document.head || document.documentElement).appendChild(style);
    }
  };

  // Run CSS injection immediately (if possible), and definitely when the DOM is ready
  injectCSS();
  
  // Use a MutationObserver to catch dynamically added elements with inline event handlers
  const observer = new MutationObserver(() => {
    nukeInlineHandlers();
  });
  
  const nukeInlineHandlers = () => {
    const elements = document.querySelectorAll('[oncontextmenu], [oncopy], [onselectstart], [ondragstart]');
    elements.forEach(el => {
      el.removeAttribute('oncontextmenu');
      el.removeAttribute('oncopy');
      el.removeAttribute('onselectstart');
      el.removeAttribute('ondragstart');
    });
  };

  window.addEventListener('DOMContentLoaded', () => {
    injectCSS();
    nukeInlineHandlers();
    
    // Start observing for future changes
    observer.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['oncontextmenu', 'oncopy', 'onselectstart', 'ondragstart']
    });
  });
}

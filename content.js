(function () {
  'use strict';

  const SHORTS_SELECTOR = [
    'ytd-guide-entry-renderer',
    'ytd-mini-guide-entry-renderer',
    'yt-tab-shape',
    'tp-yt-paper-tab',
    'yt-chip-cloud-chip-renderer',
    'ytm-pivot-bar-item-renderer'
  ].join(', ');

  const ATTRS = ['title', 'aria-label', 'tab-title'];
  const HIDDEN_CLASS = 'blocky-hidden';
  const SETTING_CLASSES = {
    blockRecommendations: 'blocky-hide-recs',
    blockComments: 'blocky-hide-comments'
  };
  const DEFAULT_SETTINGS = {
    blockRecommendations: false,
    blockComments: false
  };

  function applySetting(key, enabled) {
    const className = SETTING_CLASSES[key];
    if (className && document.documentElement) {
      document.documentElement.classList.toggle(className, !!enabled);
    }
  }

  chrome.storage.sync.get(DEFAULT_SETTINGS, (items) => {
    for (const key of Object.keys(SETTING_CLASSES)) {
      applySetting(key, items[key]);
    }
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    for (const key of Object.keys(SETTING_CLASSES)) {
      if (changes[key]) {
        applySetting(key, changes[key].newValue);
      }
    }
  });

  function isShortsLabel(value) {
    return typeof value === 'string' && value.trim().toLowerCase() === 'shorts';
  }

  function hasShortsAttribute(el) {
    for (const attr of ATTRS) {
      if (isShortsLabel(el.getAttribute(attr))) {
        return true;
      }
    }
    return false;
  }

  function isShortsElement(el) {
    if (isShortsLabel(el.textContent)) {
      return true;
    }
    if (hasShortsAttribute(el)) {
      return true;
    }
    const links = el.querySelectorAll('a');
    for (const link of links) {
      if (hasShortsAttribute(link)) {
        return true;
      }
    }
    return false;
  }

  function hideShorts(root = document) {
    const elements = root.querySelectorAll(SHORTS_SELECTOR);
    for (const el of elements) {
      if (!el.classList.contains(HIDDEN_CLASS) && isShortsElement(el)) {
        el.classList.add(HIDDEN_CLASS);
      }
    }
  }

  let rafPending = false;
  function scheduleHide() {
    if (rafPending) {
      return;
    }
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      hideShorts();
    });
  }

  function init() {
    hideShorts();
    const observer = new MutationObserver(scheduleHide);
    if (document.documentElement) {
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  window.addEventListener('yt-navigate-finish', scheduleHide);
})();

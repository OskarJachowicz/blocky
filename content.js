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
  const RECS_CLASS = 'blocky-hide-recs';

  function applyRecsSetting(enabled) {
    if (document.documentElement) {
      document.documentElement.classList.toggle(RECS_CLASS, !!enabled);
    }
  }

  chrome.storage.sync.get({ blockRecommendations: false }, (items) => {
    applyRecsSetting(items.blockRecommendations);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.blockRecommendations) {
      applyRecsSetting(changes.blockRecommendations.newValue);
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

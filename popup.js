'use strict';

const DEFAULT_SETTINGS = {
  blockRecommendations: false,
  blockComments: false
};

document.addEventListener('DOMContentLoaded', () => {
  const keys = Object.keys(DEFAULT_SETTINGS);
  const inputs = {};

  for (const key of keys) {
    const el = document.getElementById(key);
    if (el) {
      inputs[key] = el;
    }
  }

  chrome.storage.sync.get(DEFAULT_SETTINGS, (items) => {
    for (const [key, input] of Object.entries(inputs)) {
      input.checked = !!items[key];
    }
  });

  for (const [key, input] of Object.entries(inputs)) {
    input.addEventListener('change', () => {
      chrome.storage.sync.set({ [key]: input.checked });
    });
  }
});

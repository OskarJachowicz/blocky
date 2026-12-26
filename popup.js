'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('blockRecommendations');
  if (!input) {
    return;
  }

  chrome.storage.sync.get({ blockRecommendations: false }, (items) => {
    input.checked = !!items.blockRecommendations;
  });

  input.addEventListener('change', () => {
    chrome.storage.sync.set({ blockRecommendations: input.checked });
  });
});

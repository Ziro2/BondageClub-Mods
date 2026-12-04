/**
 * BnB Playmates - Main Entry Point
 * Farmhand Companion integration for Bondage Club
 * 
 * This is a modular userscript for tracking and interacting with
 * Bondage Club players through the Farmhand Companion bridge.
 */

import { MOD, KEY, VERSION, DEFAULTS, freshState, freshStats, clamp, rnd, pick, now } from './modules/config.js';
import { log, warn, say, send, setDebug, esc, ago, dur, amountSay, extractAmount, craftText, effectsOf } from './modules/helpers.js';
import { loadState, save, saveState, getStore, getStats, getState, resetStats } from './modules/state.js';
import { anatomy, hasPenis, hasVagina, anaWord, chastity, plugged, holeExposed, crotchBare, nipsBare, arousal, arousalAdd } from './modules/body.js';

// Re-export public API
window.BnBPlaymates = {
  // Core
  VERSION,
  MOD,
  
  // Configuration
  setDebug,
  
  // State management
  loadState,
  save,
  saveState,
  getStore,
  getStats,
  getState,
  resetStats,
  
  // Body detection
  anatomy,
  hasPenis,
  hasVagina,
  anaWord,
  chastity,
  plugged,
  holeExposed,
  crotchBare,
  nipsBare,
  arousal,
  arousalAdd,
  
  // Helpers
  log,
  warn,
  say,
  send,
  esc,
  ago,
  dur,
  amountSay,
  extractAmount,
  craftText,
  effectsOf,
};

// Initialize the userscript
function init() {
  log(`BnB Playmates v${VERSION} initializing...`);
  
  // Load state
  loadState();
  
  // Set up debug mode
  if (getStore().debug) {
    setDebug(true);
    log("Debug mode enabled");
  }
  
  log("BnB Playmates initialized successfully");
}

// Run init when ready
if (typeof GM_getValue === "function") {
  // Tampermonkey/Violentmonkey environment
  GM_registerMenuCommand('BnB Playmates', init);
  init();
} else if (typeof window !== 'undefined') {
  // Browser environment
  window.addEventListener('load', init);
  init();
}

// Handle Farmhand Companion bridge messages
window.addEventListener('FarmhandMsg', (e) => {
  const { evt, data } = e.detail;
  log('Bridge event:', evt, data);
});

export default {
  init,
  MOD,
  VERSION,
};
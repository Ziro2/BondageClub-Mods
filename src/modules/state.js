/**
 * State management for BnB Playmates
 * Handles loading, saving, and managing player stats
 */

import { KEY, DEFAULTS, freshState, freshStats } from './config.js';
import { log, warn } from './helpers.js';

let store = {};
let ST = freshState();
let saveT = null;

// Store reference
export const getStore = () => store;
export const getStats = () => ST.stats;
export const getState = () => ST;

// Load state from storage
export function loadState() {
  let raw = null;
  
  // Try Farmhand's ExtensionSettings for multiplayer sync
  try {
    const enc = typeof W !== 'undefined' && W.Player && W.Player.ExtensionSettings && W.Player.ExtensionSettings[KEY];
    if (enc && W.LZString) {
      raw = JSON.parse(W.LZString.decompressFromBase64(enc) || "null");
    }
  } catch (e) { raw = null; }
  
  // Fallback to localStorage
  if (!raw) {
    try {
      raw = JSON.parse(localStorage.getItem(KEY + ":" + (typeof W !== 'undefined' && W.Player && W.Player.MemberNumber))) || null;
    } catch (e) { raw = null; }
  }
  
  if (raw && typeof raw === "object") {
    store = Object.assign({}, DEFAULTS, raw.s || {});
    const f = freshState();
    ST = Object.assign(f, raw.st || {});
    
    // Merge/update nested objects
    ST.belly = Object.assign(f.belly, ST.belly || {});
    for (const h of ["vulva", "butt", "stomach"]) {
      ST.belly[h] = Object.assign({ ml: 0, by: {}, kind: {} }, ST.belly[h] || {});
    }
    if (!ST.belly.air || typeof ST.belly.air !== "object") ST.belly.air = {};
    
    ST.breast = Object.assign(f.breast, ST.breast || {});
    ST.gape = {
      butt: Object.assign({}, f.gape.butt, (ST.gape || {}).butt),
      vulva: Object.assign({}, f.gape.vulva, (ST.gape || {}).vulva)
    };
    
    // Update stats
    const os = ST.stats || {};
    ST.stats = Object.assign(freshStats(), os);
    for (const k of ["uses", "biggest", "ms"]) {
      ST.stats[k] = Object.assign(freshStats()[k], (os[k] && typeof os[k] === "object") ? os[k] : {});
    }
    
    if (!ST.stats.byArea || typeof ST.stats.byArea !== "object") ST.stats.byArea = {};
    
    // Fix any number fields
    for (const [k, v] of Object.entries(freshStats())) {
      if (typeof v === "number" && !Number.isFinite(Number(ST.stats[k]))) ST.stats[k] = v;
    }
    
    if (!ST.partners || typeof ST.partners !== "object" || Array.isArray(ST.partners)) ST.partners = {};
    if (!Array.isArray(ST.log)) ST.log = [];
    ST.v = 2;
    
    log("State loaded, v" + ST.v);
  }
  
  return { store: store, stats: ST.stats, state: ST };
}

// Save state to storage
export function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    const blob = JSON.stringify({ s: store, st: ST });
    
    // Try localStorage
    try { localStorage.setItem(KEY + ":" + (typeof W !== 'undefined' && W.Player && W.Player.MemberNumber), blob); } 
    catch (e) { /* fine */ }
    
    // Try Farmhand's server sync
    try {
      if (typeof W !== 'undefined' && W.Player && W.Player.ExtensionSettings && W.LZString && typeof W.ServerPlayerExtensionSettingsSync === "function") {
        W.Player.ExtensionSettings[KEY] = W.LZString.compressToBase64(blob);
        W.ServerPlayerExtensionSettingsSync(KEY);
      }
    } catch (e) { 
      warn("save:", e); 
    }
  }, 1500);
}

// Reset stats
export function resetStats(cardType = null) {
  const s = ST.stats, f = freshStats();
  
  if (cardType === "body") {
    s.orgasms = 0; s.ruined = 0; s.ms = f.ms;
  }
  else if (cardType === "belly") {
    s.loadsIn = 0; s.mlTaken = 0; s.overfills = 0;
  }
  else if (cardType === "butt" || cardType === "vulva" || cardType === "throat") {
    s.uses[cardType === "throat" ? "throat" : cardType] = 0;
    s.biggest[cardType === "throat" ? "throat" : cardType] = 0;
    if (cardType === "throat") s.swallowed = 0;
    if (cardType === "vulva") { s.squirts = 0; s.squirtFaces = 0; }
  }
  else if (cardType === "cock" || cardType === "cocke") {
    s.loadsGiven = 0; s.mlGiven = 0; s.fucked = 0; s.pegged = 0; s.toyed = 0;
  }
  else if (cardType === "breed") {
    s.bred = 0; s.births = 0;
  }
  else if (cardType === "mess") {
    s.loadsOn = 0; s.mlOn = 0; s.byArea = {}; s.washes = 0; s.washedBy = 0;
  }
  else if (cardType === "partners") ST.partners = {};
  else if (cardType === "log") ST.log = [];
  else {
    ST.stats = freshStats();
    ST.partners = {};
    ST.log = [];
  }
}
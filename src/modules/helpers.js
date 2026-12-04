/**
 * Helper functions for BnB Playmates
 */

import { TAG } from './config.js';

// Logging helpers
let debug = false;
export const setDebug = (val) => { debug = val; };

export const log = (...a) => debug && console.log("[Playmates]", ...a);
export const warn = (...a) => console.warn("[Playmates]", ...a);

// Utility functions
export const esc = (s) => String(s || "").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Generate unique ID
let idCounter = 0;
export const genId = () => `id_${++idCounter}_${Date.now()}`;

// Format time ago
export const ago = (t) => {
  const d = Math.floor((Date.now() - t) / 1000);
  if (d < 60) return d + "s";
  if (d < 3600) return Math.floor(d / 60) + "m";
  if (d < 86400) return Math.floor(d / 3600) + "h";
  return Math.floor(d / 86400) + "d";
};

// Duration format
export const dur = (t) => {
  if (!t || t <= 0) return "-";
  const d = Math.floor((Date.now() - t) / 1000);
  if (d < 60) return d + "s";
  if (d < 3600) return Math.floor(d / 60) + "m";
  return Math.floor(d / 3600) + "h";
};

// Local messaging
export const local = (msg) => {
  const el = document.querySelector('[data-message]' + TAG);
  if (el) el.textContent = msg;
};

// Random message selection
export const randMsg = (msgs) => {
  if (!Array.isArray(msgs)) return msgs;
  return msgs[Math.floor(Math.random() * msgs.length)];
};

// Amount formatting
export const amountSay = (n) => {
  if (n === null || n === undefined) return "-";
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return String(n);
};

// Extract numeric amount from text
export const extractAmount = (text) => {
  const m = text.match(/(\d+(?:\.\d+)?)\s*(ml|l|mL|L)/i);
  if (!m) return 0;
  const val = parseFloat(m[1]);
  return m[2].toLowerCase() === 'l' ? val * 1000 : val;
};

// Message dispatch
export const say = (cmd) => {
  if (typeof window.say === 'function') {
    window.say(cmd);
  } else if (typeof BroadcastChannel !== 'undefined') {
    const channel = new BroadcastChannel('bc_chat');
    channel.postMessage({ cmd: cmd });
  }
  debug && log('Sending: ' + cmd);
};

// Send message to Farmhand Companion
export const send = (evt, data) => {
  try {
    const event = { type: TAG, evt, data: data || {} };
    window.dispatchEvent(new CustomEvent('FarmhandMsg', { detail: event }));
  } catch (e) {
    warn("send error:", e);
  }
};

// Crafted item text extraction
export const craftText = (item) => {
  if (!item) return "";
  let parts = [];
  if (item.Craft) {
    if (item.Craft.Name) parts.push(item.Craft.Name);
    if (item.Craft.Tag) parts.push(item.Craft.Tag);
  }
  if (item.Asset) {
    if (item.Asset.Name) parts.push(item.Asset.Name);
    if (item.Asset.Description) parts.push(item.Asset.Description);
  }
  return parts.join(" ").toLowerCase();
};

export default {
  setDebug,
  log,
  warn,
  esc,
  genId,
  ago,
  dur,
  local,
  randMsg,
  amountSay,
  extractAmount,
  say,
  send,
  craftText
};
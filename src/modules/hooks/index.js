/**
 * Hooks module for BnB Playmates
 * Event handling and mutation observers for Bondage Club integration
 */

import { log, send } from '../helpers.js';

// Hook registry
const hooks = new Map();

// Register a hook
export function registerHook(name, fn, priority = 0) {
  if (!hooks.has(name)) {
    hooks.set(name, []);
  }
  hooks.get(name).push({ fn, priority });
  hooks.get(name).sort((a, b) => a.priority - b.priority);
}

// Run hooks by name
export function runHooks(name, ...args) {
  const list = hooks.get(name);
  if (!list) return;
  
  for (const { fn } of list) {
    try {
      fn(...args);
    } catch (e) {
      log(`Hook ${name} error:`, e);
    }
  }
}

// Setup MutationObserver for DOM changes
export function setupObserver(target = document.body, config = { childList: true, subtree: true }) {
  const observer = new MutationObserver((mutations) => {
    runHooks('mutation', mutations);
  });
  
  observer.observe(target, config);
  return observer;
}

// Setup chat message observer
export function setupChatObserver() {
  const observer = setupObserver(document.getElementById('chat'), {
    childList: true,
    subtree: true,
    attributes: true
  });
  
  runHooks('chatObserver', observer);
  return observer;
}

export default {
  registerHook,
  runHooks,
  setupObserver,
  setupChatObserver
};

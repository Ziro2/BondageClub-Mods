/**
 * Body and anatomy detection for BnB Playmates
 */

import { FUTA_WORD, COCK_WORD, PUSSY_WORD, OPEN_PLUG } from './patterns.js';
import { craftText } from './helpers.js';

// Game-level anatomy detection functions
export function gamePenis(C) {
  try {
    if (typeof C.HasPenis === "function") return !!C.HasPenis();
  } catch (e) {}
  if (!C || !C.Inventory) return false;
  const items = C.Inventory.filter(i => i && i.Craft && i.Craft.Name === "Pussy");
  if (items.length > 0) {
    const p = items[0];
    return !!(p && p.Asset && /Penis/i.test(p.Asset.Name));
  }
  return false;
}

export function gameVagina(C) {
  try {
    if (typeof C.HasVagina === "function") return !!C.HasVagina();
  } catch (e) {}
  if (!C || !C.Inventory) return false;
  const items = C.Inventory.filter(i => i && i.Craft && i.Craft.Name === "Pussy");
  if (items.length > 0) {
    const p = items[0];
    return !!(p && p.Asset && !/Penis/i.test(p.Asset.Name));
  }
  return false;
}

export function gameFlat(C) {
  try {
    if (typeof C.IsFlatChested === "function") return !!C.IsFlatChested();
  } catch (e) {}
  if (!C || !C.Inventory) return true;
  const b = C.Inventory.find(i => i && i.Craft && i.Craft.Name === "BodyUpper");
  return !!(b && b.Asset && /flat/i.test(b.Asset.Name));
}

// Cache for anatomy results
const anaCache = new Map();

// Main anatomy function
export function anatomy(C) {
  if (!C) return { cock: false, pussy: false, both: false, breasts: false, source: "none" };

  const mn = Number(C.MemberNumber) || 0;
  const hit = anaCache.get(mn);
  if (hit && Date.now() - hit.at < 5000) return hit.a;

  let cock = gamePenis(C), pussy = gameVagina(C), source = "game body";

  // Check for special items
  let cc = false, cp = false;
  if (C && C.Inventory && Array.isArray(C.Inventory)) {
    for (const it of C.Inventory) {
      if (!it || !it.Asset) continue;
      const ct = craftText(it);
      if (FUTA_WORD.test(ct)) { cc = true; break; }
      if (COCK_WORD.test(ct)) cc = true;
      if (PUSSY_WORD.test(ct)) cp = true;
    }
  }

  if (cc && !cock) cock = true;
  if (cp && !pussy) pussy = true;

  const breasts = !gameFlat(C);

  const a = { cock, pussy, both: cock && pussy, breasts, source };
  anaCache.set(mn, { at: Date.now(), a });
  return a;
}

// Chastity detection
export function chastity(C) {
  let belt = false, cage = false;

  if (C && C.Inventory && Array.isArray(C.Inventory)) {
    for (const g of ["ItemPelvis", "ItemVulva", "ItemVulvaPiercings", "ItemButt"]) {
      const it = C.Inventory.find(i => i && i.Craft && (i.Craft.Name === g || i.Craft.Name === "ChastityCage" || i.Craft.Tag === g));
      if (!it) continue;
      const nm = it.Asset?.Name || "";
      const ct = craftText(it);
      const ctCage = /\b(?:cock|penis|dick|cum)\s?cage\b|chastity cage/i.test(ct);

      if (it) {
        if (g === "ItemVulva" || g === "ItemVulvaPiercings") cage = true;
        if (g === "ItemPelvis" && !ctCage) belt = true;
      }
    }
  }

  return { cage, belt, any: cage || belt };
}

// Aliases for convenience
export const hasPenis = gamePenis;
export const hasVagina = gameVagina;

// Get anatomy word representation
export function anaWord(C) {
  const a = anatomy(C);
  if (!a || !a.cock && !a.pussy) return "";
  const parts = [];
  if (a.cock) parts.push("cock");
  if (a.pussy) parts.push("pussy");
  return parts.join("/");
}

// Plugged detection
export function plugged(C) {
  const ch = chastity(C);
  if (ch.cage) return true;

  if (!C || !C.Inventory) return false;
  const p = C.Inventory.find(i => i && i.Craft && i.Craft.Name === "ItemButt");
  if (p) {
    const ct = craftText(p);
    if (OPEN_PLUG.test(ct)) return true;
  }

  return false;
}

// Hole exposed detection
export function holeExposed(C) {
  const p = plugged(C);
  if (!p) return false;

  if (!C || !C.Inventory) return false;
  const it = C.Inventory.find(i => i && i.Craft && i.Craft.Name === "ItemButt");
  if (it) {
    const nm = it.Asset?.Name || "";
    const ct = craftText(it);
    if (OPEN_PLUG.test(ct) || OPEN_PLUG.test(nm)) return true;
  }

  return false;
}

// Crotch bare detection
export function crotchBare(C) {
  if (!C || !C.Inventory || !Array.isArray(C.Inventory)) return false;

  // Check for clothing that covers crotch
  const covering = C.Inventory.some(item => {
    if (!item || !item.Asset) return false;
    const name = item.Asset.Name || "";
    return /(pant|short|dress|skirt|underwear|trouser)/i.test(name);
  });

  return !covering;
}

// Nipple bare detection
export function nipsBare(C) {
  if (!C || !C.Inventory || !Array.isArray(C.Inventory)) return false;

  // Check for top clothing
  const top = C.Inventory.find(i => i && i.Craft && i.Craft.Name === "BodyUpper");
  if (top && top.Asset) {
    const name = top.Asset.Name || "";
    return !/nipple|breast|boob|bra/i.test(name);
  }

  return true;
}

// Arousal level calculation
export function arousal(C) {
  if (!C) return 0;

  let total = 0;

  // Check for cum/excitement indicators
  const cumItems = ["cum", "wet", "drip", "splash"];
  if (C.Inventory && Array.isArray(C.Inventory)) {
    for (const item of C.Inventory) {
      if (item && item.Asset && item.Asset.Name) {
        for (const word of cumItems) {
          if (item.Asset.Name.toLowerCase().includes(word)) total += 1;
        }
      }
    }
  }

  return Math.min(total, 10); // Cap at 10
}

// Add arousal
export function arousalAdd(C, amount = 1) {
  return arousal(C) + amount;
}

/**
 * Configuration and Constants for BnB Playmates
 * Farmhand Companion integration for Bondage Club
 */

// Metadata
export const MOD = "BnBPlaymates";
export const KEY = "BnBPlaymates";
export const TAG = "BnBPMMsg";
export const PROTO = 1;

// Timing constants
export const MIN = 60000;  // 1 minute in ms
export const HOUR = 3600000;  // 1 hour in ms  
export const DAY = 86400000;  // 1 day in ms

// Version
export const VERSION = "0.6.0";

// Default settings
export const DEFAULTS = {
  // Core settings
  on: true,
  version: VERSION,
  
  // Consent
  consentMode: "friends",       // everyone | friends | whitelist | owner
  whitelist: [], blacklist: [],
  allowInside: true, allowOn: true, allowBreed: false, allowToys: true, allowMilking: true, allowInflate: true, maxLoadMl: 5000, shareStats: false,
  
  // Body
  anatomy: "auto", breasts: "auto",   // auto | pussy | cock | both ;  auto | yes | no
  
  // Narration
  narrate: "room",              // room | local | off
  ambient: true, ambientEvery: 8,
  fuckLines: true, fuckEvery: 40, plugLines: true, autoEvery: 3,
  allowWash: true, washInk: false, washMesses: true, washBnb: true,
  gapeOn: true, gapeTrain: "normal", gapeRecover: "normal", gapeOpenSpeed: 6, gapeCloseSpeed: 1.5, gapeHurt: true, cockSize: 4, gapeFeed: true,
  
  // Giving
  finish: "inside",             // inside | outside | random
  loadMl: 120, pentUp: true,
  squirt: true, squirtMl: 60,
  
  // Belly
  growBelly: true, bellyCap: 2000, drainHalfLife: 40, digestHalfLife: 180,
  stretchOn: true, stretchRate: "normal", stretchRecover: "slow", stretchShow: true,
  
  // Breasts
  growChest: true, lactation: "pregnancy", milkRate: 80, milkCap: 800, maxMilkCups: 4, maxStretchCups: 3,
  
  // Breeding
  fertile: true, contraception: false, conceiveChance: 25, pregDays: 3, litterMax: 1,
  
  // BnB bridge
  companionFeed: true, bridgeStack: "max",
};

// Default stats state
export const freshStats = () => ({
  loadsIn: 0, loadsOn: 0, loadsGiven: 0, mlTaken: 0, squirts: 0, bred: 0, births: 0, overfills: 0, milked: 0,
  milkedTimes: 0, orgasms: 0, ruined: 0, mlGiven: 0, mlOn: 0, swallowed: 0, fucked: 0, pegged: 0, toyed: 0, squirtFaces: 0, washes: 0, washedBy: 0,
  uses: { butt: 0, vulva: 0, throat: 0 }, 
  biggest: { butt: 0, vulva: 0, throat: 0 }, 
  byArea: {}, 
  ms: { cage: 0, belt: 0, plug: 0 }, 
  since: Date.now()
});

// Default state
export const freshState = () => ({
  v: 2,
  belly: { vulva: { ml: 0, by: {}, kind: {} }, butt: { ml: 0, by: {}, kind: {} }, stomach: { ml: 0, by: {}, kind: {} }, air: {} },
  stretch: 0,                  // extra belly capacity in mL, earned by overfilling
  gape: { butt: { open: 1, trained: 1, at: 0, wide: false }, vulva: { open: 1, trained: 1, at: 0, wide: false } },
  breast: { milk: 0, stretchCups: 0, lactUntil: 0 },
  preg: null,                  // { sire, sireName, at, due, n }
  stats: freshStats(),
  partners: {},                // mn → { name, n, last, what }
  log: [],                     // last 25 events: [time, text]
  lastClimax: 0, lastTick: 0,
});

// Helper functions
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const rnd = (a, b) => a + Math.random() * (b - a);
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const now = () => Date.now();

// Game globals (set at runtime)
let W = null;
let S = null;

// Initialize with game objects when available
export function setGameGlobals(windowObj) {
  W = windowObj;
  if (windowObj && windowObj.Player) S = windowObj.Player.Settings || {};
}

// Game helper functions
export const inv = (C, n) => C && C.Inventory && C.Inventory.find ? C.Inventory.find(i => i && i.Craft && i.Craft.Name === n) : null;
export const effectsOf = (it) => (it && it.Asset && it.Asset.Effect) ? [].concat(it.Asset.Effect) : [];
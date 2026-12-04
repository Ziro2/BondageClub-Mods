/**
 * Regex patterns for BnB Playmates
 */

export const FUTA_WORD = /\b(?:futa(?:nari)?|hermaphrodite|herm|intersex|dickgirl)\b/;
export const COCK_WORD = /\b(?:real|living|bio(?:logical)?|grown|working|attached) (?:cock|dick|penis)\b/;
export const PUSSY_WORD = /\b(?:real|living|bio(?:logical)?|grown|working) (?:pussy|vagina|cunt)\b/;

// Open plug detection
export const OPEN_PLUG = /\b(?:hollow|tunnel|open ?ended|leaky|drain(?:s|ing)?|unsealed|funnel)\b/;

// Size words
export const SIZE_WORDS = /\b(?:tiny|small|medium|big|thick|huge|monster|large|enormous)\b/;

// Toy words
export const TOY_WORDS = /\b(?:dildo|vibrator|gag|plug|cling|piercing|clamp|masturbat)\b/i;

// Squirting words
export const SQUIRT_WORDS = /\b(?:squirting|injects|floods)\b/;

export default {
  FUTA_WORD,
  COCK_WORD,
  PUSSY_WORD,
  OPEN_PLUG,
  SIZE_WORDS,
  TOY_WORDS,
  SQUIRT_WORDS
};
export interface GearItem {
  id: number;
  name: string;
  type: "weapon" | "armor" | "gear" | "consumable" | "other";
  equipped: boolean;
  property: string;
}

// ── Damage-type keyword detection ────────────────────────────
const TYPE_KEYWORDS: [string[], string][] = [
  [["slash", "slashing"], "Slashing"],
  [["pierc", "pierce", "piercing"], "Piercing"],
  [["blunt", "bludgeon", "bludgeoning", "crush"], "Bludgeoning"],
  [["fire", "flame", "burn"], "Fire"],
  [["cold", "frost", "ice"], "Cold"],
  [["lightning", "thunder", "shock"], "Lightning"],
  [["necrotic", "shadow"], "Necrotic"],
  [["radiant", "holy", "divine"], "Radiant"],
  [["poison", "venom"], "Poison"],
  [["acid", "corrosive"], "Acid"],
  [["psychic", "mental"], "Psychic"],
  [["force"], "Force"],
];

export function detectDamageType(text: string): string {
  const lower = text.toLowerCase();
  for (const [keywords, label] of TYPE_KEYWORDS) {
    if (keywords.some((k) => lower.includes(k))) return label;
  }
  return "—";
}

// ── Parse a free-text property string into attack fields ──────
// Handles inputs like "+7, 1d8+3, Slashing" in any order.
export function parseWeaponProperty(property: string): {
  atkBonus: string;
  damage: string;
  type: string;
} {
  // Damage dice first (NdN or NdN±N)
  const diceMatch = property.match(/\d+d\d+(?:[+-]\d+)?/i);
  const damage = diceMatch ? diceMatch[0] : "—";

  // Attack bonus: standalone ±N that is NOT part of a dice expression
  const stripped = property.replace(diceMatch ? diceMatch[0] : "", "");
  const bonusMatch = stripped.match(/([+-]\d+)/);
  const atkBonus = bonusMatch ? bonusMatch[1] : "—";

  return { atkBonus, damage, type: detectDamageType(property) };
}

export function newGearId(): number {
  return Date.now() * 1000 + Math.floor(Math.random() * 1000);
}

// ── Character data — edit here to configure ──────────────────
export const CHARACTER = {
  name: "Venator Dormiens",
  level: 3,
  class: "Jaeger",
  subclass: "Absolute Chapter",
  race: "Doused Cursed-blood",
  background: "Hunter",
  alignment: "Lawful Neutral",
  armorClass: 16,
  speed: 35,
  hitDice: "d8",
  stats: {
    STRENGTH: 15,
    DEXTERITY: 17,
    CONSTITUTION: 14,
    INTELLIGENCE: 10,
    WISDOM: 13,
    CHARISMA: 10,
  },
  attacks: [
    // { name: 'Longsword', atkBonus: '+7', damage: '1d8+3', type: 'Slashing' },
    // { name: 'Dagger',    atkBonus: '+7', damage: '1d4+3', type: 'Piercing' },
    // { name: 'Longbow',   atkBonus: '+5', damage: '1d8+2', type: 'Piercing' },
    // { name: 'Handaxe',   atkBonus: '+7', damage: '1d6+3', type: 'Slashing' },
  ],
  focusPoints: 2,
  momentumDice: {
    count: 2 + 3, // prof + STR/DEX mod
    die: "1d6",
  },
};

export type StatKey = keyof typeof CHARACTER.stats;

// ── Helpers ──────────────────────────────────────────────────
export const getMod = (score: number) => Math.floor((score - 10) / 2);
export const getProf = (level: number) => Math.floor((level - 1) / 4) + 2;
export const fmt = (n: number) => (n >= 0 ? `+${n}` : `${n}`);

// ── Static lookup tables ──────────────────────────────────────
export const ABILITIES: { key: StatKey; label: string }[] = [
  { key: "STRENGTH", label: "STR" },
  { key: "DEXTERITY", label: "DEX" },
  { key: "CONSTITUTION", label: "CON" },
  { key: "INTELLIGENCE", label: "INT" },
  { key: "WISDOM", label: "WIS" },
  { key: "CHARISMA", label: "CHA" },
];

export const SAVES: { name: string; abbr: string; statKey: StatKey }[] = [
  { name: "Strength", abbr: "STR", statKey: "STRENGTH" },
  { name: "Dexterity", abbr: "DEX", statKey: "DEXTERITY" },
  { name: "Constitution", abbr: "CON", statKey: "CONSTITUTION" },
  { name: "Intelligence", abbr: "INT", statKey: "INTELLIGENCE" },
  { name: "Wisdom", abbr: "WIS", statKey: "WISDOM" },
  { name: "Charisma", abbr: "CHA", statKey: "CHARISMA" },
];

export const SKILLS: { name: string; ability: string; statKey: StatKey }[] = [
  { name: "Acrobatics", ability: "Dex", statKey: "DEXTERITY" },
  { name: "Animal Handling", ability: "Wis", statKey: "WISDOM" },
  { name: "Arcana", ability: "Int", statKey: "INTELLIGENCE" },
  { name: "Athletics", ability: "Str", statKey: "STRENGTH" },
  { name: "Deception", ability: "Cha", statKey: "CHARISMA" },
  { name: "History", ability: "Int", statKey: "INTELLIGENCE" },
  { name: "Insight", ability: "Wis", statKey: "WISDOM" },
  { name: "Intimidation", ability: "Cha", statKey: "CHARISMA" },
  { name: "Investigation", ability: "Int", statKey: "INTELLIGENCE" },
  { name: "Medicine", ability: "Wis", statKey: "WISDOM" },
  { name: "Nature", ability: "Int", statKey: "INTELLIGENCE" },
  { name: "Perception", ability: "Wis", statKey: "WISDOM" },
  { name: "Performance", ability: "Cha", statKey: "CHARISMA" },
  { name: "Persuasion", ability: "Cha", statKey: "CHARISMA" },
  { name: "Religion", ability: "Int", statKey: "INTELLIGENCE" },
  { name: "Sleight of Hand", ability: "Dex", statKey: "DEXTERITY" },
  { name: "Stealth", ability: "Dex", statKey: "DEXTERITY" },
  { name: "Survival", ability: "Wis", statKey: "WISDOM" },
];

import type { GearItem } from "./equipment";

/** Shape that gets serialized to / deserialized from JSON. */
export interface SaveData {
  version: 1;
  timestamp: string;
  // Identity
  charName: string;
  charLevel: number;
  charClass: string;
  charSubclass: string;
  charRace: string;
  charBackground: string;
  charAlignment: string;
  // Physical description
  charAge: string;
  charHeight: string;
  charWeight: string;
  charEyes: string;
  charSkin: string;
  charHair: string;
  // Combat
  armorClass: number;
  speed: number;
  hitDice: string;
  currentHP: number | "";
  tempHP: number | "";
  // Toggles
  inspiration: boolean;
  saveProficiencies: string[];
  skillProficiencies: string[];
  focusUsed: number[];
  momentumUsed: number[];
  // Diary
  diary: string;
  allies: string;
  treasure: string;
  // Equipment
  equipment: GearItem[];
  backpack: GearItem[];
}

/** Runtime state — Sets instead of arrays for O(1) lookup. */
export interface SheetState {
  // Identity
  charName: string;
  charLevel: number;
  charClass: string;
  charSubclass: string;
  charRace: string;
  charBackground: string;
  charAlignment: string;
  // Physical description
  charAge: string;
  charHeight: string;
  charWeight: string;
  charEyes: string;
  charSkin: string;
  charHair: string;
  // Combat
  armorClass: number;
  speed: number;
  hitDice: string;
  currentHP: number | "";
  tempHP: number | "";
  // Toggles
  inspiration: boolean;
  saveProficiencies: Set<string>;
  skillProficiencies: Set<string>;
  focusUsed: Set<number>;
  momentumUsed: Set<number>;
  // Diary
  diary: string;
  allies: string;
  treasure: string;
  // Equipment
  equipment: GearItem[];
  backpack: GearItem[];
}

export function defaultState(base: {
  charName: string;
  charLevel: number;
  charClass: string;
  charSubclass: string;
  charRace: string;
  charBackground: string;
  charAlignment: string;
  armorClass: number;
  speed: number;
  hitDice: string;
}): SheetState {
  return {
    ...base,
    charAge: "",
    charHeight: "",
    charWeight: "",
    charEyes: "",
    charSkin: "",
    charHair: "",
    currentHP: "",
    tempHP: "",
    inspiration: false,
    saveProficiencies: new Set(),
    skillProficiencies: new Set(),
    focusUsed: new Set(),
    momentumUsed: new Set(),
    diary: "",
    allies: "",
    treasure: "",
    equipment: [],
    backpack: [],
  };
}

export function toSaveData(s: SheetState): SaveData {
  return {
    version: 1,
    timestamp: new Date().toISOString(),
    charName: s.charName,
    charLevel: s.charLevel,
    charClass: s.charClass,
    charSubclass: s.charSubclass,
    charRace: s.charRace,
    charBackground: s.charBackground,
    charAlignment: s.charAlignment,
    charAge: s.charAge,
    charHeight: s.charHeight,
    charWeight: s.charWeight,
    charEyes: s.charEyes,
    charSkin: s.charSkin,
    charHair: s.charHair,
    armorClass: s.armorClass,
    speed: s.speed,
    hitDice: s.hitDice,
    currentHP: s.currentHP,
    tempHP: s.tempHP,
    inspiration: s.inspiration,
    saveProficiencies: [...s.saveProficiencies],
    skillProficiencies: [...s.skillProficiencies],
    focusUsed: [...s.focusUsed],
    momentumUsed: [...s.momentumUsed],
    diary: s.diary,
    allies: s.allies,
    treasure: s.treasure,
    equipment: s.equipment,
    backpack: s.backpack,
  };
}

export function fromSaveData(d: SaveData): SheetState {
  return {
    charName: d.charName,
    charLevel: d.charLevel,
    charClass: d.charClass,
    charSubclass: d.charSubclass,
    charRace: d.charRace,
    charBackground: d.charBackground,
    charAlignment: d.charAlignment,
    charAge: d.charAge ?? "",
    charHeight: d.charHeight ?? "",
    charWeight: d.charWeight ?? "",
    charEyes: d.charEyes ?? "",
    charSkin: d.charSkin ?? "",
    charHair: d.charHair ?? "",
    armorClass: d.armorClass,
    speed: d.speed,
    hitDice: d.hitDice,
    currentHP: d.currentHP,
    tempHP: d.tempHP,
    inspiration: d.inspiration,
    saveProficiencies: new Set(d.saveProficiencies),
    skillProficiencies: new Set(d.skillProficiencies),
    focusUsed: new Set(d.focusUsed),
    momentumUsed: new Set(d.momentumUsed),
    diary: d.diary ?? "",
    allies: d.allies ?? "",
    treasure: d.treasure ?? "",
    equipment: d.equipment,
    backpack: d.backpack,
  };
}

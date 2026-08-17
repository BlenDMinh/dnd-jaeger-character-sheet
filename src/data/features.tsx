import type { ReactNode } from "react";

export interface Feature {
  name: string;
  source: string;
  description: ReactNode;
}

export const FEATURES: Feature[] = [
  {
    name: "Vigilant Nature",
    source: "Race",
    description: (
      <p>
        You cannot be surprised. When surprised, you may still use actions that
        do not affect enemies (e.g. <strong>Dodge</strong>).
      </p>
    ),
  },
  {
    name: "Conjoined Twin — Chest Maw",
    source: "Race",
    description: (
      <>
        <p>
          Store up to <strong>250 lb</strong> within a <strong>32 ft³</strong>{" "}
          space. The cavity holds enough oxygen for <strong>1 minute</strong> of
          breathing.
        </p>
        <p>
          After <strong>24 hours</strong>, non-magical items stored inside are
          destroyed. Magical items and corpses are regurgitated instead.
        </p>
      </>
    ),
  },
  {
    name: "Ability Score — Race",
    source: "Race",
    description: (
      <p>
        <strong>+1 DEX</strong>, <strong>+1 WIS</strong>
      </p>
    ),
  },
  {
    name: "Ability Score — Subrace",
    source: "Subrace",
    description: (
      <p>
        <strong>+1 STR</strong>
      </p>
    ),
  },
  {
    name: "Insulated Skin",
    source: "Subrace",
    description: (
      <p>
        Negate damage equal to your <strong>proficiency bonus</strong> from{" "}
        <span className="elem-acid">acid</span> and{" "}
        <span className="elem-poison">poison</span>.
      </p>
    ),
  },
  {
    name: "Ability Score — Background",
    source: "Soldier Feat",
    description: (
      <p>
        <strong>+2 DEX</strong>, <strong>+1 STR</strong>
      </p>
    ),
  },
  {
    name: "Flexible Combatant",
    source: "Class",
    description: (
      <>
        <p>
          Draw or stow <strong>2 one-handed weapons</strong> in a single turn.
          Reload a ranged weapon without a free hand.
        </p>
        <p>
          No disadvantage when wielding a one-handed melee weapon and a
          one-handed ranged weapon at the same time.
        </p>
      </>
    ),
  },
  {
    name: "Eldritch Hunter",
    source: "Class",
    description: (
      <p>
        Add your <strong>proficiency bonus</strong> to checks made to track or
        identify aberrations, celestials, fiends, monstrosities, or undead. If
        already proficient, add <strong>twice your proficiency bonus</strong>{" "}
        instead.
      </p>
    ),
  },
  {
    name: "Fighting Style — Dueling",
    source: "Class",
    description: (
      <p>
        Deal <strong>+2 damage</strong> when wielding a single one-handed weapon
        and no other weapon.
      </p>
    ),
  },
  {
    name: "Piercing Gaze",
    source: "Class",
    description: (
      <p>
        Once per <strong>long rest</strong>, gain Darkvision up to{" "}
        <strong>60 ft</strong> for <strong>1 hour</strong>. If you already have
        Darkvision, its range increases to <strong>120 ft</strong> instead.
      </p>
    ),
  },
  {
    name: "Counter Strike",
    source: "Subclass",
    description: (
      <>
        <p>
          When using <strong>Weapon Parry</strong>, add{" "}
          <strong>half your level</strong> to the damage roll. If the attack
          roll exceeds the enemy's AC, any excess damage is dealt to the enemy.
        </p>
        <p>
          When you spend a <strong>Focus Point</strong>, gain advantage on your
          attack roll next turn.
        </p>
      </>
    ),
  },
  {
    name: "Unencumbered Movement",
    source: "Subclass",
    description: (
      <p>
        When wearing light armor or no armor, gain <strong>+10 ft</strong> to
        speed and <strong>+5 ft</strong> to Dodge Step distance.
      </p>
    ),
  },
  {
    name: "Seasoned Survivor",
    source: "Class",
    description: (
      <p>
        Gain <strong>advantage</strong> on <strong>Investigate</strong>{" "}
        checks to find secret passages, interpret markings or messages left
        by others on walls or surfaces, or determine the fate of creatures
        from blood stains and remains.
      </p>
    ),
  },
];

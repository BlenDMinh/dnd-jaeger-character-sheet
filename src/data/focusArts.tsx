import type { Feature } from "./features";

export const FOCUS_ARTS: Feature[] = [
  {
    name: "Weapon Parry",
    source: "Focus Art, reaction",
    description: (
      <>
        <p>
          When being attacked, spend <strong>1 Focus Point</strong> to roll an{" "}
          <strong>attack die</strong> and a <strong>damage die</strong> with
          your current weapon and reduce incoming damage by the result.
        </p>
        <ul className="cond-list">
          <li>
            Attack roll of <strong>1</strong> — no damage is reduced.
          </li>
          <li>
            Attack roll of <strong>20</strong> — roll the damage die twice.
          </li>
          <li>
            If damage is fully negated — <strong>stun the target</strong> until
            its next turn.
          </li>
        </ul>
      </>
    ),
  },
  {
    name: "Dodge Step",
    source: "Focus Art, reaction",
    description: (
      <>
        <p>
          When being attacked, if speed is not 0, spend{" "}
          <strong>1 Focus Point</strong> to move <strong>5 ft</strong> without
          provoking opportunity attacks and make a{" "}
          <strong>Dexterity saving throw</strong> (DC = attacker's roll).
        </p>
        <ul className="cond-list">
          <li>
            <span className="hit-success">On success</span> — evade the attack.
          </li>
          <li>
            <span className="hit-failure">On failure</span> — take half damage.
          </li>
        </ul>
      </>
    ),
  },
  {
    name: "Elemental Art",
    source: "Focus Art, bonus action",
    description: (
      <>
        <p>
          Spend <strong>1 Focus Point</strong> to apply one of the following to
          your weapon for <strong>1 minute</strong>:
        </p>
        <p>
          <span className="elem-acid">Acid</span>
          {", "}
          <span className="elem-cold">Cold</span>
          {", "}
          <span className="elem-fire">Fire</span>
          {", "}
          <span className="elem-lightning">Lightning</span>
        </p>
      </>
    ),
  },
  {
    name: "Brutal Finisher",
    source: "Finisher, special",
    description: (
      <>
        <p>
          When attacking, spend <strong>all Momentum dice</strong> and add them
          to the <strong>damage roll</strong>.
        </p>
        <ul className="cond-list">
          <li>
            If the target die from this attack, or die before your next turn,
            gain <strong>1 Focus Point</strong>.
          </li>
        </ul>
      </>
    ),
  },
];

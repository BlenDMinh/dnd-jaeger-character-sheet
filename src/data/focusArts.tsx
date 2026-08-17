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
  {
    name: "Breaking Blow",
    source: "Finisher, special",
    description: (
      <>
        <p>
          When you hit a creature with an attack, you can expend{" "}
          <strong>all of your Momentum dice</strong> to force the target to
          make a saving throw, suffering a condition for{" "}
          <strong>1 minute</strong> on a failure. The DC is{" "}
          <strong>8 + your Strength or Dexterity modifier</strong> (your
          choice) <strong>+ your proficiency bonus</strong>. The type of
          saving throw and the condition depend on the number of Momentum
          dice you have when you use this Finisher. You can choose to
          inflict a condition that requires fewer Momentum dice than you
          expend, but all Momentum dice are expended regardless of the
          condition selected.
        </p>
        <p>
          The target can repeat its saving throw against the condition at
          the end of each of its turns, ending the effect on a success. If
          the condition inflicted is <strong>Prone</strong>, it does not
          need to pass a subsequent save and can end the condition by
          standing as normal instead.
        </p>
        <p>
          If the target fails its initial save against the effect, you
          regain <strong>1 Focus Point</strong>.
        </p>
        <table className="momentum-table">
          <thead>
            <tr>
              <th>Momentum Dice</th>
              <th>Saving Throw</th>
              <th>Condition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Strength</td>
              <td>Prone</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Constitution</td>
              <td>Blinded</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Strength</td>
              <td>Restrained</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Constitution</td>
              <td>Stunned</td>
            </tr>
            <tr>
              <td>5+</td>
              <td>Constitution</td>
              <td>Paralyzed</td>
            </tr>
          </tbody>
        </table>
      </>
    ),
  },
];

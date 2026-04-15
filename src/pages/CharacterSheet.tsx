import { CHARACTER, getMod, getProf } from "../data/character";
import { type GearItem, parseWeaponProperty } from "../data/equipment";
import { type SheetState } from "../data/state";
import { FEATURES } from "../data/features";
import { FOCUS_ARTS } from "../data/focusArts";
import CharacterHeader from "../components/organisms/CharacterHeader";
import AbilityScoresBlock from "../components/organisms/AbilityScoresBlock";
import CombatBlock from "../components/organisms/CombatBlock";
import HitPointsBlock from "../components/organisms/HitPointsBlock";
import SavingThrowsBlock from "../components/organisms/SavingThrowsBlock";
import SkillsBlock from "../components/organisms/SkillsBlock";
import AttacksBlock from "../components/organisms/AttacksBlock";
import FocusPointsBlock from "../components/organisms/FocusPointsBlock";
import MomentumDiceBlock from "../components/organisms/MomentumDiceBlock";
import FeaturesBlock from "../components/organisms/FeaturesBlock";

interface Props {
  state: SheetState;
  onPatch: (partial: Partial<SheetState>) => void;
  equippedWeapons: GearItem[];
}

function toggleSet<T>(set: Set<T>, value: T): Set<T> {
  const s = new Set(set);
  if (s.has(value)) {
    s.delete(value);
  } else {
    s.add(value);
  }
  return s;
}

export default function CharacterSheet({
  state,
  onPatch,
  equippedWeapons,
}: Props) {
  const { stats } = CHARACTER;
  const level = state.charLevel;
  const pb = getProf(level);
  const maxHP = Math.max(1, 5 + level * getMod(stats.CONSTITUTION));

  const passiveWis =
    10 +
    getMod(stats.WISDOM) +
    (state.skillProficiencies.has("Perception") ? pb : 0);

  const weaponAttacks = equippedWeapons.map((w) => {
    const { atkBonus, damage, type } = parseWeaponProperty(w.property);
    return { name: w.name || "—", atkBonus, damage, type };
  });
  const allAttacks = [...CHARACTER.attacks, ...weaponAttacks];

  return (
    <>
      <div className="sheet">
        <CharacterHeader
          name={state.charName}
          level={state.charLevel}
          charClass={state.charClass}
          subclass={state.charSubclass}
          race={state.charRace}
          background={state.charBackground}
          alignment={state.charAlignment}
        />

        <div className="cs-body">
          {/* ── Col A: Ability Scores ── */}
          <AbilityScoresBlock
            stats={stats}
            pb={pb}
            inspiration={state.inspiration}
            onToggleInspiration={() =>
              onPatch({ inspiration: !state.inspiration })
            }
            passiveWis={passiveWis}
          />

          {/* ── Col B: Combat + HP ── */}
          <div className="cs-col-b">
            <CombatBlock
              armorClass={state.armorClass}
              onArmorClassChange={(v) => onPatch({ armorClass: v })}
              initiative={getMod(stats.DEXTERITY)}
              speed={state.speed}
              onSpeedChange={(v) => onPatch({ speed: v })}
            />
            <HitPointsBlock
              maxHP={maxHP}
              level={level}
              hitDice={state.hitDice}
              onHitDiceChange={(v) => onPatch({ hitDice: v })}
              currentHP={state.currentHP}
              tempHP={state.tempHP}
              onCurrentHPChange={(v) => onPatch({ currentHP: v })}
              onTempHPChange={(v) => onPatch({ tempHP: v })}
            />
          </div>

          {/* ── Col C: Skills + Saving Throws ── */}
          <div className="cs-col-c">
            <SkillsBlock
              stats={stats}
              pb={pb}
              proficiencies={state.skillProficiencies}
              onToggle={(name) =>
                onPatch({
                  skillProficiencies: toggleSet(state.skillProficiencies, name),
                })
              }
            />
            <SavingThrowsBlock
              stats={stats}
              pb={pb}
              proficiencies={state.saveProficiencies}
              onToggle={(abbr) =>
                onPatch({
                  saveProficiencies: toggleSet(state.saveProficiencies, abbr),
                })
              }
            />
          </div>

          {/* ── Col D: Attacks + Focus + Momentum ── */}
          <div className="cs-col-d">
            <AttacksBlock attacks={allAttacks} />
            <FocusPointsBlock
              total={CHARACTER.focusPoints}
              used={state.focusUsed}
              onToggle={(i) =>
                onPatch({ focusUsed: toggleSet(state.focusUsed, i) })
              }
            />
            <MomentumDiceBlock
              total={CHARACTER.momentumDice.count}
              die={CHARACTER.momentumDice.die}
              used={state.momentumUsed}
              onToggle={(i) =>
                onPatch({ momentumUsed: toggleSet(state.momentumUsed, i) })
              }
            />
          </div>
        </div>
      </div>

      {/* ── Focus Arts & Finishers ── */}
      <div className="sheet sheet-features">
        <div className="sheet-section-title">Focus Arts &amp; Finishers</div>
        <FeaturesBlock features={FOCUS_ARTS} />
      </div>

      {/* ── Features & Traits ── */}
      <div className="sheet sheet-features">
        <div className="sheet-section-title">Features &amp; Traits</div>
        <FeaturesBlock features={FEATURES} />
      </div>
    </>
  );
}

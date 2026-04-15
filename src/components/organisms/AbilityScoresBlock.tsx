import AbilityTile from "../molecules/AbilityTile";
import FieldLabel from "../atoms/FieldLabel";
import { ABILITIES, fmt, type StatKey } from "../../data/character";

interface Props {
  stats: Record<StatKey, number>;
  pb: number;
  inspiration: boolean;
  onToggleInspiration: () => void;
  passiveWis: number;
}

export default function AbilityScoresBlock({
  stats,
  pb,
  inspiration,
  onToggleInspiration,
  passiveWis,
}: Props) {
  return (
    <div className="cs-col-a">
      <div className="col-stat-row">
        <div className="col-stat-pill">
          <div className="col-stat-value">{fmt(pb)}</div>
          <FieldLabel>Prof. Bonus</FieldLabel>
        </div>
        <div
          className={`col-stat-pill col-insp${inspiration ? " col-insp-on" : ""}`}
          onClick={onToggleInspiration}
          role="button"
          aria-pressed={inspiration}
          aria-label="Inspiration"
        >
          <div className="inspiration-gem" />
          <FieldLabel>Inspiration</FieldLabel>
        </div>
      </div>

      <div className="ability-grid">
        {ABILITIES.map(({ key, label }) => (
          <AbilityTile key={key} label={label} score={stats[key]} />
        ))}
      </div>

      <div className="passive-box">
        <div className="passive-val">{passiveWis}</div>
        <div className="passive-box-label">Passive Wisdom (Perception)</div>
      </div>
    </div>
  );
}

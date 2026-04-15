import SaveRow from "../molecules/SaveRow";
import SectionTitle from "../atoms/SectionTitle";
import { SAVES, getMod, fmt, type StatKey } from "../../data/character";

interface Props {
  stats: Record<StatKey, number>;
  pb: number;
  proficiencies: Set<string>;
  onToggle: (abbr: string) => void;
}

export default function SavingThrowsBlock({
  stats,
  pb,
  proficiencies,
  onToggle,
}: Props) {
  return (
    <div className="section-card saves-card">
      <div className="saves-list">
        <div className="saves-rows">
          {SAVES.map((s) => (
            <SaveRow
              key={s.abbr}
              name={s.name}
              value={fmt(
                getMod(stats[s.statKey]) + (proficiencies.has(s.abbr) ? pb : 0),
              )}
              proficient={proficiencies.has(s.abbr)}
              onToggle={() => onToggle(s.abbr)}
            />
          ))}
        </div>
      </div>
      <SectionTitle>Saving Throws</SectionTitle>
    </div>
  );
}

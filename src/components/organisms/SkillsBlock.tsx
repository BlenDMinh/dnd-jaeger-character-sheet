import SkillRow from "../molecules/SkillRow";
import SectionTitle from "../atoms/SectionTitle";
import { SKILLS, getMod, fmt, type StatKey } from "../../data/character";

interface Props {
  stats: Record<StatKey, number>;
  pb: number;
  proficiencies: Set<string>;
  onToggle: (name: string) => void;
}

export default function SkillsBlock({
  stats,
  pb,
  proficiencies,
  onToggle,
}: Props) {
  return (
    <div className="section-card skills-card">
      <div className="skills-list">
        <div className="skills-rows">
          {SKILLS.map((sk) => (
            <SkillRow
              key={sk.name}
              name={sk.name}
              ability={sk.ability}
              value={fmt(
                getMod(stats[sk.statKey]) +
                  (proficiencies.has(sk.name) ? pb : 0),
              )}
              proficient={proficiencies.has(sk.name)}
              onToggle={() => onToggle(sk.name)}
            />
          ))}
        </div>
      </div>
      <SectionTitle>Skills</SectionTitle>
    </div>
  );
}

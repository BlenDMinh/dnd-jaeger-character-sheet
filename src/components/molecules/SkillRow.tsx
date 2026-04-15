import ModBadge from "../atoms/ModBadge";

interface Props {
  name: string;
  ability: string;
  value: string;
  proficient: boolean;
  onToggle: () => void;
}

export default function SkillRow({
  name,
  ability,
  value,
  proficient,
  onToggle,
}: Props) {
  return (
    <div className="skill-row">
      <input type="checkbox" checked={proficient} onChange={onToggle} />
      <ModBadge value={value} />
      <span className="skill-name">
        {name}
        <span className="skill-ability"> ({ability})</span>
      </span>
    </div>
  );
}

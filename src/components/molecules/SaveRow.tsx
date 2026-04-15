import ModBadge from "../atoms/ModBadge";

interface Props {
  name: string;
  value: string;
  proficient: boolean;
  onToggle: () => void;
}

export default function SaveRow({ name, value, proficient, onToggle }: Props) {
  return (
    <div className="save-row">
      <input type="checkbox" checked={proficient} onChange={onToggle} />
      <ModBadge value={value} />
      <span className="save-name">{name}</span>
    </div>
  );
}

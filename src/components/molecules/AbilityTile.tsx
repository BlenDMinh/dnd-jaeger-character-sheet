import { getMod, fmt } from "../../data/character";

interface Props {
  label: string;
  score: number;
}

export default function AbilityTile({ label, score }: Props) {
  const mod = getMod(score);
  return (
    <div className="ability-tile">
      <div className="ability-tile-name">{label}</div>
      <div className="ability-tile-score">{score}</div>
      <div className="ability-tile-mod-wrap">
        <span className="ability-tile-mod">{fmt(mod)}</span>
      </div>
    </div>
  );
}

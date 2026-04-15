interface Props {
  name: string;
  atkBonus: string;
  damage: string;
  type: string;
}

export default function AttackRow({ name, atkBonus, damage, type }: Props) {
  return (
    <div className="attack-row">
      <span className="attack-name">{name}</span>
      <span className="attack-bonus">{atkBonus}</span>
      <span className="attack-damage">{damage}</span>
      <span className="attack-type">{type}</span>
    </div>
  );
}

import AttackRow from "../molecules/AttackRow";
import SectionTitle from "../atoms/SectionTitle";

interface Attack {
  name: string;
  atkBonus: string;
  damage: string;
  type: string;
}

interface Props {
  attacks: Attack[];
}

export default function AttacksBlock({ attacks }: Props) {
  return (
    <div className="section-card attacks-card">
      <div className="attack-table">
        <div className="attack-header">
          <span>Name</span>
          <span>Atk Bonus</span>
          <span>Damage</span>
          <span>Type</span>
        </div>
        <div className="attack-rows">
          {attacks.map((a, i) => (
            <AttackRow key={i} {...a} />
          ))}
        </div>
      </div>
      <SectionTitle>Attacks</SectionTitle>
    </div>
  );
}

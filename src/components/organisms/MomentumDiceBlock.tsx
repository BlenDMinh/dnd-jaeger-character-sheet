import GemToggle from "../atoms/GemToggle";
import SectionTitle from "../atoms/SectionTitle";

interface Props {
  total: number;
  die: string;
  used: Set<number>;
  onToggle: (i: number) => void;
}

export default function MomentumDiceBlock({
  total,
  die,
  used,
  onToggle,
}: Props) {
  return (
    <div className="section-card gem-card">
      <div className="gem-row">
        {Array.from({ length: total }, (_, i) => (
          <GemToggle
            key={i}
            active={used.has(i)}
            onToggle={() => onToggle(i)}
            label={`Momentum die ${i + 1}`}
          />
        ))}
        <span className="momentum-die-val">{die}</span>
      </div>
      <SectionTitle>Momentum Dice</SectionTitle>
    </div>
  );
}

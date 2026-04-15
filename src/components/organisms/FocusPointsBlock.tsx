import GemToggle from "../atoms/GemToggle";
import SectionTitle from "../atoms/SectionTitle";

interface Props {
  total: number;
  used: Set<number>;
  onToggle: (i: number) => void;
}

export default function FocusPointsBlock({ total, used, onToggle }: Props) {
  return (
    <div className="section-card gem-card">
      <div className="gem-row">
        {Array.from({ length: total }, (_, i) => (
          <GemToggle
            key={i}
            active={used.has(i)}
            onToggle={() => onToggle(i)}
            label={`Focus point ${i + 1}`}
          />
        ))}
      </div>
      <SectionTitle>Focus Points</SectionTitle>
    </div>
  );
}

import type { Feature } from "../../data/features";

interface Props {
  features: Feature[];
}

export default function FeaturesBlock({ features }: Props) {
  return (
    <div className="features-grid">
      {features.map((f) => (
        <div key={f.name} className="feature-card section-card">
          <div className="feature-header">
            <span className="feature-name">{f.name}</span>
            <span className="feature-source">{f.source}</span>
          </div>
          <div className="feature-body">{f.description}</div>
        </div>
      ))}
    </div>
  );
}

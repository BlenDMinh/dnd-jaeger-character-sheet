import { fmt } from "../../data/character";

const ShieldIcon = () => (
  <svg
    width="20"
    height="22"
    viewBox="0 0 20 22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
  >
    <path d="M10 1.5L18 5V11C18 16 14 19.5 10 21C6 19.5 2 16 2 11V5Z" />
    <path d="M10 6V14M7 9H13" strokeWidth="1" opacity="0.5" />
  </svg>
);

const LightningIcon = () => (
  <svg
    width="16"
    height="22"
    viewBox="0 0 16 22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    <path
      d="M10 1L2 12H7.5L6 21L15 9.5H9.5Z"
      fill="currentColor"
      fillOpacity="0.18"
    />
    <path d="M10 1L2 12H7.5L6 21L15 9.5H9.5Z" />
  </svg>
);

const BootIcon = () => (
  <svg
    width="22"
    height="20"
    viewBox="0 0 22 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    <path d="M7 1V10L4 12.5V17H19V14.5L14.5 13V8.5L16.5 6.5V1H7Z" />
    <path d="M4 17H19" strokeWidth="1.5" />
  </svg>
);

interface Props {
  armorClass: number;
  onArmorClassChange: (v: number) => void;
  initiative: number;
  speed: number;
  onSpeedChange: (v: number) => void;
}

export default function CombatBlock({
  armorClass,
  onArmorClassChange,
  initiative,
  speed,
  onSpeedChange,
}: Props) {
  return (
    <div className="combat-stats-row">
      <div className="combat-stat">
        <div className="combat-stat-icon">
          <ShieldIcon />
        </div>
        <div className="combat-stat-label">Armor Class</div>
        <input
          type="number"
          className="combat-stat-input"
          value={armorClass}
          onChange={(e) => onArmorClassChange(Number(e.target.value))}
        />
      </div>

      <div className="combat-stat">
        <div className="combat-stat-icon">
          <LightningIcon />
        </div>
        <div className="combat-stat-label">Initiative</div>
        <div className="combat-stat-value">{fmt(initiative)}</div>
      </div>

      <div className="combat-stat">
        <div className="combat-stat-icon">
          <BootIcon />
        </div>
        <div className="combat-stat-label">Speed</div>
        <input
          type="number"
          className="combat-stat-input"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

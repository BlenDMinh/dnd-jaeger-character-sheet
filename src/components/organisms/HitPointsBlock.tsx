import SectionTitle from "../atoms/SectionTitle";

interface Props {
  maxHP: number;
  level: number;
  hitDice: string;
  onHitDiceChange: (v: string) => void;
  currentHP: number | "";
  tempHP: number | "";
  onCurrentHPChange: (v: number | "") => void;
  onTempHPChange: (v: number | "") => void;
}

export default function HitPointsBlock({
  maxHP,
  level,
  hitDice,
  onHitDiceChange,
  currentHP,
  tempHP,
  onCurrentHPChange,
  onTempHPChange,
}: Props) {
  function parseHP(raw: string): number | "" {
    if (raw === "" || raw === "-") return "";
    const n = parseInt(raw, 10);
    return isNaN(n) ? "" : n;
  }

  return (
    <>
      {/* HP Card */}
      <div className="section-card hp-card">
        <div className="hp-inner">
          <div className="hp-row">
            <span className="hp-row-label">Max HP</span>
            <span className="hp-max-val">{maxHP}</span>
          </div>
          <input
            type="number"
            className="hp-current-display"
            value={currentHP}
            placeholder="—"
            onChange={(e) => onCurrentHPChange(parseHP(e.target.value))}
          />
          <div className="hp-row">
            <span className="hp-row-label">Temporary HP</span>
            <input
              type="number"
              className="hp-temp-val"
              value={tempHP}
              placeholder="—"
              onChange={(e) => onTempHPChange(parseHP(e.target.value))}
            />
          </div>
        </div>
        <SectionTitle>Hit Points</SectionTitle>
      </div>

      {/* Hit Dice + Death Saves */}
      <div className="dice-saves-row">
        <div className="section-card hit-dice-card">
          <div className="hd-inner">
            <span className="hd-label">Total</span>
            <input
              type="text"
              className="hd-input"
              value={`${level}${hitDice}`}
              onChange={(e) => {
                const raw = e.target.value.replace(/^\d+/, "");
                onHitDiceChange(raw || hitDice);
              }}
            />
          </div>
          <SectionTitle>Hit Dice</SectionTitle>
        </div>

        <div className="section-card death-saves-card">
          <div className="ds-rows">
            <div className="ds-row">
              <span className="ds-label">Successes</span>
              <div className="ds-circles">
                <input type="checkbox" />
                <input type="checkbox" />
                <input type="checkbox" />
              </div>
            </div>
            <div className="ds-row">
              <span className="ds-label">Failures</span>
              <div className="ds-circles">
                <input type="checkbox" />
                <input type="checkbox" />
                <input type="checkbox" />
              </div>
            </div>
          </div>
          <SectionTitle>Death Saves</SectionTitle>
        </div>
      </div>
    </>
  );
}

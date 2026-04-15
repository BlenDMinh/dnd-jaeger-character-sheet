import FieldLabel from "../atoms/FieldLabel";

interface Props {
  name: string;
  level: number;
  charClass: string;
  subclass: string;
  race: string;
  background: string;
  alignment: string;
}

export default function CharacterHeader({
  name,
  level,
  charClass,
  subclass,
  race,
  background,
  alignment,
}: Props) {
  return (
    <div className="cs-header">
      <div className="char-portrait">
        <span className="portrait-hint">Portrait</span>
      </div>

      <div className="char-identity">
        <div className="char-name-display">{name || "Unnamed"}</div>
        <div className="char-level-row">
          <div className="char-level-line" />
          <span className="char-level-text">Level {level}</span>
          <div className="char-level-line char-level-line-r" />
        </div>
      </div>

      <div className="char-header-meta">
        <div className="char-meta-field">
          <div className="char-meta-value">
            {charClass}
            {subclass ? ` · ${subclass}` : ""}
          </div>
          <FieldLabel>Class</FieldLabel>
        </div>
        <div className="char-meta-field">
          <div className="char-meta-value">{race}</div>
          <FieldLabel>Race</FieldLabel>
        </div>
        <div className="char-meta-field">
          <div className="char-meta-value">{background}</div>
          <FieldLabel>Background</FieldLabel>
        </div>
        <div className="char-meta-field">
          <div className="char-meta-value">{alignment}</div>
          <FieldLabel>Alignment</FieldLabel>
        </div>
      </div>
    </div>
  );
}

import type { SheetState } from "../data/state";

interface Props {
  state: SheetState;
  onPatch: (partial: Partial<SheetState>) => void;
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="bg-field">
      <input
        type={type}
        className="bg-field-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
      />
      <div className="field-label">{label}</div>
    </div>
  );
}

export default function Background({ state, onPatch }: Props) {
  return (
    <div className="sheet">
      {/* ── Identity ── */}
      <div className="bg-section-title">Character Identity</div>
      <div className="bg-identity-grid">
        <div className="bg-field bg-field-name">
          <input
            type="text"
            className="bg-field-input bg-name-input"
            value={state.charName}
            placeholder="Character Name"
            onChange={(e) => onPatch({ charName: e.target.value })}
          />
          <div className="field-label">Character Name</div>
        </div>

        <Field
          label="Level"
          type="number"
          value={state.charLevel}
          onChange={(v) =>
            onPatch({ charLevel: Math.max(1, Math.min(20, parseInt(v) || 1)) })
          }
        />
        <Field
          label="Class"
          value={state.charClass}
          onChange={(v) => onPatch({ charClass: v })}
        />
        <Field
          label="Subclass"
          value={state.charSubclass}
          onChange={(v) => onPatch({ charSubclass: v })}
        />
        <Field
          label="Race"
          value={state.charRace}
          onChange={(v) => onPatch({ charRace: v })}
        />
        <Field
          label="Background"
          value={state.charBackground}
          onChange={(v) => onPatch({ charBackground: v })}
        />
        <Field
          label="Alignment"
          value={state.charAlignment}
          onChange={(v) => onPatch({ charAlignment: v })}
        />
      </div>

      {/* ── Physical Description ── */}
      <div className="bg-section-title">Physical Description</div>
      <div className="bg-physical-grid">
        <Field
          label="Age"
          value={state.charAge}
          onChange={(v) => onPatch({ charAge: v })}
        />
        <Field
          label="Height"
          value={state.charHeight}
          onChange={(v) => onPatch({ charHeight: v })}
        />
        <Field
          label="Weight"
          value={state.charWeight}
          onChange={(v) => onPatch({ charWeight: v })}
        />
        <Field
          label="Eyes"
          value={state.charEyes}
          onChange={(v) => onPatch({ charEyes: v })}
        />
        <Field
          label="Skin"
          value={state.charSkin}
          onChange={(v) => onPatch({ charSkin: v })}
        />
        <Field
          label="Hair"
          value={state.charHair}
          onChange={(v) => onPatch({ charHair: v })}
        />
      </div>

      {/* ── Diary ── */}
      <div className="bg-section-title">Journal</div>
      <div className="diary-card">
        <div
          className="diary-body"
          contentEditable
          suppressContentEditableWarning
          dangerouslySetInnerHTML={{ __html: state.diary }}
          onBlur={(e) => onPatch({ diary: e.currentTarget.innerHTML })}
        />
      </div>

      {/* ── Allies & Organizations ── */}
      <div className="bg-section-title">Allies &amp; Organizations</div>
      <div className="diary-card">
        <div
          className="diary-body"
          contentEditable
          suppressContentEditableWarning
          dangerouslySetInnerHTML={{ __html: state.allies }}
          onBlur={(e) => onPatch({ allies: e.currentTarget.innerHTML })}
        />
      </div>

      {/* ── Treasure ── */}
      <div className="bg-section-title">Treasure</div>
      <div className="diary-card">
        <div
          className="diary-body"
          contentEditable
          suppressContentEditableWarning
          dangerouslySetInnerHTML={{ __html: state.treasure }}
          onBlur={(e) => onPatch({ treasure: e.currentTarget.innerHTML })}
        />
      </div>
    </div>
  );
}

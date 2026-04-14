export default function Background() {
  return (
    <div className="sheet">

      {/* ════ HEADER ════ */}
      <div className="bg-header">
        <div className="cs-name-block">
          <input type="text" className="cs-name-input" placeholder="Character Name" />
          <div className="field-label">Character Name</div>
        </div>
        <div className="cs-header-fields">
          {['Age', 'Height', 'Weight', 'Eyes', 'Skin', 'Hair'].map(label => (
            <div key={label} className="cs-header-field">
              <input type="text" />
              <div className="field-label">{label}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

import { useState } from 'react'

// ── Character data — edit here to configure ──────────────────
const CHARACTER = {
  name:  'Character Name',
  level: 1,
  stats: {
    STRENGTH:     10,
    DEXTERITY:    10,
    CONSTITUTION: 10,
    INTELLIGENCE: 10,
    WISDOM:       10,
    CHARISMA:     10,
  },
}

type StatKey = keyof typeof CHARACTER.stats

// ── Helpers ──────────────────────────────────────────────────
const getMod  = (score: number) => Math.floor((score - 10) / 2)
const getProf = (level: number) => Math.floor((level - 1) / 4) + 2
const fmt     = (n: number) => (n >= 0 ? `+${n}` : `${n}`)

// ── Combat stat icons ────────────────────────────────────────
const ShieldIcon = () => (
  <svg width="20" height="22" viewBox="0 0 20 22" fill="none"
       stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <path d="M10 1.5L18 5V11C18 16 14 19.5 10 21C6 19.5 2 16 2 11V5Z"/>
    <path d="M10 6V14M7 9H13" strokeWidth="1" opacity="0.5"/>
  </svg>
)

const LightningIcon = () => (
  <svg width="16" height="22" viewBox="0 0 16 22" fill="none"
       stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M10 1L2 12H7.5L6 21L15 9.5H9.5Z" fill="currentColor" fillOpacity="0.18"/>
    <path d="M10 1L2 12H7.5L6 21L15 9.5H9.5Z"/>
  </svg>
)

const BootIcon = () => (
  <svg width="22" height="20" viewBox="0 0 22 20" fill="none"
       stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M7 1V10L4 12.5V17H19V14.5L14.5 13V8.5L16.5 6.5V1H7Z"/>
    <path d="M4 17H19" strokeWidth="1.5"/>
  </svg>
)

const COMBAT_ICONS: Record<string, JSX.Element> = {
  'Armor Class': <ShieldIcon />,
  'Initiative':  <LightningIcon />,
  'Speed':       <BootIcon />,
}

// ── Static lookup tables ──────────────────────────────────────
const ABILITIES: { key: StatKey; label: string }[] = [
  { key: 'STRENGTH',     label: 'STR' },
  { key: 'DEXTERITY',    label: 'DEX' },
  { key: 'CONSTITUTION', label: 'CON' },
  { key: 'INTELLIGENCE', label: 'INT' },
  { key: 'WISDOM',       label: 'WIS' },
  { key: 'CHARISMA',     label: 'CHA' },
]

const SAVES: { abbr: string; statKey: StatKey }[] = [
  { abbr: 'STR', statKey: 'STRENGTH'     },
  { abbr: 'DEX', statKey: 'DEXTERITY'    },
  { abbr: 'CON', statKey: 'CONSTITUTION' },
  { abbr: 'INT', statKey: 'INTELLIGENCE' },
  { abbr: 'WIS', statKey: 'WISDOM'       },
  { abbr: 'CHA', statKey: 'CHARISMA'     },
]

const SKILLS: { name: string; ability: string; statKey: StatKey }[] = [
  { name: 'Acrobatics',      ability: 'Dex', statKey: 'DEXTERITY'    },
  { name: 'Animal Handling', ability: 'Wis', statKey: 'WISDOM'       },
  { name: 'Arcana',          ability: 'Int', statKey: 'INTELLIGENCE' },
  { name: 'Athletics',       ability: 'Str', statKey: 'STRENGTH'     },
  { name: 'Deception',       ability: 'Cha', statKey: 'CHARISMA'     },
  { name: 'History',         ability: 'Int', statKey: 'INTELLIGENCE' },
  { name: 'Insight',         ability: 'Wis', statKey: 'WISDOM'       },
  { name: 'Intimidation',    ability: 'Cha', statKey: 'CHARISMA'     },
  { name: 'Investigation',   ability: 'Int', statKey: 'INTELLIGENCE' },
  { name: 'Medicine',        ability: 'Wis', statKey: 'WISDOM'       },
  { name: 'Nature',          ability: 'Int', statKey: 'INTELLIGENCE' },
  { name: 'Perception',      ability: 'Wis', statKey: 'WISDOM'       },
  { name: 'Performance',     ability: 'Cha', statKey: 'CHARISMA'     },
  { name: 'Persuasion',      ability: 'Cha', statKey: 'CHARISMA'     },
  { name: 'Religion',        ability: 'Int', statKey: 'INTELLIGENCE' },
  { name: 'Sleight of Hand', ability: 'Dex', statKey: 'DEXTERITY'    },
  { name: 'Stealth',         ability: 'Dex', statKey: 'DEXTERITY'    },
  { name: 'Survival',        ability: 'Wis', statKey: 'WISDOM'       },
]

// ── Component ─────────────────────────────────────────────────
export default function CharacterSheet() {
  const { name, level, stats } = CHARACTER
  const pb = getProf(level)

  const [saveProficiencies,  setSaveProf]  = useState<Set<string>>(new Set())
  const [skillProficiencies, setSkillProf] = useState<Set<string>>(new Set())
  const [inspiration,        setInspiration] = useState(false)

  const toggleSave  = (abbr: string) => setSaveProf(prev => {
    const s = new Set(prev); s.has(abbr) ? s.delete(abbr) : s.add(abbr); return s
  })
  const toggleSkill = (sk: string) => setSkillProf(prev => {
    const s = new Set(prev); s.has(sk) ? s.delete(sk) : s.add(sk); return s
  })

  const saveVal  = (statKey: StatKey, abbr: string) =>
    fmt(getMod(stats[statKey]) + (saveProficiencies.has(abbr) ? pb : 0))

  const skillVal = (statKey: StatKey, skillName: string) =>
    fmt(getMod(stats[statKey]) + (skillProficiencies.has(skillName) ? pb : 0))

  const passiveWis = 10 + getMod(stats.WISDOM) + (skillProficiencies.has('Perception') ? pb : 0)

  const conMod = getMod(stats.CONSTITUTION)
  const maxHP  = Math.max(1, 5 + level * conMod)

  return (
    <div className="sheet">

      {/* ════ HEADER: Portrait + Identity ════ */}
      <div className="cs-header">
        <div className="char-portrait">
          <span className="portrait-hint">Portrait</span>
        </div>
        <div className="char-identity">
          <div className="char-name-display">{name}</div>
          <div className="char-level-row">
            <div className="char-level-line" />
            <span className="char-level-text">Level {level}</span>
            <div className="char-level-line char-level-line-r" />
          </div>
        </div>
      </div>

      {/* ════ BODY ════ */}
      <div className="cs-body">

        {/* ── COL A: Ability Scores ── */}
        <div className="cs-col-a">

          <div className="col-stat-row">
            <div className="col-stat-pill">
              <div className="col-stat-value">{fmt(pb)}</div>
              <div className="field-label">Prof. Bonus</div>
            </div>
            <div
              className={`col-stat-pill col-insp${inspiration ? ' col-insp-on' : ''}`}
              onClick={() => setInspiration(v => !v)}
              role="button"
            >
              <div className="inspiration-gem" />
              <div className="field-label">Inspiration</div>
            </div>
          </div>

          <div className="ability-grid">
            {ABILITIES.map(({ key, label }) => (
              <div key={key} className="ability-tile">
                <div className="ability-tile-name">{label}</div>
                <div className="ability-tile-score">{stats[key]}</div>
                <div className="ability-tile-mod-wrap">
                  <span className="ability-tile-mod">{fmt(getMod(stats[key]))}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="passive-box">
            <div className="passive-val">{passiveWis}</div>
            <div className="passive-box-label">Passive Wisdom (Perception)</div>
          </div>

        </div>

        {/* ── COL B: Combat + Saves + Skills ── */}
        <div className="cs-col-b">

          {/* Row 1: AC / Initiative / Speed with icons */}
          <div className="combat-stats-row">
            {(['Armor Class', 'Initiative', 'Speed'] as const).map(label => (
              <div key={label} className="combat-stat">
                <div className="combat-stat-icon">{COMBAT_ICONS[label]}</div>
                <div className="combat-stat-label">{label}</div>
                <input type="text" className="combat-stat-value" placeholder="—" />
              </div>
            ))}
          </div>

          {/* Row 2: HP + Hit Dice + Death Saves */}
          <div className="hp-dice-saves-row">
            <div className="hp-block">
              <div className="hp-max-row">
                <span className="hp-row-label">Hit Point Maximum</span>
                <input type="number" className="hp-max-input" defaultValue={maxHP} />
              </div>
              <input type="text" className="hp-current" placeholder="Current HP" />
              <div className="hp-temp-row">
                <span className="hp-row-label">Temporary HP</span>
                <input type="text" className="hp-temp-input" placeholder="—" />
              </div>
            </div>

            <div className="section-card hit-dice-card">
              <div className="hd-inner">
                <span className="hd-label">Total</span>
                <input type="text" className="hd-total" placeholder="3d8" />
              </div>
              <div className="section-title">Hit Dice</div>
            </div>

            <div className="section-card death-saves-card">
              <div className="ds-row">
                <span className="ds-label">Successes</span>
                <div className="ds-circles">
                  <input type="checkbox" /><input type="checkbox" /><input type="checkbox" />
                </div>
              </div>
              <div className="ds-row">
                <span className="ds-label">Failures</span>
                <div className="ds-circles">
                  <input type="checkbox" /><input type="checkbox" /><input type="checkbox" />
                </div>
              </div>
              <div className="section-title">Death Saves</div>
            </div>
          </div>

          {/* Row 3: Saving Throws + Skills side by side */}
          <div className="saves-skills-row">
            <div className="section-card">
              <div className="saves-grid">
                {SAVES.map(s => (
                  <div key={s.abbr} className="save-item">
                    <input
                      type="checkbox"
                      checked={saveProficiencies.has(s.abbr)}
                      onChange={() => toggleSave(s.abbr)}
                    />
                    <span className="mod-badge">{saveVal(s.statKey, s.abbr)}</span>
                    <span className="save-abbr">{s.abbr}</span>
                  </div>
                ))}
              </div>
              <div className="section-title">Saving Throws</div>
            </div>

            <div className="section-card section-grow">
              <div className="skills-columns">
                {[SKILLS.slice(0, 9), SKILLS.slice(9)].map((col, ci) => (
                  <div key={ci} className="skills-col">
                    {col.map(sk => (
                      <div key={sk.name} className="check-row">
                        <input
                          type="checkbox"
                          checked={skillProficiencies.has(sk.name)}
                          onChange={() => toggleSkill(sk.name)}
                        />
                        <span className="mod-badge">{skillVal(sk.statKey, sk.name)}</span>
                        <span className="check-label">
                          {sk.name}
                          <span className="check-sublabel"> ({sk.ability})</span>
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="section-title">Skills</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

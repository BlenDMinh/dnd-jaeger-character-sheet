import { useState } from "react";
import { CHARACTER } from "./data/character";
import { type SheetState, defaultState, fromSaveData } from "./data/state";
import CharacterSheet from "./pages/CharacterSheet";
import Background from "./pages/Background";
import EquipmentPage from "./pages/Equipment";
import ExportImport from "./pages/ExportImport";

type Page = "character" | "equipment" | "background" | "export";

const PAGES: { id: Page; label: string }[] = [
  { id: "character", label: "Character Sheet" },
  { id: "equipment", label: "Equipment" },
  { id: "background", label: "Background" },
  { id: "export", label: "Export / Import" },
];

export default function App() {
  const [page, setPage] = useState<Page>("character");
  const [state, setState] = useState<SheetState>(() => ({
    ...defaultState({
      charName: CHARACTER.name,
      charLevel: CHARACTER.level,
      charClass: CHARACTER.class,
      charSubclass: CHARACTER.subclass,
      charRace: CHARACTER.race,
      charBackground: CHARACTER.background,
      charAlignment: CHARACTER.alignment,
      armorClass: CHARACTER.armorClass,
      speed: CHARACTER.speed,
      hitDice: CHARACTER.hitDice,
    }),
    saveProficiencies: new Set(["DEX", "INT"]),
    skillProficiencies: new Set([
      "Survival",
      "History",
      "Athletics",
      "Investigation",
    ]),
    focusUsed: new Set(
      Array.from({ length: CHARACTER.focusPoints }, (_, i) => i),
    ),
    momentumUsed: new Set<number>(),
  }));

  function patch(partial: Partial<SheetState>) {
    setState((prev) => ({ ...prev, ...partial }));
  }

  const equippedWeapons = state.equipment.filter(
    (i) => i.type === "weapon" && i.equipped,
  );

  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-title">Jaeger</div>
          <div className="sidebar-brand-sub">Character Sheet</div>
        </div>

        <div className="sidebar-divider" />

        <nav className="sidebar-nav">
          {PAGES.map((p) => (
            <button
              key={p.id}
              className={`sidebar-btn${page === p.id ? " active" : ""}`}
              onClick={() => setPage(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="app-main">
        {page === "character" && (
          <CharacterSheet
            state={state}
            onPatch={patch}
            equippedWeapons={equippedWeapons}
          />
        )}
        {page === "equipment" && (
          <EquipmentPage
            equipment={state.equipment}
            backpack={state.backpack}
            onEquipmentChange={(equipment) => patch({ equipment })}
            onBackpackChange={(backpack) => patch({ backpack })}
          />
        )}
        {page === "background" && <Background state={state} onPatch={patch} />}
        {page === "export" && (
          <ExportImport
            state={state}
            onImport={(data) => setState(fromSaveData(data))}
          />
        )}
      </main>
    </div>
  );
}
